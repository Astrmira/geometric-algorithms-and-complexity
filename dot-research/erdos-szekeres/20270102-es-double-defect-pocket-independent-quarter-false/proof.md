# Actual counterexample to separate quarter-mass for the two defect pockets

**Status:** The proposed stronger claim that each of the two occupied high-fee pockets has weight at most 1/4 is false, even for a fully legal global stock with exactly one defective low-fee bin. This is not a counterexample to the combined half-mass bound, the weighted ES inequality, or any previously proved single-pocket theorem.

In increasing x order the actual integer points are:
(0,-23039344),(14,12357417),(31,10044195),(53,6667918),(66,5335024),
(94,-6621240),(117,-2669976),(123,-2073995),(124,-10000000).
Set D=4; E=[0,1,2,3,2,4,3,3,4]; t=[0,1,2,3,1,3,1,0,0], with S=E−t and F=D−S. The exact replay verifies GP, all u/v ranks and H pair constraints in stretch (1). Actual low indices are [0,1,4,6,7,8]. Their weight is 4.5=D+0.5, and N=1 coefficient bins are [1,2,1,2,2,1], i.e. exactly bin m=2 lacks one. The two high pockets have indices [2,3] and [5], fees respectively [2,3] and [3]; masses 3/8 and 1/8, summing 1/2. Thus even a global equality example contradicts independent quarter-mass bounds.

Also the proposed pointwise side-extension bound max(H_hr,H_hb)≥H_hq+2 is false. Expanded pin anchors (a,p,q,r,b)=(0,1,4,6,7) have the required equal S and E margins. For h=2, H_hq=3, H_hr=H_hb=4, not≥5. The first eight points form a same-side H_ab=4 pin (check true orientations), with parent G_ab=2. In this pin the first-order cost penalty cannot be forced individually.

## Additional true controls

A 7-point same-side H4 fixture, one high per side: [(0,38382),(12,-64462),(23,10456),(27,21909),(38,-16548),(51,3563),(58,6700)] with low indices [0,1,3,5,6], local pinned margin labels S=[0,0,1,2,3], E=[0,1,2,3,3] on low points.

A 9-point same-side H4 pin with two actual highs each side: [(0,-18556839),(21,2778314),(49,9732930),(52,8910606),(62,13307281),(91,-1782047),(95,-4170285),(106,-2636540),(130,-7583419)] with lows [0,1,4,7,8], same low labels. Its valid high fees [3,3,4,4] yield total 3/8. These two fixtures are pinned controls only (not claimed global one-defect stocks).

The combined bound on both pockets remains open in general; exact counterexample here identifies why separate payments fail.
