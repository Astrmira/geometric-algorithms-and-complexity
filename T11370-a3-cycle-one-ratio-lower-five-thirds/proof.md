# A3 cycle-rank-one genuine optimal residual ratio approaches 5/3

Let T(1) be the supremum of the original A3 residual length ratio (C_opt-W_0)/(U_opt-W_0) on planar GP unique-nearest stocks whose unique unrestricted length optimum has cycle rank exactly1 and positive residual. Previously we had examples >1, then the sharp 2 beta crossing-cover law even at an optimizer; these did not give a sharp ratio. Here a six-site rational family proves T(1)>=5/3, as a supremum. The earlier improved upper 2(1+M)~6.392 remains. The exact value of T(1) is NOT closed.

## 1. Coordinates and forced nearest edges

Let delta>0 rational tend to0, eta=delta^4, k=5/4. Six stations, denoted a,b,c,d,e,f, are

a=(0,0), b=(1,0),
c=(-1,delta), d=(-1-eta,delta(1+k eta)),
e=(3/5,23/(20 delta)),
f=(3,17/(5 delta)).

For delta sufficiently small the nearest graph is exactly F0={ab,cd,be,ef} with all nearest unique. Indeed |ab|=1, |ac|^2=1+delta²>1, |ad|>|ac|; |bc|^2=4+delta², |bd|>|bc|; cd is vanishingly short. Thus a and b select each other, c and d select each other. For target e the squared comparisons c versus a and c versus b are

|ce|²-|ae|²=delta²-1/10 < 0,
|ce|²-|be|²=delta²+1/10 > 0.

Furthermore |ae|²-|be|²=1/5>0. Comparing d versus c at e gives

|de|²-|ce|²
=2eta[(3/5+1)-k(23/20-delta²)]+eta²(1+k²delta²)
=2eta[13/80+k delta²]+eta²(1+k²delta²)>0.

Hence b is uniquely closest local site to e. The distance ef is asymptotic to (9/4)/delta, larger than be~(23/20)/delta, so e selects b. Conversely f selects e since |ef|~(9/4)/delta while all four local sites have f-distance~(17/5)/delta. All near-local competing edges to e,f have diverging lengths. The forced graph has two components {a,b,e,f} and {c,d}; n-2=4 edges.

For top target f the pair d versus c has

|df|²-|cf|²
=2eta[(3+1)-k(17/5-delta²)]+eta²(1+k²delta²)
=2eta[-1/4+k delta²]+eta²(1+k²delta²)<0.

Also |cf|²-|af|²=1/5+delta²>0; the d-c difference is O(eta), so |df|>|af| for sufficiently small delta. And |bf|<|af| since x_f=3>1/2.

These orders give three compulsory residual row groups, after excluding any optional edge incident to e or f (its length tends to infinity whereas the proposed residuals below have bounded cost):
- c->e: only b among local neighbors improves c (a and d do not).
- d->f: only a,b among local neighbors improve d (c does not).
- a->c: only c,d among local neighbors improve a (b does not).

Thus bc is required, d needs ad or bd, and a needs ac or ad.

## 2. Actual navigating graphs and crossings

Define G_U=F0 union {bc,ad}, and G_C=F0 union {bc,ac,bd}.

Every row of G_U is strict: a approaches c,d via d, b directly; b approaches c,d via c, a directly; c approaches d directly and b directly, a via b since |ba|=1<|ca|; d approaches c,a directly and b via c since |cb|<|db|. All low-to-e,f rows: a improves via b because x_e,x_f>1/2; b improves via e; c improves toward e via b and toward f via d; d improves toward e via c and toward f via a. The last four comparisons were just proved. The e,f sources navigate to each other directly; e toward any local target via b and f via e, since their vertical separations dominate and |ef|~(9/4)/delta<|f-local|~(17/5)/delta. Thus G_U fully navigates.

G_C retains same top chain and all c rows; a approaches c,d via c (cd vanishingly short); b can approach d via new direct edge; d approaches a via c (|ca|<|da|), b directly, c directly, toward e via c and f via b (|bf|<|af|<|df|). Hence G_C fully navigates too.

