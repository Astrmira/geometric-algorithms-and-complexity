# 327. Bounded-overlap exact-k retargeting of rich contacts and a size-free overlap-energy transfer

This removes the upper bound on parent contact-face sizes from the geometric sufficient condition in packet 323. Given genuine rich contacts with enough regularly distributed incidence, arbitrarily large parent faces can be converted to an exact threshold-k physical witness bank without losing the necessary overlap-energy control. Active-only bit bounds suffice. No such high-degree rich parent bank is supplied here, so general C1/C2/C3 remains open.

## 1. Exact threshold subsets of one finite contact set

Let A be a finite set of m DISTINCT points in a fixed Euclidean ambient dimension D (we will use D=3 or 4). Fix 1≤k≤m. There exists a finite family of actual open Euclidean balls B_j each containing exactly k labels of A such that every label in A is covered and belongs to at most C_D of these balls. The centers may be chosen arbitrarily close to corresponding covered data labels. C_D depends only on dimension, not on k,m, coordinate spread, or degeneracies. Here the statement is about this finite stock, not arbitrary continuum coverage.

If m=1 select its one obvious ball. Otherwise let s_min>0 be the minimum distance between distinct labels, and choose 0<δ<s_min/1000. For each x∈A select a center z_x with |z_x−x|<δ avoiding every bisector hyperplane of a pair of distinct A points. There are finitely many such hyperplanes; no open ball is covered by their union. Thus all distances from z_x to A are distinct, and x is the closest label by δ<s_min/2. Choose a positive radius R_x strictly between the kth and (k+1)th distances when k<m, and strictly larger than the furthest when k=m. Each actual open ball B_x contains its center label x and selects exactly k labels, all strict signs on A.

Process these m balls in nonincreasing order of R_x (ties arbitrary). Keep B_x iff its original label x is not contained in any previously kept ball. Every label in A is covered by the kept family: if the corresponding ball was skipped, some earlier ball already covers it.

To bound multiplicity at any y belonging to a collection of kept balls, consider corresponding original labels x_i. At most one has |x_i−y|<s_min/3, by the triangle inequality and s_min separation. For any pair of other selected balls B_{x_i},B_{x_j} with i earlier than j,

    |x_j−z_i| ≥ R_i,       R_i≥R_j,
    |x_i−y|≤R_i+δ,         |x_j−y|≤R_j+δ,
    |x_i−x_j|≥R_i−δ≥max(|x_i−y|,|x_j−y|)−2δ.

Writing a=max of those two distances and b=min≥s_min/3, the law of cosines gives

    cos angle(x_i−y,x_j−y)
         ≤ (a²+b²−(a−2δ)²)/(2ab)
         ≤ 1/2 + 2δ/b < 0.506.

The unit directions are therefore separated by Euclidean distance >0.9. Disjoint open Euclidean balls of radius 1/3 centered at these unit vectors all lie inside the radius-4/3 ball in R^D, so there are at most 4^D such directions. Add the at most one exceptional nearby label. Thus C_D=1+4^D suffices. This is a direct finite near-centered Besicovitch-type packing argument. It handles arbitrary distance ties by the small generic rationally implementable perturbations above, rather than assuming tied kth neighbors are bounded in number.

Write H_A for the resulting indexed k-label subsets A∩B_j: every point is in at least one and at most C_D, and every edge has exactly k labels. Repeated chosen k-sets, if any, may be viewed as separate indexed witnesses; no hitting conclusion is harmed by combining them.

## 2. True physical retargeting on an empty sphere or exposed face

Suppose A=e∩U is the active label subset of a true empty-interior ordinary sphere contact set e on a finite physical stock, U chosen active. Its physical power q_e(x)=|x−c_e|²−r_e² is zero on A and strictly positive at every other active stock point. (Extra inactive labels are immaterial from this point onward.) Let B_j be one of the caps/balls from §1 applied only to A, with genuine power q_j(x)=|x−z_j|²−R_j². Its signs are strict on A. Set

    q_new(x) = (1−ε) q_e(x) + ε q_j(x)

for positive ε sufficiently small. The leading |x|² coefficient remains exactly one; hence q_new is an ordinary Euclidean ball power after completing the square. On A its sign is exactly the sign of ε q_j. On every other point of U, q_e>0, and finiteness permits ε>0 preserving strict positivity simultaneously. The selected subset of A has k≥1 points with STRICT negative power, so completing the square gives strictly positive actual squared radius. The resulting genuine ordinary open ball selects exactly the intended k labels of the original ACTIVE stock. This is not a hypothetical range obtained by deleting labels from an arbitrary nonempty-interior ball; q_e=0 on A and strictly positive outside is essential.

