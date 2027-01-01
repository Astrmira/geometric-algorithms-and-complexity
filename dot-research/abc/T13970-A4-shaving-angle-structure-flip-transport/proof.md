# A4 — exact angle-structure equivalence for fractional shaving, and a local flip transport criterion

## 1. Scope

Consider a strictly convex polygon V of m≥5 vertices and its full arrangement inside K=conv(V) of every nonadjacent vertex chord, together with the boundary edges. Assume all interior chord crossings are simple (two chords per intersection). We prove an equivalent **nonnegative angle-deficit formulation** of the unresolved continuous polygon-shaving conjecture; this is not an existence theorem for every arrangement. It additionally gives exact transport of such deficit masses across an isolated triple chord flip, and identifies the remaining transport issue as a localization problem, not a shortage of mass at the coarser three-chord level.

Earlier shaving requires a positive (nonnegative) measure of mass m−4 with every maximal open chord cap hitting L vertices of mass L−1 in the line-null version. Equivalently every triangle of original vertices has mass 2−e, where e is the number of original boundary edges among its sides. By replacing positive masses in open chord cells with small disks, the measure and finite cell-mass formulations are equivalent. The earlier simple-crossing smoothing proves fractional atomic and line-null feasibility are equivalent here. The angle result below is a different exact representation of that same geometric feasibility.

## 2. The angle structure and equivalence

All angles in this packet are normalized by π, so a full circle has angle 2. Prescribe:

* At each original polygon vertex, the two peripheral sectors between a hull edge and the nearest internal chord ray have angle 1/4; every other interior sector has angle 0. Its total assigned angle within the polygon is 1/2. These are assigned formal angles, not actual Euclidean angles.
* At an interior crossing of two chords, sector angles alternate θ,1−θ,θ,1−θ cyclically for some θ∈[0,1], so opposite sectors agree and adjacent sectors sum to1.

For each full-dimensional arrangement cell C having k corners, define its assigned mass

                       M_C=2(k−2−∑_{corners of C} θ).              (A)

The claim is that continuous shaving exists if and only if there is an angle structure of this form with every M_C≥0. Negative Euclidean curvature deficit is the geometric analogy: k−2−sum is the normalized negative-sum defect, not a claim that a Riemannian/CAT metric or actual hyperbolic polygon realization already exists.

### (i) Euler additivity and sufficiency.

Take any subpolygon B of the arrangement whose boundary follows chord or hull segments. Assume B is a convex polygon with q true corners and no original polygon vertex in its relative interior or strict side interiors (all cases used are K, chord-cap polygons, original vertex triangles, or wedges cut by a crossing). Its subdivision into cells has interior and boundary vertex counts V_i,V_b and edges E_i,E_b. Euler gives V_i+V_b−E_i−E_b+F=1 and E_b=V_b. Sum cell corner counts equals 2E_i+E_b; thus ∑_C(k_C−2)=2V_i+V_b−2. The sum of all assigned angles includes 2 at every interior crossing, 1 at every subdivision vertex on a straight boundary side (opposite chord rays with adjacent sectors), and the specified angles at its q true corners. Hence

              ∑_{C⊂B} M_C = 2(q−2−∑_{true corners of B} θ).       (B)

For the whole polygon the corner angle sum is m/2, so total m−4. A vertex triangle T has assigned corner angle sum e/2: each original hull edge contributes a peripheral sector 1/4 at both of its endpoints, and otherwise the wedges between internal rays have angle0. Thus mass 2−e. A maximal chord cap of L included vertices is the polygon formed by their selected arc and the two adjacent excluded endpoints; it has q=L+2 true corners and L+1 original hull edges, and so mass 2[L−(L+1)/2]=L−1. This works for all nonempty nontrivial chord caps. If all M_C≥0, place each positive cell mass in a small disk inside that open cell. The resulting measure has all required cap masses and avoids every chord line. By the maximal-cap reduction every actual halfplane satisfies shaving.

### (ii) Explicit angle recovery from a feasible measure.

Start with any line-null shaving measure ρ. At crossing x of chords (a,c) and (b,d), where a,b,c,d are cyclic original vertices, consider the four wedge triangles T_ab=(x,a,b), T_bc, T_cd, T_da in circular endpoint order. They use existing chord/hull segments. Write e_ab=1 if a-b is an original hull edge, otherwise 0. Define the sector angle at x between rays to a and b by

                       θ_ab=1−e_ab/2−ρ(T_ab)/2.                    (C)

