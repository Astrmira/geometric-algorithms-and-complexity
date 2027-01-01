# C2: precision-free angular-dispersed heavy-path columns

This is a rigorous special-case localization theorem after the precision-free near-projected-mark entropy lemma (packet 226). It addresses genuinely long radial combs, with arbitrarily large numerical spacings, if their eligible marks are angularly dispersed after a common projective chart. It removes the scale count in this subclass using heavy-path combinatorial encoding. General free-ball localization, especially angularly thin combs, is not proved.

## 1. Setup

Let N distinct physical sites in R³ be given. Let M distinct columns of physical sites be pairwise strictly separable on their exclusive points by affine planes (in particular any actual finite ordinary ball trace family after strictifying memberships). In the abstract formulation assume also that the columns have a fixed polynomial trace-count bound on every t-label restriction; actual ball families satisfy this. Fix any rooted tree partition of the actual N sites into singleton leaves: each node is the set of its descendant leaves, and different children partition that set into nonempty parts. No metric condition on this tree is necessary. At each internal node designate a child of largest site count as heavy, all others light (fix ties arbitrarily).

A maximal heavy path starts at the root or after a light edge and follows heavy children to a singleton terminal anchor p_P. Say a physical point p **departs** path P if it belongs to the subtree of a light child of some node of P. Every point departs at most log_2 N such paths: on its unique root-to-leaf route, a departure corresponds to one light edge, and any light child has size at most half of its parent. In particular each departure anchor differs from p. The number of possible departure paths for a *given actual point* is uniformly logarithmic, regardless of physical scales, path lengths, balancedness of the tree, or the number of nested cells compressed into an edge.

Choose a real scale parameter F=2^floor(delta log_2 N), for some fixed small delta>0; assume N large enough that F>=2. Fix any small eta>0 (eta<1/40). We make the following hypothesis on each column I in this subclass. There exists one heavy path P(I), one of the six signed coordinate cones about its anchor p_P, and a nonempty eligible set S_I of actual hit points satisfying:

(a) Every p in S_I departs P(I). In the specified cone, write p-p_P=(x,y,z) in the signed/permuted orthogonal coordinates, with x>0, |y|<=x, |z|<=x.

(b) For every other column J, |S_I intersect J| <= (eta/10)|S_I|.

(c) With angular coordinates X(p)=(y/x,z/x) in [-1,1]², every affine line's closed F^(-12)-neighborhood contains at most (eta/10)|S_I| of these eligible angular point labels, counting coincident angular coordinates with label multiplicity.

The eligible points may occur on many different departure nodes of P, with arbitrary radial distances and scale ratios, even superexponential. There is no requirement that the whole column lie in one local metric cell or at one radius. In a low-overlap family of k-rich balls this hypothesis (b) holds automatically if |S_I|>=c k and overlaps have cardinality <= c eta k/10. The geometric content is the common departure-path/angular-cone condition and angular dispersion.

**Result.** For any requested epsilon>0, eta and then delta may be chosen fixed sufficiently small (depending on epsilon), so any bank satisfying (a)–(c) has

M <= N^(1+epsilon)                                             (1)

for all sufficiently large N (depending on the fixed parameters). No physical coordinate bit lengths, radii, separations, aspect ratios, or total number of geometric localization scales enter the estimate.

More explicitly, with K=K(eta) a fixed absolute sampling number depending on eta, one obtains from 226

M <= C_eta [ N * 6(1+log_2 N) (C F^60)^(2K) ]
                    ^(1/(1-h_2(20 eta))).                     (2)

If h_2(20 eta)>=1/2, choose a smaller eta for a useful exponent; the small-eta statement above suffices. This is a precision-free statement about the angularly dispersed heavy-path subclass, not all low-overlap actual balls.

## 2. Constant-size marks on the actual eligible labels

The families of actual ball traces on a finite set of physical points have bounded VC dimension; for the abstract separable-column formulation we also require the given column trace family restricted to S_I have a fixed polynomial shatter bound, uniform across I (actual ordinary balls meet it). This is the only additional bounded-trace-complexity assumption in the abstract formulation. The angular line-neighborhood ranges in (c), pulled back to labels in S_I by their X coordinates, likewise have bounded VC dimension: they are strips in the plane, intersections of two halfplanes, and their trace count on t projected labels is polynomial in t even with coincidences. The union of these two systems has a fixed polynomial trace-count bound.

Take a sample of K eligible labels uniformly with replacement in S_I, with one marked physical label in each sample position g=1,...,K. A standard constant-accuracy VC uniform-sampling theorem ensures, for fixed eta and sufficiently large K depending only on eta, that one sample simultaneously approximates the relative frequency of every actual column trace and every angular strip to additive error <=eta/2. This theorem is applicable to multisets by the distribution-on-labels interpretation. In particular (b) and (c) imply that at most eta K sampled positions belong to any other column, and at most eta K positions have angular projections in any of the indicated line neighborhoods. A short proof can instead use the two-sample symmetrization and hypergeometric tail bound with the polynomial trace count, as in main 103's marking step. Fix such a sample for each column before grouping. Repeated sample labels, if any, are counted as distinct color slots and do not affect 226's entropy proof, which uses positions and physical point identities rather than an assumed within-column injection.

