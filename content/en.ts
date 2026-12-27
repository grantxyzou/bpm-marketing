// All marketing copy lives here so a zh-CN file can sit beside it later.
// Voice: docs/app-overview.md §6. Plain, warm, no invented numbers, no emoji.

export type Hue = 'green' | 'amber' | 'blue' | 'violet' | 'orange';

export const WEEK = [
  {
    step: '01',
    title: 'Sign-ups open',
    screen: '/media/screens/home-signup.webp',
    clip: '/media/week/step-1',
    alt: 'BPM Home screen with the session time, venue and a Sign up button',
    body: 'Your organiser opens the week. You see the time, the place and the cost per person, plus a nudge if you’ve turned notifications on.',
  },
  {
    step: '02',
    title: 'Tap Join',
    screen: '/media/screens/roster-waitlist.webp',
    clip: '/media/week/step-2',
    alt: 'BPM roster with numbered players and a waitlist below',
    body: 'You get a numbered spot on the roster. If it’s full, you’re on the waitlist, in order, and you can see exactly where you stand.',
  },
  {
    step: '03',
    title: 'Play',
    screen: '/media/screens/balance.webp',
    clip: '/media/week/step-3',
    alt: 'BPM sign-up confirmation with a link to cancel your spot',
    body: 'Can’t make it after all? Cancel your own spot and the next person on the waitlist moves up.',
  },
  {
    step: '04',
    title: 'Send the bill',
    screen: '/media/screens/admin-send-the-bill.webp',
    clip: '/media/week/step-4',
    alt: 'BPM balance showing a $15 share and an I’ve sent it button being tapped',
    body: 'Court and shuttles are split across whoever played. You see your share, pay your organiser the way you already do, and tap “I’ve sent it”.',
  },
] as const;

export type FeatureArea = {
  id: string;
  hue: Hue;
  label: string;
  title: string;
  body: string;
  points: string[];
  screen: string;
  screenAlt: string;
};

export const FEATURE_AREAS: FeatureArea[] = [
  {
    id: 'sign-ups',
    hue: 'green',
    label: 'Sign-ups',
    title: 'Am I in this week? One look.',
    body: 'The Home screen answers the three questions people actually open the app for: when and where, am I in, and what do I owe.',
    points: [
      'One-tap Join with a numbered roster',
      'A real waitlist, in order. When a spot opens, the next person gets it',
      'Cancel your own spot, with a heads-up if it’s late',
      'Bring a guest, if your club allows it. Their share goes on your bill',
      'Announcements with the cost per person right there',
    ],
    screen: '/media/screens/home-signup.webp',
    screenAlt: 'BPM Home screen showing the session time, venue, announcement and a Join button',
  },
  {
    id: 'money',
    hue: 'green',
    label: 'Money',
    title: 'Settling up without the awkward message.',
    body: 'Organisers split the court and shuttles across whoever played, then send the bill. Players see their share and pay it by e-transfer or, where the club has turned it on, by card. Nobody has to keep a spreadsheet.',
    points: [
      'Cost per person worked out from court and shuttle costs',
      'Pay by Visa or Mastercard into the club’s own Stripe account, or e-transfer as before',
      'Your balance and past receipts in one place',
      'A ledger for organisers, so the numbers add up',
      'Store credit and credit codes',
    ],
    screen: '/media/screens/balance.webp',
    screenAlt: 'BPM balance card showing what a player owes and an “I’ve sent it” button',
  },
  {
    id: 'stringing',
    hue: 'amber',
    label: 'Stringing',
    title: 'Restrings, without the back-and-forth.',
    body: 'If someone in your club strings rackets, players can ask for a restring, pick a string and tension, and follow the job until it’s ready. A club with no stringer can switch the whole thing off.',
    points: [
      'A strings map of repulsion, control, sound, shock and durability, with the strings that suit your racket picked out',
      'Tension picked with a guide, not a guess',
      'A different string on the crosses if you like, in the colour you want',
      'The stringer gets a job queue, an inventory that says when to reorder, and earnings by month',
      'Jobs for walk-ups who aren’t in the club',
      'A finished restring can be paid by card, with the rest of what you owe',
    ],
    screen: '/media/screens/stringing.webp',
    screenAlt: 'BPM Stringing tab with a restring request, string choice and tension',
  },
  {
    id: 'stats',
    hue: 'blue',
    label: 'Stats & learning',
    title: 'A record of your game, not a scoreboard.',
    body: 'Log games, see your record and who you play with most, and pick up one focus a week with drills to match. Progress is measured against your own past, never ranked against your friends.',
    points: [
      'Game log and your own record',
      'Keep score by calling it out loud. A preview, in a browser with a microphone',
      'Kudos to the people you played with',
      'A weekly focus with drills',
      'Club comparison is opt-in, and private by default',
      'BPM Replay: each December, your year on court as a story you can share',
    ],
    screen: '/media/screens/stats-play.webp',
    screenAlt: 'BPM Stats tab showing a player’s game record and the people they play with',
  },
  {
    id: 'gear',
    hue: 'blue',
    label: 'Gear',
    title: 'Know your racket.',
    body: 'Add your racket and strings, and BPM tells you how the set-up fits the way you play, what string pairs well with it, and what to look at next.',
    points: ['Racket and string set-up', 'Fit profile and string pairing', 'Your racket in 3D, and a card you can share'],
    screen: '/media/screens/stats-gear.webp',
    screenAlt: 'BPM Gear screen with a racket set-up and string pairing',
  },
  {
    id: 'organisers',
    hue: 'orange',
    label: 'For organisers',
    title: 'The twenty-minute job, made smaller.',
    body: 'Everything the person running the session does each week, in one place: the session, who gets in, the waitlist, shuttles, costs and announcements.',
    points: [
      'Set the session, open and close sign-ups, skip a week',
      'One club link and QR poster to share. Nobody gets in until you say yes',
      'Shuttle stock and how long it will last',
      'Payment reminders that send themselves, if you turn them on',
    ],
    screen: '/media/screens/admin-command-center.webp',
    screenAlt: 'BPM organiser console showing the next session, invite list and cost controls',
  },
];

