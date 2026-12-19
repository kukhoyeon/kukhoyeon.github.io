---
layout: post
placeholder: true
title: "Example project A: heap buffer overflow in the request parser"
summary: "Placeholder write-up that shows how a post looks. A crafted request makes the parser write past the end of a heap buffer, which can crash the server."
project: Example project A
cve: CVE-0000-00001
ghsa: GHSA-xxxx-xxxx-xxxx
severity: high
cvss: 7.5
cwe: "CWE-122: Heap-based buffer overflow"
affected: "< 1.2.3"
fixed: "1.2.3"
credit: "HoYeon Kuk"
timeline:
  - date: 2026-01-01
    event: Reported privately to the maintainers
  - date: 2026-01-03
    event: Maintainers confirmed the issue
  - date: 2026-01-15
    event: Fix released in 1.2.3
  - date: 2026-01-20
    event: Advisory and CVE published
references:
  - title: GitHub security advisory (example)
    url: https://github.com/
  - title: Fix commit (example)
    url: https://github.com/
---

## Summary

This is placeholder text. In a real post, this paragraph says what the bug is, where it lives, and what an attacker can do with it, in two or three sentences.

## Affected versions

| Version | Status |
|---|---|
| < 1.2.3 | Affected |
| 1.2.3 and later | Fixed |

## Details

The parser copies a length-prefixed field into a fixed-size buffer without checking the length against the buffer size.

```c
static int parse_field(struct req *r, const uint8_t *p, size_t n)
{
    char buf[64];
    size_t len = p[0];          /* attacker-controlled */
    memcpy(buf, p + 1, len);    /* no check against sizeof(buf) */
    return handle(r, buf, len);
}
```

## Proof of concept

```sh
# Build the last vulnerable release with AddressSanitizer
./configure CFLAGS="-fsanitize=address -g" && make
# Send the crafted request
python3 poc.py 127.0.0.1 8080
```

The server aborts with a heap-buffer-overflow report from AddressSanitizer.

## Fix

The maintainers added a bounds check before the copy. Upgrading to 1.2.3 fixes the issue.
