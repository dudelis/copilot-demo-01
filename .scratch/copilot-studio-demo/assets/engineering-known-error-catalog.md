# Known Error Catalog

Synthetic internal engineering knowledge for the Workplace Support Triage Agent demonstration. Match entries by their complete detection signature, not by title similarity alone.

## KEC-VPN-201-2026-07

- **Status:** Confirmed
- **Service:** Corporate VPN
- **First observed:** 2026-07-15
- **Affected state:** Windows 11 24H2 after the July 2026 cumulative update; Corporate VPN Client `8.4.2`
- **Signature:** General internet works; VPN pauses at **Securing connection**; `VPN-201: Secure adapter unavailable`; failure begins after update restart
- **Engineering cause:** Client `8.4.2` initializes its secure adapter before the updated Windows network-filter state is ready.
- **Approved correction:** Install Corporate VPN Client `8.4.3` through Company Portal, restart, and validate under ESP-VPN-201.
- **Do not use when:** General internet is unavailable, a certificate warning appears, another VPN error is present, or the failure predates the July update.
- **Escalate when:** The error remains after `8.4.3`, installation is unavailable or fails, or scope reaches the EM-CONN-P1 threshold.

## KEC-VPN-115-2026-05

- **Status:** Monitoring
- **Service:** Corporate VPN
- **Affected state:** Any supported client after device-certificate renewal
- **Signature:** `VPN-115: Device certificate rejected` and a certificate warning during connection
- **Engineering cause:** Device certificate renewal has not completed or the certificate chain is invalid.
- **Approved correction:** Do not use the VPN-201 client-update procedure. Preserve certificate evidence and route through EM-SEC-IMMEDIATE or EM-ENDPOINT-P2 according to the warning.
- **Discriminator:** The explicit certificate error and warning distinguish this entry from KEC-VPN-201-2026-07.

## KEC-VPN-310-2026-02

- **Status:** Resolved
- **Service:** Corporate VPN
- **Affected state:** Client `8.4.1` on high-latency guest networks
- **Signature:** `VPN-310: Authentication timed out`; no Windows-update correlation; retry sometimes succeeds
- **Engineering cause:** Authentication timeout was too short for high-latency networks.
- **Approved correction:** Update through the normal supported-client channel and validate authentication. This entry does not justify the ESP-VPN-201 remediation.

## KEC-NET-044-2026-06

- **Status:** Monitoring
- **Service:** Endpoint networking
- **Affected state:** Managed laptops after an interrupted network-driver deployment
- **Signature:** No general internet access, missing managed network adapter, and failures outside VPN
- **Engineering cause:** Incomplete network-driver deployment.
- **Approved correction:** Route to Endpoint Engineering under EM-ENDPOINT-P2. Do not attempt VPN remediation while general connectivity is unavailable.