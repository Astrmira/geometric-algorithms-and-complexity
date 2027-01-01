# 238. One strong net simultaneously controlling every relative radial-clearance level of all ordinary balls

## Main theorem (all fixed Euclidean dimensions, no precision/spread assumption)
Let P be N>=1 finite physical labels in R^d, d fixed. Coincident labels may be treated as distinct labels; a chosen label always has its actual physical location. For a real ordinary ball B(c,r), r>0, define the relative inward clearance of a label inside the ball as

  m_B(x)=(r-|x-c|)/r,     m_B(x) in (0,1],

and set it to zero on admitted closed-boundary labels. For 0<eta<=1, let n_B(eta) count the actual labels with m_B(x)>=eta; these labels are strictly inside.

**Theorem.** For every 0<p<=1 there is one set S of at most O_d(pN) physical labels (capped at N) such that every actual open or closed ball missed by S satisfies, simultaneously for all 0<eta<=1,

             n_B(eta) < C_d p^(-1) [1+ln(1/eta)].          (1)

In particular all balls containing at least k labels in their concentric closed (1-eta)-scaled core can be hit by O_d(min{N,(N/k)[1+ln(1/eta)]}) labels. There is no lower bound on radii or intersite distances and no dependence on the ratio of largest to smallest scale. The same S in (1) works for every eta after construction. Zero-radius closed balls, if allowed, can assign all admitted labels margin zero; the claim about positive-radius relative cores is unaffected.

