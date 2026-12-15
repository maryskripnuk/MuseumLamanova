(() => {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (!finePointer.matches) return;

  const svgNS = 'http://www.w3.org/2000/svg';
  const cursor = document.createElementNS(svgNS, 'svg');
  cursor.classList.add('thread-cursor');
  cursor.setAttribute('aria-hidden', 'true');
  cursor.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
  cursor.setAttribute('preserveAspectRatio', 'none');

  const thread = document.createElementNS(svgNS, 'path');
  thread.classList.add('thread-cursor-thread');
  const needle = document.createElementNS(svgNS, 'path');
  needle.classList.add('thread-cursor-needle');
  cursor.append(thread, needle);
  document.body.append(cursor);
  document.documentElement.classList.add('thread-cursor-ready');

  const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
  const needlePoint = { ...pointer };
  const tail = Array.from({ length: 10 }, () => ({ ...pointer }));
  let visible = false;
  let frame = 0;

  function move(event) {
    if (event.pointerType !== 'mouse') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!visible) {
      visible = true;
      cursor.classList.add('is-visible');
      needlePoint.x = pointer.x;
      needlePoint.y = pointer.y;
      tail.forEach(point => { point.x = pointer.x; point.y = pointer.y; });
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function draw() {
    frame = 0;
    needlePoint.x += (pointer.x - needlePoint.x) * .78;
    needlePoint.y += (pointer.y - needlePoint.y) * .78;
    let previous = needlePoint;
    for (const point of tail) {
      point.x += (previous.x - point.x) * .25;
      point.y += (previous.y - point.y) * .25;
      previous = point;
    }

    const eye = { x: needlePoint.x + 13, y: needlePoint.y - 19 };
    const points = [eye, ...tail];
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length - 1; i++) {
      const midX = (points[i].x + points[i + 1].x) / 2;
      const midY = (points[i].y + points[i + 1].y) / 2;
      d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
    }
    thread.setAttribute('d', d);
    needle.setAttribute('d', `M ${needlePoint.x.toFixed(1)} ${needlePoint.y.toFixed(1)} l 13 -19 M ${needlePoint.x + 11} ${needlePoint.y - 18} q 3 -5 6 -2 q 2 3 -2 5`);

    const tailMoving = tail.some(point => Math.hypot(needlePoint.x - point.x, needlePoint.y - point.y) > .35);
    if (Math.abs(pointer.x - needlePoint.x) + Math.abs(pointer.y - needlePoint.y) > .25 || tailMoving) {
      frame = requestAnimationFrame(draw);
    }
  }

  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerout', event => {
    if (!event.relatedTarget) {
      visible = false;
      cursor.classList.remove('is-visible');
    }
  });
  addEventListener('resize', () => cursor.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`), { passive: true });
  addEventListener('blur', () => { visible = false; cursor.classList.remove('is-visible'); });
})();