The triangle abc is split into T_ab and T_bc along line x-b (x∈a-c); since a-c crosses another chord it is not an original hull edge. The vertex triangle law therefore gives ρ(T_ab)+ρ(T_bc)=2−e_ab−e_bc. It follows immediately that θ_ab+θ_bc=1, and analogously for every adjacent pair, so opposite sectors agree. Since wedge masses are nonnegative, each θ≤1; an adjacent angle is 1−θ and also ≤1, so θ≥0. Thus these angles are all in the allowed interval, without an independent range assumption.

For clarity, we must still prove the angle-defect masses obtained from these angles really equal the original cell masses, not just that they have the same cap sums. We give a full kernel argument.

### (iii) Complete crossing switch basis and identity of cell masses.

Let M be the number of nonadjacent chords, X the number of interior crossings, and F the number of interior cells. Insert chords one by one; a new line crosses h prior chords at distinct points and splits h+1 distinct convex cells, so F=1+M+X. The linear constraints on signed cell masses consisting of total mass and one chosen side per chord have rank M+1: if an affine linear combination of the side indicators vanished on all cells, compare the two cells on an interior chord segment away from all crossings and endpoints; only that chord indicator changes, forcing its coefficient zero. Do this for each chord, then the constant vanishes.

At each crossing x, define a local switch adding +1 to two opposite local cells and −1 to the other opposite cells. All four are distinct because cells are convex. The switch preserves total mass and every chord cap sum: for either crossed line the two signs on its given side cancel; for any nonincident line all four local cells have the same sign. Thus switches lie in the kernel, whose dimension is X.

They are independent: pair with the linear functional summing cells inside one wedge triangle T_ab associated with that crossing. The switch at x contributes ±1 because exactly one sector is inside. A switch at a different y is either wholly inside/outside the triangle (sum0), or on a straight side (two adjacent included sectors, cancel). It cannot be at the triangle's other two corners a,b because those are original vertices. Thus the X wedge functionals detect the X switch coefficients diagonally; the switches form the entire kernel. No numerical rank argument is needed. Equivalently, changing θ by ±1/2 at a crossing changes precisely its alternating switch in (A).

Now let σ be the signed cell masses produced from ρ by (C) and (A). They have the same total and cap sums as ρ by (B), even before sign acceptance. At each crossing, apply (B) to wedge triangle T_ab: its corner angles at a,b sum e_ab/2, hence σ(T_ab)=2[1−e_ab/2−θ_ab]=ρ(T_ab) by (C). Therefore σ−ρ is in the above kernel and every wedge functional is zero, so it vanishes identically. In particular σ(C)≥0 for every cell. This completes the equivalence.

The same argument shows the feasible angle structure is a faithful, affine one-to-one parametrization of the signed cell-mass solutions with the required cap sums (using the prescribed boundary angles). Positivity automatically forces θ∈[0,1]. The individual angle recovery formula is also direct from the physical support measure, requiring no linear systems.

## 3. Forced orthogonality within the ears

At the ear chord E_i=(v_{i−1},v_{i+1}), its open singleton cap contains only original vertex v_i. Any chord crossing E_i in int K must have one original endpoint v_i, as follows by strict convexity and separation by the chord. Thus inside the ear triangle all induced subdivisions are precisely a fan of triangles radiating from v_i, with consecutive bases along E_i (including the two peripheral original hull-edge triangles). The total mass on that open ear is zero by cap law, so nonnegative cell masses force every such constituent triangle's deficit to be zero.

In a peripheral fan triangle, the vertex angle at v_i and the base original-vertex angle are each 1/4 by the prescribed boundary angles. Its remaining base crossing angle must be 1/2. Moving to consecutive fan triangles, at each interior base point along E_i adjacent angles sum to1, and the next fan triangle has zero apex angle. Its two base angles must thus sum to1, forcing the next crossing angle again 1/2. Iterate on all triangles. All crossings along E_i are therefore forced orthogonal (all four sector angles 1/2). In particular consecutive ear chord intersections at corners of the inner K₂ have right angle, and every remaining interior chord segment enters/exits K₂ orthogonally in this formal angle structure. To see the latter, for a chord between a,b not itself an ear chord, the only ear complements that can restrict its segment are those at a and b (every other ear excludes both endpoints), giving its genuine K₂ segment between the corresponding ear-line crossings. The ear-sector right angles are forced irrespective of how interior mass is distributed.

Thus one may strip all zero-area ears and seek formal negative-curvature deficits in a combinatorial right-angle polygon with orthogonal-end chord network. This is a concrete reformulation for the unrestricted conjecture; we do not assert that some metric on that network must realize it.

## 4. Isolated triple flip: exact local curvature and transportation

