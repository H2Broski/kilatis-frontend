export function animateEyes(frame, mark) {
  const [badge, other] = mark.children;
  const svg = (name, props, parent) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(props))
      el.setAttribute(key, value);
    parent.append(el);
    return el;
  };
  const layer = svg(
    "svg",
    { viewBox: "0 0 1448 1086", "aria-hidden": true },
    frame,
  );
  const group = svg("g", { transform: "translate(120 120)" }, layer);
  // Cubic curves in the original illustration's pixel coordinates.
  function lid(color, top, bottom) {
    const shape = svg(
      "path",
      {
        fill: color,
        stroke: "#030407",
        "stroke-width": 8,
        "stroke-linejoin": "round",
      },
      group,
    );
    return (amount) => {
      if (amount <= 0) {
        shape.removeAttribute("d");
        return;
      }
      const edge = top.map((v, i) => v + (bottom[i] - v) * amount);
      shape.setAttribute(
        "d",
        "M" +
          top.slice(0, 2).join(" ") +
          " C" +
          top.slice(2).join(" ") +
          " C" +
          [edge[4], edge[5], edge[2], edge[3], edge[0], edge[1]].join(" ") +
          " Z",
      );
    };
  }
  const kila = [
    lid(
      "#a8e5fa",
      [71, 235, 110, 240, 154, 247, 190, 256],
      [71, 235, 74, 323, 176, 333, 190, 256],
    ),
    lid(
      "#abe4fc",
      [281, 232, 308, 206, 335, 181, 359, 159],
      [281, 232, 312, 291, 408, 249, 359, 159],
    ),
  ];
  const atis = [
    lid(
      "#a6bafa",
      [691, 210, 728, 190, 755, 176, 782, 168],
      [691, 210, 702, 280, 805, 278, 782, 168],
    ),
    lid(
      "#a5bafa",
      [810, 145, 839, 87, 897, 39, 946, 20],
      [810, 145, 857, 251, 1006, 107, 946, 20],
    ),
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const entries = [frame, mark],
    visible = new Set();
  const curve = (x1, y1, x2, y2) => {
    const cubic = (u, a, b) =>
      3 * u * (1 - u) * ((1 - u) * a + u * b) + u * u * u;
    return (x) => {
      let lo = 0,
        hi = 1;
      for (let i = 0; i < 13; i++) {
        let u = (lo + hi) / 2;
        if (cubic(u, x1, x2) < x) lo = u;
        else hi = u;
      }
      return cubic((lo + hi) / 2, y1, y2);
    };
  };
  const shut = curve(0.44, 0, 0.72, 0.45),
    open = curve(0.16, 0.78, 0.25, 1);
  function actor(lids, row, index) {
    let timer, raf;
    function paint(t) {
      lids.forEach((draw) => draw(t));
      row.style.transform = t ? "scaleY(" + (1 - 0.955 * t) + ")" : "";
    }
    function blink(repeat = false) {
      const start = performance.now(),
        speed = (index ? 1.08 : 0.96) * (0.94 + Math.random() * 0.12);
      function tick(now) {
        const ms = Math.max(0, (now - start) / speed);
        if (ms >= 256) {
          paint(0);
          if (!repeat && Math.random() < 0.17)
            timer = setTimeout(() => blink(true), 115 + Math.random() * 85);
          else timer = setTimeout(blink, 2700 + Math.random() * 3900);
          return;
        }
        paint(
          ms < 83 ? shut(ms / 83) : ms < 109 ? 1 : 1 - open((ms - 109) / 147),
        );
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    }
    return (active) => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      paint(0);
      if (active)
        timer = setTimeout(blink, 1050 + index * 1350 + Math.random() * 450);
    };
  }
  const actors = [actor(kila, badge, 0), actor(atis, other, 1)];
  let active = false;
  function sync() {
    const enabled = !!visible.size && !document.hidden && !reduced.matches;
    if (active !== enabled) {
      active = enabled;
      actors.forEach((run) => run(enabled));
    }
  }
  const watcher = new IntersectionObserver((changes) => {
    for (const c of changes)
      c.isIntersecting ? visible.add(c.target) : visible.delete(c.target);
    sync();
  });
  entries.forEach((el) => watcher.observe(el));
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);

  return () => {
    watcher.disconnect();
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", sync);
    actors.forEach((run) => run(false));
    layer.remove();
  };
}
