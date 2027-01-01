# The universal p=1 Latschev analogue fails, with arbitrarily large H1 near a circle

## The theorem

Let A be either an interval [0,L] with its Euclidean metric (L>0), the unit round circle with its Euclidean chord metric, or the unit round circle with its intrinsic geodesic metric. Fix any 0<r<diam(A)/2. For every δ>0 and every positive integer m (m=1 is enough for the interval), there is a finite metric space X with d_GH(X,A)<δ such that its actual p=1 generalized metric thickening, in both the VR and intrinsic Čech families and both strict and closed scale conventions, has first Betti number at least m at r. For the interval one can also choose arbitrarily many distinct marked pairs, so m is unrestricted there as well.

In particular for the interval the thickening is not contractible, and for either circle choosing m≥2 makes it not homotopy equivalent to the circle. This disproves a universal fixed-scale Latschev statement for p=1 even on the compact smooth Riemannian circle and even for arbitrarily small positive prescribed r. The examples themselves are finite negative-type metric spaces. No arbitrary finite p>1 negative analogue is asserted; the immediately preceding positive-reach chordal theorem yields a genuine p>1 versus p=1 distinction.

## 1. The finite CND whole-face deformation

Recall the elementary finite negative-type model. If a finite metric d is conditionally negative definite, its p=1 VR energy
  Q(μ)=∑_{x,y} d(x,y) μ_x μ_y
is continuous concave on the probability simplex. Indeed for affine tangent z with ∑z=0, the quadratic coefficient z^T d z is nonpositive. For either threshold convention, the energy sublevel strongly deformation retracts to the simplicial subcomplex K_h of exactly those whole faces on which every energy satisfies the threshold.

