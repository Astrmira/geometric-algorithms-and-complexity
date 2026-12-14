# All 621 traces: an independent integer witness with a perturbation bound

This is a second layout for the 135-site case, closing the final three
labels by moving 26,53,80 jointly from the 618 layout. No prior layout,
optimizer, or historical list is needed to verify it.

## Roster

Number layers 0..4. At each layer index vertices by a ternary word
(a,b,c), numbered 27*layer + 9a + 3b + c. For i<j<k select first and
last words A,B. Their digits differ precisely at internal positions
r with i<r<k and r unequal to j (positions numbered 1..3). The middle
word takes digits strictly before j from B and the others from A.
This is the switch description: at every skipped internal layer change
its own digit to either of the two other values, with no change at a
retained layer. The three words recover i,j,k,A,B, so there is no
multiplicity. The spans k-i=2,3,4 contribute 3*27, 4*27*2, 3*27*4,
respectively, totaling 621.

## Witness and independent perturbations

Run python3 -B replay.py. The 756 rows of geometry.txt are integer triples:
first the 135 sites in index order, then centers in lexicographic
(i,j,k,A,B) order, skipping disallowed tuples. For a target and its
center c let a be the largest inside squared distance and b the smallest
outside squared distance. Use squared radius (a+b)/2. The minimum b-a
is 1368212870953804601420. All 83,835 comparisons are strict.
Every coordinate has magnitude below 2^82.

All site and center coordinates can vary independently by up to
0.058352077 in these integer units, with all squared radii unchanged.
Indeed, if v=p-c and each coordinate error is at most e<=1, the change
in twice its squared norm is bounded by 8 e ||v||_1 + 24 e^2. The
checker verifies the larger bound (8 ||v||_1 + 24)e is strictly less
than the corresponding absolute gap |2||v||^2-a-b| by integer division,
using billionths. Minimum site separation in the maximum norm is 9.
The bound is in the stated units, not a relative precision guarantee.

## Construction note

The search linearized inner/outer squared-distance gaps jointly in local
triples of moving sites and their incident centers. For the last three
labels, allowing site 80 a small negative z increment was useful: the
obstacle from distant positive-y centers involves the combination
dy-50 dz, not the sign of dz alone. Rescaling distant center starts to
finite coordinates made ordinary local optimization possible. Round
sites onto a 10^-19 grid in the original units, scale to integers, refit
centers by rational clipping in a bounded xy box of halfwidth 10^23,
and round their coordinates to integers. Only final integer tests enter
the proof. This finite construction makes no assertion about all sizes.
