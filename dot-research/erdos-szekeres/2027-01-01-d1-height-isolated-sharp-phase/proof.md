# Sharp height-and-isolated-label phase in the d=1 sector

Notation: a,b≥1 are the first and swapped-direction cup bounds, d≤1 the common negative-slope lower-chain bound, K=a+b+s with s≥0 the convex size bound. The C partial order is x increasing,y decreasing; let its height be at most h. B edges are positive-slope. Let z be an upper bound on the number of isolated C labels (no incoming or outgoing C edge). Put N=a+b,
```
F=binom(N,a), G=binom(N−2,a−1).
```

## 1. General upper bound and an exact high-surplus regime

For every h≥2 the following actual geometry bounds hold independently of K:
```
|P| ≤ F+(h−1)G;
|P| ≤ F+(h−2)G+z;
hence |P| ≤ F+(h−2)G+min(z,G).
```
For h=1 all pairs are B and ordinary cup-cap bound gives F; with a bound z on isolated labels the exact answer is min(F,z) since all labels are isolated and K≥N. The high-surplus constructions below require h≥2.

The first upper is the outgoing positive-edge rank ideal argument, generalizing the height-two proof: each B edge p→q labels a pair (u,c) of maximal all-B cup/cap lengths starting with it, in [a]×[b]. Its label is in the downclosed ideal D_p but not D_q, since otherwise comparison with a witness outgoing edge at q extends one of the two maximal chains at p. Hence all points with the same ideal form a C-chain of length at most h. If an ideal is repeated, choose two of its labels p<q. The negative edge p→q permits prepending it to every B cup at q, so width(D_q)≤a−1; its reverse in swapped coordinates can prepend every positive cap at p (reciprocal slopes), so height(D_p)≤b−1. The common ideal belongs to the smaller (a−1)×(b−1) rectangle. Of F possible ideals in the full rectangle, at most G can have multiplicity>1 and each multiplicity≤h. This proves F+(h−1)G.

For the second upper, remove every isolated label, leaving a stock with no isolated and C height≤h. If empty the bound is trivial. Classify all C sources (outgoing, no incoming) into level1 and C sinks into level h. Each remaining label has both incoming and outgoing C; assign it the length in points of the longest C chain ending there. Its rank is at least2 and at most h−1, since it has a further C successor. Each level is B-only: this holds for sources/sinks by definition, and two middle labels with equal ending rank cannot have a C edge. Levels may be empty and are not required contiguous in x.

Within the first level every positive cap can append a C edge in swapped coordinates at its starting apex, so cap length≤b−1 and cup≤a. Within last level every positive cup can prepend its starting label's negative incoming edge, so cup≤a−1 and cap≤b. Each middle level has both reductions, cup≤a−1,cap≤b−1. The ordinary cup-cap count gives total nonisolated at most
```
binom(N−1,a) + (h−2)binom(N−2,a−1) + binom(N−1,a−1)
=F+(h−2)G.
```
Adding z proves the second upper. This argument uses real chain attachments, not a layered permutation assumption. In particular all nonisolated stocks of height≤h obey F+(h−2)G, even with arbitrary interleaving.

## 2. Entire sharp upper when K≥N+h−1; sharp nonisolated upper sooner

For h≥2 choose h negative-layered positive-slope blocks B_1,...,B_h with cup/cap parameters
```
B_1=(a,b−1), B_h=(a−1,b), B_i=(a−1,b−1) for 1<i<h.
```
Take their usual cup-cap extremal sizes. Centers are (i,A−i²), i=1,...,h, with A>h². They are strictly x increasing,y decreasing, and strict cap (cross slopes −i−j). Thus at sufficiently small scales all cross-block edges negative and every cross-three-block triple cap. Internal slopes positive. As in the layered theorem, d≤1, directions≤a,b, largest convex exactly N+h−2 (max initial cap plus one point every intermediate block plus max terminal cup). C height exactly h, each label C-nonisolated, total F+(h−2)G. This attains the no-isolated upper whenever K≥N+h−2, and includes h=2.

To attain the general upper, add an isolated positive-slope W block with (a−1,b−1), size G, centered at W=(0,0). The slopes W→B_i centers are A/i−i, positive and strictly decreasing in i. Choose any split k∈{1,...,h−1}, e.g. k=1. Fix a positive open interval strictly between the two consecutive slopes W→B__(k+1) and W→B_k. By positive affine shear/scaling of each internal stock, all its slopes can be made to lie inside this common interval. Now place each block at its center with sufficiently small scale. Consequently:
- W→early B_i (i≤k) are high, strictly greater than all internal slopes;
- W→late B_i (i>k) are low, positive and strictly less than all internal slopes;
- all B_i→B_j cross slopes remain negative.
All centers and internal points have distinct x,y projections; shrinking gives GP (mixed triples with two labels in one block have internal slope distinct from any cross slope; three centers preserve strict sign). W is C-isolated and height remains h.