For completeness, if a face is bad, choose c in its relative interior with Q(c) violating the corresponding threshold (strict bad means max≥h, closed bad max>h). For closed or for strict max>h, an interior c exists by interior density and continuity. Radially project feasible points in the face from c out to its boundary, with straight outward homotopy fixing boundary. Concavity ensures the outward path is feasible: for a point q and farther point q' on ray, q is a convex combination of c and q'; since Q(c) is no less than the threshold and Q(q) satisfies it, concavity forces Q(q') to satisfy it. In the strict case if max exactly h only on the face boundary, interior c with Q(c)≥h might not exist; in that case use compact exhaustion or the following small perturbation. For the finite examples in this proof we may choose the parameters so no facewise maximum equals h, but do not need to: there are only finitely many facewise maxima, hence for strict h choose h'<h sufficiently near h with the same admitted-face subcomplex and no threshold equality. The union of all such closed lower sublevels is the strict sublevel; equivalently the standard concave-face lemma for strict sublevels gives the homotopy equivalence. An alternative avoiding this boundary issue here is to choose the scale gap parameter generically as explained in §4, so the direct radial deformation applies unconditionally to our actual examples in both conventions. Process bad faces in decreasing dimension; each radial homotopy fixes boundary and all good faces remain fixed. In the finite stock this proves the model.

The metric constructions below are CND. Euclidean chord distance itself is CND: represent absolute scalar difference as the squared norm of interval-indicator differences in L², then average projected scalar distances over unit directions (a positive constant times Euclidean norm). The circle geodesic distance is CND as well: the symmetric difference of two semicircle arcs of length π has length twice their shortest center-angle distance, hence the distance equals (1/2) times the squared L² distance of their indicator functions. The off-diagonal equilateral metric 1[x≠y] is CND (squared distance of scaled standard basis vectors). Nonnegative sums remain CND. No embedding assumption is imposed on the original finite d as a Euclidean metric; the squared-Hilbert representation suffices.

## 2. Dense finite metric perturbation and isolated long edges

Choose ε>0 arbitrarily small, say ε<r/10. Choose κ with 0<κ<ε²/(8r). On A select m distinct pairs (a_j,c_j) whose original distance is exactly
  d_A(a_j,c_j)=2r−ε−κ.
Existence: on an interval of length L>2r, there is a nonempty interval of starting positions with this fixed displacement, so arbitrarily many distinct pairs can be chosen. On either round circle metric, the prescribed length lies strictly between zero and diameter, hence rotations of one pair give arbitrarily many with distinct edges. Endpoints can be chosen pairwise distinct by avoiding finitely many forbidden rotations or start positions.

Choose a finite ε-net P in A containing all these marked labels. Use an ordinary ordered interval mesh or angular circle mesh (arc-distance mesh ε), and add the marked points. Consecutive labels in the resulting ordered mesh have chord and/or geodesic distance ≤ε. Define the actual finite metric on P by
  d_X(x,y)=d_A(x,y)+ε 1[x≠y].
It is a metric by sum of metrics and CND by §1. Its deviation from the inherited metric is at most ε, and P is an ε-net in A, so d_GH(X,A)≤3ε/2. It can be made smaller than any prescribed δ.

Every marked edge e={a,c} has metric length D=2r−κ. Its maximum VR energy as a full two-label face is D/2=r−κ/2<r, so the entire edge belongs to the whole-good-face K_r in both conventions.

For every third distinct label b∈P, the perturbation adds strict triangle slack:
  d_X(a,b)+d_X(b,c)−D ≥ ε.
Indeed the original triangle slack is nonnegative and the two added ε terms minus the single ε term equal ε. Starting at the equal-mass probability μ0=(δ_a+δ_c)/2 of power D/2, give mass t to δ_b, with remaining (1−t)μ0. The exact quadratic expansion yields
  Q((1−t)μ0+tδ_b)
    = (1−t)² D/2 + t(1−t)[d_X(a,b)+d_X(c,b)]
    ≥ D/2+ε t−(D/2+ε)t².
At t=ε/(D+2ε)∈(0,1), the increase above D/2 is at least
  ε²/(2D+4ε) > ε²/(8r) > κ/2
(using D<2r and ε<r/10; the bound is deliberately loose).
Thus the three-label face {a,b,c} contains a probability of energy strictly >r. No such triangle, or any larger simplex containing the marked edge, belongs to K_r, regardless of convention.

All consecutive mesh edges have actual length ≤2ε<2r−κ and therefore belong entirely to K_r. These give a connected graph on all mesh labels, using none of the marked long edges.

## 3. Independent cycles and actual thickenings

For each marked edge choose a path in the short-edge mesh graph between its endpoints. The signed sum of this path and the marked edge (with orientation chosen to close) is a simplicial 1-cycle z_j. Its coefficient at marked edge e_j is 1 and its coefficients at other marked edges are zero. No 2-simplex contains any marked edge, so the coefficient at each such edge vanishes on every simplicial 1-boundary. Therefore the classes [z_j] are linearly independent over every field (indeed map onto Z^m in H1), proving b1(K_r)≥m.

By the whole-face deformation of §1 this is a lower bound on actual p=1 VR thickening homology, not merely on an abstract Rips complex. For finite negative-type metrics the natural inclusion of p-VR into intrinsic p-Čech is a homotopy equivalence at every scale under both strict and closed conventions; see the separately frozen theorem T16080. A short proof at strict thresholds uses Q(μ)+Q(ν)≤2A(μ,ν), choose a continuous locally finite mixture ν(μ) of actual strict witness centers via a partition of unity, and mix halfway. This gives a homotopy inverse preserving VR and Čech as shown in that theorem. For finite closed thresholds, move the strict threshold up by arbitrarily small ε' avoiding any new facewise maxima of the two concave energies (VR and min-linear Čech); the finite full-face models and strict result then imply the closed equivalence. Thus the actual intrinsic Čech thickening has the same lower bound. In finite X all probabilities already have finite support.

## 4. Entirely exact generic endpoint choice, if desired

The direct radial proof for both conventions can be ensured without using the general strict concave-face lemma's equality case. Here is a particularly simple method that also avoids assuming face maxima generically avoid r under the geometric parameter κ variation. First choose ε, κ and net P as above, with all marked edge and forbidden triple inequalities strict at r. The finite set of numbers M_F=max_{μ∈F} Q(μ), over all simplex faces, is fixed. Choose a positive scalar s arbitrarily close to 1 such that r/s differs from every nonzero M_F and the strict edge/triple inequalities remain unchanged when all metric distances are multiplied by s. Such s exists because only finitely many values are forbidden and the strict margins persist. Replace d_X by s d_X. Multiplication preserves the metric and CND, and changes the GH error by at most (|s−1| diam X)/2, which can be made arbitrarily small. Ensure the short-edge inequalities persist too. Then no facewise maximum under the final metric equals r, so the strict and closed whole-face subcomplexes agree and the simple interior-center radial deformation applies to both. This scaled finite metric is the chosen final counterexample if one wants to bypass all equality-case lemmas.

The target A and prescribed r are unchanged; only the approximating metric is altered by an arbitrarily small factor. Hence the fixed-scale counterexample remains valid for every δ>0.

## 5. External scope

Adams, Mémoli, Moy, Wang, *The persistent topology of optimal transport based metric thickenings*, AGT 24:1 (2024), DOI 10.2140/agt.2024.24.393, arXiv:2109.15061, §9 Q4 (PDF p.48), asks for Latschev-type theorems for p-metric thickenings. This theorem rules out the unqualified ordinary-Latschev analogue at p=1 already on a closed Riemannian circle with its geodesic metric, and more strongly gives unbounded first homology in arbitrarily close finite metric approximations at any fixed small r. It does not deny other possible additional hypotheses or scales depending differently on X. For every p>1 we have the positive chordal positive-reach case in the companion theorem; geodesic p>1 remains outside that theorem. This is an analytic counterexample; no priority claim is made.
