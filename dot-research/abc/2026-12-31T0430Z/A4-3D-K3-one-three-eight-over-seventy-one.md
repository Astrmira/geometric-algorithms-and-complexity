# A4: a 33-site rational R3 stock with exact K3 gap 138/71

## Statement
In the ordinary genuine shared-site strict geometric covering model of A4, with source 0 and all nonzero sites both targets and candidates, u covers t iff 2u·t>|u|². The construction below has 33 distinct nonzero rational sites, exact integral optimum K=3 and exact fractional set-cover optimum W=71/46≈1.543478. The fixed-K3 3D gap supremum is thus at least 138/71≈1.943662, better than the previous exact 24/13 and close to 2. No equality at 2, global upper bound, equal-radius result or all-K gap result is asserted.

## Literal construction
Core indices are 0,...,11, outer witness indices 12,...,32. The affine integer seed is
[[-116,-76,-79],[-160,-114,-113],[-27,-38,-46],[-83,23,-71],[-54,-63,-19],[-27,-67,19],[91,-135,-84],[-129,55,-126],[-48,-77,35],[-54,-163,117],[61,-107,-76],[96,-20,-144]].
For p=(x,y,z), use X=-9x-12y-10z, Y=x/17, Z=(17y+19x)/17. All X>0. Set c=10000, B=(X,Y/c,Z/c)/(1+X), and actual core site U=B/|B|².
Each of the following tests has normal v=num/den and omitted core mask C:
[
 {
  "num": [
   -14,
   7,
   13
  ],
  "den": 1,
  "C": 3142
 },
 {
  "num": [
   13,
   -2,
   -17
  ],
  "den": 16,
  "C": 817
 },
 {
  "num": [
   1,
   -1,
   0
  ],
  "den": 1,
  "C": 139
 },
 {
  "num": [
   5,
   13,
   -20
  ],
  "den": 7,
  "C": 818
 },
 {
  "num": [
   -53,
   32,
   42
  ],
  "den": 50,
  "C": 3156
 },
 {
  "num": [
   -54,
   14,
   53
  ],
  "den": 1024,
  "C": 3141
 },
 {
  "num": [
   -5,
   -2,
   -4
  ],
  "den": 200,
  "C": 2656
 },
 {
  "num": [
   -20,
   -18,
   -17
  ],
  "den": 2000,
  "C": 3360
 },
 {
  "num": [
   77,
   -104,
   -124
  ],
  "den": 2,
  "C": 896
 },
 {
  "num": [
   -3,
   -4,
   -5
  ],
  "den": 500,
  "C": 804
 },
 {
  "num": [
   11,
   -16,
   -5
  ],
  "den": 512,
  "C": 153
 },
 {
  "num": [
   -4,
   0,
   -3
  ],
  "den": 4,
  "C": 1600
 },
 {
  "num": [
   1,
   -3,
   0
  ],
  "den": 100,
  "C": 140
 },
 {
  "num": [
   5,
   -9,
   -10
  ],
  "den": 100,
  "C": 520
 },
 {
  "num": [
   1,
   -4,
   -4
  ],
  "den": 128,
  "C": 264
 },
 {
  "num": [
   -1,
   -8,
   -4
  ],
  "den": 500,
  "C": 168
 },
 {
  "num": [
   -7,
   -8,
   -1
  ],
  "den": 512,
  "C": 3080
 },
 {
  "num": [
   -25,
   -19,
   -20
  ],
  "den": 2000,
  "C": 2400
 },
 {
  "num": [
   -225,
   -251,
   41
  ],
  "den": 10000,
  "C": 2120
 },
 {
  "num": [
   -22,
   -9,
   19
  ],
  "den": 2,
  "C": 3264
 },
 {
  "num": [
   -186,
   -203,
   -128
  ],
  "den": 20000,
  "C": 2092
 }
].

Put a=-v_z/10, b=17(v_x-9v_z/10)-19(v_y-12v_z/10), d=v_y-12v_z/10. Direct substitution gives v·p=aX+bY+dZ. Each actual witness is V=((1+a)/2, cb/2, cd/2). The core-to-witness score has the sign of 2B·V−1=(v·p−1)/(1+X), so the affine sign matches exactly. All 252 signs are strict.

## Exact cover and LP
Target row masks (index i's bit is candidate i):
["4095","4095","4095","4095","4095","4095","4095","4095","4095","4095","4095","4095","6990828473","1598041294","1598058356","6990826701","6990824363","4834853818","4834723231","4834460383","1599106175","4297067739","1564479334","6990825919","1564479347","1598033399","1564479223","1476398935","268436471","4834461343","1476396983","6990824255","4297066451"].
Candidate column masks (bit i is target i):
["8585584639","8589881343","4275892223","2696921087","8585633791","3620954111","4822986751","6286196735","7982243839","8544542719","6164901887","267448319","4096","1073152","1064960","2155974656","2155974656","2156105728","2156367872","2693763072","1048576","6990827520","122707968","2155974656","122707968","34627584","122707968","1330667520","1599102976","2693763072","1330667520","2155974656","6990827520"].
These are not supplied to the replay as input; it constructs every coordinate and evaluates all 1089 rational scalar-product scores independently, including all actual target/candidate roles. Every core covers every core (144 checks); none of the 21 witness candidates covers any core (252 checks); there are zero ties. Minimum absolute score is 43234400000/64592222500439321 >0.

For every i≤j, the two candidate masks have nonempty complement of their union, 561 exact controls, each with its missed target in the data file. This proves K≥3 including repeats and all witness candidates. Core columns 3,8,10 cover every target, so K=3.

The feasible primal is (2,2,4,15,2,4,9,6,10,7,9,1,0,...,0)/46 with total 71/46 and every actual row load ≥1. Exact row loads:
["71/46","71/46","71/46","71/46","71/46","71/46","71/46","71/46","71/46","71/46","71/46","71/46","1/1","1/1","1/1","1/1","1/1","1/1","25/23","47/46","24/23","1/1","1/1","1/1","1/1","49/46","1/1","1/1","1/1","47/46","1/1","1/1","47/46"].
The exact dual has numerator /46 on targets 12,13,14,15,16,21,23,26,27,28,30,31 respectively
3,8,17,5,12,10,2,2,2,2,2,6
and zero elsewhere. Sum is 71/46. Every actual candidate load is ≤1:
["1/1","1/1","1/1","1/1","1/1","1/1","1/1","1/1","1/1","1/1","1/1","1/1","3/46","25/46","17/46","14/23","14/23","14/23","14/23","14/23","0/1","19/23","27/46","14/23","27/46","25/46","27/46","31/46","33/46","14/23","31/46","14/23","19/23"].
Weak duality plus matching objective gives exact W=71/46. As an independent arithmetic control, the replay performs full rational dual simplex on the reconstructed literal geometry, reaching the same value in 22 pivots, checks all optimum primal row loads and all dual column loads. No floating-point comparisons enter this proof.

The JSON contains raw rational coordinates, exact row/column masks, all 561 pair-failure witnesses, primal/dual and min-score certificates, and full replay counts. The standalone replay can be run with Node.js.

## Context and limitations
The previously frozen general affine-test physical lift theorem explains why a suitable coordinate transform can repair the unwanted role of all outer witness sites as candidates. This bank uses an anisotropic tangent transform (17,-19;0,1); the choice is literal and independently verifiable. In contrast to the earlier 21-site case, all twelve core weights are positive, and the lower value is not an artifact of zero-weight labels. Search output is not a theorem until the literal geometry is checked; this final package is checked. Further approach toward 2 remains open in dimension 3.
