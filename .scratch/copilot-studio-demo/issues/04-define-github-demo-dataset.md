# Define the GitHub demo dataset

Status: ready-for-agent

## Parent

[Workplace Support Triage Agent Demo](../spec.md)

## What to build

Define a deterministic, manually seedable dataset of 60 realistic workplace-support GitHub Issues. Provide the exact title, body, intended state, intended category, intended priority, and any resolution comment for every issue, plus the six label definitions and the required creation order.

After preparation, 45 issues must be open and 15 closed. The queue must cover connectivity, collaboration, and endpoint requests across high, medium, and low priority. Issue numbers `#25` through `#30` must be comparable open VPN failures after a Windows update. Historical closed VPN issues must contain resolution comments that align with the VPN Troubleshooting Guide. The rest of the queue must contain enough unrelated cases to make search and correlation meaningful.

Provide manual seeding instructions and a validation checklist. A machine-readable manifest may be included for consistency, but nothing may create the repository or issues automatically as part of this ticket.

## Acceptance criteria

- [ ] Exactly 60 unique issue definitions are present.
- [ ] Exactly 45 issues are intended to remain open and 15 are intended to be closed.
- [ ] All three categories and all three priorities have realistic representation.
- [ ] Issue positions `#25` through `#30` are open VPN-after-Windows-update demo targets.
- [ ] Multiple closed VPN issues contain useful, consistent resolution comments.
- [ ] Unrelated issues provide credible search noise across workplace-support topics.
- [ ] Creation order, closure steps, labels, and assignee prerequisites are documented.
- [ ] A validation method confirms counts, states, labels, target numbering, and historical evidence without exposing secrets.

## Blocked by

Nothing.

## Comments

GitHub issue numbers are consumed by issues and pull requests. Seed the empty demo repository before creating any pull requests or unrelated issues.
