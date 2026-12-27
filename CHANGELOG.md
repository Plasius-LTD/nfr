# Changelog

All notable changes to this project will be documented in this file.

The format is based on **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)**, and this project adheres to **[Semantic Versioning](https://semver.org/spec/v2.0.0.html)**.

---

## [Unreleased]

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.0] - 2026-12-27

- **Added**
  - (placeholder)

- **Changed**
  - `track`, `trackPerf` and `page` now contain synchronous sink exceptions
    instead of propagating them to callers or React interaction capture. Handle
    delivery errors inside the sink if needed (#58).

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.9] - 2026-12-13

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-13). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.8] - 2026-12-06

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-06). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.7] - 2026-11-22

- Keep browser performance mocks compatible with current jsdom/Vitest without replacing the performance clock.

- Refresh supported npm dependency and security tooling baselines; preserve runtime API contracts (weekly maintenance, 2026-11-22).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.6] - 2026-10-18

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-18). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.5] - 2026-10-11

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-11). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.4] - 2026-10-04

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-04). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.3] - 2026-09-28

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-09-28). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.2] - 2026-09-13

### Changed
- Refresh compatible npm dependencies, including published `@plasius/analytics` 1.4.0, React 19.3.0 and current lint tooling.


- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.1] - 2026-09-07

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Useful metric collectors now use the released standalone analytics metric
    entry, preserving lazy host bundle boundaries without changing collection,
    privacy rules, transport ownership or default-disabled rollout behavior.

- **Security**
  - (placeholder)

## [1.1.0] - 2026-09-07

- **Added**
  - Explicit host-owned, default-disabled useful metric collectors using the
    released `@plasius/analytics` privacy projection, with anonymous activity
    periods, bucketed load times, fixed errors, optional catalogue-only
    interactions, bounded observation rates and complete teardown.

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.15] - 2026-08-31

- **Added**
  - (placeholder)

- **Changed**
  - Bound npm publication to the exact prepared `main` commit after successful push-triggered CI.
  - (placeholder)

- **Fixed**
  - Added exact-commit CI dispatch and disabled package-manager cache finalization in both hosted validation jobs.
  - (placeholder)

- **Security**
  - Removed the npm write-token path, added a fail-closed npm 11.5.1-or-newer OIDC guard, and denied fork PR code access to reviewed CI.
  - Moved reviewed CI to explicit GitHub-hosted runners while retaining the same-repository pull-request guard.
  - (placeholder)

## [1.0.14] - 2026-08-30

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed the npm lockfile to the latest compatible dependency releases.

- **Fixed**
  - (placeholder)

- **Security**
  - Added fail-closed source and npm-package admission for the administrative contributor registry and pinned the CI/CD runtime to Node.js 24.18.0 LTS.
  - (placeholder)

## [1.0.13] - 2026-07-11

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed development and optional peer dependency baselines to the latest stable published versions, including Node.js 26 type definitions.
  - Assessed TypeScript 7, but retained TypeScript 6 because the latest stable `@typescript-eslint/parser` and plugin require TypeScript below 6.1.0.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.12] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.11] - 2026-06-22

- **Added**
  - Explicit `npm run typecheck` validation for the package and CI/CD workflows.

- **Changed**
  - TypeScript validation now runs through a canonical no-emit compiler gate reused by CI/CD.

- **Fixed**
  - `AnalyticsProvider` now adapts `sink.track` to the public `track(name, props)` helper contract.
  - `performance.webVitals` import coverage now uses Vitest's non-hoisted module mock APIs so the suite no longer emits future-breaking `web-vitals` hoisting warnings.

- **Security**
  - (placeholder)

## [1.0.8] - 2026-05-13

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed dependencies to the latest stable published versions.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.7] - 2026-04-21

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.6] - 2026-04-02

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.4] - 2026-02-28

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.3] - 2026-01-22

- **Added**
  - Additional tests for analytics sinks, `useAnalytics` guard rails, and the optional `web-vitals` import path (coverage now ~95% lines).
  - Preload shim test to guarantee `vm.constants.DONT_CONTEXTIFY` exists before jsdom starts, plus behavior tests for the shim.

- **Changed**
  - Resource sampling clamp now honors explicit values (including 0 to disable) and only falls back when unset.
  - AnalyticsProvider now accepts a custom `value` or `sink` to inject alternative tracking implementations.
  - Vitest now injects the vm constants shim via `NODE_OPTIONS` (global setup) instead of mutating `vm.constants` at config time, keeping the harness more predictable.
  - Removed direct patching of jsdom’s bundled `Window.js` in `node_modules`; the preload shim now handles missing VM constants safely.
  - Web-vitals import tests use deterministic waits (fake timers + `waitFor`) to avoid timing flakiness.
  - Exposed `main`, `module`, and `types` metadata for dual ESM/CJS builds.
  - `initPerformanceTracking` now exposes a `ready` promise for async web-vitals wiring.

- **Fixed**
  - Performance visibility listeners are now removed with stable handler references to avoid duplicate tracking.
  - Performance tracking no-ops in SSR/non-DOM contexts instead of throwing.
  - Production analytics sink falls back to console when `window` is unavailable (SSR-safe).
  - CJS builds no longer warn on `import.meta` usage.

- **Security**
  - (placeholder)

## [1.0.2] - 2025-10-16

- **Added**
  - (placeholder)

- **Changed**
  - track and page console log events now use the name of the event rather than pre-pend generic names.

- **Fixed**
  - CD.yml no longer double commits upon release

- **Security**
  - (placeholder)

## [1.0.1] - 2025-09-24

- **Added**
  - Improved code coverage

## [1.0.0] - 2025-09-22

- **Added**

  - Initial Commit
  - CD pipeline added major, minor and patch flags for the pipeline

---

## Release process (maintainers)

1. Update `CHANGELOG.md` under **Unreleased** with user‑visible changes.
2. Bump version in `package.json` following SemVer (major/minor/patch).
3. Move entries from **Unreleased** to a new version section with the current date.
4. Tag the release in Git (`vX.Y.Z`) and push tags.
5. Publish to npm (via CI/CD or `npm publish`).

> Tip: Use Conventional Commits in PR titles/bodies to make changelog updates easier.

---

[Unreleased]: https://github.com/Plasius-LTD/nfr/compare/v1.2.0...HEAD
[1.0.0]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.0
[1.0.1]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.1
[1.0.2]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.2
[1.0.3]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.3

## [1.0.3] - 2026-02-11

- **Added**
  - Initial release.

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)
[1.0.4]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.4
[1.0.5]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.5
[1.0.6]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.6
[1.0.7]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.7
[1.0.8]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.8
[1.0.11]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.11
[1.0.12]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.12
[1.0.13]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.13
[1.0.14]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.14
[1.0.15]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.0.15
[1.1.0]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.0
[1.1.1]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.1
[1.1.2]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.2
[1.1.3]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.3
[1.1.4]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.4
[1.1.5]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.5
[1.1.6]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.6
[1.1.7]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.7
[1.1.8]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.8
[1.1.9]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.1.9
[1.2.0]: https://github.com/Plasius-LTD/nfr/releases/tag/v1.2.0
