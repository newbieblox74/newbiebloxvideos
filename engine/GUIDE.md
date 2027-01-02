# Making a new "In this town" Short

main.js holds the finished example (Every Lie Makes Your House Taller). Copy its structure, never its story.

## Order of work
1. `./setup.sh`
2. Write the story as `lines.json` (id, sentence). 200 to 260 words, 60 to 75 seconds.
3. `python3 tts.py` makes vo.wav and timing.json (a time for every word). Set the pauses in `gap` and speeds in `slow` for the new ids. A failed alignment falls back to an estimate.
4. Write new sets, characters, props and shots in world.js / main.js. Shots use `S(id)`, `E(id)`, `Wd(id, wordIndex)` so pictures hit the words.
5. `npx esbuild main.js --bundle --outfile=bundle.js`, then `python3 snap.py 230 s.jpg ends 12` and LOOK at the image. Fix, repeat. Then look at a few frames with `python3 snap.py 720 b.jpg t1,t2,t3 3`.
6. Rewrite the cue times in audio.py and the red words in caps.py for the new ids, then run both.
7. `./build.sh out.mp4` (about 15 minutes, run it in the background). Look at a contact sheet of the result.

## Story formula
Rule in the first sentence (0 to 3 s), 3 to 5 quick funny proofs, a kid with the worst version of the problem, a test, a win that uses the exact words of the rule, one short last line that flips the start. The rule must be visible as an object or a number.

## Look
A new shot about every 1.5 seconds. The camera always moves, mostly slow pushes to a face. A new face expression in almost every shot. Captions: one word, lowercase, white with black outline, y = 1352 of 1920.

## Mistakes already made once
- Street lamps, trees or props in front of faces: check every shot at its start and its end.
- Dark faces: put the sun on the camera's side (`DL`, `DR`).
- Hair cap line across the forehead; hair poking through hats (`top`).
- Lying characters: rotate `body`, then check head and pillow.
- Side characters cut by the 9:16 frame: move the camera to a diagonal.
- Reset everything a shot changes in `restore()`.
- Captions sit at 70% of the height: keep signs, cards and number plates that must be read above 60%.
- `puff` clouds that move toward the camera fill the screen: keep the size under 0.2 there. Look at the MIDDLE of each shot too (`snap.py 230 m.jpg mid 16`), not only the ends.
- Open mouths in `face()` drew the tongue outline as a black ring: begin the mouth path again before the last stroke.
- A big object in the sky or sea (a sun with a face) must be turned to the camera; an additive glow in front of it hides the face.
- Change only a few shots after a full render: `python3 render.py 0 1 16,26` renders those shot numbers, then run build.sh without its `rm -rf seg` line.
- Extra voices from tts (crowd laughter, a second character) make good sound effects. Give a new story a new narrator voice, new music and a new set.
- Big crowds (312 ducks): merge one animal into one coloured shape and draw it with InstancedMesh. Keep the space between two animals wider than the animal, or they cut into each other and flicker.
- Captions can cover a chin or mouth in close shots: aim the camera a bit lower so the mouth sits above 65% of the height. Check this again on the finished video, with captions on.
- Three people side by side get cut at the edges: put the middle one 2 steps back and the camera about 18 units away.
- Water at night turns too dark blue: give it a light colour (`#6fb3cf`).
- A deep flood: hide flags and ropes that hang lower than the water.
- `grin` in `face()` still draws the tongue ring in this lib.js: draw the mouth path again before the last stroke.
- Give each speaking character their own voice in tts.py (voice, pitch, speed as a third value in `lines.json`). Plucked string notes in audio.py must be tuned (the loop is half a sample longer than you think).

