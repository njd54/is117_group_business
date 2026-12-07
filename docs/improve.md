# Improve

**CampusFuel · IS117-007 Group Business · Review 4**

**Status** — Baseline review requested in Issue #3 and an initial comment received. Specific observations, a feedback-driven revision, and a same-reviewer retry are pending.

## Launch candidate and setup

Choose **B · Compact quick-order** for the initial review. Alex knows what drink to get between classes, and B groups the drink, milk, quantity, and pickup controls in one form before the shared review. That is the design rationale. The outside-classmate observation will inform the final launch decision.

- [A · Menu-first](https://njd54.github.io/is117_group_business/a.html) · [B · Compact quick-order](https://njd54.github.io/is117_group_business/b.html)
- [Repository](https://github.com/njd54/is117_group_business) · [Build A/B and local setup](build.md#build-ab) · [Baseline commit](https://github.com/njd54/is117_group_business/commit/3238540179ab2dc9b92a535b2ef91a168c61ada7)

Use the published B link if available. If deployment is delayed, a classmate can try the original B build in person over local HTTP using the setup above. Record whether the test used Pages or the baseline checkout, with the device and browser. Start with a cleared demo receipt. The task uses fictional order data.

## Baseline peer observation

Ask a real classmate outside the team to try the following task. Read the task once, let them work without coaching, and record where they pause, backtrack, or ask for help.

> You’re Alex and have a short break between classes. Order one iced latte with oat milk for 12:20 p.m. demo pickup. Check the total and save the demo receipt. Tell us when you believe you are done.

After the task, ask the reviewer what told them they were done. Have them document what happened in a GitHub issue or comment from their own account. Capture whether they finished, where they got stuck, what they expected, and any suggestion. Record the request once sent. Use the GitHub issue link for attribution.

| Evidence | Status |
| --- | --- |
| Review request, date and channel | [GitHub Issue #3](https://github.com/njd54/is117_group_business/issues/3), opened December 7, 2026, requesting a test of B. |
| Reviewer feedback and test setup | [Outside reviewer’s comment](https://github.com/njd54/is117_group_business/issues/3#issuecomment-7493887202). Device and browser details were not recorded. |
| Observed friction and outcome | Reviewer wrote “everything works.” The comment does not describe where they paused, what confirmed completion, or whether they reopened the receipt. Issue #3 was closed before a fix or retry was recorded. |
| Team decision and reason | Pending a specific observation that can guide a meaningful change. |
| Meaningful change and linked commit or PR referencing the issue | Pending decision |
| Same reviewer’s retry and observed outcome | Pending fix |

## Change and retry

Review the reported friction together and record the decision and reason in the issue. Implement a meaningful change tied to the reviewer’s observation. Link the change to the issue in the commit or PR, and run the relevant order and regression checks. Ask the same reviewer to repeat the original prompt on the updated B build without coaching. Record what they did, whether the original barrier recurred, and their comment link. Close the issue after the retry is documented and the feedback has been resolved. If waiting on a reviewer, record the actual request and contact Professor Williams per the course instructions.

## Contributions and cross-checks

For the final demo, a separate Codex-assisted revision clarifies the pickup time when a receipt is saved or restored and tells users where to find it after reloading. JavaScript checks verified both messages in A and B with simulated browser storage. The change was identified during final-demo preparation and is documented separately from Issue #3. [Receipt code](campusfuel.js) · [Group final demo](https://njd54.github.io/is117_group_business/final.html)

| Teammate | Documented contribution | Build and cross-check evidence to add |
| --- | --- | --- |
| Nicholas Duarte ([njd54](https://github.com/njd54)) | Researched Starbucks and Dunkin’ for pickup scheduling and customization, defined Alex’s between-class ordering task, and revised the desktop and mobile acceptance checks after [Issue #1 feedback](https://github.com/njd54/is117_group_business/issues/1). Used Codex to plan both flows and prepare the shared pickup review and receipt behavior. Opened [Issue #3](https://github.com/njd54/is117_group_business/issues/3) for an outside test of B. For the final demo, used Codex to make the receipt show its pickup time and explain where to find it after reloading. [Individual research](njd54-research.md) · [Plan](plan.md#plan) · [A/B build](https://github.com/njd54/is117_group_business/commit/3238540179ab2dc9b92a535b2ef91a168c61ada7) · [Receipt revision](https://github.com/njd54/is117_group_business/commit/c9c1b2d52ff56dd6965d203cf2ce4cdba99a2012) | Codex-assisted JavaScript checks verified the save and restore messages in A and B with simulated storage. A Codex-assisted source review of Abhinav’s [Café & Study checklist](b.html#cafe) confirmed four items covering hours, seating, Wi-Fi and real pickup, with clear wording that the demo reserves no seats and books no orders. Nicholas’s hands-on browser cross-check and the outside reviewer’s retry remain pending. |
| Abhinav Anipeddi ([aka223-ui](https://github.com/aka223-ui)) | Café amenity research and feedback on the planned pickup sequence. [Group research](group-research.md) · [Prior research feedback](https://github.com/njd54/is117_group_business/issues/1#issuecomment-7011649217). December 7: Codex-assisted revision of B’s Café & Study advice into a four-step checklist with explicit seating, Wi-Fi and demo-pickup limits; not a claim of original prototype authorship. [Changed section](b.html#cafe) · [Check evidence](abhinav-checks.md). | AI-assisted static cross-check of A and B: unique IDs, local navigation and fragment targets passed; shared JavaScript syntax passed. Abhinav’s personal hands-on review of Nicholas’s pricing, validation and receipt flow is pending, as are browser layout/keyboard checks and teammate retry. See the evidence record for scope and blocked checks. |

**AI assistance** — Codex helped prepare the baseline and this review record, including the task and evidence checklist. The team will evaluate the peer’s actual feedback, choose a revision, and record how the change was checked. See [Build A/B](build.md#build-ab) for baseline checks and verification limits.
