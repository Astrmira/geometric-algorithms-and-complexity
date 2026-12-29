# One scale per aspect, affine shape law: sharp cubic exact and approximate metric palettes

This directly concerns the geometric family of C4 Chapter 05-global, as opposed to the four-parameter family with freely adjustable scale. It describes how many aspect parameters preserve all traces, not how many sites hit heavy traces.

Let E_s be the axis-parallel ellipse of semiaxes a=e^{c+(λ+1)s}, b=e^{c+(λ−1)s}, with any translation, fixed real λ,c, and s in any positive-width interval. A palette fixes finitely many admissible s (a unique metric and scale per s), retaining the union of all traces of their translates. A replacement can even use s outside the source interval in the lower result.

**Theorem.** Worst-case complete-trace preservation needs Θ(n³) parameters on n sites. For any fixed 0<α<1, preserving only traces of at least αn points still needs Θ_α(n³). For approximation under at most δn symmetric-difference sites, the sharp order is Θ(min(n,1/δ)³) (same for heavy traces, α-dependent constant). The lower witnesses are strictly convex rational stocks in the normalized chart, at inverse-polynomial clearance and O(log n) coordinate bit length. All witnessing aspect parameters can be arbitrarily close to a single prescribed interior parameter. For rational λ fixed, actual semiaxes and witness translations can also be chosen rational with O(log n) bits by rational approximation of the parameter e^s in a fixed rational-powered parametrization. The conclusion is about one fixed affine law, including λ not equal to ±1. It does not assert the full logarithmic strong-net lower bound for the inner affine slopes.

## Upper bound: center-space canonical traces and two-event property

Normalize c=0 by similarity. A nonempty strict trace corresponds to a bounded open component of the center plane: each included site means the center lies in the congruent ellipse of shape E_s centered at that site. For the count of strict traces from all real s we can perturb the finite stock generically to make all site x-coordinates distinct and all y-coordinates distinct, all triples noncollinear. This preserves every old strict trace simultaneously, by choosing one strict witness for each and then a sufficiently small perturbation of the stock. For this perturbed stock only finitely many s have pair tangency, triple concurrence, or tip incidence, as shown below. A strict trace can freely move its s slightly and avoid these critical parameters. Thus it suffices to bound generic s.

Take the minimum-x center in the closure of a bounded open trace component. It is either an x-extremum of one of the site-centered ellipses, or an intersection of two such boundaries: at a single smooth boundary point where the tangent is not vertical, the closure locally has points to its left. All other site signs agree strictly with the trace. At a tip its defining site has two possible membership choices; at a pair intersection its two defining sites have at most four. The empty trace adds one.

Each site has two tip branches globally. The tip of the ellipse of site i is incident to site j when
    dx²/a + dy² a/b² = ± 2dx,
where dx,dy are fixed site differences. The left side is a positive combination of exponentials e^{−(λ+1)s}, e^{(3−λ)s}, strictly convex when dx,dy≠0, since the two exponents cannot both vanish. Thus it meets the constant at most twice. The signs along any tip branch have O(n) possible strict profiles on the other n−1 sites.

For a pair of distinct sites, scale by diag(1/a,1/b); its distance condition for two intersections is log d(s)−λs<log 2, with d(s)=sqrt(dx² e^{-2s}+dy² e^{2s}). This is a convex function (strict when both coordinate differences are nonzero). Its feasible set is one interval. There are two continuous intersection branches on the interval, as follows from the explicit two-circle intersection formula and inverse affine scaling.

A third site's boundary can meet a pair branch only if the three sites have a common shape translate. Under diag(e^{−s},e^s) their area is constant, and the circumradius R_s is the product of the three rescaled side lengths divided by four times their area. Each side contributes log sqrt(dx²e^{-2s}+dy²e^{2s}), convex in s, strictly convex if both coordinates change. For a noncollinear triangle at least one side changes both coordinates, so log R_s−λs is strictly convex. A shape translate through the three sites exists exactly when R_s=e^{λs}; its center is unique at that s. A strictly convex function need not generally intersect a horizontal line at most twice if flat pieces allowed, but here strict convexity rules out three equal zeros: the middle one would be strictly below the connecting chord. Thus each triple supplies at most two contact parameters. Accordingly each pair branch has O(n) distinct other-site sign profiles. The O(n²) branches give O(n³) total strict traces, including the O(n²) tip contribution. The bound is universal over the parameter interval and λ.

