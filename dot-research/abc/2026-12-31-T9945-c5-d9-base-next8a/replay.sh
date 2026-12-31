set -eu
for c in 90 79 95 93 104 101 103 81; do python -B verify_native_up.py case-$c/manifest.json; done
