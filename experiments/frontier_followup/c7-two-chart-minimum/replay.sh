#!/bin/sh
set -eu
cd "$(dirname "$0")"
here=$PWD
cd "${1:-..}"
r=$PWD
cd c7-signed-optima
# Append one check before the inherited temporary census is removed.
{ cat replay.sh; printf '\n%s\n' 'python3 -B "$2/verify.py" "$r" "$PWD" "$tmp/sol"'; } | sh -s -- "$r" "$here"