Open/closed conventions can also count traces with boundary events at this order. If a witness has at least three boundary sites, charge its unique center at a triple event (at most two per noncollinear triple; three collinear sites cannot share an ellipse). If it has one or two transverse boundary sites, perturb the center to the correct side while preserving all strict signs. Two tangential boundaries of distinct congruent site ellipses are exterior tangency: a unique center at each pair contact; at most two events unless the distance equality persists. Persistent equality occurs only with one coordinate difference zero and the corresponding semiaxis constant. The common tangent center is then the midpoint for all s, and the other signs change only at their triple events, O(n) per persistent pair. This gives O(n³) including such traces. Alternatively the strict version alone suffices for the construction below.

Choose one s per available trace for the palette upper bound.

## Lower bound: common four-anchor global confinement

Rescale at a desired interior parameter, so c=0 and the reference s=0 is the unit circle. We work with q=e^s, ξ=q−1; ρ=q⁴ and a=q^{λ+1}. The normalized physical score is
    F(p;H,T,ξ)=p_x²+ρ p_y²−2H p_x−2ρ T p_y+H²+ρ T²−a².
Here (H,T) is the center. In unrestricted four-parameter coordinates it is ||p||²−1+w·(p_y²,p_x,p_y,1), where
    w=(ρ−1,−2H,−2ρ T,H²+ρ T²−a²+1).

Use rational unit circle u(v)=((1−v²)/(1+v²),2v/(1+v²)). The four fixed anchor bases have v in {1/2,1,2,−1}. Their feature rows (u_y²,u_x,u_y,1) form an invertible four-by-four matrix A. Indeed at v=1/2 and 2 the x-coordinates oppose, with equal y=4/5; the other two have y=±1 and x=0. Eliminating the x-feature leaves the Vandermonde in three distinct y-values.

Let K_A be its inverse infinity norm. At each anchor make two distinct physical sites (1±ζ)u(v±ω), for tiny ζ,ω>0. Each may be replaced by a cluster with parameter perturbations of at most εω. Demand every minus anchor included and every plus excluded. An arbitrary ellipse realizing these eight signs (or merely one sign-correct representative in each anchor cluster) satisfies
    |(Aw)_i|≤2ζ+ζ²+e_A||w||∞,
where e_A=O(ζ+ω) is the maximum absolute feature row change. With K_A e_A<1/2, this forces
    ||w||∞≤B0:=2K_A(2ζ+ζ²).
For B0<1/4, |ξ|≤|ρ−1| (q>0), |H|≤B0/2 and |T|≤B0/(2ρ)≤B0. This is a *global* confinement through the actual ellipse parameters, with no assumption that the candidate was near the source parameter.

## Three-variable local cubic model

After optionally exchanging axes and reversing s we may assume λ≠3 (λ=3 maps to −3). Use the polynomial-height h=3 base-sum construction of c4-polynomial-bit-palette-theorem.md: A_i from the finite-field digit argument, sorted, x_i=A_i/(4A_max), g=1/(4A_max). Distinct triples have different sums separated by ≥g, all x_i∈(0,1/4], and point gaps ≥g. Let
    η=g⁸, τ=g¹², κ≤g¹⁰,
    ε>0 sufficiently small (e.g. fixed λ-dependent constant times g¹⁰⁰),
    ζ=M_λ ε/κ², ω=κτ.
The constants κ/g¹⁰ and ε/g¹⁰⁰ can be chosen as sufficiently small positive rationals depending only on λ. M_λ is a sufficiently large fixed rational, chosen below. At each variable base i place two additional actual sites
    p_i^σ=(1+ε(x_i³+ση)/2) u(κ(x_i+στ)), σ=−1,+1.
Allow each to be a cluster with circle argument perturbation of at most εω, at the same radial factor. All sites, including anchor clusters, are distinct rational and strictly exposed on their respective radial directions: within a cluster the radii coincide; across different clusters circle parameters differ by ≥ω while radial changes are ≪ω², as ε/κ²≪ω². The exact identity 1−u(v)·u(t)=2(v−t)²/((1+v²)(1+t²)) supplies the support margin in this bounded parameter range. Choose constants so ζ<ω²/1000.

