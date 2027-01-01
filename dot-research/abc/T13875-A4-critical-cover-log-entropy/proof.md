# A4 — general logarithmic critical halfplane bound and an entropy-sharp cyclic Radon relaxation

## 1. Statements (geometric theorem versus relaxation barrier)

Let a finite family of proper open halfplanes in the plane have arbitrary positive weights, total W, depth at every point of at least μ>0, and be critical in the exact sense that every halfplane contains at least one point of depth exactly μ. Choose one such witness per label and take the vertex set V of their convex hull. Write m=|V|. Every v∈V is a minimum witness and every label hits V: otherwise the closed convex complement contains all hull vertices, hence all the chosen witnesses. If m≤7, W≤mμ by the union of their label lists (and earlier work improved the constant for m≤8). If m≥8, set S=⌊m/8⌋ and H_S=∑_{r=1}^S 1/r. We prove, with no restriction on witness regularity or halfplane orientations,

                  W ≤ μ(8+(16/3)H_S),                             (1)
                  W ≤ μ(32/3+4H_S).                               (2)

In particular the maximum N(k,2) of an inclusion-minimal finite k-fold cover of the plane by open halfplanes has

                  N(k,2) ≤ 64 k(1+ln k), k≥1,                     (3)
                  N(k,2) ≤ k(4 ln k+4 ln(1+ln k)+O(1)).           (4)

These are unrestricted planar geometric upper bounds. They do not prove the desired W≤4μ or the conjectured asymptotic N(k,2)/k→4. The prior odd strip family gives ratios arbitrarily close to four.

We additionally prove that **the entire relaxation retaining only the circular interval label incidences, equality μ at each vertex, and every four-witness crossing/Radon constraint is of sharp order μ log m**. There are explicit rational interval weights with all these constraints and W=μ H_m. This is not a geometric halfplane cover: we intentionally do not assert all true point queries have depth at least μ. In particular this does not give any actual Ω(k log k) lower bound for N(k,2); it establishes that a proof using only these constraints (including arbitrary combinations and all rotations) cannot remove the logarithm. The lower certificate has a direct entropy interpretation.

## 2. Cyclic load and the Radon constraints

For m≥4, V is strictly convex in its own cyclic order (hull vertices are actual extreme points). The trace of an open halfplane on V is a cyclic interval, possibly the full set, with boundary vertices excluded. This follows because a line intersects a convex polygon boundary in at most two crossing points, unless supporting an edge; in the latter case the trace is empty or a single complementary interval. All actual labels have nonempty traces. Write W_r for the total real weight of labels whose trace has r vertices. By counting weighted labels at each minimum vertex,

                  ∑_{r=1}^{m} r W_r = m μ,   ∑ W_r=W.              (5)

Index cyclic positions by Z/mZ. For any four distinct vertices Q, let x be the crossing of the two alternating diagonals. If x∈H, each diagonal must have at least one of its endpoints in H; otherwise the closed complement contains the full corresponding segment, including x. These diagonals have disjoint endpoints. Therefore every covering halfplane counted at x hits at least two Q vertices; their total weight is at least μ. This argument is exact even when x or some vertices lie on other halfplane boundaries.

For fixed Q and length r, let N_r(Q) be the number of r-element circular intervals, counted by their m possible start positions, that meet Q at least twice. Count the crossing inequality for all m cyclic rotations Q+t. For a given actual label interval I of size r, the number of t with |I∩(Q+t)|≥2 equals N_r(Q): translating I by −t sweeps the m starting positions exactly once. For r=m the full set is counted m times, consistent in both sides. Summing all inequalities yields

                  ∑_r N_r(Q) W_r ≥ m μ, or
                  ∑_r (N_r(Q)−r) W_r ≥ 0.                         (6)

No symmetrization assumption on actual cover weights or labels is needed. In particular the geometry of crossing diagonal positions is not otherwise used below.

## 3. A multiscale clustered test and Abel summation

Let h=⌊m/2⌋ and choose any integer s with 1≤s≤S=⌊m/8⌋. Select Q={0,s,2s,s+h}. Its four consecutive gaps are s,s,h−s,m−h−s, all at least s. Thus an interval of length at most s (containing at most s−1 edge steps) cannot include two of these vertices:

                 N_r=0, r≤s.                                       (7)

If r≤h−s, the isolated vertex s+h cannot be included together with any of the three clustered ones, because both cyclic separations to the nearest clustered endpoint are at least h−s. Also a connected circular interval containing 0 and 2s but not s must traverse the complementary arc of m−2s edge steps and needs at least m−2s+1 vertices, more than h−s. Consequently every interval of size r≤h−s hitting two Q vertices also contains their middle clustered vertex s. Exactly r intervals of length r contain a fixed vertex, so

                 N_r≤r, r≤h−s.                                    (8)

