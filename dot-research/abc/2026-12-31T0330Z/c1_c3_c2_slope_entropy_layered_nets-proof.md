# C2: common nets for many 3D projections and a slope-entropy first-moment endpoint

The bare first-moment ten-equation endpoint of the current main monograph asks for O(R) under \(E\delta_i=O(\gamma)\), with ten moving quadratic equations on S³. The affine-row argument in that chapter gives a single affine three-flat of pointwise distance O(\(\delta_i\)); in the first-moment setting its normal coordinate therefore has mean absolute displacement O(\(\gamma\)). The crude dyadic layer method pays O(R loglog R) in the critical case. This note proves a more economical upper bound for bounded tangential-slope entropy and a complementary near-normal query family in the common-collapse cap. Neither result treats all possible slopes simultaneously.

## 1. Many halfspace pullbacks: logarithmic rather than linear dependence on map count

Let P be a finite set of n labels, H≥1 an integer, and let \(\phi_j:P\to\mathbb R^3\) for \(j=1,\ldots,H\) be arbitrary maps (not necessarily linear or injective). Consider the union of all halfspace ranges pulled back under these maps. At absolute depth k, \(1\le k\le n\) integer, this union has a common strong net of size
\[
                       O\!\left((n/k)\ln(2+H)\right),
\tag{1}
\]
with absolute constant. This is not a bound obtained by taking the union of H separate O(n/k) nets.

