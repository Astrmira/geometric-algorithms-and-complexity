# Sharp robust strong-net phase for one ellipsoid shape under a rotation ball, in every fixed dimension

Let d≥2 be fixed, δ∈(0,1), R≥2. Fix any nondegenerate ellipsoid E0=A U_d with A positive diagonal in principal coordinates, extreme semiaxes b≤a, aspect K=a/b. Let ε_rot∈[0,2] be the permitted operator-norm radius β of a rotation ball around a prescribed reference orientation U0 in SO(d):
        rotations U such that ||U−U0||op≤β.
Allow all translations and all positive homotheties of the rotated E0; the normalized list of actual axis proportions stays fixed (intermediate axes arbitrary). For δ-relative inner-heavy strong nets in either incidence orientation, the exact worst-case cardinalities are
          Pδ,d(R,K,β), Dδ,d(R,K,β)
               ≍δ,d R log(2+min{Kβ,R}).                    (1)
This holds also when only one actual size is allowed, because the lower uses precisely that size and the upper covers all sizes. β=0 means one fixed orientation and yields linear. β=2 permits the entire SO(d). We require a full rotation ball for the lower, not an arbitrary subset of small diameter. If reflections are allowed, the upper remains valid for the corresponding orthogonal ball, and the same rotational lower subset suffices.

## 1. Primal upper in general dimension

Apply the inverse reference rotation once; U0 becomes I. The allowed rotation ball admits a finite δ/(16K)-net of rotations in operator norm, with
                         J=O_d((1+Kβ/δ)^{d²}).             (2)
Indeed operator and Frobenius norms satisfy ||X||op≤||X||F≤√d||X||op. Pick a maximal δ/(16K)-separated subset in the Frobenius norm inside the actual ball. Ambient Euclidean packing in dimension d² bounds its cardinality by (1+C_d Kβ/δ)^{d²}; maximality gives the required covering. In particular if β=0 one representative suffices. Compactness makes the finite choice well-defined.

Given an ellipsoid c+s U A U_d with s>0 and rotation U, choose its nearest representative U'. The corresponding norms q_U(z)=||A^{-1}U^T z||₂, q_U'(z) satisfy the multiplicative inequalities in both directions
     q_U'(z)≤(1+δ/16)q_U(z), q_U(z)≤(1+δ/16)q_U'(z),
