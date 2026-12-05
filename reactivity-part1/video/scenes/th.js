// Hand Target: Teaching Touch (script/lesson-touch.json). A general section used in Everyday Manners and Understanding Dog Behavior.
// Every slide is the same calm layout: heading at the top, one icon row per narration beat at the left, and at the right
// either Tori's clip in the video frame (the clip plays after the narration, with its own sound) or a still from one of her clips.
//   th00intro  title slide            th00plan  where we're headed (three cards)
//   th01s01    what touch is          th02s01..s09  teaching touch       th03s01..s05  sending your dog to someone else, close
(() => {
  const { at, put } = TM;

  /** Rows that land on their beats. rows: [icon, html, beat, phrase, fb] */
  function rowsCol(ctx, rows, o) {
    const { stage, tl } = ctx;
    const col = put(stage, K.el('div', 'tm-col'), 100, o.top ?? 300, { width: (o.w ?? 740) + 'px', gap: (o.gap ?? 30) + 'px' });
    const els = rows.map(([icon, html, beat, phrase, fb], i) => {
      const num = typeof icon === 'number' ? icon : (o.nums ? i + 1 : undefined);
      const n = TM.row(col, typeof icon === 'number' ? null : icon, html, { size: o.size ?? 31, num });
      A.in(tl, n, at(ctx, beat, phrase || '', fb ?? 0.15), 'fadeRight', { dur: 0.6 });
      return n;
    });
    return { col, els };
  }

  /** A clip slide: Tori's video in the frame at right, rows at left, centred on the frame. */
  function clipSlide(id, heading, rows, o = {}) {
    registerScene(id, ctx => {
      TM.style(ctx.stage);
      const hd = TM.head(ctx, 'touch', heading, { size: o.hsize ?? 64 });
      const vf = TM.videoFrame(ctx);
      const r = rowsCol(ctx, rows, { w: 740, gap: o.gap ?? 28, size: o.size ?? 30 });
      const [, by, , bh] = vf.box;
      r.col.style.top = Math.max(290, Math.round(by + bh / 2 - r.col.offsetHeight / 2)) + 'px';
      if (o.after) o.after(ctx, { hd, vf, r });
    });
  }

  /** A still slide: one of Tori's frames, shown whole at right, rows at left. */
  function stillSlide(id, heading, rows, still, o = {}) {
    registerScene(id, ctx => {
      const { stage, tl } = ctx;
      TM.style(stage);
      const hd = TM.head(ctx, 'touch', heading, { size: o.hsize ?? 64 });
      const W = 820, H = Math.round(W * still.nat[1] / still.nat[0]);
      const ph = TM.pic(stage, still.src, { x: 1820 - W, y: 330, w: W, h: H, nat: still.nat, radius: 22 });
      tl.fromTo(ph.wrap, { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' }, 0.35);
      const r = rowsCol(ctx, rows, { w: 1820 - W - 100 - 90, gap: o.gap ?? 28, size: o.size ?? 31, nums: o.nums });
      r.col.style.top = Math.max(290, Math.round(330 + H / 2 - r.col.offsetHeight / 2)) + 'px';
      if (still.ring) TM.fx.ring(tl, ph.sv, ph.P(...still.ring), at(ctx, still.ringBeat ?? 0, still.ringPhrase || '', 0.5), { n: 2, r: 34 });
      if (o.after) o.after(ctx, { hd, ph, r });
    });
  }

  const STILL = {
    jeter: { src: 'th_still_touch.jpg', nat: [1280, 720] },
    daycare: { src: 'th_still_daycare.jpg', nat: [1280, 720] },
  };

  registerScene('th00intro', ctx => SKIT.titleSlide(ctx));

  registerScene('th00plan', ctx => SKIT.planSlide(ctx, [
    { ...SKIT.PLAN.why, lab: 'Part 1', icon: 'hand', text: 'What touch is, and *why it helps*' },
    { ...SKIT.PLAN.gain, lab: 'Part 2', icon: 'graduation-cap', text: 'Teaching it, *step by step*' },
    { ...SKIT.PLAN.how, lab: 'Part 3', icon: 'users', text: 'Touching *someone else’s hand*' },
    { ...SKIT.PLAN.gain, lab: 'Part 4', icon: 'star', text: 'Advanced skills, *rarely needed*' },
  ], [[], [], [], []]));

  // ---------------------------------------------------------------- Part 1
  // what touch is: the definition, then four small clips side by side, each appearing (and playing, muted) as its use is named
  registerScene('th01s01', ctx => {
    const { stage, tl } = ctx;
    TM.style(stage);
    TM.head(ctx, 'touch', 'What touch is');
    // left: the definition, then one numbered row per use; right: a 2 x 2 grid of Tori's clips, each appearing (muted) as its use is named
    const col = put(stage, K.el('div', 'tm-col'), 100, 300, { width: '540px', gap: '26px' });
    const d = TM.row(col, 'hand', 'A *nose bump* to your open palm', { size: 34 });
    A.in(tl, d, at(ctx, 0, 'nose', 0.3), 'fadeRight', { dur: 0.6 });
    const few = K.el('div', 'th-few', 'Just a few uses');
    Object.assign(few.style, { marginTop: '18px', font: '700 24px/1 var(--font-body)', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--green-dark)' });
    col.appendChild(few);
    A.in(tl, few, at(ctx, 1, 'just a few', 0.2), 'fadeUp', { dur: 0.5 });
    (ctx.info.tiles || []).forEach((t, i) => {
      const r = TM.row(col, null, t.label, { num: i + 1, size: 30 });
      A.in(tl, r, Math.max(0.4, t.at - 0.3), 'fadeRight', { dur: 0.5 });
      const [x, y, w, h] = t.box, B = 8;
      const fr = put(stage, K.el('div', 'tm-frame'), x - B, y - B, { width: w + 2 * B + 'px', height: h + 2 * B + 'px' });
      const scr = put(fr, K.el('div', 'scr'), B, B, { width: w + 'px', height: h + 'px' });
      const img = K.el('img'); img.src = '../assets/img/' + t.poster; img.style.objectFit = 'contain'; scr.style.background = '#2a2f26'; scr.appendChild(img);
      // the number sits just left of the frame, clear of the clip, so the playing clip never covers it
      const n = put(stage, K.el('div', 'th-num', String(i + 1)), x - B - 58, y - B, { position: 'absolute', width: '46px', height: '46px', borderRadius: '50%',
        background: 'var(--green)', color: '#fff', font: '700 24px/46px var(--font-body)', textAlign: 'center', boxShadow: '0 6px 14px rgba(40,60,20,0.25)', zIndex: 6 });
      tl.fromTo(fr, { opacity: 0, y: 30, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' }, Math.max(0.3, t.at - 0.5));
      A.in(tl, n, Math.max(0.4, t.at - 0.2), 'pop', { dur: 0.4 });
    });
  });

  // ---------------------------------------------------------------- Part 2
  clipSlide('th02s01', 'Teaching touch', [
    ['hand', 'Palm flat, *a few inches* away', 0, 'palm', 0.2],
    ['pause', 'Hold still: *your dog comes to you*', 1, 'hold your hand still', 0.2],
    [1, 'Mark the *instant of contact*', 2, 'mark the moment', 0.3],
    [2, 'Take your hand *away*', 3, 'take your target', 0.2],
    [3, 'Treat *to the mouth*', 3, 'deliver', 0.3],
    ['timer', 'Out *briefly*, then present it again', 4, 'briefly', 0.3],
    ['smile', 'Grabbing for a treat is *normal*', 5, 'grab', 0.3],
  ], { gap: 16, size: 28 });

  stillSlide('th02s02', 'If your dog is having trouble', [
    ['search', 'No touch? *Closer*, mark any interaction', 0, 'make it easier', 0.2],
    ['rotate-cw', 'Pawing or confused? *Turn your hand*', 1, 'paws', 0.2],
    ['droplet', 'Licking? *Mark earlier*', 2, 'licks', 0.3],
    ['check-check', 'Practice until it’s *immediate*', 3, 'immediately', 0.3],
  ], { src: 'th_still_jeter.jpg', nat: [1280, 720] });

  stillSlide('th02s03', 'Adding distance', [
    ['arrow-right-left', 'Distance *before* the cue', 0, 'before', 0.3],
    ['footprints', 'A step or two *to reach it*', 1, 'step or two', 0.3],
    ['trending-up', 'Build it *gradually*', 2, 'gradually', 0.3],
    ['undo-2', 'Hesitates? *A little closer*', 2, 'hesitates', 0.3],
  ], { src: 'th_still_distance.jpg', nat: [1280, 720] });

  clipSlide('th02s04', 'Adding the cue', [
    ['message-circle', 'Say *“Touch”*', 0, 'touch', 0.4],
    ['pause', 'Pause, *then* present your hand', 0, 'pause', 0.4],
    ['split', 'Two *separate* actions', 1, 'separate', 0.3],
    ['list-ordered', 'The word *always first*', 2, 'comes first', 0.3],
  ]);

  clipSlide('th02s05', 'More than one touch', [
    ['copy', 'More than one touch *before the treat*', 0, 'more than one', 0.3],
    ['heart', 'Praise, then *mark the second*', 1, 'praise', 0.3],
    ['shuffle', 'Build slowly, *keep it varied*', 2, 'varied', 0.3],
  ]);

  clipSlide('th02s06', 'Using it in real life', [
    ['arrow-down-left', 'Call your dog *to you*', 1, 'call your dog', 0.2],
    ['door-open', 'Through *doorways*', 1, 'doorway', 0.3],
    ['users', 'An alternative to *jumping on guests*', 1, 'jumping', 0.3],
    ['footprints', 'Back to your side *on walks*', 2, 'walk', 0.3],
  ]);

  clipSlide('th02s07', 'Holding the touch', [
    ['info', 'Intermediate: *you might not need it*', 0, 'intermediate', 0.3],
    ['timer', 'Wait a fraction longer *to mark*', 1, 'fraction', 0.3],
    ['trending-up', 'Build duration *in small steps*', 2, 'small steps', 0.3],
  ]);

  clipSlide('th02s07b', 'Holding the touch', [
    ['move', 'Move your hand *slightly*', 0, 'move your hand', 0.3],
    ['repeat', 'Two misses in a row? *Make it easier*', 1, 'twice in a row', 0.3],
    ['check', 'Then he *gets it right*', 1, 'successfully', 0.3],
  ]);

  clipSlide('th02s08', 'Responding to the word alone', [
    ['star', 'Advanced: *the word, not the hand*', 0, 'advanced', 0.3],
    ['hand', 'Hand out, but cue *“Sit”*', 1, 'like sit', 0.3],
    ['check', 'Sits: *mark and treat*', 2, 'sits', 0.2],
    ['rotate-ccw', 'Touches: *no mark, reset*', 2, 'touch your hand instead', 0.3],
    ['shuffle', 'Mix in with *regular touches*', 3, 'mix', 0.3],
  ], { size: 29, gap: 22, hsize: 60 });

  clipSlide('th02s09', 'Touching an object', [
    ['sticky-note', 'A *sticky note* on a wall', 0, 'sticky note', 0.3],
    ['send', 'Send them *from a distance*', 0, 'distance', 0.5],
    ['door-closed', 'A building block: *closing a door*', 1, 'close a door', 0.3],
  ]);

  // ---------------------------------------------------------------- Part 3
  clipSlide('th03s01', 'Touch to say hello', [
    ['hand', 'Touch *someone else’s hand*', 0, 'another person', 0.3],
    ['undo-2', 'Then *back to you* for the treat', 1, 'comes back', 0.3],
    ['paw-print', 'Four paws *on the floor*', 1, 'four paws', 0.3],
    ['timer', 'Brief *on purpose*: less excitement', 2, 'on purpose', 0.3],
    ['eye', 'In the video: *the white lab*', 4, 'white lab', 0.3],
  ], { size: 28, gap: 18, after(ctx, { r }) {
    const { stage, tl } = ctx;
    MG.css(stage);
    const c = MG.callout(stage, 'The person they greet *never gives the treat*.', { x: 100, y: 0, w: 740, size: 28 });
    c.style.top = (r.col.offsetTop + r.col.offsetHeight + 30) + 'px';
    tl.fromTo(c, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, at(ctx, 3, 'never gives', 0.3));
  } });

  clipSlide('th03s02', 'Step 1: Start close', [
    ['flame', 'Warm up with *your own hand*', 0, 'warming up', 0.3],
    ['users', 'Right next to *the other person*', 1, 'right next to', 0.3],
    ['layers', 'Your hand *over theirs*', 1, 'over theirs', 0.3],
    ['circle-dot', 'Mark, *walk away*, then treat', 2, 'walk away', 0.3],
  ]);

  clipSlide('th03s03', 'Step 2: Add some distance', [
    ['arrow-right-left', 'A little *distance*', 0, 'distance', 0.3],
    ['undo-2', 'Back to you *for the treat*', 1, 'return', 0.3],
    ['hand', 'Their hand *appears on cue*', 2, 'wait until', 0.3],
    ['puzzle', 'Every dog is different: *problem solve*', 3, 'different', 0.3],
    ['triangle-alert', 'Here, too much distance: *we should have ended sooner*', 4, 'too much distance', 0.3],
  ], { size: 28, gap: 20 });


  // ---------------------------------------------------------------- close
  registerScene('th03s05', ctx => {
    const { stage, tl, end } = ctx;
    TM.style(stage);
    const hd = TM.head(ctx, 'touch', 'Key points and your assignment');
    const r = rowsCol(ctx, [
      ['hand', 'Touch: *a nose bump* to your open palm', 0, 'nose bump', 0.3],
      ['circle-dot', 'Mark the contact, *treat to the mouth*', 1, 'mark', 0.2],
    ], { w: 1080, top: 300, size: 34 });
    const ws = put(stage, K.el('div', 'tm-col'), 100, 0, { width: '1080px', gap: '22px' });
    // a tall placeholder at right until Tori's picture arrives
    const hold = put(stage, K.el('div'), 1340, 290, { position: 'absolute', width: '480px', height: '660px', boxSizing: 'border-box', borderRadius: '22px', border: '4px dashed #c9dcb4', background: 'var(--green-mist)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' });
    hold.innerHTML = K.icon('image').outerHTML + '<div style="font:700 24px/1 var(--font-body);letter-spacing:4px;text-transform:uppercase;color:#8fb86a">Picture coming</div>';
    Object.assign(hold.querySelector('svg').style, { width: '84px', height: '84px', color: '#a9c98a', strokeWidth: 1.8 });
    tl.fromTo(hold, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.35);
    ws.style.top = (r.col.offsetTop + r.col.offsetHeight + 60) + 'px';
    const lab = K.el('div', 'th-asg', 'Your assignment');
    Object.assign(lab.style, { font: '700 26px/1 var(--font-body)', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--green-dark)' });
    ws.appendChild(lab);
    A.in(tl, lab, at(ctx, 2, 'assignment', 0.2), 'fadeUp', { dur: 0.5 });
    [['A few reps at a time, *somewhere quiet*', 2, 'few repetitions'], ['Then *a little distance*', 3, 'distance'], ['Then *add the cue*', 3, 'add the cue']].forEach(([h, b, p], i) => {
      const n = TM.row(ws, null, h, { num: i + 1, size: 34 });
      A.in(tl, n, at(ctx, b, p, 0.3), 'fadeRight', { dur: 0.6 });
    });
    SKIT.logoClose(ctx, end(4) + 0.8, [...hd.all, r.col, ws, hold]);
  });
})();