For any r, an interval hitting at least two selected vertices while excluding s must contain endpoint 0 or endpoint 2s since the isolated vertex alone is insufficient. The number of length-r intervals containing endpoint 0 but excluding s is at most s: their starting-position sets are equal-length cyclic intervals shifted by s, and can differ in at most s positions on either chosen side (a one-step shift exchanges at most one position; compose s shifts). The same bound applies to endpoint 2s. Thus for every r,

                 N_r≤r+2s.                                         (9)

Putting (7)–(9) into (6) gives an exact cumulative small-interval budget:

 T(s):=∑_{r≤s} r W_r ≤ 2s ∑_{r>h−s} W_r
                  ≤ (2ms/(h−s+1)) μ
                  ≤ (16/3)s μ.                                    (10)

The middle inequality uses (5) and all positive weights; the final one holds since h−s+1≥3m/8 for s≤m/8. This is the essential scale-sensitive estimate. In particular it excludes concentrating too much mass in the very smallest witness traces.

Abel summation on S gives

 ∑_{r≤S} W_r = T(S)/S + ∑_{r=1}^{S−1} T(r)(1/r−1/(r+1))
              ≤ (16/3) μ H_S.

The large traces have ∑_{r>S} W_r≤mμ/(S+1)≤8μ, proving (1). For the sharper logarithm coefficient, use the unsimplified bound in (10):

 ∑_{r≤S} W_r ≤ μ[2m/(h−S+1) + ∑_{r=1}^{S−1} 2m/((h−r+1)(r+1))].
 
The summands have partial fraction identity
1/[(h−r+1)(r+1)] = [1/(h−r+1)+1/(r+1)]/(h+2).

Here 2m/(h+2)≤4, ∑_{r=1}^{S−1}1/(h−r+1)≤1/3, and 2m/(h−S+1)≤16/3. Hence the small-trace bound is μ[16/3+4(H_S−1+1/3)], and adding 8μ gives (2).

For an inclusion-minimal finite k-fold cover, deletion of any label leaves some point uncovered at level k; before deletion that point has depth exactly k and lies in the removed label (unweighted integer levels). This supplies at most N witnesses, so m≤N. Smaller m cases obey the trivial bounds above. From (1), H_S≤1+ln S≤1+ln N, obtain N≤k(14+6 ln N) for every k≥1 (also true for m≤7). Write x=N/k,t=1+ln k≥1. Then x≤14+6ln k+6ln x. At x₀=64t the right side is at most 14+6(t−1)+6ln(64t)≤32.954…+6t+6ln t≤26.954…+12t<64t; x−6ln x is strictly increasing for x>6. Thus x≤64t. One can avoid decimal bounds by ln64=6ln2<6: right side≤38+12t<64t. This proves (3). Now use (2), giving x≤4ln N+O(1), and substitute the previous upper log x≤ln64+ln(1+ln k). This gives (4) with explicit finite constant, if desired.

No claim of an actual geometric logarithmic lower is made. For unequal real weights the bound is in terms of the number of hull witness vertices, not μ alone.

## 4. The all-Radon interval relaxation has a logarithmic lower bound

On an abstract cycle of m≥4 vertices, put weight w_{r,j}=1/(m r) on each length-r circular interval starting at j. For r=m these are identical full-set traces and their weights can be merged; keeping m copies has the same load. Every vertex is in exactly r intervals of length r, so its total weight is one. Every interval is nonempty, and total weight is W=∑_{r=1}^m 1/r=H_m.

We show this assignment meets the strongest four-point constraints used in section 2, for **every** quadruple Q, not merely the chosen clustered tests. Let g_1,g_2,g_3,g_4 be its positive clockwise gaps, summing to m. Fix interval start on the g_i cyclic positions just after Q_i through Q_{i+1} inclusive. To include two Q vertices it must reach Q_{i+2}. The minimum length minus one ranges once each through g_{i+1},g_{i+1}+1,…,g_{i+1}+g_i−1. This exactly includes the start Q_{i+1} itself and excludes Q_i (covered by the preceding gap). Let H_n denote the harmonic sum, H_0=0, and f(n)=nH_n. Thus

 ∑_{r=1}^m N_r/r =
  m H_m − ∑_i ∑_{u=0}^{g_i−1} H_{g_{i+1}+u}
 = m + f(m) + ∑_i f(g_i) − ∑_i f(g_i+g_{i+1}),                    (11)

with cyclic indices. The identity uses ∑_{u=0}^{n−1}H_u=n(H_n−1).

