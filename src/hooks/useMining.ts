"use client"

import { useState, useEffect, useCallback } from 'react';

export type UserMiningStats = {
  miningPower: number;
  totalMined: number;
  pendingRewards: number;
  lastClaimAt: number;
  tonBalance: number;
};

const CLAIM_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours

export function useMining() {
  const [stats, setStats] = useState<UserMiningStats>({
    miningPower: 12.5, // H/s
    totalMined: 154.22,
    pendingRewards: 0,
    lastClaimAt: Date.now() - (2 * 60 * 60 * 1000), // 2 hours ago
    tonBalance: 5.25,
  });

  const [nextClaimTime, setNextClaimTime] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStats(prev => ({
        ...prev,
        pendingRewards: prev.pendingRewards + (prev.miningPower / 3600), // Increment every second
        totalMined: prev.totalMined + (prev.miningPower / 3600),
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const target = stats.lastClaimAt + CLAIM_INTERVAL_MS;
    setNextClaimTime(target);
  }, [stats.lastClaimAt]);

  const claim = useCallback(() => {
    if (Date.now() >= nextClaimTime) {
      setStats(prev => ({
        ...prev,
        tonBalance: prev.tonBalance + prev.pendingRewards,
        pendingRewards: 0,
        lastClaimAt: Date.now(),
      }));
      return true;
    }
    return false;
  }, [nextClaimTime]);

  return { stats, nextClaimTime, claim };
}
