(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Typing effect ---------- */
  const roles = [
    'Marketing Executive',
    'Inside Sales',
    'Lead Generation',
    'MCA (Generative AI) student'
  ];
  const typed = $('#typed');
  let ri = 0, ci = 0, del = false;
  function type() {
    const word = roles[ri];
    typed.textContent = word.slice(0, ci);
    if (!del && ci < word.length) { ci++; setTimeout(type, 70); }
    else if (!del) { del = true; setTimeout(type, 1400); }
    else if (ci > 0) { ci--; setTimeout(type, 35); }
    else { del = false; ri = (ri + 1) % roles.length; setTimeout(type, 300); }
  }
  reduced ? (typed.textContent = roles[0]) : type();

  /* ---------- Scroll progress + glow ---------- */
  const fill = $('#scrollFill');
  addEventListener('scroll', () => {
    const h = document.documentElement;
    fill.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
  }, { passive: true });

  const glow = $('#glow');
  addEventListener('pointermove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Count-up stats ---------- */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count;
      let n = 0;
      const step = () => {
        n += .08;
        if (n >= end) { el.textContent = end; return; }
        el.textContent = Math.floor(n);
        requestAnimationFrame(step);
      };
      reduced ? (el.textContent = end) : step();
      cio.unobserve(el);
    });
  }, { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- Pipeline rail active state ---------- */
  const stages = ['lead', 'qualified', 'followup', 'won'];
  const railLinks = $$('.rail a');
  const sio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        railLinks.forEach(a => a.classList.toggle('active', a.dataset.stage === en.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  stages.forEach(id => sio.observe($('#' + id)));

  /* ---------- 3D tilt ---------- */
  if (!reduced && matchMedia('(hover:hover)').matches) {
    $$('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-2px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    /* magnetic buttons */
    $$('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * .18}px, ${y * .25}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Interactive lead qualifier ---------- */
  const answers = {
    leads: {
      title: 'Lead generation: finding the right prospects',
      pts: [
        'Research target markets and prospects to identify potential leads',
        'Apply prospecting and market research skills from my business development training',
        'Use Python and SQL to organise and analyse lead data'
      ]
    },
    qualify: {
      title: 'Lead qualification: focus on what converts',
      pts: [
        'Qualify leads and prioritise prospects for follow-up',
        'Apply the sales strategy frameworks from my company training',
        'Keep the pipeline clean so the team spends time on the right prospects'
      ]
    },
    followup: {
      title: 'Follow-ups: no prospect left behind',
      pts: [
        'Run structured follow-ups that keep prospects moving through the sales process',
        'Communicate clearly with prospects in Tamil and English',
        'Work toward defined targets, with performance reviewed regularly'
      ]
    },
    data: {
      title: 'Data-informed outreach',
      pts: [
        'MCA (Generative AI) student with Python, SQL, MySQL and data analysis skills',
        'Hands-on with machine learning projects, including an AI shopping assistant',
        'Bring a technical mindset into sales and marketing work'
      ]
    }
  };
  const out = $('#qResult');
  function showNeed(key) {
    const a = answers[key];
    out.classList.remove('swap');
    void out.offsetWidth;
    out.innerHTML = `<h4>${a.title}</h4><ul>${a.pts.map(p => `<li>${p}</li>`).join('')}</ul>`;
    out.classList.add('swap');
  }
  $$('.q-btn').forEach(b => b.addEventListener('click', () => {
    $$('.q-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    showNeed(b.dataset.need);
  }));
  showNeed('leads');

  /* ---------- Contact form -> mailto ---------- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#fName').value.trim();
    const email = $('#fEmail').value.trim();
    const msg = $('#fMsg').value.trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n- ${name} (${email})`);
    location.href = `mailto:esanthosh000@gmail.com?subject=${subject}&body=${body}`;
  });

  /* ---------- Background: connected nodes flowing like a pipeline ---------- */
  const cv = $('#bg'), ctx = cv.getContext('2d');
  let W, H, pts = [], mouse = { x: -999, y: -999 };
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * dpr;
    H = cv.height = innerHeight * dpr;
    cv.style.width = innerWidth + 'px';
    cv.style.height = innerHeight + 'px';
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    const n = Math.min(70, Math.floor(innerWidth / 18));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      vx: (Math.random() - .5) * .25,
      vy: .15 + Math.random() * .35,
      r: 1 + Math.random() * 1.6
    }));
  }
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  resize();

  function frame() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.y > innerHeight + 10) { p.y = -10; p.x = Math.random() * innerWidth; }
      if (p.x < -10) p.x = innerWidth + 10;
      if (p.x > innerWidth + 10) p.x = -10;
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 120) { p.x += (p.x - mouse.x) * .01; p.y += (p.y - mouse.y) * .01; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = 'rgba(52,211,153,.7)';
      ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 120) {
          ctx.strokeStyle = `rgba(34,211,238,${(1 - d / 120) * .18})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  reduced ? null : frame();
})();
