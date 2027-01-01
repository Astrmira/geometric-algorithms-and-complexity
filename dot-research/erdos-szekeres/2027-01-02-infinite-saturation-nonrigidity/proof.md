# Infinite family of saturated d=1 sectors without any ordinary complementary projection

We prove a genuine infinite-rank counterexample to ordinary linear-projection saturation rigidity, not a counterexample to the sector cardinality conjecture or Erdős–Szekeres. For every integer M≥3 there is a real planar GP stock P_M having precisely binom(2M,M) labels, a=b=M, common negative-slope cup limit d=1, and maximal convex size χ=2M, yet **no strict linear projection with both ordinary cup and cap lengths at most M**.

More generally the same geometric amplification constructs, for all integers A,B≥3, actual T(A+B;A,B,1) stocks of size binom(A+B,A). The nonrigidity conclusion below is for the balanced M,M case, not claimed for arbitrary unequal A,B.

## 1. Exact 20-center data and Pascal identity

Use the 20-point real nonrigidity counterexample from the earlier packet; here its centers are listed in increasing x order in input.json. All x,y coordinates are strict, all triples are GP, no two distinct chords are parallel, and the directions satisfy central a=b=3,d=1,χ=6. The earlier independent verifier proves every strict projection has a cup or cap of ≥4 edges.

Let u_i be maximum ordinary cup (lower chain) length ending at center i. Let v_i be the sum of the longest positive-slope B cap starting at i and the longest negative-slope C cup starting there. This is exactly the relevant second-direction local constraint. Let H_ij be the maximal convex number with common left/right endpoints i<j, equivalently the sum of their longest endpoint cups and caps. The attached data contain these exact integer lists and the following choices:
```
E = 0,1,1,2,2,2,3,3,3,3,1,2,2,3,3,3,2,3,3,3
F = 3,3,3,3,3,3,2,2,2,1,3,3,3,2,2,1,3,2,1,0
```
Independent rank-DP replay checks E_i≥u_i, F_i≥v_i, E_i,F_i≤3, and F_i+E_j≥H_ij for every i<j. The maximum E_i+F_i is 5, and the exact integer polynomial identity is
```
Σ_i z^(E_i) (1+z)^(5−E_i−F_i) = (1+z)^5.
```
Its coefficients on both sides are 1,5,10,10,5,1. Multiplying by (1+z)^(A+B−5) gives
```
Σ_i binom(A+B−E_i−F_i,A−E_i) = binom(A+B,A)
```
for all A,B≥3. This identity is a full coefficient identity, not an asymptotic coincidence.

## 2. General high-positive-slope sector amplification

At each center p_i place a sufficiently small homothetic copy of an actual classical ordinary cup-cap extremal stock F(A−E_i,B−F_i), of the exact binomial size. For zero parameters it is one point; if both parameters are positive the two indicated bounds are attained by the usual recursive high-cross-slope construction (the same F stock as main sector.md). Its local coordinate x and y orders are strict. Apply a positive affine shear and scale before placement so all its chord slopes belong to a chosen open positive slope interval. Choose all these intervals strictly above every finite center slope and, in addition, strictly increasing/disjoint with old center x order. A sufficiently strong positive shear and small positive vertical scaling achieve any prescribed such interval. For each fixed A,B this is a finite collection of strict constraints.

Take scale ε>0 for each translated local stock small enough. All cross-center B/C signs agree with those of center edges, and every triple using three distinct centers has its original strict orientation. Every cross slope is below all internal slopes. Mixed triples with two same-center labels are GP because internal slopes differ strictly from all cross slopes. Thus the physical stock is GP with strict x/y projections.

The common negative-slope cup bound is unchanged: a C chain can use at most one label from each local positive-slope cluster, and the center C triple orientations are preserved. Hence d≤1.

An x-increasing lower (cup) chain spanning different clusters can contain extra internal edges only at its LAST cluster: before a cross edge an internal positive slope is too high for increasing slopes, after the final cross it may append local cup edges. Its center representatives give a center cup ending i of length≤u_i, and it adds at most A−E_i local edges. Thus its length≤A. Within one cluster the same bound holds.

For the second directional bound start at a common label and use the original B cap outgoing plus C cup outgoing convention. The B cap may contain extra internal positive edges only at its FIRST cluster because the internal slopes exceed all cross slopes; C cup uses only center representatives. The center B cap and center C cup start in that same center j and have combined length≤v_j. The local B cap adds at most B−F_j. Thus this direction has length≤B.

For a convex subset spanning centers i..j with i<j, its lower and upper chains run between common leftmost/rightmost actual labels. The internal high slopes permit extra local cup edges only at the last center and local cap edges only at the first. Any intermediate center contributes at most one actual label: if it appeared on both boundaries, its strict orientation with the endpoint centers would have to lie on both sides of the endpoint chord, contradicted by sufficiently small scales and old GP. Its center representatives therefore give a center convex set with at most H_ij labels, and the first/last local extensions add at most (B−F_i)+(A−E_j). This equals at most A+B by the exact pair inequalities. Single-cluster convex sets have size at most A+B as well. This proves the claimed sector restrictions for genuine placements. The binomial sum identity proves exactly the required physical point count.

For M≥4 every local parameter M−E_i and M−F_i is positive. In particular E_0=0 and F_19=0 force true cup and swapped cup maxima M in those two local stocks. The exact center endpoint relation H_(0,13)=6=F_0+E_13 permits a center convex set with six labels, attaching local cap M−F_0 at the first center and local cup M−E_13 at the last center; the strict high-slope inequalities make the augmented convex chains valid. Its size is exactly 2M. C edges remain present. Thus all balanced directional and convex maxima are exact. At M=3 we may simply take the original 20-center stock.

