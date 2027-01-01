# Generalized pebble sets as nonnegative odd-star chain decompositions

## Scope and external relationship

This is the higher-multiplicity structural extension of T14630, and a direct bridge back to the still-open A4 continuous carving problem. Let P be any strictly convex m-gon, m≥3, including arbitrary concurrence of original diagonals. Work with line-null measures on its full open arrangement chambers. A k-fold pebble measure is nonnegative and has mass k in every original vertex triangle (and hence total k(m−2)); real nonnegative weights are allowed, or integer weights with distinct physical representatives in the indicated open chambers.

Iga–Maddox, *Pebble Sets in Convex Polygons*, DCG38 (2007), 680–700, §6 p.700 suggested arbitrary positive k. Primary source https://link.springer.com/content/pdf/10.1007/s00454-007-9030-1.pdf#page=21 . Iga's earlier JMM 2005 preliminary abstract *The semigroup of equitable distributions of points in a convex polygon* (received 2004-10-05), https://jointmathematicsmeetings.org/meetings/national/jmm-archive/1003-05-1446.pdf , already discusses the graded semigroup, possible nonunique prime decomposition, and a free abelian basis after allowing signed region points. We do **not** claim those general semigroup facts as new. The exact admissible odd-star edge-chain representation, nonnegative winding field, A4 second-step winding identity and explicit unbounded prime-degree construction below are proved here; the abstract does not state these formulas. A targeted search did not identify an equivalent later primary result, but not an exhaustive priority assertion.

## 1. Exact chamber-to-star correspondence

Let D be any auxiliary strictly convex m-gon with vertices labeled e_0,...,e_{m−1} (in original hull-edge cyclic order); its positions need not be geometrically related to P. Use the free abelian oriented edge-chain notation [a,b]=−[b,a] on pairs of distinct dual labels, extended to real coefficient vectors as needed.

For any actual original chamber C let S=ES(C) be its edge support, i.e. hull-edge labels targeted by fan root triangles containing C. As proved by the antipodal-ray argument in T14555, s=|S| is odd, s=2d+1 with d≥1. Namely the red directions from a strict point to the original vertices and their blue antipodes form s alternating red/blue runs; the support edges are exactly gaps between red runs containing blue, and half-turn shifts the alternating run sequence by s, exchanging colors. Thus d is integral. We restate the precise target rule for general odd s.

Write S=(a_0,a_1,...,a_{s−1}) in cyclic order. For any original root v_i, consider dual boundary edge b_i=[e_{i−1},e_i]. If b_i lies on the directed boundary chain from a_r to a_{r+1}, then the root's fan target is a_{r+d+1}: that root lies in the red run between those consecutive support gaps, whose antipodes occupy the blue gap d red runs later. Equivalently, for a fixed target dual label a_j∈S, the set of root boundary edges targeting it is exactly the directed chain between a_{j+d} and a_{j+d+1}, taken along S's forward cyclic boundary arc. Indeed r+d+1=j implies r=j+d modulo 2d+1. This opposite interval does not pass through a_j. The other labels outside S are never targets.

