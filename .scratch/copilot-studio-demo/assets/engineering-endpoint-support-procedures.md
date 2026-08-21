# Endpoint Support Procedures

Synthetic internal engineering knowledge for the Workplace Support Triage Agent demonstration. These procedures are not product documentation and must not be used outside the demo.

## ESP-100: Case evidence baseline

Before changing an endpoint:

1. Record the issue number, affected user count, blocked work, current workaround, operating-system version, and relevant application version.
2. Record the exact error text and when the failure began.
3. Separate facts already observed from checks the engineer still needs to perform.
4. Preserve existing issue labels and the confirmed triage comment.
5. Never request passwords, tokens, private keys, recovery keys, or complete diagnostic archives in GitHub or Teams.

Stop and use the applicable escalation route when the evidence suggests a security event, broad outage, unsupported version, or change outside the approved procedure.

## ESP-VPN-201: Secure adapter unavailable after Windows update

### Detection criteria

Use this procedure only when all required signals are present:

- General internet access works without VPN.
- The endpoint runs Windows 11 24H2 with the July 2026 cumulative update.
- Corporate VPN Client is version `8.4.2`.
- The connection fails with `VPN-201: Secure adapter unavailable` after the Windows update and restart.

If any required signal differs, continue with diagnostic collection and do not apply the remediation sequence automatically.

### Diagnostic checklist

1. Confirm a public website loads while disconnected from VPN.
2. Record Windows edition, version, and July 2026 update installation date.
3. Record Corporate VPN Client version and exact error.
4. Confirm whether the failure began immediately after the update restart.
5. Record whether browser-based access supports the blocked application.
6. Record affected-user count and whether reports share the same version and error.
7. Before remediation, capture the VPN client's summary support report. Keep the archive in the approved private support location, not in GitHub or Teams.

### Remediation sequence

1. Save active work and connect to stable non-VPN internet.
2. Open Company Portal and run **Settings > Sync**.
3. Confirm **Corporate VPN Client 8.4.3 Update** is offered through the approved channel.
4. Install version `8.4.3` and wait for a successful installation result.
5. Restart the endpoint.
6. Start a new VPN connection after restart.
7. Stop and escalate if installation fails, `8.4.3` is unavailable, a certificate warning appears, or the error changes.

### Validation

Remediation is successful only when:

- The client reports version `8.4.3` or later.
- A new connection reaches **Connected** without `VPN-201`.
- One approved internal test resource opens.
- One disconnect and reconnect cycle succeeds.
- The engineer records version, connection result, internal-resource result, and remaining user impact.

### Safety and rollback

- Do not uninstall the Windows update.
- Do not disable endpoint protection, network filters, certificate validation, or device compliance.
- Do not install VPN software from an unapproved source.
- There is no end-user rollback from `8.4.3` in this procedure. Preserve evidence and escalate if the approved update introduces a new failure.

## ESP-VPN-GENERAL: Non-matching VPN failures

For another error, version, timing, or loss of general internet access:

1. Collect the ESP-100 baseline.
2. Record client status, authentication stage, certificate warnings, and network reachability.
3. Do not apply ESP-VPN-201 remediation solely because the issue mentions VPN.
4. Select an Engineering Escalation Matrix route based on scope, security signals, and business impact.