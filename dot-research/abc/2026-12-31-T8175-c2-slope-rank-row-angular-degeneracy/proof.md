# C2 near-perpendicular variable columns: actual slope-rank collapse and angular row concentration without ancestor-flatness assumptions

This continues the prescribed dyadic ball-table obstruction for individually collinear (but arbitrarily nonparallel) center columns. Its two conclusions describe genuine additional degeneracies forced by small bit height, even if the actual reference chord's longitudinal aperture is arbitrarily tiny. The new transverse normalization does not require the earlier coherent scaled diameter condition on every physical parent anchor cloud; instead an enlarged small-transverse-row exceptional count and actual matching projection brackets absorb arbitrary transformed anchor width. These are inverse alternatives, not the unrestricted C2 closure.

## 1. Exact local setup with no aperture lower bound

Use the same fixed q=16,m=floor(d/15) grouped prescribed table and horizontal/vertical extraction as c2_nonparallel_transverse_chord_obstruction. Assume both original physical data and query centers/squared radii are rational or uniformly bounded-degree algebraic of bit-height b<c m² for sufficiently small absolute c. The stochastic good-chain proof of that packet requires only exclusive actual horizontal singleton anchors, each column's collinear centers, and the bounded-height scalar convex-anchor W quantities; it does not require the aperture hypothesis until after the common chain and width layers have been selected. Hence a single chosen horizontal chain retains a fraction 1−exp(−Ω(m)) of all q^(3m) columns with the required good-layer conditions. Pigeonhole a pair i∈[m/2,5m/8], j∈[3m/4,7m/8] and five dyadic W values as there, losing only poly(m). In particular w_0,w_i,w_{i+1},w_j,w_{j+1} lie in common factor-two bands. Choose any physical short reference anchor chord A,B in the attained bottom block, of length at most one quarter of its actual diameter (such chords exist by the previous packing argument). Translate its midpoint to zero, its unit direction e, half-length ell.

For every retained actual column t let d_t denote its longitudinal unit vector. **Every** pair of distinct singleton anchors has distinct scalar projection d_t·p, proved by their opposite actual exclusive singleton tests. Thus α_t=d_t·e is nonzero, though it may be exponentially tiny in b. Write d_t=α_t e+b_t with b_t∈e⊥, and define actual slope vector
                  v_t=b_t/α_t ∈ e⊥ .
For a physical data point p=x e+Z, Z∈e⊥, the actual scalar projection divided by α_t is x+v_t·Z. Let Q_t be the intersection of its original center line with e⊥. This exists since α_t≠0. Changing the base center to Q_t gives the true common chord secant identity
                  D_t(p)=ell²−r(p)²+2 Q_t·Z,                 (1)
                  r(p)=||p||.
Its strict true row inequalities at the two good layers have not changed: matching D between g_l and O(W_l'), nonmatching D≤g_l/8, and all parent anchors |D_t|≤O(W_l'), with
                W_l'≍w_{l+1},   g_l≍e^(−2m/100)w_l,
                W_l'/g_l ≤O(e^(.03m)),
                g_j/W_i' ≥ exp(.15m−O(1)).                   (2)
The scalar local convexity proof of these inequalities does not use an aperture bound; it uses that the chosen chord endpoints are actual anchors in the nested chain, that each horizontal order can be column-dependent, and the previous random central good layers. All quantities have O(b+1) logarithmic magnitude range by fixed-degree operations even when 1/α_t is huge. We never use a formal zero-aperture limit.

As in the earlier packet, after any further column group thinning of fraction at least exp(−β m)/poly(m) for sufficiently small fixed β, choose a depth-2m vertical prefix J0 containing at least q^m exp(−βm)/poly(m) such leaves. Keep one actual representative per occupied relative depth-j prefix, forming a strict convex polygon of their Q_t by (1) and the local matching/nonmatching advantage. Its earlier occupied i-prefixes are actual consecutive vertex blocks; each matched row normal belongs to the corresponding closed normal arc. Other retained matching original columns in each prefix remain available for projection bounds even if not chosen as polygon representatives.

## 2. Arbitrary exact transverse coordinate change

