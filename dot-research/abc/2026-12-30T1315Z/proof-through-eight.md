# Analytic clique ceiling through eight paid pairs: one inductive arithmetic plus local geometric obstructions

## Statement and scope

In the original actual-plane free-placement signed polar model, arbitrary hidden comparison wires allowed but no direct old-old wires, c(t)=2t for every integer 1<=t<=8. The lower is constructive for every t by b5-clique-projection-boolean-bridge-proof.md. This argument is a purely geometric/elementary finite-case upper proof once the newly established route/eligible-corner and repaired decagon lemmas are accepted; it does not invoke the earlier exhaustive c6/c7/c8 support or SAT bank certificates. Those independently reproduced computations remain valuable controls. The all-t statement remains open; in particular the arithmetic below allows multi-M positive-weight longer faces once t>=9.

The proof uses: exact continuous projection/Boolean trace equivalence, pair-consistency and signed route implication criterion, ordinary safe singleton/double-fibre reductions, general simple triangle-free reduced graph and no-three-S facial-run rule, true quadrangle weights +2,0,−2, the universal gate occurrence descent and automatic-simple one-or-zero-M faces, the irredundant eligible-corner capacity, and the analytic zero-deficit two-M decagon exclusion (including its repaired dangling matching leaf). No old 13/5 small-face upper bound, original saturated-minimum-D convention, or F4/F5 support cap is needed in this unified route.

## 1. Pick a first counterexample and normalize

Assume there is some counterexample at t<=8 and choose its smallest positive paid count. Keep exactly n=2t+1 old labels; restriction deletes other old stars and cannot increase paid budget. At t=1 the binary bank has at most two assignments and cannot contain three nonempty disjoint traces, so t>=2.

Every safe normalization deleting at least one paid pair while losing at most two old words is impossible: if the smaller paid count remains positive, the surviving count is at least 2t−1>=2t'+1, contradicting minimality; if the deleted pairs leave zero paid coordinates, the surviving count is at least 2t−1>=3 but the bank has one empty-coordinate state. In particular delete no globally fixed pair (all individual hidden signs feasible); there are no singleton-contact old words (their entire literal fibre can be removed and opposite fixed), and no adjacent double S words with matched other endpoints (their two old traces partition the common literal fibre). A zero-contact old covers the full bank and cannot coexist with another old. All direct old contacts can be made semantically irredundant by deleting redundant requirements preserving their trace, with a resulting smaller-degree old suppressed if degree two; if degree one, the safe smaller-paid contradiction applies. No saturation assumption is imposed after this pruning. Thus surviving remaining olds have degree>=3 and irredundant contacts.

Q retains every physical M edge and C contact, suppressing each degree-two old to its actual S path. Join components if needed by auxiliary bridges between hidden poles, choosing original crossing-component comparisons first so that all these added reduced edges avoid crossing the actual original graph; any truly disconnected physical components can be joined by exterior arcs. Matching contributes no old degree thereby. Universal normalization gives a connected simple triangle-free reduced graph with no three consecutive S sides in any facial walk, and faces of length>=4 in this nontrivial old-clique setting (a connected length-two face would be a lone edge with degree-one ends; the graph contains many more poles and old requirements). Define r=n−m remaining olds, D=sum_remaining(degree−3)>=0, b auxiliary joining bridges, X=(1/2)sum_faces(ell−4), integer and nonnegative. Euler gives

    n=3t−4−D−X−b,
    D+X+b=t−5.

With P the actual pure-C corner number and δ=r+D−P>=0, the exact weight identity (zero-old quadrangles have weight −2) is

    2n−4t = W_long−δ−2c_0 = 2.

If X=0 there are no long faces and this equality is impossible, since δ,c_0>=0. Hence X>=1 without invoking any other asymptotic bound. The Euler equation immediately excludes t<=5. It remains to treat t=6,7,8.

By the new eligible-corner capacity, every good long face with at most one M dart and no joining bridge is automatically simple and its ordinary eligible corners sum to exactly its weight. Hence W_good<=δ in this normalized irredundant realization, even when D>0. Call the others bad. Therefore

    2 = 2n−4t <= W_bad−2c_0 <= W_bad.

