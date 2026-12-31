# Universal 6/5 repertoire power for positively curved C³ ovals (unrestricted SPD shapes)

## Theorem and exact scope

Let Γ be the boundary of a compact strictly convex planar body, a regular C³ simple closed curve whose curvature is strictly positive everywhere. Sample n iid points on Γ from a fixed law whose density is bounded above and below by positive constants relative to arclength.

For a finite stock P⊂Γ, let E(P) be the minimum number of unrestricted SPD quadratic shapes Q, each up to positive scale, such that for every unordered distinct pair {p,q}⊂P, some chosen Q has a translate and radius of its ellipse containing exactly p,q strictly and excluding every other point strictly. The affine linear and constant terms are request-specific. The SPD aspect ratios are **unrestricted**, and may depend on the finite stock; no fixed-aspect, bounded eccentricity, or bounded bit-precision claim is made. This is the free pair-palette subproblem, not a closure of all C4 variants.

For every such oval,

    log E(P_n)/log n → 6/5 in probability,

and for every fixed real u>0,

    c_(Γ,μ,u) n^(6u/5)/(1+log n)^u
       ≤ E[E(P_n)^u] ≤ C_(Γ,μ,u) n^(6u/5)

for all sufficiently large n. In particular every positive fixed moment has exponent 6u/5, with no mean/typical power discrepancy. For ellipses the lower bound is Θ(n^(6u/5)) without the log; for general nonelliptic ovals the proof below establishes only the logarithmic-factor lower. No sharper universal coefficient is asserted.

The proof has two different ingredients: a rank-one near-normal interval guaranteeing the universal upper bound even for highly asymmetric local gaps, and a nonelliptic curvature-rank lemma giving a two-coordinate sublevel graph and high-probability lower bound for all SPD shapes. The latter covers **all C³** positively curved ovals, not only real-analytic ones.

## 1. Preliminary uniform chord geometry and exact pair boundary separation

Use arclength along Γ, total perimeter L_Γ. The shorter arclength distance is uniformly comparable to Euclidean chord distance: the ratio extends near the diagonal by regularity and away from it has a positive compact minimum because Γ is embedded.

The Menger curvature of any three distinct Γ points has a uniform positive lower bound κ_M. Indeed for a triple a,b,c it is

    K(a,b,c)=2|det(b−a,c−a)|/(|b−a||c−a||c−b|)>0.

For separated triples this follows by compactness and strict convexity (no three collinear). If two points coalesce and the third remains separated, the limit equals twice the absolute sine of the angle of the tangent at the collision with its chord to the third point, divided by that chord length; it is positive because a strict convex support tangent meets Γ only at its tangent point. If all three coalesce, order them in a small arclength chart with consecutive parameter gaps a_1,a_2. The determinant of the two consecutive chord vectors is the double integral of sin(φ(v)−φ(u)), u in the first parameter interval and v in the second, where tangent angle φ is increasing after orienting Γ positively. For sufficiently small total gap the angle difference is in [0,π/2], and sin(φ(v)−φ(u))≥c(v−u) by the positive minimum curvature. Its integral is≥c a_1 a_2(a_1+a_2). The three chord lengths are at most respectively a_1,a_2,a_1+a_2. Thus K≥c uniformly even if the two shrinking gaps have very different rates. These compactness alternatives prove the desired bound. In particular the tangent at either endpoint of a chord of length L makes absolute normal component at least c L in a unit chord-normal frame: this follows by taking the two-point collision limit in the Menger bound.

We will use exact boundary separation. An SPD shape Q strictly selects p,q iff there is a quadratic f(z)=z^TQz+b·z+c with f(p)=f(q)=0 and f(other stock)>0. The reverse follows by subtracting a sufficiently small positive constant. For forward, start with a strict selector f_0, and if f_0(p)≠f_0(q), say f_0(p)<f_0(q), use the comparison quadratic f_q(z)=(z−q)^TQ(z−q). It has f_q(q)=0<f_q(p), and every outsider has strictly larger value than f_q(q). Both original and comparison quadratics have the same quadratic part Q. Their convex combination crosses equality between p,q, while at every interpolation parameter all outsiders still exceed q (both endpoint differences strictly positive). Subtract the common selected value. If f_0(p)=f_0(q) subtract it directly. This avoids assuming that an arbitrary strict ellipse already has selected points on its boundary.

