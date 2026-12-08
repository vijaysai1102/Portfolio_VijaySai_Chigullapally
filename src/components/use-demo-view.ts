'use client';
import { useSyncExternalStore } from 'react';
import { DEFAULT_DEMO_VIEW, demoViewFromHash, type DemoView } from '@/lib/demo';
function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener);
  window.addEventListener('popstate', listener);
  return () => { window.removeEventListener('hashchange', listener); window.removeEventListener('popstate', listener); };
}
const snapshot = (): DemoView => demoViewFromHash(window.location.hash) ?? DEFAULT_DEMO_VIEW;
const serverSnapshot = (): DemoView => DEFAULT_DEMO_VIEW;
export function useDemoView(): DemoView { return useSyncExternalStore(subscribe, snapshot, serverSnapshot); }
export function setDemoView(view: DemoView) {
  const url = new URL(window.location.href);
  url.hash = `demo-${view}`;
  window.history.replaceState(window.history.state, '', url);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