Let S be any fixed invertible linear map on the two-dimensional e⊥ with smallest singular value≥1, of bounded algebraic degree and O(b+m+1) bit-height. Define
        Z'=S Z,  Q'_t=S^(−T)Q_t,  v'_t=S^(−T)v_t,
        r_*(x,Z')²=x²+||S^(−1)Z'||²=r(p)².
The metric r_* is the *true physical squared norm* in the new coordinates, never replaced by the unweighted transformed norm. Identity (1) becomes
                   D_t=ell²−r_*²+2 Q'_t·Z'.                 (3)
The longitudinal score divided by α_t is exactly x+v'_t·Z'. The same stochastic good-chain choices, W/g quantities and all real score inequalities of §1 hold because no original physical scalar or power has changed. Q'_t is a fixed invertible affine-linear transformation of the effective planar polygon, so its actual consecutive prefix separation remains valid by (3). All nonzero magnitudes used in fixed-dimensional calculations retain the bounded logarithmic range O(b+m+1).

For parent anchor stock at layer l define the actual maxima
            R=max_anchor r_*,     U'=max_anchor ||Z'||.
For each occupied-prefix row matching any retained column t, its scalar projection lies between the parent's extreme anchor projections, by the actual good-layer horizontal bracket. Interpolate those two parent anchors at that scalar to obtain a true physical p_0 in their convex hull. It has r_*(p_0)≤R and ||Z'_0||≤U'. Thus, with absolutely no bound assumed on the transformed Euclidean parent diameter,
                  x+v'_t·Z'=x_0+v'_t·Z'_0 .                 (4)
This identity is the new replacement for imposing all scaled anchors lie within constant times physical radius.

## 3. Expanded small-transverse exception bound

The two small physical-radius exception estimates of note 90 remain valid with (3) and r_* just as in the earlier anisotropic packet: the proofs use only true r_*² and anchor score bound, not an identity quadratic metric. There are O((1+b+m)W_l'/g_l) exceptions to r_*>4 max(R,sqrt(W_l')).

The small-transverse exception count can use any K0≥10, not just ten. For each layer take one representative per occupied prefix and its real row. If U'=0 then no row with Z'=0 can have strict projection advantage over another representative. Otherwise choose a parent anchor attaining U'. From its bounded D in (3), all retained Q'_t have projection span O(W_l'/U') along that anchor's unit transverse direction. For rows of ||Z'||≤K0 U' partition them by the sign of their component perpendicular to this direction. For any two rows of one sign, one is disadvantaged by the other representative along the perpendicular component, and its required g_l/4 projection advantage must be made in the anchor direction. Thus the two representatives have anchor-direction coordinate difference at least g_l/(4K0U'). Their entire projection span bounds each sign group's count by O(K0 W_l'/g_l). This is precisely note 90's first exception argument with the actual larger threshold.

