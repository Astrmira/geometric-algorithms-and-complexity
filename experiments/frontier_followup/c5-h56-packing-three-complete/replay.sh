set -eu
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
for x in best high exchange; do
  g++ -std=c++17 -O3 -march=native "$x.cpp" -o "$d/$x"
done
"$d/exchange" > "$d/E"
diff -u EXCHANGE.txt "$d/E"
for i in 14 15 16 17; do
 for j in 7 11 19 30 39; do "$d/best" "$i" "$j"; done
done > "$d/L"
diff -u LOW.txt "$d/L"
for i in 18 19 20 21; do "$d/high" "$i"; done > "$d/H"
diff -u HIGH.txt "$d/H"
python3 -B audit.py > "$d/A"
diff -u AUDIT.txt "$d/A"
sha256sum -c SHA256SUMS
