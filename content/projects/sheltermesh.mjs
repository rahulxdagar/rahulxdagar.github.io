// Facts come from the README of github.com/rahulxdagar/shelter-mesh.
export default {
  id: 'sheltermesh',
  name: 'ShelterMesh',
  fit: 0.197,
  when: 'Hack The Hill, October 2026',
  tags: ['full-stack web app', 'live map', 'works without signal', 'hackathon'],

  question: 'Which shelter still has a free bed tonight?',
  answer: 'It finds the nearest one that fits, and holds the bed with one tap.',
  teaser: 'Web app for outreach workers',

  app: {
    question: 'Which shelter still has a free bed tonight?',
    text: 'An outreach worker finds the nearest bed and holds it with one tap. The shelter sees it right away.',
    l: [
      ['One bed, one person', 'If two people tap the last bed at the same moment, only one gets it.'],
      ['Works without signal', 'Actions wait on the phone and are sent later.'],
      ['Watches the cold', 'When it’s freezing and shelters are 99% full, it warns everyone by itself.'],
    ],
    built: 'Next.js, TypeScript, Supabase, PostgreSQL, PostGIS',
    credit: 'A first version came from a small team. I rebuilt it from the ground up. The bed numbers are made up.',
    shots: [['sheltermesh', 'City view of ShelterMesh: how full each shelter is, on a map of Ottawa', 1400, 875]],
    link: 'https://github.com/rahulxdagar/shelter-mesh',
  },
};
