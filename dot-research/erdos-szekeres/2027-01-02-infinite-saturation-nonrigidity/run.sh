#!/bin/sh
set -eu
node generate.js input.json projected-orders.txt
g++ -O3 -std=c++17 rank.cpp -o rank
./rank projected-orders.txt > native-profile.json
cmp native-profile.json profile.json
