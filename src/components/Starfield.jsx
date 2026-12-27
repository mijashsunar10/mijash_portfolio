import { useEffect, useRef } from 'react';
import { still } from '../motion';

const COUNT = 150;
const newStar = () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 0.95 + 0.05 });

// Depth particles behind the scenes. They follow the mouse a little, and rush
// forwards or backwards when `scene` changes.
const Starfield = ({ scene, cruise = 0.018 }) => {
  const canvasRef = useRef(null);
  const warp = useRef(0);
  const last = useRef(scene);

  useEffect(() => {
    warp.current = Math.sign(scene - last.current);
    last.current = scene;
  }, [scene]);

  useEffect(() => {
    if (still) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const stars = Array.from({ length: COUNT }, newStar);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let w, h, frame, before = performance.now(), colorAt = 0, colors = ['#1fd9a0', '#7c5cff'];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onMouse = (e) => {
      mouse.tx = e.clientX / w - 0.5;
      mouse.ty = e.clientY / h - 0.5;
    };
    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(now - before, 50) / 1000;
      before = now;
      if (now - colorAt > 250) {
        const style = getComputedStyle(canvas);
        colors = [style.getPropertyValue('--accent'), style.getPropertyValue('--accent-2')];
        colorAt = now;
      }
      warp.current *= Math.exp(-dt * 3.2);
      mouse.x += (mouse.tx - mouse.x) * dt * 3;
      mouse.y += (mouse.ty - mouse.y) * dt * 3;
      const speed = cruise + warp.current * 1.5;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      stars.forEach((s, i) => {
        const oldZ = s.z;
        s.z -= speed * dt;
        if (s.z < 0.05 || s.z > 1) {
          Object.assign(s, newStar(), { z: s.z < 0.05 ? 1 : 0.06 });
          return;
        }
        const at = (z) => [
          w / 2 + ((s.x - mouse.x * 0.12) / z) * w * 0.32,
          h / 2 + ((s.y - mouse.y * 0.12) / z) * h * 0.32,
        ];
        const [x, y] = at(s.z);
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) return;
        const [px, py] = at(oldZ + speed * 0.03);
        ctx.globalAlpha = (1 - s.z) * 0.75;
        ctx.strokeStyle = colors[i % 2];
        ctx.lineWidth = (1 - s.z) * 2.6 + 0.4;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x + 0.1, y);
        ctx.stroke();
      });
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMouse, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMouse);
    };
  }, [cruise]);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
};

export default Starfield;
