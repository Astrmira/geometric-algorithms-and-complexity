#!/bin/sh
set -eu
t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
for n in dense extend decor; do g++ -O3 -march=native -std=c++17 "$n.cpp" -o "$t/$n"; done
"$t/dense" >"$t/F" 2>"$t/dense.log"
"$t/extend" 32 15 20 0 <"$t/F" >"$t/X32" 2>"$t/log32"
"$t/extend" 32 15 20 1 <"$t/F" >"$t/aux" 2>"$t/lgaux"
(cd "$t"; sha256sum F X32 aux) | diff - STREAMS.sha256
head -n 275000 "$t/X32" | "$t/decor" 32 1 >"$t/out" 2>"$t/logd"
tail -n +275001 "$t/X32" | "$t/decor" 32 0 >"$t/out2" 2>"$t/logd2"
"$t/decor" 32 0 <"$t/aux" >"$t/out3" 2>"$t/logd3"
for f in out out2 out3; do test ! -s "$t/$f"; done
(cd "$t"; cat dense.log; for f in log32 lgaux logd logd2 logd3; do tail -n 1 "$f"; done) | diff - RESULTS.txt
cat RESULTS.txt
