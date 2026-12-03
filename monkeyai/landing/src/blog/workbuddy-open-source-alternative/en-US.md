---
title: "Can MonkeyAI follow your support team’s rules?"
seoTitle: "WorkBuddy open-source alternative: testing MonkeyAI on support tickets"
summary: "Try MonkeyAI as an open-source alternative to WorkBuddy. Two sample tickets show when a shared rule is enough, when to connect your ticket system, and when to change the code."
---

What would you change about your support workflow if you had the source code? If the answer is “stop asking customers questions they’ve already answered,” you might not need to touch the code at all. Writing the result into a field in a legacy ticket system is a different problem. Here’s how to tell those cases apart when evaluating MonkeyAI as an open-source alternative to WorkBuddy.

## Give two tickets the same rule

Make up two tickets. T-17 says “The spreadsheet export fails.” T-18 says “The spreadsheet export fails after the upgrade to 3.2.” Give the team one shared rule: keep the ticket ID, summarize the fault, and ask only for missing information. Save each reply as a draft.

The T-17 draft should ask for the version. The T-18 draft should keep 3.2 and skip that question. Ask a colleague to repeat the exercise in a fresh conversation. If it only works for the person who wrote the prompt, check whether the colleague actually has the shared rule before changing any code.

## Change the rule, the integration, or the product?

For a formatting issue, put “ticket ID, summary, information needed” in a team rule or skill. If your old ticket system expects a version in a particular field, a mention in the draft won’t do. Connect a test queue with permission to write drafts only. Check that T-17 does not invent a version and that T-18 writes 3.2 to the right field.

If the product itself needs a change, open the release you intend to use in the [MonkeyAI source repository](https://github.com/chaitin/MonkeyAI). Identify the component, check its license and those of its dependencies, and name the person who will carry the change into the next release. Keep the version and both sample tickets with the patch.

## Make the next upgrade part of the decision

If a shared rule is enough, there’s no reason to maintain a fork. If code changes are essential, have someone other than the author replay the tickets, rehearse an upgrade, and roll it back. That rehearsal shows whether your team can maintain the change.

If contracts must never reach an external model, start with the [self-hosted WorkBuddy alternative](../workbuddy-self-hosted-alternative/) instead. For a day-to-day office task, see [MonkeyAI vs WorkBuddy](../monkeyai-vs-workbuddy/).
