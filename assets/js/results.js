// What changed at Shell, as a race at real speed and as a field of 100 balls.
import { $, $$, calm, wait, lock } from './shared.js';

export function race() {
  const root = $('#race'), go = $('[data-race]', root), lanes = $$('.lane', root).map((el) => {
    const track = $('.track', el);
    track.innerHTML = '<i class="runner was"></i><i class="runner now"></i><b class="clock"></b>';
    return { el, before: +el.dataset.before, after: +el.dataset.after, was: $('.was', track), now: $('.now', track), clock: $('.clock', track) };
  });
  let busy = false;
  async function run() {
    if (busy) return;
    busy = true; const unlock = lock([go]);
    await Promise.all(lanes.map(async (l) => {
      l.el.classList.remove('done', 'late'); l.clock.textContent = '';
      const drive = (el, s) => el.animate([{ left: '0%' }, { left: 'calc(100% - var(--w))' }], { duration: calm.matches ? 1 : s * 1000, easing: 'linear', fill: 'forwards' });
      const slow = drive(l.was, l.before);
      drive(l.now, l.after).finished.then(() => l.el.classList.add('done'));
      if (l.before > 60) { await wait(8600); if (!calm.matches) slow.pause(); l.clock.textContent = 'back in 15 minutes'; l.el.classList.add('late'); } else await slow.finished;
    }));
    busy = false; unlock(); go.lastChild.textContent = 'Race again';
  }
  go.addEventListener('click', run);
  new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.6 }).observe(root);
}

/** A 10 by 10 field of balls. set(kept, good) drops the rest off the board. */
export function field(box, count = 100) {
  box.innerHTML = [...Array(count)].map((_, i) => `<i style="--d:${(i * 37) % 23};--r:${((i * 53) % 90) - 45}deg"></i>`).join('');
  const balls = [...box.children];
  return (classOf) => balls.forEach((b, i) => { b.className = classOf(i); });
}
export function balls() {
  const root = $('#less'), show = field($('.balls', root)), big = $('.big', root), out = $('.say', root);
  const DATA = {
    load: [100, 20, 'Alerts now get pushed to the screen, so apps stopped asking the server all day.'],
    alarm: [100, 65, 'Neural networks that learn what healthy looks like replaced fixed limits.'],
    cost: [100, 40, 'I fine-tuned an open model on 20,000 examples, so each answer costs less.'],
    release: [100, 40, 'Automatic pipelines build, test and ship each release.'],
    bugs: [100, 70, 'Things that already worked break less often, thanks to automated tests.'],
    tests: [100, 50, 'AI helpers write the first draft of each test.'],
    plan: [100, 40, 'An AI agent drafts the plan for watching a machine. An engineer approves it.'],
    right: [71, 89, 'An AI that answers questions about sensors, tested on the same 250 questions every time I changed its prompt.'],
  };
  function set(key, first) {
    const [a, b, why] = DATA[key], up = b > a;
    show((i) => (up ? (i < a ? 'good' : i < b ? 'good fresh' : 'miss') : i < b ? '' : 'gone'));
    big.innerHTML = up ? `<b>${b}</b> right of every 100, up from ${a}` : `<b>${b}</b> left of every 100`;
    out.textContent = why;
    if (first) show(() => '');
  }
  $$('input', root).forEach((i) => i.addEventListener('change', () => set(i.value)));
  set('load', true);
  new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); setTimeout(() => set($('input:checked', root).value), 400); } }, { threshold: 0.5 }).observe(root);
}
