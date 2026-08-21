# Resolution Plan Standard

Synthetic internal engineering knowledge for the Workplace Support Triage Agent demonstration.

## RPS-001: Required Adaptive Card structure

Every engineer resolution plan must be returned as one JSON result containing `adaptiveCard` and `plan`. `adaptiveCard` must be a valid Adaptive Card `1.4` JSON object, and `plan` must be a readable text representation of the same grounded work package. Both representations must contain these sections in order:

1. Case reference
2. Technical assessment
3. Diagnostic checklist
4. Remediation steps
5. Rollback and safety
6. Validation criteria
7. Escalation route
8. Sources used

Use a separate `Container` for every section, concise numbered steps in wrapped `TextBlock` elements, and an `Action.OpenUrl` that opens the supplied issue URL. Write for the assigned engineer, not for the affected user or an executive audience.

## RPS-002: Evidence and certainty

- Label facts from the confirmed triage package as **Confirmed**.
- Label checks not present in the package as **Engineer must verify**.
- Label source-grounded explanations as **Engineering guidance**.
- Never raise confidence or claim a verified root cause beyond the confirmed triage package.
- When evidence conflicts with a known error, generate a diagnostic-first plan and state that no known-error remediation is authorized.

## RPS-003: Source citations

Cite source IDs inline, for example:

- `[ESP-VPN-201: Diagnostic checklist]`
- `[KEC-VPN-201-2026-07]`
- `[VPN-REL-8.4.3]`
- `[EM-CONN-P2]`

The **Sources used** section must list only sources that materially affected the plan. Do not cite this standard as proof of a technical diagnosis.

## RPS-004: Safety and privacy

- Never recommend disabling security controls, removing the Windows update, bypassing device compliance, or installing from an unapproved source.
- Never include passwords, tokens, keys, full diagnostic archives, or sensitive personal information.
- Keep the generated card in the private Teams engineering channel. Return the readable `plan` to the main agent, but do not return the card, source excerpts, Teams destination, or hidden reasoning.
- A generated Adaptive Card is an engineer work package, not proof that remediation succeeded.

## RPS-005: Teams Adaptive Card presentation

Use `Engineer resolution plan for GitHub issue #<number>` as the card's first `TextBlock` and as the first line of `plan`. Set `msteams.width` to `Full`, use Adaptive Card version `1.4`, preserve all eight required sections in both representations, and keep the serialized card under 24,000 characters. Return the result envelope as raw JSON only with no code fence or surrounding prose.