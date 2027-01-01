#!/bin/sh
set -eu
python3 six.py
c++ -O3 -std=c++17 ordinary_saturation_enum.cpp -o enum1
c++ -O3 -std=c++17 ordinary_saturation_enum_independent.cpp -o enum2
./enum1 2 2 > six1.out
./enum2 2 2 > six2.out
cmp six1.out six2.out
./enum1 3 2 > out1
./enum2 3 2 > out2
cmp out1 out2
cmp out1 ordinary32.out
sha256sum out1