The required sampling guarantee is uniform over the actual eligible sets; it does not depend on their sizes, the total number of columns M, or any numerical angular precision.

## 3. Projective separation and a small conditional group count

For a fixed departure path P and signed cone, use its anchor p_P as origin and the coordinates in (a). In the halfspace x>0, the genuine projective chart

(x,y,z) -> (X_1,X_2,Z)=(y/x,z/x,1/x)

is injective. It preserves strict separation by affine planes on all sites of this chart: after translating and permuting axes an affine plane test is a x+b y+c z+d>0; division by positive x turns it into

a+b X_1+c X_2+d Z>0.

Thus strict exclusive-point separation of the original columns remains valid for their restrictions to chart sites. All marked eligible sites are chart sites. Other labels outside the chart need not be transformed at all, and their presence cannot spoil any separation comparison on the chosen marks. Equivalently we may work with the restricted columns in that chart: two such restricted columns cannot become identical if both contained the K marks of either column, since that would contradict their marked overlap <=etaK. All coordinates in X are in [-1,1]², irrespective of the radial scale or whether Z is astronomically large.

For every color of each column, round the actual angular projection of the chosen mark to a common grid of mesh F^(-60). Record its grid point q_g. Group the columns by the tuple J=(P, signed cone, q_1,...,q_K). For a fixed group the projective chart and the K convex angular carriers C_g (disks of radius 2 F^(-60) around q_g) are common, containing all of that color's actual projected marks. Any affine line intersecting C_g has the corresponding actual angular mark of every column in that group within at most 4 F^(-60) of the line, which is <F^(-12) for F>=2. The sampled angular strip condition of §2 therefore implies that each affine line intersects at most eta K of these carriers. All of 226's near-projection hypotheses hold, entirely independently of the Z scale.

Given any actual marked point p and its color, the departure path in J has at most 1+log_2 N choices by the heavy-edge argument of §1; the cone has at most six choices. In [-1,1]² each angular grid point has O(F^120) choices, independent of physical coordinates. Thus the number of possible group types J given p and color is at most

B=6(1+log_2 N)(C F^60)^(2K).

Notice the **conditional** count rather than a bound on the total number of paths. A tree may have almost N heavy paths of extremely diverse metric scales; that is harmless for this encoding.

Apply 226's entropy bound group version to these projectively aligned mark carriers, using the original physical labels as the common universe and as the outputs whose entropy is bounded by log N. It gives exactly (2).

Finally choose eta so small that h_2(20 eta) is sufficiently smaller than the target epsilon. Then choose delta small enough relative to K and epsilon that the exponent in (2), after absorbing the log N factor, constant terms and F<=N^delta, is at most 1+epsilon for sufficiently large N. This proves (1).

## 4. Significance, example family, and unresolved cases

This result shows that extraordinarily different radial scales in a common heavy-path comb are not in themselves an obstacle. The affine coordinate Z can range over unboundedly many numerical scales, but 226's balanced entropy split avoids paying for its bit length. Conditional heavy-path identity and bounded angular quantization replace the dyadic spatial scale encoding used by main 103.

A concrete actual 3D example with columns meeting many radial shells can be built using a common terminal anchor at the origin. Choose several disjoint clusters of angular parameters Y on the parabola Z=Y² in a bounded cone. Place each angular label at each of several radically separated radii t_j on the physical ray t_j(1,Y,Y²), t_j>0. For one angular cluster centered at a, pick an open sphere through the origin whose center is proportional to n=(w²-a²,2a,-1), with squared radius |n|². Its membership inequality on the ray is

t_j(1+Y²+Y^4) < 2(w²-(Y-a)²)

(with a harmless common positive scaling of n if desired). Choose all t_j sufficiently small and all angular labels a fixed positive distance from the interval endpoints. Then this genuine ordinary ball selects exactly its angular cluster across **all** chosen radial shells. Place a separate terminal crowd of labels outside all these angular intervals at smaller radii and include the origin, making the crowd bigger than each shell. In the tree that peels off one shell at a time, all shells are light children on the same maximal heavy path terminating at the origin. Each angular cluster contains many distinct parabolic angular coordinates, no three collinear, and at sufficiently fine angular scale (c) is true. Distinct ball columns here are disjoint, so this is an illustrative actual scale-comb example, not a tight lower bound for general low-overlap columns. The native replay checks it at very widely separated rational radii, and verifies angular line sparsity at an explicit small band width. For those fixed small finite stocks that band width need not equal F^(-12) for the asymptotic choice of F in (1); one can enlarge the unused terminal crowd to make N and hence F as large as required, without changing the eligible angular configurations.

Two important gaps remain in applying this to arbitrary low-overlap columns. A query's hits may split among many distinct heavy paths, with no one path carrying a constant fraction of its hits. And even on a common departure path their normalized angular projections may concentrate near a line or tiny cone. A curved sphere might restore directional width in some of those cases via a different projected coordinate, but that must be proved; no general reduction is known from this result. We do not assert a precision-free version of the entire 103 spatial localization, nor any full statement of C1/C2.