Introduce three scaled coordinates
    ξ=ε y2/[4(3−λ)κ²],
    T=−ε y1/(4κ),
    H=−ε y0/2−(λ+1)ξ,
which form an invertible map between real (H,T,ξ) and y=(y0,y1,y2). In particular y2 determines the physical shape q. Taylor-expand F/ε at (H,T,ξ)=(0,0,0) under the anchor bound:
    F/ε=(||p||²−1)/ε+ [4ξ p_y²−2H p_x−2T p_y−2(λ+1)ξ]/ε + error.
For |ξ|≤B0<1/4,
    |q⁴−1−4ξ|≤9ξ², |q⁴−1|≤15|ξ|, q⁴≤6,
    |q^{2(λ+1)}−1−2(λ+1)ξ|≤C_a ξ²,
where C_a = |p(p−1)|2^{|p−2|}/2 and p=2(λ+1). The quadratic translation terms are bounded as well; on |p_x|,|p_y|≤2 the total error in F/ε from the nonlinear terms is at most (128+C_a)B0²/ε. Replacing actual radial p by the unit u in the first-order features adds at most 16B0 to this normalized score, and the exact radial constant contributes no more than ε above x_i³+ση.

At v=κ z, the coefficient features for y0,y1,y2 are exactly
    u_x, u_y/(2κ),
    [4u_y²−2(λ+1)+2(λ+1)u_x]/[4(3−λ)κ²].
The first two differ from 1,z by ≤2κ²,κ². The last equals z² times
    [4/(1+κ²z²)²−(λ+1)/(1+κ²z²)]/(3−λ),
so its difference from z² is ≤[(8+|λ+1|)/|3−λ|]κ². Allowing all actual variable angular perturbations gives a uniform error bound
    |F(p_i^σ;H,T,ξ)/ε − [x_i³+ση+y0+y1 x_i+y2 x_i²]|
      ≤ E0+E1||y||∞,
where E0=ε+16B0+(128+C_a)B0²/ε, E1=[3+(8+|λ+1|)/|3−λ|]κ²+6τ.
It applies to all candidates satisfying the common anchor signs, even if y was initially large. By choosing the constants in κ and ε small as above, E0+E1<η/4, the row-error multiplier is small after applying the Vandermonde inverse, and the anchor global bounds hold. All these choices have fixed polynomial powers in g.

Take a triple I and let
    W_I(x)=Π_{i∈I}(x−x_i)=x³+y2^I x²+y1^I x+y0^I.
Its coefficients have infinity norm ≤1 and y2^I=−Σ_{i∈I}x_i. Set the physical witness by the scaled coordinate map. Its three physical parameters are O_λ(ε/κ²), and therefore w=O_λ(ε/κ²). Choose fixed M_λ large enough so |w·(p_y²,p_x,p_y,1)|<ζ/2 at all the anchors. (For example bound |H|,|T|,|ξ|≤B_λ ε/κ², with B_λ=1+|λ+1|+1/|3−λ|, then use the same exponential Taylor bounds.) Thus the witness has the eight required strict anchor signs and indeed lies in the scope of the error bound. It realizes the strict minus-in/plus-out pattern at each selected variable base. At every unselected base the signs agree with W_I(x_j), since |W_I(x_j)|≥g³ and η+error≪g³. The physical witness lies arbitrarily near q=1 as ε shrinks, and its strict variable score power margin is >εη/2.

Uniform confinement: every candidate satisfying the eight common anchor signs and the six selected variable signs obeys
    |W_I(x_i)+(y−y^I)·(1,x_i,x_i²)| ≤ η+E0+E1||y||∞
and W_I(x_i)=0 for i∈I. The inverse Vandermonde infinity norm is at most K=6g^-2, by the Lagrange numerator coefficient sum <2 and denominator gaps ≥g². Since E0+E1<η/4, K E1<1/2,
    ||y−y^I||∞≤4Kη=:r<g/8.
