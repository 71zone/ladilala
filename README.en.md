# Ladilala

**English** | [Tiếng Việt](README.md)

[![Download for Windows](https://img.shields.io/badge/Download_for_Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/71zone/ladilala/releases/latest/download/ladilala-setup.exe)

Ladilala is a Windows app that does two jobs.

- **Browser profiles.** Each profile is a separate browser with its own proxy, its own identity and its own saved logins. Profiles do not mix.
- **Web macros.** Record a task once in the browser. Ladilala repeats it for every row of your data. The data can be an Excel, CSV or JSON file, or come from a web address (an API, REST style, for people whose service hands out data over the internet). Use it to fill forms.

The app is in Vietnamese by default. English is built in.

## Screenshots

<img src="docs/img/screens/en-profiles.png" alt="Profiles list" width="800">

The list of browser profiles.

<img src="docs/img/screens/en-macro.png" alt="Macro editor" width="800">

A macro is a list of steps. Each data column fills one field of the form.

<img src="docs/img/screens/en-run.png" alt="Run screen" width="800">

A run shows the state of each data row.

<img src="docs/img/screens/en-engines.png" alt="Engines screen" width="800">

An engine is a browser that Ladilala opens.

## Download

Version 1.1.1, Windows 64-bit. Use the button above, or open the [latest release](https://github.com/71zone/ladilala/releases/latest).

- `ladilala-1.1.1-windows-amd64-setup.exe`: the installer. Use this one first.
- `ladilala-1.1.1-windows-amd64.exe`: the portable program. No install needed.

Windows may show a SmartScreen warning. The files are not code-signed yet. Two of 71 antivirus engines flag the program as a possible threat. Both flags come from machine-learning rules and are likely false alarms. See the [VirusTotal result for 1.1.0](https://www.virustotal.com/gui/file/4e8db0d2e8350dea35cef32c2eade86702f3b783d8e75904936236bb54c23164). Checksums are in `SHA256SUMS.txt` in the release.

## Good to know

- Windows 11 is tested. Windows 10 is not.
- Google Sheets does not work yet. The data-source dialog has a Google Sheets tab, but the connection is not finished and it reports that setup is needed. For now, download the sheet as Excel or CSV and import that file.
- Updates: open Settings to check for a new version. If Settings says "No update feed set", download the new version from the [Releases](https://github.com/71zone/ladilala/releases/latest) page and install it over the old one.

## For developers

See [docs/development.md](docs/development.md) for the code layout, the build and the tests.
