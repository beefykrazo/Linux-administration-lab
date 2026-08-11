# Linux Sysadmin Apprentice Lab

A static, no-build curriculum site for a Raspberry Pi 4 + Windows + VirtualBox learning lab.
Deployed at https://beefykrazo.github.io/Linux-administration-lab/

## Why this format

- Plain HTML/CSS/JavaScript: opens locally without a build tool.
- Git-friendly: every module is a separate file and diffs cleanly.
- GitHub Pages-friendly: push the folder contents to a repository and publish the repository root.
- Offline-friendly: download/clone and open `index.html`.
- Printable: `print.html` combines all modules.
- Command examples stay behind expandable `<details>` sections.

## Start

Open `index.html`.

Recommended teaching order is Modules 00 through 15. Do not install every application at once; later tools intentionally depend on earlier concepts.

## Suggested GitHub Pages setup

1. Create a repository.
2. Put the contents of this folder at the repository root.
3. Commit and push.
4. In repository **Settings → Pages**, select the supported branch/folder publishing option for your account/repository.
5. Publish the root containing `index.html`.

A `.nojekyll` file is included because this site does not require Jekyll.

## Lab roles

- **Pi 4 8GB:** persistent server; operate carefully.
- **Windows PC:** admin workstation; Windows Terminal/OpenSSH, VS Code Remote SSH, Git, Wireshark.
- **VirtualBox VM:** disposable victim; Ubuntu first, Fedora second.

## Safety / privacy

This is a personal training curriculum. Do not publish real county/work hostnames, IP plans, credentials, tickets, logs, private keys, PII, internal diagrams, or other sensitive information in GitHub repositories or screenshots.

## Directory layout

- `index.html` — course home
- `modules/` — 16 guided lesson modules
- `reference/` — troubleshooting ladder, runbook template, primary research links
- `assets/` — shared CSS/JS
- `print.html` — consolidated printable/offline edition

## Teaching philosophy

Concept → investigate → research → experiment → break it → diagnose it → repair it → explain it.

The recurring question is:

> How would you have figured this out if nobody told you?
