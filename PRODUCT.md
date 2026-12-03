# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML, CSS, and vanilla JS (zero build step, deploys directly to GitHub Pages).

## Users

Developers running multiple AI coding agents side by side (such as Claude Code CLI and Antigravity CLI) inside the DeepSeek Harness (DSH) desktop app or `dsh web` browser GUI, primarily on Windows and Linux, who need to monitor agent progress, handle attention requests, and review git changes without losing terminal state.

## Product Purpose

Provide a local-first plugin suite for DeepSeek Harness — `@nikodem5/dsh-web-terminal` (**Terminals**) and `@nikodem5/dsh-code-editor` (**Code**) — so developers can run several real PTY coding-agent terminals side by side and immediately inspect, diff, and commit what those agents changed. On the landing page, success means a visiting developer understands both plugins, trusts the local-first architecture, and installs the suite via `dsh plugin add` (or downloads a release archive / explores the GitHub repository).

## Positioning

Two tightly integrated, loopback-only DeepSeek Harness plugins built specifically for multi-agent coding workflows:
- Free-form draggable, resizable, snappable, and pinnable real PTY terminals whose shells survive page reloads, paired with live agent-state detection (working, idle, needs attention), pattern alerts, command blocks, SSH support, Claude subscription usage tracking (5h/7d forecast), sub-agents panel, mission control overview, and an optional read-only Overseer panel (`Ctrl+Shift+O`).
- A Monaco-based Code page with safe saving, full Git workflow tools, sanitized Markdown preview, scoped folder access (`.git` internals and symlink escapes blocked), and live "Changed by agent" markers linking edits directly back to Claude sessions running in Terminals.

## Operating Context

- Runs locally inside DeepSeek Harness (`>= 0.1.5`, tested on `0.2.2-rc.1`), either desktop app (`--profile desktop`) or browser GUI (`--profile web`).
- Requires Node.js 22+ on PATH and Git (for editor Git features). Optional: Claude Code CLI and/or Antigravity CLI (`agy`).
- Windows is the primary platform; Linux is supported; macOS is untested.
- Every host route and WebSocket accepts only loopback peers and Hosts and requires a per-boot token. No data leaves the machine except what the user's own agents send and the optional Overseer when explicitly queried.
- Installed via npm (`dsh plugin --profile desktop add @nikodem5/dsh-web-terminal` / `@nikodem5/dsh-code-editor`), GitHub Releases archive (`dsh-plugins-0.2.1.zip`), or from source.

## Capabilities and Constraints

- Two npm packages in one monorepo (`https://github.com/Nikodem5/dsh-web-terminal`): `@nikodem5/dsh-web-terminal` and `@nikodem5/dsh-code-editor`.
- MIT licensed, `(c) 2026 Nikodem Marcinkiewicz`.
- Release version referenced in repo README: `0.2.1`.
- Static GitHub Pages site: no server-side runtime, no build step required.
- No custom logo or separate brand kit supplied; uses project naming and real product screenshots.

## Evidence on Hand

- Repository README and metadata from `https://github.com/Nikodem5/dsh-web-terminal`.
- Real product screenshot of the Terminals page (`assets/terminals.png`, sourced from `docs/images/terminals.png`).
- Real product screenshot of the Code page (`assets/code-editor.png`, sourced from `docs/images/code-editor.png`).
- Real npm package names, install commands, release archive instructions, and security architecture facts.
- Absences (must not be fabricated): no user testimonials, no enterprise customer logos, no synthetic download counts or benchmark claims.

## Product Principles

- **Show the real workspace:** Lead with real multi-agent terminal and editor workflows rather than abstract AI marketing claims.
- **Local-first honesty:** Be transparent about loopback-only security, per-boot tokens, scoped folders, and the exact boundaries where data leaves the machine (agents and optional Overseer).
- **Zero-friction install:** Put copy-ready `dsh plugin add` commands for desktop and web profiles within immediate reach, with release archive and source paths clearly accessible.
- **Both plugins as one loop:** Present Terminals (run & monitor agents) and Code (review & commit agent changes) as a unified workflow rather than disconnected tools.
