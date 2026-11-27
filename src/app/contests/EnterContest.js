'use client';

import Link from 'next/link';

export default function EnterContest() {
  const enterFullscreen = async (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || document.fullscreenElement) return;
    try {
      await document.documentElement.requestFullscreen?.();
    } catch {
      // Continue into the contest. The header offers a fullscreen retry.
    }
  };

  return (
    <Link href="/problems" className="nav-btn primary" onClick={enterFullscreen}>
      Enter Contest →
    </Link>
  );
}
