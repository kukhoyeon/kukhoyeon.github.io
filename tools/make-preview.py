"""Turn a built _site into a preview that works from any folder.

Rewrites root-relative links (href="/x", src="/x") into relative ones, so the
pages open from a file path or a sub-path host. Not needed for GitHub Pages.

usage: python3 tools/make-preview.py <built_site_dir> <out_dir>
"""
import os, re, shutil, sys

src, out = sys.argv[1], sys.argv[2]
if os.path.exists(out):
    shutil.rmtree(out)
shutil.copytree(src, out)
pat = re.compile(r'(href|src)="/(?!/)([^"]*)"')
for d, _, files in os.walk(out):
    for f in files:
        if not f.endswith(".html"):
            continue
        p = os.path.join(d, f)
        depth = os.path.relpath(p, out).count(os.sep)
        up = "../" * depth
        html = open(p, encoding="utf-8").read()
        html = pat.sub(lambda m: f'{m.group(1)}="{up}{m.group(2) or "index.html"}"', html)
        open(p, "w", encoding="utf-8").write(html)
print("preview written to", out)