Let γ=exp(−β m), e.g. β=1/1000. For any sufficiently large absolute C0, choose K0=C0/γ. By (2), our total exceptions at either layer for
          ||Z'||>C0 U'/γ,    r_*>4 max(R,sqrt(W_l'))           (5)
are O((1+b+m+γ^−1)W_l'/g_l)≤q^(m/16) for large m. Importantly U' itself can be enormous relative to R; its absolute width cancels from the exceptional count. Thus (5) remains a useful condition for almost all occupied prefixes even under extremely ill-conditioned S.

For a nonexceptional row, n'=Z'/||Z'|| lies in its polygon support arc. The actual positive support value H(n')=max Q'_t·n' obeys
                        H(n')≍r_*²/||Z'||                   (6)
by (3), the strict in/out gap and r_* overwhelmingly above parent physical radius, ell, and W_l'. As in note 90, the relevant positive H log range O(b+m+1) permits O(b+m+1) normal-direction height markers giving factor-four comparability inside any marker-free connected prefix arc. This marker argument uses actual Q'_t support heights.

## 4. Global maximal-determinant slope normalization and dual-rank inverse

On the dense retained column bank of §1 (before reducing to one polygon representative per vertical j-prefix), find a pair a,b of maximal absolute determinant among the original actual slopes v_t and two orthonormal standard basis vectors of e⊥. Define B to be the two-column coordinate matrix [a b], with absolute determinant D≥1. Set S^T=2B. Every candidate vector v (actual slope or basis) has both coordinates of B^−1 v of magnitude≤1, by replacing one column of a maximal determinant pair. In particular B^−1 has all entries of magnitude≤1 since the basis vectors were included; its Frobenius norm is≤2. Hence smallest singular value of S is≥1, and
               ||v'_t||=||(2B)^−1 v_t||≤1 .
The frame, S and S^−1 are fixed-degree bounded-height operations on a constant number of actual vectors, so §2 applies despite d-dependent huge magnitude. The normalization is selected before the choice of representative per j-prefix and retained unchanged.

Call an occupied vertical prefix **dual-diverse** if it contains two retained matching actual columns (not necessarily both polygon representatives) with
                   |det(v'_t,v'_{t'})|≥γ.                   (7)
For a nonexceptional row, (4) for any single matching column and ||v'_t||≤1 imply
       |x|≤R+U'+||Z'||,       r_*≤R+U'+2||Z'||≤C_1||Z'||,
because r_*≤|x|+||Z'|| by ||S^−1||≤1 and (5) gives r_*>4R and U'≪||Z'||. This upper bound requires no assumption R controls transformed anchor norms.

For a dual-diverse prefix, write (4) for both matching columns as two linear equations
                 v'_t·Z'=-x+e_t,      |e_t|≤R+U'
and its t' analogue. Their inverse two-by-two matrix norm is bounded by C_2/γ (entries of the two row vectors ≤1 and determinant≥γ). Therefore
                   ||Z'||≤ C_3 γ^−1(r_*+U'),
using |x|≤r_* and R<r_*/4. Choose the absolute C0 in (5) large enough to absorb U' term. This gives
             c_4 γ ||Z'|| ≤ r_* ≤ C_1 ||Z'||                 (8)
on all nonexceptional dual-diverse prefix rows. This argument uses exact matching longitudinal constraints, not physical aperture of a chord or global parent flatness.

Suppose an i-prefix is nonexceptional, marker-free and dual-diverse, and consider its nonexceptional dual-diverse j-descendants. By (6),(8) and factor-four H comparability, ||Z'_j||/||Z'_i||≤C_5 γ^−2. The convex polygon extreme-point comparison of note 90 in the actual Q'_t plane says any j-descendant not containing one of the two ancestor extreme vertices perpendicular to its support normal can have projection advantage over the better extreme at most O(W_i'/||Z'_i||). Its required actual g_j/(4||Z'_j||) is larger by (2) since γ^−2=e^(.002m). Thus at most two such descendants. Every dual-diverse j-prefix necessarily has a dual-diverse earlier ancestor, since the same two original matching columns lie in both.

The same capacity count gives
  # {dual-diverse occupied j-prefixes}
       ≤2q^i+(q^(m/16)+O(b+m+1))q^(j−i)+q^(m/16)
       ≤q^(j−Ω(m)).                                         (9)
The dense retained j-prefix count is ≥q^(j−o(m)), as no extra angular group thinning was used in this conclusion. Consequently almost every occupied late prefix forces **all pairs of its remaining actual original slopes** to obey
                 |det(v_t,v_{t'})|<4γD,                     (10)
because det(v'_t,v'_{t'})=det(v_t,v_{t'})/(4det B). If the maximal determinant D is achieved by actual slopes then (10) is a collapse of each prefix's internal slope area relative to the entire dense bank; if a basis vector is involved the precise reference scale is the augmented maximal determinant including those vectors. The theorem makes no assertion that low slope rank means exact parallelism, nor that different prefixes' slope vectors are aligned with the same direction. It gives a local hierarchy constraint on original line directions, without the earlier ancestor coherence assumption.

## 5. Independent angular row concentration (common slope orientation group)

One can instead use the untransformed physical e⊥ plane (S=I). Thin the good-layer dense bank by dyadic magnitude bins of ||v_t|| and angular intervals of the unit vector v_t/||v_t||. Bit range gives O(b+1) nontrivial magnitude bins for ||v_t||>1; a single small-slope bin covers ||v_t||≤1. For the >1 side take angular bin diameter≤γ/10; there are O(1/γ) such intervals. One resulting dense group still has ≥q^(3m) exp(−βm)/poly(m) original representatives. If the chosen group is the small-slope bin, ordinary aperture is bounded below and §1's original transverse proof (or the same upper/lower r comparison with S=I) immediately contradicts it. Thus in a hypothetical short-bit realization the relevant large-slope group has one a≥1 and unit u∈e⊥ with
              a≤||v_t||≤2a,
              ||v_t/||v_t||−u||≤γ/10.
Choose dense vertical J0 and representatives from this group. Define a **good support normal** of an occupied prefix by |u·n|≥γ, where n=Z/||Z|| in the original common secant plane. Use exceptions (5) with S=I, and actual bracket (4). For a good normal, |v_t·n|≥(9/10)aγ for any matching column. Since ||Z||>C0 U/γ and ||v_t||≤2a,
             |x−x_0|=|v_t·(Z−Z_0)| ≥c_6 aγ||Z|| .
The physical distance r_*+R dominates |x−x_0|, and r_*>4R. Also r_*≥||Z|| identically in the untransformed physical metric. Conversely by (4) and (5),
             r_*≤R+(1+2a)(||Z||+U)≤C_7 a||Z||.
So for nonexceptional good-normal prefix rows,
            c_8 max(1,aγ)||Z||≤r_*≤C_7 a||Z||.              (11)
In particular the ratio of upper to lower norm-comparison factors is O(γ^−1), independent of a and even if the physical reference chord aperture is arbitrarily smaller than any exp(−Θ(m)).

Add to the O(b+m+1) actual H support markers the at most four angular boundary points of |u·n|≥γ. Then if a marker-free i-prefix has a good-normal nonexceptional j-descendant, its own normal is good as well (both lie in its connected arc avoiding those boundaries). From (6),(11), comparability of H within this arc yields ||Z_j||/||Z_i||≤C_9 γ^−2. The same extreme-point gap contradiction restricts to at most two such good nonexceptional descendants per good nonexceptional marker-free i-parent. Exceptional and marker ancestor capacities give
             # {good-normal occupied j-prefixes}
                        ≤q^(j−Ω(m)).
The retained occupied j-prefix count is ≥q^j exp(−βm)/poly(m); the explicit first ancestor term gives exponent at least (ln q)m/8−O(1), easily dominating the extra βm thinning. Thus almost all nonexceptional late physical row vectors Z have direction in the union of two angular arcs of width O(γ) around ±u^⊥ in the actual e⊥ plane. Equivalently
             |u·p|=|u·Z|<γ||Z||≤γ r_*
for physical row p relative to the reference midpoint. Hence these actual late row points lie in a narrow *common plane cone* through the physical reference chord (normal u), not just the previously established narrow short-anchor chords.

This angular result and the dual-rank inverse originate from different selection strategies: §4 normalizes an entire slope bank, while §5 first bins its original directions. They should not be conflated into a claim that both conclusions necessarily hold for exactly the same final retained representative set. Both are necessary inverse structures under the small-bit assumption, on dense appropriately selected banks. They do not exclude those structures or prove unrestricted C2. Further work must relate the local slope-rank collapse across vertical prefixes, physical row plane-cone concentration and the shared critical circuits under actual evolving directions. Simply repeating the normalization without accounting direction/column thinning is not justified.

## 6. Independent exact physical interface replay

Run node check.js. Four integer physical slope banks with very large true slope components (up to a 10^100 longitudinal-tangent ratio) give actual nonparallel center-line directions, a real chord, and exact maximal-determinant transverse normalizers. The reference verifies bounded normalized slopes, contraction of the inverse metric by exact Frobenius inequalities, actual matching parent scalar brackets for real constructed rows, exact transformed secant and actual sphere-power identities, and the two-direction true physical norm comparisons with strengthened small transverse thresholds. It also independently checks the untransformed narrow slope orientation good-normal physical norm comparison, a bad-normal negative example, and the actual single-slope negative example when a transverse coordinate is heavily expanded. All calculations use integers/rationals (not a floating small-angle simulation). The controls verify the new exact geometry; the asymptotic prefix counts are proved above and rely on the earlier local gap and polygon support marker lemmas.
