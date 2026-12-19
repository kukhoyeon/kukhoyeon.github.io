---
# Copy this file to _posts/YYYY-MM-DD-short-name.md and fill it in.
# Publish only after the fix is out or the agreed disclosure date has passed.
layout: post
title: "Project: one-line description of the bug"
summary: "One or two sentences: what the bug lets an attacker do, and in which component."
project: Project name
project_url: https://github.com/owner/repo
cve: ""            # e.g. CVE-2027-12345, leave empty while pending
ghsa: ""           # e.g. GHSA-abcd-efgh-ijkl
severity: high     # critical | high | medium | low
cvss: 7.5
cwe: "CWE-000: Name"
affected: "< 1.2.3"
fixed: "1.2.3"
credit: "HoYeon Kuk"
timeline:
  - date: 2027-01-01
    event: Reported privately to the maintainers
  - date: 2027-01-03
    event: Maintainers confirmed the issue
  - date: 2027-01-20
    event: Fix released
  - date: 2027-02-01
    event: Advisory and CVE published
references:
  - title: GitHub security advisory
    url: https://github.com/owner/repo/security/advisories/GHSA-xxxx-xxxx-xxxx
  - title: Fix commit
    url: https://github.com/owner/repo/commit/xxxxxxx
---

## Summary

What is wrong, where, and what an attacker gains. Two or three sentences.

## Affected versions

| Version | Status |
|---|---|
| < 1.2.3 | Affected |
| 1.2.3 and later | Fixed |

## Details

Walk through the vulnerable code path. Quote only the lines that matter.

```c
// vulnerable code here
```

## Proof of concept

Steps to reproduce on the last vulnerable release.

```sh
# commands here
```

Expected result and what actually happens.

## Fix

What the maintainers changed, and any workaround for people who cannot upgrade yet.
