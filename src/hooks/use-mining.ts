
"use client"

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useFirestore, useUser, useDoc } from '@/firebase';
import { doc, setDoc, updateDoc, serverTimestamp, increment } from 'firebase/firestore';
import { CLAIM_INTERVAL_MS, INITIAL_POWER, FGC_TO_TON_RATE, DAILY_WITHDRAWAL_LIMIT_TON } from '@/lib/constants';

export type UserMiningStats = {
  miningPower: number;
  totalMined: number;
  pendingRewards: number;
  lastClaimAt: number;
  tonBalance: number; // This is the FGC balance
  lastUpdateAt: number;
  displayName?: string;
  dailyWithdrawalTON?: number;
  lastWithdrawalAt?: number;
  referralCount?: number;
  referralCommission?: number;
};

export function useMining() {
  const { user } = useUser();
  const firestore = useFirestore();
  
  const statsRef = useMemo(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, 'mining_stats', user.uid);
  }, [firestore, user?.uid]);

  const { data: remoteStats, loading } = useDoc<UserMiningStats>(statsRef);
  
  const [localStats, setLocalStats] = useState<UserMiningStats | null>(null);

  // Sync with remote and initialize if needed
  useEffect(() => {
    if (remoteStats && !localStats) {
      const now = Date.now();
      const lastUpdate = remoteStats.lastUpdateAt || now;
      const secondsAway = Math.max(0, (now - lastUpdate) / 1000);
      const earnedAway = secondsAway * (remoteStats.miningPower / 3600);

      // Check if withdrawal limit needs reset (24h)
      let dailyWithdrawal = remoteStats.dailyWithdrawalTON || 0;
      if (remoteStats.lastWithdrawalAt && now - remoteStats.lastWithdrawalAt > 24 * 60 * 60 * 1000) {
        dailyWithdrawal = 0;
      }

      setLocalStats({
        ...remoteStats,
        dailyWithdrawalTON: dailyWithdrawal,
        pendingRewards: (remoteStats.pendingRewards || 0) + earnedAway,
        lastUpdateAt: now
      });
    } else if (!remoteStats && !loading && user?.uid && statsRef) {
      const initial: UserMiningStats = {
        miningPower: INITIAL_POWER,
        totalMined: 0,
        pendingRewards: 0,
        lastClaimAt: 0,
        tonBalance: 0,
        lastUpdateAt: Date.now(),
        displayName: `Miner_${user.uid.slice(0, 5)}`,
        dailyWithdrawalTON: 0,
        lastWithdrawalAt: 0,
        referralCount: 0,
        referralCommission: 0
      };
      setDoc(statsRef, initial);
      setLocalStats(initial);
    }
  }, [remoteStats, loading, user?.uid, statsRef]);

  // Real-time local mining update
  useEffect(() => {
    if (!localStats) return;

    const timer = setInterval(() => {
      setLocalStats(prev => {
        if (!prev) return null;
        const reward = prev.miningPower / 3600;
        return {
          ...prev,
          pendingRewards: prev.pendingRewards + reward,
          totalMined: prev.totalMined + reward,
          lastUpdateAt: Date.now()
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [!!localStats]);

  // Periodic background persistence
  useEffect(() => {
    if (!localStats || !statsRef) return;
    
    const persistTimer = setInterval(() => {
      updateDoc(statsRef, {
        pendingRewards: localStats.pendingRewards,
        totalMined: localStats.totalMined,
        lastUpdateAt: localStats.lastUpdateAt
      });
    }, 30000);

    return () => clearInterval(persistTimer);
  }, [localStats?.pendingRewards, statsRef]);

  const claim = useCallback(async () => {
    if (!localStats || !statsRef) return false;
    
    const now = Date.now();
    const nextClaim = localStats.lastClaimAt + CLAIM_INTERVAL_MS;
    
    if (now >= nextClaim) {
      const amount = localStats.pendingRewards;
      await updateDoc(statsRef, {
        tonBalance: increment(amount),
        pendingRewards: 0,
        lastClaimAt: now,
        lastUpdateAt: now
      });
      
      const claimId = `${user?.uid}_${now}`;
      const claimRef = doc(firestore!, 'claims', claimId);
      setDoc(claimRef, {
        userId: user?.uid,
        amount,
        timestamp: serverTimestamp()
      });

      setLocalStats(prev => prev ? ({
        ...prev,
        tonBalance: prev.tonBalance + amount,
        pendingRewards: 0,
        lastClaimAt: now
      }) : null);
      
      return true;
    }
    return false;
  }, [localStats, statsRef, user?.uid, firestore]);

  const upgradePower = useCallback(async (cost: number, powerBoost: number) => {
    if (!localStats || !statsRef) return false;
    if (localStats.tonBalance < cost) return false;

    await updateDoc(statsRef, {
      tonBalance: increment(-cost),
      miningPower: increment(powerBoost),
      lastUpdateAt: Date.now()
    });

    setLocalStats(prev => prev ? ({
      ...prev,
      tonBalance: prev.tonBalance - cost,
      miningPower: prev.miningPower + powerBoost
    }) : null);

    return true;
  }, [localStats, statsRef]);

  const withdraw = useCallback(async (fgcAmount: number, walletAddress: string) => {
    if (!localStats || !statsRef || !user?.uid) return { success: false, message: "Sync error" };
    
    const tonAmount = fgcAmount * FGC_TO_TON_RATE;
    const currentDaily = localStats.dailyWithdrawalTON || 0;

    if (fgcAmount < 10000) return { success: false, message: "Minimum 10,000 FGC required" };
    if (localStats.tonBalance < fgcAmount) return { success: false, message: "Insufficient FGC balance" };
    if (currentDaily + tonAmount > DAILY_WITHDRAWAL_LIMIT_TON) return { success: false, message: "Daily limit exceeded (5 TON max)" };

    const now = Date.now();
    const withdrawalId = `${user.uid}_${now}`;
    const withdrawalRef = doc(firestore!, 'withdrawals', withdrawalId);

    // Write log
    setDoc(withdrawalRef, {
      userId: user.uid,
      walletAddress,
      fgcAmount,
      tonAmount,
      timestamp: serverTimestamp()
    });

    // Update stats
    await updateDoc(statsRef, {
      tonBalance: increment(-fgcAmount),
      dailyWithdrawalTON: increment(tonAmount),
      lastWithdrawalAt: now,
      lastUpdateAt: now
    });

    setLocalStats(prev => prev ? ({
      ...prev,
      tonBalance: prev.tonBalance - fgcAmount,
      dailyWithdrawalTON: (prev.dailyWithdrawalTON || 0) + tonAmount,
      lastWithdrawalAt: now
    }) : null);

    return { success: true, message: "Withdrawal request submitted!" };
  }, [localStats, statsRef, user?.uid, firestore]);

  const nextClaimTime = localStats ? localStats.lastClaimAt + CLAIM_INTERVAL_MS : 0;

  return { 
    stats: localStats || { 
      miningPower: INITIAL_POWER, 
      totalMined: 0, 
      pendingRewards: 0, 
      lastClaimAt: 0, 
      tonBalance: 0,
      lastUpdateAt: Date.now(),
      dailyWithdrawalTON: 0,
      lastWithdrawalAt: 0,
      referralCount: 0,
      referralCommission: 0
    }, 
    loading, 
    nextClaimTime, 
    claim,
    upgradePower,
    withdraw
  };
}