The segments ad and bc cross properly: line bc has equation y=delta(1-x)/2. At a the line lies above ground. At x=-1 the segment ad has y=delta(1+k eta)/(1+eta)>delta (k>1), so it passes from below to above before x=-1, inside both segments. This excludes ad from any plane graph retaining bc. All G_C low edges are plane: ac lies on or below the bc line (touching it at c), bd lies on or above it (touching at b), segment cd lies above it except at c and shares endpoints with its adjacent edges. Edges ab horizontal, all c,d endpoints strictly above it; nonincident pairs are disjoint. be and ef lie on the right of x=3/5 and run upward (except their junctions), above the low graph for ef; be shares b with its low edges and cannot cross the left-side ac/cd. Thus the claimed plane navigator is actual, with strict nonincident noncrossings.

## 3. Unique optima, exact limiting ratio

Every navigating graph includes F0, since nearest relations forced. The two candidate residual costs are bounded, so no additional edge to distant e or f can be in an optimum for small delta. By the first group above bc is then required for c->e. For d->f and a->c, buying ad alone pays both, while omitting it requires both bd and ac (cost |bd|+|ac|>|ad| for small delta since limits are3 vs1). No cheaper additional edges can compensate because these are distinct compulsory row groups and all costs positive. G_U feasible, hence the exact unique unrestricted optimum has residual {bc,ad}. Since it has six edges on six vertices, beta=1. In a plane graph bc remains required (same long-edge exclusion). It forbids ad by proper crossing, so ac and bd are both required. G_C feasible, hence is unique plane optimum.

Subtract common F0 cost. As delta→0,

U-W_0=|bc|+|ad|→2+1=3,
C-W_0=|bc|+|ac|+|bd|→2+1+2=5.

Therefore (C-W_0)/(U-W_0)→5/3. All coordinate expressions are rational at rational delta; strict order inequalities and both optimality gaps are open. If a particular delta has incidental collinearity or unrelated distance tie, perturb generically within these strict margins, also retaining genuine crossing and strict plane pair separations, with perturbation tending to zero along the family. This supplies GP and all unordered distances distinct without changing limit. The concrete samples below already have no such degeneracies. The extreme remote-target geometry is essential: a tiny displacement of the paired sites c,d produces opposite preference orders for e and f, forcing distinct residual cover assignments. This is not an abstract combinatorial row matrix.

## 4. Exact native replay

For delta=1/K, eta=delta^4, uniformly scale actual coordinates by 20 K^5 to integer coordinates. check.js runs K=4,5,8,10,16,32,100,1000,10000 using BigInt squared distances/orientations, explicitly finds unique nearest and all strict rows, verifies the three local compulsory groups and actual crossing/plane properties. It exhausts all 2^11 masks of nonforced edges for each stock, with lower/upper Euclidean length bounds by integer square roots at denominator 10^9. Across 9 actual GP and all-pair-distance-distinct banks, 18432 masks, 8784 feasible unrestricted (8775 strict competitor cost comparisons) and360 feasible plane (351 strict competitor comparisons), 540 row tests, 216 strict nearest comparisons,189 plane-pair tests. The ratio at K=10000 is rigorously enclosed in [1.666666665833,1.666666665834], tending to 5/3 from below. The exact asymptotic argument establishes the sup lower; finite results corroborate it rather than extrapolate.

## 5. Open distinction and conjectural intuition

The 5/3 constant arises naturally because the one long mandatory residual in the limiting near-collinear core has length twice the short crossed residual and the plane repair needs one extra long such edge. It would be intriguing if the sharp unique-NN beta1 worst ratio were exactly5/3 (unproved). A larger ratio could arise from forced-nearest satellites that decouple |ab| from |ac|, or from larger cyclic structure with multiple distinct target directions demanding additional long repair edges. The previous exact beta1 upper6.392 is not evidence for a sharp5/3; this paragraph proposes no settled result.