Choose orthonormal chord coordinates with p=(-L/2,0), q=(L/2,0), L=|p−q|, and coordinates x,y of any outsider. Since Γ strictly convex, y≠0 for all outsiders distinct from p,q. For Q in chord frame, the quadratic with both chosen values zero has exactly the form

    Q_11(x²−L²/4)+2Q_12 xy+Q_22 y²+b_y y.

Thus strict pair boundary separation holds iff

    max_(outsiders y>0) D_Q(x,y) < min_(outsiders y<0) D_Q(x,y),
    D_Q(x,y) = −Q_22 y −2Q_12 x −Q_11 (x²−L²/4)/y.

If a side is empty its condition is vacuous (maximum −∞ or minimum +∞). This follows by the upper/lower constraints on b_y and is exact.

## 2. Uniform endpoint expansion for any chord and arc side

For one of the two Γ arcs between p,q, assign any interior point w to the endpoint e which is closer along *that same arc*. Write s for its arclength from the assigned endpoint, so s≤L_Γ/2. The Euclidean distance from w to e is ≥c s. The shorter whole-curve arclength distance to the other endpoint is at least min(ℓ/2,L_Γ−ℓ), where ℓ is the length of the chosen arc: indeed its two possible paths to the other endpoint have lengths ℓ−s≥ℓ/2 and L_Γ−ℓ+s≥L_Γ−ℓ. This minimum is at least (1/2)min(ℓ,L_Γ−ℓ)≥L/2. Hence its Euclidean distance to the other endpoint is ≥c L. The Menger curvature formula in this chord frame yields

    |y(w)| = (K(p,q,w)/2)|w−p|·|w−q| ≥ c L s.

Also if Δx=x−e_x, then |Δx|≤s. Let a,b denote derivatives of the x,y coordinates at e with respect to arclength pointing along this chosen side. The tangent normal bound gives |b|≥c L, while |a|≤1. The limit

    R_e^0 = lim_(w→e) (x(w)²−L²/4)/y(w)
          = 2e_x a/b

is the same from either side of e, because reversing the tangent changes both a and b signs. Its absolute value is uniformly bounded by a fixed constant.

For an assigned point w at side distance s, use the bounded second derivative of arclength parametrization:

    Δx=a s+O(s²),   y=b s+O(s²).

Because both |y/s| and |b| are at least c L, the quotient comparison gives

    |Δx/y−a/b| ≤ C s/L².

Indeed write Δx/s=a+O(s), y/s=b+O(s), take the numerator after subtracting the two fractions, and bound the product of denominators below by c² L². All constants are uniform for s≤L_Γ/2. The other term |(Δx)²/y|≤C s/L. Thus, also uniformly even for very short chords,

    |R(w)−R_e^0| ≤ C s/L,
    R(w)=(x²−L²/4)/y.

This expansion does not approximate the two side limits independently: the same R_e^0 is essential for the cancellation below.

## 3. Guaranteed asymmetric rank-one interval and transfer to actual SPD

Consider the rank-one nonnegative quadratic part Q_t=(t,1)(t,1)^T in chord coordinates, with t real. The boundary selector criterion has

    D_t(w)=−y−2t x−t² R(w).

Define B_e(t)=−2t e_x−t² R_e^0. By §2,

    |D_t(w)−B_e(t)+y| ≤ 2|t|s + C t² s/L.

Choose a fixed δ>0 sufficiently small that whenever |t|≤δ L, the right side is at most |y|/2, using |y|≥c L s. Then upper-side points assigned to e have D_t≤B_e−c' L s, and lower-side points have D_t≥B_e+c' L s. Let g_(p,+),g_(p,−),g_(q,+),g_(q,−) be the nearest arclength neighbor gaps at each endpoint on the respective arc sides (including the other selected endpoint if it is the next point). Any outsider assigned to e on that side has s≥the corresponding g, so the same bounds hold with s replaced by g. A side with no outsider imposes no constraint.

