/**
 * "What happens next", on the sign-up page and the page shown after it.
 * A free trial gets its own steps, with nothing about fees or paying.
 */
export const nextSteps: [title: string, text: string][] = [
  ['Our coaches review it', 'They check availability and the best group for the player.'],
  ['You get an email', 'Usually within two working days: your group, term dates and how to pay.'],
  [
    'Pay before the session or free trial',
    'Your place is confirmed once the fee is paid, or confirmed by us for a free trial.',
  ],
  ['Turn up and play', 'Court shoes, water bottle, racket if you have one.'],
];

export const trialSteps: [title: string, text: string][] = [
  ['Our coaches review it', 'They check availability and the best group for the player.'],
  ['We confirm your free trial by email', 'Usually within two working days: your group, and the day and time to come.'],
  ['Turn up and play', 'Court shoes, water bottle, racket if you have one.'],
];

/** Tells the "received" page that a free trial was asked for. */
export const trialFlag = 'bapn-free-trial';
