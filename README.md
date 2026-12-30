# UPI Scam Shield

**Pre-event research prototype · v1.2**

A browser-based checker for suspicious messages in English, Hindi and Hinglish. It compares the payment action someone asks for with what the user expects. If someone expects a refund but selects an outgoing debit, the demo pauses even when the payment note is neutral.

This reference implementation predates Goa Buildathon ’27. It is not an entry built during the official sprint. The [event code of conduct](https://www.goabuilds.com/coc) requires judged work to be built during the event. No sponsorship, partnership or endorsement is claimed.

## Run the demo

Open [site/index.html](site/index.html) from a local copy in a modern browser. No server, package installation or API key is needed.

1. Try the electricity example and switch the warning language to Hindi.
2. Select UPI request. Replace the note with “Adjustment”, choose “To receive money” and “Pay / approve debit”, then simulate approval.
3. Compare the shop payment example. A manual verification step can open a mock review. No transaction takes place.
4. In Test lab, choose Numbered codes and inspect mistakes. Compare High risk only with High risk + caution.

Use synthetic text. Never paste real PINs, OTPs, account details or private conversations. The app works on text the user supplies. It does not monitor a phone, check an actual sender, intercept a transaction or authorise a debit. The scanner makes no network requests and stores no message history. Clipboard, browser and keyboard history remain outside its control. The Help and Deployment sections contain optional external links. A quiet result cannot establish safety.

## How the scanner works

- JavaScript normalises Unicode, recognises some disguised OTP spellings and checks for combinations of action, urgency and context. A request to redirect a payment can prompt a call to a known number. Numbered code requests get a caution because their purpose may be ambiguous.
- The logistic model uses character sequences of length three to five and 32,768 quantised weights. Its pattern score is not a calibrated probability. The score plus supporting cues can lead to caution. Specific rules and conflicts between the selected intent and action trigger high risk.
- The scanner checks up to 4,096 trimmed UTF-16 code units and prompts for review beyond that. A simple UPI link parser extracts limited cues. It does not validate a payee or authenticate a URL.
- The payment gate is a rehearsal. A host would have to provide trusted transaction fields and own the authorisation screen. Never connect the demo callback directly to payment execution.

## Build and test

Use Node.js 20 or later. No npm install is needed.

    npm run build
    npm test

The build retrains the model, assembles site/index.html and generates a separate printable site/Brief.html. Tests exercise the gate and classification logic and generate two local JSON reports. They do not transmit results.

- src/engine.js implements the current detector. src/baseline-engine.js and src/frozen-engine.js preserve the original and first revision for comparisons. All use the same features and weights.
- data/train.txt has 52 templates yielding 208 variations. data/challenge.txt and data/fresh.txt are prior development material. data/probes.txt has 18 additional diagnostic cases used to refine the first revision.
- data/audit.txt has 48 synthetic scenarios written after the first revision, with 16 per language. They were replayed after a new report of a missed numbered-code request. The 24 separate cases in data/numbered.txt came after this second update. Both sets have equal numbers of scam scenarios and legitimate controls. The original 90 reserved cases were not used for tuning and are excluded from this public bundle.
- Each row of the evaluation sets gives language, synthetic label (1 for scam), category, example and optional intent and action. Run node test/audit.js and node test/audit.js --numbered to compare the three versions and check for exact normalised overlap within the distributed material.

## Synthetic results

These counts include both high risk and caution. The same author wrote the rules and test examples. No independent field study has taken place.

| Cases flagged | Original | First revision | v1.2 |
| --- | ---: | ---: | ---: |
| Impersonation scams, retest | 0/12 | 9/12 | 9/12 |
| OTP scams, retest | 4/12 | 9/12 | 11/12 |
| False alarms, retest | 2/24 | 2/24 | 2/24 |
| New numbered code scams | 4/12 | 4/12 | 9/12 |
| False alarms, new code set | 2/12 | 2/12 | 4/12 |

High risk alone caught 9 of 24 scams on the retest and 3 of 12 on the new code set, with one false alarm in each set. All nine detected impersonation cases received cautions. On the new code set, counting both levels gave 9 correct warnings among 13 warnings (69.2% precision) and 9 detections among 12 scams (75% recall). Indirect requests still slip through and routine numbers can trigger warnings. These data cannot establish real-world performance.

## Credits and scope

The independent English spam baseline uses the [UCI SMS Spam Collection](https://archive.ics.uci.edu/dataset/228/sms%2Bspam%2Bcollection) by Almeida and Hidalgo, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Only aggregate counts and the evaluation script are included. Run node baseline.js with a local path to the raw SMSSpamCollection file if you already have it. Spam classification and UPI fraud detection are different tasks.

Inter is bundled under the SIL Open Font License in src/LICENSE.txt. The Deployment section credits the official fraud guidance used to design the examples. Its pilot, integration and latency targets remain proposals.
