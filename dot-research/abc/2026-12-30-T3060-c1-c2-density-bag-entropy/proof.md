# Density-aware projected rank entropy for bags of labels

This is a strengthening of the bit-free projected-order lemma, making the density scale N/k accessible when query marks are sampled from many-label bags rather than fixed individual labels. The weighted approximate-overlap version is also the geometric/counting core for a costly-distribution theorem at polynomial thresholds.

## 1. Bag sampling and effective label information

Let I be an actual trace and G⊂I a set of marked labels. Quantize a bounded planar projection into cells, discard cells of population below b, and let G' be the surviving labels. Each nonempty retained cell B is a bag of labels of size ≥b. Choose it with probability |B|/|G'|. For a trace A the bag function is
\[
                f_A(B)=|B\cap A|/|B|.
\]
Its expectation is exactly |G'∩A|/|G'|. If the trace family has fixed VC dimension, one can select a fixed number K=K(eta) of sampled bags, repetitions allowed, so that the average f_A over selected colors approximates that expectation to additive eta, simultaneously for every trace A. This does not require any bound on the total number of subsets or the population of a bag.

For completeness, the uniform convergence bound for bag averages follows from ordinary VC Rademacher complexity. For fixed iid sampled bags B_i and independent signs eps_i,
\[
 \sup_A\left|\frac1K\sum_i\epsilon_i f_A(B_i)\right|
 \ \le\ \mathbb E_{p_i\sim {\rm Unif}(B_i)}
       \sup_A\left|\frac1K\sum_i\epsilon_i1_A(p_i)\right|.
\]
This is Jensen for the convex supremum of absolute linear functions. Conditional on the sampled p_i, there are at most (K+1)^{O(d)} binary patterns by VC dimension d; the Rademacher maximum expectation is O(sqrt(d ln(2K)/K)) by the exponential-moment bound for independent signs. Apply standard independent-ghost symmetrization to the left-side empirical process. The same estimate holds for the binary class of planar-strip events on the centers of the bins, which has fixed VC dimension. A sufficiently large K gives simultaneous existence of the two uniform approximations (e.g. add the two expected suprema and use Markov). This is just an averaging argument on a finite population; no irrational coordinate issue enters.

For a chosen column I and independent uniform color G∈{1,...,K}, draw the marked stock label P uniformly from its color bag B_(I,G). Therefore
\[
               H(P\mid I,G)\ge\ln b,\qquad H(P\mid G)\le\ln N .
\]
The available label information is now at most ln(N/b), not ln N. A column need not be uniform and can have repeated bags for different colors.

## 2. Robust height for bag-weighted deletions

Suppose every color bag of every column I projects within epsilon of a common color center q_g, and every planar strip of radius rho>4epsilon contains at most eta K centers (multiplicity counted), where eta is small. Exclusive stock labels of any pair of distinct columns are strictly affine separable in real 3D. Define the normalized deletion cost for a label subset D of I by
\[
                    w_I(D)=\frac1K\sum_g |B_{I,g}\cap D|/|B_{I,g}|.
\]
It is subadditive under union, even with repeated bags. Fix a small absolute threshold u_*=1/100. Deleting labels of cost ≤2u_* empties at most 2u_*K colors. Take a common planar centerpoint of the q_g. Every line through it has ≥K/3 centers in each closed halfplane, of which at most eta K are within rho of the line. After the deletion there remains, for each side, a color with a surviving projected mark strictly beyond distance rho/2. Thus the surviving projected hull contains the same disk centered at this centerpoint.

For each I take the vertical sections of the actual convex hulls of all its marked bags after any deletion of cost ≤u_*. Every two sections intersect because the union of their deletions costs ≤2u_*; one-dimensional Helly yields a common height T_I. This height is independent of which later comparison columns are used.

For two columns I,J with both w_I(J) and w_J(I) at most u_*, delete their shared labels in the respective hulls. The strict affine separator of the remaining exclusive labels cannot be vertical because both projected hulls contain that same disk. Its graph height at the disk center lies strictly between T_I,T_J; hence the two heights are distinct. Orient its affine graph from the lower to the higher column.