The endpoint baseline difference is

    B_p(t)−B_q(t)=2 L t−t²(R_p^0−R_q^0).

The R_e limits are bounded, so by reducing δ if necessary this difference has the sign of t (zero only at t=0) and magnitude ≤3 L |t|. Same-endpoint upper/lower comparisons are automatically strict, due to their negative/positive gap terms. For t≥0 the upper q / lower p comparison is also strict. The only potentially restrictive comparison is upper p / lower q, and it is satisfied whenever

    3 L t < c' L (g_(p,+)+g_(q,−)).

For t≤0 the other opposite-side comparison gives the analogous bound. Therefore the entire open interval

    −c_0 min(L, g_(q,+)+g_(p,−)) < t <
       c_0 min(L, g_(p,+)+g_(q,−))

is rank-one feasible for a fixed small c_0>0 (also ensuring |t|≤δ L). Every inequality is strict against the finite stock; missing outsiders can only help.

Convert t to an angle relative to the chord normal in the projective direction circle. The derivative of arctan t is bounded above and below on the bounded |t| range, so this actual guaranteed direction interval contains the chord-normal anchor and has length uniformly comparable to

    R_pair = min(L, g_(p,+)+g_(p,−)+g_(q,+)+g_(q,−)),

using min(L,A)+min(L,B) between min(L,A+B) and 2min(L,A+B). Choose c_0 sufficiently small so these projective direction arcs are proper and comfortably shorter than one full turn. Fixed angle and length rescalings are immaterial. The arc can be extremely asymmetric about the anchor; no centered inner radius proportional to the smaller side is assumed.

Rank-one matrices themselves are not used as final palette shapes. At any chosen direction n_0 within this guaranteed open interval, strict rank-one boundary separation gives (after subtracting a small constant) a genuine strict low-rank selector for that pair. Perturb the common quadratic part to Q=nn^T+ε I with ε>0 sufficiently small, where n is the unit vector in direction n_0. For each assigned pair the linear/constant terms from its own low-rank selector remain valid for sufficiently small ε, because its finite selected/outside inequalities have strict margins. If finitely many pairs are assigned to the same direction, take the minimum of their positive ε radii, and that single SPD matrix works for all assigned pairs (with their respective affine terms). Scaling the rank-one unnormalized Q_t to unit n causes no loss: scale its entire selector before the perturbation. This is why the theorem is for unrestricted aspect ratios and does not assert a uniform finite eccentricity bound.

## 4. Universal all-moment upper from local triples and short chords

Use dyadic grids on the projective direction circle; rescale R_pair by a fixed constant to be ≤1 and comparable to the guaranteed arc length. For each pair take the dyadic floor h of R_pair (so h≤R_pair<2h in the rescaled convention). Its guaranteed direction interval is anchored in a direction grid cell of width h, extends at most C h about that anchor, and has length≥c h. A fixed local mesh of spacing <c h within a constant enlargement of that cell hits every such actual open interval strictly, including highly asymmetric ones and wrap. Hence O(1) directions per occupied assigned-scale anchor cell suffice. By §3 each chosen direction can be realized by one actual SPD shape for all its assigned pairs, so counting directions gives the palette bound.

Let A_h count stock points with both adjacent arclength gaps≤C h, and B_h count distinct stock pairs with chord length≤C h. If R_pair<C'h, then either chord length L<C''h, or the sum of the four positive neighbor gaps is<C''h. In the latter case both endpoints are counted in A_h. Thus the number of occupied assigned-scale anchor cells is bounded by

    C min(h^(-1),A_h²+B_h)
       ≤ C [min(h^(-1),A_h²)+min(h^(-1),B_h)].

