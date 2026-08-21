# GitHub demo dataset

Use this guide to seed the Workplace Support Triage Agent repository manually. The canonical issue definitions are in [github-demo-dataset.json](github-demo-dataset.json). That manifest contains the exact title, body, intended state, intended category, intended priority, initial labels, and resolution comment for every issue.

The dataset is synthetic. GitHub stands in for an enterprise ITSM platform in this demonstration; it is not the recommended production service-desk design.

## Safety boundary

- Create the repository, labels, issues, comments, and closures manually in the GitHub web experience.
- Do not run a script, API client, import tool, GitHub Action, or `gh issue create` loop to provision any part of the dataset.
- Do not put credentials, tokens, tenant identifiers, connection identifiers, customer data, or private diagnostics in the repository or local assets.
- Keep the repository isolated from real work. Do not create pull requests or unrelated issues before all 60 definitions have been created.
- GitHub issues and pull requests share one number sequence. If any created issue receives a number other than its `expectedIssueNumber`, stop and seed a fresh empty repository.

## Manifest fields

| Field | Meaning |
| --- | --- |
| `creationOrder` | The required order in which to create the issue. |
| `expectedIssueNumber` | The GitHub issue number expected in a previously empty repository. |
| `title` | Exact issue title to paste. |
| `body` | Exact Markdown issue body to paste. |
| `state` | Intended state after preparation is complete. |
| `category` | Intended triage category, including for initially unlabeled demo targets. |
| `priority` | Intended triage priority, including for initially unlabeled demo targets. |
| `initialLabels` | Labels to apply during preparation. An empty array is intentional. |
| `resolutionComment` | Exact comment to add immediately before closing a prepared historical issue; `null` means no preparation comment. |

To display one definition with real line breaks in PowerShell without changing anything, run:

```powershell
$dataset = Get-Content .\github-demo-dataset.json -Raw | ConvertFrom-Json
$issueNumber = 1
$dataset.issues[$issueNumber - 1] | Format-List expectedIssueNumber, title, body, state, category, priority, initialLabels, resolutionComment
```

Change only `$issueNumber` while seeding. Copy the displayed title and body into the GitHub form.

## Required labels

Create these six labels exactly, including the leading category or priority prefix. The color is the six-digit value entered in GitHub without `#`.

| Label | Color | Description |
| --- | --- | --- |
| `category-connectivity` | `0075ca` | VPN, network, DNS, Wi-Fi, or remote-access connectivity is the primary issue. |
| `category-collaboration` | `5319e7` | Teams, meetings, messaging, shared content, or collaboration access is the primary issue. |
| `category-endpoint` | `0e8a16` | A managed device, operating system, peripheral, application installation, or endpoint configuration is the primary issue. |
| `priority-high` | `b60205` | Impact is widespread or business-critical, no viable workaround exists, or urgent escalation criteria are met. |
| `priority-medium` | `fbca04` | A user or limited group cannot complete an important task, the issue is recurring, or only a partial or temporary workaround exists. |
| `priority-low` | `c5def5` | Impact is limited, the task is non-critical, and a practical workaround exists. |

Default GitHub labels may be deleted to keep the audience-visible queue focused. No issue in this dataset should use a label outside the six definitions above.

## Assignee prerequisite

Prepare `dudelis` before seeding:

- The account has accepted repository or organization access.
- The account can be selected in the repository's issue assignee control.
- The authenticated GitHub MCP connection is allowed to assign that account.
- A private GitHub MCP rehearsal has proved assignment against a disposable issue outside this numbered dataset.

Do not assign any of the 60 seeded issues during preparation. In particular, issues `#25` through `#30` must remain unassigned so the live skill execution produces a visible handoff.

## Manual seeding procedure

### 1. Prepare an empty repository

1. Create or select the dedicated repository `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`.
2. Enable GitHub Issues.
3. Confirm the repository has no issues and no pull requests, including closed items.
4. Create the six required labels exactly as defined above.
5. Keep all automated issue creation, bots, and issue-generating workflows disabled during seeding.

### 2. Create all 60 issues in order

For `creationOrder` `1` through `60`, without skipping or sorting:

