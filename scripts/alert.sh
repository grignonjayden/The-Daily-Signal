#!/usr/bin/env bash
# Opens (or closes) one GitHub issue about a failing update. Needs GH_TOKEN with issues: write.
# Usage: scripts/alert.sh open "Title" "Body"   |   scripts/alert.sh close "Title"
set -uo pipefail
repo="$GITHUB_REPOSITORY"
num="$(gh issue list -R "$repo" --state open --limit 100 --json number,title | jq -r --arg t "$2" 'map(select(.title == $t)) | .[0].number // empty')"
case "$1" in
  open)  [ -n "$num" ] || gh issue create -R "$repo" --title "$2" --body "$3" ;;
  close) [ -z "$num" ] || gh issue close -R "$repo" "$num" --comment "Working again as of $(TZ=America/Toronto date +'%b %-d, %-I:%M %p') ET." ;;
esac
