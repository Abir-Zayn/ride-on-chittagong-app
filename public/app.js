// Choosing a stop wipes the new view onto the windscreen. A headlight switches between day and night.
(() => {
  const bus = document.querySelector('.bus'), glass = document.getElementById('glass'), board = document.getElementById('board');
  const stops = [...document.querySelectorAll('.stops button')], lamps = [...document.querySelectorAll('[data-lights]')];
  let stop = 0, night = false, run = 0;

  const view = (n, dark) => {
    const id = 'view-' + n + (dark ? '-night' : '');
    let img = document.getElementById(id);
    if (!img) {
      const name = stops[n].dataset.view + (dark ? '-night' : '');
      img = new Image(); img.id = id; img.alt = ''; img.sizes = '92vw';
      img.srcset = `/img/${name}-800.webp 800w, /img/${name}.webp 1800w`; img.src = `/img/${name}.webp`;
      glass.prepend(img);
    }
    return img;
  };
  const show = async () => {
    const turn = ++run, next = view(stop, night), old = glass.querySelector('.on');
    try { await next.decode(); } catch { /* a missing picture must not stop the page */ }
    if (turn !== run || next === old) return;
    glass.querySelectorAll('.next').forEach(i => i.classList.remove('next'));
    next.classList.add('next'); glass.classList.remove('sweep'); void glass.offsetWidth; glass.classList.add('sweep');
    glass.onanimationend = () => { old && old.classList.remove('on'); next.classList.remove('next'); next.classList.add('on'); glass.classList.remove('sweep'); };
    glass.querySelectorAll('.on').forEach(i => i !== old && i.classList.remove('on'));
  };
  stops.forEach((b, n) => {
    b.onclick = () => {
      if (n === stop) return;
      stop = n; stops.forEach((s, i) => s.setAttribute('aria-pressed', i === n));
      board.children[0].textContent = b.dataset.bn; board.children[1].textContent = b.dataset.en; show();
    };
    b.onpointerenter = () => view(n, night);
  });
  lamps.forEach(l => {
    l.onclick = () => { night = !night; bus.classList.toggle('night', night); lamps.forEach(x => x.setAttribute('aria-pressed', night)); show(); };
    l.onpointerenter = () => view(stop, !night);
  });
})();
