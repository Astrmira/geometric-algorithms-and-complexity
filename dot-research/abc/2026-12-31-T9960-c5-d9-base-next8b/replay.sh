set -eu
for c in 89 98 80 107 77 102 105 99; do python -B verify_native_up.py case-$c/manifest.json; done
