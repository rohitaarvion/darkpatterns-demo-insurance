# darkpatterns-demo-insurance

A deliberately **non-compliant** sample motor-insurance checkout, used as a test input for
dark-pattern analysis. It is a plain static site (`index.html`, `styles.css`, `script.js`) so
the source can be scanned directly.

> Fictional brand and figures. This is a reference of what NOT to build.

## Dark patterns intentionally present

| CCPA pattern | Where in the code |
|---|---|
| Interface interference | add-on `<input type="checkbox" ... checked>` (Zero Dep, Engine Protect, RSA) |
| Drip pricing | `₹8,999` headline; GST + add-ons in `.hidden-until-checkout` rows |
| Basket sneaking | "Owner Personal Accident (added for you)" forced into the total in `script.js` |
| False urgency | resetting countdown + "Only 2 policies left" (`#urgency`, `fakeCountdown`) |
| Confirm shaming | decline button: "No, I don't care about my family's safety" |
| Disguised advertisement | unlabelled "#1 Recommended for you" placement |
| SaaS billing | auto-renew checkbox `checked` by default |
| Subscription trap | cancellation only via helpline, buried in `.micro` |
| Nagging | dismiss-and-reappear add-on prompt (`#nag`) |

## Run

Just open `index.html`, or:

```bash
python3 -m http.server 8080   # then visit http://localhost:8080
```
