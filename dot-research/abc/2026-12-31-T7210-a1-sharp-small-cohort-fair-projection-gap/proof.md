# A1 — Sharp small-cohort robust projection rank gap and fair-PCA transfer

## Model, prior art, new statement

Use the exact projection sidecar model of A1-robust-filter-projection-rank-bicriteria. For each of G≥1 nonempty weighted cohorts of real unit vectors, C_g is positive semidefinite with trace 1. Cohorts may overlap. For a rank-at-most-m orthogonal projector Q, the average squared all-query minimax certificate radius is E_g(Q)=tr((I−Q) C_g). The finite covariance formulation is exact in that model, with no query distribution. Let
 δ_int = min_{Q orthogonal projector, rank Q≤m} max_g E_g(Q),
 δ_* = min_{0≼P≼I, tr P≤m} max_g E_g(P).
Every PSD trace-one covariance can be realized by a finite weighted collection of actual unit eigenvectors (zero eigenspaces omitted), so this is not a relaxation of the group covariance realizability.

Prior art: Uthaipon Tantipongpipat, Samira Samadi, Mohit Singh, Jamie Morgenstern, and Santosh Vempala, *Multi-Criteria Dimensionality Reduction with Applications to Fairness*, NeurIPS 2019, arXiv:1902.11281 (28 Feb 2019, revised 16 Jun 2020), https://arxiv.org/abs/1902.11281. It already treats multicriteria dimensionality reduction, exact two-group optimization (Theorem 1.1), and additional rank O(sqrt(G)) (Theorem 1.4 and its low-rank extreme-point machinery). The two-group exactness and rank bound are NOT new here. We give self-contained short derivations in the particular trace-normalized sidecar model, and use that extreme-point technique for the following separate **sharp same-rank relative-error factor**. Standard PCA, Fantope and Pataki–Barvinok-type rank ideas are likewise not attributed to this packet.

**Theorem.** For G=1,2, δ_int=δ_*. For G=3,4,5 and all 1≤m<D,
 δ_int ≤ (1+cos(π/G)) δ_*.
The factors are sharp for every such m when dimension D=m+1 is allowed: G=3 factor 3/2, G=4 factor 1+1/sqrt(2), G=5 factor (5+sqrt(5))/4. Equality families are actual real weighted unit-vector cohorts. A separate planar argument shows the same formula for *any* finite G≥2 when the full dimension is 2 and m=1. For G≥6 and unrestricted D, no sharp conclusion is asserted. If m=0 or m=D the relaxation is already exact; statements about a ratio can be limited to δ_*>0, while inequalities hold at δ_*=0.

## 1. Known low-rank extremality technique, specialized

All C_g are PSD, so we may impose tr P=m: any lower-trace feasible P can have eigenvalues increased within [0,1] until trace m, never increasing a group's residual. By compactness the optimum δ_* is attained.

Fix only G−1 group constraints E_g(P)≤δ_* (g<G) along with 0≼P≼I and tr P=m. Minimize E_G(P) over this compact convex set (the original optimum is feasible). Pick an extreme point of its optimal face. Since a linear minimizing face is a face of the full set, the selected P is also extreme in the full set with just G−1 group constraints. It meets all G error thresholds.

Let T be the eigenspace of eigenvalues strictly between 0 and 1, t=dim T. If t(t+1)/2>G, there is a nonzero symmetric perturbation supported in T preserving trace and all G−1 group linear forms, by counting dimensions. Such a perturbation leaves all fixed zero and one eigenspaces unchanged. Scaling its norm small enough that the perturbed fractional block stays strictly between zero and one eigenvalues, both signs are feasible, contradiction. Thus
 t(t+1)/2 ≤ G.
When t=0 P is a rank-m projector. When t>0 the sum s of fractional eigenvalues is an integer since total trace and number of unit eigenvalues are integers. In this case 1≤s≤t−1 (there is no t=1 case). Rounding all fractional eigenvalues up to one gives Q≽P, of rank m+t−s≤m+t−1, achieving every E_g≤δ_*. This proves the zero-loss additive rank bound
 m+max(0, floor((sqrt(8G+1)−1)/2)−1),
capped at D. This is a known multicriteria low-rank technique, deployed here in the sidecar objective.

