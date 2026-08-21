# VPN Client Release Notes

Synthetic internal engineering knowledge for the Workplace Support Triage Agent demonstration. Only releases marked **Approved for deployment** may appear in a generated resolution plan.

## VPN-REL-8.4.1

- **Release date:** 2026-02-10
- **State:** Supported maintenance baseline
- **Relevant change:** Increased authentication timeout for high-latency networks.
- **Deployment note:** Normal Company Portal deployment only.

## VPN-REL-8.4.2

- **Release date:** 2026-05-06
- **State:** Superseded
- **Relevant change:** Updated secure-adapter initialization and diagnostics.
- **Known issue:** On Windows 11 24H2 after the July 2026 cumulative update, adapter initialization can fail with `VPN-201`.
- **Engineering note:** Do not reinstall `8.4.2` for the July-update signature.

## VPN-REL-8.4.3

- **Release date:** 2026-07-18
- **State:** Approved for deployment
- **Relevant fix:** Defers secure-adapter initialization until the updated Windows network-filter state is ready.
- **Applies to:** KEC-VPN-201-2026-07 on Windows 11 24H2.
- **Approved channel:** **Corporate VPN Client 8.4.3 Update** in Company Portal.
- **Restart:** Required.
- **Validation:** Client version, successful connection, approved internal resource, and disconnect/reconnect cycle.
- **Rollback:** No end-user rollback. Preserve evidence and escalate a new post-update failure.

## VPN-REL-8.5.0-PREVIEW

- **Release date:** Not released
- **State:** Preview - blocked for production deployment
- **Relevant change:** New connection diagnostics and transport selection.
- **Restriction:** Never recommend or deploy this version in a resolution plan.