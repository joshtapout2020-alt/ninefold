/* Slide lessons for the Lawn & Ornamental stops. Same slide format as lessons-core.js.
   Facts match data/lawn.js, written for cool-season lawns such as tall fescue. Loads after lessons-core.js. */
window.NF = window.NF || {};
NF.lessons = Object.assign(NF.lessons || {}, {
  'pre-em': [
    { h: 'Stop weeds before you see them', p: 'A pre-emergent sits in the top layer of soil and kills weeds as the seeds sprout.', pic: 'barrier' },
    { h: 'What it can\'t do', p: 'If you can already see the weed, a pre-emergent won\'t kill it. That job needs a post-emergent.' },
    { h: 'Timing is everything', big: ['55 degrees', 'soil temperature, several days in a row'], p: 'That is when crabgrass starts to sprout. The product has to be down before then. Forsythia in bloom is the old field cue.', ask: 'What is the soil temperature likely to be right now?' },
    { h: 'It has to be watered in', p: 'Most need about half an inch of rain or irrigation soon after you apply. The label says how soon. Without water, there is no barrier.' },
    { q: 'It is July and crabgrass is everywhere. Will a pre-emergent fix it?', a: 'No, the crabgrass is already up', no: [['Yes, if you water it in', 'Watering makes the barrier. It doesn\'t kill grown weeds.'], ['Yes, at a higher rate', 'Never go over the label, and it still won\'t work.']], why: 'Pre-emergents only stop seeds as they sprout.' },
    { h: 'Two rounds a year', p: 'Different weeds wake up at different times.', vs: [['Round 1, early March', 'Stops crabgrass before it sprouts in spring.'], ['Round 5, mid-September to October', 'Stops winter weeds like annual bluegrass and henbit.']] },
    { h: 'Dimension does a little more', p: 'It is the pre-emergent in Ninefold\'s 18-3-7. It can also kill very young crabgrass that just sprouted, before it sends out side shoots.', check: true },
    { h: 'It stops grass seed too', p: 'The barrier can\'t tell crabgrass from fescue. If the customer is seeding, stop and call your manager before you apply.', ask: 'What would you ask every customer before this round?' },
    { q: 'The customer seeded last week. Your sheet says pre-emergent. What do you do?', a: 'Hold it and call the office', no: [['Apply it as planned', 'It could kill the new grass as it sprouts.'], ['Apply half', 'Half can still stop the seed.']], why: 'Most pre-emergents stop grass seed as well as weed seed.' }
  ],

  'post-em': [
    { h: 'Weeds that are already up', p: 'A post-emergent goes on the leaves of a growing weed.', vs: [['Selective', 'Kills some plants and spares others. Trimec kills clover and leaves the grass.'], ['Non-selective', 'Kills any plant it touches, including the lawn. Glyphosate is one.']] },
    { h: 'Broadleaf or grassy?', p: 'You have to know this before you pick a product.', vs: [['Broadleaf', 'Dandelion, clover, plantain. Trimec 992 works on these.'], ['Grassy', 'Crabgrass. Trimec does not control it.']] },
    { h: 'What is in Trimec 992', p: 'Three herbicides, all for broadleaf weeds.', l: ['2,4-D', 'Mecoprop', 'Dicamba'] },
    { q: 'The lawn is full of crabgrass, and all you have is Trimec. Will it work?', a: 'No, crabgrass is a grassy weed', no: [['Yes, it kills all weeds', 'It only controls broadleaf weeds.'], ['Yes, in the fall', 'Timing doesn\'t change what it controls.']], why: 'Crabgrass needs a product labeled for it.' },
    { h: 'When it works best', p: 'Hit weeds while they are young and growing. Fall is best for dandelion and clover, because they pull the product down to their roots.' },
    { h: 'When to wait', p: 'Any one of these is a reason to stop.', l: ['Hotter than about 85 to 90 degrees', 'Wind blowing toward beds or a garden', 'Rain coming before it dries', 'New grass that hasn\'t been mowed 2 or 3 times'], check: true },
    { h: 'Drift hurts more than weeds', p: 'Tomatoes, roses and many shrubs curl and twist from just a little 2,4-D or dicamba. If a garden is downwind, skip that spot and note it.', ask: 'Has anyone seen drift damage on a customer\'s plants? What did it look like?' },
    { h: 'Spot treat', p: 'Ninefold\'s SOP is to spot spray labeled weeds with a low-drift nozzle. Don\'t blanket the lawn, and don\'t spray until it runs off.' },
    { h: 'Leave the leaves alone', p: 'The weed takes the product in through its leaves. Don\'t mow right before or right after. The label says how long to wait.' },
    { q: 'There is clover next to a tomato garden, and the wind is blowing that way. What do you do?', a: 'Skip it and note it', no: [['Spray low and fast', 'Drift can still reach the tomatoes.'], ['Raise the pressure', 'That makes finer drops that drift more.']], why: 'Garden plants are easily hurt by broadleaf herbicides.' }
  ],

  lime: [
    { h: 'What pH means for a lawn', p: 'Most lawn grasses do best between 6 and 7.', pic: 'ph' },
    { h: 'Why low pH matters', p: 'In acidic soil, nutrients get locked up. You can fertilize all year and the grass still can\'t use much of it.' },
    { h: 'Lime is not fertilizer', p: 'It doesn\'t feed the grass. It fixes the soil so the grass can feed.', vs: [['Lime', 'Raises pH. Makes soil less acidic.'], ['Sulfur', 'Lowers pH. Makes soil more acidic.']] },
    { h: 'Test first', p: 'A soil test tells you if the lawn needs lime, and how much. Too much lime causes its own problems.', ask: 'A customer says "my dad limed every year." What do you tell them?' },
    { q: 'What should happen before anyone limes a lawn?', a: 'A soil test', no: [['A heavy fertilizer round', 'That doesn\'t tell you the pH.'], ['A pre-emergent', 'It has nothing to do with pH.']], why: 'Only a soil test shows whether it needs lime, and how much.' },
    { h: 'Which lime?', p: 'All of them raise pH.', tbl: [['Calcitic', 'Regular lime'], ['Dolomitic', 'Also adds magnesium'], ['Pelletized', 'Same material, easier to spread']] },
    { h: 'It is slow', p: 'Lime takes months to work. Fall and winter are good times, as long as the ground isn\'t frozen.' },
    { h: 'Don\'t dump it all at once', big: ['50 pounds', 'per 1,000 square feet is a common limit at one time'], p: 'If the test calls for more, split it into two applications, months apart.', check: true },
    { h: 'What about moss?', p: 'Moss can mean acidic soil. It also means shade, wet ground or packed soil. Lime alone won\'t fix a dark, soggy corner.' },
    { q: 'A soil test calls for lime, and it is November. When will you see the full effect?', a: 'Over the next several months', no: [['By next week', 'Lime works slowly.'], ['Never in winter', 'Fall and winter are good times to put it down.']], why: 'It gives the lime time to work before spring.' },
    { h: 'On your truck', p: 'Lime isn\'t in Ninefold\'s lawn rounds right now. If a customer asks, suggest a soil test and tell your manager.' }
  ],

  fert: [
    { h: 'Three numbers on the bag', p: 'Always in the same order: nitrogen, phosphate, potash. Each one is a percent of the bag\'s weight.', pic: 'bag' },
    { h: 'What is in the bag?', p: 'A 50-pound bag of 18-3-7.', steps: ['18 percent is 0.18', '50 x 0.18 = 9 pounds of nitrogen'], ask: 'How much nitrogen is in a 50-pound bag of 32-5-7?' },
    { h: 'How much do I put down?', p: 'You want 1 pound of nitrogen per 1,000 square feet, and you have 25-0-5.', steps: ['25 percent is 0.25', '1 / 0.25 = 4 pounds of product per 1,000 square feet'] },
    { q: 'You need 1 pound of nitrogen per 1,000 sq ft from a 20-0-0. How much product?', a: '5 pounds', no: [['20 pounds', '20 is the percent, not the pounds.'], ['1 pound', 'Only 20 percent of that is nitrogen.']], why: '1 / 0.20 = 5.' },
    { h: 'When to feed', p: 'It depends on the grass.', vs: [['Tall fescue', 'Mostly fall. A little in spring. Go easy in summer heat.'], ['Bermuda and zoysia', 'Late spring through summer, while they are growing.']] },
    { h: 'Fast or slow?', p: 'Read the bag. It tells you how much is slow release.', vs: [['Quick release', 'Greens up fast. Can burn, and washes away more easily.'], ['Slow release', 'Feeds over weeks with less burn.']] },
    { h: 'Ninefold\'s five rounds', p: 'Each round has its own product. Don\'t swap them, and don\'t raise the rate.', tbl: [['Early March', '18-3-7 with Dimension'], ['Late April to May', '25-0-5'], ['June to July', '22-0-5'], ['August to early September', '32-5-7, half slow release'], ['Mid-September to October', '18-3-7 with Dimension']] },
    { h: 'Keep it on the grass', p: 'Sweep granules off the driveway and sidewalk, back onto the lawn. Never into a storm drain, and never on frozen ground.', ask: 'What do you carry on the truck to clean up granules?' },
    { h: 'Measure the turf', p: 'Not the whole lot. Leave out the house, the driveway and the beds.' },
    { q: 'Granules landed on the driveway. What now?', a: 'Sweep them back onto the lawn', no: [['Hose them off', 'That washes them into the storm drain.'], ['Leave them', 'The next rain carries them away.']], why: 'Fertilizer in storm drains feeds algae in lakes and streams.' }
  ],

  aeration: [
    { h: 'What aeration does', p: 'It pulls out plugs of soil, about 2 to 3 inches deep. That lets water, air and nutrients down to the roots.', pic: 'cores' },
    { h: 'Does this lawn need it?', p: 'Packed soil is the reason to aerate.', l: ['Water runs off or puddles', 'The ground feels hard', 'Kids, dogs or vehicles use it a lot', 'There is a thick layer of dead stems, called thatch'] },
    { h: 'Core, not spike', p: 'They look alike. They do opposite things.', vs: [['Core aerator', 'Pulls soil out. Loosens the ground.'], ['Spike aerator', 'Pushes soil aside. Can pack it tighter.']] },
    { h: 'Best time', p: 'Aerate when the grass can heal fast.', vs: [['Tall fescue', 'Early fall. Spring is second best.'], ['Bermuda and zoysia', 'Late spring to early summer.']] },
    { q: 'When is the best time to aerate a tall fescue lawn?', a: 'Early fall', no: [['July', 'Summer heat is already stressing it.'], ['January', 'The ground may be frozen, and it isn\'t growing.']], why: 'It heals quickly in fall, and you can overseed right after.' },
    { h: 'Moist, not soggy', p: 'The tines won\'t go into dry, hard ground. Wet soil smears and packs down. If it is dry, ask the customer to water a day or two before.' },
    { h: 'Find what is buried', p: 'Ask the customer, then flag every one before the machine comes off the trailer.', l: ['Sprinkler heads and irrigation lines', 'Invisible dog fence', 'Septic lines', 'Shallow utility lines'], ask: 'Who pays if you cut a dog fence nobody flagged?' },
    { h: 'Leave the plugs', p: 'They look messy for a week or two, then break down and feed the lawn. Tell the customer before you start.' },
    { h: 'Watch the pre-emergent', p: 'Pulling plugs soon after a spring pre-emergent can break the barrier. Check the timing with your manager.' },
    { q: 'The customer has an invisible dog fence. What do you do?', a: 'Find and flag the wire first', no: [['Aerate around the edges only', 'The wire may not run along the edge.'], ['Unplug it and go', 'The tines will still cut it.']], why: 'Aerator tines can cut anything shallow.' }
  ],

  overseed: [
    { h: 'Thick grass beats weeds', p: 'Overseeding adds seed to a lawn that is already there. It fills the thin spots where weeds would move in.' },
    { h: 'Why fall wins', p: 'For tall fescue, early fall has everything going for it.', vs: [['Early fall', 'Warm soil, cool air, and fewer weeds sprouting.'], ['Spring', 'Crabgrass is sprouting, and summer heat is close behind.']] },
    { h: 'Seed has to touch soil', p: 'Seed sitting on dead grass dries out and dies.', steps: ['Aerate or slit-seed first', 'Spread the seed', 'Water it right away'] },
    { q: 'Seed was spread over thick thatch, and almost none came up. Why?', a: 'It never touched the soil', no: [['It was too cold in September', 'Early fall is the best time for fescue.'], ['It got too much sun', 'The problem was no contact with the soil.']], why: 'Aerate or slit-seed so seed gets down to the soil.' },
    { h: 'Watering changes as it grows', p: 'Most seed fails because it dries out.', time: [['Until it sprouts', 'Lightly, once or twice a day. Keep the top inch moist'], ['After it sprouts', 'Deeper, and less often'], ['Fescue sprouts in', 'About 1 to 2 weeks']] },
    { h: 'First mow', big: ['4 inches', 'tall before the first cut'], p: 'After that, keep fescue around 3 to 4 inches.' },
    { h: 'Keep herbicides away', p: 'New grass is easy to kill.', vs: [['Pre-emergent', 'Most stop grass seed. Skip it unless the label says it is safe at seeding.'], ['Broadleaf spray', 'Wait until the new grass has been mowed 2 or 3 times, or as the label says.']], check: true },
    { h: 'Tell the office', p: 'If a customer is seeding this fall, Round 5 has to change. Write it in the notes and call it in, so the next tech doesn\'t kill the new lawn.', ask: 'How would the next tech know this lawn was just seeded?' },
    { q: 'New fescue has been mowed once. The customer wants the clover sprayed. What do you say?', a: 'Wait for 2 or 3 mowings', no: [['Spray it today', 'Young grass is easily hurt.'], ['Spray half rate', 'Time is the fix, not a lower rate.']], why: 'Give the new grass time to toughen up, and follow the label.' }
  ],

  'orn-pests': [
    { h: 'Dig it, find it, then treat it', p: 'A brown patch does not prove bugs. Neither does a sick shrub. Find the pest first.' },
    { h: 'White grubs', p: 'White, C-shaped beetle larvae that eat grass roots. Damaged turf peels back like carpet, because nothing is holding it down.' },
    { h: 'Count before you treat', big: ['5 to 10', 'grubs per square foot is usually worth treating'], p: 'Cut a square foot of turf, fold it back and count. One or two is normal.', check: true, ask: 'Skunks are digging up a lawn. What do you suspect, and how do you check?' },
    { h: 'Preventing grubs', p: 'Products like Mallet 0.5G go down in late spring to early summer, before the eggs hatch. Water them in, because the grubs are in the soil.' },
    { q: 'You find a brown patch in the lawn. What is first?', a: 'Lift some turf and count grubs', no: [['Put down grub control', 'It may not be grubs.'], ['Overseed it', 'If it is grubs, they will eat the new roots too.']], why: 'Brown patches have many causes. Check before you treat.' },
    { h: 'Bagworms', p: 'Little bags of needles hanging on arborvitae, juniper and Leyland cypress.', vs: [['Winter', 'Pick the bags off by hand. The eggs are inside.'], ['Late spring', 'Spray while the worms are young and the bags are small.']] },
    { h: 'Sticky leaves, black mold, ants', p: 'They often come together, and they all start with one thing.', steps: ['Aphids or scale suck sap and drip honeydew', 'Black sooty mold grows on it', 'Ants come to eat it', 'Treat the aphids or scale, and the rest fades'] },
    { h: 'Pale specks on the leaves', p: 'Something is sucking them dry a dot at a time.', vs: [['Lace bugs', 'Look under azalea leaves for small black spots.'], ['Spider mites', 'Tap a branch over white paper. Look for specks that walk.']] },
    { h: 'Protect the bees', p: 'Never spray plants in bloom, or blooming weeds that bees are working. Mow flowering clover before you put down a lawn insecticide.' },
    { q: 'A shrub has black sooty mold on its leaves. What do you treat?', a: 'The insects dripping honeydew', no: [['Only the mold', 'It comes back as long as the honeydew does.'], ['The soil', 'The problem is on the plant.']], why: 'The mold grows on honeydew from aphids or scale.' },
    { h: 'On your truck', p: 'Round 2 includes Mallet 0.5G for grubs when it is needed. Shrub and tree pests aren\'t in Ninefold\'s general pest packages. Take a photo, note it, and tell the office.' }
  ]
});
