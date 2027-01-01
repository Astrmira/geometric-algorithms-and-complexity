# A4 — Abel/Radon dual measure for critical weighted covers with regular or cyclic minimum witnesses

## 1. A sharp constant-four theorem for an entire geometric subfamily

Let H_i be arbitrary proper open halfplanes in the plane with arbitrary positive real weights w_i, coverage everywhere at least μ>0, and total weight W. Suppose there is a set V of m≥5 vertices of a regular polygon such that coverage at each v∈V is exactly μ, and each H_i contains at least one of those vertices. The H_i themselves need not be regular, symmetric, or in general position. Then

                                  W≤4μ.                               (1)

The same result holds for an affine image of a regular polygon, and more generally for a projective image whose affine chart contains the entire convex hull of the original vertices (denominator has a fixed nonzero sign there). If a critical cover's chosen minimum witnesses have such a polygon as their convex hull, the hypotheses hold: each H_i contains a chosen witness, so it contains at least one vertex of the hull (otherwise its convex complement would contain their entire convex hull), and each hull vertex itself is a minimum witness. For m≤3 the trivial sum over vertices gives W≤3μ, and for a convex quadrilateral of minimum witnesses the intersection of its two diagonals gives W≤3μ by the Radon count below. No restriction in this statement on the number or orientations of the individual halfplanes.

This is a rigorously universal constant-four upper *under the specified witness geometry*. The general weighted critical-cover inequality W≤4μ, equivalently the earlier unrestricted N(k,2)/k limit conjecture, remains open; this theorem does not use or assume it. The proof is a fractional dual measure constructed by an elementary Abel/Radon transform, not a bounded-size integer set of minimum witnesses (the latter principle has earlier explicit counterexamples).

## 2. A rotational probability with truncated-arcsine one-dimensional projections

For any 0<θ_0<π/2 put a=cos θ_0, A=a², C=1/(π−2θ_0). Define a rotationally symmetric planar probability ν supported in the closed disk of radius a as follows: the square Z of its radius has density

             h(z)= C sqrt(1−A) / [(1−z) sqrt(A−z)],  0<z<A,             (2)

and its polar angle is independent uniform on [0,2π). There are no endpoint atoms. The integral of (2) equals 1: substitute u=sqrt(A−z), then

∫_0^A h(z) dz=2C sqrt(1−A) ∫_0^sqrt(A) du/(1−A+u²)
              =2C arctan(sqrt(A)/sqrt(1−A))
              =C(π−2θ_0)=1.

For any oriented unit projection X of a ν-point, the density is

              f(x)= C / sqrt(1−x²) for |x|<a, zero outside.             (3)

Indeed conditional on Z=z, the uniform polar angle has projected density 1/[π sqrt(z−x²)] for x²<z. By the rotational mixture,

f(x)= C sqrt(1−A)/π ∫_{x²}^A dz/[(1−z)sqrt(A−z)sqrt(z−x²)].

With y=x² and z=y+(A−y)sin²φ this last integral becomes

2 ∫_0^{π/2} dφ/[1−y−(A−y)sin²φ]
 = 2 ∫_0^∞ dt/[1−y+(1−A)t²]
 = π/sqrt((1−y)(1−A)),

where t=tanφ. Substituting gives (3). This also verifies no probability atoms lie on any line. The upper-tail mass of an open halfplane with unit normal and threshold b is consequently

ν{X>b} =
  0              if b≥a,
  (arccos b−θ_0)/(π−2θ_0) if −a<b<a,
  1              if b≤−a.                                             (4)

The endpoint formulas are continuous and agree for closed/open versions.

## 3. Regular witness cap domination and integration

Normalize the regular polygon to have circumradius 1 and center 0. Let H be any proper open halfplane containing L of its m vertices, 1≤L≤m. If 1≤L<m, the vertices it contains form a consecutive cyclic block, possibly with excluded vertices on the boundary. For a unit normal, write θ for the angular half-width of its open intersection arc with the unit circle: θ=arccos b for −1≤b≤1, where b is the actual signed threshold in this normal direction. (Thresholds below −1 include every vertex; above or equal +1 no vertex.) The arc ends cannot pass the immediately preceding and following excluded vertices in cyclic order. Their distance on the circle along the selected arc is (L+1)·2π/m, so

                       θ≤(L+1)π/m, or b≥cos((L+1)π/m).

This remains valid for L=m−1 (the two adjacent excluded vertices are the same vertex, limiting arc length 2π), and for exact ties because H is open.

Take θ_0=2π/m, valid strictly below π/2 when m≥5. Formula (4) and monotonicity give for every such halfplane

                            ν(H)≤(L−1)/(m−4).                         (5)

For L=1 the geometric threshold is ≥a and ν(H)=0. For 1<L<m−3 this follows by substituting θ≤(L+1)π/m into (4), with zero if θ≤θ_0. If L=m−3 the right side is 1; if L≥m−2 it is >1, so these large-cap cases (including L=m and all threshold degeneracies there) are immediate. No claim ν(H) is exactly the bound unless threshold and angular width are extremal.

Let L_i count the m minimum vertices in H_i. Since each vertex has coverage μ, Σ_i w_i L_i=mμ, and each L_i≥1. Integrate the actual global cover inequality against ν:

     μ ≤∫ Σ_i w_i 1_{H_i} dν = Σ_i w_i ν(H_i)
       ≤ [Σ_i w_i (L_i−1)]/(m−4)=(mμ−W)/(m−4).

