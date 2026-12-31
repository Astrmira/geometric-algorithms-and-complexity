set -eu
for c in 78 64 29 30 40 45 68 69 70 71 72 73 74; do python -B verify_native_up.py case-$c/manifest.json; done
