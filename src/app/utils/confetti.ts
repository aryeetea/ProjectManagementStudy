// Simple canvas confetti utility — no external dependency needed
export function fireConfetti(options?: { colors?: string[]; particleCount?: number }) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = options?.colors ?? ["#3b82f6", "#8b5cf6", "#f59e0b", "#10b981", "#ef4444", "#f97316"];
  const count = options?.particleCount ?? 140;

  interface Particle {
    x: number; y: number; vx: number; vy: number;
    w: number; h: number; color: string; angle: number; spin: number; opacity: number;
  }

  const particles: Particle[] = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: -10,
    vx: (Math.random() - 0.5) * 6,
    vy: Math.random() * 4 + 2,
    w: Math.random() * 10 + 6,
    h: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.2,
    opacity: 1,
  }));

  let rafId: number;
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06; // gravity
      p.angle += p.spin;
      p.opacity = Math.max(0, p.opacity - 0.008);
      if (p.y < canvas.height + 20) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (alive) {
      rafId = requestAnimationFrame(draw);
    } else {
      canvas.remove();
    }
  };
  rafId = requestAnimationFrame(draw);
  setTimeout(() => { cancelAnimationFrame(rafId); canvas.remove(); }, 4000);
}