### Entropy positivity: a self-contained proof.

The last bracket in (11) is nonnegative. Consider a uniformly distributed point on the probability simplex of m coordinates (Dirichlet parameters all one). Group the coordinates into the four cells of a 2×2 table with sizes

                         g_1    g_2
                         g_4    g_3.

The four positive random cell masses p_{ij} sum to one. For each cell, row, or column, its group size is some a and its mass P_A has Beta(a,m−a) density when a<m. This follows from simplex section volumes: for given group sum t, coordinates in that group and the other group range over scaled simplices of dimensions a−1 and m−a−1, yielding density proportional to t^{a−1}(1−t)^{m−a−1}; normalize by its beta integral. In particular

                         E[P_A ln P_A]=(a/m)(H_a−H_m).

For an elementary derivation, the beta integral B(z,b)=∫_0^1 t^{z−1}(1−t)^{b−1}dt for positive integer b satisfies B(z,b)=(b−1)!/[z(z+1)…(z+b−1)] for z>0 by integration by parts. Differentiating at z=a+1, b=m−a gives E[t ln t]=B'(a+1,b)/B(a,b). The ratio B(a+1,b)/B(a,b)=a/m and logarithmic derivative −∑_{l=0}^{b−1}1/(a+1+l)=H_a−H_m. Differentiation is justified by integrable t^a|ln t|(1−t)^{b−1}. All actual cell/row/column groups are strictly between 0 and m.

Mutual information of the table I(p)=∑_{ij}p_{ij} ln[p_{ij}/(p_{i·}p_{·j})] is nonnegative: the usual log inequality ln z≤z−1 gives nonnegativity of the relative entropy between p and the product of its marginals. Expanding I and taking expectations with the preceding formula gives exactly

      m E I(p) = f(m)+∑_i f(g_i)−∑_i f(g_i+g_{i+1}) ≥ 0.           (12)

All four row/column sizes are adjacent gap sums, and the linear H_m terms reduce to +m H_m. This proves (11) is at least m. The total interval weight hitting at least two Q vertices is therefore (1/m)∑_r N_r/r≥1, required for every Radon constraint. In a cyclic interval exactly two selected vertices must be consecutive in the induced cyclic order of Q (unless more are also included), so at least two means at least one endpoint of each crossing diagonal. Thus even the endpoint-pair formulation gives no stronger constraint in this relaxation.

Since H_m∼ln m, this explicit rational feasible assignment has unbounded ratio, of the same asymptotic order as (1)–(2). The upper Tauberian estimate relies only on circular intervals and these constraints, so this establishes a sharp-order logarithmic boundary for that entire data model. Additional real geometry (such as evaluating actual coverage away from the endpoint traces, or a valid nonnegative shaving measure) is indispensable to remove the logarithm setting. Do not interpret the Dirichlet table as a distribution of actual halfplane-intersection coordinates.

## 5. Literature scope and independent controls

Nadler, “Minimal 2-fold coverings of E^d,” Geometriae Dedicata 65 (1997), 305–312, https://doi.org/10.1023/A:1004985022580, establishes finiteness and exact N(2,d)=floor((d+3)^2/4). Kim and Lew, “Leray Numbers of Tolerance Complexes,” Combinatorica 43 (2023), https://link.springer.com/article/10.1007/s00493-023-00044-5, section 6 reports N(k,d)≤η(d+1,k), where η is the maximum order of the appropriate critical hypergraphs. The 3-uniform general critical order route is quadratic (Kézdy and Lehel, https://arxiv.org/abs/2208.11573); the arbitrary convex-set planar tolerance problem is related but a different class (Jobson–Kézdy–Lehel, https://www.combinatorics.org/ojs/index.php/eljc/article/view/v28i3p43). Our geometric upper is subquadratic in k and uses the special cyclic minimum witnesses of planar halfplanes. The sources checked do not establish this specific logarithmic upper; no exhaustive novelty priority is claimed. None of the general-convex-set quadratic lower examples is asserted to be a halfplane lower example.

verify.py exhausts 540 actual clustered cyclic test banks for m=8..96, all lengths and all interval starts (35,384 lengths, 2,576,792 starts) and exact rational Abel coefficients. Separately it tests all 27,405 positive quadruple gap vectors represented by anchoring one vertex at 0 for m=4..30, directly counting every interval length and start (679,644 lengths, 17,444,196 starts), verifies harmonic identity (11) with exact Fraction arithmetic and exact nonnegativity (12). All 27,405 finite gap values are positive. These controls test combinatorial exactness independently of the analytic entropy proof, not the general geometric upper by sampling.
