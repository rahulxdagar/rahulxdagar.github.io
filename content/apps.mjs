// Apps. Facts come from each repo's README and code.
export const apps = {
  title: 'I also make apps.',
  items: [
    {
      name: 'ShelterMesh', tag: 'Web app that works like a phone app',
      question: 'Which shelter still has a free bed tonight?',
      text: 'An outreach worker finds the nearest bed and holds it with one tap. The shelter sees it right away.',
      l: [['One bed, one person', 'If two people tap the last bed at the same moment, only one gets it.'], ['Works without signal', 'Actions wait on the phone and are sent later.'], ['Watches the cold', 'When it’s freezing and shelters are 99% full, it warns everyone by itself.']],
      built: 'Next.js, TypeScript, Supabase, PostgreSQL, PostGIS',
      credit: 'A first version came from a small team. I rebuilt it from the ground up. The bed numbers are made up.',
      shots: [['sheltermesh', 'City view of ShelterMesh: how full each shelter is, on a map of Ottawa', 1400, 875]],
      link: 'https://github.com/rahulxdagar/shelter-mesh',
    },
    {
      name: 'SnapShred', tag: 'iPhone app',
      question: 'Which of my photos can go?',
      text: 'Swipe right to keep, left to shred. Nothing is deleted until you say so.',
      l: [['An AI on the phone', 'It says what each photo shows and if you still need it. No photo leaves the phone for that.'], ['Sorts screenshots', 'Old codes, tickets and receipts go in groups, so you can clear them in one go.'], ['Made for everyone', 'It works with VoiceOver, for people who can’t see the screen.']],
      built: 'Swift, SwiftUI, Apple Foundation Models, Vision',
      shots: [['snapshred-welcome', 'SnapShred welcome screen', 460, 1000], ['snapshred-deck', 'A boarding pass with the hint: probably safe to shred', 460, 1000], ['snapshred-sorter', 'Screenshots sorted into groups', 460, 1000]],
      link: 'https://github.com/rahulxdagar/SnapShred',
    },
  ],
  small: [
    ['Notesy', 'A notes app for iPhone, with a widget and themes.', 'https://github.com/rahulxdagar/Notesy-iOS'],
    ['BatteryPing', 'Shows the battery of your iPhone and Bluetooth devices, also on Apple Watch.', 'https://github.com/rahulxdagar/Battery-Pinger-iOS'],
  ],
};