## 3. Robust center-tie test

To extend nonrigidity to every real projection direction of an amplified stock, we need a slightly stronger finite property of the centers than only strict directions. For each of the 190 undirected old chord normals, there is exactly ONE tied old pair (because the 380 directed critical rays are distinct). Delete either of those two labels, in turn, and in the remaining strict 19-label order compute its true maximal cup and cap. For at least one of these two deletions and at least one chain sign, the rank is ≥4 in every case. The independent exact bank gives maximum 4 at 108 of the old normals, 5 at 82 of them, no failure. The opposite directed normal just exchanges cup/cap. This provides a strict old 5+-label chain that persists in a neighborhood even of every center critical direction. On any generic center direction the main 20-point direct certificate already gives such a strict chain.

## 4. Uniform nonrigidity for every balanced M, including all critical/near-critical directions

Fix M≥4 and the finite local stocks chosen in Section 2, with strictly ordered disjoint positive slope bands above all center slopes. We prove that sufficiently small ε guarantees lack of any strict ordinary complementary M/M projection. The quantifier is for every fixed M and chosen internal shapes, there exists ε_0>0 such that every 0<ε<ε_0 works. No uniform ε_0 across growing M is asserted.

If false, take ε_k→0 and unit directed observation vectors w_k of allegedly good strict projections. Pass to a subsequence w_k→w. Opposite direction swaps cup/cap, harmless because the bounds coincide.

**Case 1: all directed internal positive-x chord vectors have the same strict sign of projection on w.** Reverse w and the corresponding w_k if needed so this sign is positive. For all sufficiently large k each cluster's internal projection order is its original x order, with its exact local cup/cap ranks. If w is generic for centers, use the original noordinary certificate; if it has a center tie, use the strict 19-label chain of Section 3. In either case there is a strictly w-projected center chain of at least four edges of one sign. All its center projection gaps and triple signs are strict, so its distinct clusters and order persist under the small ε_k and neighboring w_k, even if other unrelated clusters interleave.

If this is a cup, choose the center of largest original x among that chain (a local x-peak, possibly an endpoint). Incoming center edge, if present, has positive x displacement; outgoing, if present, has negative x displacement. Since the internal slopes exceed every center slope, inserting the local cup chain at this peak preserves the necessary positive mixed triple determinants: incoming cross then internal is positive, and internal then outgoing is positive. If the peak is an endpoint only one check is needed. For a cap choose the center of smallest original x (local valley); the same determinants are negative in the corresponding positions. The internal chain of appropriate sign has at least M−3 edges because E_i,F_i≤3 and both parameters are positive. Hence the amplified chain has ≥4+(M−3)=M+1 edges, contradiction.

**Case 2: some internal chord has zero projection on w or the signs of internal directed positive-x chords are not all the same.** After sign reversal if needed, w has components w_x>0,w_y<0 with threshold −w_x/w_y lying in the overall positive internal slope band. This follows because all internal directions have positive x and strictly positive slopes, and a zero or mixed sign forces the threshold to lie between their minimum and maximum slopes. All center slopes lie strictly below that entire band. Therefore every center chord of positive x displacement has strictly positive w projection, so the center projection order is exactly the original x order, with no center ties.

In that x order the centers have a cap of length≥4 (x-cup≤3 and no ordinary 3/3 projection). Take such a cap with first center i and last center j, i<j. Internal chord slopes at i are ALL strictly smaller than those at j, and the projection expression w_x+w_y s is strictly decreasing in slope s. Hence either all relevant internal chord projections at i are strictly positive, or all those at j are strictly negative. If any at i is nonpositive, every one at j is strictly negative; otherwise use i. In particular even at an exact internal critical direction, at least one of these two endpoint clusters has strict uniform order, with the sign stable for w_k near w.

If the first cluster is forward, prepend its local cap of length M−F_i≥M−3. If the last cluster is backward, append the reverse of its original local cup of length M−E_j≥M−3 (reversal makes it a cap). Both insertions preserve the strict mixed cap signs by high internal slopes and the indicated order. All center gaps are strict, so this witnesses ≥M+1 cap edges for all sufficiently large k. Again contradiction.

These cases exhaust directions. The compactness argument gives the uniform all-direction conclusion for each fixed M. It includes projection-critical mixtures and cluster interleaving, rather than merely the generic center sectors. It proves the infinite family theorem.

## 5. Actual 70-point exact control

For M=4, each local parameter pair has at least one coordinate equal to 1. Thus one can use a single positive-slope cup or cap parabola arc of the appropriate length, rather than general recursive stocks. If center i has (a_i,b_i)=(4−E_i,4−F_i), with a_i=1 or b_i=1, use r=0,...,max(a_i,b_i) and exact integer points
```
Q_(i,r)=10^6 p_i + ( r, (1000+20i)r + σ_i r^2 )
σ_i=+1 if b_i=1, −1 otherwise.
```
There are exactly 70 real points, with distinct x/y, 54,740 nonzero determinants, exact a=b=4, χ=8, and 13,775 x-increasing/y-decreasing triples all cap. The independent Node geometry generator verifies the actual coordinates, directional and convex maxima, then enumerates all 4,806 distinct directed chord-normal rays and their strict projection sectors. Native C++ independently computes each sector's maximum cup and cap lengths, and its full profile equals the stored ordered profile. There are zero ordinary 4/4 directions, minimum over sectors of max(cup,cap)=5. The control is a true finite construction, while the infinite statement follows from the analytic compactness proof, not extrapolation.

The two numerical center properties (admissible E,F and robust tie test) and complete 70-point profile are small exact finite assertions supplied with verifier. The theorem does not require any conjectural global sector upper bound.
