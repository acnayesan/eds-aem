# Pull Request Checklist

Please provide the information below to help reviewers verify and approve your change. Pull requests missing a preview URL or basic verification steps will be flagged by CI.

## Summary
A short (1-2 sentence) description of the change.

## GitHub Issue
Fix #<gh-issue-id> (if applicable)

## Preview URL (required)
- Feature preview URL: https://{branch}--{repo}--{owner}.aem.page/{path}
- Or local dev URL: http://localhost:3000/{path}

## Files changed
List key files or directories changed.

## Commands run locally
- npm run lint
- npm test (if applicable)

## Test plan
Steps to reproduce and verify the change (include test credentials or sample content if needed).

## Session log
Session log updated: .claude/build-log.md — add an entry describing this session.

## Co-authorship
If Copilot contributed edits, include the Co-authored-by trailer in the commit message:

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>


Checklist (mark items done before opening PR)
- [ ] Feature preview URL included
- [ ] Files & paths listed
- [ ] Lint run locally (npm run lint)
- [ ] Test plan provided
- [ ] Session log updated
- [ ] Co-authored-by trailer included (if Copilot edited files)

Test URLs (optional):
- Before: https://main--{repo}--{owner}.aem.live/
- After: https://<branch>--{repo}--{owner}.aem.live/
