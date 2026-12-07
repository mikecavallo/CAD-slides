# Calling All Dogs course videos: handoff notes

Read this first in any new session. The project lives in `reactivity-part1/` (see its README for the build
pipeline). This file records the state, decisions and working agreements from earlier sessions.

## The project

- Trainer and narrator: **Tori Ganino, BS, CDBC, CPDT-KA**, Calling All Dogs (callingalldogsny.com).
  Refer to Tori by name; pronouns were never stated, so do not assume any.
- Presentation: **"Understanding Dog Behavior"** (renamed by Tori in Chapter 2 round 4; it was "Getting Started with
  Dog Behavior: Understanding Reactivity and Aggression"), a narrated, animated slide video (HTML + GSAP scenes rendered to MP4, synced to Tori's recorded voice).
- Script source of truth: Tori's Google Doc "Reactivity & Aggression Part 1: Script v4 (one chapter)",
  id `13FHWVCWAWskM90w2_UFwAlC1o68YjxhpX_XuGuxaYDE` (read it with the Google Drive connector; Claude cannot
  edit it, so give Tori paste-ready text). Everything above "END OF FIRST CHAPTER MATERIAL" is Chapter 1. Between
  that line and "END CHAPTER 2 MATERIAL" is **Chapter 2: Your Dog's Baseline** (renamed from "Understanding Your Dog's Baseline") (CH02,S01 to S12, the
  water-in-a-pot chapter). Below that is older draft material (ABCs, function, four directions, leash walks,
  warning signals) for later chapters; Chapter 3 is the ABCs, and Chapter 4 adds heat and the thermometer to the pot. Sync the lesson
  file to the doc before every build; the doc wins.

## Current structure (Chapter 1 is finished, pending Tori's later edits)

