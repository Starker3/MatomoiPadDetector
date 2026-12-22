# Matomo iPad Detector Plugin

## Description

This is a simple plugin that forces the tracking of iPad devices by overwriting the User Agent sent with each tracking request when the an iPad device is detected. Brave on iPad is detected too, and is still tracked as Brave.

## Limitations

- Only Safari, and browsers that identify as Safari, are detected. Other browsers that request the desktop version of a website are still tracked as macOS.
- MacBooks with a touchscreen should not be detected as iPads, but this hasn't been tested on a real device. Please open an issue if you see otherwise.

## Requirements

Version 6 of this plugin requires Matomo 6. For Matomo 5, use version 5.0.0.
