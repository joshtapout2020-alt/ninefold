/* Slide lessons for the Core stops. Teach first, quiz after.
   Every fact comes from data/modules.js and research/core-content.md. Keep them in step.
   A slide is { h, p } plus at most one visual:
     pic: a drawing from js/lesson-pics.js      img: [src, caption]     big: [number, label]
     vs: [[title, text], [title, text]]         steps: [text, ...]      time: [[when, what], ...]
     tbl: [[left, right], ...]                  l: [bullet, ...]
   check: true  adds "Check the manual" (research could not confirm it against the manual)
   state: 'va'  shows only in Virginia. state: '!va' shows everywhere else.
   ask: a question for the room, shown only on the big screen.
   A quick check is { q, a: right answer, no: [[wrong answer, why], ...], why }.
   The title and recap slides are built from the stop itself. */
window.NF = window.NF || {};
NF.lessons = {
  laws: [
    { h: 'The label is the law', p: 'Using a pesticide in a way its label does not allow breaks federal law. Virginia law says the same.', l: ['Federal law: FIFRA', 'Virginia law: § 3.2-3939', 'It applies to every product, every time'], ask: 'Has a customer ever asked you to do something the label does not allow? What did you say?' },
    { h: 'Who does what', p: 'Three players on every job.', tbl: [['EPA', 'Registers the product and its label'], ['VDACS Office of Pesticide Services', 'Certifies applicators and enforces the rules in Virginia'], ['You', 'Read the label and follow it']] },
    { h: 'What a Registered Technician can spray', p: 'It depends on the product, not on how long you have been here.', vs: [['General-use product', 'You can apply it on your own.'], ['Restricted-use product', 'Only under direct supervision by a certified commercial applicator.']] },
    { h: 'Two kinds of supervision', p: 'They sound alike. The test knows it.', vs: [['Direct supervision', 'You work under a certified applicator\'s instructions and control.'], ['Direct on-site supervision', 'That applicator is on the property, in constant visual contact. Uncertified trainees need this one.']] },
    { q: 'You are a Registered Technician, working alone. What can you apply?', a: 'A general-use product', no: [['Any product on the truck', 'Restricted-use products need direct supervision by a certified commercial applicator.'], ['Nothing until a supervisor arrives', 'You can apply general-use products on your own.']], why: 'General-use products are yours to apply. Restricted-use products need direct supervision.' },
    { h: 'Write down every application', big: ['2 years', 'how long to keep records'], p: 'General use and restricted use both count. If a written request comes in and the records are not on hand, you have 72 hours to produce them.' },
    { h: 'What goes on the record', p: 'If someone read only your record, could they tell exactly what you did?', l: ['Customer and site', 'Your name and certification number', 'Date, pests, and area treated', 'Product name and EPA Reg. No.', 'How much concentrate and how much water', 'Equipment you used'] },
    { h: 'When something goes wrong', p: 'If a person or the environment is threatened, report it. It does not matter whether the product was restricted-use.', time: [['Right away', 'Protect people and stop the source'], ['Within 48 hours', 'Phone the Office of Pesticide Services'], ['Within 10 working days', 'Send the written report']] },
    { q: 'A little general-use product reaches a storm drain. Nobody is hurt. Do you report it?', a: 'Yes. It threatens the environment', no: [['No. It is only a general-use product', 'Reporting does not depend on whether the product is restricted-use.'], ['No. Nobody was hurt', 'A threat to the environment counts too, not only injuries.']], why: 'Any threat to a person or the environment gets reported.' },
    { h: 'The business license', big: ['$75', 'a year, for each location'], p: 'It expires March 31. It is not an applicator certificate, and it does not let anyone use restricted-use products.' },
    { h: 'On your truck', p: 'Your legal record lives in FieldRoutes.', vs: [['FieldRoutes service record', 'This is the legal record.'], ['Apruv recap video', 'This is for the customer. It does not replace the record.']], ask: 'Open your last service record. What is missing?' }
  ],

  labels: [
    { h: 'What is on a label', p: 'Every label has the same parts. Learn where they are and you can find any answer fast.', pic: 'label' },
    { h: 'Signal words go from loud to quiet', p: 'They tell you how poisonous the finished product is from a single exposure.', tbl: [['DANGER', 'Highest toxicity'], ['WARNING', 'Moderate'], ['CAUTION', 'Lower']], ask: 'Which signal word is on the product you use most?' },
    { h: 'What a signal word does not tell you', p: 'It covers short-term, one-time harm only.', l: ['Not the long-term health risk', 'Not the danger to fish, bees or water', 'Not the active ingredient alone: it rates the whole product'] },
    { h: 'The numbers behind the words', p: 'LD50 is the dose that kills half the test animals. A lower number means it takes less, so it is more toxic.', tbl: [['Up to 50 mg/kg', 'DANGER'], ['Over 50 to 500', 'WARNING'], ['Over 500 to 5,000', 'CAUTION'], ['Over 5,000', 'No signal word required']] },
    { q: 'Product A has an oral LD50 of 40 mg/kg. Product B is 4,000 mg/kg. Which is more toxic?', a: 'Product A', no: [['Product B', 'A higher LD50 means it takes more to do harm, so B is less toxic.'], ['They are the same', 'There is a 100-fold difference in the dose.']], why: 'Lower LD50, higher hazard. Product A falls in the DANGER range.' },
    { h: 'When you see the skull', p: 'DANGER does not always come with a skull and crossbones.', vs: [['DANGER with POISON and skull', 'Highly toxic if swallowed, breathed in, or absorbed through skin.'], ['DANGER with no skull', 'The danger is severe eye or skin damage.']] },
    { h: 'Two EPA numbers', p: 'One is the product. One is the building it came from.', vs: [['EPA Reg. No.', 'The product. Termidor HE is 7969-329: the company, then the product. This one goes on your record.'], ['EPA Est. No.', 'The factory that made it.']] },
    { h: 'Must is not should', p: 'Read which word you have. One is law. One is advice.', vs: [['"Must" and "do not"', 'Legal requirements.'], ['"Should" and "recommend"', 'Advice.']] },
    { q: 'You need the number that identifies the product for your record. Which one is it?', a: 'EPA Reg. No.', no: [['EPA Est. No.', 'That is the factory, not the product.'], ['The lot number', 'That is one batch, not the registered product.']], why: 'Reg is for registered product. Est is for establishment, the factory.' },
    { h: 'On your truck', p: 'Termidor HE is a termite product. Its label says it is not for general pest control.', l: ['Customer wants spiders sprayed on a termite job? Switch to your general pest product', 'Same active ingredient, different product, different label', 'Keep the SDS binder or QR code on the truck'], ask: 'Find the signal word, the EPA Reg. No. and the PPE on a label from your truck. How long did it take?' }
  ],

  formulations: [
    { h: 'What a formulation is', p: 'The active ingredient kills the pest. The rest of the product makes it usable. The same active ingredient can come as a liquid, a powder, a granule or a bait.' },
    { h: 'Dissolve or just hang there?', p: 'This is the big one. Look at the tank.', pic: 'tanks' },
    { h: 'Which is which', p: 'Read the full words on the label. Letter codes can vary.', vs: [['Dissolves and stays', 'Soluble granules (SG) and soluble powders (SP). Agitate until dissolved.'], ['Hangs and settles', 'Water-dispersible granules (WG), wettable powders (WP) and flowables. Keep them moving.']] },
    { h: 'Why settling matters', p: 'If the product sinks to the bottom, the same jug gives you two wrong rates.', time: [['First out', 'Too weak. The pest lives'], ['Last out', 'Too strong. Over the label rate']], ask: 'You mixed a tank, then took a long phone call. What do you do before you spray?' },
    { q: 'Your tank looks cloudy. What does that tell you?', a: 'It is a suspension. Keep it moving', no: [['It has gone bad', 'Cloudy is normal for a product that hangs in the water.'], ['It is fully dissolved', 'A dissolved product looks clear. Cloudy means tiny pieces are floating in it.']], why: 'Clear stays, cloudy strays.' },
    { h: 'Some products never touch water', p: 'Use these just as they come.', tbl: [['Granules (G)', 'Spread dry. Never in a sprayer'], ['Dusts', 'Applied dry'], ['Baits', 'Placed as they are. The pest has to eat it']] },
    { h: 'G and WG are not the same', p: 'One letter changes everything.', vs: [['G', 'A granule. Goes down dry.'], ['WG', 'A water-dispersible granule. Goes in the tank with water.']] },
    { h: 'Water-soluble packets', p: 'The packet dissolves. What is inside might not. Read what is in the packet, then treat the tank the way that product needs.' },
    { h: 'What you could breathe in', p: 'Dry, dusty products are the ones to watch.', tbl: [['Dust', 'High risk of breathing it in, and it drifts'], ['Wettable powder (WP)', 'Risk while mixing. It also wears out pumps'], ['Water-dispersible granule (WG)', 'Much less dust'], ['Soluble powder (SP)', 'Risk while mixing']] },
    { q: 'Which one goes on dry, straight from the bag?', a: 'Granules (G)', no: [['Water-dispersible granules (WG)', 'WG is made to go in water.'], ['Wettable powder (WP)', 'WP always goes in water. A dust is the powder that stays dry.']], why: 'G goes on dry. WG and WP go in the tank.' },
    { h: 'On your truck', p: 'Termidor HE settles, and its jug says Shake Well.', l: ['Let the rig run and recirculate until it is fully mixed', 'Shake or agitate your Optiguard Flex backpack often while you spray', 'On rain days, lean on granules'] }
  ],

  'moa-resistance': [
    { h: 'How it kills, how it gets in', p: 'Two different questions about the same product.', vs: [['Mode of action', 'How it kills the pest.'], ['Route of entry', 'How it gets into the pest: by contact, by eating it, or by breathing it in.']] },
    { h: 'Words that come in pairs', p: 'Each pair is its own question. One does not answer another.', tbl: [['Residual or contact', 'Does it keep working after it dries?'], ['Selective or non-selective', 'Does it spare some plants?'], ['Pre- or post-emergent', 'Before weeds come up, or after?'], ['Repellent or non-repellent', 'Do bugs avoid it, or walk through it?']] },
    { h: 'Growth regulators', p: 'An insect growth regulator (IGR) does not kill on the spot. It stops the insect from developing normally.', l: ['Gentrol is an IGR you use on German roaches', 'Novaluron, in Trelona termite bait, stops insects from molting'] },
    { h: 'How resistance starts', p: 'A few bugs survive the spray. They breed. Soon most of them can survive it.', pic: 'resist' },
    { h: 'It is the population, not one bug', p: 'A single roach does not get used to a product. The population changes, because the survivors are the ones having young.', ask: 'Where have you seen a product stop working? What did you switch to?' },
    { q: 'What causes resistance in a pest population?', a: 'Survivors breed and pass it on', no: [['Each bug slowly gets used to the product', 'One bug does not build resistance. The population changes over generations.'], ['The product gets weak in the jug', 'That is a storage problem, not resistance.']], why: 'The same product again and again leaves only the bugs that can survive it.' },
    { h: 'Every product has a group number', p: 'The number tells you how it kills. It is printed on the label.', tbl: [['2B', 'Fipronil'], ['3A', 'Pyrethroids'], ['4A', 'Neonicotinoids'], ['15', 'Novaluron type'], ['22A', 'Indoxacarb']], check: true },
    { h: 'Rotate the group, not the logo', p: 'A new brand with the same group number is the same thing to the bug.', vs: [['Not a rotation', 'Brand A, group 3A, to Brand B, group 3A.'], ['A real rotation', 'Brand A, group 3A, to Brand C, group 22A.']] },
    { q: 'A bait stopped working. What is the best switch?', a: 'A bait with a different group number', no: [['A different brand in the same group', 'Same group, same way of killing. The survivors will survive that one too.'], ['The same bait at a lower rate', 'Going under the label rate does not help. It leaves more survivors.']], why: 'Change the group number, stay at label rates, and use IPM along with it.' },
    { h: 'On your truck', p: 'For German roaches you carry a non-repellent spray, gel bait and an IGR. For ants, Optiguard Flex and Alpine WSG.', l: ['Non-repellents let ants carry the product back to the colony', 'Never spray where you put bait', 'Roaches ignoring one bait? Switch to a different one'] }
  ],

  ipm: [
    { h: 'What IPM means', p: 'Integrated Pest Management. Use the right mix of tactics, aimed at the actual problem. It does not mean "no pesticides." It means chosen and targeted.' },
    { h: 'The four steps, in order', p: 'Ninefold\'s version is Inspect, Protect, Prove.', steps: ['Set a threshold: how much is too much?', 'Monitor and identify: what is it, where, how many?', 'Prevent: take away food, water and entry', 'Control: pick the right tactic'] },
    { h: 'How much is too much?', big: ['Zero', 'can be the right number'], p: 'The threshold is the point where you act. In a restaurant kitchen or a hospital, one roach can be enough. In a backyard, a few ants may not be.', ask: 'What is the threshold for one ant in a customer\'s kitchen? In their yard?' },
    { h: 'Identify first', p: 'Wrong pest, wrong plan. An ant swarmer and a termite swarmer look alike, and the treatment is completely different.' },
    { q: 'A customer says "just spray for bugs." What comes first?', a: 'Inspect and find out what the pest is', no: [['Spray the baseboards', 'Without knowing the pest, you may use the wrong product in the wrong place.'], ['Put out bait everywhere', 'Bait only works on pests that eat it. Identify first.']], why: 'Identify first. The pest decides the plan.' },
    { h: 'Your four kinds of tactics', p: 'Start with the ones that take away what the pest needs.', tbl: [['Cultural', 'Sanitation. Fix what draws them in'], ['Mechanical or physical', 'Seal gaps, set traps, vacuum'], ['Biological', 'Natural enemies'], ['Chemical', 'Pesticides, chosen and targeted']] },
    { h: 'How small a gap?', p: 'If you can see daylight, something can get in.', pic: 'gaps' },
    { h: 'Read the evidence', p: 'The gnawed edge and the dark, greasy rub marks say rodents use this hole often. Traps go along this wall. The outside entry gets sealed.', img: ['img/conditions/gnaw-baseboard.jpg', 'Gnaw hole at a baseboard'], ask: 'Exactly where would you set the traps, and why there?' },
    { h: 'Put it together', p: 'Mouse droppings in a restaurant kitchen.', steps: ['Inspect: find the gap they come through', 'Set snap traps in pairs along the wall', 'Get the gap sealed', 'Tell the manager about any cleanliness problems', 'Write it down and check back'] },
    { q: 'Sealing a gap around a pipe is which kind of tactic?', a: 'Mechanical or physical', no: [['Cultural', 'Cultural is sanitation and habitat, like cleaning up food.'], ['Chemical', 'No pesticide is involved.']], why: 'Sealing pests out is physical. Cleaning up is cultural.' }
  ],

  toxicity: [
    { h: 'Risk has two parts', big: ['Risk = toxicity x exposure', ''], p: 'Toxicity is how poisonous the product is. Exposure is how much gets on you or in you. You cannot change the first one. You control the second one.' },
    { h: 'Reading LD50 and LC50', p: 'For both, a lower number means more toxic.', vs: [['LD50', 'The dose that kills half the test animals. Measured in mg per kg of body weight.'], ['LC50', 'The same idea, but the amount in air or water.']] },
    { h: 'Four ways in', p: 'On the job, skin is generally the most common.', pic: 'routes', check: true },
    { q: 'You can\'t change how toxic a product is. What can you change?', a: 'Your exposure', no: [['The LD50', 'LD50 belongs to the product. You cannot change it.'], ['The signal word', 'The signal word is set by the label.']], why: 'PPE, careful mixing and washing up all cut exposure, and that cuts your risk.' },
    { h: 'First aid: the label comes first', p: 'These are typical steps. The label on your product wins.', tbl: [['On skin', 'Take off the clothing. Rinse 15 to 20 minutes'], ['In eyes', 'Rinse gently 15 to 20 minutes. Contacts out after the first 5'], ['Swallowed', 'Call Poison Control first'], ['Breathed in', 'Get to fresh air. Not breathing? Call 911']] },
    { h: 'Do not make them vomit', p: 'Not unless Poison Control or a doctor tells you to. Some products do more harm coming back up. Never give anything by mouth to someone who is unconscious.' },
    { h: 'Who to call', p: 'Put these in your phone now.', tbl: [['Life threat', '911'], ['Poison Control', '1-800-222-1222'], ['NPIC, for pesticide questions', '800-858-7378']], ask: 'Everyone take out your phone and save Poison Control: 1-800-222-1222.' },
    { h: 'Heat or poison?', p: 'Heat stress and pesticide exposure can look the same. Do not try to sort it out yourself.', steps: ['Stop work', 'Get away from the area', 'Get medical care', 'Bring the label'] },
    { q: 'Concentrate splashes in your eye. What is first?', a: 'Flush it with water for 15 to 20 minutes', no: [['Drive to the doctor', 'Flushing comes first. The damage happens while you drive.'], ['Put in eye drops', 'You need a steady rinse to wash it out, not drops.']], why: 'Rinse right away. Then call Poison Control with the label in your hand.' },
    { h: 'On your truck', p: 'You carry what you need. Know where it is before you need it.', l: ['Eye wash and first aid kit', 'Instant soap', 'A change of clothes', 'SDS binder or QR code'], ask: 'Go to your truck. Can you put your hand on the eye wash in 10 seconds?' }
  ],

  ppe: [
    { h: 'The label sets the minimum', p: 'Whatever the label lists is the least you can wear. More is fine. Less is a violation.' },
    { h: 'Ninefold\'s everyday gear', p: 'This goes on before every job. Then check the label for anything more.', pic: 'ppe' },
    { h: 'An example: Termidor HE', p: 'Where you work changes what you wear.', vs: [['Outside', 'Long sleeves, long pants, shoes, socks and waterproof gloves.'], ['Crawl space or basement', 'All of that, plus the respirator the label lists and eye protection.']] },
    { h: 'Rodding or injecting under a slab?', p: 'Add eye protection there too, even outside. Pressure can send it back at your face.' },
    { q: 'The label says waterproof gloves. All you have is leather. What do you do?', a: 'Stop and get waterproof gloves', no: [['Use the leather ones and work fast', 'Leather soaks up pesticide and holds it against your skin.'], ['Go without gloves', 'That is less than the label minimum, so it is a violation.']], why: 'The label sets the minimum. Leather and cotton soak up product.' },
    { h: 'Mixing is the riskiest part', p: 'You are handling concentrate, not the diluted mix. The label may call for more gear while you mix than while you spray.', ask: 'What do you put on to mix that you don\'t wear to spray?' },
    { h: 'Take it off in the right order', p: 'The outside of your gloves is the dirtiest thing on you.', steps: ['Wash the outside of your gloves', 'Take off the rest of your gear', 'Take the gloves off last', 'Wash your hands and face', 'Change into clean clothes'], check: true },
    { h: 'Wash work clothes on their own', p: 'Hot water, detergent, and never in with your family\'s laundry.' },
    { h: 'Protective gear is hot', p: 'Do the heavy-gear work in the coolest part of the day. Drink water. If you feel sick, stop and treat it as serious.' },
    { q: 'The job is done. What do you do first?', a: 'Wash your gloves while they are still on', no: [['Pull the gloves off right away', 'Then your bare hands touch the dirty outside of the gloves.'], ['Take off your glasses', 'With dirty gloves, you would put product near your eyes.']], why: 'Gloves are washed first and come off last.' },
    { h: 'On your truck', p: 'Two jobs that always add gear.', tbl: [['Termidor HE in a crawl space', 'Add a respirator and eye protection'], ['Wasps and hornets', 'Add a veil or hood']] }
  ],

  handling: [
    { h: 'Mixing is where you get exposed', p: 'You are handling the strongest form of the product.', l: ['Pour below face level', 'Stand upwind', 'Never walk away from a filling tank'], check: true },
    { h: 'Keep the hose out of the tank', p: 'If water pressure drops, a hose under the water line can suck your mix back into the customer\'s drinking water.', pic: 'airgap', ask: 'Where do you fill on your route? What stops it from siphoning back?' },
    { h: 'What goes in the tank first', p: 'The label comes first. If it doesn\'t say, use WALES.', steps: ['W: wettable powders and dry products', 'A: agitate', 'L: liquid flowables', 'E: emulsifiable concentrates', 'S: surfactants'] },
    { q: 'You are filling from an outdoor faucet. Where does the end of the hose go?', a: 'Above the water in the tank', no: [['At the bottom, so it doesn\'t foam', 'Under the water line, it can siphon your mix back into the house.'], ['Anywhere, if you are quick', 'Pressure can drop at any moment.']], why: 'Keep an air gap, or use an anti-backflow device.' },
    { state: 'va', h: 'Service containers', p: 'In Virginia, anything that is not the original container needs a label. The exception is a diluted mix of 3 gallons or less in the thing you spray it with, like a hand sprayer. Concentrate always needs one.' },
    { h: 'Never in a food container', p: 'No drink bottles. No milk jugs. Not even "clean" ones, and not even for a minute. And never put a different product in a labeled jug.' },
    { h: 'Storage', p: 'Locked, dry, ventilated, away from food, and in the original container.', big: ['40 to 100°F', 'a common rule of thumb'] },
    { h: 'A hot truck is a storage problem', p: 'Heat can build pressure and break products down. Freezing can crack jugs and split a product apart. The label has the limits.' },
    { h: 'Hauling it', p: 'Think about what happens if you brake hard.', tbl: [['Never', 'In the passenger compartment, or with food or feed'], ['Always', 'Secured so it can\'t tip or slide'], ['On board', 'Spill kit and protective gear']] },
    { q: 'Where can a jug of concentrate ride?', a: 'Locked and secured, away from the cab', no: [['On the passenger floor', 'Never in the passenger compartment. Fumes and spills reach you.'], ['Next to your lunch cooler', 'Never with food or feed.']], why: 'Lock it, secure it, and keep it out of the passenger compartment.' },
    { h: 'On your truck', p: 'Small habits that keep you out of trouble.', l: ['Check your mix rate at every stop, before you spray', 'Keep the chemical box locked and organized', 'Turn in triple-rinsed empties before you check out new product'] }
  ],

  'spills-disposal': [
    { h: 'You first', p: 'Before you touch a spill, put on your protective gear and keep people and pets away. You can\'t help if you get hurt.' },
    { h: 'The three Cs, in order', p: 'Slow down and do them in this order.', steps: ['Control: stop the source. Stand the jug up, shut the valve', 'Contain: ring it with absorbent so it can\'t spread', 'Clean up: soak it up and put it in a container for disposal'], ask: 'A jug tips over in a driveway that slopes to the street. What do you do first?' },
    { h: 'Never hose it down', p: 'Water does not get rid of a spill. It spreads it, and carries it to the storm drain.' },
    { q: 'A jug is leaking in your truck bed. You have your gear on. What is next?', a: 'Stop the leak', no: [['Spread absorbent', 'That is second. It will keep leaking until you stop the source.'], ['Rinse out the truck bed', 'Water spreads the spill.']], why: 'Control, then contain, then clean up.' },
    { state: 'va', h: 'Then call', p: 'Tell your manager right away. If it threatens a person or the environment, Virginia has deadlines.', time: [['Within 48 hours', 'Phone the Office of Pesticide Services'], ['Within 10 working days', 'Send the written report']] },
    { state: '!va', h: 'Then call', p: 'Tell your manager right away. Your state has its own rules on who must be told and how fast. See Exam info.' },
    { h: 'Triple rinse an empty jug', p: 'Do it right after you empty it, before it dries.', steps: ['Drain it for 10 seconds after it starts to drip', 'Fill it 1/4 full of water and cap it', 'Shake for 10 seconds', 'Pour the rinse water into your spray tank', 'Drain 10 seconds. Then do it two more times'] },
    { h: 'Where rinse water goes', p: 'It still has product in it.', vs: [['Yes', 'Into the spray tank, or onto a site on the label.'], ['Never', 'Down any drain, into a ditch, or on the ground by the truck.']] },
    { h: 'Leftover product', p: 'The best way to get rid of it is to use it up on a job the label allows. If you can\'t, follow the label and your state or local waste program.', ask: 'How could you avoid having leftovers in the first place?' },
    { q: 'You finished triple rinsing. Where does the rinse water go?', a: 'In the spray tank', no: [['Down the utility sink', 'Never down a drain.'], ['On the grass by the truck', 'Only onto a site the label allows.']], why: 'Rinse water is diluted product. Put it in the tank and use it on the job.' },
    { h: 'On your truck', p: 'You are ready if you do these before anything spills.', l: ['Spill kit is stocked and easy to reach', 'Park away from storm drains', 'Never reuse an empty container'] }
  ],

  environment: [
    { h: 'Four ways it gets away', p: 'Once product leaves your nozzle, it can go four places you don\'t want.', pic: 'ways' },
    { h: 'Drift and vapor', p: 'Both move through the air. The difference is when.', vs: [['Drift', 'Droplets blow off target while you spray, or soon after.'], ['Vapor (volatilization)', 'Product turns to gas after you finish. Hot weather makes it worse.']] },
    { h: 'Runoff and leaching', p: 'Both move with water. The difference is direction.', vs: [['Runoff', 'Moves across the surface, toward drains and ponds.'], ['Leaching', 'Moves down through the soil, toward groundwater.']] },
    { h: 'What wind is right?', big: ['3 to 8 mph', 'a common guide when the label doesn\'t say'], p: 'Blowing away from anything sensitive: gardens, ponds, the neighbor\'s patio.', ask: 'It is dead calm at 7 a.m. Good time to spray?' },
    { h: 'Dead calm can be a trap', p: 'Cool air can get trapped under warm air. Fine droplets hang in it and float for a long way.', pic: 'inversion' },
    { q: 'Early morning, no wind, fog in the low spots. What should you do?', a: 'Wait. It may be an inversion', no: [['Spray now, there is no wind to cause drift', 'Calm air can hold fine droplets and move them a long way.'], ['Spray at higher pressure', 'Higher pressure makes finer droplets, which drift more.']], why: 'Fog in low spots, or smoke that rises and then goes sideways, are signs of an inversion.' },
    { h: 'Bigger drops stay put', p: 'Three things you control.', pic: 'drops' },
    { h: 'Keep it out of the water', p: 'Many products are toxic to fish.', l: ['Don\'t spray in rain, or on soaked or frozen soil, when the label says not to', 'Keep spray away from storm drains', 'Sweep granules off driveways and walks, back onto the lawn'] },
    { h: 'Protect the bees', p: 'Read the Environmental Hazards section every time.', l: ['Don\'t treat plants in bloom', 'Dusk or dawn is lower risk', 'Neonicotinoid labels have a Pollinator Protection box'] },
    { q: 'Granules land on the driveway. What do you do?', a: 'Sweep them back onto the lawn', no: [['Hose them off', 'That washes them into the storm drain.'], ['Leave them, rain will take care of it', 'Rain carries them to the storm drain too.']], why: 'Keep the product on the target and out of the water.' },
    { h: 'Ninefold\'s buffers', p: 'And never fog in rain or high wind.', tbl: [['Pools', '5 to 10 feet. Use granules there when you can'], ['Fogging near water', '20 to 30 feet'], ['Ponds and docks', 'Don\'t treat near them unless the label allows it']] }
  ],

  equipment: [
    { h: 'Your sprayer is a measuring tool', p: 'If it leaks or puts out the wrong amount, your rate is wrong, even if you mixed it perfectly.' },
    { state: 'va', h: 'What Virginia requires', p: 'Your equipment has to:', l: ['Be in sound condition', 'Put out the right amount', 'Not leak', 'Have cut-off valves', 'Have backflow prevention on fill hoses'] },
    { h: 'Three things set your output', p: 'Change any one of them and your rate changes.', tbl: [['Nozzle', 'Size and wear'], ['Pressure', 'Higher pushes out more'], ['Speed', 'Walk slower and you put down more']] },
    { h: 'Calibrate with plain water', p: 'Use the same walking speed, the same pressure and the same technique as a real job.', ask: 'Would two techs get the same number from the same backpack? Why not?' },
    { h: 'The bucket test', p: 'For a backpack or hand sprayer.', steps: ['Mark off 1,000 square feet', 'Time yourself spraying it evenly with water', 'Spray into a bucket for that same time', 'Measure it. The ounces in the bucket are your ounces per 1,000 square feet'] },
    { q: 'You sprayed 1,000 sq ft in 60 seconds. In 60 seconds, the bucket catches 128 ounces. What is your output?', a: '128 ounces, or 1 gallon, per 1,000 sq ft', no: [['60 ounces per 1,000 sq ft', 'That is the time, not the amount.'], ['128 gallons per 1,000 sq ft', 'It is ounces. 128 fluid ounces is 1 gallon.']], why: 'Ounces in the bucket equal ounces per 1,000 square feet.' },
    { h: 'Nozzles wear out', p: 'A worn nozzle puts out more than it should. Any time you change a nozzle, calibrate again.', check: true },
    { h: 'More pressure is not better', p: 'It makes finer drops, and finer drops drift. Some labels set a limit.', big: ['25 PSI or less', 'Termidor HE, on soil surfaces'] },
    { q: 'You put a new nozzle on your backpack. What now?', a: 'Calibrate again', no: [['Keep the old rate', 'A new nozzle puts out a different amount.'], ['Turn the pressure up to match', 'That changes droplet size and drift, and it is still a guess.']], why: 'Nozzle, pressure and speed all set output. Change one, calibrate again.' },
    { h: 'On your truck: it won\'t spray', p: 'Check these, in order. Still stuck? Call your manager.', tbl: [['B&G sprayer', 'Pressure, nozzle, canister, filter in the handle'], ['Backpack', 'Battery, lid seal, pump'], ['Fogger', 'Gas, valve, clogs']] }
  ],

  math: [
    { h: 'You already do this every day', p: 'Every problem is one of three questions.', steps: ['How big is the area?', 'How much product do I need?', 'How far will my tank go?'] },
    { h: 'Numbers to know by heart', p: 'These come up over and over.', tbl: [['1 gallon', '128 fl oz, or 4 quarts, or 8 pints'], ['1 pound', '16 oz'], ['1 acre', '43,560 sq ft']] },
    { h: 'Finding the area', p: 'Break an odd-shaped yard into these.', pic: 'shapes' },
    { h: 'How much product?', p: 'The label says 1.5 fl oz per 1,000 sq ft. The lawn is 80 x 50 feet.', steps: ['Area: 80 x 50 = 4,000 sq ft', 'How many thousands? 4,000 / 1,000 = 4', 'Product: 4 x 1.5 = 6 fl oz'], ask: 'Before showing the steps: what do you find first?' },
    { q: 'Label rate: 2 fl oz per 1,000 sq ft. Lawn: 5,000 sq ft. How much product?', a: '10 fl oz', no: [['2 fl oz', 'That is enough for only 1,000 sq ft.'], ['7 fl oz', 'That adds 5 and 2. You need to multiply.']], why: '5,000 / 1,000 = 5. Then 5 x 2 = 10 fl oz.' },
    { h: 'How far will the tank go?', p: 'Your sprayer puts out 1 gallon per 1,000 sq ft. The tank holds 3 gallons.', steps: ['3 gallons x 1,000 sq ft per gallon', 'One tank covers 3,000 sq ft'] },
    { h: 'Mixing by the gallon', p: 'The label says 0.8 fl oz per gallon. You need 25 gallons.', steps: ['25 x 0.8 = 20 fl oz'] },
    { h: 'Two mistakes that cost points', p: 'They cost you on the job, too.', vs: [['Fluid ounces and ounces', 'Fl oz is volume. Oz is weight. They are not the same.'], ['Two kinds of rate', 'Per 1,000 square feet is an area. Per 10 linear feet is a line, like a termite trench.']] },
    { q: 'Optiguard Flex mixes at 0.27 fl oz per gallon. How much for a 4-gallon backpack?', a: '1.08 fl oz', no: [['0.27 fl oz', 'That is for 1 gallon. You have 4.'], ['4.27 fl oz', 'That adds the numbers. You need to multiply.']], why: '4 x 0.27 = 1.08 fl oz.' },
    { h: 'On your truck', p: 'Termidor HE mixes at 79 oz per 50 gallons. You need 25 gallons.', steps: ['25 is half of 50', 'Half of 79 is 39.5 oz'] },
    { h: 'The label table wins', p: 'Labels round their mixing tables. If your math and the table disagree a little, use the table.' }
  ]
};