The first-direction cup bound a: a chain within a block satisfies it; a chain beginning W and crossing into an early high block can follow at most a−1 internal W steps but no later internal steps, since the cross slope is higher than every internal slope. A chain crossing into a late low block cannot have preceded the low edge with internal W slopes, but may continue at most a−1 positive cup steps in that terminal block. A chain crossing between negative B_i,B_j can't precede the negative edge by internal positive slopes and may add at most a−1 positive steps in terminal block. It cannot take more than one negative cross edge in a cup because any three distinct B-block centers form a cap. Nor can a positive W→B edge precede a negative B→B edge in a cup. These exhaust possibilities. In swapped coordinates, the B_i order reverses, parameters exchange cup/cap, early/late W cross slopes exchange high/low via reciprocals, and B-to-B cross slopes remain negative and three-block C triples still caps (axis swap reverses orientation and reversal of labels reverses it again). The same argument gives b. 

Convex subset inside one block or without W as above. For convex subsets using W and h'≥1 selected B blocks, every used intermediate B block after the first and before last contributes at most one point; all selected B blocks except last lie strictly above the W-to-last chord (positive W edge then negative cross, hence cap), and only the first B block can add upper-chain cap steps because after that the incoming/outgoing edges are negative. Terminal block may add lower cup steps after the W-to-last edge.

- All selected blocks early: W can contribute at most a points (initial cup a−1); first B block adds at most b−1 upper cap points beyond its representative; final B block cannot add lower cup points after a high incoming edge. Count≤a+h'+b−1=N+h'−1.
- All selected late: W may contribute b points (initial cap b−1); first B block cannot add cap points after low W edge; terminal B block adds at most a−1 cup points. Count≤b+h'+a−1=N+h'−1.
- Mixed early/late: initial W contributes a singleton (upper leaves high and lower leaves low, so neither internal chain can precede the respective edge), first B block may add cap at most b−1, terminal may add cup at most a−1. Count≤1+h'+b−1+a−1=N+h'−1.

These arguments include the one-selected-block edge case, which is one high or one low case (standard two-block cup-cap combination). Therefore χ≤N+h−1. Equality by taking one W point, a longest B_1 cap, one point in each intermediate B_i, and a longest B_h cup. The upper chain starts W→B_1 high, goes through B_1 cap then all negative cross edges to last B_h point; strict decreasing cross slopes follow the strict cap center chain. The lower chain starts W→B_h low then the positive increasing B_h cup. Common endpoints only; gives exactly N+h−1 real convex vertices. Size F+(h−2)G+G.

If z≤G, take exactly z labels of the W block, retaining all other B blocks. Removing labels cannot increase any direction or convex cap; C height stays h and isolated labels are exactly those z. Any positive z retains the same convex witness with one W point. Hence for K≥N+h−1 the full upper F+(h−2)G+min(z,G) is attained under the isolated upper budget z (choose min(z,G) in W). For z=0 the sharper K≥N+h−2 regime already proved above applies. For z≥G one may use all W, as budget is an upper not exact requirement.

This is an upper/lower equality over true geometric point sets in that parameter regime. No claim is made that arbitrary d1 stocks are layered.

## 3. Conjecture for the low-surplus regime (unproved)

For every fixed h≥2, isolated-budget z≥0 and K=N+s≥N, the natural exact height-aware formula is
```
T_(h,z)(K;a,b,d≤1) ?= F + min( s G, (h−2)G+min(z,G) ).
```
Here both h,z mean upper bounds. The lower is already attained by the constructions: if s≤h−2 take s+2 negative-layered blocks and no W; if s≥h−1 take h blocks and up to G W labels. The high-surplus upper is proved above; the lower surplus upper in general remains open. At unrestricted h≥K this reduces to the existing d1 sector formula, while at h=2 it isolates the previously missing s=0 isolated branch. This theorem is a genuine sharp refinement by the C-poset height and isolated budget, not a solution of the full sector or ES.

## Native controls

Exact integer realizations of the cap-center construction cover several a,b,h and isolated choices, including h≥3 and both a=1,b=1 boundaries. The verifier checks actual x/y directional ranks, d≤1, true maximum convex size, C-poset height, isolated count, all strict orientations, and both upper formulas. Random real controls use other permutations and verify the ideal multiplicity and B-only rank layering; abstract ranks are not used in lieu of geometry.