It follows also that the entire edge support S uniquely determines the actual chamber: it determines all root fan labels by this rule, and these labels fix the strict signs of all chord lines (each has a root endpoint and the root's fan triangles partition its strict interior angles). A full chord sign vector has at most one convex open chamber. Thus distinct physical chambers yield distinct support subsets.

Associate to C the oriented odd star cycle
                  Z_S = Σ_{j=0}^{s−1} [a_j,a_{j+d}].
Since gcd(d,2d+1)=1 it is a single directed cycle through the s support vertices, with geometric crossings allowed. For s=3 it is just the positively oriented triangle boundary. At support vertex a_j, the unique outgoing edge is to a_{j+d}, unique incoming from a_{j−d}=a_{j+d+1}. These are precisely the start and end of its opposite root interval. Therefore the oriented edge-chain coefficients of Z_S encode the first discrete difference of each target label's fan coverage on the dual boundary.

## 2. Exact edge-chain theorem for all k and all physical weights

For any nonnegative chamber weights w_C (real or integer), we prove
        w is a k-fold pebble measure
        ⇔   Σ_C w_C Z_{ES(C)} = k ∂D.                              (1)

Fix dual target label j. Traverse the linear chain of all other dual labels j+1,j+2,...,j−1, with its m−2 boundary edges, i.e. those b_i not incident j. A chamber's fan-target indicator for target j is zero throughout if j not in ES, otherwise the indicator of its opposite interval in this chain, by Section 1. Let F_j be the sum of these indicators weighted by w_C, an edge function on the chain. Its consecutive differences, with coverage zero before the initial and after the final endpoint, give the signed start count minus end count at each chain vertex l≠j. By Section 1 this is exactly the outgoing oriented coefficient at [j,l] in Σ w_C Z_{ES(C)} (incoming edge contributes negative). This argument works also for signed weights.

If all original fan loads equal k, F_j is constant k on the entire chain. Its derivative is +k at l=j+1, −k at l=j−1 and zero elsewhere. This is precisely the outgoing coefficient of k∂D at [j,l]. Since it holds for every j, (1) follows. Conversely if the chain equality holds, these derivatives agree; since coverage starts at zero before the first chain edge, discrete integration yields F_j≡k for every j, i.e. every original root fan triangle gets exactly k mass. At one fixed root these fan triangles partition P off original chords, so the total is k(m−2). Directed original caps triangulate into fans and have mass k times number of internal labels, and subtracting the three complementary caps from total gives k in every original vertex triangle. This proves the equivalence.

Therefore all generalized physical pebble sets, including integer multisets and fractional measures, correspond exactly to nonnegative coefficient decompositions of k∂D into admissible odd-star cycles. A cycle is admissible only when its support subset has an actual original chamber, not for arbitrary odd subsets abstractly. This restriction retains the entire real primal geometry. Any nonnegative integer decomposition can be physically realized with distinct points by choosing enough representatives in each corresponding open chamber. The identity does not claim ordinary triangulation-factorization at k>1.

## 3. Winding field is a nonnegative integer density

For any cyclic odd subset S of size 2d+1 in auxiliary strictly convex D, its step-d star Z_S (even if not admissible) winds about a point q off dual chord lines by an integer W_S(q) with
                  0 ≤ W_S(q) ≤ d.                                  (2)
If q is outside conv(S), winding is zero because the whole closed star path lies in conv(S) and can contract there without reaching q. If q lies strictly inside conv(S), the red rays to S occur in cyclic order about q. Let δ_j be the positive angular gap from a_j to a_{j+d}. The sum of all δ_j equals 2πd, because every successive angular gap of S occurs d times. Along the straight directed chord the actual argument increment about q is δ_j if δ_j<π, otherwise δ_j−2π (equality excluded by the dual chord-line condition). Therefore
              W_S(q)=d− #{j: δ_j>π}.
Each long δ_j covers d successive angular gaps of S. Two such long arc gap sets cannot be disjoint because their total angle would exceed 2π. In particular indices j and j+d cannot both be long, as their two d-gap sets are disjoint in a cycle of length 2d+1. The graph of prohibited pairs j↔j+d (mod 2d+1) is an odd cycle since gcd(d,2d+1)=1. Its independent-set number is d, so at most d long gaps occur. This proves (2).

Taking winding of (1), a k-fold generalized pebble measure corresponds to a nonnegative integer-winding tiling of the auxiliary dual polygon:
                     Σ_C w_C W_{ES(C)}(q)=k
for every q off all dual chord lines inside D. The reverse also holds: equality of winding functions determines the oriented edge chain, since its coefficient on any dual chord is the signed jump across a small open segment of that chord away from other chords/endpoints. Distinct dual vertices are strictly convex, so no other chord coincides along it, and a small segment avoiding all crossings exists. Boundary chords similarly compare inside and outside. Every individual winding is zero outside its support hull and hence D.

For k=1 no star with d≥2 can occur at positive integer weight: choose the auxiliary dual embedding so that the specified odd support S is regular (put all dual labels on a common circle, other labels strictly between prescribed equally spaced support points). At the center the regular star has winding d, and this value holds on a small neighborhood avoiding all its own star lines; choose a point there off every dual chord line. All other admissible stars have nonnegative winding, so weight 1 at this star would force k≥d. More generally this yields the exact occupancy upper bound w_C≤k/d directly from the chain geometry, consistent with the sharp construction in the earlier packet. All auxiliary positions may be chosen anew for this bound because (1) is independent of D. For ordinary k=1 all admissible selected stars are actual triangle boundaries; nonnegative winding cover is then exactly the dual triangulation of the preceding ordinary theorem.

## 4. The original A4 carving is exactly a second-step star decomposition

Assume m≥5 and use the standard line-null A4 shaving: nonnegative measure supported in original strict inner ear core K₂, total m−4 and load 2−e(T) in each original vertex triangle with e(T) original hull sides (equivalently open cap r−1). The ordinary edge-near chamber B_i along hull edge (v_i,v_{i+1}) is the full overlap of the two adjacent original ears; it has ES={e_{i−1},e_i,e_{i+1}}. To see the stated edge support, any triangle containing a point in B_i must include both endpoints of that original hull edge, since the same chamber has representatives arbitrarily near its strict interior. These triangles exhibit precisely e_i and its two adjoining hull edges in edge support. Thus Z_{ES(B_i)} is the boundary of the consecutive dual ear triangle (i−1,i,i+1).

Add one physical unit at each B_i to an A4 carving. Because B_i lies in an original triangle precisely when that original hull edge is one of the triangle's sides, this gives a 2-fold pebble measure. Conversely a 2-fold measure having one unit at each B_i and no other peripheral mass becomes an A4 carving by subtracting those units. By (1), subtracting the dual ear boundaries from 2∂D yields the exact target oriented chain
            Z^{(2)} := 2∂D − Σ_i ∂(i−1,i,i+1)
                        = Σ_i [i,i+2].                              (3)
Indeed every dual hull edge appears twice in the sum of consecutive ear boundaries, while their third edge is the reverse of the indicated step-two chord. The last sum is the step-two star cycle when m odd, or the union of two step-two parity cycles when m even.

Hence the original continuous carving is equivalent to the existence of a nonnegative real decomposition of Z^{(2)} into actual admissible core stars Z_S; the integer carving is equivalent to an integral one. This is a direct new topological formulation of the same open original question, not a proof of universal feasibility.

The target winding for q inside dual D off all chord lines is exactly
                  W^{(2)}(q)=2− #(dual singleton ears containing q).
Nonadjacent dual ears are disjoint, and there are at most two open ears containing any point when m≥5, so target winding is nonnegative and takes only 0,1,2. In particular it is 2 on the strict dual inner ear core, 1 in one-ear-only regions, and zero in adjacent-ear overlaps. Every core admissible star has no dual hull edge: for s=3 its support has no incident edge pair by the ordinary peripheral characterization, and for s≥5 its step skips at least two support gaps in either direction. Such a winding density is also zero in each dual adjacent-ear overlap (no nonboundary chord enters that overlap). The integer carving can use only s=3 and s=5 stars, i.e. ordinary triangles and pentagrams: an s≥7 star has d≥3, and the auxiliary embedding argument of Section 3 gives weight upper bound 2/d<1; equivalently (2) and target winding≤2 forbid it. All these are genuine constraints on the original A4 physical problem. They do not show sufficiency of these two star types or half-integral feasibility.

## 5. Integral cycle lattice and explicit signed-kernel coordinates

There is a particularly simple integral basis of the oriented cycle lattice on the complete dual graph:
        ∂(a,b,b+1),   0≤a<b≤m−2.
There are (m−1)(m−2)/2 of these. All are admissible physical peripheral triples: for original common vertex v_{b+1} of consecutive edges e_b,e_{b+1}, place a strict point near it within the fan sector of nonincident edge e_a; its support is exactly those three edges. (The point is within its own ear and only triangles containing that vertex can include it; the unique fan target gives the third support edge.)

To verify the integral basis claim, use spanning path 0→1→...→m−1. Its non-tree edge fundamental cycles, one for each i<j with j≥i+2, can be oriented as
            F_{ij}=[i,i+1]+...+[j−1,j]+[j,i].
They are the standard integer cycle-lattice basis (eliminate each non-tree coefficient using its own fundamental cycle, then a cycle on a tree is zero). The displayed peripheral triangle basis is related to them by
            F_{ij}=Σ_{l=i+1}^{j−1} ∂(i,l,l+1),
            ∂(i,l,l+1)=F_{i,l+1}−F_{i,l}
with F_{i,i+1}=0. The transformation is triangular and integral in both directions. Thus admissible star columns span the full integer cycle lattice, not just the real vector space.

Consequently the signed kernel of the chamber→star-chain map has explicit free integral basis: for each nonbasis physical chamber C, express Z_C uniquely in the peripheral cycle basis, and subtract that linear combination of peripheral unit chambers from the single unit at C. Every such relation has zero star chain, and eliminating the nonbasis chamber coordinates shows they freely generate the whole integer kernel. An ordinary pebble configuration gives one integer lift of ∂D, so all signed equitable distributions Ax=k∂D (integer k, signed integer chamber counts) are precisely this free kernel plus integer multiples of that lift. This is an explicit dual-cycle formulation related to Iga's earlier signed-semigroup abstract; we do not claim the general assertion of freeness itself new.

## 6. Unbounded irreducible multiplicity degrees

In the graded nonnegative integer semigroup of generalized pebble classes, call a solution at degree k>0 prime if it is not a sum of two positive smaller degrees. This is the classical semigroup sense suggested in Iga's preliminary abstract, not merely failure to split into ordinary sets.

For any actual chamber with |ES|=2d+1, the previous sharp occupancy packet constructs a d-fold set containing one point in that precise chamber and proves no positive integer degree smaller than d can contain any point there. Hence the constructed d-fold class is prime: any split into positive degrees d_1+d_2=d must place that chamber's point into one of the factors, but both d_i<d. This also follows from its winding upper bound above. Thus every support depth d occurring in a polygon forces the existence of a prime solution of degree d.

For every odd m=2d+1 take the regular m-gon and its center, which lies on no original chord because m is odd. Each antipodal ray lies in a different original angular gap; ES=m. Thus prime degree d=(m−1)/2 is attained. For even m=2d+2, insert one additional circle vertex sufficiently close to an existing vertex of a regular (2d+1)-gon, avoiding every antipodal equality. The original alternating red/blue runs persist at the center, with the additional red and blue each in its corresponding existing run, so ES=2d+1; same degree d attained. This proves a real family with prime degrees at least floor((m−1)/2) for every m≥3, and unbounded degrees as the polygon size increases. No upper bound on all possible prime degrees is claimed; multi-chamber interactions could force larger irreducible degrees and are a separate problem.

## 7. Independent native controls

The verifier computes all root fan labels for every actual arrangement chamber in 25 literal and deterministic rational strictly convex stocks of sizes 3–13, including three stocks with exact multiple diagonal concurrence. For every chamber and oriented dual pair it calculates the discrete derivative of its actual physical fan-target indicator and separately computes its odd-star edge-chain coefficient, comparing them exactly. It confirms uniqueness of supports, physical peripheral basis columns and their integer telescoping identities, and absence of any dual hull edge in a core star. It checks the exact winding bound for every star at every open arrangement cell in the chosen auxiliary dual embedding, using independent integer oriented ray crossings. It independently checks the step-two/dual-ear chain and winding bounds. On the archived literal m12 and m13 stocks it directly checks the old rational A4 fractional coefficients sum to the second-step chain, and the explicit integer double-pebble coefficients sum to 2∂D.

All of these are exact physical controls for the linear edge-chain operator; equality for arbitrary weights follows from the proved discrete derivative identity, not sampling weights. The integer prime construction itself relies on the prior native-verified sharp d-fold occupancy theorem. The original general A4 continuous positivity and full higher-multiplicity semigroup prime degree upper bounds remain open.

Final native replay: 25 stocks, 4921 distinct physical chambers and admissible odd supports, 572536 exact directed-pair fan derivative vs star coefficients, 2220023 exact integer winding evaluations, 647 peripheral basis generators across banks, 4911 step-two winding checks, four exact literal weighted star chain equalities. All match.
