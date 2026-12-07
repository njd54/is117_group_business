# Plan

**CampusFuel · IS117-007 Group Business Plan**

**Status** — Proposed for Nicholas and Abhinav’s approval. Prototype work, test results, and plan peer review are pending.

## Business and audience

CampusFuel is a fictional café concept for college students. The primary task is to check menu prices and review a demo pickup order between classes. A separate Café & Study section helps students planning a longer break understand which amenities are proposed or unknown. Alex, the between-class buyer, and the study-break planner are fictional audience hypotheses.

The Starbucks scheduling example supports exploring pickup-time selection. Dunkin’ customization supports showing options and price changes. Panera’s amenity information supports publishing availability limits. These observations inform design choices. Student preferences and service performance still need evidence. See the [group research](group-research.md) and [Nicholas’s research](njd54-research.md). The review and device checks below carry forward [Abhinav’s feedback in Issue #1](https://github.com/njd54/is117_group_business/issues/1#issuecomment-7011649217).

## Two versions, one pickup task

Give both versions the same task prompt: “You’re Alex and have a short break between classes. Choose one $4.00 iced latte with the $1.00 oat milk option, select 12:20 p.m. demo pickup, review the order, and save the demo receipt.” The expected total is $5.00, with no demo tax or fee. Use the same menu, prices, options, slots, café content, review and receipt fields, and demo wording in both versions.

| Version | Proposed path | Hypothesis to test |
| --- | --- | --- |
| A · Menu-first | Browse categorized menu cards with visible prices, open the latte options, add the drink, choose pickup, review, then save the demo receipt. | Browsing helps Alex compare items and understand the price before choosing. |
| B · Compact quick-order | Use a compact item, option, quantity and pickup form with a live total, then open the same review and save the demo receipt. | Fewer navigation transitions may shorten Alex’s task while preserving order accuracy and clarity. |

## Brand and prototype approach

Use the proposed **Everyperson** archetype with a friendly, practical voice and a modernist layout. Use forest green for primary actions and cream for the background, with simple typography, consistent spacing, and visible labels and focus states. Check color contrast in the prototype. Label example prices and slots, use “Save demo receipt” for confirmation, and offer a free study-break checklist without signup. Keep claims specific to what readers can inspect. Avoid artificial scarcity, testimonials, and unsupported claims about savings, speed, or amenities.

Build two entry views around shared semantic HTML patterns, one CSS stylesheet, and shared JavaScript for the catalog, pricing, validation, pickup options, review, and receipt. Calculate prices in integer cents. Keep the cart in memory and save the last confirmed receipt as a namespaced CampusFuel record in browser localStorage. Save only demo item, option, quantity, total and pickup slot. Provide a clear-receipt control and a readable message if storage is unavailable. Use a static prototype with no checkout service, real payments, fulfillment, personal-data inputs, or analytics. This milestone delivers the plan.

## Five measurable user stories

| # | User story | Acceptance check in A and B |
| --- | --- | --- |
| 1 | As Alex, I want to find a drink and see its price before selecting it so I can budget for my break. | Find the iced latte and identify its $4.00 example base price before adding it. The $1.00 oat milk price is visible before choosing it. |
| 2 | As Alex, I want to change options and quantity so I can verify the cost. | Select oat milk and verify $5.00 for one. Increase to two and verify $10.00, then return to one and verify $5.00. The item, option and quantity match the summary throughout. |
| 3 | As Alex, I want to review my pickup choices before confirming so I can fix errors. | Try to proceed without a pickup slot and verify that review or submission is blocked with a clear message. Choose 12:20 p.m. and verify the review shows one iced latte, oat milk, $5.00 and the same demo slot. Edit the slot, verify the updated review, then restore 12:20 p.m. before confirming. |
| 4 | As Alex, I want to reopen my receipt so I can check what I confirmed. | Verify the receipt matches the reviewed order and is labeled as a simulation. Reload and reopen the same-origin page in the same browser profile and verify the last receipt persists. Clear it, reload, and verify it is gone. |
| 5 | As a study-break planner, I want to know which café amenities I can rely on. | Find Café & Study from either entry view. Identify study seating as proposed and hours and Wi-Fi availability as unknown. Without prompting, explain that the demo offers no seat reservation or Wi-Fi guarantee. |

## Verification and A/B comparison

- Run all five checks in both versions at 375 px and 1280 px. Verify readable prices and status labels, usable controls, and no horizontal scrolling.
- Complete both flows with Tab, Shift+Tab, Enter, Space, and arrow keys where supported. Check visible focus, logical order, no traps, and focus placement after validation and navigation.
- Inspect browser storage and network activity after confirmation. Verify the receipt contains only the documented demo fields, clearing removes the record, and no order data is transmitted. Check the unavailable-storage message.
- Open the README Plan anchor, both research links, the Issue #1 feedback link, and each prototype’s ordering, receipt and café routes when available. Record broken destinations and retest after fixes.
- Recruit consenting peers to try both versions on the same device and viewport. Reset the cart and receipt between runs, use the same prompt and no coaching, and alternate A-first and B-first across participants. Start timing when the entry view is ready and the participant begins, and stop when the correct receipt appears. Record anonymous run ID, version order, viewport, seconds, completion, errors and assistance. Keep unsuccessful runs in the completion counts and report median time among successful runs for each version with sample sizes. Report order effects and sample limitations. Favor a faster design only if it maintains completion, correct orders and clear demo status.
- Record actual outcomes with date, browser, version or commit, expected versus observed behavior, and an evidence link where available. All prototype results and timings are pending.

## Proposed ownership and cross-review

| Member | Proposed ownership | Cross-review |
| --- | --- | --- |
| Nicholas Duarte ([njd54](https://github.com/njd54)) | A menu-first HTML, shared JavaScript, integration and accessibility. | Review B’s flow, responsive CSS, and café status wording against the research and acceptance checks. |
| Abhinav Anipeddi ([aka223-ui](https://github.com/aka223-ui)) | B compact quick-order HTML, shared CSS, café content and functional testing. | Review A’s flow and shared pricing, pickup validation and receipt behavior. |

First, each teammate should approve the scope, brand and role split in their own GitHub comment or request changes. Then each should review the other’s proposed work against a named story and a research observation. When a prototype exists, each reviewer should run at least one acceptance check on the other’s version and file actionable feedback in a GitHub issue or PR review from their own account. Include the version, steps, expected and observed behavior, and evidence where available. The owner records whether to accept, revise, defer, or decline with a reason and links the resulting commit if applicable. The reviewer repeats the check and records the outcome before closing the feedback. Issue #1 documents earlier research feedback. Plan approval and cross-review are pending.

## AI decision evaluation

ChatGPT helped draft the shared scenario, compare the two layouts, and turn the research and review feedback into acceptance checks. The proposed decision is to compare the entry layouts with the same data and checkout steps, which makes navigation differences easier to evaluate. The timing advantage of B and browsing advantage of A are hypotheses. The team should trace pickup, customization and amenity choices to the research, verify the sample arithmetic and privacy scope, and record which suggestions it accepts, revises or rejects with reasons. Use peer observations and the A/B results to revisit the decision. Team evaluation is pending.
