/* Exercise library and weekly plan. */
window.EX = [
  /* ===================== WARM-UP ===================== */
  {
    id: 'foam-roll', anim: 'foam-roll', name: 'Foam roll: hip flexors and quads', tag: 'Prep the tissue before you move',
    target: 'the front of your thigh',
    equip: 'Foam roller', rest: 0,
    why: 'Years of sitting leave the front of the hip short and stiff. Rolling first makes the stretches and hip-drive work that follow easier to get into.',
    setup: [
      'Lie face down with your forearms on the floor, like a low plank.',
      'Place the roller under the front of one thigh, just below the hip bone. Leave the other leg on the floor, or cross it behind.',
      'Brace your abs lightly so your lower back does not sag toward the floor.'
    ],
    steps: [
      'Use your forearms to inch your body back and forth so the roller travels from the hip bone down to just above the kneecap.',
      'Move about an inch per second. When you hit a tender spot, stop there for 10 to 15 seconds and breathe out slowly.',
      'Squeeze the glute of the leg you are rolling for a second or two, then relax. This helps the tight muscle let go.',
      'Optional finish: roll the inner thighs for 30 seconds a side. Lie face down, bring one knee out to the side, and put the roller along the inside of that thigh.'
    ],
    feel: ['Deep, dull pressure along the front of the thigh and hip crease, about 5 or 6 out of 10.', 'It should ease as you breathe. If it keeps climbing, back off the pressure by taking more weight on your forearms.'],
    avoid: ['Rolling over the kneecap or directly over the hip bone.', 'Letting the lower back arch or sag.', 'Rushing back and forth, which does not release anything.', 'Sharp, pinching or nerve-like pain, or numbness. Stop if you get any of these.'],
    easier: 'Put more body weight on your forearms and the opposite leg to lighten the pressure.',
    harder: 'Cross the other leg over the top so all the weight sits on one thigh.'
  },
  {
    id: 'hip-flexor-stretch', anim: 'hip-flexor-stretch', name: 'Half-kneeling hip flexor stretch', tag: 'Open the front of the hip',
    target: 'the front of your back hip',
    equip: 'Mat or pad', rest: 0,
    why: 'A short hip flexor stops you extending the hip fully, which costs stride length and drive. The glute squeeze is what turns this from a lazy lunge into a real stretch.',
    setup: [
      'Kneel on one knee on a pad, with the back knee directly under your hip.',
      'Step the other foot forward so the front shin is vertical and the front foot is flat.',
      'Stand tall with your hands on your hips or the front thigh.'
    ],
    steps: [
      'Tuck your pelvis: bring your belt buckle toward your chin so the lower back flattens. Hold that tuck for the whole stretch.',
      'Squeeze the back-leg glute hard, as if you are trying to push the back knee into the floor.',
      'Glide your hips forward one or two inches. You are only moving the pelvis, not leaning your chest forward.',
      'To deepen it, reach the same-side arm to the ceiling and lean a few degrees away from the back leg.',
      'Hold 30 seconds, breathing slowly. Do 2 rounds per side.'
    ],
    feel: ['A stretch along the front of the back hip and the top of that thigh.', 'The glute of the back leg should be working hard. If you feel it mostly in your lower back, you lost the pelvic tuck.'],
    avoid: ['Arching the lower back to get "more" stretch.', 'Letting the front knee cave in.', 'Leaning the chest forward. That shortens the stretch.', 'Bouncing in and out of the stretch.'],
    easier: 'Skip the arm reach and do not push the hips forward as far.',
    harder: 'Add the overhead reach and side lean, and hold for 45 seconds.'
  },
  {
    id: 'hip-90-90', anim: 'hip-90-90', name: '90/90 hip switches', tag: 'Hip rotation both directions',
    target: 'deep in the hip',
    equip: 'Floor', rest: 0,
    why: 'Skating and cutting need your hip to rotate freely in both directions. This works inside and outside rotation in one movement, and you will feel quickly which side is tighter.',
    setup: [
      'Sit on the floor with both knees bent about 90 degrees.',
      'Let one shin lie across in front of you, and the other knee fall out to the side with that shin pointing behind you.',
      'Sit tall. A small cushion under your hips is fine if you tip backward.'
    ],
    steps: [
      'Keep your chest tall and rotate both knees together to the other side, so the front leg becomes the back leg and the other way around.',
      'Move slowly through the middle. Try to do it without your hands, but touch the floor lightly if you need balance.',
      'Pause for a breath when you land on each side.',
      'Do 8 switches per side (16 total).'
    ],
    feel: ['Stretch and effort deep in the hip joint and the glute of the front leg.', 'A pinch at the front of the hip means the position is too deep for now. Sit on a cushion or open the angle.'],
    avoid: ['Leaning back on your hands the whole time.', 'Rounding your torso to make it easier.', 'Rushing through the switch with momentum.'],
    easier: 'Hands behind you for support, and hips on a cushion.',
    harder: 'Hover both knees off the floor as you switch, and pause on each side for 3 seconds.'
  },
  {
    id: 'lateral-walk', anim: 'lateral-walk', name: 'Mini-band lateral walks', tag: 'Wake up the outer hips',
    target: 'your outer glutes',
    equip: 'Mini band', rest: 45,
    why: 'The outer glutes keep your knee tracking over your foot when you cut and stop. Activating them now means they are switched on for the heavy work later.',
    setup: [
      'Put the mini band just above your knees. (Ankles is harder.)',
      'Stand with feet hip width, toes forward, and drop into a quarter squat. Hips back, chest tall.',
      'Feel the band tight before you take a step.'
    ],
    steps: [
      'Step sideways with the lead foot, leaving about a foot of extra space. Push that knee out into the band.',
      'Bring the trail foot in until your feet are hip width again. Never let your feet touch.',
      'Stay in the quarter squat the whole time, with your head at the same height. No bobbing.',
      'Take your steps in one direction, then come back the other way.'
    ],
    feel: ['A burn in the outer upper glute, on the side of your hip.', 'Some quads too. If your knees or the inside of your thighs complain, the band is too tight or you are knock-kneed.'],
    avoid: ['Feet clacking together, which lets the band go slack.', 'Knees collapsing inward.', 'Leaning your torso side to side.', 'Standing up between steps.'],
    easier: 'Place the band on your thighs instead of at the ankles, or use a lighter band.',
    harder: 'Move the band to your ankles, or hold a kettlebell at your chest.'
  },
  {
    id: 'glute-bridge-march', anim: 'glute-bridge-march', name: 'Glute bridge marches', tag: 'Hips stay level on one leg',
    target: 'your glutes',
    equip: 'Mat', rest: 30,
    why: 'Bridging teaches you to drive with the glutes. The march adds single-leg control, which is what skating and sprinting demand: a level pelvis while one leg moves.',
    setup: [
      'Lie on your back, knees bent, feet flat and hip width apart. Heels about 8 to 10 inches from your glutes.',
      'Arms rest by your sides, palms down.'
    ],
    steps: [
      'Press through your heels and lift your hips until your shoulders, hips and knees form one straight line.',
      'Hold that bridge, ribs pulled down, glutes squeezed.',
      'Lift one foot and bring the knee toward your chest until the thigh is vertical. Do not let the hips drop or twist.',
      'Place the foot back, then lift the other. That is 1 rep each side. Do 10 alternating marches.'
    ],
    feel: ['The glute of the standing leg working hard to keep the pelvis level.', 'Hamstrings a little. It should not be in your lower back. If it is, your ribs are flaring.'],
    avoid: ['Arching the lower back at the top.', 'Hips rocking or rotating as the leg lifts.', 'Pushing through your toes instead of your heels.', 'Rushing through the marches.'],
    easier: 'Hold the bridge and only lift a heel an inch, or just do the bridge.',
    harder: 'Hold the march 3 seconds each rep, or lift a straight leg instead of a bent one.'
  },

  /* ===================== DAY 1 ===================== */
  {
    id: 'band-rotation', anim: 'band-rotation', name: 'Band rotational press', tag: 'Rotational power, nothing thrown',
    target: 'your hips and obliques',
    equip: 'Long band, sturdy anchor', rest: 75,
    why: 'Shooting, passing and cutting start in the hips and finish through the torso. A fast band press trains that sequence without throwing anything, so it works in a gym with ordinary walls.',
    setup: [
      'Loop a long band around a sturdy upright at chest height, such as a machine frame. Check the band for nicks, then tug it hard to make sure it will not slip.',
      'Stand side-on to the anchor, about two big steps away, so the band is already taut.',
      'Hold the band in both hands against the side of your chest nearest the anchor. Feet a little wider than your shoulders, knees soft.',
      'Pick a light or medium band. You should be able to move it fast.'
    ],
    steps: [
      'Shift your weight onto the leg nearest the anchor and let your hips turn slightly toward it.',
      'Drive off that foot. Turn your hips first, then your chest, and punch both hands straight out in front of your far shoulder.',
      'Let the back heel lift and pivot, like the finish of a shot.',
      'Hold the finish for a beat, then take about 2 seconds to come back. You control the band on the way in.',
      'Do all your reps on one side, then turn around and repeat.'
    ],
    feel: ['The hip and glute nearest the anchor firing first, then the sides of your trunk.', 'A fast, snappy press. If your arms and shoulders tire before your trunk does, the band is too heavy or you are pressing with your arms.'],
    avoid: ['Pressing with the arms while the hips stay still.', 'A band so heavy that the rep is slow.', 'Letting the band snap you back to the start.', 'Leaning away from the anchor instead of rotating.'],
    easier: 'Stand closer to the anchor, or use a lighter band.',
    harder: 'Stand farther away, or add a small step toward the far side as you press.'
  },
  {
    id: 'skater-hop', anim: 'skater-hop', name: 'Skater hops', tag: 'Lateral power and landing control',
    target: 'the outer glute and quad you land on',
    equip: 'Clear floor', rest: 75,
    why: 'Skating and ball hockey cutting are one-leg-to-the-other movements. This builds the push-off and the ability to absorb force on one leg, which is where knee and groin problems often start.',
    setup: [
      'Clear about 4 feet of floor beside you. Make sure the surface is not slick.',
      'Stand on your left leg with a slight hip hinge. The right foot is off the floor.',
      'Start with small hops of about 2 feet, and increase distance over the weeks.'
    ],
    steps: [
      'Sit your hips back into the left leg, then push off sideways to the right.',
      'Land on the ball of your right foot with a soft knee and the hip pushed back, chest forward.',
      'The left leg trails behind your landing leg. Swing your arms across to balance.',
      'Freeze on the landing for 2 seconds. Only then hop back the other way.',
      'Do 6 hops each direction per set.'
    ],
    feel: ['Outer glute and quad of the landing leg catching your weight.', 'Calf and foot working to stabilize.', 'The landing should feel quiet and controlled. A loud, stiff landing means you are going too far or too fast.'],
    avoid: ['Knee collapsing inward on the landing.', 'Landing stiff-legged or on your heel.', 'Hopping farther than you can stick.', 'Hopping when tired or on a slippery floor.'],
    easier: 'Smaller hops, or step sideways and stick instead of hopping.',
    harder: 'Longer hops, or add a quick reach to the floor on each landing.'
  },
  {
    id: 'kb-swing', anim: 'kb-swing', name: 'Kettlebell swing', tag: 'Hip snap for sprint power',
    target: 'your glutes and hamstrings',
    equip: 'Kettlebell', rest: 75,
    why: 'The swing is a hip hinge done fast. It trains the glutes and hamstrings to extend the hip explosively, the same job they do when you accelerate.',
    setup: [
      'Place the kettlebell about 12 inches in front of you. Feet shoulder width, toes slightly out.',
      'Push your hips back and grab the handle with both hands, back flat.',
      'Hike the bell back between your knees like a football snap, then stand and start from there.',
      'Pick a bell you can swing to chest height with a snap. Go heavier only once the form is clean.'
    ],
    steps: [
      'Hinge back so the bell goes behind your legs. The forearms touch the inner thighs.',
      'Snap your hips forward hard. The bell floats up to chest height with straight arms. The arms never lift it.',
      'At the top you are a straight plank: glutes tight, ribs down, standing tall.',
      'Let the bell fall and hinge back. Control it, do not chase it.',
      'Do the full set of reps with no pause between swings.'
    ],
    feel: ['Hamstrings and glutes loaded at the bottom, glutes snapping at the top.', 'Lats gripping, forearms working. You should not feel it in your lower back or shoulders.', 'If your lower back aches, you are squatting the swing or leaning back at the top.'],
    avoid: ['Squatting it instead of hinging.', 'Lifting the bell with your arms.', 'Leaning back at the top.', 'Letting the back round at the bottom.'],
    easier: 'Practice the kettlebell deadlift: just the hinge, no swing.',
    harder: 'Heavier bell, or single-arm swings.'
  },
  {
    id: 'db-reverse-lunge', anim: 'db-reverse-lunge', name: 'Dumbbell reverse lunge', tag: 'Single-leg strength, hips under control',
    target: 'the glute and quad of your front leg',
    equip: 'Dumbbells', rest: 75,
    why: 'Single-leg strength carries over to skating and cutting far better than two-leg lifts. Reverse lunges are easier on the knees than forward lunges and also load the hip.',
    setup: [
      'Hold a dumbbell in each hand at your sides. Stand tall with feet hip width.',
      'Make sure you have about 3 feet of clear space behind you.'
    ],
    steps: [
      'Step one foot back about 2 to 3 feet, landing on the ball of the foot.',
      'Lower the back knee straight down until it is an inch above the floor. The front shin stays near vertical.',
      'Keep your chest tall and your weight on the front foot, heel flat.',
      'Push through the front mid-foot and heel to stand, and bring the back foot back to the start.',
      'Finish all reps on one leg, then switch. Or alternate legs.'
    ],
    feel: ['The glute and quad of the front leg working.', 'A stretch along the front of the back hip.', 'The front knee should feel stable, not sore. If it hurts, the step is too short.'],
    avoid: ['Stepping too short so the front knee dives forward.', 'Collapsing the chest over the front knee.', 'Walking a tightrope. Keep your feet hip width apart.', 'Pushing off the back foot instead of the front.'],
    easier: 'No weights, and a shorter range.',
    harder: 'Add a 2-second pause at the bottom, or hold a kettlebell in a goblet position.'
  },
  {
    id: 'leg-curl-machine', anim: 'leg-curl-machine', name: 'Leg curl, 3 second lowering', tag: 'Hamstring strength for sprinting',
    target: 'your hamstrings',
    equip: 'Leg curl machine', rest: 75,
    why: 'Strong hamstrings help you sprint and protect you when you decelerate. The slow lowering phase is where most of the strength and protective effect comes from.',
    setup: [
      'Adjust the pad so it sits just above your heels on the lower calf, and your knees hang just past the edge of the bench.',
      'Lie with your hips pinned to the pad and hold the handles.',
      'Choose a weight you can lower with control. It should feel moderately heavy.'
    ],
    steps: [
      'Curl your heels toward your glutes in about 1 second.',
      'Squeeze hard at the top for a second.',
      'Lower slowly over 3 seconds, almost to straight, and keep the tension on.',
      'Keep your hips down the whole time.'
    ],
    feel: ['A strong burn in the back of the thigh, especially on the way down.', 'Some calf is normal. Cramping in the hamstring means the weight is too heavy or you are rushing.'],
    avoid: ['Lifting your hips off the pad, which arches the lower back.', 'Using so much weight you jerk the curl up.', 'Dropping the weight on the way down.', 'Pointing the toes to cheat the movement.'],
    easier: 'Lighter weight, or a 2-second lowering.',
    harder: 'Single-leg curls, or a 4-second lowering.'
  },
  {
    id: 'bike-sprints', anim: 'bike', name: 'Bike sprints', tag: 'Repeat sprint conditioning, 10 seconds',
    target: 'your legs and lungs',
    equip: 'Stationary bike', rest: 0, timer: { work: 10, rest: 60 },
    why: 'Short, hard efforts with plenty of rest train the explosive, repeat-sprint energy system ball hockey leans on, without beating up your legs with running.',
    setup: [
      'Set the seat so your knee has a small bend at the bottom of the pedal stroke.',
      'Set the resistance moderately high so you cannot just spin out. Warm up with a few easy minutes first.',
      'Open the interval timer here and let it call the rounds.'
    ],
    steps: [
      'From easy pedaling, go all out for 10 seconds. Seated, drive hard.',
      'Then spin easily for 60 seconds. Let your breathing settle.',
      'Repeat for the number of rounds listed for your week.',
      'Cool down with 3 to 5 minutes of easy spinning.'
    ],
    feel: ['Legs burning and your breathing hard by the end of each effort.', 'You should recover enough in the 60 seconds to go hard again. The last rounds should feel as fast as the first.'],
    avoid: ['Resistance so low you are just spinning.', 'Pacing the first rounds. Go all out every time.', 'Cutting the rest short.', 'Pedaling hard with a seat set too low or too high.'],
    easier: 'Fewer rounds, or 8-second efforts.',
    harder: 'More rounds, or 15-second efforts with the same rest.'
  },
  {
    id: 'lateral-walk-3', anim: 'lateral-walk', name: 'Heavy mini-band lateral walks', tag: 'Outer hip strength',
    target: 'your outer glutes',
    equip: 'Mini band', rest: 60,
    why: 'These are the same walks you used in the warm-up, now taken to a real working set with more steps and a tighter band.',
    setup: ['Same setup as the warm-up version: band just above the knees or at the ankles, quarter squat, toes forward.', 'Use a tighter band or move it to your ankles so the last steps are hard.'],
    steps: ['Take 12 steps in one direction, then 12 back. That is one set.', 'Keep constant tension on the band and stay low the whole time.'],
    feel: ['A burn in the outer glutes by the last steps.', 'The band should never go slack, and your knees should stay over your feet.'],
    avoid: ['Feet clacking together.', 'Standing up between steps.', 'Knees caving inward.'],
    easier: 'Use the lighter band or move it above your knees.',
    harder: 'Move the band to your ankles, or hold a kettlebell at the chest.'
  },

  /* ===================== DAY 2 ===================== */
  {
    id: 'med-ball-slam', anim: 'med-ball-slam', name: 'Med ball slam', tag: 'Full-body power',
    target: 'your lats, abs and hips',
    equip: 'Med ball (dead-bounce if you have one)', rest: 75,
    why: 'The slam trains extension from toes to fingertips and then a fast hinge. It is a good way to build hard, fast whole-body force.',
    setup: [
      'Stand tall with feet shoulder width apart.',
      'Hold the ball at your chest. A ball that bounces back hard can be thrown with less force, or just caught on the first bounce.'
    ],
    steps: [
      'Reach the ball overhead and rise up onto your toes, fully extended.',
      'Slam it into the floor just in front of your toes. Hips hinge back, chest over the ball.',
      'Pick it up with a flat back and bring it to your chest, then go again.',
      'Do 6 hard slams per set.'
    ],
    feel: ['A hard stretch and snap through the lats and abs.', 'Glutes and legs driving the movement. You should be warm and breathing fast after the set.'],
    avoid: ['Slamming too close to your feet.', 'Rounding your back as you pick the ball up.', 'Not reaching all the way up first.', 'Going half-speed. The speed is the point.'],
    easier: 'Lighter ball and a gentler slam.',
    harder: 'Heavier ball, or finish each slam into a quick squat.'
  },
  {
    id: 'sl-rdl', anim: 'sl-rdl', name: 'Single-leg Romanian deadlift', tag: 'Hamstrings, glutes and balance',
    target: 'the hamstring and glute you stand on',
    equip: 'Kettlebell or dumbbell', rest: 75,
    why: 'Skating is a single-leg movement. This builds the hinge strength and balance of one leg at a time and trains the hip to stay level.',
    setup: [
      'Hold a kettlebell or dumbbell in the hand opposite your standing leg.',
      'Stand on one leg with a soft knee, a tall chest and eyes on a spot on the floor a few feet ahead.'
    ],
    steps: [
      'Hinge at the hips. The free leg extends straight back behind you, in line with your torso, like a see-saw.',
      'Keep your back flat and your hips square to the floor. Do not let the hip on the free leg rotate upward.',
      'Go down until you feel a strong stretch in the hamstring, or until your torso is about parallel to the floor.',
      'Squeeze the glute of the standing leg to bring you back up.',
      'Do all reps on one leg, then switch.'
    ],
    feel: ['A deep stretch in the hamstring and glute of the standing leg.', 'The foot and ankle working to balance.', 'If you feel it in your lower back, your back is rounding or you are going too deep.'],
    avoid: ['Opening the hips so the free leg swings out to the side.', 'Rounding the back.', 'Locking the standing knee.', 'Reaching for the floor instead of hinging.'],
    easier: 'Kickstand version: keep the back toe lightly on the floor, or lightly touch a wall with the free hand.',
    harder: 'Heavier load, or take 3 seconds to lower.'
  },
  {
    id: 'cossack-squat', anim: 'cossack-squat', name: 'Cossack squat', tag: 'Inner thigh length and lateral strength',
    target: 'your inner thigh and glute',
    equip: 'Kettlebell (optional)', rest: 60,
    why: 'Lateral strength and adductor length matter for skating and cutting. This loads one leg deeply while the other straight leg stretches the inner thigh.',
    setup: [
      'Stand with feet about 1.5 to 2 times shoulder width, toes slightly pointed out.',
      'Hold a kettlebell at your chest as a counterweight. Or just clasp your hands at your chest.'
    ],
    steps: [
      'Shift your weight onto one leg, bend that knee and sit your hips back and down.',
      'The other leg stays straight with the toes pulled up and the heel on the floor.',
      'Keep your chest tall and the heel of the bent leg flat.',
      'Pause for a second at your deepest comfortable point, then push through that foot and return to center.',
      'Alternate sides. 6 reps per side.'
    ],
    feel: ['A stretch along the inner thigh of the straight leg.', 'Glute and quad of the bent leg working hard.', 'The knee should track in line with your toes.'],
    avoid: ['The heel of the bent leg lifting.', 'The knee caving inward.', 'Folding forward at the waist.', 'Going deeper than you can control.'],
    easier: 'Shallower range, and hold onto a rack or wall for balance.',
    harder: 'Heavier bell, or a 3-second lowering.'
  },
  {
    id: 'band-bridge-db', anim: 'band-bridge-db', name: 'Banded glute bridge with dumbbell', tag: 'Glute strength with outward tension',
    target: 'your glutes',
    equip: 'Mini band, dumbbell', rest: 60,
    why: 'Bridges load the glutes safely at the angle you use when you extend the hip. The band forces the outer glutes to work to keep your knees from caving.',
    setup: [
      'Put the mini band just above your knees.',
      'Lie on your back, shoulders on the floor, knees bent, feet hip width. Place a dumbbell across your hip crease. A folded towel under it makes it comfortable.',
      'Hold the dumbbell with both hands.'
    ],
    steps: [
      'Drive through your heels and lift your hips until your body makes a straight line from shoulders to knees.',
      'Push your knees outward against the band the entire time.',
      'Squeeze your glutes at the top for 2 seconds, ribs pulled down.',
      'Lower over 2 seconds, and touch down lightly before the next rep.'
    ],
    feel: ['Strong glute squeeze, including the sides of the hips.', 'Hamstrings assisting a little. No pain in the lower back.'],
    avoid: ['Arching the lower back at the top.', 'Pushing through your toes.', 'Letting the knees fall inward.', 'Going so heavy you cannot pause at the top.'],
    easier: 'No dumbbell.',
    harder: 'Single-leg bridge, or a longer pause at the top.'
  },
  {
    id: 'chest-press-machine', anim: 'chest-press-machine', name: 'Chest press machine', tag: 'Pressing strength, shoulder-friendly',
    target: 'your chest and triceps',
    equip: 'Chest press machine', rest: 75,
    why: 'Hockey players lose upper-body pressing strength quickly, and it helps in contact and puck battles. The machine lets you train hard with little setup.',
    setup: [
      'Adjust the seat so the handles line up with the middle of your chest.',
      'Sit with your back flat on the pad, shoulder blades pulled back and down, feet flat on the floor.',
      'Select a weight you can press 8 times with 2 left in reserve.'
    ],
    steps: [
      'Press the handles out until your arms are almost straight, without locking the elbows.',
      'Keep your shoulder blades pinned back against the pad.',
      'Lower slowly over 2 seconds until the handles are at chest level.',
      'Do 8 reps, then go straight to the dumbbell row.'
    ],
    feel: ['Chest, front of the shoulder and triceps working.', 'No pinching at the front of the shoulder. If it pinches, lower the seat or reduce the range.'],
    avoid: ['Shrugging your shoulders up toward your ears.', 'Flaring your elbows way out wide.', 'Slamming into lockout.', 'Using a weight that makes you arch your back off the pad.'],
    easier: 'Lighter weight and a slower tempo.',
    harder: 'Add a 1-second pause at the chest, or a 3-second lowering.'
  },
  {
    id: 'db-row', anim: 'db-row', name: 'Single-arm dumbbell row', tag: 'Back strength to balance the press',
    target: 'your lats and mid-back',
    equip: 'Dumbbell, bench or rack', rest: 60,
    why: 'Pulling work balances the press and keeps your shoulders healthy and your posture upright after a day of desk work.',
    setup: [
      'Stagger your stance, left foot forward. Hinge until your back is nearly parallel to the floor.',
      'Support your free hand on a sturdy bench or machine frame. If you have none, rest the hand on your front thigh.',
      'Hold a dumbbell in the other hand with the arm hanging straight down.'
    ],
    steps: [
      'Pull the dumbbell toward your hip, leading with your elbow. The elbow brushes your ribs.',
      'Squeeze the shoulder blade toward your spine at the top for a second.',
      'Lower slowly over 2 seconds to a full stretch.',
      'Do 8 reps per side.'
    ],
    feel: ['The big muscle under your shoulder blade (the lat) and the middle of your back.', 'You should not feel it mainly in your biceps. If so, you are curling it.'],
    avoid: ['Twisting your torso to heave the weight up.', 'Shrugging your shoulder.', 'Yanking the dumbbell.', 'Rounding your back.'],
    easier: 'Lighter dumbbell, and brace your hand firmly.',
    harder: 'Heavier dumbbell, or a 2-second pause at the top.'
  },
  {
    id: 'copenhagen', anim: 'copenhagen-plank', name: 'Copenhagen plank', tag: 'Adductor strength, groin protection',
    target: 'the inner thigh of your top leg',
    equip: 'Bench or sturdy platform', rest: 60,
    why: 'Groin strains are common in hockey. Research on ice hockey players links lower hip adductor strength with later strains, and the Copenhagen exercise is one of the best-supported ways to build that strength.',
    setup: [
      'Lie on your side beside a bench with your elbow under your shoulder.',
      'Put your top leg on the bench. Short lever (start here): the inside of the top knee rests on the bench. Long lever: the whole inner shin and foot rest on it.',
      'The bottom leg hangs underneath.',
      'No bench? Do standing band adduction instead: band around the ankle, anchored low, squeeze the leg inward across the other.'
    ],
    steps: [
      'Press your top leg into the bench and lift your hips until your body makes a straight line.',
      'Lift the bottom leg up to meet the top leg, or just hold with it hanging if that is all you can do.',
      'Hold 20 seconds with steady breathing. Hips stay up and your torso does not rotate.',
      'Switch sides. Build from 15 to 25 seconds across the weeks.'
    ],
    feel: ['A strong effort in the inner thigh of the top leg, plus your obliques.', 'Stop immediately if you feel a sharp pinch in the groin.'],
    avoid: ['Letting the hips sag.', 'Rotating the torso toward the floor or ceiling.', 'Jumping straight to the long lever.', 'Training through sharp groin pain.'],
    easier: 'Short lever, and keep the bottom leg down.',
    harder: 'Long lever with the bottom leg lifted, and hold for 25 to 30 seconds.'
  },
  {
    id: 'pallof-press', anim: 'pallof-press', name: 'Band Pallof press', tag: 'Anti-rotation core strength',
    target: 'your obliques',
    equip: 'Long band, post or rack', rest: 45,
    why: 'Your core mostly works to stop unwanted twisting, not to create it. The Pallof press trains exactly that, and it carries over to stable shooting and contact.',
    setup: [
      'Anchor a long band at chest height to a sturdy post or rack.',
      'Stand side-on to the anchor about 3 feet away. Hold the band at your chest with both hands and your elbows tucked.',
      'Feet shoulder width, knees soft, ribs stacked over hips.'
    ],
    steps: [
      'Press the band straight out from your sternum until your arms are fully extended.',
      'The band is trying to twist you toward the anchor. Do not let it.',
      'Hold for 2 seconds, then slowly bring it back to your chest.',
      'Do 10 reps per side, and then switch sides.'
    ],
    feel: ['Your obliques and abs on the side nearest the anchor, working to hold you still.', 'Shoulders should stay relaxed. If your shoulders burn first, step closer to the anchor.'],
    avoid: ['Torso rotating toward the anchor.', 'Leaning away to counter the band.', 'Shrugging your shoulders.', 'Pressing at an angle instead of straight out.'],
    easier: 'Stand closer to the anchor or use a lighter band.',
    harder: 'Step farther from the anchor, or hold the press for 5 seconds.'
  },
  {
    id: 'rower-intervals', anim: 'rower', name: 'Rower intervals', tag: 'Hard 20-second efforts',
    target: 'your legs, back and lungs',
    equip: 'Rowing machine', rest: 0, timer: { work: 20, rest: 40 },
    why: 'Rowing gives you high-power conditioning that loads legs, hips and back with no pounding on your joints.',
    setup: [
      'Strap your feet in with the strap across the middle of the foot. Set the damper at 5 to 7 (higher is not better).',
      'Sit tall with your chest up and a flat back.',
      'Warm up with 2 minutes of easy rowing and open the interval timer.'
    ],
    steps: [
      'Drive: legs push first, then lean back slightly, then arms pull the handle to your lower ribs.',
      'Recovery: arms go out first, then the body leans forward, then the knees bend and you slide forward.',
      'On the hard 20 seconds, row powerfully at around 28 to 32 strokes per minute. Row easy for the 40 seconds of rest.',
      'Finish with 3 minutes of easy rowing.'
    ],
    feel: ['Legs and glutes burning on the hard rounds, with fast breathing.', 'You should not feel it in your lower back. If you do, you are pulling with your back or hunching.'],
    avoid: ['Pulling with your arms before the legs have driven.', 'Hunching your back.', 'Shooting the hips up before the shoulders.', 'Damper set at 10.'],
    easier: 'Fewer rounds, or 15 seconds hard.',
    harder: 'More rounds, or 25 seconds hard.'
  },

  /* ===================== DAY 3 ===================== */
  {
    id: 'broad-jump', anim: 'broad-jump', name: 'Broad jump', tag: 'Horizontal power and landing',
    target: 'your hips and quads',
    equip: 'Clear floor, 12+ feet', rest: 75,
    why: 'Forward and lateral acceleration both start with powerful hip extension. The broad jump trains that in a simple movement you can measure.',
    setup: [
      'Make sure you have at least 12 feet of clear, non-slip floor ahead of you.',
      'Stand tall with feet hip width, toes behind a line you can see.',
      'Do not jump when you are tired. This is a power exercise, so quality beats quantity.'
    ],
    steps: [
      'Swing your arms back and sit your hips back, chest forward.',
      'Explode: swing your arms up and drive through your hips, knees and ankles to jump forward as far as you can.',
      'Land softly on both feet with the hips back and knees bent.',
      'Stand still for 2 seconds. Then walk back and reset for each rep. No chaining jumps.',
      'Mark or measure your best distance and try to beat it as weeks go by.'
    ],
    feel: ['Hips and glutes powering the jump, with a springy push from the ankles.', 'The landing should feel quiet and absorbed through your quads and glutes. Not jarring.'],
    avoid: ['Landing stiff-legged.', 'Knees caving inward on the landing.', 'Chaining jumps when fatigued.', 'Jumping on a slick floor.'],
    easier: 'Jump to a shorter target and stick the landing.',
    harder: 'Add a single-leg landing, or finish with a quick step into a sprint.'
  },
  {
    id: 'lateral-shuffle', anim: 'lateral-shuffle', name: 'Banded lateral shuffle', tag: 'Fast feet with outward tension',
    target: 'your outer glutes and quads',
    equip: 'Mini band', rest: 60,
    why: 'Fast sideways movement in a low stance is the core of defending and cutting. The band keeps the outer hips fired up the whole time.',
    setup: [
      'Mini band just above your knees.',
      'Drop into a low, athletic stance: hips back, chest up, knees over toes. Arms ready in front.'
    ],
    steps: [
      'Push off the trail leg and step out sideways in a fast, low shuffle.',
      'Do not cross your feet. Bring the trail foot in just short of hip width.',
      'Stay low and keep your head level the whole way.',
      'Go 6 quick steps in one direction, then 6 back. That is one set.'
    ],
    feel: ['Outer glutes and quads working, with your heart rate climbing.', 'A quick, light-footed feeling. If you are plodding, the band is too heavy.'],
    avoid: ['Standing up between steps.', 'Crossing your feet.', 'Letting the band go slack.', 'Knees collapsing inward.'],
    easier: 'Move at half speed and take shorter steps.',
    harder: 'Move the band to your ankles, or add a resisted pause every 3 steps.'
  },
  {
    id: 'goblet-squat', anim: 'goblet-squat', name: 'Goblet squat', tag: 'Leg strength with an upright torso',
    target: 'your quads and glutes',
    equip: 'Kettlebell', rest: 75,
    why: 'Holding the bell in front keeps your chest up and lets you sit deep. It builds leg and hip strength and also practices a good squat pattern.',
    setup: [
      'Hold a kettlebell at your chest, elbows pointing down and in.',
      'Feet slightly wider than shoulders, toes turned out 15 to 30 degrees.'
    ],
    steps: [
      'Sit down between your knees, keeping your chest tall.',
      'Go as deep as you can with heels flat. At the bottom, your elbows brush the inside of your knees.',
      'Pause for a second, then drive through your whole foot to stand.',
      'Do 8 reps with control.'
    ],
    feel: ['Quads and glutes working hard, with some stretch along the inner thighs.', 'Your torso should stay upright. If it folds forward, sit on a smaller range.'],
    avoid: ['Heels lifting off the floor.', 'Knees caving inward.', 'Leaning forward and letting the chest drop.', 'The lower back rounding at the bottom.'],
    easier: 'Squat to a box or bench, or use a lighter bell.',
    harder: 'Heavier bell, or a 3-second lowering with a pause at the bottom.'
  },
  {
    id: 'ball-ham-curl', anim: 'ball-ham-curl', name: 'Stability ball hamstring curl', tag: 'Hamstrings and glutes together',
    target: 'your hamstrings and glutes',
    equip: 'Full yoga ball', rest: 60,
    why: 'This strengthens the hamstrings while the glutes hold your hips up. That combination is what protects you when you sprint and decelerate.',
    setup: [
      'Lie on your back with your heels on top of the ball, legs straight, and arms at your sides.',
      'Lift your hips into a bridge before you start.'
    ],
    steps: [
      'Keep the hips high and pull your heels toward your glutes, rolling the ball in.',
      'Pause at the top for a second.',
      'Slowly extend your legs back out, keeping the hips up.',
      'Do 8 to 10 reps.'
    ],
    feel: ['A strong burn in the back of your thighs and glutes.', 'Not in your lower back. If you feel it there, your hips are sagging or arching.'],
    avoid: ['Letting the hips sag.', 'Rushing the movement.', 'Pushing the ball off to one side.', 'Cramping because you rolled the ball too far.'],
    easier: 'Curl only halfway, or put the ball nearer to your glutes.',
    harder: 'Single-leg curls, or a 4-second lowering.'
  },
  {
    id: 'half-ball-reach', anim: 'half-ball-reach', name: 'Half-ball single-leg reach', tag: 'Balance and ankle stability',
    target: 'your foot, ankle and standing hip',
    equip: 'Half yoga ball', rest: 45,
    why: 'The ankles and small hip muscles stabilize you on every stride. Training them on an unstable surface helps you stay balanced when you get bumped or turn quickly.',
    setup: [
      'Place the half ball dome-side up (flat side on the floor) on a non-slip surface. Dome up is the easier version.',
      'Stand on it on one foot, near a wall or rack in case you need support.'
    ],
    steps: [
      'Lift the other knee up in front of you and find your balance.',
      'Hinge forward at the hip and reach your opposite hand toward the floor in front of you. The free leg extends back like a see-saw.',
      'Keep your hips level and your standing knee soft.',
      'Return to standing without touching down. 8 reps per leg.'
    ],
    feel: ['Small muscles in the foot and ankle firing, and the side of the standing hip working.', 'A stretch in the hamstring of the standing leg.'],
    avoid: ['Grabbing the wall or touching the floor.', 'Knee of the standing leg caving in.', 'Letting the hips rotate open.', 'Rushing, which defeats the balance work.'],
    easier: 'Stand on the floor first, or keep fingertips on a rack.',
    harder: 'Hold a light dumbbell, or close your eyes for a few seconds.'
  },
  {
    id: 'bike-intervals', anim: 'bike', name: 'Bike intervals', tag: '30-second hard efforts',
    target: 'your legs and lungs',
    equip: 'Stationary bike', rest: 0, timer: { work: 30, rest: 60 },
    why: 'Thirty-second hard efforts with a minute of rest build your capacity to repeat hard shifts, which is what you notice when you feel gassed late in games.',
    setup: [
      'Set the seat so your knee has a small bend at the bottom of the stroke.',
      'Set the resistance moderately high so you cannot spin out.',
      'Warm up with 3 minutes of easy pedaling. Open the interval timer.'
    ],
    steps: [
      'Ride all out for 30 seconds. Aim to hold the same power each round.',
      'Spin easy for 60 seconds.',
      'Repeat for the rounds in your plan.',
      'Cool down with 3 to 5 minutes of easy spinning.'
    ],
    feel: ['Legs and lungs both working hard. The last 10 seconds of each round should be a grind.', 'You should recover enough in the rest to hit the same output next round.'],
    avoid: ['Starting too hard and fading badly.', 'Resistance so low you are just spinning.', 'Skipping the cool-down.', 'Cutting the rest short.'],
    easier: 'Fewer rounds, or 20 seconds hard.',
    harder: 'More rounds, or 40 seconds hard with the same rest.'
  },

  /* ===================== DAILY ===================== */
  {
    id: 'hip-90-90-liftoff', anim: 'hip-90-90-liftoff', name: '90/90 lift-offs', tag: 'Own the end of your hip rotation',
    target: 'the back of the hip you are lifting from',
    equip: 'Floor', rest: 0,
    why: 'The switches take your hip through its rotation. Lift-offs make you hold the end of that range with your own muscle, which is what carries over to cutting and stride recovery. Turning the thigh inward is usually the first direction to go when you sit a lot.',
    setup: [
      'Sit in the 90/90 position: front shin across in front of you, back knee out to the side with that shin pointing behind you.',
      'Sit tall. Rest your hands on the floor beside you, or on your front knee.',
      'Lean slightly toward the front leg so there is no weight on the back foot.'
    ],
    steps: [
      'Keep the back knee on the floor and lift the back foot a few centimetres by turning the hip.',
      'Hold for 2 seconds. Stay tall and keep breathing.',
      'Lower the foot slowly.',
      'Do 6 on one side, then switch your legs over and repeat.'
    ],
    feel: ['A strong, almost cramping effort deep in the side and back of that hip.', 'The lift is small. If the foot barely leaves the floor, trying hard for 2 seconds still counts.'],
    avoid: ['Leaning your body far away to fake a higher lift.', 'Lifting the knee instead of the foot.', 'Holding your breath.', 'Pushing through a pinch at the front of the hip. Ease off and sit on a cushion.'],
    easier: 'Lean back onto your hands and hold for 1 second.',
    harder: 'Take your hands off the floor and hold for 5 seconds.'
  },
  {
    id: 'worlds-greatest', anim: 'worlds-greatest', name: 'Lunge and reach', tag: 'Hip flexor, inner thigh and upper back in one',
    target: 'the front of your back hip and across your upper back',
    equip: 'Floor', rest: 0,
    why: 'Coaches often call this the world\'s greatest stretch. One move opens the front of the hip, the inner thigh and the upper back, and the rotation at the end is the part that shooting and passing draw on.',
    setup: [
      'Start in a push-up position, hands under your shoulders.',
      'Step your right foot up to the outside of your right hand, into a long lunge.',
      'Keep the back leg straight and the back knee off the floor.'
    ],
    steps: [
      'Sink your hips toward the floor. Both hands are on the floor inside the front foot.',
      'Drop your right elbow toward the floor beside your front foot. Pause for a second.',
      'Rotate your chest toward the front knee and reach the right arm to the ceiling. Let your eyes follow the hand. Pause for 2 seconds.',
      'Bring the hand back down. That is one rep.',
      'Do 5 on one side, then step back and switch legs.'
    ],
    feel: ['A stretch through the front of the back hip and the inner thigh of the front leg.', 'The turn coming from your upper and middle back, not from your lower back.'],
    avoid: ['Letting the hips lift as you rotate.', 'The front heel coming off the floor.', 'Twisting from the lower back.', 'Rushing between the positions.'],
    easier: 'Rest the back knee on the floor.',
    harder: 'Hold each position for 3 seconds.'
  },
  {
    id: 'adductor-rockback', anim: 'adductor-rockback', name: 'Adductor rock-backs', tag: 'Length for the inner thigh',
    target: 'the inner thigh of your straight leg',
    equip: 'Floor', rest: 0,
    why: 'Lateral pushes and wide stops load the inner thigh while it is long. Rocking back takes it through that length under your own control. It is the gentle daily partner to the Copenhagen plank on Day 2.',
    setup: [
      'Get on your hands and knees, hands under your shoulders.',
      'Straighten one leg directly out to the side. Foot flat, toes pointing forward.',
      'Flatten your back.'
    ],
    steps: [
      'Rock your hips back toward the heel of the kneeling leg.',
      'Stop when the inner thigh of the straight leg is stretched, or when your lower back starts to round.',
      'Pause for 1 to 2 seconds.',
      'Rock forward to the start. Do 8, then switch legs.'
    ],
    feel: ['A stretch along the inner thigh of the straight leg.', 'Nothing sharp in the groin. If there is, shorten the rock.'],
    avoid: ['Rounding your lower back to get further back.', 'Bending the knee of the straight leg.', 'Bouncing at the end.', 'Pushing into sharp groin pain.'],
    easier: 'Rock back only part of the way.',
    harder: 'Pause for 3 seconds at the back of each rep.'
  },
  {
    id: 'band-ham-raise', anim: 'band-ham-raise', name: 'Lying band hamstring raises', tag: 'Active length for the hamstrings',
    target: 'the back of your raised thigh',
    equip: 'Long band, or a belt or towel', rest: 0,
    why: 'Lifting the leg yourself and then letting the band add a little trains the hamstring to lengthen while the front of the hip does the work. That combination is what a long, quick stride uses.',
    setup: [
      'Lie on your back with both legs straight.',
      'Loop a long band around the arch of one foot and hold the ends in both hands.',
      'Keep the other leg flat on the floor.'
    ],
    steps: [
      'With the knee straight, raise the banded leg as high as you can using the leg itself.',
      'Use the band to draw it a little further. Hold for 2 seconds.',
      'Lower the leg slowly to the floor.',
      'Do 10, then switch legs.'
    ],
    feel: ['A stretch down the back of the raised thigh and behind the knee.', 'The front of that hip working to lift the leg.'],
    avoid: ['Bending the knee to get the leg higher.', 'The resting leg lifting or rolling outward.', 'Yanking on the band.', 'Your lower back peeling off the floor.'],
    easier: 'Bend the resting leg and put that foot flat on the floor.',
    harder: 'Take 3 seconds to lower, and use the band as little as you can.'
  },
  {
    id: 'band-march', anim: 'band-march', name: 'Banded march', tag: 'Strength for the hip flexors',
    target: 'the front of your lifted hip',
    equip: 'Mini band', rest: 0,
    why: 'Hip flexors that feel tight from sitting are often weak as well. Strengthening them in the lifted position helps your knee drive and how fast your leg recovers between strides.',
    setup: [
      'Loop a mini band around both feet, across the arches.',
      'Stand tall beside a wall in case you need it for balance.',
      'Pull your ribs down and squeeze the glute of the leg you will stand on.'
    ],
    steps: [
      'Drive one knee up to hip height against the band, toes pulled up.',
      'Hold for 2 seconds without leaning back.',
      'Lower with control and switch legs.',
      'Alternate until you have done 8 on each side.'
    ],
    feel: ['The crease at the front of the lifted hip working hard.', 'The glute of the standing leg keeping you tall.'],
    avoid: ['Leaning back to get the knee higher.', 'The standing hip sagging out to the side.', 'Rushing the reps.', 'Letting your toes drop so the band slips off.'],
    easier: 'Drop the band and keep a hand on the wall.',
    harder: 'Hold each lift for 5 seconds.'
  }
];