The factor C absorbs projective angular grid normalization. Over scales,

    E(P) ≤ 1+C Σ_(dyadic h)
          [min(h^(-1),A_h²)+min(h^(-1),B_h)].

Now Poissonize at intensity 2n μ on Γ. Density bounded above by a fixed constant means each arclength block of length O(h) has count mean≤Cnh, and disjoint blocks are independent. Partition Γ by equal-length arclength cells of length proportional to h (a bounded-factor perturbation if perimeter/h not integral). A point counted by A_h has itself and its distinct neighbors within a fixed bounded-size block of nearby cells; thus A_h is at most sum of local block counts N_B 1{N_B≥3}. A pair counted by B_h has shorter arclength separation O(h) by chord comparability, so B_h is at most the sum of local block variables N_B² 1{N_B≥2}, assigning each close pair to its endpoint cell and enlarging fixed blocks if needed. Color the bounded-degree block overlap graph by a fixed number of colors independent of h,n; within each color Poisson blocks are independent.

For A_h at h≤n^(−6/5), all local means≤Cnh≤1 eventually. For any integer m≥1 each block variable satisfies E Y^m≤C_m(nh)^3 by summing the Poisson series from 3. Expanding independent block sum moments by ℓ distinct indices, as in the uniform-circle all-moment theorem, gives

    ||A_h||_m ≤ C_m [n³h²+(n³h²)^(1/m)].

Here #blocks=O(h^-1), multiple colors handled by Minkowski. This estimate is uniform down to arbitrarily small h, including the regime n³h²≪1 (which yields the second term). For B_h at h≤n^-1 every block mean is bounded by a fixed constant; E[(N_B² 1_{N_B≥2})^m]≤C_m(nh)^2 by the Poisson series from 2, also when nh→0. The same expansion gives

    ||B_h||_m ≤ C_m [n²h+(n²h)^(1/m)].

For any real u≥1 take m≥2u integer. Split the A_h sum at h_*=n^(-6/5): coarser scales use h^-1; finer scales use ||A_h²||_u≤||A_h||_m² and the two terms above, each geometrically summable, dominated by n^6/5 and n^(6/(5m)). Thus its L^u norm is O(n^6/5). Split the B_h sum at h=n^-1: coarse h^-1 and fine L^u≤L^m bounds sum geometrically to O(n+n^(1/m))=O(n). The two contributions together yield

    ||E(P_(Pois 2n))||_u = O_(Γ,μ,u)(n^(6/5)).

Use finite truncation/Minkowski/monotone convergence for infinite fine-scale sums. Transfer to fixed n by coupling to an iid sequence with independent Poisson count mean2n. Inclusion monotonicity of actual feasible pair palettes is immediate: removing outsiders leaves the old pair selector valid, and removes requests. On N≥n the monotone inequality holds; on N<n use E(P_n)≤binom(n,2) (each pair has a rank-one neighborhood as above, or any sufficiently thin ellipse along its chord). Exponential Poisson lower-tail contributes negligible O(n^(2u)e^(−cn)). For 0<u<1 use Jensen from u=1. This proves the universal upper.

## 5. Necessary linear strip for pairs with close two-sided neighbors on separated arcs

For the lower bound choose two small nonoverlapping arclength parameter arcs I,J separated by positive distance. Every pair p∈I,q∈J has chord length bounded below by L_0>0. Suppose at each selected point both adjacent arclength gaps are≤h, with h sufficiently small so these four nearest neighbors are outsiders on the correct two sides of the chord and assigned to their nearby endpoint; this holds uniformly on the compact macro-arc rectangle. Normalize any admissible SPD shape to trace1, whose coefficients in any orthonormal frame are uniformly bounded by 1. The normalization preserves selection (rescale its affine terms).

From §2, D_Q(w)=B_e(Q)−Q_22 y−2Q_12 Δx−Q_11(R−R_e^0) with

    B_e(Q)=−2Q_12 e_x−Q_11 R_e^0.