Consider a generic deformation across a single triple concurrence of pairwise-crossing chords, with no other crossing in the small neighborhood and no other arrangement incidence events. The three chords have six distinct original endpoints. Their small triangular arrangement cell T before the flip is relabeled by the sign (+++) by orienting the three halfplanes to contain T (their common intersection is this bounded triangle near the concurrence). After the flip, the opposite sign cell (---) is the small triangle T'. The six other nearby cells persist combinatorially with their full sign patterns, and only one local corner/edge modification occurs in each. Use the same assigned crossing angles indexed by chord pair and relative sector signs, which is legitimate independently of Euclidean changes.

Let t=M_T≥0. The new triangle's three angles are opposite to their old counterparts at each pair crossing, hence equal; its mass is also t. Denote the normalized old triangle corner angles by θ₁,θ₂,θ₃, so t/2=1−∑θ. Each of the three old edge-adjacent cells (one negative, two positive signs) loses an edge: its old two nearby corner angles θ'₁=1−θ₁ and θ'₂=1−θ₂ are replaced by the single θ₃ from the missing crossing. Therefore its normalized deficit change is −1−[θ₃−((1−θ₁)+(1−θ₂))]=1−∑θ=t/2. Similarly, by reversing the flip, the other three (two-negative) cells lose mass t. All other cells are unchanged. Thus:

* If every one of the three old two-negative cells has mass at least t, the same crossing angles remain feasible after the flip.
* In particular any existing feasible angle assignment with T mass zero crosses the flip without changing any surviving cell's mass.

There is a weaker sufficient condition allowing preliminary local transport. At each of T's three crossings, orient the alternating switch to **remove** δ from T and its opposite two-negative cell and add δ to the two side-adjacent one-negative cells. If the three opposite cells together have total mass at least t, choose δ_j≥0 bounded by the respective opposite cell masses with sum t. Apply the switches; all masses remain nonnegative, all cap constraints are exact, and T is now zero. The earlier equivalence supplies feasible angles again; by the zero-triangle case one can cross the flip. This is a genuine local sufficient criterion, not a proof that it always holds.

### Coarse opposite-sector mass is always enough.

There is a useful guarantee at the level of just the three flipped chord lines, rather than all fine cells. Let A_1 be the total mass in the three full *coarse* sectors with exactly one positive sign (two-negative), and A_2 the total in the three two-positive coarse sectors. The triangle T is assumed a single full cell near this isolated flip; outside it there is no (+++) region and no (---) region. Thus A_1+A_2+t=m−4 and the sum of the three positive cap loads equals A_1+2A_2+3t.

Their common bounded triangle is strictly inside K, so every original vertex not on these three chords has either one or two positive signs. Each of the six original endpoints has a zero own-line sign and exactly one other positive sign: it cannot lie in the closure of (+++) triangle inside K, nor can the other two signs both be negative since one can perturb it slightly to the negative side of its incident line (which would realize ---). Let b count the original vertices with exactly two positive signs. Then b≤m−6, and the sum of the three included vertex counts equals m+b. Each of the three positive caps has a nonempty vertex block on both sides (their lines cross inside K) so the exact cap loads sum to m+b−3. Consequently

                  A_2+2t=1+b,
                  A_1=m−5−b+t≥t+1.                               (D)

The three coarse two-negative sectors always have *more* than sufficient total mass to zero the triangle. However the local switches use only their specific three immediate fine cells. The other chord lines may divide the remaining coarse-sector mass into many distant cells. We do not have a general procedure to localize enough of that mass at the three crossing cells while preserving the full cap system. (D) isolates a precise transport target for a possible universal deformation proof, and is not itself a flip-invariance theorem. In particular the earlier higher-depth obstruction and integer gap remain true.

## 5. Exact physical verifier

verify.py uses the actual generic 13-vertex fractional certificate of the integer-gap packet (copy in certificate.json, preserve raw integer coordinates). It constructs the entire planar chord graph by exact rational intersections and consecutive segment edges, orders outgoing rays by integer cross signs, walks every directed face, and checks its convexity and orientation. It verifies the precise dimension count 65 diagonals+715 crossings+1=781 interior faces. It reconstructs all 2860 wedge sector angles by exact Fraction formula (C), checks actual supplementary and opposite equalities, the interval [0,1], and all 117 ear-crossing orthogonality constraints. It then computes mass independently in every cell by strict rational determinant membership of the 52-point certificate and compares it exactly with (A), testing 3003 face corner angles. Total mass9 and 52 positive faces agree exactly; angles range from 34875/952487 to 917612/952487 (units π). All 728 graph vertices and 1508 segment edges are actual. This validates the equivalence on a genuine fractional/integer-gap stock, not a numerical angle fitting. General angle-structure existence and flip localization remain open.
