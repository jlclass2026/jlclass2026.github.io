let animation = 0;
let canvas;

export function stopCelebration() {
  cancelAnimationFrame(animation);
  if (canvas) canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

export function celebrate(surface) {
  stopCelebration();
  canvas = surface;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const particles = [];
  const colours = ['#ffd77e', '#fff4c8', '#86f0ce', '#63b8ff', '#ff826d', '#e6b4ff'];
  const start = performance.now();
  let last = start;
  let eventIndex = 0;
  const bursts = [
    [390,.12,.63], [390,.88,.63], [930,.5,.34], [1480,.24,.28], [1710,.78,.25],
    [2170,.5,.45], [2840,.18,.36], [3100,.82,.4], [3900,.46,.22], [4450,.64,.32]
  ];
  function resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
      canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    return { w, h };
  }
  function burst(x, y, w, directional) {
    for (let i = 0; i < 55; i++) {
      const angle = directional ? -Math.PI / 2 + (Math.random() - .5) * 2.8 : Math.random() * Math.PI * 2;
      const speed = (90 + Math.random() * 340) * Math.min(1.3, Math.max(.65, w / 920));
      particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 75,
        spin: Math.random() * 10 - 5, rotation: Math.random() * 6.28, size: 3 + Math.random() * 6,
        age: 0, life: 1.25 + Math.random() * 1.8, colour: colours[i % colours.length], star: i % 5 === 0 });
    }
  }
  function tick(now) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { stopCelebration(); return; }
    const {w,h} = resize();
    const dt = Math.min(.045, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, w, h);
    while (eventIndex < bursts.length && now - start >= bursts[eventIndex][0]) {
      const [, x, y] = bursts[eventIndex];
      burst(w * x, h * y, w, eventIndex < 2);
      eventIndex++;
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age > p.life || p.y > h + 15) { particles.splice(i, 1); continue; }
      p.vy += 180 * dt; p.vx *= Math.exp(-.45 * dt);
      p.x += p.vx * dt; p.y += p.vy * dt; p.rotation += p.spin * dt;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.min(1, (p.life - p.age) * 1.8);
      ctx.fillStyle = p.colour;
      if (p.star) {
        ctx.beginPath();
        for (let n = 0; n < 8; n++) {
          const a = n * Math.PI / 4, r = n % 2 ? p.size * .3 : p.size;
          if (n === 0) ctx.moveTo(r, 0); else ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r);
        }
        ctx.closePath(); ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, Math.max(1, p.size * .65 * Math.abs(Math.cos(p.age * 4))));
      }
      ctx.restore();
    }
    if (eventIndex < bursts.length || particles.length) animation = requestAnimationFrame(tick);
  }
  animation = requestAnimationFrame(tick);
}
