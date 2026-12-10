// Plain-English definitions, written in our own words. No implementation-guide text.
export interface Term { slug: string; term: string; full?: string; def: string }

export const glossary: Term[] = [
  { slug: '834', term: '834', full: 'Benefit Enrollment and Maintenance', def: 'The file a plan sponsor (an employer, union, state agency or Marketplace) sends a health plan to add, change or end members\' coverage.' },
  { slug: '270-271', term: '270/271', full: 'Eligibility inquiry and response', def: 'A provider asks whether a person is covered on a date (270); the payer answers with status and benefits (271). The answer reflects the payer\'s records at that moment.' },
  { slug: '278', term: '278', full: 'Health care services review', def: 'The request for, and the answer to, a prior authorization or referral.' },
  { slug: '837', term: '837', full: 'Health care claim', def: 'The electronic claim. It comes in professional, institutional and dental versions.' },
  { slug: '276-277', term: '276/277', full: 'Claim status inquiry and response', def: 'A provider asks where a claim stands (276); the payer answers (277).' },
  { slug: '277ca', term: '277CA', full: 'Claim acknowledgment', def: 'The reply that says, claim by claim, whether each claim was accepted into adjudication or returned before review.' },
  { slug: '835', term: '835', full: 'Health care claim payment/advice', def: 'The electronic remittance: what the payer decided on each claim, how much it paid, and why any amount was not paid.' },
  { slug: '999', term: '999', full: 'Implementation acknowledgment', def: 'A reply that says whether a transaction set passed format and implementation-guide checks. It does not mean any member was loaded or any claim accepted.' },
  { slug: 'ta1', term: 'TA1', full: 'Interchange acknowledgment', def: 'A reply about the outer envelope of a file: whether it could be read and its control information was valid. Often sent only when requested or when there is an error.' },
  { slug: 'adjudication', term: 'Adjudication', def: 'The payer\'s review of a claim against coverage, provider contract, approvals, benefits and pricing, ending in a decision to pay, deny or adjust.' },
  { slug: 'rejection', term: 'Rejection', def: 'A claim returned before adjudication because it could not be processed, such as a member who cannot be found. It is corrected and sent again, not appealed.' },
  { slug: 'denial', term: 'Denial', def: 'A decision, after review, not to pay all or part of a claim. It is challenged through the plan\'s reconsideration or appeal route.' },
  { slug: 'remittance', term: 'Remittance', def: 'The payer\'s explanation of payment to the provider, electronic (835) or on paper. One remittance can cover many claims.' },
  { slug: 'eob', term: 'EOB', full: 'Explanation of benefits', def: 'The payer\'s statement to the member about how a claim was processed. It is not a bill.' },
  { slug: 'allowed-amount', term: 'Allowed amount', def: 'The most the plan recognizes for a service, usually set by the provider\'s contract. A network provider writes off the difference between its charge and this amount.' },
  { slug: 'deductible', term: 'Deductible', def: 'The amount the member pays each year before the plan starts sharing costs for most services.' },
  { slug: 'coinsurance', term: 'Coinsurance', def: 'The member\'s percentage share of the allowed amount after the deductible, such as 20%.' },
  { slug: 'prior-authorization', term: 'Prior authorization', def: 'The plan\'s approval, before a service, that it meets the plan\'s rules. An approval usually names the member, service, dates and provider, and is not a promise to pay.' },
  { slug: 'exception-report', term: 'Exception report', def: 'The payer\'s list of records it could not load or process automatically, with the reason each was held.' },
  { slug: 'plan-sponsor', term: 'Plan sponsor', def: 'The organization that offers the coverage and sends enrollment, such as an employer.' },
  { slug: 'clearinghouse', term: 'Clearinghouse', def: 'A company that routes, checks and sometimes converts transactions between providers and payers.' },
  { slug: 'companion-guide', term: 'Companion guide', def: 'A trading partner\'s own document saying how it uses a standard transaction: which options, values and connections it expects.' },
  { slug: 'retro-termination', term: 'Retroactive termination', def: 'Coverage ended as of a date in the past. Claims already paid for services after that date may be reviewed and recovered, subject to the rules that apply.' },
  { slug: 'provider-level-adjustment', term: 'Provider-level adjustment', def: 'An amount added to or taken from a payment that is not tied to one claim on that remittance, such as recovering an earlier overpayment or paying interest.' },
  { slug: 'eft', term: 'EFT', full: 'Electronic funds transfer', def: 'The bank deposit that pays the provider. It travels separately from the 835 and is matched to it by a trace number.' },
  { slug: 'appeal', term: 'Appeal', def: 'A formal request to change a decision, made by a member or a provider within a deadline and with evidence.' },
];

export const bySlug = Object.fromEntries(glossary.map((t) => [t.slug, t]));
