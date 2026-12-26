/* Slide lessons for the WDO stops. Same slide format as lessons-core.js (see the notes there).
   Facts match data/modules.js and research/wdo-content.md. Loads after lessons-core.js. */
window.NF = window.NF || {};
NF.lessons = Object.assign(NF.lessons || {}, {
  'termite-biology': [
    { h: 'One colony, three jobs', p: 'Every termite is born into a job.', tbl: [['Workers', 'Feed the colony and do the damage'], ['Soldiers', 'Defend it'], ['Reproductives', 'A king, a queen, and swarmers that start new colonies']] },
    { h: 'Who eats the house?', p: 'Workers do. Customers panic about the swarmers, but swarmers don\'t eat wood. They are the sign that a colony full of workers is close by.', ask: 'A customer says the flying ones are eating the walls. How do you explain it?' },
    { h: 'What termites need', p: 'Take one away and they struggle.', l: ['Cellulose: wood, cardboard, even the paper on drywall', 'Moisture: their soft bodies dry out fast', 'Shelter: soil, wood, or a mud tube'] },
    { h: 'Mud tubes', p: 'Tubes are covered roads from the soil to the wood. They hold in moisture and keep termites hidden. Break one open to check. If it is empty, that does not mean they are gone.' },
    { q: 'Which termites do most of the damage to a house?', a: 'Workers', no: [['Swarmers', 'Swarmers fly off to start new colonies. They don\'t eat wood.'], ['Soldiers', 'Soldiers defend the colony.']], why: 'Workers feed the whole colony, and wood is the food.' },
    { h: 'Mud where it doesn\'t belong', p: 'Soil packed around a kitchen outlet. Termites came up inside the wall and filled the gaps with mud. That is evidence, and the wall needs a closer look.', img: ['img/conditions/outlet-mud.jpg', 'Soil packed around an outlet'], ask: 'Where else in this kitchen would you check?' },
    { state: 'va', h: 'The one you will see most', p: 'The Eastern subterranean termite is the main termite pest in Virginia. It lives in the soil and comes up to reach wood.' },
    { state: '!va', h: 'Subterranean termites', p: 'Subterranean means under the ground. They live in the soil and come up to reach wood. Ask your manager which kinds are common in your area.' },
    { state: 'va', h: 'Watch for Formosan', p: 'A bigger, more aggressive subterranean termite. A trade report confirmed it in Norfolk in 2022. Check the soldier\'s head.', pic: 'heads', check: true },
    { state: '!va', h: 'Watch for Formosan', p: 'A bigger, more aggressive subterranean termite. Check the soldier\'s head.', pic: 'heads', check: true },
    { q: 'You find termite soldiers with teardrop-shaped heads near the coast. What do you do?', a: 'Save a sample and send it to Extension', no: [['Treat and throw them out', 'This could be Formosan. The sample matters.'], ['Tell the customer they are ants', 'Teardrop-headed soldiers are termites.']], why: 'Teardrop heads point to Formosan termites, and Extension can confirm it.' },
    { h: 'Termites with no soil', p: 'If wood stays wet above ground, like beside a roof or pipe leak, a colony can live up there. Treating the soil won\'t reach it. Fix the water and treat where they are.' }
  ],

  'swarmers-id': [
    { h: 'Termite or ant?', p: 'Both can fly. Both can show up on the same day. Three things tell them apart.', pic: 'swarm' },
    { h: 'Check the waist', p: 'This is the fastest one to see.', vs: [['Termite', 'Broad. Straight from front to back.'], ['Ant', 'Pinched. Looks like a tiny hourglass.']] },
    { h: 'Check the wings', p: 'Termites and ants both have two pairs.', vs: [['Termite', 'All four are the same length.'], ['Ant', 'The front pair is larger than the back pair.']] },
    { h: 'Check the antennae', p: 'You may need a magnifier.', vs: [['Termite', 'Straight, like a string of beads.'], ['Ant', 'Bent, like an elbow.']] },
    { q: 'Pinched waist, front wings longer than the back ones. What is it?', a: 'An ant', no: [['A termite', 'Termites have a broad waist and equal wings.'], ['A Formosan termite', 'It is still a termite: broad waist, equal wings.']], why: 'Both signs point to an ant.' },
    { h: 'Remember B-E-S', p: 'If you can say yes to all three, it is a termite.', steps: ['Broad waist', 'Equal wings', 'Straight antennae'] },
    { h: 'No bugs, just wings', p: 'Termites drop their wings after they fly. A pile of matching wings on a windowsill is evidence, even with no insects in sight.', ask: 'Why do you find them at windows?' },
    { h: 'Inside or outside?', p: 'Where they came out matters more than how many.', vs: [['Swarming inside', 'There is usually a colony in or under the house.'], ['Swarming in the yard', 'Termites live nearby. It does not prove they are in the house.']] },
    { h: 'When they fly', p: 'Spring brings the most calls, often on a warm day after rain. But other months happen too, so never rule it out by the calendar.', check: true },
    { q: 'A customer calls: "I have flying ants in the bathroom." What do you say?', a: 'Please save a few so I can look at them', no: [['Those are ants, don\'t worry', 'People call termites "flying ants" all the time.'], ['Those are termites, sign up today', 'You haven\'t seen one yet.']], why: 'Save the sample. Never identify from a phone call.' }
  ],

  conducive: [
    { h: 'What invites them in?', p: 'A conducive condition is anything that makes a house easier to attack. Look for three things.', steps: ['Water: wet soil, wet wood, damp air', 'Wood: food touching or near the soil', 'Way in: cracks, gaps and hidden spots'] },
    { h: 'Water at the wall', p: 'This downspout empties right at the foundation. Look how far the water has climbed up the block.', img: ['img/conditions/downspout.jpg', 'Downspout emptying at the foundation'], ask: 'What do you tell this customer to fix first?' },
    { h: 'More places water hides', p: 'Look low, look high, and look underneath.', l: ['Leaking gutters and pipes', 'Ground that slopes toward the house', 'Damp crawl spaces', 'Sprinklers that hit the siding'] },
    { h: 'Wood that feeds them', p: 'If it is wood and it touches soil, it is termite food.', l: ['Siding or trim that runs into the ground', 'Firewood stacked on the house', 'Form boards left from pouring concrete', 'Stumps, and scrap wood in the crawl space'] },
    { q: 'Where should firewood go?', a: 'Away from the house and off the ground', no: [['Against the house, under a tarp', 'It still touches the house, and the tarp keeps it damp.'], ['In the crawl space, where it stays dry', 'That puts termite food under the house.']], why: 'Firewood is termite food. Don\'t give it a bridge to the house.' },
    { h: 'Mulch against the wall', p: 'Mulch holds water, and it hides mud tubes from you. It does not cause termites, but it helps them.', img: ['img/conditions/mulch-bed.jpg', 'Mulch piled against the brick'], ask: 'There are two more problems in this photo. Can you find them?' },
    { h: 'Hidden ways in', p: 'These let termites in where you can\'t see them.', l: ['Earth-filled porches', 'Hollow concrete block', 'Cracks and joints in a slab', 'Foam board or siding that runs below the soil'] },
    { h: 'Treating is not fixing', p: 'Termiticide does not repair a gutter. If the water stays, the risk stays. Fix moisture first, especially with rot or termites living above ground.' },
    { h: 'Your part of the job', p: 'The customer usually fixes it. You make sure they know.', steps: ['Find it', 'Take a photo', 'Write it down', 'Tell the customer how to fix it'] },
    { q: 'You treat for termites, but a gutter still leaks on the foundation. What is true?', a: 'The condition is still there', no: [['The treatment takes care of it', 'Treatment does not stop water.'], ['It will dry up on its own', 'It stays wet until someone fixes the gutter.']], why: 'A treatment does not remove a conducive condition.' }
  ],

  'other-wdi': [
    { h: 'Not just termites', p: 'Four kinds of insects can end up on a wood-destroying insect report.', l: ['Termites', 'Carpenter ants', 'Carpenter bees', 'Wood-boring beetles that reinfest'] },
    { h: 'Carpenter ants', p: 'They don\'t eat wood. They dig it out to make a nest, and push out what they dig.', vs: [['Their tunnels', 'Clean and smooth, with no mud. They cut across the grain.'], ['Their frass', 'Wood shavings mixed with bits of insects.']] },
    { h: 'Two kinds of nest', p: 'The main nest, with the queen, is often outdoors in damp wood. Smaller satellite nests can be in the house. Killing the ants you see is not enough. Find the nests and fix the moisture.' },
    { h: 'Carpenter bees', p: 'They look like bumble bees. Check the rear end.', vs: [['Carpenter bee', 'Shiny black abdomen. Drills a round hole about 1/2 inch wide.'], ['Bumble bee', 'Hairy all over. Does not drill wood.']] },
    { q: 'You find a pile of wood shavings with insect parts in it. Who left it?', a: 'Carpenter ants', no: [['Termites', 'Termites use mud and eat the wood. They don\'t push out shavings.'], ['Powderpost beetles', 'They leave powder, not shavings with insect parts.']], why: 'Carpenter ants dig out wood and dump it, along with dead insects.' },
    { h: 'What the hole tells you', p: 'Size and shape narrow it down fast.', pic: 'holes' },
    { h: 'Powderpost beetle damage', p: 'Small round holes with powder below. Adults made these holes on the way out. Fresh, light powder suggests they are still active.', img: ['img/conditions/powderpost.jpg', 'Exit holes and fresh powder'], ask: 'What would you look for to tell if this is old or active?' },
    { h: 'Which beetle?', p: 'Check the wood, then feel the powder.', tbl: [['Lyctid', 'Hardwood only, like floors and trim. Powder like talc'], ['Anobiid', 'Any wood, often crawl space joists. Gritty powder'], ['Bostrichid', 'Mostly fresh, damp hardwood. Tightly packed sawdust'], ['Old house borer', 'Softwood only. Large oval holes']] },
    { h: 'A misleading name', p: 'The old house borer prefers newer houses. It goes after fresh softwood, and most finds are in newer structures.' },
    { q: 'Gritty powder and small round holes in pine crawl space joists. What is most likely?', a: 'Anobiid beetle', no: [['Lyctid beetle', 'Lyctids attack hardwood only. Pine is a softwood.'], ['Carpenter bee', 'Its holes are much bigger, about 1/2 inch.']], why: 'Anobiids attack softwood and like damp crawl spaces. Drying the space out is the first step.' }
  ],

  'decay-moisture': [
    { h: 'Moisture is the real problem', p: 'Rot, termites, carpenter ants and many beetles all follow water. Your moisture meter tells you where to look.' },
    { h: 'Reading the meter', p: 'Decay fungi need wood around 25 to 30 percent or wetter. 20 percent is the safety margin.', pic: 'moist' },
    { h: '20 percent is not where rot starts', p: 'It is a line that keeps you well away from trouble. Between 20 and 30 is a gray area: find out why it is damp and keep checking.', ask: 'A joist reads 22 percent. What do you tell the customer?' },
    { q: 'A joist reads 28 percent. What does that tell you?', a: 'It is wet enough for rot to be a concern', no: [['It is normal', 'Dry framing is well under 20 percent.'], ['It has termites', 'A meter reads water, not insects.']], why: 'Decay fungi need about 25 to 30 percent or more.' },
    { h: 'What wet looks like', p: 'White, crusty deposits mean water is coming through the block. Dark patches mean it stays damp. The plastic has pulled away from the wall.', img: ['img/conditions/crawl-wall.jpg', 'Moisture coming through a crawl space wall'], ask: 'What would you fix first here, and why?' },
    { h: 'Growth on the joists', p: 'White fuzz on the framing means the air down here is too damp. Report the growth and the moisture reading. Don\'t try to name the mold.', img: ['img/conditions/joists-marked.jpg', 'Growth on crawl space framing'] },
    { h: 'Mold or rot?', p: 'Not the same thing.', vs: [['Mold', 'Grows mostly on the surface. Can stain wood without weakening it.'], ['Decay fungi', 'Break down the wood itself. Brown rot, white rot and soft rot.']] },
    { h: 'Drying out a crawl space', p: 'Go in this order. A plastic barrier can\'t keep up with a leak.', steps: ['Stop the water: leaks, gutters, grading', 'Cover the soil with a vapor barrier', 'Move or dry the air', 'Aim for humidity under 60 percent'] },
    { q: 'Wet joists beside a leaking tub drain. What comes first?', a: 'Fix the leak', no: [['Lay down plastic', 'The leak keeps wetting the wood from above.'], ['Spray for beetles', 'You haven\'t found beetles. You found water.']], why: 'Stop the water first. Nothing else lasts until you do.' },
    { h: 'What goes on the report', p: 'Mold and fungus are not on the NPMA-33 form. It covers insects. Tell the customer about moisture separately.' }
  ],

  construction: [
    { h: 'Know the parts', p: 'You can\'t treat or report on something you can\'t name. Learn it from the bottom up.', pic: 'stack' },
    { h: 'The sill plate', p: 'It is the first wood on top of the foundation, so it is often the first wood termites reach. Check it on every crawl space inspection.' },
    { h: 'Three kinds of slab', p: 'The difference is where the slab meets the wall.', pic: 'slabs', check: true },
    { h: 'Why the slab type matters', p: 'A floating slab leaves a joint all the way around, right where termites come up. A monolithic slab has no joint there, but every slab has pipe openings and can crack.' },
    { q: 'Which wood sits directly on top of the foundation wall?', a: 'Sill plate', no: [['Floor joist', 'Joists rest on the sill.'], ['Subfloor', 'The subfloor is on top of the joists.']], why: 'Foundation, then sill, then joists, then subfloor.' },
    { h: 'How termites get in', p: 'They need only a tiny gap.', l: ['Expansion joints and cracks', 'Openings around pipes', 'Bath traps under tubs', 'Up through hollow block', 'Any wood touching soil'], ask: 'Which of these could you check from inside the house?' },
    { h: 'Hollow block', p: 'The cells inside line up from bottom to top like an elevator shaft. Termites can climb it with nothing showing on either side of the wall. The label tells you when to treat those voids.' },
    { h: 'Earth-filled porches', p: 'A porch filled with dirt puts soil right against the framing, up high, where nobody can see it. It is a classic weak spot.' },
    { h: 'Can you get in there?', p: 'Termidor HE has different directions for each, so know which one you have.', vs: [['Accessible crawl space', 'You can get in and work.'], ['Inaccessible crawl space', 'There isn\'t enough room to work in it.']] },
    { q: 'Why does hollow block matter on a termite job?', a: 'Termites can climb up inside it unseen', no: [['Termites eat the block', 'They can\'t eat concrete. They use the empty space.'], ['It is too weak to drill', 'It can be drilled. The label covers how to treat the voids.']], why: 'The empty cells are a hidden path from the soil to the sill.' }
  ],

  treatment: [
    { h: 'What you are building', p: 'A liquid job makes a continuous treated zone in the soil around the house. No gaps. Say "treated zone," not "barrier."', pic: 'trench' },
    { h: 'Two kinds of termiticide', p: 'They work in opposite ways.', vs: [['Non-repellent', 'Termites can\'t tell it is there. They go through it and pass it to each other. Fipronil works this way.'], ['Repellent', 'Termites avoid it. Any gap you leave becomes their door.']] },
    { h: 'Before you drill', p: 'A mistake here floods a house or hits a wire.', steps: ['Find ducts, pipes, wires and any room below', 'Drill', 'Plug the holes, but not with wood or paper', 'Check for leaks'], ask: 'How do you find a duct in a slab before you drill?' },
    { h: 'Never below the footing', p: 'Going deeper is not better. The bottom of the footing is the limit.' },
    { q: 'What is the weak point of a repellent termiticide?', a: 'Gaps in the treated soil', no: [['It is too slow', 'Speed isn\'t the problem. Termites go around it.'], ['It dissolves concrete', 'It doesn\'t.']], why: 'Termites avoid treated soil and look for an untreated way in.' },
    { h: 'Water limits on Termidor HE', p: 'These come straight from the label.', tbl: [['Wells and cisterns', 'None within 10 feet. From 10 to 15 feet, backfill method only'], ['French drains', 'Don\'t rod through a slab within 48 inches'], ['Weather', 'Not in rain, or on soaked or frozen soil']] },
    { h: 'How Ninefold does it', p: 'A liquid job, start to finish.', steps: ['Drill 1/2 inch holes, 12 to 18 inches apart', 'Dig a trench 6 inches deep and 6 inches wide', 'Treat each hole for 10 seconds', 'Rod the trench every 1 to 2 feet', 'Plug, patch and clean up'] },
    { h: 'How bait works', p: 'It takes time. That is normal.', steps: ['Workers find the station and feed', 'They share it with the colony', 'Termites can\'t molt', 'The colony shrinks'], ask: 'The customer wants them gone by Friday. What do you say about bait?' },
    { state: 'va', h: 'Borates and fumigation', p: 'Two other tools, and one of them isn\'t yours.', vs: [['Borates', 'Go on bare wood and soak in. Paint or sealer blocks them.'], ['Fumigation', 'Needs Category 7C in Virginia. 7B does not cover it.']] },
    { state: '!va', h: 'Borates and fumigation', p: 'Two other tools, and one of them needs its own license.', vs: [['Borates', 'Go on bare wood and soak in. Paint or sealer blocks them.'], ['Fumigation', 'A separate, restricted type of work. Check what your state requires before anyone does it.']] },
    { q: 'A customer has a well 8 feet from the foundation. Can you apply Termidor HE there?', a: 'No, not within 10 feet of a well', no: [['Yes, at half rate', 'The distance limit applies at any rate.'], ['Yes, with the backfill method', 'Backfill is for 10 to 15 feet. 8 is too close.']], why: 'The label allows none within 10 feet of a well or cistern.' },
    { h: 'Set the expectation', big: ['3 months', 'to take full effect'], p: 'Tell the customer up front. If they see new activity after that, they should call us.' }
  ],

  'termite-math': [
    { h: 'One formula does most of it', p: 'Three numbers: how far, how much, how deep.', steps: ['Linear feet, divided by 10', 'Times the label\'s gallons per 10 feet', 'Times the depth in feet'] },
    { h: 'Textbook or truck?', p: 'If a question names a product, use that product\'s label.', vs: [['Classic textbook rate', '4 gallons per 10 linear feet, per foot of depth.'], ['Termidor HE', '2 gallons per 10 linear feet, per foot of depth.']] },
    { h: 'Work one: Termidor HE', p: 'A house has 200 linear feet to treat, 2 feet deep.', steps: ['200 / 10 = 20', '20 x 2 gallons = 40', '40 x 2 feet deep = 80 gallons'], ask: 'What would it be with a 4-gallon product?' },
    { q: 'Termidor HE, 100 linear feet, 1 foot deep. How many gallons?', a: '20 gallons', no: [['40 gallons', 'That uses the 4-gallon textbook rate.'], ['200 gallons', 'Divide the feet by 10 first.']], why: '100 / 10 = 10. Then 10 x 2 x 1 = 20.' },
    { h: 'The 2-foot rule', p: 'With Termidor HE, if the footing is more than 2 feet deep, treat to at least 2 feet. So a 3-foot footing uses 2 in the formula for the minimum.' },
    { h: 'Feet or square feet?', p: 'They are two different jobs.', vs: [['Linear feet', 'Distance along a wall. Used for trenching and rodding.'], ['Square feet', 'Area of a slab. Used for treating flat surfaces: 1 to 1.5 gallons per 10 square feet.']] },
    { h: 'Work one: a slab', p: 'Treat 1,000 square feet at 1 gallon per 10 square feet.', steps: ['1,000 / 10 = 100', '100 x 1 = 100 gallons'] },
    { h: 'How many holes?', p: 'A 30-foot wall, with holes 18 inches apart.', steps: ['30 feet x 12 = 360 inches', '360 / 18 = 20 holes'], ask: 'How many if you drill every 12 inches?' },
    { h: 'How much product?', p: 'Ninefold mixes Termidor HE at 79 oz per 50 gallons. You need 80 gallons.', steps: ['79 / 50 = 1.58 oz per gallon', '80 x 1.58 = 126.4 oz'] },
    { q: 'Termidor HE, 150 linear feet, 2 feet deep. How many gallons?', a: '60 gallons', no: [['30 gallons', 'That is only 1 foot deep.'], ['120 gallons', 'That uses the 4-gallon textbook rate.']], why: '150 / 10 = 15. Then 15 x 2 x 2 = 60.' }
  ],

  inspection: [
    { h: 'You report what you can see', p: 'Not what you think, and not what might happen next year. What is visible, on the day you are there.' },
    { h: 'What to bring', p: 'You will use every one of these.', l: ['Flashlight and a probe', 'Moisture meter', 'Ladder and measuring wheel', 'Vials for samples', 'Protective gear for the crawl space'], check: true },
    { h: 'Work the whole house', p: 'Same route every time, so you never skip a spot.', steps: ['Outside, all the way around', 'Inside, along walls, sinks and tubs', 'Crawl space or basement', 'Attic, then write it all up'], ask: 'Which part do people skip, and what gets missed there?' },
    { h: 'Tap it, then probe it', p: 'A hollow sound can mean damage inside. Probe the spot. Break open any mud tube you find. Empty does not mean gone.' },
    { q: 'You find an old, dry mud tube and no live termites. What do you report?', a: 'Visible evidence', no: [['No visible evidence', 'A tube is evidence, no matter how old.'], ['Nothing, it isn\'t active', 'You still report what you see.']], why: '"No visible evidence" is only for no signs at all, old or new.' },
    { h: 'What the NPMA-33 covers', p: 'Four insects, and nothing else.', vs: [['On the form', 'Termites, carpenter ants, carpenter bees, and beetles that reinfest wood.'], ['Not on the form', 'Mold, fungus, rodents, and whether the house is structurally sound.']] },
    { h: 'If you can\'t see it, say so', p: 'Insulation hides much of this framing. You can\'t call that part clean. List the area as blocked and say why.', img: ['img/conditions/crawl-insulation.jpg', 'Insulation covering the framing'], ask: 'What exactly would you write down for this photo?' },
    { h: 'You are not a structural expert', p: 'Report the damage you see. If someone asks whether it is safe, tell them to have a qualified building expert look at it.' },
    { h: 'Four things people get wrong', p: 'They come up on the test and on the job.', l: ['An attached deck is part of the structure', 'You don\'t need live insects to recommend treatment', 'The form is not a warranty unless one is attached', 'If paperwork shows up later, don\'t change the report'] },
    { q: 'There is a mud tube on a deck attached to the house. Does it count?', a: 'Yes, the deck is part of the structure', no: [['No, it isn\'t the house', 'An attached deck counts as part of the structure.'], ['Only if termites are in the kitchen too', 'Evidence on the deck is enough.']], why: 'Attached decks are part of the structure on the NPMA-33.' },
    { h: 'On your truck', p: 'Read the termite graph and the appointment card before you start. They show where activity was found. Record the tubes, then knock them down, so new ones stand out next time.' }
  ]
});