For a triple I<J<K in increasing height order where both adjacent-pair deletion costs are at most u≤u_*, the difference A_JK−A_IJ is positive at every J-exclusive mark not in I or K. At most 2uK color bags of J are entirely deleted by union with I,K. In every remaining color a positive mark exists. An affine zero line can meet at most eta K color neighborhoods, so the difference is positive throughout all color neighborhoods except at most (2u+eta)K colors. This uses a nonzero strict sign argument (no quantitative gradient or height separation assumption) exactly as before.

## 3. Uniform pair overlap bound and the stronger count

First suppose all distinct ordered pairs have bag deletion cost ≤u, where u≤eta, and all bags have ≥b labels. This includes pair overlap ≤eta b directly, or a bag-sampling condition that guarantees the normalized deletion cost from relative overlap.

Take the median rank tree of the strict T_I order. At each node with m>ceil(8/eta) columns split by count, and use last two left / first two right columns B,C,D,E. Let I be uniform among the node's columns, G uniform color independent of I, P uniform in the corresponding bag. Independently draw J from the posterior of I given the node, G,P. Their column-color marginals conditional on the node are both uniform and independent.

If their sides differ and neither is among the four reference columns, call the left and right endpoints L,R, with L<B<C<D<E<R. Their common P at color G gives the strict inequalities A_LB(P)>Z(P)>A_ER(P) unless P is in B or E. Summing four affine differences for the consecutive triples gives the opposite inequality, unless one of the differences has its color in its above exceptional set. The reference-draw event costs at most eta; the common label being in outer references costs at most 4u by bag deletion probabilities and the marginal uniform-color property. The end and middle difference exceptions cost at most 4(2u+eta). Altogether the side prediction error is at most 5eta+12u≤17eta, say 20eta. Consequently the conditional binary entropy per split is at most h_2(20eta) in bits. At terminal nodes report a local index among at most ceil(8/eta) columns.

The tree has at most ceil(log₂ M) steps. By chain rule,
\[
 H_2(I\mid P,G)\le h_2(20\eta)\lceil\log_2 M\rceil+
                    \log_2\lceil8/\eta\rceil .
\]
But entropy identity and the uniform draw within each bag give
\[
 \log_2 M-H_2(I\mid P,G)
        =H_2(P\mid G)-H_2(P\mid I,G)\le\log_2(N/b).
\]
Thus for a=1/[1−h_2(20eta)],
\[
                              M=O_\eta((N/b)^a).             \tag{1}
\]
This is a genuine density improvement; replacing the deterministic mark by a uniform random color bag without the robust cost construction would not justify the projected separation argument.

## 4. Application to large thresholds with arbitrarily anisotropic scales

Let a true ball family of exactly k-heavy traces have R=N/k in a polynomial window (R≥N^alpha for a fixed alpha>0). Suppose pair overlap ≤zeta k for sufficiently small fixed zeta, and each query has a subset G of ≥ck hits that is dispersed as in the pointwise-light-LCA anisotropic packet: after independent normalization along one pair of fixed independent affine scalar coordinates, the bad area probability at omega³ is ≤mu. Use omega=R^-delta, with delta>0 sufficiently small, and mu sufficiently small depending eta,c. The two-axis light-LCA codes retain ≥half of G and have total stock memberships O(N log^4 N). They give common bounded normalized projected boxes. For a strip of radius a sufficiently small constant multiple of omega³, any projected triple in that strip is bad. The retained fraction of marks in every such strip is therefore uniformly small in terms of mu.

Next use bins of mesh omega³ times a sufficiently smaller fixed constant. Their count in the bounded box is O(omega^-6). Discard cells of mass below
\[
                      b=\max(1,\lfloor c_1 k\omega^6\rfloor)
\]
with a sufficiently small fixed c_1, retaining ≥c_2 k labels; if b=1 no nonempty cell is lost. This guarantees \(\ln(k/b)\le O(1+\ln(1/\omega))\). The normalized bad-area probability after both retentions remains O(mu). Strip frequencies on the weighted bin centers are small, because all labels in bins close to a strip lie in a slightly wider strip. Use §1 to sample K bags with common-bin-center strip dispersion and uniform bag-average trace approximation to additive eta/4. Pair overlap ≤zeta k implies every ordered deletion cost \(\le \zeta/c_2+\eta/4\le\eta\) if zeta is small. This requires no absolute overlap-versus-bag-size assumption.