For a true proper exposed face e of a full-dimensional inscribed 4-polytope on S³, use an oriented affine support power q_e with zero on e and positive outside. The active subset A=e∩U consists of unit vectors. Any Euclidean ball on the ambient R⁴ restricts to an affine sign function on S³ because |x|=1. The same convex combination of affine powers, with strict gap and small ε, is a genuine cap whose exact active trace is the k-label subset. When the hard sampled set is later projected stereographically after choosing a retained pole outside each kept cap, these are actual ordinary R³ balls as in 323 and T13860. Strict cap witnesses containing the chosen pole are discarded; adding that pole to a hitting set for the rest recovers a net for the original heavy caps at the same absolute threshold. The loss in lower bound is at most one.

## 3. Geometric high-overlap SUM budget independent of parent size

Let the parent bank be distinct actual Delaunay faces (exact empty-sphere contact label sets) in a 3D Delaunay face-to-face subdivision, possibly mixed dimensions; alternatively distinct actual proper exposed faces of an inscribed 4-polytope. Fix arbitrary active subset U. For each parent e set A_e=e∩U, m_e=|A_e|. At least three distinct sphere points are noncollinear. Therefore a pair of distinct parents e,f with |A_e∩A_f|≥3 shares a common face of dimension at least two.

We claim the stronger per-parent bound

    Σ_{f≠e: |A_e∩A_f|≥3} |A_e∩A_f| ≤ 12 m_e.            (1)

For a parent of dimension ≤1 the sum is zero. For a 2-face, only at most two 3-dimensional cells/facets can contain it; each overlap≤m_e. For a 3-face C, every high-overlap neighbor shares a 2-dimensional boundary facet R, and there are at most TWO distinct selected other parents per such R: R itself as an indexed 2-face, and the unique possible other full 3-cell/facet on that ridge. In the 3D Delaunay case this is the ordinary polyhedral face-to-face property (interior ridge incident to two cells, boundary one); in convex 4-polytope case each ridge is contained in exactly two 3-facets. Selected distinct lower-dimensional faces cannot introduce further neighbors with three noncollinear labels on R.

Count only R with ≥3 active face vertices. If conv(A_e) is full 3D, the support plane of each such original R gives a distinct true 2-facet of conv(A_e), as in 323. Every active label in R is a vertex of that smaller facet (an original extreme vertex remains extreme in any subset hull). The total incidence between vertices and facets of a convex 3-polytope with m_e vertices is 2 f_1≤6m_e−12: each vertex figure is a polygon with facets equal its number of edges, so summing gives twice the number of original edges, and planarity gives f_1≤3m_e−6. Consequently Σ_{R rich}|A_e∩R|≤6m_e−12. If conv(A_e) is planar, any R containing three noncollinear active labels lies in the same plane, so there is at most one such original R and its overlap is at most m_e; if active hull has dimension≤1 there is none. At most two selected other parents per R now proves (1). In the Delaunay interpretation all relevant contact points are on an actual sphere, hence extreme; in the inscribed case likewise. There is no cap-overlap bound asserted for arbitrary nonempty ball traces.

This sum estimate is stronger than just counting ≤4m_e high-overlap neighbors: a parent can be arbitrarily rich, yet the SUM of its active intersections with all such neighboring faces is only linear in its ACTIVE size, independent of inactive vertices, radii or other complexity.

## 4. Parent retargeting and uniform-sampling energy