## 1. A finite safe palette in a bounded local frame (self-contained)
For any fixed scale ell>0 and anchor o, set y=(x-o)/ell and assume all labels of the local chart satisfy |y|<=1. For a physical query, normalize its center c' and radius r'. Write
 g(y)=r'^2-|y-c'|², a=r'^2-|c'|²,
 Phi(y)=(2y,|y|²-1)/(1+|y|²) in S^d,
 b=(a-1)/2, w=(c',-(a+1)/2).
Then g/(1+|y|²)=b+w dot Phi(y) and |w|²-b²=r'^2>0. The exact positive affine cap has normalized function f=(b+w dot Phi)/|w| with coefficient vector of the variable part of norm 1 and intercept of absolute value <1. Its sign is the actual physical sphere-power sign.

If y is inside, h'=r'-|y-c'|, then g>=r'h', |c'|<=r'+1, and
 |a+1|<=g+2r'+4, |w|<=g/2+2r'+3.
Thus as in packet 237,

 f(y)>=g/(g+6(r'+1))
      >= z/(z+12),     z=h' min(r',1).

For any 0<delta<=1, normalized affine cap functions on the compact sphere have a finite palette of actual safe subtraces, arbitrary coefficient magnitude before normalization allowed. Indeed round every normalized coefficient (intercept included) to nearest grid multiple with spacing delta/[16(d+2)] in [-2,2]. The evaluation error at any sphere point is at most delta/16. Subtract delta/4 from the rounded intercept. The resulting affine function f' obeys f'<=f pointwise and f'>0 wherever f>=delta. The grid including this fixed intercept shift gives at most (C_d/delta)^(d+2) palettes. This proof uses only bounded affine coordinates, not the chart's physical coordinate bit length. In section 3 use delta=c_d eta with a fixed dimension-dependent constant. The palette members need not themselves be ordinary balls: each is used only as a physical-label subset of the actual ball, so any selected member of a palette trace hits the real query. This is a finite safe margin transfer, not approximation of trace signs for shallow labels.

## 2. Greedy partition into physical clusters
If p>=1/2, take all labels (cost at most 2pN). Hence assume 0<p<1/2. Put h=ceil(1/p). If h>N, the conclusion is vacuous for a sufficiently large C_d, since p^(-1)>N-1 and N>=1; take the empty net. Otherwise, while at least h labels remain, choose an actual remaining label x_C minimizing the radius r_C of its closed ball containing h of the remaining labels, including itself. Equivalently minimize the h-th nearest remaining-label distance over all remaining labels. These finite minima exist, ties arbitrary. Remove **all** remaining labels at distance <=2r_C from x_C; this defines a cluster C. Record x_C as a selected representative. Each cluster contains at least h labels, clusters are disjoint, at termination fewer than h labels remain, and there are at most N/h<=pN representatives. No upper cluster-cardinality estimate or spacing assumption is needed. The case r_C=0 is harmless: all removed labels then have the representative's same position, and a query missing the representative cannot contain any such cluster label strictly inside.

Fix any positive-radius query B(c,r) missing all representatives and let A denote its eta-deep label set. During the processing steps for which at least h members of A remain, the chosen radius satisfies r_C<=2r: any remaining member of A as the center has h such remaining members within distance at most 2r. If such a cluster removes an eta-deep label x, then its representative x_C is outside the actual ball (not strictly inside even in the open convention), so the reverse triangle inequality gives

 eta r <= r-|x-c| <= |x-x_C| <=2r_C.

Consequently every cluster removing an A label during these early steps has

 eta r/2 <= r_C <=2r.                                   (2)

At least |A|-(h-1) members of A are removed during these early steps whenever |A|>=h: eventually fewer than h stock labels remain, and the step at which the remaining A count first drops below h is included, because the bound used the count before removal. This argument does not require that these clusters are processed contiguously without other clusters, or that their sizes are comparable.

## 3. Incidence-sparse dyadic chart family at every clearance level
Fix j>=0 and eta_j=2^(-j). Use the same greedy clusters for all j. For each nonzero-radius cluster C register all its labels at every dyadic side length s=2^l, l any integer, with

              r_C/2 <= s <= 4r_C/eta_j.                  (3)

At each s use the fixed half-open grid cubes of side s in physical R^d. Put the whole cluster into the chart indexed by the unique grid cube containing its representative x_C. Different clusters registered in the same cube and scale share one chart. Only nonempty charts need be stored. A label belongs to at most 1+ceil(log_2(8/eta_j))=O(j+1) charts at this j, independent of r_C, the actual real stock diameter, and any distance ratio; disjointness of clusters is essential here. Thus the total physical label incidence is at most

 D_d (j+1) N.

For a chart indexed by cube Q of side s, take o to be its center and ell=(4+sqrt(d))s. Every cluster registered there satisfies r_C<=2s by (3), so every chart label is within distance 4s of its own representative, which is within sqrt(d)s/2 of o. Hence |(x-o)/ell|<=1, exactly the hypothesis of section 1. Labels need not lie inside Q itself, only within the stated chart radius.

For the query B(c,r) in section 2 at eta=eta_j, choose the unique dyadic s with r<=s<2r (equality at lower endpoint). All the contributing clusters satisfying (2) are registered there: s>=r_C/2 and s<2r<=4r_C/eta_j. Each such representative is within physical distance r+2r_C<=5r of c. A box of side 10r intersects at most 12^d half-open grid cubes of side s because 10r<=10s. Thus all early removed deep labels of the query belong to at most K_d=12^d charts at this single common s. In each such chart ell is between r and 2(4+sqrt(d))r. The physical clearance H(x)>=eta_j r therefore gives

 z = H(x) min(r,ell)/ell²
   = H(x)r/ell²
   >= eta_j/[4(4+sqrt(d))²].

By section 1 their normalized lifted margin f is at least c_d eta_j for a fixed c_d>0 independent of every geometric scale. Use, for instance, c_d=1/[52(4+sqrt(d))²]. This follows by substituting the preceding lower bound z0<=1 into z/(z+12)>=z0/13. The physical query's safe palette at delta=c_d eta_j therefore contains **all these deep labels on that chart**, while its entire positive trace remains within the true query.

## 4. One sample and repairs across all j
Fix a sufficiently large dimension-only constant A_d and set

 H_j = ceil(A_d p^(-1)(j+1)).

For each chart at level j use the safe palette of section 1 with delta=c_d eta_j, of size M_j<=exp(C'_d(j+1)). Independently include each physical label in a common initial sample with probability p. At every j, every chart, and every palette trace containing at least H_j labels missed by this common sample, add one arbitrary label of that trace. It is allowed for a label added in one repair to serve multiple repairs.

There are at most D_d(j+1)N/H_j eligible charts at j, because any eligible chart must contain at least H_j labels. Thus the expected number of additions at j is at most

 [D_d(j+1)N/H_j] M_j exp(-p H_j)
 <= (D_d/A_d) pN exp(-2(j+1))

for A_d>=C'_d+2 (enlarge to absorb all constants). Only finitely many j with H_j<=N can create repairs, and their exponential bound sums to O_d(pN). Initial sample size has mean pN, so an outcome of total size O_d(pN) exists. Add the at most pN deterministic representatives. After these additions all H_j-heavy safe palette traces are hit simultaneously. This is a shared multilevel alteration; no multiplication by the number of chart IDs or by the logarithm of the physical scale spread occurs.

Suppose a real query B is missed by the final S. It misses all greedy representatives, and for each j it cannot have
 n_B(eta_j) >= h+K_d H_j.
Otherwise section 2 removes at least K_d H_j eta_j-deep labels in early clusters, and section 3 places those labels among at most K_d charts at one common scale. Some chart has at least H_j deep labels, whose safe palette trace lies inside the actual query; it was necessarily hit, a contradiction. Therefore

 n_B(eta_j)<h+K_d H_j <= C''_d p^(-1)(j+1).

For arbitrary eta choose j=ceil(log_2(1/eta)), so eta_j<=eta and j+1<=2+log_2(1/eta); monotonicity proves (1). If p extremely small so that h>N, the right-hand bound in (1) exceeds N as stated. Stocks with no nonzero-radius clusters are covered by representatives plus fewer than h leftovers; the same argument (no missed query can contain >=h deep labels) applies. Every output element is an actual physical label. The proof also works for coincident labels and any tie in the finite greedy minimization.

## 5. Consequences for robust core nets and full-log hard C1/C2 families
Choose p=min{1,C_d [1+ln(1/eta)]/k}, increasing C_d over the theorem constant; if p=1 take all labels. Any missed ball has fewer than k eta-deep labels by (1), giving the stated core-net size. For comparison, the classical bounded-VC epsilon-net bound for unrestricted ordinary balls is O_d(min{N,R[1+ln R]}) with R=N/k. The new statement is nontrivial when ln(1/eta)=o(ln R), and can be combined with that bound by taking their minimum. It concerns hitting enlarged true original balls when their concentric cores contain k labels; it does not assert that the selected label is itself in the core or approximate all range counts. In particular it is not a relative epsilon-approximation claim.

Now suppose an actual k-heavy ball family has minimum hitting size >=c R ln R with c>0, R->infinity. Necessarily k>=c ln R because all labels form a net. Pick any L_R->infinity with L_R=o(ln R), set p=L_R/k (eventually 0<p<1/2), and construct the single net above. Its cost is O_d(R L_R)=o(R ln R). Remove all traces it hits. The remaining actual family still needs at least c R ln R-o(R ln R) labels. For every remaining query B, uniformly over 0<eta<=1,

 n_B(eta)/|B intersect P| < C_d (1+ln(1/eta))/L_R.         (4)

This is a **true relative radial shell** statement, with no bit-height or fixed-law hypothesis, no bound on query radii, and no replacement by an approximating slab/circle. For any fixed 0<a<b<1 take L_R=(ln R)^b and eta_R=exp(-(ln R)^a); then uniformly for every remaining heavy ball all but an o(1) fraction of its physical hit labels lie at distance less than eta_R r from the actual sphere boundary, including the possibility of exact boundary labels for the closed convention. For any fixed exceptional fraction alpha>0, suitable fixed small lambda>0 and p=lambda ln R/k discard at most (c/2)R ln R; choosing a fixed a>0 small enough, the remaining family still has >=(c/2)R ln R hitting complexity and each trace has fewer than alpha of its hit labels at clearance >=R^(-a) r. No polynomial precision bound is needed for either conclusion.

The whole clearance-tail inequality also controls moments. For any beta>0, the average of m_B(x)^beta on a missed trace is at most

 (C_d/L_R) beta integral_0^1 eta^(beta-1)(1+ln(1/eta)) d eta
 = (C_d/L_R)(1+1/beta).

Each fixed upper clearance quantile is exponentially small in L_R by (4), even though this simple expectation bound permits a small tail of deep points.

## 6. Scope
The theorem gives a substantially sharper scale-free robust-core/pruning mechanism than the earlier polynomial-in-thickness fat core gates; it does not by itself solve C1 same-stock full polynomial-window, C2 logarithmic-bit full-log hardness, or C3 constant-stock cover. A full-log hard construction may place virtually all heavy hits in very thin relative boundary shells, where this robust theorem intentionally makes no positive guarantee as eta tends to zero. It isolates that mechanism rather than claiming it impossible.

The independent exact control constructs actual missed-representative deep-core balls with many radial triplet/chain clusters in dimension three, including arbitrarily stretched physical bit scales, and checks every step of the common dyadic chart localization and normalized affine margin arithmetic. It also checks arbitrary randomized finite physical stocks and ball queries. The palette/sampling existence is proved analytically; the replay is not an empirical substitute for the simultaneous theorem.