export const DETAILS = [
  { title: 'Widgets', body: 'Join or undo from your home screen, and see what you owe on the app icon.' },
  { title: 'Notifications', body: 'When sign-ups open, when you move up from the waitlist and when your racket is ready. In the language you read the app in.' },
  { title: 'English and 简体中文', body: 'The whole app works in both. Switch any time from your profile.' },
  { title: 'Light and dark', body: 'Follows your phone, and stays readable under bright gym lights.' },
  { title: 'Sign in your way', body: 'Apple, Google or a code sent to your email, and a PIN if you’d rather. One account across every club you play with.' },
  { title: 'Yours to delete', body: 'Delete your account from the app once you’re settled up. No email needed.' },
] as const;

export const FAQ = [
  {
    id: 'price',
    q: 'How much does it cost?',
    a: 'Nothing while BPM is in beta, and that includes the stringing tools, which are free for a limited time. Later BPM may offer paid options, such as a subscription or one-time purchases. Anything like that will be announced in the app first, and nothing you’ve already done becomes payable after the fact.',
  },
  {
    id: 'payments',
    q: 'Can players pay by card?',
    a: 'Yes, if their club turns it on, with Visa or Mastercard. A card payment, for a session or a restring, goes straight to the club’s own Stripe account; BPM never holds anyone’s money. A club can pass on a card fee of up to 2.4% on credit cards, and you see it before you pay. E-transfer stays free and works the way it always has, and every payment shows up in the club’s records either way. Some clubs add a small organiser fee to each player’s share for their time; it’s set by the club, shown on the receipt, and goes to the club, not BPM.',
  },
  {
    id: 'who',
    q: 'Who is it for?',
    a: 'Casual clubs: friends and regulars who book a few courts once a week and split the cost. It isn’t a league manager or a court-booking platform.',
  },
  {
    id: 'start',
    q: 'Can I start a club for my own group?',
    a: 'Yes. Install the app, create an account, name your club and share its link. You become its organiser, and your club’s data is kept separate from every other club’s.',
  },
  {
    id: 'join',
    q: 'How do players join?',
    a: 'Scan the club’s QR code or open its link, sign in with Apple, Google or a code sent to your email, and ask to join. An organiser lets you in, and you hear back by email. Nobody gets into a club without an organiser’s yes.',
  },
  {
    id: 'devices',
    q: 'What does it run on?',
    a: 'iPhone and Android, both in beta right now, and any modern browser. It’s the same account everywhere.',
  },
  {
    id: 'android',
    q: 'The Android link says I don’t have access.',
    a: 'The Android beta is invite-only for now. Ask your organiser to add you, or use BPM in your browser in the meantime. Everything works there too.',
  },
  {
    id: 'language',
    q: 'Does it work in Chinese?',
    a: 'Yes. The app is fully bilingual in English and Simplified Chinese, and each person picks their own language.',
  },
  {
    id: 'data',
    q: 'What happens to my data?',
    a: 'The privacy policy spells out what is stored, why, and who processes it. You can delete your account from inside the app once you’ve paid anything you owe.',
  },
] as const;