Give each original parent e a positive arbitrary weight w_e. Assume m_e≥k for a chosen integer k≥2. Use §1–2 to obtain a k-uniform bank H_e of actual open ball (or cap) traces contained in A_e. Assign each indexed new edge F∈H_e the weight w_F=w_e. Let H be the whole indexed new bank. Write for active labels

    d_v = Σ_{e:v∈A_e} w_e,    d = (1/N) Σ_v d_v,
    d'_v = Σ_{F∈H:v∈F} w_F,   d' = (1/N) Σ_v d'_v,
    K_2 = Σ_v d_v²/(N d²),
    K'_2= Σ_v (d'_v)²/(N (d')²),
    W_max = max_e w_e/(1−p)^k.

Use uniform Bernoulli p∈(0,2/3] on U, zero off U. The local bounded overlap gives d_v≤d'_v≤C_D d_v, hence d'≥d, K'_2≤C_D² K_2. For each new edge λ_F=p k and π_F=(1−p)^k; global μ'=Σ_F λ_F w_F=pN d'.

In the energy formula of 323 for H, ordered pairs of new F,G sharing at most two labels have π_{F∩G}≥1/9. Their contribution to Q' is ≤9 Σ_v p(d'_v)² (including such diagonal cases if any). For every remaining ordered pair we may use

    w_G / π_{F∩G} ≤ w_G / π_G ≤ W_max.

If F⊂A_e and G⊂A_f, a remaining pair with ≥3 shared labels implies either e=f or parent overlap ≥3. Sum over all local subedges F∈H_e,G∈H_f; even without requiring this pair itself to be exceptional,

    Σ_{F,G} λ_{F∩G}
       = p Σ_{v∈A_e∩A_f} mult_e(v) mult_f(v)
       ≤ p C_D² |A_e∩A_f|.

For same-parent pairs the right side is p C_D² m_e; for different high-overlap parent pairs summing over f uses (1). Hence all exceptional ordered pairs (including diagonal) contribute at most

    W_max p C_D² Σ_e w_e [m_e + Σ_{f high≠e}|A_e∩A_f|]
       ≤ 13 C_D² W_max p Σ_e w_e m_e
       = 13 C_D² W_max p N d
       ≤ 13 C_D² W_max μ'.

Normalize as in 323, noting that the total sampling probability P=pN. The new bank's energy therefore satisfies

    E' = P Q'/(μ')² ≤ 9 K'_2 + 13 C_D² W_max/d'
       ≤ 9C_D² K_2 + 13 C_D² W_max/d.                   (2)

This is independent of the MAXIMUM PARENT FACE SIZE. It has no max pair-codegree condition, no regularity requirement stronger than bounded L²-degree ratio, and no need for the parent traces themselves to have cardinalities in a narrow band. Internal local caps are real retargeted ranges by §2; all computations apply to their actual indexed traces. Repetition of a retargeted subset across parents is allowed and already covered by the exceptional-pair bound.

## 5. Critical short-bit C2 sufficient target

Suppose a sequence with N active labels admits genuine parent empty-sphere contact/exposed-face banks as in §3, with each m_e≥c_0 ln N, bounded K_2, and polynomial average weighted degree relative to maximum parent weight, d/max_e w_e ≥N^γ, for fixed positive c_0,γ. We do NOT assume an upper bound on m_e, on inactive auxiliary stock, on maximum pair codegree, or on maximum vertex degree.

Choose k=floor(c ln N) with c>0 sufficiently small (c<c_0), and any fixed uniform p∈(0,2/3] such that −c ln(1−p)<γ/2. Then for large N,

    W_max/d ≤ N^(−γ/2),

and (2) bounds the new bank energy E' uniformly. Packet 323, §1, applies with λ_min=pk, sampling mean pN, threshold ε=k/(4N), and absolute α>0 depending only on the fixed constants including the degree-energy bound. It gives actual sampled active stock of Theta(N) labels and hitting lower Ω(N)=Ω(ε^-1 ln(1/ε)). The S³ version loses at most one pole hit at the retained absolute threshold. This is a considerably easier geometric sufficient target than a tightly log-sized, almost-regular, low pair-codegree original contact family.

The parent faces may all be much larger than ln N, and can use arbitrary inactive scaffolding. However the assumed actual rich regularly incident parent family is still a demanding unconstructed geometric object. The result also does not give a single stock simultaneously logarithmically hard across the original C1 polynomial threshold window: the retarget k and sampling are as just specified at a critical scale.

## 6. Short-bit retargeting requires only short-bit ACTIVE stock

We give explicit precision control rather than assume parent chosen witnesses have short coordinates. Suppose the N distinct active points U have rational coordinates of individual O(log N) bit length in a fixed dimension D, with uniform constant independent of N. Their coordinate magnitudes are N^{O(1)}, pair separation at least N^{-O(1)} (some coordinate difference nonzero), and fixed-dimensional rational arithmetic on O(1) such entries preserves O(log N) bit length. Assume every designated parent active set has the actual signed contact property above, but its original center/radius/support coefficients need not have known rational bit length.

For an ordinary empty-sphere parent solve the fixed-dimensional linear system in u=-2c∈R³ and d∈R and additional variable τ:

    |p|²+u·p+d=0   for p in A_e,
    |p|²+u·p+d≥τ  for p in U\A_e,
    0≤τ≤1.

Maximize τ. A strictly positive feasible τ exists from the actual empty sphere and finite outside set (take τ=1 if outside empty). Restrict the u,d variables to closed coordinate orthants containing one such feasible point (sign choice made by existence, or enumerate the constant number of orthants). The feasible polyhedron is nonempty, pointed since the coordinate orthant plus bounded τ prohibits every nonzero line in its recession cone, and objective bounded above. The elementary fundamental theorem of linear programming then gives an optimal vertex; if working in a lower-dimensional affine hull, a vertex still has full ambient rank from the equality and active inequality constraints jointly. Each such vertex solves a fixed-dimensional rational linear system. Cramer's rule, fixed dimension and the uniform input bits give all coefficients and τ O(log N) bits, with τ>0 and hence τ≥N^{-O(1)}. This is a genuine ordinary sphere power with leading coefficient exactly one; since A_e contains ≥2 distinct boundary points, its squared radius is positive. No inactive constraints or parent auxiliary coordinates were consulted, and the reconstructed witness is allowed to differ from the original empty sphere outside the active stock.

For the cap case, use affine coefficients on S³ with zero on A_e, ≥τ outside, and bound each affine coefficient in [−1,1] by rescaling the actual support power by a positive constant. This is a bounded LP with positive feasible τ; a fixed-dimensional rational vertex has the same precision and positive gap guarantee. A nonempty proper cap with selected strict sign after retarget has genuine cap geometry. The full active-set parent can also be handled by this LP (and selection comes from the retarget perturbation). For actual stereographic projection use rational Householder rotation mapping the retained rational pole to north pole and rational stereographic coordinates; distinct labels ensure nonzero denominators, all with O(log N) bits. Pole-excluding strict caps map to ordinary positive-radius balls by the usual substitution. Earlier T13860 gives this fixed-dimensional bit/integerization transfer in detail.

For the local exact-k covering balls in §1, choose dyadic δ=N^{-C} small enough compared with the global active minimum separation. Around each rational original label x choose a little axis grid of rational centers in a cube inside the δ-ball, with L>N² equally spaced possibilities per dimension and total L^D candidates. Each pair bisector is a proper affine hyperplane and contains at most L^{D−1} of these grid points (one coordinate determined by the other D−1). There are fewer than N² such hyperplanes, so some rational grid point avoids them all. Grid step δ/O(L) and coordinates have O(log N) bits (choose polynomial L, e.g. power of two >N²). The squared distances are distinct rationals of O(log N) bits with minimum nonzero difference N^{-O(1)}; choose radius squared between kth and (k+1)th distances (or above the largest if k=m), again rational O(log N) with strict power gaps N^{-O(1)}.

Finally q_e and q_j have O(log N) coefficients for each chosen active parent and subedge, evaluation magnitudes N^{O(1)} and positive gaps on their intended comparisons N^{-O(1)}. Choose sufficiently small positive dyadic ε=N^{-C'} in §2 with uniform constant C' to preserve all original outside positive powers, and keep the inside cap signs scaled by ε. Resulting physical powers have O(log N) bits and strict gaps N^{-O(1)}. Uniform dyadic rounding of the active stock to sufficiently fine mesh, keeping the witnesses fixed, preserves all signs and distinctness; a uniform scaling gives O(log N)-bit INTEGER data coordinates. Individual rational denominators are not assumed to have a small global least common multiple. For caps stereographically converted to R³ the same rounding uses the fixed-dimensional bounds and strictly positive pole gap. Thus an original unproved rich-parent construction with short-bit active data would suffice for actual C2 critical short-bit hard nets, even if the original particular sphere coefficients or inactive auxiliary coordinates were large/irrational.

## 7. Scope and provenance

The local bounded-overlap selection is a finite direct near-centered packing argument in the spirit of Besicovitch coverings. The actual retargeting works because parent contacts have exactly zero power on the active labels; it does not assert arbitrary subedge realization. Equation (1) is a new strengthening of 323's exceptional neighbor count using the full active-hull incidence sum, and (2) combines it with local bounded-overlap retargeting. The fixed-dimensional LP and dyadic integerization use the earlier precise physical bit-control mechanisms (T13860/earlier short-bit witness notes); the equality-contact LP is included explicitly.

This is a structural sufficient bridge to C2, not a new actual hard stock or external-open-question closure. Native controls verify rational exact-k cap selection, greedy overlap bounds with ties, true ordinary sphere/cap retarget actual signs and positive radius, active-only parent overlap sums, inheritance of degrees and exact weighted energy inequality on finite physical contact banks.
