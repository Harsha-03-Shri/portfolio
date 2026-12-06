#!/usr/bin/env bash
# Fails if any confidential term appears in the site's content or build output.
# The term list lives OUTSIDE the repo (default ~/.config/portfolio/confidential-terms.txt),
# one case-insensitive pattern per line, so the list itself is never published.
set -euo pipefail
terms="${CONFIDENTIAL_TERMS:-$HOME/.config/portfolio/confidential-terms.txt}"
root="$(cd "$(dirname "$0")/.." && pwd)"
[ -f "$terms" ] || { echo "No term list at $terms" >&2; exit 2; }
targets=()
for d in src public dist PLAN.md; do [ -e "$root/$d" ] && targets+=("$root/$d"); done
if grep -rniI --exclude-dir=_astro -f <(grep -v '^\s*\(#\|$\)' "$terms") "${targets[@]}"; then
  echo "Confidential terms found above. Fix before publishing." >&2
  exit 1
fi
echo "OK: no confidential terms found."
