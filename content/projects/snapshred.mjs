// Facts come from the README of github.com/rahulxdagar/SnapShred and from my skill notes.
export default {
  id: 'snapshred',
  name: 'SnapShred',
  fit: 0.224,
  when: 'Own project, September to December 2026',
  tags: ['iPhone app', 'AI on the phone', 'nothing leaves the phone', 'works with VoiceOver'],

  question: 'Which of my photos can go?',
  answer: 'Swipe right to keep, left to shred. An AI on the phone gives you a hint.',
  teaser: 'iPhone app',

  app: {
    question: 'Which of my photos can go?',
    text: 'Swipe right to keep, left to shred. Nothing is deleted until you say so.',
    l: [
      ['An AI on the phone', 'It says what each photo shows and if you still need it. No photo leaves the phone for that.'],
      ['Sorts screenshots', 'Old codes, tickets and receipts go in groups, so you can clear them in one go.'],
      ['Made for everyone', 'It works with VoiceOver, for people who can’t see the screen.'],
      ['New to me', 'I had never used Swift or SwiftUI. I learned them to build this.'],
    ],
    built: 'Swift, SwiftUI, Apple Foundation Models, Vision',
    shots: [['snapshred-welcome', 'SnapShred welcome screen', 460, 1000], ['snapshred-deck', 'A boarding pass with the hint: probably safe to shred', 460, 1000], ['snapshred-sorter', 'Screenshots sorted into groups', 460, 1000]],
    link: 'https://github.com/rahulxdagar/SnapShred',
  },

  flow: {
    items: [
      ['Look at the photo', 'Is it dark or blurry? Is there text in it? Apple’s Vision checks that first.'],
      ['Ask the model', 'A small AI on the phone says what it is: a ticket, a code, a memory. And if it can go.'],
      ['You swipe', 'The hint is only a hint. If it’s a memory, it never says “shred”.'],
      ['Empty the bin', 'Shredded photos wait in a bin. You can take them back, or delete them all in one tap.'],
    ],
  },
};