Every bad face without a joining bridge has M>=2, and w_F=ell−O−3M<=ell−6. These are exact occurrence-level weights, with no simplicity assumption on bad faces.

## 2. No auxiliary bridges at t<=8

We have X>=1 and D+X+b=t−5<=3. If b>=2, necessarily b=2,X=1,D=0,t=8. A face with k joining bridges arises by merging k+1 original component-face boundary walks, inserting the bridges' 2k darts. Each original component has no isolated vertex and no loop, hence each such source face boundary has length>=2, so the resulting face length>=4k+2. If the two bridges are in different faces, each length>=6, consuming total excess>=4>2X. If in one face, length>=10, also impossible. Thus b<=1.

If b=1, X<=2. The one bridge face length<=8, and its two source boundary lengths sum to at most six. Each is at least two and not three (triangle-free simple graph), so the only pairs are 2+2 or2+4. The length-two face of an original component must be a single immediately reversed edge with degree-one ends; it cannot be S (each hidden endpoint retains its matching) or C (old degree>=3), so it is an isolated M pair with weight -4. A source face of length four has weight at most4 by the elementary formula. The bridge contributes no old corners, M or S darts, so the merged bridge face has weight<=0. It consumes at least two excess; all remaining bad faces have total excess<=2, hence ell<=6 and w<=0. Thus W_bad<=0, contradiction. This explicitly accounts for the possible isolated matching-pair components and does not assume bridge lobes have length>=4.

Therefore b=0 for any first counterexample with t<=8.

## 3. If X<=2 (including t6,t7 and positive D at t8), the gap is impossible

Every bad positive-weight face must have length at least eight. Indeed M>=3 gives w<=ell−9; M=2 with O>=1 needs ell>=O+7>=8; and M=2,O=0 gives at most two S runs, each at most two S sides, so w=S−4<=0. When X<=2 total excess<=4, at most one positive bad face exists, of length eight; in that case M=2,O>=1 so w<=1. All other bad weights nonpositive. Thus W_bad<=1<2, contradiction.

At t=6,7, the Euler equation gives X<=1,2, respectively, so both excluded. At t=8 it excludes every D>=1. Thus the only remaining hypothetical case is t=8,D=b=0,X=3.

## 4. The sole two-M decagon at t8

Total excess6 and the previous positive-bad length>=8 bound allow at most one positive bad face. W_bad>=2 requires that it alone have weight>=2. Since ell<=10, M>=3 gives w<=1; M=2,O=0 cannot be positive; M=2,O>=3 with w>=2 requires ell>=11, impossible. M=2,O=1 needs S>=5; its three S runs between the two matching gaps and one old are all nonempty, each length1/2. The old's two boundary negatives force the first and last matching transition poles negative (by disjointness from an adjoining S word if run1, or by the outer-incompatibility of S-S if run2); those are the two endpoints of the middle run. With middle length1 this overlaps its S word, with length2 the endpoints are incompatible, impossible. Thus only M=2,O=2,S=4,ell=10,w=2 remains, using all excess.

Every quadrangle has S=M side counts, so total difference 2m−2t equals the long difference4−2=2, yielding m=9,r=8. Its total weight is 18+24−32=10, long weight2; hence 2a−2c_0=8 for pure and zero-old quadrangle counts. Low-old pure capacity a<=4 forces a=4,c_0=0 and δ=0. Thus both old corners of this sole long face are degree-three and have one pure capacity. This is the exact hypothesis of b5-two-M-zero-deficit-decagon-analytic-proof.md. Its repaired repeated-M dangling-leaf case, other analytic nonsimple lobe splices, and simple face 1+5/2+4/3+3 virtual-S run contradictions exclude it. No local signed bank enumeration remains in this route.

There is no first counterexample at t<=8. The constructive lower 2t proves c(t)=2t for each such t. The separate earlier complete computational proofs remain independent checks of many of the same finite values. This proof concerns the original plane polar clique projection, not arbitrary demand graphs or arbitrary paid counts.
