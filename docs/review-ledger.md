# Review ledger

Each finding the review gate made that the automated gates missed, and the cheapest layer that should have caught it. A finding kind that appears twice is a leak: fix that layer before shipping more.

| PR | Finding | Cheapest layer that should have caught it |
| --- | --- | --- |
| #13 | The PR claimed the notice is hidden in the admin preview frame, but no test covered it. | Worker self-proof: break the code behind every claim and show a named test failing before review. |
| #13 | The fixed notice could cover keyboard focus on phones (WCAG 2.2 SC 2.4.11). | E2E test: tab through the page and assert that no focused element sits under a fixed overlay. Now in `e2e/site.spec.ts`. |