- Giants: use the same character at scale 5 to 9. Put a small character on the giant by adding it to the giant's `torso` with scale `small / giant` (shoulder top is y = 1.0, x = 1.5). Hide the trees or houses near the camera in those shots.
- Something that must only show as two lights in the dark: hide every other mesh of it and bring the fog near for that shot, then reset both in `restore()`.
- Big props next to a house: roof edges reach 3 units past the wall and poke through. Keep props outside that.
- `T.leaf` on round shapes looks like grey stones. Use a softer texture for trees, fur and cheeks.
- A door-high crowd hides a TV or sign behind it: write the words in the top half of the screen.
- The number chip (`FOUND! 1:00`) is a plane fixed in front of the camera. Move its height for each shot so it never covers a face.
- Green ground under an orange lamp turns bright green: use a blue-grey ground and a pinker lamp.
- Say "boom" and a boom sound at the same time: keep the sound lower, or the word is lost.
- Draw two thin lines at 67.8% and 73.2% of the height on every `snap.py` picture. No face may sit between them, that is where the caption goes. This shows the problem before the full render.
- A crowd and a sign in one shot: hang the sign lower for that shot, so faces sit near 60% and the sign near 25%.
- Floating characters: put the group at the middle of the body (`body.position.y = -3.2`), then turn it freely. Use two columns and one person far back in the middle, or arms and legs cut into each other.
- Hats on `hair()`: make the hat band at least 0.82 wide, or the hair pokes through.
- Dark things in space (engine, underside) turn black: add a soft light from below.
- A sneeze or bow: tilt the head less than 0.1, or the face is hidden.
- Words written on a planet: put the picture on a small patch of the ball (part of a sphere), not on the whole ball, or the letters melt together.
- A sitting character in a tub: hide the legs, they poke through.
- Voices used so far here: am_puck (house), bf_emma (sneeze). Kokoro says "Achoo!" and "Poof!" well. For a crowd sneeze, mix ten voices with small delays.
- The soft glow at the end of build.sh gave a pink colour cast to the earlier videos. Fixed: the blend now runs in `gbrp`. Do not change it back.
- `lib.js` is fixed: `grin` no longer draws the tongue ring. New faces: `angrytalk`, `evil`, `evilgrin`, `hopeful`, `tiredsad`.
- `snap.py` now draws the two caption lines by itself.
- `python3 heard.py` prints what a speech recogniser hears in vo.wav next to the script. Use it to choose a clear voice, because nobody can listen here. `am_fenrir` with pitch 1.12 and speed 1.02 was the clearest (used for the crown story, Baron: `bm_george`, pitch 0.92). `bm_fable` came out slow and unclear.
- The render uses two processes that each draw every second shot. Anything that changes over time (a sign, a number) must be set in every shot from its time, never left over from the shot before.
- One set looks like many: put all fixed things of the set in one group and turn that group by another angle for each shot (`turn(a)`). Characters and light stay where they are. Check that no big prop lands in front of the camera.
- A camera behind a throne or a hanging sign goes through it: hide that prop for the shot and show it again in `restore()`.
- Point lights near a face burn it out and turn teal clothes green: keep the lantern under 12 and nearly white.
- A plate in a hand stands up on its edge: turn it by the opposite of the arm angle.
- Crowd of 500: 6 merged people with vertex colours, InstancedMesh, eyes and mouth as small boxes. Fast enough.
- Animals: `face()` now takes `muz` (light muzzle), `mask`, `scl` (white around the eyes) and `cheek`. Keep the 3D nose small (0.1) and at y = 0.01, or it hides the mouth. Glasses rings: x = 0.2, radius 0.165.
- Things that break and come back: cut the shape into 12 to 26 pieces by nearest point, give each piece a place on the ground, and slide from the ground to home. Show the whole shape again at the end, so no cracks stay.
- Steam or smoke over a bowl must stay low and pale, or it covers the face behind it.
- Signs and gates near the camera block many shots. Give each one its own `visible` switch and hide it for the shot.
- A close-up helper (`camera = nose direction + angle, distance from A to B`) makes good face shots at the first try.
- `JOIN=1 ./build.sh out.mp4` joins the clips again without a new render (after `render.py 0 1 <shots>`). The last step also takes out a small green cast.
- Voices of the sorry story: narrator `af_heart` (pitch 1.07, speed 1.13), Bruno `am_onyx`, Boris `bm_lewis`. "Two bowls of soup" was heard wrong, "soup for two" is clear.
- A bank of colours for captions: do not put a red word on a red jumper.
- Two people next to each other: the picture is only 0.43 x distance wide (fov 42). Put them at x = -1.6 and 1.6 with the camera 12 to 13 units away.
- Big comic words (HELLO!, BOING!) got cut at the edges. Draw them last in `renderAt`: move the word into camera space, make it at most 92% of the screen wide and push it back inside the screen. After that, no word is ever cut. Two words at the same time need different heights, or they lie on top of each other.
- Things in bubbles: if the watcher can read the words inside, the people in the story could too. Put wavy lines in the bubble and show the word only when it pops.
- Letters and papers seen from behind showed mirrored text: use one plane with the text and one plain plane with `side: BackSide`.
- Pigtails that stick out flat look like horns. Turn them 2.2 rad or more from up.
- Hats on `hair()` in big close-ups need a radius of 0.95, not 0.82.
- Light lines on the sea floor and the water ceiling: additive opacity 0.15 and 0.28 is enough, more turns white.
- A wave of the hand: use the arm that is far from the other person, or the hand covers a face.
- `lib.js` has two new faces: `sleep` and `snore`. `build.sh` now keeps the sound peaks lower (they hit 0 dB before).
- Voices of the bubble story: narrator `af_sky` (pitch 1.11, speed 1.05), Theo `am_michael` (pitch 1.3, speed 1.0). Both were the clearest of 12 tested for a child.
- Shadows that act on their own: `extras.js` has `Puppet` (two dark copies of a character, pressed flat on the ground and on the wall at z = 0) and `setLight(D)`. Turn off `castShadow` on the real character. The renderer needs `stencil: true` and `localClippingEnabled = true`. A puppet at scale 1.6 to 2.3 stands next to its person. Poses read best from the front with arms and legs spread wide.
- `extras.js` also has a sky with moods from noon to dusk, houses, pots, signs and a clock tower. Take parts from it, but do not use the same town again.
- Before writing cameras: the picture is 0.43 x distance wide at fov 42. For two people or a person plus a shadow, start at distance 20 to 26. First try was too close in almost every shot.
- Noon light straight from above makes walls grey. Use a second, lower light direction for the real sun (`LD`) and the steep one only for the puppets.
- Dark shoes vanish under dark trousers: give a character bright shoes if the story needs the feet.
- A hand prop that must not hide the face goes in the arm that is far from the camera.
- pocketsphinx does not know invented names. Swap them for a similar word only for the timing (`ziggy` -> `piggy`, `grimble's` -> `grumbles`).
- Voices of the shadow story: narrator `am_liam` (pitch 1.15, speed 1.06), the clearest of 10 tested for a boy (89% of words heard right). Miss Grimble `bf_isabella` (pitch 1.0, speed 1.02). Testing many voices is slow: about 1 minute for each voice.
