import { useCallback, useEffect, useRef, useState } from 'react';
import { still } from './motion';

const LOCK_MS = 1250; // one swap per flick
const fromHash = (ids) => Math.max(0, ids.indexOf(window.location.hash.slice(1)));
const typing = (el) => el.closest?.('input, textarea, select');

const group = (id) => id.replace(/-\d+$/, ''); // 'work-3' is the third step of scene 'work'
const sceneOf = (id) => document.getElementById(`scene-${group(id)}`);

// Full-screen scenes: one wheel flick, vertical swipe, key or #link moves one step.
// Returns the step shown now, the last step of the scene before it (-1 at the start),
// and a function to change step.
export function useSwap(ids, paused) {
  const [[current, last], setScene] = useState(() => [fromHash(ids), -1]);
  const index = useRef(current);
  const lockedUntil = useRef(0);

  const go = useCallback((to) => {
    const next = Math.min(ids.length - 1, Math.max(0, to));
    if (next === index.current) return;
    lockedUntil.current = performance.now() + LOCK_MS;
    const el = sceneOf(ids[next]);
    if (el) el.scrollTop = 0;
    setScene(([now, from]) => [next, group(ids[now]) === group(ids[next]) ? from : now]);
    index.current = next;
    window.history.replaceState(null, '', `#${ids[next]}`);
  }, [ids]);

  useEffect(() => {
    const onHash = () => go(fromHash(ids));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [go, ids]);

  useEffect(() => {
    if (paused) return undefined;
    const locked = () => performance.now() < lockedUntil.current;
    // Tall content on small screens scrolls first; the swap waits for its end.
    const canScroll = (dir) => {
      const el = sceneOf(ids[index.current]);
      return dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 14 : el.scrollTop > 2;
    };

    const recent = [];
    let lastWheel = 0;
    let lastScroll = 0;
    let spent = false; // this flick has already swapped
    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
      const dir = Math.sign(e.deltaY);
      const size = Math.abs(e.deltaY);
      if (e.timeStamp - lastWheel > 220) {
        recent.length = 0;
        spent = false;
      }
      lastWheel = e.timeStamp;
      // A touchpad keeps sending smaller and smaller steps after the fingers lift.
      const average = recent.reduce((sum, n) => sum + n, 0) / (recent.length || 1);
      const coasting = recent.length > 2 && size < average * 0.97;
      if (spent && !locked() && recent.length > 2 && size > average * 1.8) spent = false; // a new push
      recent.push(size);
      if (recent.length > 6) recent.shift();
      if (canScroll(dir)) { lastScroll = e.timeStamp; return; }
      if (spent || locked() || coasting || size < 4 || e.timeStamp - lastScroll < 300) return;
      spent = true;
      go(index.current + dir);
    };

    let touch = null;
    const onStart = (e) => {
      const { clientX: x, clientY: y } = e.touches[0];
      touch = e.touches.length > 1 ? null : { x, y, next: !canScroll(1), previous: !canScroll(-1) };
    };
    const onEnd = (e) => {
      if (!touch) return;
      const dx = e.changedTouches[0].clientX - touch.x;
      const dy = e.changedTouches[0].clientY - touch.y;
      const allowed = dy < 0 ? touch.next : touch.previous;
      if (allowed && !locked() && Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx)) go(index.current - Math.sign(dy));
      touch = null;
    };

    const onKey = (e) => {
      if (typing(e.target) || e.repeat || (e.key === ' ' && e.target.closest?.('a, button'))) return;
      const dir = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 }[e.key];
      if (!dir || locked()) return;
      if (canScroll(dir)) {
        sceneOf(ids[index.current]).scrollBy({ top: dir * window.innerHeight * 0.6, behavior: 'smooth' });
        return;
      }
      go(index.current + dir);
    };

    const events = [['wheel', onWheel], ['touchstart', onStart], ['touchend', onEnd], ['keydown', onKey]];
    events.forEach(([name, fn]) => window.addEventListener(name, fn, { passive: true }));
    return () => events.forEach(([name, fn]) => window.removeEventListener(name, fn));
  }, [go, ids, paused]);

  return [current, last, go];
}

// The step this scene showed before `step`, so it can animate out. -1 when the scene has just opened.
export function usePrevious(step, active) {
  const [seen, setSeen] = useState({ step, active, old: -1 });
  if (seen.step !== step || seen.active !== active) {
    const old = seen.active && active ? seen.step : -1;
    setSeen({ step, active, old });
    return old;
  }
  return seen.old;
}

// Runs `next` after `ms` while `on`, so a scene can play through its items by itself.
export function useAutoplay(on, ms, next) {
  const saved = useRef(next);
  useEffect(() => { saved.current = next; });
  useEffect(() => {
    if (!on || still) return undefined;
    const timer = setInterval(() => { if (!document.hidden) saved.current(); }, ms);
    return () => clearInterval(timer);
  }, [on, ms]);
}
