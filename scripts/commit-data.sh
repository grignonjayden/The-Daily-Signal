#!/usr/bin/env bash
# Commits data files to main safely, even while the other bots are pushing.
# Usage: scripts/commit-data.sh "message" file.json [file.json ...]
# Bad files are skipped. On a clash it starts again from the newest main and puts our fresh files on top,
# instead of trying to merge JSON (which used to fail with conflicts).
set -uo pipefail
msg="$1"; shift
keep="$(mktemp -d)"; trap 'rm -rf "$keep"' EXIT
bad="$(node scripts/check-data.mjs "$@")" && code=0 || code=1
files=()
for f in "$@"; do
  grep -qxF "$f" <<<"$bad" || { cp "$f" "$keep/$f"; files+=("$f"); }
done
if [ ${#files[@]} -eq 0 ]; then echo "Nothing safe to commit"; exit 1; fi
git config user.name "daily-signal-bot"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
for try in 1 2 3 4 5; do
  git fetch -q --depth 20 origin main && git reset -q --hard origin/main || { sleep $((try * 3)); continue; }
  for f in "${files[@]}"; do cp "$keep/$f" "$f"; done
  git add -- "${files[@]}"
  if git diff --cached --quiet; then echo "No changes"; exit $code; fi
  git commit -q -m "$msg"
  if git push -q origin HEAD:main; then exit $code; fi
  echo "Push clashed with another update (try $try); starting again from the newest main"
  sleep $((try * 2 + RANDOM % 3))
done
echo "Could not push after 5 tries"; exit 1
