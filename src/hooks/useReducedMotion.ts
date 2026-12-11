import { useSyncExternalStore } from 'react';

const motionQuery = '(prefers-reduced-motion: reduce)';
const subscribeMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
const readReducedMotion = () => window.matchMedia(motionQuery).matches;

export default function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, readReducedMotion, () => false);
}
