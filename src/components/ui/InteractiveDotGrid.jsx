import { useEffect, useRef } from 'react';

const GRID_SPACING = 22;
const BASE_RADIUS = 1.35;
const MAX_RADIUS = 3.1;
const REPEL_RADIUS = 125;
const REPEL_STRENGTH = 18;
const ACCENT_COLORS = ['#2EE59D', '#60A5FA', '#C4B5FD'];

export default function InteractiveDotGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let dpr = window.devicePixelRatio || 1;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = null;

    let cols = 0;
    let rows = 0;
    let dots = [];
    let idleDotColor = 'rgba(20, 20, 20, 0.14)';
    let activeDotStroke = '#141414';

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      idleDotColor = styles.getPropertyValue('--dot-idle').trim() || 'rgba(20, 20, 20, 0.14)';
      activeDotStroke = styles.getPropertyValue('--dot-stroke').trim() || '#141414';
    };

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const buildGrid = () => {
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / GRID_SPACING) + 1;
      rows = Math.ceil(height / GRID_SPACING) + 1;
      dots = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * GRID_SPACING + GRID_SPACING / 2;
          const baseY = r * GRID_SPACING + GRID_SPACING / 2;
          dots.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
            energy: 0,
            accent: ACCENT_COLORS[(r + c) % ACCENT_COLORS.length],
          });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = idleDotColor;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        ctx.beginPath();
        ctx.arc(d.baseX, d.baseY, BASE_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      let needsAnotherFrame = pointer.active;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let targetX = d.baseX;
        let targetY = d.baseY;
        let targetEnergy = 0;

        if (pointer.active) {
          const dx = d.baseX - pointer.x;
          const dy = d.baseY - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < REPEL_RADIUS * REPEL_RADIUS) {
            const dist = Math.sqrt(distSq) || 0.001;
            const force = 1 - dist / REPEL_RADIUS;
            const eased = force * force;
            targetX = d.baseX + (dx / dist) * eased * REPEL_STRENGTH;
            targetY = d.baseY + (dy / dist) * eased * REPEL_STRENGTH;
            targetEnergy = force;
          }
        }

        // Smooth spring interpolation
        d.x += (targetX - d.x) * 0.18;
        d.y += (targetY - d.y) * 0.18;
        d.energy += (targetEnergy - d.energy) * 0.16;

        if (
          Math.abs(d.x - targetX) > 0.08 ||
          Math.abs(d.y - targetY) > 0.08 ||
          d.energy > 0.01
        ) {
          needsAnotherFrame = true;
        }

        const radius = BASE_RADIUS + (MAX_RADIUS - BASE_RADIUS) * d.energy;

        if (d.energy > 0.04) {
          // Highlighted magnetic repelled dot
          ctx.globalAlpha = 0.25 + d.energy * 0.75;
          ctx.fillStyle = d.accent;
          ctx.beginPath();
          ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = d.energy * 0.85;
          ctx.strokeStyle = activeDotStroke;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = idleDotColor;
          ctx.beginPath();
          ctx.arc(d.x, d.y, BASE_RADIUS, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (needsAnotherFrame) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        animationFrameId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) return;
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      startLoop();
    };

    const handleMouseLeave = () => {
      pointer.active = false;
      startLoop();
    };

    const handleResize = () => {
      buildGrid();
      if (prefersReducedMotion) {
        drawStatic();
      } else {
        startLoop();
      }
    };

    buildGrid();
    syncThemeColors();
    drawStatic();

    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }
    window.addEventListener('resize', handleResize);

    const themeObserver = new MutationObserver(() => {
      syncThemeColors();
      if (prefersReducedMotion) {
        drawStatic();
      } else {
        startLoop();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      themeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
