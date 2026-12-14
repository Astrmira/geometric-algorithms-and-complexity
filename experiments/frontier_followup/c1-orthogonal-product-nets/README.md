# C1: complete orthogonal products have linear strong nets, even with arbitrary weights

**Theorem.** Let the available sites be a Cartesian product X=X₁×…×X_d in an orthonormal frame, the factors arbitrary nonempty compact real sets. Let μ be any Borel probability on X. The selected sites must belong to X. There is a single set of O_d(1/ε) sites meeting all open balls of μ-mass ≥ε, **simultaneously for all 1≤p<∞ in the ℓ_p metrics** of that frame. The same net works for closed balls and ℓ_∞ by enlargement and limits. In particular if supp μ=X this is a strong net with arbitrary dependence in the weights; for a finite unweighted full product the bound is O_d(N/k) for every k. The result makes no assumption on scale ratios, arithmetic, ambient volume or doubling. It does require availability of product combinations, not merely that points lie in a containing product box.

The idea is to measure the missing squared distance (more generally p-power) from the nearest **directed** product site. A large gain in one coordinate can always pay for bounded rounding in the other coordinates. Marked cubes do not need to have comparable sizes, nor do all cells meeting the ball have to have controlled masses.

## 1. A one-sided mass partition

Normalize X into the unit cube by translation and scalar dilation. Let C=4d(2d+1), B=2^d(2C+3)^d and η=ε/B. First use a finite dyadic tree of arbitrary depth H with half-open cells (include the outer boundary). Work from leaves up. Mark P if the mass in P outside the union of its already marked proper descendants is ≥η. The sets of newly charged mass are disjoint, so at most 1/η cells are marked. For **each** tree cell Q, the mass in Q outside all marked subcells (including itself) is <η. Consequently every measurable E⊂Q of mass ≥η has some y∈E in a marked P⊂Q. This is the only required covering property.

For a marked P of side s, let [l_i,u_i] be each closed coordinate interval of its closure. In X_i take the two endpoints (minimum and maximum available values) within [l_i,u_i], also the two endpoints within [l_i−ds,u_i+ds], and the first value ≥u_i+ds and the last value ≤l_i−ds if present. Place the Cartesian product of these lists in the net. There are at most 6^d sites per mark.

## 2. Capturing a ball

For a ball of center c and radius R, split its trace into 2^d coordinate orthants about c, assigning ties consistently. Work in one orthant with mass ≥ε/2^d. Reflect coordinates for notation so y_i≤c_i there. Let v_i=max(X_i∩(−∞,c_i]); this is defined since the trace is nonempty. Put

    D = (R^p − Σ_i (c_i−v_i)^p)^{1/p} > 0.

Every label y of the trace in this orthant satisfies 0≤v_i−y_i<D, since (a+b)^p≥a^p+b^p for a,b≥0. Choose a dyadic side t with D/(2C)<t≤D/C, capped at 1 if D≥C. Thus the orthant trace meets at most (2C+3)^d cells of this side; for t=1 only the root is needed. If this depth is in the tree, some such Q carries ≥η trace mass. Take y in that trace contained in a marked P⊂Q, so s≤D/C.

* If v_i≥u_i+ds for some i, the first coordinate value at or above u_i+ds lies between y_i+ds and c_i, gaining at least (ds)^p in p-power. In every other coordinate choose the endpoint within its original interval nearest c_j. This loses at most s^p relative to y_j (no loss if c_j is outside the interval). The gain (ds)^p exceeds (d−1)s^p. The resulting site is in the ball.
* Otherwise v lies in the expanded box. Choosing the nearest endpoint of each expanded list loses at most ((2d+1)s)^p per coordinate relative to v, again with no loss for an outside center coordinate. Then d((2d+1)s)^p<D^p. This site is also in the ball.

The construction is independent of c,R,p. In dimension three C=36 also works.

For finite X stop when each leaf contains at most one distinct site. If t is smaller than leaf side, some leaf still has ≥η mass of the orthant trace (coarsening cannot increase the number of cells met), hence is itself marked and its unique site is selected.

For compact X the depth can be removed as follows. At each H pad to a common length ⌈6^d/η⌉ and take a convergent subsequence in the compact product. For a given **closed** ball of mass ≥ε apply the finite-depth argument to each fixed open enlargement. Its orthant with enough mass and its D are fixed independently of H, so all sufficiently deep nets meet the enlargement. The limiting tuple meets its closure, hence meets the original closed ball by taking enlargement to zero. For open balls of mass exactly ε, first carry out the whole construction with ε/2 instead of ε; every such open ball contains a smaller closed ball of mass ≥ε/2. Closed ℓ_∞ balls of radius R are contained in closed ℓ_p balls of radius d^{1/p}R and the finite tuple gives the limit as p→∞.

## 3. Critical two-dimensional laminates

In d=3 choose at each binary depth any two free axes, fixing the other bit to zero; the pair can change on an arbitrary schedule, including long planar runs and rare changes of normal. Use all words through depth m, putting subsequent bits to zero. This gives N=4^m distinct sites, a full Cartesian product. For the uniform measure every occupied j-cell has mass 4^{-j} for j≤m. At thresholds η>4^{-m} this saturates the terminal rate two condition of the last-heavy-cell mass clock, yet the theorem gives linear nets. The infinite model with all three coordinates frozen infinitely often has the same cell masses under independent fair free bits, ignoring null ambiguous expansions. The linear conclusion survives arbitrary correlations provided the full product remains available. In particular no choice of global axis schedule attains the C1 target on any growing N/k, even with nonuniform spacing of the three lists.

A union of m full products in independently rotated frames has a Euclidean bound O_d(m/ε): partition the mass among the products, test each at absolute mass ε/m and sum using its assigned mass. This is useful for m=o(log(1/ε)). Neither a branch-dependent schedule losing product closure nor a general sheared grid is covered. This is not a resolution of free C1.

## 4. Uniform cost extension

In fact the very same lists and estimates work simultaneously for every sublevel set

    Σ_i φ(|x_i−c_i|) < T,

with φ:[0,∞)→[0,∞) continuous strictly increasing convex and φ(0)=0. Put D=φ^{-1}(T−Σ_i φ(c_i−v_i)). Convexity gives φ(a)+φ(b)≤φ(a+b) by comparing each to its fraction of φ(a+b); thus every directed coordinate gap is <D. The first case gains φ(ds)≥d φ(s) against at most (d−1)φ(s). The second loses at most d φ((2d+1)s)≤φ(D)/4. The compactness and closed-set arguments are unchanged. This requires a common scale of coordinate cost; independently and unboundedly rescaling the axes per query is not justified.
