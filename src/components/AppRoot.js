'use client';

import { useEffect } from 'react';
import { initApp } from '@/lib/app';

export default function AppRoot() {
  useEffect(() => {
    initApp();
  }, []);
  return null;
}