For these close neighbors each error term is O(h), uniformly over p,q on I×J and over ALL trace-normalized SPD Q, since L≥L_0. In particular there is no division by an eigenvalue of Q, and the bound persists uniformly near rank deficiency. Strict feasibility means upper-near-p D<lower-near-q D and the reverse cross-comparison. Therefore

    |B_p(Q)−B_q(Q)|≤C h.

Let e=(q−p)/L, n_c=J_90 e its unit normal, and set

    s(p,q) = (T_p·e)/(T_p·n_c)+(T_q·e)/(T_q·n_c),
    F_Q(p,q) = 2 Q_(e,n_c)+s(p,q) Q_(e,e).

The tangent denominators are nonzero by strict convexity (the chord is not tangent) and uniformly away from zero on separated compact arcs. The baseline difference is exactly L F_Q by R_p^0=−L(T_p·e)/(T_p·n_c), R_q^0=L(T_q·e)/(T_q·n_c). Thus the necessary condition for each such genuinely selected pair is

    |F_Q(p,q)| ≤ C' h.

It holds for every SPD shape, by §1 exact equalization even if the original strict ellipse had selected points at unequal depths. The coefficient function F_Q is linear in the three symmetric matrix coordinates. Define the symmetric dual form

    \mathcal L(p,q)=s(p,q) ee^T+e n_c^T+n_c e^T,

so F_Q=tr(Q \mathcal L). This form is invariant under reversing both e,n_c. For C³ Γ it is C² on separated-pair parameter rectangles.

## 6. Nonelliptic curvature-rank lemma (C³, no analyticity)

If Γ is not an ellipse, there exists a pair of distinct points p_0,q_0 so that all three determinants, in the three-dimensional vector space of real symmetric 2×2 matrices, are nonzero:

    det(\mathcal L, \mathcal L_p, \mathcal L_q),
    det(\mathcal L, \mathcal L_p, \mathcal L_pp),
    det(\mathcal L, \mathcal L_q, \mathcal L_qq).

Subscripts denote arclength-coordinate partial derivatives. Prove this in two steps.

### Step 6a. First rank degeneracy everywhere forces an ellipse

Parameterize chords locally by their direction angle θ and offset height y along its normal. For a fixed θ, write the two intersection branches x_−(y),x_+(y) in the chord direction from the lower to upper extreme support heights. At every interior y both endpoints are transverse intersections, and the pair is a smooth local coordinate equivalent to (θ,y) (each line has exactly two boundary intersections, local implicit-function theorem). We have s=x_-'(y)+x_+'(y), since tangent ratios dx/dy are these derivatives. In the moving chord frame,

    \mathcal L = [[s,1],[1,0]],
    \mathcal L_s = [[1,0],[0,0]],
    \mathcal L_θ at fixed s = [[−2,s],[s,2]],

with θ derivative obtained from the rotation commutator J_90 \mathcal L−\mathcal L J_90. These three matrices are linearly independent: the last has nonzero bottom-right entry, the first nonzero offdiagonal, the second only top-left. Hence det(\mathcal L,\mathcal L_p,\mathcal L_q)=0 everywhere would imply ∂s/∂y=0 for every θ,y (take derivatives in the equivalent line coordinates).

It follows that for every direction the midpoint x-sum x_−(y)+x_+(y)=a_θ y+b_θ is affine in chord height. The affine map

    (x,y) ↦ (a_θ y+b_θ−x, y)

reflects each body chord to itself, hence maps the entire compact convex body bijectively onto itself. It is an affine involution of determinant −1 and has −1 eigendirection the original chord direction. The body centroid is fixed by every such affine symmetry (area-preserving pushforward of uniform body measure). Translate it to origin. The positive-definite covariance C of uniform body measure is preserved as T C T^T=C by each induced linear symmetry T. Apply the affine normalization C^(-1/2); each symmetry then becomes an orthogonal involution with determinant −1, i.e. a Euclidean reflection, and its −1 eigendirection ranges over all lines as the original chord directions vary. A body invariant under all these reflections is invariant under all rotations. A compact convex body centered there with this invariance is a disk. Undoing the affine normalization makes the original an ellipse. Thus for a nonellipse the first determinant is nonzero somewhere; by continuity take an open separated-pair rectangle on which it is never zero.