since ||A^{-1}(U'^T U−I)A||op≤K||U−U'||op and the reverse analogue. The scale s is unchanged.

In each normalized chart A^{-1}U'^T, use dyadic half-open d-cubes and their closures. For a query of scale s choose a power-of-two side length in [δs/(64√d),δs/(32√d)]. Any cell meeting the original (1−δ)-homothet has its whole closure strictly inside the original E: Euclidean perturbation in the chart ≤√d h, transformed back bounds its q_U-metric perturbation by (1+δ/16)√d h, strictly below δs. The inner region in that chart is within a radius (1+δ/16)s Euclidean ball, so it meets at most Cδ,d cells independent of s,K,β. Every robust-heavy query therefore contains a cell with ≥N/(Cδ,d R) stock points.

For each chart the inclusion-minimal heavy cells at that threshold form a pairwise disjoint antichain, at most Cδ,d R. Each heavy cell contains one such minimal cell: if the threshold is≤1 select all sites directly, otherwise descend in the dyadic tree to sufficiently fine levels separating distinct stock sites. Thus all robust-heavy queries contain some canonical heavy cell among Oδ,d(RJ) traces, regardless of the total scale span. Sampling each site with probability Oδ,d(R log(2+J)/N) (or taking all sites if this exceeds one) and adding one site from each uncovered heavy canonical trace yields a net of that expected order by the exponential miss estimate. Equation (2) gives Oδ,d(R log(2+Kβ)). Ordinary bounded VC ellipsoid ranges also give O_d(R log(2+R)); hence the stated cap. This argument is the d-dimensional version of the previously frozen planar dyadic mechanism, using the same minimal-heavy-cell proof.

## 2. Dual upper in general dimension

Use a *single* global affine coordinate change A^{-1}U0^T that maps the reference ellipsoid to the unit ball. Each shape of scale s has matrix sL with L=A^{-1}U0^T U A, det L=1, ||L||op,||L^{-1}||op≤1+Kβ=:W. The inverse bound follows directly from ||U^T U0−I||op=||U−U0||op≤β; it does not need the planar reciprocal-singular-value identity. Thus normalized volume is ω_d s^d and Euclidean inradius≥s/W. For each dataset ellipsoid at its own scale s choose a power-of-two cube side h in [δs/(16√d W),δs/(8√d W)]. Assign every cell of that level whose closure lies strictly inside the ellipse. Any point in the inner (1−δ)-homothet belongs to an assigned cell, by the cube diameter and the above inradius margin. These cells are all contained in the original ellipsoid and have disjoint interiors, hence their number is at most
                 Q=Oδ,d(W^d).
For each ellipse label this yields a union of ≤Q dyadic cells at its own level, covering all robust incidences and only ordinary incidences.

As in the planar free-scale theorem, take a finite witness point for every realizable (ordinary trace, robust trace) pair of the finite label set. A depth-first ordering of the finite induced dyadic forest in R^d (each node having ≤2^d children) makes every used dyadic cell a consecutive interval of representative points. Thus each ellipse label is a union of ≤Q intervals. The interval-cover lemma has no dimension hypothesis: adjacent label-set transitions total≤2QN; partition into blocks with cumulative internal transitions≤N/(2R), giving O(QR) blocks, and each block containing a heavy point has ≥N/(2R) labels common to the block. Sampling labels with probability O(R log(2+Q)/N) plus one repair per uncovered canonical common-label set yields O(R log(2+Q)) labels, hitting all heavy representatives. The joint trace-pair representatives ensure hits transfer to all original query points. This is Oδ,d(R log(2+Kβ)). The dual VC bound O_d(R log(2+R)) supplies the cap. For example dual incidence is the sign of a fixed-dimensional linear form in the lifted query coordinates and quadratic ellipsoid coefficients.

## 3. Lower with the exact given intermediate semiaxes and one actual size

Choose the principal plane spanned by one shortest and one longest axis of E0. A rotated/translated ellipsoid with center in this plane, rotating only inside this plane and acting as identity on its orthogonal complement, intersects the plane exactly in the planar ellipse of semiaxes a,b, with the same center and rotation. Uniform inner homothety intersects as the corresponding planar (1−δ)-ellipse; all signs agree exactly for site/query points lying in the plane. Other semiaxes, including repeated intermediates, are immaterial.

A planar rotation through θ∈[0,β] has operator-norm distance 2sin(θ/2)≤θ≤β from identity (β≤2<π). Composing with reference U0 places the rotation inside the prescribed ball. The previous sharp robust **congruent** planar ellipses theorem, with a single actual a,b, angle arc width β, gives Ωδ(R log(2+min(Kβ,R))) both ways; it imports Hoshen–Samotij arXiv:2608.11457v1 through the explicit point-line and dual-line constructions with strict margins and separated copies. Embed each planar data site/test point/ellipse-center in the above plane, rotate the remaining coordinates by U0, and extend with the originally prescribed remaining semiaxes. Every strict planar sign and robust margin remains identical in d dimensions. Thus its lower bound is valid even for the precise actual full ellipsoid shape and size, and completes (1). Degenerate K=1 or β=0 has the ordinary linear baseline.

All geometric arguments use actual finite-dimensional ellipsoids and positive inner relative margin; no zero-margin or arbitrary aspect-range theorem in d≥3 is inferred. In particular this does not solve the monograph’s separate sphere/ball geometry problems. The general result is instead a sharp uniform shape/rotation/scale classification for this robust family.

## 4. Exact replay

The companion rational control constructs actual rotated ellipsoids with several intermediate axes, positive scales and rational Givens rotations, in dimensions 3,4,6. It independently checks the normalized metric/inner margins, high-dimensional dyadic closure signs, the induced dual DFS interval ordering and greedy common-label repair blocks. The previously frozen strict planar congruent lower replay and analytic plane embedding are the lower evidence.