Rearranging proves W≤4μ. Arbitrary unequal positive weights, repeated directions, and boundary label ties were allowed throughout. In particular the dual measure need not be supported on any minimum witness; in general its sampled queries have larger coverage. This is why a fractional minimum-witness transversal, which fails in the odd strip examples, is not the method.

For ≤3 minimum hull vertices the union of their coverage lists already includes every H, giving W≤3μ. For four convex-position vertices choose the crossing point of their diagonals. Any H containing that point contains at least one endpoint of BOTH diagonals (otherwise convex complement would exclude the crossing), so it contains at least two of the four vertices. Write W_j for weights of halfplanes containing exactly j vertices, j=1..4. Then W_2+W_3+W_4≥μ by coverage at the crossing, and Σ_j j W_j=4μ. Thus W=Σ W_j≤4μ−(W_2+2W_3+3W_4)≤3μ.

### Projective scope precisely

For affine images transport ν by the invertible affine map. More generally let T be an invertible projective transformation in homogeneous coordinates, with denominator of constant nonzero sign on the entire original convex hull K (scale its representation to make it positive there). It maps K and the inner ν support into the same finite affine chart. For any actual image halfplane, its inverse membership condition on K is the sign of an affine numerator, since the denominator is positive; equivalently restriction to K of an open halfplane, or a constant sign. Its vertex incidence is exactly preserved. Apply (5) to this pullback and use T_*ν as the integrating measure. The physical cover need only be known on the image support (it is assumed global anyway). This does NOT assert that arbitrary projective charts preserve halfspace coverage or behavior at infinity outside K; that is not needed.

## 4. Irregular cyclic minimum witnesses with explicit spacing dependence

More generally assume V consists of m≥3 cyclically ordered vertices on a common circle with consecutive angular gaps g_i>0, Σ g_i=2π. Let G=max_i g_i; suppose G<π. Define positive witness weights

           a_i=(g_{i−1}+g_i)/(4π),       a_min=min a_i,       Σ a_i=1.

Choose a parameter δ>0 with δ≤π a_min and θ_0=G/2+δ<π/2. Then any critical cover with these minimum witnesses hitting every label satisfies the explicit bound

                                 W/μ ≤ 2+G/δ.                        (6)

If G/2+π a_min<π/2 we may take δ=π a_min, giving W/μ≤2+G/(π a_min)≤2+2G/g_min. The regular polygon case is exactly 4. The conclusion also transports through the same restricted projective charts.

To prove it, let a(S)=Σ_{v_i∈H} a_i for a nonempty proper consecutive block S of included vertices. Write g_left,g_right for its preceding/following gap (between first/last included vertex and its immediate excluded neighbor), span for the angular span from the first to last included vertex along S. Then 2πa(S)=span+(g_left+g_right)/2. The cap angular half-width θ is at most [span+g_left+g_right]/2, hence

               θ≤π a(S)+(g_left+g_right)/4≤π a(S)+G/2.

Since a(S)≥a_min≥δ/π, (4), with θ_0=G/2+δ, yields

                        ν(H)≤[π a(S)−δ]/(π−2θ_0).

The right side is nonnegative; if the actual angular radius is below θ_0 the left side is zero, and if above π−θ_0 the displayed angular upper forces the right side at least one. If H includes every vertex, set a(S)=1 and the bound is trivially ≥1. Integrating as before and using weighted min witness equality Σ_i w_i a(S_i)=Σ_v a_v μ=μ gives

μ(π−2θ_0) ≤ πμ−δW ⇒ δW≤2θ_0 μ,

which is (6). This is an analytic partial extension to cyclic witness sets with controlled angular dispersion, not arbitrary convex polygons.

## 5. A precise independent conjectural route beyond cyclic witnesses

For an arbitrary convex-position set V of m≥5 vertices, a strong sufficient statement would be existence of a probability ν supported in conv(V) that satisfies (5) for every open halfplane hitting at least one vertex. This 'fractional shaving' is not established here outside the proved regular/projective subclass. It is stronger than the unrestricted critical ratio inequality because the dual multipliers of all vertex minimum equalities are fixed uniformly. It has a finite exact geometric formulation: for a proper consecutive block S with at least two excluded vertices, any open halfplane including exactly S lies outside conv(V\S); within conv(V) it is therefore a subset of the maximal open cap on S's side of the chord between its immediate excluded neighbors. It suffices to enforce the capacity bounds on those actual caps (trivial when |S|≥m−3). Since open-cap incidences do not increase on moving from an arrangement cell to one of its closure vertices, and conv(V) is partitioned into finite convex cells by these chord lines, the distribution may be supported on actual chord intersections and polygon vertices. A proof, or a genuine obstruction to this stronger conjecture, would be a new mechanism rather than merely restating the global ratio.

## 6. Independent exact analytic controls

Run verify.py. It symbolically differentiates the two exact normalization and marginal integral primitives; the computations in §2 supply their endpoints and positivity. The geometry checker uses exact angular integer arithmetic in π units, not float classifications: for regular m=5,6,7,8,9,12,16,20,33,64,101 it tests all fine-grid oriented caps with angular boundaries, including exact excluded vertex ties, against the proved rational projected-tail cap bounds. 130,404 exact regular comparisons including 48,480 actual angular ties. It also tests 18,837 exact rational irregular angular cap comparisons with the weighted gap rule (6), threshold clamping and ratio conditions. These controls verify the algebra and finite angular membership cases; the general theorem is proved by the analytic dual measure and convex boundary argument. No unverified LP numerical bound is claimed.
