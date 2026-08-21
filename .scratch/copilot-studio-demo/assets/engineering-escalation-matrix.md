# Engineering Escalation Matrix

Synthetic internal engineering knowledge for the Workplace Support Triage Agent demonstration.

## EM-CONN-P1: Widespread connectivity incident

- **Destination:** Workplace Connectivity Incident Lead
- **Urgency:** Immediate
- **Trigger:** Five or more matching reports within 30 minutes, a complete site affected, business-critical operations blocked without workaround, or evidence of wider VPN service impact.
- **Required evidence:** Issue links, affected-user count, locations, Windows and VPN versions, exact error, start time, workaround status, and related-case numbers.
- **Plan instruction:** Stop individual remediation when coordinated incident handling is requested.

## EM-CONN-P2: Persistent individual VPN failure

- **Destination:** Workplace Connectivity Engineering
- **Urgency:** Same business day
- **Trigger:** `VPN-201` remains after approved `8.4.3` installation and restart, or the approved update is unavailable while important work remains blocked.
- **Required evidence:** Issue URL, ESP-VPN-201 checklist, support-report storage reference, installation result, restart confirmation, connection result, and internal-resource test.

## EM-ENDPOINT-P2: Endpoint deployment or adapter failure

- **Destination:** Endpoint Engineering
- **Urgency:** Same business day
- **Trigger:** Company Portal installation fails, the managed network adapter is absent, general internet access is unavailable, or device management state prevents the approved update.
- **Required evidence:** Device management state, deployment error, adapter state, operating-system version, update timing, and business impact.

## EM-SEC-IMMEDIATE: Security-sensitive connection signal

- **Destination:** Security Operations
- **Urgency:** Immediate
- **Trigger:** Unexpected credential prompt, certificate warning, suspected credential exposure, disabled security control, or an unapproved binary or download source.
- **Required evidence:** Issue URL, sanitized warning text, event time, affected scope, and actions already taken.
- **Restriction:** Do not request or transmit passwords, tokens, private keys, recovery keys, or full certificate exports.

## Selection rule

Choose the narrowest route whose complete trigger is met. When both a security route and another route apply, use EM-SEC-IMMEDIATE first and state the secondary engineering route as a follow-up.