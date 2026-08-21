# Integrated camera recovery after a Windows quality update

Use the approved USB camera for customer calls until the integrated camera is restored.

## Recovery steps

1. Record the installed quality-update KB number, the device model, and the approximate time the camera disappeared.
2. Restart the device. If the camera is still absent from Device Manager, perform a full shutdown, disconnect AC power if possible, wait 30 seconds, and start the device again.
3. Check the device's physical camera shutter and firmware/BIOS setting to confirm that the integrated camera is enabled.
4. In Device Manager, select **Action > Scan for hardware changes**. Check **Cameras**, **Imaging devices**, and **Other devices** for an unknown or disabled camera device.
5. Install the current camera and chipset drivers supplied for the exact device model by its manufacturer, then restart. Do not substitute an unverified third-party driver.
6. If the camera remains absent and the timing implicates the quality update, have IT remove that specific update through the approved change process and restart. Reinstall the manufacturer drivers afterward.

## Verify and escalate

After each restart, confirm that the integrated camera appears in Device Manager, opens in the Windows Camera app, and is selectable for a Teams test call. If it is still absent after the manufacturer driver reinstall and approved update rollback, collect the Device Manager view, installed-update KB number, and system diagnostics for endpoint support; this may require firmware remediation or hardware service.
