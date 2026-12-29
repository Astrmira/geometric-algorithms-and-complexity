# C1: a two-mark exact-multiple dilation for parallel microsegments

The unrestricted free-microcloud dilation gave a factor-four upper bound simultaneously at all thresholds above one entire cloud, and permits full general position in the expanded stock. This version gives factor two at exact integer multiples using genuine distinct three-dimensional sites in tiny parallel line segments. The tradeoff is that the expanded stock is not asserted to be in full general position.

## Statement

Let \(P\subset\mathbb R^3\) be a fixed affine/lifted general-position stock. Fix an integer \(\ell\ge2\). There is a distinct-point expansion \(P'\) of size \(\ell|P|\), replacing each base point by \(\ell\) points on a tiny line segment, with
\[
\boxed{\quad
 \tau_{\lceil r/\ell\rceil}(P)\le\tau_r(P')
 \le2\tau_{\lfloor (r+1)/\ell\rfloor}(P)
 \quad}
\]
for \(\ell-1\le r\le\ell|P|\). In particular at every exact multiple \(r=k\ell\),
\[
                   \tau_k(P)\le\tau_{k\ell}(P')\le2\tau_k(P).
\]
The same cardinality inequalities hold at \(r=k\ell-1\) whenever this is a positive threshold. No prescribed marks are required in the definition of \(\tau\): the two marks per selected cloud are a **choice** for constructing a free upper-bound net.

## Proof

Choose a rational nonzero direction \(e\) such that the numbers \(e\cdot p_i\) are pairwise distinct. Such directions are the complement of finitely many planes. Choose very small segments centered at the respective \(p_i\), parallel to \(e\), whose projections along \(e\) are pairwise disjoint. Make each segment small enough that every possible one-per-cloud representative stock has the identical true physical ball trace bank as the base, and that every strict base trace is realized with its entire corresponding clouds. This is exactly the affine/lifted general-position stability proved in the four-mark dilation note. Put \(\ell\) different sites on each segment, including both endpoints. For rational base sites all expanded sites may be rational.

The lower bound follows as previously: any old trace of size at least \(\lceil r/\ell\rceil\) is witnessed as the union of its full matched clouds, so any expanded \(r\)-net projects to an old \(\lceil r/\ell\rceil\)-net.

For the upper bound put \(k=\lfloor(r+1)/\ell\rfloor\ge1\); start with a minimum old \(k\)-net. Select the two end sites in each of its chosen segments. Suppose a true open ball avoids all these selected sites. Any segment of a chosen cloud containing an interior hit but missing both endpoints has a nonempty line-intersection interval whose center is the orthogonal projection of the query center onto that line. The interval is confined between the two endpoints (possibly touching them) because it contains a hit and excludes both endpoints. Its midpoint therefore has the projection of the query center along \(e\) lying in that segment's projected interval. The projection intervals are disjoint, hence the ball can enter the interior of **at most one** chosen cloud while missing both marks. That cloud contributes at most \(\ell-2\) hits.

The set of touched indices of the nonchosen clouds, **excluding all chosen clouds**, is itself a true old trace avoiding the old selected set: choose an inside representative in each touched nonchosen cloud, an arbitrary representative in every untouched cloud, and an end site (outside the ball) in every chosen cloud. Invoke the entire-trace-bank representative stability for this perturbed stock. Thus at most \(k-1\) nonchosen clouds are touched, contributing at most \((k-1)\ell\) labels. The total missed depth satisfies
\[
                  |B\cap P'|\le(k-1)\ell+(\ell-2)
                                     =k\ell-2<r,
\]
since \(r\ge k\ell-1\). This proves the upper bound for all such thresholds at once. In contrast to a bounded radius argument, the midpoint argument works for spheres of any radius and controls actual mixed balls. It also allows the same projected non-nesting lower arguments as the prior dilation; it does not make old independently optimal nets exactly optimal after expansion.

The one possible interior-only chosen-cloud count is sharp. The replay constructs a physical ball missing both endpoints of one cloud, hitting its interior, and at the same time completely containing a different cloud. Thus a proof claiming that all chosen clouds with missing end marks must be untouched would be false. We make no claim that factor two itself is sharp over all expansions.

## Rational and exact controls

Use the two ordinary 24-site integer stocks of seeds 9 and 12. Set \(e=(1,128,16384)\), with distinct integer projections (all base coordinates have absolute values at most 31), and choose segment endpoints \(p_i\pm 2^{-120}e\). They are well inside the previously certified independent representative perturbation radius \(2^{-96}\); projected intervals are pairwise disjoint. For each of five multiplicities \(3,5,8,16,64\) in each stock put equally spaced rational sites on every segment. Exact BigInt checks confirm all projection gaps and all site tolerance inequalities. For independent representative selections, all 106,260 supporting quadruple determinant signs and 2,125,200 off-support classifications agree with the corresponding coarse stock, certifying the 1,700,160 vertex-orthant trace masks in these ten physical controls.

For a separate mixed-ball stress control construct a center \(z=p_0+v\), where \(v=\|e\|^2(p_1-p_0)-[(p_1-p_0)\cdot e]e\) is the nonzero integer projection numerator perpendicular to \(e\). Set squared radius \(\|z-p_0\|^2+2^{-242}\|e\|^2\). This gives a short intersection interval around \(p_0\) on the first line. The exact rational sign replay verifies that, for all ten expanded stocks, the first cloud is genuinely entered while missing both ends, the second cloud is fully contained, and the first is the only interior-only cloud. The ball often touches many other clouds (22 in seed 9 and 19 in seed 12), so this is not a single-cloud small-radius artifact.

**Limitations:** The final collinear microsegments are legitimate distinct stocks for free-space C1 but are not in lifted general position, and the two-endpoint proof need not survive arbitrary transverse site motion under unbounded-radius queries. Use the prior tetrahedral factor-four dilation if full general position is required. Neither version proves that a single sample can be simultaneously extremal at all thresholds or forces any minimum-net nesting premium beyond the already established projected obstruction.
