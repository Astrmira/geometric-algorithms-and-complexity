set -eu
cd "$(dirname "$0")"
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
sha256sum -c SHA256SUMS
for x in residual e7; do g++ -std=c++17 -march=native -O3 "$x.cpp" -o "$d/$x";done
for e in 4 5 6; do
 "$d/residual" "$e" > "$d/E$e"
 diff -u "E$e.txt" "$d/E$e"
done
"$d/e7" > "$d/E7"
diff -u E7.txt "$d/E7"
