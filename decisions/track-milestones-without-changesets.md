# Track site milestones without Changesets

**Status:** Accepted for now.

## Context

This repository builds one private site. Ordinary merges can deploy immediately; they do not publish a package or need a coordinated release across packages. It is still useful to identify noteworthy public milestones.

## Decision

Use pull requests and Git history for routine edits. Record noteworthy published milestones in [CHANGELOG.md](../CHANGELOG.md), align the `package.json` version with those milestones, and tag the source commit after the deployment is verified.

## Also considered

Changesets can manage versions and generate changelogs, including for a single package. Here it would add a release step and dependency without a package publishing need.

## Consequences

No version bump or changeset is required for every content edit. A person curates milestone notes and tags. Revisit this choice if the repository starts publishing packages or needs automated release notes.