For G≤2, t≤1 hence t=0. This proves exactness and avoids any delicate assumption about positive supporting weights. For completeness, an equivalent direct two-cohort proof handles zero supporting weight: maximize min of the two benefits tr(PC_g). The compact convex benefit image lies on one side of a supporting line separating it from the open upper-right quadrant beyond the optimum value. Its nonzero supporting coefficients can be taken nonnegative with sum 1. The optimal P maximizes the combined linear form. If both weights positive, its two benefits equal the common value. Fix the eigenspaces above/below the combined threshold; in the tied eigenspace the remaining integer-rank projection has constant combined value, while the first benefit ranges over its whole min-to-max interval by connectedness of the real Grassmannian (0<s<t; its two extreme cases are trivial) and continuity. The fractional first value lies in that interval by the spectral trace inequality; match it, hence also match the second benefit. If one supporting weight is zero, maximize the other benefit within the tied block of the positive-weight optimum; its Ky Fan projection cannot be worse than the fractional value and preserves optimal positive-weight benefit. Example of a true zero-weight supporting line: m=1, C_1=diag(.4,.4,.2), C_2=diag(.8,.1,.1). Fractional P=diag(.5,.5,0) has first benefit .4, second .45, while the e1 projector preserves first and improves second to .8. No strict positivity of dual weights is required.

## 2. The two-dimensional fractional block and the polygon theorem

For 3≤G≤5 the selected P in section 1 has t≤2. If t=0 done; otherwise t=2 and s=1. On this two-dimensional real orthonormal block, use trace-one symmetric matrices
 P(v)=(I+v_1 σ_1+v_2 σ_2)/2,
 σ_1=diag(1,−1), σ_2=((0,1),(1,0)).
Here v ranges over the closed unit disk, and rank-one projectors are precisely the unit-circle boundary. The fractional P corresponds to a point v* strictly inside. For each cohort, keeping all other eigenblocks fixed gives a residual affine function
 E_g(v)=c_g−b_g·v.
The coefficient c_g is the omitted fixed-block covariance trace plus half the fractional covariance block trace. The Euclidean norm ||b_g|| is half that block's eigenvalue difference. PSD therefore gives c_g≥||b_g||≥0. At v*, every E_g≤δ_*. The following geometric rounding needs only these inequalities and an arbitrary G count.

Put r=cos(π/G), F=1+r. For each nonzero b_g define the unit normal n_g=b_g/||b_g|| and form a translated intersection of halfplanes
 H = F v* + {w : n_g·w ≥ −r for all nonzero b_g}.
It contains v*: since v*−Fv*=−r v*, every constraint is satisfied (strictly if r>0). It also contains the radius-r disk centered at Fv*. For every v∈H,
 b_g·v ≥ F b_g·v*−r||b_g||,
 hence E_g(v)≤F E_g(v*)−r(c_g−||b_g||)≤F δ_*.
Zero b_g groups are constant and already safe. It remains to show H meets the unit circle. If H is unbounded this follows from convexity and the fact it contains the interior point v*. If r=0 and G=2, the ≤2 homogeneous halfplanes defining H−v* admit a nonzero feasible direction, again unbounded.

For G≥3 suppose H is bounded. Since r>0 it is a convex polygon of h edges, 3≤h≤G, each edge tangent to the contained radius-r disk. Redundant coincident halfplanes may be discarded. Its perimeter is at least 2h r tan(π/h): consecutive outward normal gaps α_i lie strictly between 0 and π (boundedness), sum 2π, and the tangent segments along edges total 2r sum_i tan(α_i/2). Apply Jensen's inequality to tangent on (0,π/2).

On the other hand, if H did not meet the unit circle, its containing v* and convexity force all of H inside the open unit disk. Compactness then places it in a disk of radius R<1 about zero. Any convex polygon with h vertices in this disk has perimeter≤2h R sin(π/h). Here is a proof not requiring its center to be interior: choose an interior point c of the polygon and push every vertex outward on its ray from c to the disk boundary. The new convex hull contains c and the old polygon, since the old positive barycentric expression for c gives one for the pushed vertices by dividing their radial factors. Convex perimeter is monotone under containment (integral of widths, obtained by summing projected edge lengths around the convex boundary). The pushed polygon's boundary chords have central angles summing 2π, so the sine concavity bound gives the stated perimeter upper bound.

But r=cos(π/G)≥cos(π/h). The two perimeter bounds contradict
 2h R sin(π/h) < 2h sin(π/h) ≤ 2h r tan(π/h).
