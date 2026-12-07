# Release

Prepare a release, and make a package ready to publish from CI. The agent never tags, publishes, or pushes to `main`: you start the release.

## Prepare a release

Use [`prepare-release`](../../prompts/release/prepare-release.md) when the changes since the last tag are ready to ship.

```text
/rede:prepare-release my-lib
```

The value is the package. The agent lists the changes since the last tag, chooses the SemVer level, and tells you why, with every breaking change. It bumps the version and writes the changelog with the tool of the project, Changesets or commitizen, and opens a pull request.

Check it: the version level matches the changes, and the changelog entry tells users what changed and what they must do to upgrade. After you merge, run the publish command that the agent gives you.

Read more: [versioning](../../standards/version-release.md), [Changesets](../../standards/version-with-changesets.md), [commitizen](../../standards/version-with-commitizen.md).

## Publish a package

Use [`publish-package`](../../prompts/release/publish-package.md) before the first release of a package, to publish it from CI.

```text
/rede:publish-package my-lib npm
```

The values are the package and the registry: `npm`, `jsr`, or `pypi`. The agent checks the metadata and the files of the package, and adds a workflow that publishes from CI with trusted publishing and provenance. It runs a dry run, and does not publish.

Check it: the list of files has nothing private or missing, and the dry run passes. Then change the registry settings that the agent lists, and start the first release with the command or tag that it gives you.

Read more: [npm](../../standards/publish-to-npm.md), [JSR](../../standards/publish-to-jsr.md), [PyPI](../../standards/publish-to-pypi.md), [GitHub Actions](../../standards/secure-github-actions.md).