The main external input is the classical Matoušek three-dimensional shallow-cutting theorem, in the useful downward-conflict-list form. For a set of n affine planes in R³ and integer k, there is a cutting of the region of levels at most k into O(n/k) downward-unbounded vertical cells each intersecting O(k) planes. See Chan and Tsakalidis, *Optimal Deterministic Algorithms for 2-d and 3-d Shallow Cuttings*, [author PDF](https://tmc.web.engr.illinois.edu/shacut_socg.pdf), Fact 5 and the conversion from vertex form to vertical cells in Section 2 (the cited original existence theorem is Matoušek's). The downward form is essential, since every plane below a query point intersects its downward vertical prism. The construction time is not required here.

For one map, perturb projected labels independently within an arbitrarily small neighborhood in R³ to distinct generic points while preserving every achievable original trace. This is possible because the original finite set of trace subsets is finite, each open or closed halfspace trace can be represented strictly by a small offset adjustment, and the minimum among a finite list of positive margins can be respected simultaneously. On the perturbed projected stock, every halfspace with at least k original hit labels contains a sub-halfspace with exactly k of those labels: make the normal generic by a tiny change preserving the original trace, then shrink the offset until exactly k remain.

Choose one of six coordinate orientations to make this sub-halfspace a lower halfspace with a nonzero vertical coefficient. Point-plane duality maps its exactly k selected labels to the exactly k planes below a dual query. A downward k-shallow cell containing that query has conflict list of O(k), including those k planes. (If the level definition uses a strict plane-below convention, the k-subset separator is strict, so it is at level k; a closed cell includes its boundary. The usual finite representative set can equivalently be kept in a sufficiently large bounding box.) Returning to the original label identities, we obtain at most C n/k candidate lists per map, each of size between k and Ck, with the property that every original depth-k halfspace range of that map contains at least k labels in one list. Lists smaller than k can be discarded.

Collect these candidate lists over all maps, so there are at most O(H n/k). On each list C use the **original** pullback halfspace family for its associated map, not the perturbed traces. Its VC dimension is at most four and every relevant contained hit subset has at least k≥|C|/C labels. One block of \(\lceil C'(n/k)\rceil\) independent uniform label draws therefore has probability at least 1/2 (for an absolute C') of supplying a constant-fraction net on that list: the expected number of draws in C is at least C', and conditioned on the draw count within C, their labels are independent uniform samples there; use the standard constant-fraction VC-net theorem and elementary binomial lower tail.

Take T independent blocks, \(T=\lceil C''\ln(2+H)\rceil\). Failure probability on any fixed candidate list is at most \(2^{-T}\). Repair a failed list by a constant-size net for its own original halfspace family at relative threshold \(k/|C|\); this is possible by the same VC-net theorem (no need for a linear bound here). The expected number of repairs is at most \(O(H(n/k)2^{-T})=O(n/k)\). Thus some choice of all sampled and repaired marks has size as in (1), and hits every original depth-k range of every map. No probabilistic independence between different lists is required for this count; only the independent blocks and the linearity of expectation.

For noninteger absolute threshold t>0, use \(k=\lceil t\rceil\), since labels are unweighted and counts are integer. If k>n there are no eligible ranges. The cost O(n/k log(2+H)) is at most O(n/t log(2+H)).

## 2. Slab queries with restricted tangential slope bands

Let \(p_i=(x_i,h_i)\in\mathbb R^3\times\mathbb R\), with h_i the signed normal coordinate relative to some fixed affine three-flat (absorb its origin shift into query constants). Suppose first that \(|h_i|\le M\gamma\) for every label, \(M\ge1,\gamma>0\). The actual queries are separated affine tests
\[
             a\cdot x_i+b h_i+c
\]
with \(\|a\|\le1,\ |b|\le1\), for which every sample score is either ≥gamma or ≤−gamma (one also obtains the same result for tests with these strict margins reversed by sign). Hits are the positive scores. Consider tests whose nonzero tangential norm \(\|a\|\) lies in the union of L multiplicative bands \([A_\ell,2A_\ell]\), with any real positive \(A_\ell\). The absolute locations of those bands are unrestricted and may depend on gamma and the stock. Then the common depth-k hitting cost is
\[
                   O\!\left(\frac nk\,[1+\ln(2+M)+\ln(2+L)]\right).
\tag{2}
\]

For a nonzero a define \(v^*=b a/\|a\|^2\). Within band A one has \(\|v^*\|\le1/A\). Choose a fixed finite rectangular grid of vectors v covering that ball with Euclidean error ≤ \(1/(4MA)\), requiring at most O(M³) grid points, independent of A. (Enlarge the cube by one grid spacing if needed.) Define the projection-like map
\[
                         \phi_v(x,h)=x+v h\in\mathbb R^3.
\]
For a test with that slope band, choose the closest grid vector. Then
\[
 \left|a\cdot\phi_v(x_i,h_i)+c-(a\cdot x_i+b h_i+c)\right|
              \le \|a\|\|v-v^*\|\,|h_i|
              \le 2A\frac1{4MA}M\gamma=\gamma/2 .
\]
Hence its precise hit subset equals the pulled-back ordinary halfspace \(a\cdot\phi_v+c>0\) on the labels. This is exact sign preservation by the given margins, not replacement of the physical query with an approximate one missing boundary labels. Union the O(M³) maps over the L bands, and apply (1) with \(H=O(LM^3)\), proving (2). Queries with a=0 depend only on h and are prefixes/suffixes of its order; two extremal labels suffice to hit them whenever nonempty.

In particular if \(\|a\|\ge\alpha>0\) for all nonzero slopes, use dyadic magnitude bands between alpha and 1. Their number is \(L=O(1+\ln(1/\alpha))\), giving
\[
     O\!\left(\frac nk[1+\ln(2+M)+\ln\ln(3+1/\alpha)]\right).
\tag{3}
\]
Importantly, (2) is also uniform if the bands themselves tend to zero with gamma, provided their number stays bounded. Unlike a discretization at one fixed absolute spacing for all slopes, the band-local choice places no inverse-alpha power in the logarithm or map count.

## 3. Bare first moment yields linear nets for any fixed number of tangential bands

Remove the pointwise height assumption and instead suppose
\[
                 \frac1N\sum_i |h_i|\le K\gamma
\]
for fixed K (N labels). At any absolute global threshold r>0 write R=N/r. The same separated tests, with all nonzero tangential coefficient norms drawn from L multiplicative bands as above, have strong nets of size
\[
                O_K\big(R[1+\ln(2+L)]\big).
\tag{4}
\]
Thus for L bounded independently of the sample and gamma the bare first moment already gives O(R) on this test family, even when all band magnitudes vanish arbitrarily fast. Also for \(\|a\|\ge\alpha\) it gives \(O_K(R[1+\ln\ln(3+1/\alpha)])\) with alpha allowed to vary.

Here is the exact layer accounting. Put labels with \(|h|\le\gamma\) in layer 0 and those with \(2^{j-1}\gamma<|h|\le2^j\gamma\) in layer j≥1. Let \(n_j\) be their counts. From the moment assumption \(n_j/N\le 2K\,2^{-j}\) for j≥1, while \(n_0/N\le1\). Give layer j a threshold \(r_j=c r\,2^{-j/2}\) with fixed c>0 small enough that \(\sum_{j\ge0}r_j<r\). Use (2) in layer j at M=2^j and t=r_j (or do nothing for n_j<r_j). Its cost is at most \(O((n_j/r_j)(1+j+\ln(2+L)))\). Sum:
\[
     \sum_j O\left(\frac{n_j}{r_j}(1+j+\ln(2+L))\right)
       \le O_K\left(R\sum_{j\ge0}2^{-j/2}
                                 (1+j+\ln(2+L))\right),
\]
which is the claimed bound (4). Because the layers partition all original labels, a depth-r query must hit one layer at its assigned threshold; otherwise the total number of hits is strictly below \(\sum r_j<r\). There is no arbitrary assumption about a query's allocation of hits to scales. Integer rounding is safe: a nonempty layer with r_j<1 is tested at integer ceil(r_j), and the n_j/r_j formula is just an upper estimate. Only finitely many nonempty layers exist.

For the original ten-equation mean-residual problem, the affine-row step in the current monograph supplies at least one affine restriction formed from the span of the ten orthonormal quadratic restrictions. Its absolute value at a site is bounded by a constant multiple of that site's residual \(\delta_i\). The spatial coefficient norm of this affine row is bounded below if the average residual is sufficiently small: choose a site of residual at most its average, and if the normalized affine row had a very small spatial part its constant part would be large and could not have small evaluation on a unit sphere site. For larger gamma bounded below, ordinary finite margin/discretization already gives at most a constant (hence O(R)) bound. Thus after translation and rotation to this row's affine three-flat, its normal coordinate h has the required first moment. This proves a genuine **ten-equation q=1 linear upper bound restricted to any fixed number of tangential-slope bands relative to that flat**. It does not assert the unrestricted ten-equation endpoint.

## 4. Complementary balanced slopes in a collapsed spherical cap

There is also a clean independent linear result when the common-collapse geometry is known to have small mean squared tangential radius, and the query's tangential slope is balanced with that scale.

Place the selected pole of S³ at \(p_0=(0,0,0,1)\) and write \(p_i=(y_i,z_i)\), with y_i∈R³, z_i∈R and \(\|y_i\|^2+z_i^2=1\). Suppose
\[
                 E(1-z_i)\le K\gamma .
\]
For any separated tests \(a\cdot y_i+b(z_i-1)+c\) of margin gamma with \(|b|\le1\) and \(\|a\|\le C\sqrt\gamma\), there is an O_{K,C}(R) net. No assumption that the individual slopes occupy finitely many bands is needed here; they may approach zero without lower limit.

Scale the coordinates to
\[
                Y_i=y_i/\sqrt\gamma,\qquad H_i=(z_i-1)/\gamma.
\]
Then \(E|H_i|\le K\) and \(E\|Y_i\|^2\le2K\), since \(\|y_i\|^2=(1-z_i)(1+z_i)\le2(1-z_i)\). The new four-dimensional sample satisfies
\[
                 E\,\max(1,\|Y_i\|,|H_i|)
                                 \le 1+\sqrt{2K}+K .
\]
The scaled query score is
\[
               (a/\sqrt\gamma)\cdot Y_i+b H_i+c/\gamma
\]
with normalized margin one, and all four nonconstant coefficients bounded by a fixed constant depending only on C. On any dyadic four-coordinate radius layer of bound M≥1, all such tests can be represented by a finite family of O_C(M^5) sign patterns: discretize the four bounded coefficients at step \(c_0/M\) and the constant at step \(c_0\), within its O_C(M) relevant interval. Choose c_0 small enough that every score changes by <1/2; outside that constant interval all tests are constant on the layer, which is harmless. This is a single uniform polynomial grid for the actual strict sign patterns; no query family is asserted classified by the original scales.

For this finite pattern family, an elementary random sample/union bound gives a net of size \(O_C((n/t)(1+\ln(2+M)))\) at absolute threshold t on its n labels (select all n if that is smaller). Indeed every relevant fixed trace misses q uniform draws with probability at most \(\exp(-qt/n)\), and there are O_C(M^5) such traces. Allocate depth thresholds \(r_j=c r2^{-j/2}\) among dyadic layers of \(\max(1,\|Y\|,|H|)\) exactly as in Section 3, using their finite first moment. The resulting sum is O_{K,C}(R). This proves a distinct balanced-slope first-moment statement on a common collapsed cap.

## 5. Limits and the remaining ten-equation problem

The new logarithmic dependence on the number of projections/maps is a direct shallow-cutting consequence and could be applied to other monograph local models with multiple pooled three-dimensional linearizations. It is not a claim that arbitrary thin four-dimensional slabs always have O(R log M) nets: their tangential-slope magnitude may range over unboundedly many distinct bands, and the unrestricted problem does not provide any bound on L in (2)-(4).

For the ten-equation q=1 endpoint this closes the test subfamilies having bounded tangential-slope band count relative to the affine row, and in the common-collapse cap with controlled mean squared tangent radius it closes all near-normal balanced slopes up to C√gamma. In particular all slopes bounded below by a fixed positive alpha are covered. The intermediate slope regime, in which the coefficient norm tends to zero but is still much larger than √gamma, can occupy arbitrarily many dyadic bands as gamma→0; the present argument only yields the logarithm of that number. For the full endpoint one would need to show that such bands can be pooled more strongly (perhaps using the additional rank-four residual structure beyond the affine row), charge their effective count/mass without losing a double logarithm, or produce an actual hard family exploiting this intermediate regime. No such step is assumed here.


## 6. The logarithm in the arbitrary-map lemma is genuinely necessary in general

The map lemma (1) should not be expected to lose its logarithm for completely arbitrary unrelated maps. Here is an elementary probabilistic lower example, explicitly realizable by ordinary halfspaces in R³. It does not establish such a lower bound for the highly structured slope projections \(\phi_v\).

Let H grow, put \(R_0=H^2\), \(r_0=H^2\), and \(n=R_0r_0\). For each of the H maps independently assign every label uniformly at random to one of \(R_0\) blocks. Each block's expected cardinality is \(r_0\), and Chernoff plus a union bound over \(HR_0\) blocks shows that with probability tending to one every block has at least \(r_0/2\) labels. For any fixed subset S of \(m=\lfloor cR_0\ln H\rfloor\) labels, with small absolute \(c>0\), the probability it hits every block of any one map is the probability all \(R_0\) bins are occupied by m independent assignments. Poissonize the number of assignments to mean 2m. The occupancy event is monotone in that number, and the probability a Poisson(2m) variable is ≥m is at least 1/2 for large m (Chernoff). The Poissonized bin counts are independent of mean \(2m/R_0\). Hence
\[
    \Pr(S\text{ hits every block of one map})
            \le 2(1-e^{-2m/R_0})^{R_0}
            \le 2\exp(-R_0 H^{-2c}).
\]
Across the independent H maps the probability is at most
\(2^H\exp(-R_0H^{1-2c})\). Union bound over all size-m subsets (at most \(n^m=\exp(O(R_0(\ln H)^2))\)) shows, for example at c=1/8, that with probability tending to one none hits all blocks of all maps. Smaller hitting sets would extend to size m, so none of those works either. This event and the heavy-block event occur simultaneously for large H.

Represent the block identity j of each map by a distinct point \(u_j\) on a unit circle in an affine plane in R³, sending all labels of that block to the same point. Each individual block is isolated by a halfspace with normal \(u_j\): all other unit points have inner product strictly less than one with it, so choose a constant between their maximal inner product and one. The circle sites may be rational via the usual rational circle parameter. With absolute threshold \(k=\lfloor r_0/2\rfloor\), the required hit-family of the union of H maps includes all these blocks, and its transversal is \(\Omega(R_0\ln H)=\Omega((n/k)\ln H)\). Thus the unrestricted map lemma has the right worst-order logarithmic factor. Removing that factor from the full ten-equation endpoint would require exploiting the actual geometry/coupling of its maps rather than a universal improvement for unrelated 3D range spaces.

## 7. Exact controls

The projection replay checks 288 band/grid norm conditions, 3,456 exact projection-error identities, and all 79,488 separated test-label signs from 3,312 queries, including tangential band magnitudes down to 2^-500. There are 375 first-moment/threshold-budget checks and 1,098 exact finite layer-cost summands using a rational dyadic allocation. The common-collapse controls use literal rational S³ cap points and check 100 sphere/mean-scaling identities, 33 balanced query instances and all 792 original/scaled/rounded score signs down to 2^-500. For the unrelated-map lower mechanism, four independent finite partition banks give literal rational halfspace block traces (3,500 exact signs) and exact set-cover traversal of 1,995 states: with n=25, five blocks of five per map, the optima are 6,6,7,7 for H=4,6,8,10. This last control illustrates the general union-map inflation only, not a lower example for the actual slab projection maps or for the unrestricted ten-equation problem. The shallow-cutting existence and probabilistic asymptotic lower arguments are analytical dependencies, not inferred from these finite tests.