- `ch00` Welcome: `ch00s01` title slide (headshot, training photo, name and credentials).
- `ch01` "Starting with the Basics": the chapter card plays first, then `ch00s02` the plan slide (id kept so
  its recording still matches; cards: Why you're here / What you'll gain / How we'll get there; steps:
  "The difference between reactivity and aggression", "The ingredients that shape behavior"), then
  `ch01s01` to `ch01s12` without `ch01s11` (definitions, look beyond the label, why, the seven bowl ingredients, putting
  it together; the Pain slide ch01s11 was removed in Chapter 2 round 12, its code is still in c1d.js but unused). Last slide (ch01s12) now matches Chapter 2: after the eight chips drop in, the bowl steps aside, a glass
  pot of water slides in ("Next: the water they go into"), then "Next chapter: Your Dog's Baseline"; new closing line
  "Next, we'll look at that water: your dog's baseline." (needs Tori's re-record, with the rest of ch01s12).
- Scene code: `video/scenes/c0.js` (ch00s01, ch00s02), `c1a.js` to `c1e.js` (chapter 1), shared bowl module
  `c1_bowl.js`. Older versions are in `video/scenes/archive/` and `script/archive/`.

## Chapter 2 video (built, preview voice only)

- Its own video and lesson file: `script/lesson-ch2.json`. Every tool takes it through the `LESSON` env var:
  `LESSON=lesson-ch2.json python3 tools/timing.py ...` (no variable = the Chapter 1 video). Only one lesson's
  timing lives in `build/` at a time, so re-run timing when switching.
- Order: `ch02intro` (title slide, like ch00s01, with "Chapter 2: Understanding Your Dog's Baseline"), the chapter
  card, `ch02plan` (Why it matters / What you'll gain / How we'll get there, three steps), then `ch02s01` to `ch02s12`.
  The intro and plan narration were written by Claude (not in the doc yet); Tori was sent paste-ready text.
- Scene code: `video/scenes/c2a.js` to `c2f.js`, shared pot module `c2_pot.js` (glass pot, water level tweens,
  drips, floating chips, the "room left" bracket, the drawn dog, logo close). Area colours: physical teal,
  activity blue, emotions olive, environment deep green (no red or orange for areas; red/amber only for bad things).
- Tori's round 1 feedback (applied): the title slide keeps the presentation title unchanged, chapter is a tag with
  Chapter 1's amber fuel chip; s01 pours the bowl's ingredients into the pot and the fuel chip melts in as water;
  the eight ingredients float in every pot and ride the water level; factors that raise the water are red/amber
  pills that drip in (never chip tokens); fixes lift drops out; s07 "different for each dog" sentence and slides
  removed, "more on this later" sits on the beam slide; s08 is a three-step strip, not a graph; s12 has a new line
  naming the water (only the water, NOT the ingredients) "distant antecedents". Last slide frames: Part 1 = the ingredients
  (Chapter 1), Part 2 = the water (this chapter) = distant antecedents; Part 3 = temperature (next).
- Round 2 feedback (applied): title slide has only "Chapter 2" in the kicker (chapter title lives on the chapter card);
  the fuel chip is a blue water drop in both chapters (the fuel IS the water, the baseline; c1d.js ch01s12 changed but
  Chapter 1's narrated video still needs a re-render once Tori re-uploads the Ch01 takes); s01 says "Additional factors
  that can be" and has a new line about adding the ingredients to the pot; s06 has a new stoic-dog line and time line;
  activity area and physical activity use the two-paw icon ("paws", defined in c2_pot.js); s08 is a clean graph again
  (legend, events under the axis); "What you can handle".
- Round 3 feedback (applied and rendered): never call it a "fuel chip", it is just a water drop ("One more
  piece: the water", Chapter 1 line rewritten in lesson.json, needs Tori's re-record of ch01s12); intro narration ends
  at the presentation title, the narrated chapter card `ch02card` ("This is Chapter 2...") replaces the auto bumper
  (chapter `"bumper": false`); welcome chapter num 2 so the footer tab shows 2; s01: "These can be changed, managed, or
  improved" / "The rest can't be changed", ingredients go into an empty pot first, then the water ("The water = your
  dog's baseline"); activity area colour blue; s07 Goldilocks line and beat; mental activity light blue; s11 factor
  pills turn green instead of new text; s12 "What triggered the reaction?"; logo close shows Tori's name and credentials.
- Round 4 feedback (applied): presentation title is now "Understanding Dog Behavior" (both title slides, both lessons;
  ch00s01 needs a re-record); no "one more piece" anywhere (Chapter 1 line: "something else ... the water they go into",
  on-screen "Next: the water they go into"); s01 combines the changed/managed/improved message into one header over the
  four returning ingredients plus a dashed "More factors in this chapter" pill; s01 ends with the ingredients in an
  EMPTY pot ("First: your dog's baseline"), the water first pours in on s03; puppies icon is a paw print; s06 stoic chart
  has only pain and time on its axes, "Looks fine on the outside" and the limp as notes on the line.
- Round 5 feedback (applied): chapter title "Your Dog's Baseline" (card, s01 heading, narration "This is Chapter 2: Your
  Dog's Baseline."); s01 beat 2 shows only the header words lighting up; physical health teal; drawn dog's collar runs
  across the whole neck under the ear; s07 line "less activity doesn't always mean a calmer dog" (on screen "Less doesn't
  always mean calmer").
- Round 6 feedback (applied): s01 no longer labels four ingredients "can be changed" (wrong: breed history and past
  experiences can't change). It pairs the four Chapter 1 ingredients that return in Chapter 2 with what they mean for
  the water: Breed history -> Breed needs met today, Past experiences -> Recent stress, Training methods -> How the dog
  is handled now, Pain -> Pain right now ("Chapter 1: what shaped the dog" / "Now: can be changed, managed, or improved").
  Rule: an ingredient is what shaped the dog before; the water is what is happening now.
- Round 7 feedback (applied): s06 magnifier is blue (#2f7fae) so it doesn't blend into the green dog; s07 slider
  phrases sit on two lines each; s10 "That day: harder to handle" (red emphasis, it is a bad thing); s11 no longer reads
  the list of fixes aloud (Tori cut "We may be able to address pain or illness ... more opportunity for recovery." from the
  narration; it must go from the doc too): the six factors still turn green one after another with drops lifting out
  and the water dropping, during "do something about" and "lower the water level".
- Round 8 (Tori's new copy, mood): mood is part of the baseline. s02 adds "Part of that baseline is the dog's mood" and
  the emotions/broader mood line (fast emotions line over a slowly shifting mood band); s03 adds "The water level reflects
  the dog's overall starting state, including their cumulative mood" and "The water level doesn't tell us how aroused or
  stressed the dog is in that particular moment. We'll add that part later."; s07 "can also interfere with rest and
  recovery" + "Over time, either extreme can influence the dog's overall baseline" (Too much column: "Gets in the way of
  rest and recovery"); s08 is "Emotions, Mood & Recovery" (also the area name everywhere): fast emotions line with Fear /
  Frustration / Excitement / Settling chips over a slow mood line, the coworker graph ("Something else happens",
  "Different response"), repeated experiences and too little recovery drip into the pot, quiet event; no next-chapter
  tag; s10 "several emotional experiences" and "together they can influence the dog's mood and raise the water level";
  s12 narration no longer says "distant antecedents" (the on-screen "The water = distant antecedents" label stays),
  one check, "Overall baseline / Including cumulative mood", one card "Arousal and stress in the moment?".
- Round 9: s02 definition card says "Baseline" (no equal sign); emotions line is irregular, labelled "Emotions: constantly
  changing" (Tori: emotions change continually, not necessarily up and down) and "Mood: shifts over time" (moods don't
  necessarily shift slowly; s08 "Mood: builds over time"); s08 emotions line pieces join; s12 right frame is "Still to
  come: ?" then "Chapter 4: Temperature" (no "Part 3").
- Round 10: the pot outline is open at the top (no line across the mouth; c2_pot.js); s02 cut the sentence "Emotions are
  constantly changing throughout the day ... longer periods of time." (repeated s08) and keeps only "Part of that baseline
  is the dog's mood."; the full emotions and mood explanation lives on s08.
- Round 11: s01 "Now: can be changed, managed, or improved" lights one word at a time as it is said; s08 opening is no
  longer a line graph: a dog in a soft panel, a bubble pops up and fades for each feeling (emotions in the moment) and
  the panel's colour shifts a little each time and stays shifted ("Mood: the overall tone, shaped by all of these");
  s08 beat 7 pill "Mood affects whether the water goes up or down" (mood does not raise the water by itself), the water
  moves up and down; s12 ends with a Claude-written bridge (Tori asked for it): "We'll get to temperature later. First,
  in the next chapter, we'll step away from the pot and look at the ABCs of behavior." with a Next chapter / The ABCs of
  Behavior / A B C card before the logo close.
- Round 12 (Tori decided): Pain and discomfort is no longer a Chapter 1 ingredient; it lives only in Chapter 2 (s06). The
  bowl and every pot hold seven ingredients (C1.ING). Chapter 2 s01 lost "You'll notice that some of those factors appear
  again here. That's intentional." and the then/now pairs; its line is now "In this chapter, we're focusing on factors
  that can be changed, managed, or improved." with Changed / Managed / Improved lighting word by word. s12's thermometer
  goes in through the middle of the pot's opening (front rim redrawn over it).
- Decisions: the pot is glass so the level shows; no heat or thermometer until ch02s12's last beat (doc says so);
  s01 reuses the Chapter 1 bowl (Breed history, Past experiences, Training tools, Pain return); s07 shows the
  doc's eight examples split Too little / Too much under a balance beam. Two lines Claude wrote are not in the doc
  yet: the intro/plan narration, s01's "add those ingredients to a pot of water" line, s06's stoic line and s12's
  distant antecedents line.
- Recordings: `Ch02intro.m4a`, `Ch02plan.m4a`, `Ch02s01.m4a` ... `Ch02s12.m4a` (rename Tori's files to match).
- The lesson has `"tail": 5.0` (applies to its very last slide only) so the thermometer reveal holds before the logo close.
- Online preview (temporary AI voice): https://claude.ai/artifact/Nzf2aTAYk5iAVNdqKmb1Js (`out/web/chapter2/`).

## Markers and Mechanics (Core Skills course video; was "Your Training Mechanics"; preview voice only)

- Script source of truth: Tori's Google Doc "Your Training Mechanics: Narration Script", id
  `1_KZQVrH49fPoTVFp-EzrqNILy9VyYOZVu5xb4SV4v_k` (Claude created it from the first draft; Tori rewrote it on Oct 4 and
  the video was rebuilt from it: "start over with the script"). Sync `script/lesson-mechanics.json` to it before every
  build; the doc wins. The original deck (6- Your Training Mechanics.pptx) is superseded.
- Lesson `script/lesson-mechanics.json` (`LESSON=lesson-mechanics.json`), series title "Markers and Mechanics" (Tori's
  welcome line). Ids prefixed `tm`. Chapters = the doc's sections, each with the automatic silent card labelled "Part N"
  (chapter `"kicker": "Part"`, read by timing.py and lib.js): `tm00` Welcome (title, plan with four cards), `tm01`
  Understanding Markers and Food Games (s01 to s06), `tm02` Choosing Your Markers (s01), `tm03` Practicing Your
  Mechanics (s01, s02), `tm04` Teaching Your Dog (s01 to s07, s07 = key takeaways with the logo close;
  Part 5 was removed in round 15). Food games: to the mouth, toss (chase), scatter; each game has its own marker word.
- Scene code: `video/scenes/tm_kit.js` (`window.TM`: heads, video frame and video slide, rows, treat, bubble, word chips,
  order strip), `tma.js` to `tme.js`.
- Video slides (Tori's own clips, narrated over): tm01s06 position changes, tm03s02 practicing without a dog (no
  thumbnail; green placeholder), tm04s02 introducing Yip, tm04s03 treat tosses, tm04s04 scatters, tm04s06 a dog responding
  to the clicker (assumed the Quill clicker video). `"clip"` block per scene; Tori's file goes in
  `clips/<scene id>.mp4` (gitignored; YouTube is blocked here). timing.py stretches the slide to the clip; assemble.py
  overlays it in the frame, muted by default.
- Open with Tori: the doc's position-changes line still says his marker is "x" (placeholder; on screen shows no word);
  typos fixed in the lesson only ("Hre we are working in him" -> "Here we are working on him").
- Round 1 feedback (applied): every slide's kicker is the course title "Markers and Mechanics" (TM.head ignores the
  per-slide kicker); plan slide is What you'll learn / How we'll get there (five parts) / Why it matters; filmstrip frames
  Standing, Looking away, Sit!, Getting up, Pulling on the leash, and the drawn green dog sits then gets marked
  (`TM.sitDog`); the treat-to-the-mouth icon is the dog, never a person's face; on screen the marker itself is "Mark", not
  "Word" (Mark, Pause, Move); tosses are low and along the ground like bowling (`TM.lowToss`), never arcs through the air;
  sessions use a different marker each (Yip, Chase, Scatter); "A consistent response" (no "not dramatic"); tm05s01 redesigned
  as a clean four-column sequence (Tori found the circle loop childish). Tori's illustrations: `tm_img_checkin.jpg`
  (tm01s05, revealed left half then right), `tm_img_mouth.jpg`, `tm_img_toss.jpg`, `tm_img_scatter.jpg` (tm04s02 to s04:
  the picture shows in the video frame first, then the clip plays: clip `"fit": "contain"` and `"atBeat"`, which timing.py
  turns into the clip start time). Narration changed at Tori's request (paste into the doc): tm01s04 b0 "standing still
  to take a treat from your hand", tm01s05 b0 "a way to get your dog's attention", tm04s03 new bowling beat, tm04s06 b1
  "before moving the hand with the food".
- Round 2 feedback (applied): Tori's pictures are cut into clean panels (no black or white background; `tm_ck_good/bad`,
  `tm_mouth_1..3`, `tm_toss`, `tm_scatter`) and animated like the other courses: food-game cards (tm01s01/tm02s01) use them
  as headers; tm01s05 shows the check-in and pulling scenes as two framed pictures; tm04s02 plays the three mouth panels
  (Mark, Pause, Treat to the mouth) one by one in the frame before the clip. tm01s04: worry sign moved in, hand clear of
  the words; the "another dog" line showed the magnet hand (removed in round 8).
  tm04s03 "vary the distance" only (narration changed too). tm04s06 is now Tori's blind dog hearing his markers ("treat" =
  to his mouth, "get it" = head to the floor for a scatter; narration written by Claude, clip pending; the clicker example
  is out). tm05s01 is three steps: Mark, Pause, Move (your hand to deliver the treat).
- Round 3 feedback (applied): plan has two cards (What you'll learn: What markers are / Why we use food games / How to
  teach them; Why it matters). Tori's pictures are always shown whole, never cropped (natural aspect, no Ken Burns).
  tm01s02 is a row of the three pictures with labels only (no word chips). tm01s03 scatter is only "sniffing and
  searching" (narration changed). tm01s04: magnet hand explained in a new beat ("walk them away ... if your dog looks,
  they'll react"), handler drawn to match her pictures. tm01s05 caption "You will reinforce pulling and staring." Choosing
  markers is now four slides: tm02s01 mouth, tm02s02 toss (Chase, Toss, Get it), tm02s03 scatter, tm02s04 one word each /
  avoid good, yes / reserve. Teaching slides say "Mark, pause, move: <the delivery>". Toss and scatter each have a picture
  slide and a separate video slide (tm04s03v, tm04s04v; one Claude-written line each). tm04s06 "Responding to his markers".
- Round 4 feedback (applied): magnet hand handler wears a grey jacket (no green next to the green dog), stands on the
  dog's paw line, and the dog's legs walk too (both swing in step, tail wags). tm02s03 name "Treats scattered"; the game
  name and its words stack in one column so they never overlap. Words added: mouth "X" (Tori's own marker word), toss
  "Free", scatter "Get it" (narration updated; paste into the doc).
- Clips received: tm04s03v = Tori's "Fisher free bowling at park" (24 s, uploaded Oct 5; clips/tm04s03v.mp4, re-upload in a
  new session). It plays with its own sound (volume 1) after the slide's narration line (clip `"afterNarration": true`).
  YouTube downloads fail from this container (bot check, googlevideo.com blocked): Tori uploads files instead.
- Review videos: Tori asked to see only what changed. Build the full video as usual, then
  `python3 tools/changes_reel.py --video out/NAME.mp4 --ids <changed ids> --out out/NAME-changes-roundN.mp4` (each part is
  labelled with its slide title and its time in the full video) and send that. Full video only when Tori asks.
- Premium pass (Oct 6, Tori asked for "$5,000 course" quality): the lesson's series block has `"motion": "cinematic"`
  (video/lib.js): the background drifts like a slow camera move on every slide and slides exit with a lift and soft blur.
  Other lessons are unchanged. Still needed for the premium feel: Tori's real voice, a licensed music track (`assemble.py
  --music FILE`, ducked under the voice), Tori's real clips, and ideally a short on-camera intro and outro by Tori.
- Round 6 (Oct 7): tm01s02 animates the three food-game pictures as they are named (pictures stay whole): the named one
  lifts and the others soften; a ring pulses at the hand and mouth; a treat skims low along the floor leaving a dotted
  trail to where it lands; treats drop from the hand to the ground with small rings; tags "Your hand" / "The ground"
  pop on the last line. Tori rejected the drawn-dog animation test on tm01s03 ("terrible"; reverted): Claude's code-drawn
  characters are not good enough; animate over Tori's pictures and clips instead. Tori is making AI clips in Kling
  (Motion Control with a reference cut from the Fisher clip: out/kling-motion-reference-toss-tight.mp4, start picture
  out/kling-start-toss-treat-in-hand.jpg).
- Round 7 (Oct 7, Tori: "much better, I want the animations to be quality like this"): the tm01s02 style is now a kit,
  `TM.pic` (Tori's picture whole, with an SVG layer and `P(nx, ny)` mapping picture fractions to px, cover crop aware)
  and `TM.fx` (ring, dots, toss, drops, tag). Applied to tm01s05 (gaze dots and ring on the check-in; red stare line,
  squirrel ring and red taut leash on the pull), tm02s01-03 (each game's mark on its picture), tm04s02 (ring per panel:
  the word, her still hand in amber, the treat at the mouth), tm04s03 (the bowling sweep and low toss drawn on her
  picture, replayed for "vary the distance" short then long; the old clip-art hand and sweep are gone), tm04s04 (treats
  drop from her hand, one ring takes in the scatter). Use this kit for every new picture slide.
- Round 8 (Oct 7): magnet hand is gone (narration beat and visual; Tori must delete "This is called a magnet hand ...
  they'll react." from the doc). tm01s04 is rebuilt on Tori's pictures: toss picture first, an amber warning pops
  behind the dog ("Something worrying, too close", red "Standing still for a treat here: harder"), she bowls a treat
  away and the dog follows (green "More space" line), then the scatter picture ("Enough space: scatter"), then the
  mouth picture ("Another dog"); Watch your dog / pattern games later underneath. The drawn dog and handler are no
  longer used in tm01s04.
- Round 9 (Oct 7): Tori said the indoor pictures don't fit a "something worrying" scene, tried Kling clips for it (moonwalking
  dogs, wrong toss direction, style drift) and found the AI-clip workflow "way too much". tm01s04 is now a distance strip
  (red "Too close" to green "Enough space", amber worry at the left, the dog as a green marker): red "Standing still for a
  treat this close: harder", two low tosses carry the dog away ("Treat chases, moving away"), a scatter around it ("Enough
  space: scatter"); Tori's toss, scatter and mouth pictures appear underneath as each game is named ("Another dog: food to
  the mouth" lifts while the strip dims). Don't push more AI-clip work on Tori unless asked.
- Round 10 (Oct 7): Tori's clips came from Drive (folder "Videos"; Tori set them to anyone-with-link; the Drive connector
  cannot pass big files, so download with curl from drive.usercontent.google.com/download?id=ID&export=download&confirm=t;
  originals in clips/src/, gitignored). Tori will NOT narrate over videos: every clip slide has a short intro line, then
  the clip plays FULL SCREEN with its own sound (clip `"full": true` + `"afterNarration": true`; assemble.py fills bars with
  a blurred copy, adds a branded label from the clip's `label`, fades in from and back out to the slide, levels the
  clip's speech to the narration). Mapping: tm01s06 = Marker Timing X Sit to Stand; tm04s02 = VerbalCuewithFisher (0 to
  21 s); new tm04s03e = Eskara Free Marker Intro (learning the toss marker); tm04s03v = Fisher toss, new line "a dog who
  already knows the game ... knows where to move for the next treat"; tm04s05 = Clicker - Testing Understanding (vertical,
  the drawn dog is gone); tm04s06 = LSM Jeter captions (blind dog Jeter). Pending: Tori's scatter video (reinforcing a dog
  for walking to the house without jumping up to grab an arm) for tm04s04v, with a line on why to use a scatter.
  Part cards (bumpers) open with a branded two-band green wipe when the series motion is cinematic.
- Round 11 (Oct 7): Tori prefers demo clips IN the slide frame so the steps stay visible; only the response videos
  play full screen (tm04s05 clicker testing understanding, tm04s06 Jeter). In-frame clips still play after the
  narration with their own sound (levelled), bars filled with a blurred copy. A step strip under the frame lights each
  step in sync with the clip (lesson clip `steps`, `marks` = seconds into the clip where the marker is said, optional
  `stepOffsets`; default 0 / 0.6 / 1.3 s): tm01s06 Mark "X" / Pause / Treat to his mouth, tm04s02 Yip, tm04s03e Free,
  tm04s04v Calm walking / Mark "Scatter" / Scatter treats. tm04s04v = Tori's "Scatter example" (no sound, her own
  caption): a dog marked for calm walking to the house BEFORE any jump, never after jumping (Tori's point; rows say so).
  New Claude-written lines to add to the doc: tm04s03e Eskara line, tm04s03v Fisher line, tm04s04v scatter line.
- Round 12 (Oct 7): Tori dislikes the lighting step strips: removed (no `steps` in any clip; the kit code stays but is
  unused). ALL clips now play in the slide frame, none full screen (Jeter too). tm04s05's vertical clicker clip sits in a
  tall frame at the right (box [1188,190,632,790], clip `crop` [0,480,1080,1344] keeps the middle so Tori's burned-in
  captions read clearly); rows, the two chips side by side and the Separate sessions / Familiar / Mix markers strip at
  the left (fixes the "Always follow through" overlap).
- Round 13 (Oct 7): tm04s04v "Scatters in action" now plays Tori's "Scatter Demo with captions" (indoor golden, Tori says
  "Scatter"); new tm04s04w "Why use a scatter?" plays "Scatter example" (snowy yard, no sound) with Tori's reason: the dog
  jumped to grab the arm of anyone but the owner when walked inside; arms and hands were already too exciting (he'd
  target them to grab and tug), so no food from the hand; mark while he's calm and walking BEFORE any jump, then scatter
  low next to you so his head goes down, not up at arms. Narration for both written by Claude from Tori's explanation
  (paste into the doc). tm03s02 has NO video (Tori won't film the bowl practice): rows plus three step cards (Mark: say
  your word, Pause: hand still, Move: treat into a bowl) and a "Word, pause, then movement" banner; no lighting effects.
- Round 14 (Oct 7): tm04s04v gets a "Mark, pause, move: scatter a few treats" row; tm04s04w's calm-walking row uses the
  paw-print icon (never people's feet for a dog) and a "This video has no sound" chip sits above the frame (label starts
  "No sound:"). Full presentation (13:48) published to the online preview in six parts. web_page.py takes --kicker
  (use "Core Skills course" for this video).
- Round 15 (Oct 7, "make it look like a $5,000 course"): restructure: tm04 order is s01, s02 (mouth), s05 (Does your dog
  understand?, right after the mouth marker), s03, s03e, s03v, s04, s04v, s04w, s06 (Jeter, the final example), s07 key
  takeaways (old tm05s02 merged with tm05s01's "mark the instant" content, logo close). Part 5 (tm05) is gone. No captions
  under any video (they repeated the rows); rows sit centred on the frame; frame box [900,330,920,518] (tm04s05 tall frame
  [1250,240,570,710]). Clips no longer flash back to the slide at their end: `tools/clip_ends.py` (run after timing.py)
  writes assets/img/clipend_<id>.jpg (gitignored) and TM.videoFrame shows it under the clip. tm01s02 says where the dog
  finds the food (At their mouth / Rolling along the ground / On the ground in front of them; narration changed); tm01s04
  labels "To the mouth", strip respaced; tm01s05 gaze ends at her eyes; tm02s04 "Clicker" chip; tm03s01 rebuilt as Right /
  Wrong panels with a pause band; tm03s02 rows + Mark / Pause / Move cards, centred; tm04s01 "Quiet, low-distraction area",
  order strip "Mark"; tm04s02 "Short sessions, once or twice a day, for all markers together", "click, pause, move";
  scatter treats land in a tight group at the nose (all scatter slides); toss slide's duplicate bowling label removed;
  Eskara line names the hand closest to the dog; "Scatter demonstration" with a new poster (Tori and the dog looking at
  each other, 0.8 s into the clip); "before the jumping starts"; "This video doesn't have sound". Tori's outdoor pictures for
  tm01s04: see round 16.
- Round 16 (Oct 8): tm01s04 has ONE picture, Tori's outdoor park toss (`tm_toss_park.jpg`, man bowls a treat low away,
  brindle dog follows, woman and golden in the background), shown whole at left; the distance strip and the scatter and
  mouth pictures are gone from this slide. On the picture: amber ring on the golden ("something worrying", again on
  "Something unexpected" with an amber tag), the low toss trail and ring on the treat, the dog's dotted path, a green
  "More distance" measure along the grass. Points land at right (movement, standing still up close harder, toss away,
  scatter, another dog: food to the mouth, watch your dog, pattern games). Beat 1 narration rewritten at Tori's request
  (paste into the doc): "For example, if something unexpected appears too close, like another dog, we might toss a treat
  away from it. Your dog follows the treat and gets more distance. Once there's enough space, we can offer a scatter."
  The scatter-with-space composite (made for this slide) is not used.
- Oct 9: the full current narration (every change through round 16, slide order as built, video notes) was written to a
  NEW Google Doc in Tori's Drive, "Markers and Mechanics: Narration Script (updated Oct 9)", id
  1eBXnYRkbY032AKBkn0JJMxidBR83rWdTMradmG72JKQ. Tori's original doc (1_KZQ...) is out of date until Tori replaces it.
- Round 17 (Nov 4): tm01s01 adds "The reward can also be a toy, but for now, we're going to talk about treats" (chip
  "The reward can also be a toy. Here: treats"); filmstrip "Looking / away" on two lines. NEW slide tm01s02p "Your marker
  is a promise" (a treat is coming + exactly where, the three games' pictures; broken promise row: No treat / Wrong place
  = confusing for your dog). tm01s05 gaze dots stop short of her face. tm03s01: Right panel full width, two Wrong panels
  side by side (Hand during the word; Hand first, then the word) with a new narration beat. tm03s02 ends "Mark, pause,
  move" (banner and narration). tm04s01 "10 repetitions" (cards "10 reps"). tm04s05 beat 3 rewritten: mix markers
  slowly, never several unfamiliar at once, keep one familiar in the mix (Familiar "Yip" -> Add one new "Free", crossed
  "Several new markers at once"). tm04s07: practice is #2, "In training" is #3 with the sit and check-in examples as
  bullets, #4 "then mix them in slowly".
- Round 18 (Nov 4, Tori: "we are drilling in the mark, pause, move"): Mark, pause, move stays on the mechanics slides
  (tm03s01, tm03s02 cards), the mouth / toss / scatter teaching slides (tm04s02 row and panels, tm04s03, tm04s04) and
  takeaway #2. Removed: tm03s02 last beat "Watch the order..." and its banner; tm04s01 last beat "For every repetition..."
  and its Mark / Pause / Move strip (slide content moved down); tm04s02 clicker line now "the process is the same, with a
  click instead of a word" (row "Clicker: the same, with a click"); tm04s04v's "Mark, pause, move" row; takeaway #3 no
  longer says "pause". Don't add it back elsewhere.
- Round 19 (Nov 5): the promise slide says "promise" twice and never "exactly" (b0 "It tells your dog a treat is coming,
  and where they'll find it."; b1 "...you break that promise. That's confusing for your dog."; card "Where they'll find
  it", result "= confusing for your dog"). Each teaching slide opens by naming the marker ("First/Next, we'll introduce the
  marker for food to the mouth / a treat toss / a scatter."), and each demo says what it shows before the clip
  (tm04s02 new last beat "Here, we're demonstrating the marker for food to the mouth with Fisher."; tm04s03e and tm04s04v
  open "Here, we're demonstrating the marker for ...").
- Nov 5: Tori removed the green number tab at the bottom right; the footer rule runs to the right margin. Lesson series
  `"footerTab": false` (video/lib.js buildChrome); only Markers and Mechanics has it so far (ask before changing the others).
- Nov 4: editable script for Tori, Google Doc "Markers and Mechanics: Narration Script (updated Nov 4)", id
  1fqvGTQKhgPAnFNGcuFUY6fpKEEn4B2g8PaY9J9uisvE (all changes through round 18, slide order, start times). Treat it as the
  current source of truth: read it before the next build and sync any of Tori's edits into lesson-mechanics.json.
- Fresh containers: clips are not in git. Re-download from Drive (folder id 1FdKn-_dNYyHfwDsNtjiuxNyEOhXlbsef) with curl;
  the Fisher toss clip (tm04s03v) is NOT on Drive: it was recovered from the published preview (part with tm04s03v, the
  frame box cropped out). Tools: pip install kokoro-onnx sherpa-onnx soundfile numpy pillow (use --ignore-installed for
  pillow), models in /opt/tts (kokoro-onnx release model-files-v1.0; sherpa-onnx asr-models zipformer-en-2023-06-26).
- Online page (Tori's cloned voice since Nov 5): https://claude.ai/artifact/B8pBdUZTzKtNcMKikyfiXf (`out/web/mechanics/`).
- Recordings: `Tm00intro.m4a`, `Tm00plan.m4a`, `Tm01s01.m4a` ... named by scene id.

## Management: The Basics (Foundations course video; Tori's cloned voice)

- Source: Tori's deck "Management, Part one: the basics" (Master_Management_part_1.pptx, uploaded Nov 4; 19 slides, no
  speaker notes). Claude wrote all the narration from the slide text and put it in a NEW Google Doc in Tori's Drive,
  "Management: The Basics: Narration Script (Nov 4)", id 1_fXa1ZaPbhuah0T9OnesaBnyFUJ4uC0IwuoIrtlIg0Q (now titled "draft 1,
  superseded"). Current script doc: "Management: The Basics: Narration Script (draft 3, Nov 23)", id
  1nvccovrHcr7flADM9pwcisxmRgvlxvSegY4h3p_Idgg (slide numbers in its headings; draft 2 doc 1Q6ji2K9... renamed "superseded"). The newest doc is the source of truth; sync
  `script/lesson-management.json` to it before every build. Each round: a new doc version in the Drive folder, old one renamed.
- Lesson `script/lesson-management.json` (`LESSON=lesson-management.json`), series title "Management: The Basics"
  (title lines "Management:" / "The Basics"), `"motion": "cinematic"`, ids prefixed `mg`. Chapters use the silent
  "Part N" cards like Markers and Mechanics: `mg00` Welcome (intro, plan: What you'll learn + Why it matters), `mg01` Where
  Management Fits (s01 recap triggers and thresholds, s02 the foundation), `mg02` What Management Is (and Isn't) (s01),
  `mg03` The Golden Rule (s01 100%, s02 everyone, s03 practice/path in the woods, s04 brain pathways, s05 house and
  crack, s06 exposure myth, s07 calm isn't cured), `mg04` Five Common Mistakes (s00 overview, s01 to s05 one per mistake,
  s06 close with the logo). Deck order kept.
- Scene code: `video/scenes/mg_kit.js` (`window.MG`: card, callout, avoid card, mistake slide layout; builds on TM),
  `mga.js` to `mgd.js`. render.mjs `usesC1.mg = ['c1','c2','tm']`. mg_kit.js also adds a hidden font warm-up so Rubik
  and Montserrat are loaded before scenes measure text (scenes build before document.fonts.ready; a heading measured
  in the fallback font wrapped differently and the Mistake 4 chip landed on the heading).
- Tori's pictures (from the deck, shown whole): `mg_practice.jpg` (boxer, slide 8), `mg_mistake1..5.jpg`, `mg_brain.png`
  (pathways illustration), `mg_house.png` (cracked house) and `mg_house_clean.png` (Claude removed the crack so it can
  draw in on cue; tools: scratch inpaint). Picture marks use TM.fx (gaze dots and amber ring on mistake 2, ring on the
  long line with "Management still on" for mistake 3, ring on the gate + "Protection" for mistake 4, red ring on the
  barking mouth for mistake 5).
- Claude's choices to confirm with Tori: on-screen text is condensed from the deck; the deck's "how he feels" is "how
  they feel" (the myth quote keeps "him"); the deck's slide 13 typo ("Each one quietly foundation") reads "quietly
  weakens the foundation"; the deck's dashed "Practice makes perfect, ly" pun is "Practice makes perfectly unwanted behaviors" (no dash);
  mistake 2's chips are short ("Outside sounds", "Shadows at a window", "Routine changes").
- Draft 2 (Nov 5): 9:29, sent in chat with storyboard and script; preview page republished (same link). Draft 1 (Nov 4): full video 9:19 sent in chat (`out/Management-The-Basics-draft1.mp4`, CRF 26, 25 MB), storyboard and
  script sent too. Online preview (temporary AI voice): https://claude.ai/artifact/BHXsejnE1aLqyYg2HRsmoa
  (`out/web/management/`, web_page.py --kicker "Foundations course"; fix the chips line by hand: "4 parts", "19 slides").
- Round 2 (Nov 5, Tori's draft 1 notes, applied as draft 2): every title is short (Triggers and thresholds, Where
  management fits, What it is, and isn't, The golden rule, Everyone follows the plan, Practice makes perfect, Rewiring the
  brain, "Just this once", A dangerous myth, Calm isn't cured, Five common mistakes, Picking and choosing, Missing subtle
  triggers, Relaxing too soon, Seeing it as punishment, Feeding too late, Bringing it together); Tori wants short titles
  everywhere. The footer tab now shows the SLIDE number (title = 1, hidden; Part cards show none): mg_kit.js sets it on
  load, no lib.js change. mg01s02: no repeated "foundation" line (the slab carries it). mg02s01: label clear of the circle.
  mg03s01: 100% shown once (the ring); text says "every single time". mg03s02: "bring the unwanted behavior back".
  mg03s03 and mg03s04: say "the neural pathway in the brain", "old pathway in the brain", "new pathway in the brain"; brain
  picture tagged Old pathway / New pathway; spacing on mg03s03 measured, not fixed. mg03s05: the house is LEVEL and builds
  floor by floor on a level foundation, then the crack opens in the slab and runs up, and the house shifts (body and slab
  are separate layers: `mg_house_body.png`, `mg_house_slab.png`, `mg_house_level.png`, made from mg_house_clean.png by
  rotating the house body 3 degrees upright; the crack is Tori's, mapped onto the level house). Never start with a tilted
  house; the closing slide uses the level house too. mg03s06: myth quote ends "he'll get over it"; the example is a fearful
  dog (card "A fearful dog: what happens"); new beat 4 points to WTF, What's the Function?, explained in The ABCs of Behavior
  (Chapter 3 of Understanding Dog Behavior). mg03s07: "still feel exactly the same about it tomorrow, or possibly worse".
  mg04s00 is an intro, not a summary: "Let's look at five common mistakes, and how to avoid each one", numbered pictures,
  no labels. Mistake slides stack their content in one evenly spaced column (MG.mistake m.col); mistake 1 lost the
  managed/skipped chips (the quote says it); mistake 3 shows the brain picture again (new pathway faint and dashed, old
  pathway red) instead of bars, less text, "not your own timeline"; mistake 4 has no ring on the picture (Tori found it
  weird; keep picture marks small and meaningful).
- Round 3 (Nov 23, Tori's draft 2 notes, applied as draft 3, 11:02): footer has NO number tab and the rule runs to the
  right margin (series `"footerTab": false`, from the Markers and Mechanics toolkit merged in; the mg_kit.js slide-number
  code is gone). What it is, and isn't joined Part 1 (now "Understanding Management": mg01s01 recap, s02 where it fits,
  s03 what it is and isn't); ids RENUMBERED: Part 2 The Golden Rule = mg02s01..s07, Part 3 Five Common Mistakes =
  mg03s00..s06 (the round 2 notes above use the old ids: their mg03 = now mg02, mg04 = now mg03, mg02s01 = now mg01s03).
  mg01s02 "Set up your dog's environment". Myth slide (mg02s06): new beat, a fearful dog who doesn't bark or lunge isn't
  getting over it either, may shut down (amber chip "No barking? They may shut down instead."); callout and WTF are beats 4
  and 5. Calm isn't cured (mg02s07): three cards, Looks like progress ("over threshold", not under: Tori said under
  threshold didn't flow), Learned helplessness (new beat 2, Claude's definition: nothing they do makes the scary thing stop,
  so they stop trying and shut down; calm outside, still afraid), The truth. Mistake 1: gaps also let the emotions we're
  trying to change keep happening. Mistake titles say the mistake: Underestimating the environment, Relaxing management too
  soon, Viewing management as punishment (Picking and choosing and Feeding too late kept); mistake headings are 60 px.
  How to avoid it cards sit right under the content (52 px), not pinned to the bottom (Tori: too big a gap). Mistake 4:
  protection from rehearsing AND from uncomfortable situations that stall or reverse progress with triggers (two rows, red
  emphasis for the bad things). Mistake 5: food after the bark or lunge "can" pay for the reaction and teach the dog to
  keep doing it (never "pays"). Narrated with Tori's ElevenLabs clone (eleven_v4) from now on (`tts_elevenlabs.py`, about
  8,000 characters for the whole video; build/eleven_narration), assembled as out/Management-The-Basics-PREVIEW-tori-voice.mp4.
- GoHighLevel delivery (Nov 24, same recipe as Markers and Mechanics): mg00intro rendered at `--scale 2` and scaled down
  into build/segments (sharper title photo; lanczos, crf 14, bt709, -g 60 -r 30), master re-assembled with chapters as
  out/Management-The-Basics-Tori-voice.mp4, then one video per chapter cut from it (start to end minus one frame; x264 slow
  crf 16, aac 192k, faststart) into out/sections-1080p-management/ (Management-00-Welcome 0:29, -01-Understanding-Management
  2:07, -02-The-Golden-Rule 4:31, -03-Five-Common-Mistakes 3:53). Lesson cards = each section's frame at 2.4 s, 1280x720
  JPEG q94 (Tori wants cards that show what the video shows, not designed cards), plus GoHighLevel-Management-text.md
  (module and lesson titles, descriptions; Lesson 1 is "What You'll Learn"), all in out/course-assets-management/. File
  names start with "Management-" so they don't collide with the Markers and Mechanics downloads. No module card yet
  (the Markers and Mechanics module card was designed in that session and its files aren't in git).
- Recordings: `Mg00intro.m4a`, `Mg00plan.m4a`, `Mg01s01.m4a` ... named by scene id.
- Tori asked (Nov 4) for every draft to be saved in the chat thread: each round, send the video, a storyboard of every
  slide and the narration script as files in chat, numbered (`Management-The-Basics-...-draftN`). The Drive folder
  "Management: The Basics (video)" (id 10Fqf8KJHhF_Jcwan0sm65bz_VUbiucOV) holds the narration doc.

## Management: Everyday Manners (Foundations course video for puppy and obedience owners; Tori's cloned voice)

- Tori's brief (Nov 24): a management video for general puppies and obedience, NOT reactivity: owners must not let their dog
  practice unwanted behaviors (door greetings, food and meals, jumping for things in hands, pulling on walks, barking at
  people); why management matters (practice makes perfect, neural pathways). No triggers, thresholds or reactivity framing.
  Branch `claude/management-puppy-obedience` (from claude/management-part-1). Course label "Foundations course" (Tori puts
  it in the right course in GoHighLevel).
- Lesson `script/lesson-everyday.json` (`LESSON=lesson-everyday.json`), series "Management: Everyday Manners" (title lines
  "Management:" / "Everyday Manners"), cinematic, footerTab false, ids prefixed `em`. `em00` Welcome (intro, plan: What
  you'll learn + Why it matters), `em01` Why Management Matters (s01 practice makes perfect, s02 building pathways: brain
  picture + path in the woods, s03 management and training, s04 the foundation: Tori's house, floors = new behaviors, a crack
  per rehearsal, s05 everyone follows the plan), `em02` Everyday Situations (s01 door, s02 mealtime, s03 jumping for things
  in hands, s04 pulling on walks, s05 barking at people), `em03` Putting It Together (s01 "Just this once", s02 close + logo).
- Scene code: `video/scenes/em_kit.js` (`window.EM`: situation slide layout with What they practice (red) / Manage it /
  Teach instead (green) sections, picture whole at right or a dashed "Picture coming" placeholder), `ema.js` to `emc.js`.
  render.mjs `usesC1.em = ['c1','c2','tm','mg']`.
- Tori's answers (Nov 24): title OK; Foundations course; outline OK; pulling: say "harness" but NOT front clip; a head halter
  is fine as long as the dog is properly conditioned to it; mealtime covers all of it (counter surfing, mugging, guarding,
  jumping, making meals); stand-alone, BUT it must have the cracked house (new behaviors fall apart if the dog practices
  what we don't want); barking at people: they may really want the person to come closer; mention the ABCs course.
- Pictures: door = abc_greet_c.jpg (golden jumping on a guest), barking = abc_greet_b.jpg (golden barking at a man through
  the window), both 610 px wide. Waiting on Tori for mealtime, jumping for something in a hand, pulling on the leash
  (placeholders until then) and optionally a puppy photo.
- Script doc (source of truth): folder "Management: Everyday Manners (video)" (id 1JffrSV2dqHscYZnp3IUshtClkBvz86ir), doc
  "Management: Everyday Manners: Narration Script (draft 1, Nov 24)", id 1uz-1Uu1LLhF6cb01FREFuCOwPIt7YpLqY6yfrgTzLGw.
  All narration is Claude's. Script files for chat: scratchpad script_out.py pattern (build/everyday_script_dN.html for
  the doc, build/Management-Everyday-Manners-script-draftN.md for chat).
- Draft 1 (Nov 24): 6:49, sent in chat (CRF 26 copy, storyboard, script). Online preview:
  https://claude.ai/artifact/17PQ1RYbnb42P4x65qoLTE (`out/web/everyday/`; web_page.py --kicker "Foundations course"; publish
  without the .vtt files, captions are inlined in the page). Draft PR #12 (base claude/management-part-1).
- Round 2 (Nov 25, Tori's draft 1 notes, applied as draft 2, 8:20): don't list the behaviors that get their own management
  example later (em01s01 no longer lists jumping/counter/pulling; em01s03 lost the gate/leash/crate tools beat); s02 says
  "the neural pathway in the brain gets stronger", "The paths used most often become their habits", "help them DEVELOP a new
  one" (never "walk a new one"). NEW em02s00 "Teach what you want instead" opens Part 2: a clear picture of what you want,
  not just what you don't; just "no" isn't fair, other options we prefer; practice in many places and situations. Every
  Teach instead block gives EXAMPLES ("For example: ..."), never the only answer. Door: the greeting ritual loop (Jumps,
  Asked to sit, Sits, Gets attention, round again); manage so the jump never joins the ritual. NEW em02s01v plays Tori's
  dachshund clip (R+ Drive folder 11XwpH538JsWoCwsfvthN2UVJROTu_t8i: "Jumping.MP4" 1.8 s + "4 on floor extended.mp4",
  joined at 1280x720 into clips/em02s01v.mp4, own sound, after the line). Mealtime: "Mugging and grabbing" (mugging and
  grabbing from hands); teach line is "teach what you want your dog to do instead, like settling on a mat". Hands: no
  shoes; manage = out of reach + baby gate when carrying in groceries (never leash or tether). Pulling: "shorter, calmer
  walks" is GONE; NEW em02s04v plays "walking.MOV" (R+ folder, loose leash walking, vertical, tall frame [1250,240,570,710],
  crop [0,285,1080,1350]). Close: "Build on a strong foundation, one without cracks from management slipping".
  Clips and clips/src are gitignored: re-download from Drive with curl in a new container, then tools/clip_ends.py.
  Script doc now "... (draft 2, Nov 24)", id 1gt8mSHvzARcBzf0ezK0eKvT-iogCJf0WhQfuy_8pOGE; draft 1 renamed superseded.
- Round 3 (Nov 26, applied as draft 3, 8:00): NO separate video slides: em02s01v and em02s04v are gone. The dachshund clip
  (clips/em02s01.mp4, trimmed to 11 s) plays MUTED in the door slide's picture spot from the Teach instead beat (clip
  atBeat 3, box [1220,391,600,338]; the golden picture fades out); the loose leash clip (clips/em02s04.mp4) plays MUTED in a
  tall frame at the right of the pulling slide from beat 1 (box [1340,300,480,600], crop [0,285,1080,1350]; no pulling
  placeholder any more). Narration points at them ("like this little dachshund is learning", "the way this dog is doing").
  NEW last slide em03s03 "Your assignment" (Tori asked): list the behaviors you don't want to continue and the situations
  they happen in (be specific), then how to manage the environment temporarily so they can't be practiced while teaching
  new ones; worksheet with three columns and one example row (Jumping on guests / At the front door, when guests arrive /
  Baby gate up before the door opens); logo close moved here from em03s02. Narration Claude-written.
  Script doc "... (draft 3, Nov 26)", id 1oc7R59tUnIifZGeek-XN7x-XqUINpMqDleV7g12X3uY; draft 2 renamed superseded.
- Round 4 (Nov 26, draft 4): Tori chose a husky licking bread off a table for the mealtime slide instead of the Dalmatian
  (`em_meal.jpg`, 1333x2000, whole at right, red ring on the grab); first chip and narration "Grabbing food off the table or
  counter" (was counter surfing). Script doc "... (draft 4, Nov 26)", id 1fLRU8U132zs-BVIR_e2UW0wgU0fKNjS3ww6bqHy7PfQ; draft 3
  renamed superseded.
- Round 5 (Nov 26, draft 5): Tori's picture for jumping for things in hands, `em_hands.jpg` (1329x2000, a Malinois puppy
  sitting and looking up at the person's hands): whole at right; at Teach instead, green gaze dots from the puppy to the
  hands, a green ring on the sit and a "Four paws on the floor" tag. No narration change (script doc draft 4 still current).
  Every picture is now in; no placeholders left.
- Round 6 (Nov 26, draft 6): door slide has NO picture: the dachshund video fills the picture spot for the whole slide
  (muted; box [1220,391,600,338], clip "at" 1.0): clips/em02s01.mp4 is built from clips/src: "Jumping.MP4" looped and slowed
  to 0.8x until the Teach instead beat, then "4 on floor extended.mp4" (calm by the door, Tori giving treats) for the rest;
  rebuild it with the beat times if the narration changes (A = beat 3 start minus 1.0 s, B = to narration end). Tags above
  the frame: red "Practicing the jump", then green "Calm by the door: treats". Narration names the dachshund in beats 0
  and 3. Loose leash clip trimmed to 0..11 s (the dog pulls ahead after 11.5 s; never show it). Barking slide: the AI
  golden-at-the-window illustration is OUT (Tori: messy, unclear, weird); it now shows `mg_mistake5.jpg` (Tori's fluffy white
  dog barking on leash, from Management: The Basics), red ring on the mouth. Don't use the abc_* illustrations in this video.
  Script doc "... (draft 6, Nov 26)" (draft 4 renamed superseded; draft 5 had no doc change).
- Round 7 (Nov 26, draft 7, no narration change): door clip = "Jumping.MP4" 3 times at 0.8x (6.7 s), then FROZEN on its last
  frame until the Teach instead beat, then "4 on floor extended" (Tori: don't show the jump looping on and on). Rebuild:
  freeze length = beat 3 start - 1.0 - 6.7. Loose leash clip starts later (clip "at" 16.4 s, near Teach instead) so the dog
  is still walking when the narration ends (clip 0..11 s ends just after the last word; keep that relation if timing moves).
- Final (Nov 26, Tori approved draft 7): sent the full 1080p master (out/Management-Everyday-Manners.mp4, 47 MB), the
  script as .docx (pandoc from the draft 7 markdown) and a 1920x1080 thumbnail of the title slide (frame at 6 s). GoHighLevel
  section files not made yet.
- Course card (Dec 3, Tori asked, styled like the Dog Behavior Program card on GoHighLevel: dark charcoal, big condensed
  stacked title, small CALLING ALL DOGS kicker, white logo + TORI GANINO + green BS, CDBC, CPDT-KA): out/Everyday-Manners-course-card.jpg
  (1920x1080). Tori: keep the title and her photo modest in size (final: title 124 px, photo 610 px tall at 1280x720, with the line "Management for puppies and family dogs"
  under the title; 104 px / 520 px left too much blank space); always
  put her credentials after her name.
  Source tools/course_card/card.html (Oswald from @fontsource, tori_cut.png = trainer_headshot.jpg with the background
  removed by rembg isnet-general-use); render it with Playwright at 1280x720, deviceScaleFactor 1.5. Tori: don't reuse the
  Tori-with-golden photo from the Dog Behavior Program card on other course cards.

## Hand Target: Teaching Touch (general section; outline stage)

- Tori (Dec 4): a section teaching the touch cue (dog bumps nose to a person's open palm). It's ONE general section used in
  both Everyday Manners and Understanding Dog Behavior, so no course-specific framing. Treats are NEVER in the target hand;
  marker = the marker for food to the mouth (Markers and Mechanics), treat delivered by the other hand. Tori has videos
  (ask which go where). Tori asked for the OUTLINE ONLY first: no slide text, no narration, no slides until she approves.
- Outline doc: folder "Hand Target: Teaching Touch (video)" (id 1W0fgNCdsdo0pcTcu7Ql2BJW5q00LlRLq), doc "Hand Target:
  Teaching Touch: Outline (v1, Dec 4)", id 1Sn0_x22RTxIlOhjI5IbGpqTiatPxZlfWAmdLavbQViY: 16 slides (Welcome 2, Part 1 What
  Touch Is and Why It Helps 3, Part 2 Teaching Touch 6, Part 3 When It Isn't Working 4, close with assignment).
- Tori wants to edit the outline in Claude, not Drive: Claude Doc "Hand Target: Teaching Touch: Outline",
  https://claude.ai/artifact/2iChoaekb8NPTkZTENzfuG (read it with the Claude Docs tools before writing narration; it
  replaces the Drive outline as the source of truth).
- Narration script draft 1 (Dec 4, all Claude-written from Tori's edited outline: 17 slides, video spots marked in italics, no
  on-screen text yet): Claude Doc "Hand Target: Teaching Touch: Narration Script (draft 1)",
  https://claude.ai/artifact/PQiL1LxxH3VzbWPe8mTbWR (Tori edits it there; it is the script source of truth).
  Draft 2 (same doc, retitled): professional tone pass; NO "I'm Tori with Calling All Dogs" intro, because sections inside a
  program don't repeat it (slide 1 opens "In this section, we'll teach your dog a hand target...").
  Tori later restructured it (Dec 4): Part 3 = Sending Your Dog to Touch Someone Else (helper side by side, then space,
  then real greetings); the When It Isn't Working part is gone (folded into Step 1: Slide 5 how, Slide 6 what you might
  see); distance comes BEFORE the cue; 18 slides.
- Clips: Tori shares videos as Proton Drive links (client-side encrypted; curl can't fetch them). Download with Playwright
  (scratchpad proton3.js pattern: context serviceWorkers 'block', click Download, then the Download menu item, save the
  download event). "Touch with Jeter.mp4" (77 s) in clips/src/touch/ (gitignored): Step 1 reps = 0:00 to 0:19.2 (six
  touches; Jeter grabs for a treat he thinks is in the target hand, and Tori still marks it: the script says so on Slide 5).
  Tori REJECTED the second cut (1:03.5 to end, Jeter lying down): Slide 6 has no video. Cuts in out/touch/.
- More clips (Dec 4, Proton links, NOT downloaded yet; Tori said don't edit them, use them whole; links also sit in the doc):
  s09 more than one touch 9YWAH9521C#MA24R79hs5KY; s10 back to your side after pulling on a walk PX9HXZX00M#Lxn9GOrjaL0c;
  s12 (new, advanced) touch only on the word, not the hand BCNC0XAKZC#IuEPFGn0Ut0v; s13 send to touch the wall
  DXABPQTS4R#vHlLJ5LJL4N0; s15 hand transfer, owner's hand over the other person's F5RJ2JBHSG#jMofMrGkZrRg; s16 sending to
  a person with problem solving XG3480NE4R#i3XlHuWH3ucJ; s17 doggy daycare 1DP0YZN2FW#Mcht7P5qD2Nn (all
  https://drive.proton.me/urls/<id>); s11 sustained touch: quick duration clip APVJ5819CG#XjjbYg17aZQW, then Fisher holding
  while the hand moves 365YPDM8BR#j75LxuPsnJNy (he licks or fails twice in a row, the next rep is made easier, he succeeds).
- Draft 1 build (Dec 5, NO voice, Tori asked): lesson `script/lesson-touch.json` (`LESSON=lesson-touch.json`), series
  "Hand Target: Teaching Touch", cinematic, footerTab false, ids `th`: th00 (intro, plan with three Part cards), th01s01,
  th02s01..s09 (+ th02s07b: holding the touch has two clips, so two slides), th03s01..s05 (s05 = key points + logo close).
  Scene code `video/scenes/th.js` (clipSlide = rows at left + Tori's clip in the frame, played after the narration with its
  own sound; stillSlide = rows + a still from her clips). Vertical clips (cue, multi, walk) sit in a tall frame
  [1380,250,405,720]; walk is pillarboxed 16:9, crop [656,0,608,1080]. Timing is `--mode estimate` (150 wpm), assembled
  with `--silent`. Clips copied to clips/<scene id>.mp4 from clips/src/touch (re-download from Proton in a new container).
  Slide 4 (Before you start) was deleted by Tori in the doc; Slide 2 line 3 now "Finally, we'll send your dog to touch
  someone else's hand." (Claude changed it in the doc: the old "common challenges" part no longer exists).
- Draft 2 (Dec 5): th01s01 "What touch is" now plays four small muted clips side by side as each use is named (Tori asked,
  "like the positive reinforcement presentation", which is not in this repo): lesson scene `"tiles"` (file in clips/, box,
  poster, label, beat, from/to, crop), read by timing.py (tiles_info) and overlaid by assemble.py like in-frame clips.
  Tiles: walk (guide/positions), wall (tricks), daycare 2..14 s (greet people), recall game = Tori's "touch recall Ziggy"
  (Proton G9PMJX9HJR#87xDNXXgjYbt, 720x960, first 12 s; replaced the person clip in draft 9).
- Draft 3 (Dec 5): Tori's cloned ElevenLabs voice added (about 6,600 credits). Tori: the treat does NOT have to come only
  from the other hand: Step 1 now says just "Deliver the treat to your dog's mouth" (doc, lesson and row changed). Keep the
  rule that treats are not held in the target hand while it is presented.
- Draft 4 (Dec 5): th01s01's clips were too small: now a 2 x 2 grid at right (545 x 307 each, numbered badges on the
  frame corners) with the definition and four numbered use rows at left. Title slide (th00intro) photo was grainy: rendered
  at --scale 2 and scaled down into build/segments (lanczos, crf 14), as for Management: The Basics; redo this after any
  re-render of th00intro.
- Draft 5 (Dec 5, Tori's notes): no "Step 1/2/3" in Part 2 titles: th02s01 "Teaching touch" (numbered 1 Mark, 2 Hand
  away, 3 Treat to the mouth on screen), th02s02 "If your dog is having trouble", th02s03 "Adding distance", th02s04 "Adding
  the cue". th03s01 (hello) now plays the daycare video (white lab; new narration beat) and the callout says "The person
  they greet never gives the treat"; the Real greetings slide (old th03s04) is deleted. th03s03 has a new beat: too much
  distance in the video, he makes mistakes because we're not setting him up to succeed, should have ended sooner. Close:
  "an incredibly useful skill that can be used in many situations". Close picture (Dec 7): Tori's photo of a Weimaraner
  touching a hand in autumn leaves, assets/img/th_close_touch.jpg (2000x1333), shown whole at right (720x480); rows 920 wide.
  CAPTIONS on every clip (Tori asked: clicks, marks and what she says): faster-whisper (pip; small.en, medium.en for walk,
  person, Jeter, overlap, duration; transcripts in scratchpad only) -> `tools/clip_captions.py SRC WORDS.json OUT [--crop]`
  burns them into clips/<scene id>.mp4 (Montserrat, dark band). "[click]" only where Whisper heard the clicker
  (fisherhold); automatic click detection was unreliable, so other clips show speech only.
- Tori (Dec 5): from the next touch version on, ALSO publish each draft as an online page she can watch in Artifacts
  (web_parts.py + web_page.py into out/web/touch/, --kicker "Training section"; republish the same path to keep one URL).
  Draft 5 was sent in chat only. Online page: https://claude.ai/artifact/JdDmqKdQujw2sGBEuYTmqR (out/web/touch/; publish without
  the .vtt files; fix the chips by hand: "3 parts", "17 slides", "Draft N").
- Draft 6 (Dec 5): captions REMOVED from the clips (Tori: get rid of them; clips/<id>.mp4 are plain copies of clips/src/touch
  again; tools/clip_captions.py stays for later). th01s01 tiles 500 x 281 at x 750 / 1320, number badges sit LEFT of each
  frame so the playing clips never cover them. "Step by step" stays unhyphenated (adverb, not before a noun).
- Draft 7 (Dec 5): Holding the touch (th02s07, th02s07b) and Responding to the word alone (th02s08) moved to a NEW Part 4
  "Advanced Touch Skills" (th04; Tori: rarely used), which also holds the close (th03s05). Plan slide has four Part cards
  and a new beat "Finally, we'll cover two advanced skills." (Tori: do NOT say they are rarely needed; card "Two advanced
  skills"). Part 3 beat now starts "Then,".
  Doc restructured the same way (slides renumbered: object 11, hello 12, start close 13, distance 14, holding 15, word 16).
- Draft 10 (Dec 7): tall clips (th02s04 cue, th02s05 multi, th02s06 real life) moved left to box [960,250,405,720] (Tori:
  too much white space between the words and the video). More breathing room (Tori: talking too fast): lesson series
  "pauseBeat" 1.0 s between beats, "leadIn" 0.8 s, "hold" 2.6 s at the end of each slide (new optional series keys read by
  tts_elevenlabs.py and timing.py; other lessons keep the defaults 0.45 / 0.3 / 1.6). th02s06 Using it in real life now plays
  the Ziggy recall (first 12 s) THEN the walk clip, joined into clips/th02s06.mp4 at 608x1080 (no crop key any more).
- Draft 11 (Dec 7): tall clips (th02s04, s05, s06) moved to box [1150,250,405,720] (x 960 left too much white space at the right). th02s03 Adding distance still is now a frame of the golden stepping toward the presented hand (wordonly.mp4 at 10.3 s, assets/img/th_still_distance.jpg). Social preview of the What touch is slide: out/Teaching-Touch-What-Touch-Is-preview.mp4 (cut from the full video at th01s01).
- GoHighLevel delivery (Dec 7, draft 11 = final): master out/Hand-Target-Teaching-Touch.mp4 (with chapters), one video per section in out/sections-1080p-touch/ (Touch-00-Welcome 0:29, -01-What-Touch-Is-and-Why-It-Helps 0:39, -02-Teaching-Touch 5:05, -03-Sending-Your-Dog-to-Touch-Someone-Else 4:12, -04-Advanced-Touch-Skills 3:22; x264 slow crf 16, aac 192k), cards = each section's frame at 2.4 s (1280x720) plus GoHighLevel-Touch-text.md in out/course-assets-touch/.
- Tori's rule for sending to a person: the person NEVER gives the treat (it adds to their excitement); start close, owner's
  hand can overlap theirs, mark, then handler and dog move away and the handler treats away from the person; warm up with
  easy touches to the handler's hand first; the person can keep their hand down until the owner cues touch.

## Recordings (Tori's voice)

- One file per slide, named by scene id: `Ch01s05.m4a` (case does not matter). A slide in pieces:
  `Ch01s07_part_1`, `Ch01s07_part_2`. Files go in `reactivity-part1/narration/`.
- `narration/` is gitignored (the repo is public), so **recordings are not in GitHub**. In a new session, ask
  Tori to re-upload the takes for any slide being rebuilt with voice.
- Chapter 1 takes still needed (Oct 4): `Ch00s01` (new title) and `Ch01s12` (pain gone, water ending). Until then
  the Chapter 1 build uses the stand-in voice for those two slides (narration/ch00s01.wav, ch01s12.wav, made from the
  scratch clips; delete them when Tori's takes arrive).
- Build with voice: `python3 tools/align.py && python3 tools/timing.py --mode narration && node tools/render.mjs
  --workers 3 && python3 tools/assemble.py --name Getting-Started-with-Dog-Behavior`.
  align.py levels each take, trims lead-in/tail noise and slates (voiced-sound based), and cuts slides exactly
  between takes. Partly recorded chapters build a video of just the recorded slides.
- Preview without voice: `tools/tts_scratch.py`, `tools/scratch_narration.py`, then `align.py --dir
  build/scratch_narration`, `timing.py --mode narration`, render, `assemble.py --silent`.
- ElevenLabs voice (Nov 4, Tori asked): `tools/tts_elevenlabs.py` narrates a lesson with Tori's cloned ElevenLabs voice,
  one take per slide in `build/eleven_narration/`, then the normal voice build with `align.py --dir build/eleven_narration`.
  Needs `ELEVENLABS_API_KEY` as an environment secret (never in git or chat; the repo is public). Voice: `--voice`,
  `ELEVENLABS_VOICE_ID`, the lesson's series `"voice"`, or the account's one voice named "Tori" (`--list-voices`).
  Clips are cached per beat, so edits only pay for changed lines; `--dry-run` shows the characters (credits) a run uses.
  Set up Nov 4: Creator plan (131,000 credits a month); Professional clone "Tori" (voice id eE0zFMDzghsOgwS1dEwn, trained
  on Tori's Chapter 1 takes; fine-tuned for eleven_multilingual_v2 and eleven_v4); "Me short clone" is an Instant clone.
  The key is a NETWORK SECRET on the Default environment (host api.elevenlabs.io, header xi-api-key): it reaches running
  sessions through the proxy, so ELEVENLABS_API_KEY is not set and the tool says so; that is fine. The key is restricted
  to Text to Speech + Voices read (no user_read, so /v1/user calls fail by design). First test sent: ch01s01, Tori's real
  take vs multilingual_v2 vs eleven_v4. Tori chose eleven_v4 ("sounds more like me"): it is the tool's default.
  Voiced builds now use the clone by default (skills updated); a slide Tori records replaces the clone
  (the tool copies takes from narration/ into the output; --all-clone ignores them).
- When the recording differs from the script, check the doc; usually Tori changed the wording on purpose.
  Update lesson.json and any cue phrases (`sayAt(ctx, beat, 'phrase')`) that no longer match.

## Delivery

- Send a compressed copy through chat (CRF 26, about 28 MB; the chat upload limit is under 88 MB).
- Online pages (republish the same file path to keep the URL): narrated video
  https://claude.ai/artifact/Q4WnoBBniuysUrV4ssy7hT (`out/web/chapter1-narrated/`), visuals-only preview
  https://claude.ai/artifact/GCofjK4PiTMr3arKJFSUKz (`out/web/chapter1/`). Built with `tools/web_parts.py` and
  `tools/web_page.py` (see README).
- YouTube: Tori uploads there. For crisp text, upload a true 4K render: `node tools/render.mjs --scale 2`
  then `python3 tools/assemble.py --segments segments@2x --no-chapters`. Too big for chat; agree a delivery
  route first. Tori said not to make it until Chapter 1 edits are final.

## Decisions already made (do not undo without asking)

- Ingredient bowl metaphor and the seven chips (Pain moved to Chapter 2 in round 12); photo portraits for genetics (barking Sheltie = more
  sensitive, scruffy white dog = more easygoing); "Before birth" uses a sprout icon.
- Breed slide: six job cards (Herding: Aussie, Guarding: Great Pyrenees, Hunting: Beagle, Terrier: Jack
  Russell, Sporting: Golden Retriever, Working and assistance: black Lab), each enlarges with a small vignette;
  silhouettes row is cut from real photos and the logo (`assets/img/sil_*.png`).
- "Same behavior, different reasons" on the barking slide.
- The iceberg is retired: the pot replaces it for "what is under the behavior". Keep the pot to four pieces: ingredients
  (what shaped the dog), water level (baseline, distant antecedents), temperature (arousal, stress and emotional state in
  the moment, seen as the water going still, simmering, boiling; the thermometer reads it; the trigger is the heat;
  emotions fluctuate constantly and each emotional event leaves a drop behind: they add up to mood, which is the water), boiling over (the reaction). The rim is
  the threshold. Zones: under = water warm, bubbles stay low (can think, eat, learn); at = bubbling up near the rim
  (stiff, staring, slow to respond); over = spilling over the rim (reacting, can't eat or listen). Learning happens under
  threshold. Never say a fuller pot boils with less heat (physically wrong, Tori caught it): a fuller pot has less room
  before it spills over.
  Triggers too close together (stacking) = temperature: heat comes back before the water cools, so a small trigger tips
  it over. Triggers too close over days or weeks = water level: the baseline itself rises, leaving less room. No new pot parts for either.
  Three ways to boil over: one big trigger (fast spike), trigger stacking (separate, labeled triggers; the thermometer
  starts to cool, then the next one hits before it is back down; the same triggers spaced out cool fully and never
  spill: the spacing is the problem), and the slow one (days or weeks raise the water, so an ordinary trigger spills).
  Chapter order (Tori, round 9): Chapter 3 steps away from the pot for the ABCs of behavior; Chapter 4 is temperature.
  Chapter 4 plan (doc has no text yet): temperature, threshold zones, two pots same heat, stacking, long-term
  stress. A drawn dog (C2.dog) stands beside the pot and its body language follows the zone: loose under, stiff at the
  rim, reacting when it spills. The ABCs come first, in Chapter 3.
  Concept test clip: `script/lesson-concept.json` + `video/scenes/c3x.js` (boil kit: foam, spill, burner, dial,
  thermometer, dog body language). It is registered in video/index.html; back up build/timing.json and run the preview pipeline with
  LESSON=lesson-concept.json. It answers one question: why
  this reaction, this big, right now. Do NOT map steam, lids, kettles or consequences onto it; the ABC panels and plain
  language carry function, consequences and training. After training: temperature still rises a little but stays
  below boiling ("a dog with a better plan").
- On-screen text never uses em or en dashes.

## Building new chapters

- Brand and shared slides live in `reactivity-part1/video/series.js` (`BRAND`; `SKIT` title slide, chapter card, plan
  slide, logo close); each lesson file has a `"series"` block (course title and title-slide line breaks). Chapter 2
  uses the kit (verified pixel-identical); Chapter 1's c0.js still has its own copy, left alone until Tori's re-records.
  A new course under the same brand = new lesson files with their own series block, nothing else.
- The render cache ignores the scene `<script>` lines in index.html, so registering a new chapter or video does not
  re-render the others.
- Use the project skill `.claude/skills/build-chapter-video/` (Tori sends copy plus directions; Claude asks once
  about real gaps, then builds and delivers). Tori-facing template: its `references/intake-template.md`.

## Standalone videos

- One-off branded videos (tips, promos, announcements) use the skill `.claude/skills/build-branded-video/`: same
  frame and shared slides, no chapter number or card, `script/video-<slug>.json` + `video/scenes/v_<slug>.js`.
  Template: `script/video-example.json` / `v_example.js` ("Spot It First", title slide, one tip slide, logo close with
  a call to action). 16:9 only.

## Working with Tori

- Direct and short. No filler, no em dashes, no step-by-step narration of what you are doing. Give a
  recommendation, not a menu. Do anything you can do yourself instead of asking Tori to.
- After each build: send the video file, update the online page, say what changed in a few lines, and give
  timestamps.
- Images attached in a message sent while you are mid-task are not saved to disk; ask Tori to resend them in a
  new message.

## Gotchas

- Image changes do not invalidate the render cache: re-render the affected scenes with `--only ID --force`.
- After changing the hash rules in render.mjs, run `node tools/render.mjs --rehash` before re-timing.
- Never stop processes with `pkill -f` on a pattern that matches your own shell; loop over /proc instead.
- Photo sites (pexels, unsplash, wikimedia) are blocked by the network policy; npm, pip and GitHub release
  downloads work.
