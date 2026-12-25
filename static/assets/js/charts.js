// The balls and test tubes that show results in the MoneyTrail report.
import { $, $$ } from './shared.js';

/** A 10 by 10 field of balls. set(kept, good) drops the rest off the board. */
export function field(box, count = 100) {
  box.innerHTML = [...Array(count)].map((_, i) => `<i style="--d:${(i * 37) % 23};--r:${((i * 53) % 90) - 45}deg"></i>`).join('');
  const balls = [...box.children];
  return (classOf) => balls.forEach((b, i) => { b.className = classOf(i); });
}

/** Test tubes that fill up to a score. items: [label, value or null]. */
export function tubes(box, max, unit = (v) => v.toFixed(3)) {
  let made = [];
  return (items, line) => {
    if (made.length !== items.length) {
      box.innerHTML = `${items.map(() => '<div class="tube"><b></b><div class="glass"><i></i></div><span></span></div>').join('')}<div class="mark"><span></span></div>`;
      made = $$('.tube', box);
    }
    made.forEach((t, i) => {
      const [label, v, best] = items[i];
      $('span', t).textContent = label; $('b', t).textContent = v === null ? '?' : unit(v);
      t.classList.toggle('best', !!best); t.classList.toggle('none', v === null);
      requestAnimationFrame(() => $('.glass i', t).style.setProperty('--h', `${((v ?? 0) / max) * 100}%`));
    });
    const mark = $('.mark', box); mark.hidden = !line;
    if (line) {
      $('span', mark).textContent = line[0];
      const place = () => { const g = $('.glass', box); mark.style.top = `${g.offsetTop + 3 + (g.offsetHeight - 6) * (1 - line[1] / max)}px`; };
      place(); if (!box.watched) { box.watched = new ResizeObserver(place); box.watched.observe(box); }
    }
  };
}
