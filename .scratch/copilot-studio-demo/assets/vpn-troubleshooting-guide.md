# VPN Troubleshooting Guide

## Purpose and scope

Use this approved guide for the synthetic workplace-support demonstration. It covers a known failure in which the corporate VPN stops connecting after a Windows update. It does not authorize uninstalling security updates, changing security controls, or closing a support request.

## Recognized symptoms

The known issue has all or most of these characteristics:

- The device has working internet access but cannot establish the corporate VPN tunnel.
- The failure began immediately after the July 2026 Windows 11 cumulative update and a required restart.
- Corporate VPN Client displays **Securing connection** for about 30 seconds and then returns **VPN-201: Secure adapter unavailable**.
- Restarting the VPN client alone does not resolve the failure.
- Web applications that do not require the VPN remain available, while internal network resources remain unavailable.

Do not assume this known issue when the device has no general internet access, uses a different VPN error, or failed before the Windows update.

## Affected version

| Component | Known affected state |
| --- | --- |
| Operating system | Windows 11 24H2 with the July 2026 cumulative update installed |
| VPN software | Corporate VPN Client `8.4.2` |
| Known fixed client | Corporate VPN Client `8.4.3` or later |

The Windows update is the trigger in the prepared scenario; the approved correction is the VPN client update. Do not instruct users to remove the Windows update.

## Diagnostics

Collect and record these facts before recommending the known workaround:

1. Confirm that ordinary internet browsing works without the VPN.
2. In **Settings > System > About**, confirm Windows 11 24H2 and record the most recent cumulative-update installation date.
3. In **Corporate VPN Client > Help > About**, record the client version.
4. Record the exact status and error code shown by the client. A screenshot may be attached to the support issue if it contains no sensitive information.
5. Ask whether the failure began after the July 2026 update and restart.
6. Ask whether one user, a limited group, a location, or the wider organization is affected.
7. Record which important work is blocked and whether approved browser-based access still provides a partial workaround.

If the operating-system version, VPN client version, timing, or error differs, keep the case open for broader diagnosis rather than forcing this known pattern.

## Approved workaround

For Windows 11 24H2 devices running Corporate VPN Client `8.4.2` with error `VPN-201` after the July 2026 update:

1. Save active work and connect the device to a stable non-VPN internet connection.
2. Open Company Portal and run **Settings > Sync**.
3. Install **Corporate VPN Client 8.4.3 Update** from Company Portal.
4. Restart the device when the installation completes.
5. Open Corporate VPN Client and start a new connection. Do not reuse a connection attempt that was left open before the restart.

If the `8.4.3` update is not yet offered, use the approved browser-based access entry in Company Portal for supported applications and keep the support issue active. Do not uninstall the Windows update, disable endpoint protection, remove network filters manually, or install software from an unapproved source.

## Validation

The workaround is successful only when all of these checks pass:

- Corporate VPN Client reports version `8.4.3` or later.
- A new VPN connection reaches **Connected** without `VPN-201`.
- The user can open one approved internal test resource.
- The user disconnects and reconnects once successfully.
- The support issue records the tested client version, connection result, and internal-resource result.

A successful connection does not itself close the issue in this demonstration. The assigned support engineer owns follow-up and closure.

## Escalation criteria

Escalate promptly to the workplace connectivity team when any of these conditions is true:

- `VPN-201` continues after installation of client `8.4.3` and a restart.
- Client `8.4.3` installation fails or is unavailable and no approved workaround supports the blocked work.
- Five or more users report the same failure within 30 minutes, a complete site is affected, or reports indicate wider service impact.
- A business-critical operation is blocked with no viable workaround.
- The symptoms include certificate warnings, unexpected credential prompts, security-control changes, or another possible security event.
- The device has no general internet access, presents a different error code, or does not match the affected-version evidence.

Include the issue number, impact scope, Windows version, update timing, VPN client version, exact error, attempted workaround, and validation results in the escalation. Do not include passwords, tokens, private keys, or complete diagnostic archives in a public issue comment.