### Step 6b. Second ranks cannot vanish on any subrectangle of the first-rank rectangle

Suppose by contradiction det(\mathcal L,\mathcal L_p,\mathcal L_pp) vanishes identically on an open subrectangle I_0×J_0 within the first-rank rectangle. Fix q∈J_0. The vectors \mathcal L,\mathcal L_p are independent for every p∈I_0 because the first determinant is nonzero. Therefore \mathcal L_pp is in their span, say \mathcal L_pp=a(p)\mathcal L+b(p)\mathcal L_p with continuous coefficients (solve the independent two-vector linear system). In three-dimensional coordinates let W(p)=\mathcal L×\mathcal L_p, never zero. Its derivative is W'=\mathcal L×\mathcal L_pp=b W. Thus its unit direction is constant on the connected interval I_0. There exists a nonzero symmetric matrix Q_q, independent of p (not necessarily positive definite), orthogonal to \mathcal L(p,q) for all p∈I_0. Equivalently F_(Q_q)(p,q)=0 throughout this interval.

For fixed q and any real symmetric Q, define c=p−q and the scalar

    H_Q(p)= Q(c,c)/det(T_q,c).

Its denominator is nonzero for p≠q on a strictly convex boundary because the tangent line at q does not contain p. Differentiate with respect to p arclength:

    H'_Q(p) numerator =
       2 Q(c,T_p) det(T_q,c) − Q(c,c) det(T_q,T_p).

Use e=c/|c|, n_c=J_90 e, let T_p=A e+B n_c, T_q=C e+D n_c. Then det(T_q,c)=−D L, det(T_q,T_p)=CB−DA, and the displayed numerator becomes

    −L² [Q_ee(AD+CB)+2 Q_(e,n_c) BD]
    = −L² B D F_Q(p,q).

The definition of F is invariant under sign reversal of e,n_c, so this chord orientation matches the earlier definition. Both B,D are nonzero. Therefore F_Q=0 iff H'_Q=0. For Q_q this implies H_(Q_q) is a constant b_q on I_0, making the entire p-arc lie on the nonzero quadratic polynomial curve

    G_q(x)=Q_q(x−q,x−q)−b_q det(T_q,x−q)=0.

It is genuinely nonzero because its homogeneous quadratic part is Q_q≠0. Since the p-arc has strictly positive curvature, it cannot be contained in two lines, a double line, a single point or an empty real conic; thus the polynomial curve is a nondegenerate irreducible conic. For any q and q' in J_0, G_q and G_q' contain the *same entire open p-arc* I_0. Two nondegenerate quadratic plane polynomials with an infinite common subset are proportional (e.g. Bézout, or parameterizing one irreducible conic and restricting the other quadratic). Hence their homogeneous quadratic parts Q_q,Q_q' are proportional to one fixed nonzero Q_0. The exact orthogonality then gives F_(Q_0)(p,q)=0 for **every** p,q in the rectangle, so differentiating it with respect to both coordinates puts \mathcal L,\mathcal L_p,\mathcal L_q in its fixed orthogonal plane. This contradicts their independence throughout the rectangle.

Therefore the second determinant's zero set has no open subrectangle within the first-rank rectangle; by continuity its nonzero set is open and dense there. The same argument swapping p and q applies to the third determinant. Their two open dense subsets intersect, giving the required p_0,q_0. This argument uses no analytic identity theorem, and is the reason the result holds for all C³ positively curved ovals rather than only analytic curves. It also allows local conic arcs provided the oval globally is not an ellipse.

## 7. Uniform sublevel graph with one bounded degree and one square-root degree

At the pair of §6 the three rank determinants are nonzero. For every trace-normalized SPD Q (and even its PSD closure), its norm is bounded above and below by fixed positive constants. Invertibility of these three linear-form systems therefore gives a common number η>0 such that each triple

    (|F_Q|,|∂_p F_Q|,|∂_q F_Q|),
    (|F_Q|,|∂_p F_Q|,|∂²_p F_Q|),
    (|F_Q|,|∂_q F_Q|,|∂²_q F_Q|)