There are O(omega^-6K) ordered color codes. In each common normalization/color group apply (1) with its actual eligible marked stock size N_J. Since b≥c'k omega^6 after choosing constants (including b=1), the count gives
\[
 M\le C\omega^{-6K}\sum_J (N_J/b)^a
 \le C\omega^{-6(K+a)}R^a(1+\ln N)^{4a}.
\]
Choosing eta small then delta small, and using R polynomial in N, gives M=O(R^{1+epsilon}) for any prescribed fixed epsilon>0 under the corresponding small fixed constants. This permits pair overlap a small **constant fraction** of k, not only a polynomially shrinking fraction, because the bag-averaging sampling replaced uniform per-bag overlap.

The same proof works for a fixed coordinate-pair library (or a library of R^theta choices with theta in the exponent slack). It is not an assertion for arbitrary query-dependent directions. No precision or aspect ratio bound is needed. This is particularly relevant at C1's polynomial threshold window, where the previous O(N^{1+epsilon}) dispersion count did not track the right scale. For a finite family with this count, elementary random independent marking plus one extra label for each remaining unhit query gives a hitting set of O(R[1+epsilon ln R]); the dispersion condition is therefore a genuine obstacle to a full logarithmic leading profile within these small-overlap classes, rather than merely an N-scale incidence count.

## 5. A weighted version is needed for expensive families, not merely pairwise low overlap

The above construction of T_I is valid for arbitrary columns, but it guarantees pair order/comparisons only when the normalized overlap cost is below u_*. Bag sampling uniformly transfers actual small relative overlap to such a cost. Equal-height columns must consequently have large actual overlap. In the companion expensive-distribution theorem, weighted median cuts and conditional exponential overlap tails select four suitable comparison references at each node. The same affine-difference argument gives error depending on conditional overlap cost and no numerical height gap. The crucial information bound now depends on effective scale N/b; see that theorem for the full argument.

## Independent exact replay

The companion replay uses two actual rational axial-ball banks with K=256 antipodal unit-circle colors, 6 and 9 ball layers, private bag populations 3 and 4, and adjacent-pair shared labels placed only in two colors. The heights are separated at 2^-100 and 2^-240 scales. Maximum absolute overlaps are 12 and 16 (larger than the minimum bag sizes), yet exact maximum bag-normalized deletion cost is only 1/192, so the robust deletion cost rather than per-bag absolute overlap is the relevant quantity. Literal squared-distance powers and rational circle constraints are checked. Antipodality at the common centerpoint and the minimum rational nonzero triangle-area bound justify the strip line-crossing control; central height-mark survival under the stipulated normalized deletion cost verifies the robust witness mechanism. The exact posterior draws at a weighted median-side split have disagreement probabilities 1/1176 and 1/1584.

There are 112,104 exact physical sphere signs, 102 normalized deletion costs, 14,040 effective density Bayes inequalities, and 155 exact strict-height/separator comparisons. An implicit real axial-ball bank of 8,192 layers at 2^-1000 height separation additionally replays weighted mass-median splits and four-reference band choices avoiding the only possible adjacent-layer overlaps: 90 active nodes, 91 terminal nodes, depth seven, 360 selected references and another 450 exact order/sign controls. This implicit bank audits the quantile logic, not the expensive-family hypothesis. A final independent contiguous-interval true-ball control checks 246 actual t-traces and deterministic t-net hits, computes exact Bernoulli missed-package probabilities by run-length DP in twelve stocks, and verifies twelve with/without-replacement uniform-sampling inequalities by exact onto-function counting. These finite controls audit the mechanisms, not an attempted proof of the asymptotic entropy bound by examples.