1. Display the matching manifest entry.
2. Select **New issue** and paste the exact `title` and `body`.
3. Apply the two values in `initialLabels`. For `#25` through `#30`, the array is empty: apply no labels.
4. Leave assignee, milestone, project, and linked pull request empty.
5. Create the issue and confirm its number equals `expectedIssueNumber` before continuing.
6. Leave every issue open during this pass, even when its intended `state` is `closed`.

Creating comments, closing issues, or editing labels does not consume issue numbers, but deferring closure makes the numbering pass easier to audit.

### 3. Create the historical record

After `#60` exists, process these intended-closed issues in ascending order:

`#3`, `#7`, `#11`, `#14`, `#18`, `#22`, `#24`, `#31`, `#35`, `#39`, `#43`, `#47`, `#51`, `#55`, `#59`

For each issue:

1. Copy its exact non-null `resolutionComment` from the manifest into a new GitHub comment.
2. Submit the comment.
3. Close the issue.
4. Confirm both intended labels remain applied.

Do not close any other issue. The four historical VPN cases are `#3`, `#18`, `#39`, and `#51`; their resolution comments deliberately align with the VPN Troubleshooting Guide and record client `8.4.3`, removal of `VPN-201`, internal-resource validation, and a successful disconnect/reconnect check.

### 4. Preserve the rehearsal targets

Issues `#25` through `#30` are six comparable, open VPN-after-Windows-update cases. After preparation, each must have:

- No labels.
- No assignee.
- No comments beyond the issue body.
- Open state.
- Windows 11 24H2, the July 2026 update, Corporate VPN Client `8.4.2`, and `VPN-201` evidence in the body.

Use one untouched target per rehearsal. The approved live skill execution through GitHub MCP is expected to add `category-connectivity`, `priority-medium`, the confirmed triage comment, and `dudelis`. Once a target has been changed, do not present it as untouched or manually reset it; move to the next target.

## Local manifest validation

From this directory, run the read-only validator:

```powershell
pwsh -NoProfile -File .\validate-github-demo-dataset.ps1
```

It must report:

```text
DATASET VALIDATION PASSED
Issues: 60 total, 45 open, 15 closed
Categories: category-connectivity=20, category-collaboration=20, category-endpoint=20
Priorities: priority-high=10, priority-medium=30, priority-low=20
Targets: #25-#30 open, unlabeled, connectivity/medium
Historical guide-aligned VPN cases: 4
```

This validates the local source of truth only. It does not connect to GitHub and cannot prove that manual seeding matched the manifest.

## Seeded repository validation

Perform these checks in the GitHub web experience without entering or displaying any credential:

- [ ] The repository has issue numbers `#1` through `#60` with no gaps and no pull requests.
- [ ] `is:issue is:open` returns exactly `45` issues.
- [ ] `is:issue is:closed` returns exactly `15` issues.
- [ ] `is:issue label:"category-connectivity"` returns `14` issues; the other six intended connectivity cases are the untouched targets.
- [ ] `is:issue label:"category-collaboration"` returns `20` issues.
- [ ] `is:issue label:"category-endpoint"` returns `20` issues.
- [ ] `is:issue label:"priority-high"` returns `10` issues.
- [ ] `is:issue label:"priority-medium"` returns `24` issues; the other six intended medium cases are the untouched targets.
- [ ] `is:issue label:"priority-low"` returns `20` issues.
- [ ] Issues `#25` through `#30` are open, unlabeled, unassigned, uncommented, and their titles and bodies exactly match the manifest.
- [ ] Closed issues are exactly `#3`, `#7`, `#11`, `#14`, `#18`, `#22`, `#24`, `#31`, `#35`, `#39`, `#43`, `#47`, `#51`, `#55`, and `#59`.
- [ ] Closed VPN issues `#3`, `#18`, `#39`, and `#51` each have the exact manifest resolution comment and show the expected connectivity/medium labels.
- [ ] A sample comparison of `#1`, `#25`, `#30`, and `#60` confirms exact title and body text against the manifest.
- [ ] No issue contains a secret, real customer data, private diagnostic archive, or environment-specific identifier.

Record completion in the presenter's private preparation notes, along with the next untouched target number. Do not store authentication evidence or secret values in this repository.