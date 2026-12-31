set -eu
for c in 21 24 25 39 41 42 43 47 63 75 76; do python -B verify_native_up.py case-$c/manifest.json; done
