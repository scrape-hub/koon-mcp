# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-19

### Added

- koon-mcp is in the official MCP Registry as `io.github.scrape-hub/koon-mcp`.
- `koon-mcp.mcpb` on the GitHub release installs koon-mcp in Claude Desktop on
  Windows and macOS.

### Changed

- Breaking: Node.js 18 and 20 are no longer supported. jsdom 31 needs at least
  22.22.2 on Node 22, at least 24.15 on Node 24, or Node 26 and later.

### Security

- zod 4.6.7, up from 3.25.76. Versions before 4.6.6 can run out of memory on a
  large array (GHSA-mrhx-c7xc-m3w5), and the MCP SDK checks every message
  koon-mcp receives with zod.

## [1.1.6] - 2026-12-17

### Changed

- koonjs 2.4.0: Firefox 162, Edge 159 and Brave 1.101. Sites whose server
  leaves an intermediate certificate out of its chain now load, a rejected
  certificate says why (for example that it has expired), and challenge pages
  on hosts with non-ASCII letters are cleared too.

## [1.1.5] - 2026-12-01

### Changed

- koonjs 2.3.0: Chrome 159, Firefox 161, Edge 158 and Brave 1.100, Akamai's
  bm-verify page solved so the fetch gets the real page, and many fetches at
  once faster with less memory. Without an OS, Chrome and Firefox now
  impersonate the system the server runs on (Linux instead of Windows on Linux
  and macOS).

## [1.1.4] - 2026-11-11

### Changed

- koonjs 2.1.0: Chrome 158, Edge 157 and Brave 1.99, and redirects sent as
  the browser sends them.

## [1.1.3] - 2026-11-05

### Changed

- koonjs 2.0.0: Chrome 157, Firefox 159, Edge 156, Opera 139 and Brave on
  Chromium 156.

## [1.1.1] - 2026-10-30

### Changed

- koonjs 1.2.0: Firefox 158, and the Accept-Language each browser sends for
  the system language.

## [1.1.0] - 2026-09-30

### Added

- When a site turns away the request as Chrome, `koon_fetch` tries Firefox and
  Safari.
- Stack Overflow and other Stack Exchange questions come with their top
  answers through the official API.

### Changed

- Requests ask for pages in the language of the system, as the browser on the
  same machine does.
- A page that stays blocked is reported with the bot protection that answered
  instead of being returned as content; a page that builds its text with
  JavaScript says so.

## [1.0.1] - 2026-09-29

### Fixed

- PDFs were returned as binary content. `koon_fetch` now returns their text
  with page numbers, long PDFs up to about 16,000 characters.

### Added

- `pages`: further pages of a PDF, without downloading it again.
- Papers with a DOI or arXiv id get title, authors, year and DOI.
- `save`: keeps a PDF in `pdf/` of the project folder.

## [1.0.0] - 2026-09-28

### Changed

- Built on koon 1.0.0 (`koonjs` `^1.0.0`), whose browser fingerprints were
  rebuilt against real browser traffic on TLS, HTTP/2 and HTTP/3.
- Fetches as the latest Chrome koon knows instead of the fixed Chrome 145,
  whose fingerprint no longer matched the Chrome that sites see today.
- The MCP server reports version 1.0.0.

### Added

- `.claude-plugin/marketplace.json`, so `claude plugin marketplace add
  scrape-hub/koon-mcp` works as the README describes. Before, the repository
  had no marketplace file and the command failed.
- A LICENSE file with the MIT license the package already declared.

### Fixed

- A page's CSS and script errors no longer reach stderr as stack traces on
  every fetch; JSDOM now gets a console of its own.
- The README's comparison with Node.js `fetch` is measured again. Five of
  the ten sites no longer block plain `fetch` and were dropped from it.

## [0.8.1] - 2026-08-18

### Changed

- Picks up koon 0.8.1, which adds profiles for the current stable browsers
  (Chrome 152, Firefox 154, Edge 151, Opera 134, Safari 26.6) and corrects the
  TLS fingerprints of Chrome 150+ and Firefox 151+. The `^0.8.0` range already
  allowed it; the lockfile is updated so fresh installs actually get it.
- Bumped the MCP server version reported over the protocol to 0.8.1.

## [0.8.0] - 2026-07-29

### Changed

- Bumped `koonjs` to `^0.8.0`. The previous `^0.7.0` caret range could not
  resolve 0.8.0 (for `0.x` versions a caret pins the minor), so installs kept
  a nested koonjs 0.7.0 alongside any newer top-level copy.
- Bumped the MCP server version reported over the protocol to 0.8.0.
- Bumped `.claude-plugin/plugin.json` to 0.8.0. It was still on 0.6.0, having
  been missed during the 0.7.0 release.

## [0.7.0] - 2026-03-24

Published to npm but never committed; recorded here for completeness.

### Fixed

- `timeout` is specified in seconds, not milliseconds. The client was
  constructed with `timeout: 30000`, which is 8.3 hours rather than the
  intended 30 seconds, so hung requests never timed out.

### Changed

- Bumped `koonjs` to `^0.7.0`.

## [0.6.0] - 2026-03-17

### Added

- Initial release: MCP server exposing `koon_fetch`, backed by koonjs browser
  impersonation, with HTML-to-markdown conversion and a 15-minute cache.
