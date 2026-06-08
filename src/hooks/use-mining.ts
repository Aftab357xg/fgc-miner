
"use client"

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useFirestore, useUser, useDoc } from '@/firebase';
import { doc, setDoc, updateDoc, serverTimestamp, increment } from 'firebase/firestore';
import { CLAIM_INTERVAL_MS, INITIAL_POWER } from '@/lib/constants';

export type UserMiningStats = {
  miningPower: number;
  totalMined: number;
  pendingRewards: number;
  lastClaimAt: number;
  tonBalance: number;
  lastUpdateAt: number;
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

  useEffect(() => {
    if (remoteStats && !localStats) {
      const now = Date.now();
      const lastUpdate = remoteStats.lastUpdateAt || now;
      const secondsAway = Math.max(0, (now - lastUpdate) / 1000);
      // Reward formula: (Power / 3600) hashes per second
      const earnedAway = secondsAway * (remoteStats.miningPower / 3600);

      setLocalStats({
        ...remoteStats,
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
        lastUpdateAt: Date.now()
      };
      setDoc(statsRef, initial);
      setLocalStats(initial);
    }
  }, [remoteStats, loading, user?.uid, statsRef]);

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

  const nextClaimTime = localStats ? localStats.lastClaimAt + CLAIM_INTERVAL_MS : 0;

  return { 
    stats: localStats || { 
      miningPower: INITIAL_POWER, 
      totalMined: 0, 
      pendingRewards: 0, 
      lastClaimAt: 0, 
      tonBalance: 0,
      lastUpdateAt: Date.now()
    }, 
    loading, 
    nextClaimTime, 
    claim,
    upgradePower
  };
}
