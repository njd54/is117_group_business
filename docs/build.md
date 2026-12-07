# Build A/B

**CampusFuel · IS117-007 Group Business · Review 3**

Alex has a short break between classes. In both versions, Alex chooses one iced latte with oat milk, selects demo pickup at 12:20 p.m., reviews the $5.00 total, and saves a demo receipt. The receipt can be reopened after reload in the same browser and cleared from the receipt section.

- [A · Menu-first](https://njd54.github.io/is117_group_business/a.html)
- [B · Compact quick-order](https://njd54.github.io/is117_group_business/b.html)
- [Repository](https://github.com/njd54/is117_group_business) · [Plan](plan.md#plan)

## Setup

The two entry pages use the same catalog, stylesheet, order logic and receipt storage. Deploy the repository’s `main` branch from the `/docs` folder in GitHub Pages. The prototype is plain HTML, CSS and JavaScript. For local testing, serve `docs` over HTTP and open `index.html`. For example, with Python installed, run `python -m http.server 8000 --directory docs` from the repository root and visit `http://localhost:8000`. Example prices and slots are fictional. The browser stores only the last demo receipt and sends no order information.

## Contributions and cross-checks

| Teammate | Documented contribution | Build ownership and cross-check to confirm |
| --- | --- | --- |
| Nicholas Duarte ([njd54](https://github.com/njd54)) | Researched scheduled pickup and customization and defined Alex’s ordering task. [Research](njd54-research.md) | A, shared JavaScript, integration and accessibility. Review B’s layout and café copy. |
| Abhinav Anipeddi ([aka223-ui](https://github.com/aka223-ui)) | Researched café amenities and gave feedback on the ordering sequence and viewport checks. [Group research](group-research.md) · [Issue #1 feedback](https://github.com/njd54/is117_group_business/issues/1#issuecomment-7011649217) | B, shared CSS, café content and functional testing. Review A’s pricing, validation and receipt behavior. |

The initial prototype was prepared with Codex assistance. Each teammate should add their actual build contribution, evidence link, and cross-check result after reviewing the other version.

## Checks and launch choice

**Local checks (December 7, 2026).** A JavaScript harness exercised both versions’ example prices, quantity changes, review and edits, receipt fields, restoration from retained test storage, clearing, and storage failure handling. Both passed. Relative HTML assets, navigation destinations, and fragment targets resolved. The harness simulated the DOM and storage, so actual browser reload, the mobile and desktop layouts, keyboard operation, and network requests still need a browser check.

**Browser checklist.** In each live version, run the order at 375 px and 1280 px. Try to continue with the pickup slot blank, then place the demo order and reload in the same browser. Confirm that the saved details match, clear the receipt, and reload again. Use the keyboard to complete the flow and check the focus order and visibility. Check the Café & Study wording and the links, and use browser developer tools to verify that no order data leaves the browser.

Published-route verification, teammate cross-checks, and the outside-student comparison are pending.

**Provisional launch choice — B.** The drink, option, quantity and pickup fields are grouped in one view, which fits Alex’s short break and known order. A shows descriptions and prices together for customers who want to browse first. Revisit the choice after observing an outside student. Accurate totals, pickup review and clear demo status matter more than a time advantage.

## Outside-student review

Ask a student outside the team to use both versions without coaching. Read the same prompt each time: “Choose one iced latte with oat milk, select demo pickup at 12:20 p.m., review the order, and save the demo receipt.” Clear the previous receipt before the second run. Use a stopwatch from the start of the task to the correct receipt. Record the version order, device or viewport, completion, time, errors, understanding of demo status and a GitHub feedback link. Use an anonymous run label in the public record.

**Current status — Pending.** Add the actual request and result when a student has been asked and tested. Record the team’s decision and reason on each actionable comment, link the change to its issue or PR, and ask the reviewer to retry before closing it.
