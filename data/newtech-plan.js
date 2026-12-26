/* The new-tech plan a manager starts from a tech's Team page. Virginia only: it leads to the RT exam.
   Each item is [kind, target, extra]. Kinds match js/tasks.js. extra: { min: score, note: text }.
   custom = a typed task, and its target is the wording. bug = the month week 2 falls in.
   mgr = a task for the manager who starts the plan. {name} becomes the tech's name.
   Editing this changes plans started later. Plans already started keep their tasks. */
NF.techPlan = {
  state: 'va',
  weeks: [
    { t: 'Safe on the truck', items: [
      ['custom', 'Ride along all week with your trainer'],
      ['custom', 'Show your trainer your PPE and find the spill kit'],
      ['stop', 'core/labels'], ['stop', 'core/ppe'],
      ['sop', 'truck'], ['sop', 'guidelines']
    ] },
    { t: 'Handling product', items: [
      ['custom', 'Walk through a mix and load with your trainer'],
      ['stop', 'core/handling'], ['stop', 'core/spills-disposal'], ['stop', 'core/toxicity'],
      ['sop', 'regular'], ['bug', '']
    ] },
    { t: 'Rules and the first visit', items: [
      ['custom', 'Explain Inspect, Protect, Prove to your trainer in your own words'],
      ['stop', 'core/laws'], ['stop', 'core/formulations'],
      ['sop', 'initial'], ['sop', 'rain'], ['cond', 'gaps'],
      ['mgr', 'Send in the RT exam application for {name}', { note: 'Virginia requires the exam within 90 days of hire, after 40 hours of supervised training.' }]
    ] },
    { t: 'Thinking like a tech', items: [
      ['custom', 'Find three conducive conditions on real stops'],
      ['stop', 'core/ipm'], ['stop', 'core/environment'], ['stop', 'core/moa-resistance'],
      ['sop', 'ants'], ['sop', 'spiders'], ['cond', 'leaks']
    ] },
    { t: 'Equipment and math', items: [
      ['custom', 'Calibrate a sprayer with your trainer'],
      ['stop', 'core/equipment'], ['stop', 'core/math'],
      ['sop', 'reservice'], ['sop', 'roaches'], ['sop', 'rodents'], ['sop', 'stinging'], ['cond', 'clutter'],
      ['mock', 'rt', { note: 'A practice run. No score needed yet.' }]
    ] },
    { t: 'Exam ready', items: [
      ['custom', 'Clear your Callbacks'],
      ['custom', 'Sit down with your manager and go over weak topics'],
      ['mock', 'rt', { min: 80 }]
    ] }
  ]
};