has maximum ≥η at (p_0,q_0), uniformly over Q in the compact trace-one PSD set. By uniform continuity of the L derivatives, shrink separated arcs I,J so all these linear-form values vary by <η/2 from their values at the fixed pair, uniformly over that compact Q domain. For each Q, if |F_Q(p_0,q_0)|≥η then the whole rectangle is zero-free at level η/2. Otherwise at least one first partial derivative has magnitude≥η/2 throughout, same sign, and in each coordinate independently either its first or its second derivative has magnitude≥η/2 throughout.

At level |F_Q|≤C h for small h, for fixed other coordinate the set of p (or q) values is contained in at most two intervals of total length O(√h) if using a second-derivative bound, or one interval of length O(h) if using a first derivative. The first is the usual mean-value estimate. For the second, after sign reversal assume f''≥η/2. Then f is strictly convex, and {|f|≤C h} is a union of at most two intervals; each such interval of length ℓ obeys the strong-convexity midpoint inequality f(mid)≤(f(a)+f(b))/2−η ℓ²/16, so bounds on all three values imply ℓ=O(√h) (take endpoint limits if open). All constants uniform.

Partition the two fixed arcs into full equal arclength cells of width h and place representative cell-center coordinates. In the bipartite graph on these two cell index sets put an edge when their center coordinates satisfy |F_Q|≤C h. There are O(M) vertices per side, M=h^-1. Uniformly for each Q, one side has maximum degree O(1), the other maximum degree O(√M); hence total edges O(M). This follows from the sublevel length bounds and the grid spacing h, since at least one first partial is bounded away from zero throughout. If the graph is zero-free it is empty. The identity of the low-degree side may depend on Q; it is fixed when considering that graph.

## 8. Random active cells, polynomial Q net and physical lower bound

Use Poisson intensity n μ/2 on Γ and set h=n^(-6/5), M=1/h (not required integer). Partition I,J into their full h-arclength cells. Each arc contains Θ(M) disjoint full cells. A cell is active if it contains at least three stock points; because density is comparable to arclength its Poisson mean is Θ(nh), and its independent Bernoulli active probability lies between fixed positive constants times (nh)^3=Θ(M^-1/2). Select a middle point of any three points in each active cell. Its immediate neighbors on each circular side are within h of it, so both gaps≤h. Representatives from distinct arcs are nonadjacent (indeed every active representative has another point immediately ahead and behind within its cell). Chernoff or variance gives Ω(√M) active cells in each arc with probability tending to one; thus there are Ω(M) genuine cross-pair demands among their representatives.

For a deterministic trace-one PSD Q_0, apply §7's graph at level C_1 h, with C_1 to be chosen as a large enough fixed constant. Call the side with max degree O(√M) the high side and the other the low side. Let d_v be the deterministic degrees on the high side; d_v≤D√M and Σ d_v≤D M uniformly. First expose actives only on the high side. The random number of edges incident to active high-side vertices is S=Σ d_v B_v. Normalize by D√M. Its independent summands lie in [0,1], and their sum expectation is≤C, because p_v≤C M^-1/2. For X∈[0,1], E e^X≤1+(e−1)E X. Thus Markov applied to the product mgf shows

    Pr(S>C_K √M log M) ≤ M^(−K)

for any fixed desired K by choosing C_K large enough. Conditional on this good high-side exposure, the number of low-side vertices with an active high-side neighbor is≤S. Their actives remain independent Bernoulli of means≤C M^-1/2. The expected active count among exposed vertices is O_K(log M); the same exponential-moment inequality shows this count is≤C'_K log M except with probability≤M^(−K) (adjust constants). Each active low-side vertex has at most D total incident edges. Hence for this graph the number of edges with both endpoints active is O_K(log M) with failure probability O(M^-K), uniformly over deterministic Q_0 and regardless of which side was low.

