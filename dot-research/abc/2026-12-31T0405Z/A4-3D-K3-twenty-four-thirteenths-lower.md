# A4: a 21-site rational 3D stock with exact K3 gap 24/13

## Scope and theorem
For the actual shared-site strict geometric covering model with source 0 in R^3, candidate u covers target t iff |t-u|<|t|, equivalently 2u·t>|u|². All nonzero sites are simultaneously targets and candidates. There is a 21-site rational example with integer optimum K=3 and fractional set-cover optimum W=13/8. Hence the supremum of the fixed-K3 ratio in ordinary three-dimensional geometry is at least 24/13≈1.84615, strictly greater than the previously frozen 20/11≈1.81818; no upper-bound closure or all-K improvement is claimed. Eight positive primal coordinates suffice. No radius-equality claim is made.

## Explicit rational construction
Indices 0,...,7 are core, 8,...,20 are outer witnesses. The affine seed P0 is
[[2,-13,-64],[-79,-138,-78],[-42,-73,-48],[-87,9,-52],[-37,-106,94],[-32,-63,17],[-4,-87,-92],[-157,67,-102]].
For p=(x,y,z) set X=-2x-9y-7z, Y=x/4, Z=(2y-5x)/26. Each X>0. Use c=1000 and B=(X,Y/c,Z/c)/(1+X). The core site is u=B/|B|². The thirteen tests have rational normals v=(num_1,num_2,num_3)/den, with listed omitted core mask C (least significant bit for core 0):
[
 {
  "num": [
   "-5",
   "1",
   "4"
  ],
  "den": "1",
  "C": 71
 },
 {
  "num": [
   "-3",
   "0",
   "-1"
  ],
  "den": "64",
  "C": 17
 },
 {
  "num": [
   "126",
   "-67",
   "-9"
  ],
  "den": "1",
  "C": 138
 },
 {
  "num": [
   "1",
   "3",
   "-6"
  ],
  "den": "2",
  "C": 50
 },
 {
  "num": [
   "27",
   "-18",
   "4"
  ],
  "den": "20",
  "C": 140
 },
 {
  "num": [
   "0",
   "0",
   "-1"
  ],
  "den": "50",
  "C": 52
 },
 {
  "num": [
   "12",
   "-6",
   "-2"
  ],
  "den": "3",
  "C": 168
 },
 {
  "num": [
   "-3",
   "-2",
   "1"
  ],
  "den": "200",
  "C": 73
 },
 {
  "num": [
   "2",
   "-4",
   "-5"
  ],
  "den": "1",
  "C": 144
 },
 {
  "num": [
   "-2",
   "-1",
   "0"
  ],
  "den": "128",
  "C": 97
 },
 {
  "num": [
   "-7",
   "-5",
   "9"
  ],
  "den": "2",
  "C": 193
 },
 {
  "num": [
   "-26",
   "-86",
   "-67"
  ],
  "den": "5000",
  "C": 24
 },
 {
  "num": [
   "-375",
   "110",
   "-66"
  ],
  "den": "1",
  "C": 80
 }
].

Set a=-v_z/7, b=4(v_x-2v_z/7)+10(v_y-9v_z/7), d=13(v_y-9v_z/7). Then v·p=aX+bY+dZ (verify the substitution directly). The actual outer witness t=((1+a)/2, cb/2, cd/2). Consequently 2B·t>1 iff v·p>1 exactly. All affine signs are strict.

## Fully literal cover certificate
For a row (= target), integer r is the bitmask of all sites that strictly cover it; bit 0 is candidate 0. In order:
["255","255","255","255","255","255","255","255","971192","8942","447861","76493","708723","8907","184407","688310","76399","688286","971070","524519","1125039"].
For a column (= candidate), integer c is its coverage mask of all target sites:
["1670399","2093823","2084607","1518591","447999","1939455","622335","1747967","263424","1124864","1024","1116160","283904","1124864","283904","447744","1116160","447744","263424","954624","1048576"].
The replay reconstructs every rational coordinate from the formulas, independently computes all 441 scalar-product signs, verifies all 104 affine witness/core comparisons, all 64 core mutual coverage checks and 104 witness-to-core non-coverage checks. There are zero tied scores and 21 distinct nonzero sites. The minimum absolute strict score is 6935219200/564727698099997 >0.

For every pair i≤j of candidates, the data file gives a missed target, found by the nonempty complement of the union of the exact two column masks; 231 pairs are checked and repeated candidates are included. This proves K≥3 without restricting candidates to the eight core sites. Columns 4,3,6 cover every target, proving K≤3.

## LP certificates
Use x=(1,1,1,2,3,1,2,2,0,...,0)/8. Total 13/8. Exact row loads:
["13/8","13/8","13/8","13/8","13/8","13/8","13/8","13/8","1/1","9/8","1/1","1/1","1/1","1/1","1/1","1/1","1/1","9/8","1/1","1/1","1/1"].
Each is ≥1.
For the dual put numerators /8 at targets indices 8,11,12,13,14,15,16 respectively 3,2,1,1,2,2,2, and zero elsewhere. Total 13/8. Exact candidate dual loads in index order:
["1/1","1/1","1/1","1/1","1/1","1/1","1/1","1/1","3/8","5/8","0/1","1/2","3/4","5/8","3/4","1/1","1/2","1/1","3/8","3/4","0/1"].
All ≤1. Thus strong inequalities alone establish W=13/8. The replay further performs the full exact rational dual simplex, independent of the proposed dual, reaching the identical optimum in 10 pivots. It also checks its generated optimum primal on every actual row. The suggested primal need not coincide with the simplex primal.

The attached JSON gives raw rational coordinates, all row and column masks, all 231 individual missed-target certificates, primal/dual loads, and exact replay totals. Run the JS standalone with Node; no external libraries or floating-point comparisons enter the proof. Floating seed exploration is not used by the replay.

## Limitations
Compared with the previous 32-site eight-support bank, this example improves the value with only 13 outer guards, and has compact affine normals. It does not determine the 3D K3 supremum. The planar fixed-K3 value 3/2 proved in the separate planar package does not apply in R^3; the 5-point nonhemisphere obstruction already explains that failure.