/* Weekly plan. Each item has three prescriptions: weeks 1-2, weeks 3-4, weeks 5-6.
   R = sets of reps, H = timed holds (seconds, per side or not), I = interval rounds. */
(function () {
  const R = (sets, reps) => ({ sets, reps });
  const H = (sets, hold, side) => ({ sets, hold, side: !!side });
  const I = rounds => ({ rounds });

  window.DAYS = [
    {
      id: 'd1', name: 'Day 1', title: 'Power and lateral', focus: 'Explosive rotation, single-leg strength, lateral hips', mins: 50,
      items: [
        { id: 'band-rotation', p: [R(3, '5 / side'), R(3, '6 / side'), R(4, '6 / side')] },
        { id: 'skater-hop', p: [R(3, '4 / side'), R(3, '6 / side'), R(3, '6 / side')] },
        { id: 'kb-swing', p: [R(4, '8'), R(4, '10'), R(5, '10')] },
        { id: 'db-reverse-lunge', p: [R(3, '6 / side'), R(3, '8 / side'), R(4, '8 / side')] },
        { id: 'lateral-walk-3', p: [R(3, '12 steps each way'), R(3, '12 steps each way'), R(3, '15 steps each way')] },
        { id: 'leg-curl-machine', p: [R(3, '8'), R(3, '8'), R(4, '8')] },
        { id: 'bike-sprints', p: [I(6), I(8), I(10)] }
      ],
      inSeason: ['band-rotation', 'skater-hop', 'kb-swing', 'db-reverse-lunge', 'lateral-walk-3', 'leg-curl-machine']
    },
    {
      id: 'd2', name: 'Day 2', title: 'Strength and hips', focus: 'Posterior chain, adductors, core, upper body', mins: 55,
      items: [
        { id: 'med-ball-slam', p: [R(3, '5'), R(3, '6'), R(4, '6')] },
        { id: 'sl-rdl', p: [R(3, '6 / side'), R(3, '8 / side'), R(4, '8 / side')] },
        { id: 'cossack-squat', p: [R(3, '5 / side'), R(3, '6 / side'), R(3, '8 / side')] },
        { id: 'band-bridge-db', p: [R(3, '10'), R(3, '10'), R(4, '10')] },
        { id: 'chest-press-machine', p: [R(3, '8'), R(3, '8'), R(4, '8')] },
        { id: 'db-row', p: [R(3, '8 / side'), R(3, '8 / side'), R(4, '8 / side')] },
        { id: 'copenhagen', p: [H(3, 15, true), H(3, 20, true), H(3, 25, true)] },
        { id: 'pallof-press', p: [R(3, '10 / side'), R(3, '10 / side'), R(3, '12 / side')] },
        { id: 'rower-intervals', p: [I(8), I(10), I(12)] }
      ],
      inSeason: []
    },
    {
      id: 'd3', name: 'Day 3', title: 'Speed and conditioning', focus: 'Jumping, fast feet, hamstrings, balance, repeat efforts', mins: 45,
      items: [
        { id: 'broad-jump', p: [R(3, '4'), R(3, '5'), R(4, '5')] },
        { id: 'lateral-shuffle', p: [R(4, '6 steps each way'), R(4, '6 steps each way'), R(5, '6 steps each way')] },
        { id: 'goblet-squat', p: [R(3, '8'), R(3, '8'), R(4, '8')] },
        { id: 'ball-ham-curl', p: [R(3, '8'), R(3, '10'), R(3, '10')] },
        { id: 'half-ball-reach', p: [R(2, '6 / side'), R(2, '8 / side'), R(3, '8 / side')] },
        { id: 'bike-intervals', p: [I(6), I(8), I(10)] }
      ],
      inSeason: ['broad-jump', 'lateral-shuffle', 'ball-ham-curl'],
      inSeasonExtra: [{ id: 'copenhagen', p: [H(3, 15, true), H(3, 20, true), H(3, 25, true)] }]
    }
  ];

  window.WARMUP = {
    id: 'wu', name: 'Warm-up', title: 'Warm-up', focus: 'Eight minutes to open the hips before anything heavy', mins: 8,
    items: [
      { id: 'foam-roll', p: [H(1, 60, true), H(1, 60, true), H(1, 60, true)] },
      { id: 'hip-flexor-stretch', p: [H(2, 30, true), H(2, 30, true), H(2, 30, true)] },
      { id: 'hip-90-90', p: [R(1, '8 / side'), R(1, '8 / side'), R(1, '8 / side')] },
      { id: 'lateral-walk', p: [R(2, '10 steps each way'), R(2, '10 steps each way'), R(2, '10 steps each way')] },
      { id: 'glute-bridge-march', p: [R(2, '10'), R(2, '10'), R(2, '10')] }
    ]
  };

  /* A short at-home session for the days you are not in the gym: active mobility first, then band activation. */
  const same = r => [r, r, r];
  window.DAILY = {
    id: 'daily', name: 'Daily', title: 'Daily hips', focus: 'Nine minutes at home with a band, for the days you are not in the gym', mins: 9,
    items: [
      { id: 'hip-90-90', p: same(R(1, '8 / side')) },
      { id: 'hip-90-90-liftoff', p: same(R(1, '6 / side')) },
      { id: 'worlds-greatest', p: same(R(1, '5 / side')) },
      { id: 'adductor-rockback', p: same(R(1, '8 / side')) },
      { id: 'band-ham-raise', p: same(R(1, '10 / side')) },
      { id: 'band-march', p: same(R(1, '8 / side')) },
      { id: 'glute-bridge-march', p: same(R(1, '10')) }
    ]
  };

  window.SOURCES = [
    ['Hip strength and flexibility vs. adductor strains in NHL players (Am J Sports Med, 2001)', 'https://pubmed.ncbi.nlm.nih.gov/11292035/'],
    ['Copenhagen adduction exercise and eccentric strength (BJSM editorial, 2021)', 'https://bjsm.bmj.com/content/early/2021/02/23/bjsports-2020-103564'],
    ['Large eccentric strength increase with the Copenhagen adduction exercise (RCT)', 'https://pubmed.ncbi.nlm.nih.gov/26589483/'],
    ['Adductor muscle strains in sport (Sports Med, 2002)', 'https://pubmed.ncbi.nlm.nih.gov/11929360/'],
    ['Hip and groin injury prevention for ice hockey players (study protocol)', 'https://zenodo.org/records/4326634'],
    ['University Hospitals: off-ice training for hockey speed and strength', 'https://www.uhhospitals.org/blog/articles/2025/12/want-to-boost-hockey-speed-strength-prioritize-off-ice-training'],
    ['STACK: resistance bands for rotational strength and speed', 'https://www.stack.com/?p=313752'],
    ['STACK: rotational power and choosing the resistance', 'https://www.stack.com/?p=165835'],
    ['STACK: medicine ball training for hockey players', 'https://www.stack.com/?p=191521'],
    ['StrongFirst: swings and get-ups for hockey training', 'https://www.strongfirst.com/the-power-of-swings-and-getups-in-professional-hockey/'],
    ['STACK: hockey conditioning with high-intensity bike intervals', 'https://www.stack.com/?p=121583'],
    ['Training & Conditioning: Michael Boyle on preseason hockey conditioning', 'https://training-conditioning.com/article/before-the-puck-drops'],
    ['Breaking Muscle: abductors and adductors for hockey, including in-season frequency', 'https://breakingmuscle.com/how-to-strengthen-the-abductors-and-adductors-for-hockey/'],
    ['StrengthLog: how often hockey players should lift in each part of the year', 'https://www.strengthlog.com/strength-training-for-hockey/'],
    ['Stretching type, duration and range of motion (Int J Sports Med, 2018)', 'https://pubmed.ncbi.nlm.nih.gov/29506306/'],
    ['Dr. Mat Frankel: mobility, activation, strength, in that order', 'https://drmatfrankel.mvt.so/'],
    ['Don Zerio (@plyogolfpt): mobility and rotational power', 'https://www.instagram.com/plyogolfpt/'],
    ['Kaylee Weaver (@kaylee_runlifts): strength and conditioning', 'https://www.chiseled-life.com/kaylee-weaver']
  ];
})();
