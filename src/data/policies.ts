/**
 * BAPN Badminton Academy — Terms of Engagement & Player Agreement.
 * Transcribed from the document BAPN supplied (October 2026 draft, effective
 * 1 January 2027). The wording is BAPN's; this site formats it, it doesn't
 * write it. Change the words here only when BAPN changes the document.
 */

export const policyMeta = {
  title: 'BAPN Badminton Academy — Terms of Engagement & Player Agreement',
  effective: 'Effective from 1 January 2027 to 31 December 2027',
  /** Same dates, for use mid-sentence. */
  effectiveInline: 'effective from 1 January 2027 to 31 December 2027',
  applies:
    'Applies to all players, parents and guardians participating in BAPN Badminton Academy training, events and activities.',
  privacyContact: { name: 'Willie Chen', email: 'info@bapn.co.nz' },
};

export type Section = { n: number; title: string; items: string[] };

export const sections: Section[] = [
  {
    n: 1,
    title: 'Purpose',
    items: [
      'These Terms of Engagement outline the expectations, responsibilities and conditions under which players train with the BAPN Badminton Academy ("BAPN"). They ensure a safe, respectful and enjoyable environment for all participants.',
    ],
  },
  {
    n: 2,
    title: 'Registration & fees',
    items: [
      'All players must complete a registration form and agree to these terms prior to attending training.',
      'Fees are payable per term or under an approved membership plan.',
      'Full payment is due before the first training session of each term, unless otherwise arranged in writing.',
      'Payments can be made via bank transfer, cash or approved payment plan.',
      'Late or unpaid fees may result in suspension of training privileges.',
    ],
  },
  {
    n: 3,
    title: 'Refunds & cancellations',
    items: [
      'Due to limited availability and fairness to all players who may have missed out, term fees are non-refundable once training has commenced, except in exceptional circumstances (e.g. injury with a medical certificate).',
      'Missed sessions due to illness, travel or personal reasons are non-refundable and non-transferable.',
      'If BAPN cancels a session (e.g. coach illness, facility issue), a make-up session or credit will be offered where possible.',
      'New enrolments may be cancelled for a full refund within 48 hours of registering, or before the first scheduled session (whichever is sooner), provided no session has been attended.',
      'If BAPN permanently discontinues a term or programme a player is enrolled in, a pro-rata refund will be provided for any sessions not yet delivered.',
      'Approved refunds will be processed within 10 business days, using the same method the original payment was made by, or a method agreed by both parties.',
    ],
  },
  {
    n: 4,
    title: 'Training conduct',
    items: [
      'Players are expected to show respect, punctuality and a positive attitude at all times.',
      'Players must wear appropriate badminton attire, including non-marking court shoes.',
      "Coaches' instructions must be followed for safety and learning purposes.",
      'Disruptive or disrespectful behaviour may result in suspension or removal from the programme.',
      'Parents and spectators are welcome but should avoid sideline coaching or interference during sessions.',
    ],
  },
  {
    n: 5,
    title: 'Safety & injury',
    items: [
      'Players participate at their own risk and must disclose any medical conditions that may affect training.',
      'Badminton and physical training carry an inherent risk of injury. By signing this agreement, the player (or parent/guardian) acknowledges this inherent risk and agrees that, to the extent permitted under the Consumer Guarantees Act 1993 (including section 43, which allows this for risks inherent in a recreational activity, where the exclusion is clearly communicated and fair and reasonable), BAPN and its coaches will not be liable for injury, loss or damage arising from that inherent risk, provided BAPN has taken all reasonable care.',
      'All players should warm up properly and follow safety instructions.',
      'In case of emergency, BAPN staff may seek medical treatment for the player if a parent/guardian is not present.',
    ],
  },
  {
    n: 6,
    title: 'Use of facilities & equipment',
    items: [
      'Players and parents agree to treat the venue and equipment with care.',
      'Any damage caused intentionally or through negligence may incur repair or replacement costs.',
    ],
  },
  {
    n: 7,
    title: 'Media & photography',
    items: [
      'Photos or videos may be taken for training review and promotional purposes (social media, website, newsletters).',
      'Consent is opt-in: images or video of a player will only be used publicly if the consent box on the signature page is ticked. This can be withdrawn at any time by notifying BAPN in writing.',
    ],
  },
  {
    n: 8,
    title: 'Communication',
    items: [
      'Official updates will be sent via email, message groups, or the BAPN website and social media.',
      'It is the responsibility of players and parents to check communications for updates, cancellations or schedule changes.',
    ],
  },
  {
    n: 9,
    title: 'Code of conduct',
    items: [
      'All participants agree to show respect for coaches, teammates, opponents and officials.',
      'All participants agree to refrain from bullying, abusive language or unsportsmanlike behaviour.',
      'All participants agree to represent BAPN positively in all events and competitions.',
    ],
  },
  {
    n: 10,
    title: 'Liability & insurance',
    items: [
      'BAPN holds public liability insurance; however, players are encouraged to have personal accident cover.',
      'BAPN is not liable for personal property lost or stolen at the venue.',
      'Personal injury claims in New Zealand are generally covered under the Accident Compensation Act 2001 (ACC) rather than through the courts; this agreement does not affect any entitlement a player may have under that Act.',
    ],
  },
  {
    n: 11,
    title: 'Coaching staff & contractors',
    items: [
      'BAPN engages a mix of head coaches and independent assistant coaches (contractors) to deliver training sessions.',
      'All assistant coaches are assessed, properly trained and approved by BAPN to maintain consistent coaching standards.',
      'These assistant coaches operate as independent contractors, not employees of BAPN. While they follow BAPN training guidelines, they are responsible for their own business and insurance arrangements.',
      'Players and parents should direct any programme, payment or scheduling matters to BAPN management, not individual assistant coaches.',
    ],
  },
  {
    n: 12,
    title: 'Confidentiality & privacy',
    items: [
      'BAPN collects and holds personal information in accordance with the Privacy Act 2020 (New Zealand) and, for health information, the Health Information Privacy Code 2020.',
      'BAPN collects and stores personal information such as player names, contact details, emergency information and relevant health details for the purpose of managing training, safety and communication.',
      "Providing this information is voluntary, but BAPN cannot enrol a player or guarantee their safety during training without it (in particular, emergency contact and relevant health/medical details); declining to provide it may mean BAPN is unable to accept or continue the enrolment.",
      'Information will only be shared with authorised BAPN staff or contractors when required for training, safety or administrative purposes, and will not be disclosed to other third parties without consent, unless required by law.',
      "Some personal information may be processed or stored by service providers located overseas (for example, website, booking, payment or accounting software providers). Where this occurs, BAPN takes reasonable steps to ensure that information is protected to a standard comparable to the Privacy Act 2020, consistent with the Act's requirements for disclosing information outside New Zealand.",
      'Personal information is retained only for as long as needed for the purposes it was collected for: generally for the period a player is enrolled with BAPN, plus a further period afterwards where BAPN is required to keep records for legal, insurance or tax purposes (currently up to 7 years). Information no longer needed is securely deleted or destroyed.',
      "Players and parents have the right to access and request correction of their personal information held by BAPN. Requests, and any other privacy queries or complaints, can be directed to BAPN's privacy contact (below).",
      'BAPN takes reasonable steps to protect all data from loss, misuse or unauthorised access. If a privacy breach occurs that poses a risk of serious harm, BAPN will notify affected individuals and the Office of the Privacy Commissioner as required by the Privacy Act 2020. If you have a privacy concern BAPN has not resolved to your satisfaction, you may also contact the Office of the Privacy Commissioner (privacy.org.nz).',
      'All information including but not limited to training materials, session plans, videos, feedback and resources provided by BAPN is confidential and for personal use only. These must not be copied, distributed or shared outside the academy without written consent from BAPN management.',
      'If any confidential or proprietary information belonging to BAPN is shared, copied or disclosed without authorisation, BAPN reserves the right to pursue appropriate legal action, including but not limited to seeking damages, injunctions and recovery of costs, under the Privacy Act 2020, the Copyright Act 1994 or other applicable New Zealand laws.',
    ],
  },
  {
    n: 13,
    title: 'Termination',
    items: [
      "BAPN may suspend or terminate a player's participation immediately for serious or repeated breach of the Code of Conduct, non-payment of fees, or conduct that endangers the safety of others.",
      'A player or parent/guardian may end their enrolment at any time by giving written notice to BAPN; any refund is assessed under Section 3 (Refunds & Cancellations).',
    ],
  },
  {
    n: 14,
    title: 'Governing law & disputes',
    items: [
      'This agreement is governed by the laws of New Zealand. Any concern or dispute should first be raised directly with BAPN management so it can be resolved informally wherever possible.',
    ],
  },
  {
    n: 15,
    title: 'Agreement',
    items: [
      'By signing the player agreement, the player (and parent/guardian if under 18) confirms that they have read, understood and agree to these Terms of Engagement, including the inherent-risk acknowledgement in Section 5.',
    ],
  },
  {
    n: 16,
    title: 'Friends Referral Programme',
    items: [
      'Refer a friend who is new to BAPN and you both receive $30 off your training.',
      'The referred person must be new to BAPN and must not have joined any group before.',
      'Each existing BAPN player is allowed one referral credit per term.',
      "The referred player receives a $30 credit on their first term. Once the referred player has completed their first term, the referrer receives a $30 credit on the referrer's next term.",
      'Credits received are non-refundable, non-transferable and cannot be converted to cash equivalents.',
      'BAPN reserves the right to reject any referral.',
      'All other BAPN policies apply.',
    ],
  },
];

export const bySection = (n: number) => sections.find((s) => s.n === n)!;