Now build an h-net of the fixed compact trace-one PSD set in Frobenius norm with O(h^-2)=O(M²) points. For example identify trace-one matrices with a compact disk in the two off-trace coordinates and use a square grid with one representative PSD point in each nonempty grid cell; adjusting grid side by a fixed factor gives h accuracy. The net may include singular matrices, for which the graph derivative estimates remain valid. It is deterministic, independent of the stock.

For any trace-normalized SPD Q and any pair of active representative medians it actually selects strictly, §5 gives |F_Q(p,q)|≤C_2 h. Replacing p,q by their cell centers changes F_Q by ≤C_3 h because the coefficient map \mathcal L is uniformly C¹ on I×J and Q is norm bounded. Replacing Q by its nearest net point Q_0 changes this by ≤C_4 h because \mathcal L is uniformly bounded. Choose a fixed C_1>C_2+C_3+C_4; then the chosen cell pair is an edge of Q_0's graph at level C_1 h. The degree bound §7 holds for this enlarged level just as for any fixed constant multiple of h. Choose K≥4 in the probability bounds above and union-bound over O(M²) net points. With probability tending to one, every net graph has O(log M) active edges, and thus **every actual SPD Q, including arbitrarily eccentric ones, selects at most O(log M) of these Ω(M) physical cross-pair demands**. Distinct representatives are assigned uniquely to their own cells, so each actual pair corresponds to a distinct graph edge.

Any palette covering all demands therefore needs Ω(M/log M)=Ω(n^(6/5)/log n) shapes on this Poisson stock with probability tending to one. Coupling its independent Poisson count of mean n/2 with the fixed iid n sequence and using unrestricted inclusion monotonicity transfers this to the fixed n stock. This lower bound is uniform over all actual palettes, not just rank-one or a finite predetermined bank. By taking all fixed positive moments it gives

    E[E(P_n)^u] ≥ c_u (n^(6/5)/log n)^u.

Together with §4 it proves the claimed typical and moment exponents for nonelliptic ovals. The upper probability bound follows Markov at any n^(6/5+ε) threshold, and the high-probability lower is already n^(6/5−o(1)).

## 9. Ellipse branch and remaining scope

If Γ is an ellipse, an invertible affine map sends it to the unit circle. Pair selection by a general SPD shape is preserved in both directions by the congruence transformation of its quadratic form, with translations adjusted. Thus the free repertoire cost is invariant. The pushforward sampling law has density comparable above/below to circular arclength, since the affine derivative is uniformly nonsingular and bounded and the original density is comparable to arclength. The actual uniform circle all-moments theorem gives a high-probability Ω(n^(6/5)) lower for uniform angular samples. Transfer it to the comparable ellipse-image law by ordinary thinning: if μ≥c ν relative to uniform circle ν, retaining each μ sample independently with probability c dν/dμ gives iid ν retained points of binomial count≥c n/2 with probability tending to one. The first floor(cn/2) retained points constitute a uniform stock in the original image stock, and monotonicity transfers the cost lower. (Equivalently decompose the law cν+(1−c)μ' into iid marked draws.) The universal upper from §4 applies, proving exact Θ(n^(6u/5)) mean moments for ellipses.

This establishes the earlier proposed universal smooth-oval **power** law in the positively curved C³, comparable-density, unrestricted-SPD setting. It does not prove an optimal logarithmic correction or the constant for nonelliptic ovals, nor handle zero curvature, nonsmooth support, singular densities, constrained shape ratio/precision, or arbitrary embedded curves. The point is not that all ovals have the circle's exact axis-window description: nonelliptic lower proof uses a different full SPD strip and rank mechanism, while the rank-one upper only constructs guaranteed subintervals. This distinction is important.

Dependency: c4_uniform_circle_all_moments_final/proof.md for the physical circular ellipse lower/all-moment law in the ellipse transfer, which in turn uses the earlier exact circular arc characterization. All other geometric statements and probability estimates are proved in this packet.