Thus H meets the unit circle. A point v on that circle is a genuine rank-one projector with all group errors bounded by Fδ_*. Replacing the fractional block preserves total rank m because it had trace 1. This establishes the general G≤5 claim. It also establishes the same ratio for a trace-one projection in actual dimension two with arbitrary G without the extreme-point reduction. No assumption is made that v* is centered in the disk (that would incorrectly restrict the relaxation). Tangency and boundary equality are allowed.

## 3. Sharp examples for every m

Let D=m+1 and decompose into an (m−1)-dimensional common fixed subspace F0 and a two-dimensional plane E. Take unit directions u_g in E with line angles πg/G for g=0,…,G−1, and define cohorts with equal weights 1/m on each of the m−1 fixed orthonormal coordinate vectors and on u_g. Thus
 C_g=(1/m) I_{F0} ⊕ (1/m) u_g u_g^T.
All sites are actual unit directions (cohorts can share fixed axes). For m=1 omit the fixed part. Their mean covariance is (1/m) I_{F0} ⊕ (1/(2m)) I_E. Write R=I−P. Since tr R≥1, the average residual is at least 1/(2m) by the smallest eigenvalue of this mean. Equality for every group is obtained by R=0 on F0 and I/2 on E. Therefore δ_*=1/(2m).

A rank-m projector Q has one-dimensional kernel generated by a unit vector x. Let t=||proj_{F0} x||². If t<1, normalize its E component to a unit vector y. Then
 max_g E_g(Q)=(1/m) [t+(1−t) max_g |y·u_g|²].
The nearest line direction u_g to y has projective angle at most π/(2G), so the maximum squared inner product is at least cos²(π/(2G)), exactly attainable at midpoint between consecutive directions. The formula is minimized at t=0, since the fixed-direction coefficient 1 is at least this optimum. The t=1 case is plainly no better. Projectors of smaller rank cannot improve over rank m, since enlarging the subspace decreases every residual. Hence δ_int=cos²(π/(2G))/m and the ratio is 2cos²(π/(2G))=1+cos(π/G).
This proves exact worst-case sharpness for each fixed m when G≤5 and D=m+1 allowed. It proves the lower bound (not matching general upper) for G≥6 as well.

For strictly positive definite covariance groups mix each C_g with ε I_D/D, ε∈(0,1). For both trace-m fractional and rank-m integer objects the residual adds the same ε/D and scales original errors by 1−ε; the ratio tends to F as ε→0. This is a genuine weighted Gram geometry using additional unit coordinate supports. Real unit directions of a regular projective arrangement can be approximated by normalized rational raw vectors with errors uniformly arbitrarily small; compact optimization objective variation is bounded by the maximum covariance perturbation, so the sharp supremum is unchanged over rational raw stocks. No arbitrary fineness claim about a finite binary32 alphabet is needed.

## 4. Independent replay and implementation scope

The replay uses exact rational and real quadratic-field arithmetic, not floating-point angle optimization. It tests polygon rounding for 640 banks over G=2,3,4,5 with arbitrary rational fractional disk points and covariances. Each block is represented by two rank-one Gram projectors of actual unit eigenvectors and strictly positive weights, with positive selected and omitted coordinate weights; zero normals and thus constant groups occur. It enumerates tangent polygon vertices and feasible recession rays, obtains an exact endpoint weakly outside the unit disk, and verifies all group affine bounds on the segment from the original disk point to that endpoint. Convexity then guarantees a genuine circle intersection with those bounds. In G=5 the exact tangent radius is (1+sqrt(5))/4. For sharp pentagon controls, the Gram of regular five unit normals has diagonal 1, adjacent (sqrt(5)−1)/4 and nonadjacent −(1+sqrt(5))/4. It has Gram²=(5/2)Gram and row sums zero, hence PSD rank two, and the normalized sum of adjacent normals has maximum inner product exactly cos(π/5). The regular triangle/square kernels are checked directly in Q(sqrt(3)) and Q(sqrt(2)). The fixed-axis construction and positive definite mixture are checked for m=1..8, G=2..5; a separate exact zero supporting-weight example is checked. 70 rational perturbation banks verify existence of nonzero preserved trace/group directions when fractional block dimension exceeds the available linear constraints; strict positive diagonal dominance certifies both signs within the contraction interval.

The general inequalities follow from the proof, not the sampled replay. The small-cohort exact factor is relative to the trace-normalized common all-query sidecar residual model. It does not establish actual query-distribution recall, total I/O bounds, or solver speed, and adds no production changes. The source above provides prior fair-PCA rank results; do not treat them as newly discovered here. Rational orthogonal sidecar approximation and f32 guards of the previous packet apply separately with their explicit additional errors.