This confines *all* feasible q, and thus all s, to pairwise-disjoint intervals as y2^I centers differ by ≥g. The lower bank consists of C(m,3)=Ω(n³) traces on n=2m+8 sites. All actual coordinates, constants and clearance bounds are rational of O(log n) bits in the normalized stock construction, because g^-1=O(m³). Center and shape expressions are rational for fixed integer λ; fixed rational λ can instead take q as a rational appropriate denominator-th power approximating the required q, preserving signs and the polynomial margin. For irrational λ no rational semiaxis claim is made. At an arbitrary fixed reference s0, rescale axes by its reference semiaxes; this preserves the affine law after subtracting s0. The construction remains valid for real transformed sites; a sufficiently fine rational site perturbation preserves the strict witnesses and globally bounded band inequalities in the normalized chart, so rationality at fixed original scale is also possible.

## Heavy and approximate

For any fixed α<1, a monic cubic is negative before its first root and between its second and third. Choose two disjoint root index windows of width w=floor((1−α)m/40) straddling floor(m/4), and the last w indices. Then at most 3w nonselected variable base indices have positive sign; only one site at each selected base is excluded, and the four plus anchors are excluded. This gives w³=Ω_α(m³) heavy, pairwise metric-incompatible traces. Balanced cluster multiplicities L,L+1 preserve heaviness, since at most (6w+7)(L+1) sites fail the desired negative signs.

For approximation, choose m=floor(min(n,1/δ)/16), assuming it exceeds a fixed threshold, and distribute n sites evenly among the 2m+8 anchor and variable clusters. The smallest cluster has at least floor(n/(2m+8))>δn sites. To approximate a target trace with ≤δn symmetric-difference errors, every required anchor/selected variable cluster must contain at least one sign-correct representative. The two uniform band arguments still apply, hence no single replacement metric/shape can approximate two selected targets. Bounded m gives the constant baseline. Thus Ω(min(n,δ^-1)³), including fixed heavy α.

For completeness the upper approximate bound follows from the polynomial trace-growth packing lemma in this setting. Coaxial freely scaled ellipses have VC dimension ≤4 by their four-parameter affine hyperplane score. A family of strict or closed/open one-law traces has the same upper dimension and, for any k-site substock, at most C k³ traces by the proved sweep bound. Let F be a δ-separated family on n sites, M members. For a random s-site projection assign multiplicity to each distinct projected trace. The unit-distance graph on a VC-v family has at most v times its vertex count edges (induct on coordinates using union and intersection of the two layers; the intersection has VC dimension ≤v−1). With edge weight equal to the smaller endpoint multiplicity, summing the same estimate over integer weight levels gives weighted total ≤v M. Delete one random sampled coordinate. In each projection class of m traces on the remaining s−1 sites, for any added x outside the sample let m_0,m_1 be its split counts. Sum m_0 m_1 over coordinates is at least δn*C(m,2) by pairwise separation, all differences lying outside the sample. Because min(m_0,m_1)≥m_0m_1/m, the expected split weight is at least δ(m−1)/2. Summing over classes and the s deletion choices yields expected weighted total ≥ sδ/2 times (M−E projection-size on s−1 sites). Taking s≥4v/δ forces E projection-size≥M/2 and so M≤2C s³. If s>n use the trace bound on all n sites instead. A maximal δ-separated subfamily therefore has size O(min(n,1/δ)³) and is a symmetric-difference cover. Select its witness parameters from the domain. The argument applies unchanged to heavy traces.

## Independent exact controls

The companion rational replay uses finite-field h=3 bases, actual anchor and variable sites, analytic uniform error constants computed rationally for fixed integer λ, physical score, exact witness law q^(λ+1), all triple choices and all signs, strict support exposure, exact disjoint parameter confinement, and small actual anchor-polytope vertices obtained by Gaussian elimination on its eight halfspaces. A separate event script verifies positive-root counts of actual pair, triple and tip equations at ten integer slopes by exact SymPy root counting. The polynomial equations use q=e^s and clear negative powers; for a side vector (dx,dy), q⁴ arises from axial metric scaling, and the triangle contact equation is Π(dx²+dy² q⁴)=4(det)^2 q^{2λ+6}. These are independent finite checks; convexity and the uniform bands give the all-real-λ theorem.

