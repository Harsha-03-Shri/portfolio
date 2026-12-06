#!/usr/bin/env bash
# Refuses to publish while any {{placeholder}} is left in the site content.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
if grep -rn '{{[^}]*}}' "$root/src"; then
  echo "Unfilled {{placeholders}} above. Replace them with real figures, or use 'npm run build:draft'." >&2
  exit 1
fi
echo "OK: no placeholders left."
