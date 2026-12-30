# Universal weak piercing of a fixed ellipse over finite center regions, including the long-axis limit

This result is entirely ordinary plane geometry and concerns **weak piercing**: the selected points may lie anywhere in the plane, not necessarily in an input point stock. Fix semiaxes a≥b>0 and a nonempty compact convex center region D. Ask for one finite point set that intersects the interior of every translate and rotation of the fixed ellipse whose center belongs to D. The conclusion also covers every finite subfamily. It is separate from a strong ε-net, and no claim about the strong ε-net optimum follows solely from this weak piercing result.

## 1. Two perpendicular rectangular lattices, optimal spacing within this construction

Put h0²=(a²+b²)/2, σ=(a²−b²)/(a²+b²), and

    d²=a² h0²/(a²+h0²),     q²=a² b²/(a²+h0²).

Every ellipse orientation has either its vertical projection half-height or its horizontal projection half-width at least h0. Assign it to the corresponding direction. Consider the vertical case and write u=(cosθ,sinθ) for the major-axis unit vector with |sinθ|≥|cosθ|, v its perpendicular. The ellipse is the unit sublevel of the inverse of the covariance form

    S=a² uu^T+b² vv^T.

Its vertical projection half-height is h=√S_yy∈[h0,a]. Completing the square, the horizontal chord at vertical offset t from the center c has midpoint horizontal coordinate

    c_x+(S_xy/S_yy)t,

and half-length

    (ab/h)√(1−t²/h²) = ab√(h²−t²)/h².                   (1)

The midpoint shift ratio has |S_xy/S_yy|≤σ. Indeed take k=|cotθ|≤1, and this ratio is (a²−b²)k/(a²+b² k²), increasing on [0,1]. Thus at a row within vertical distance d from the center the chord midpoint is within horizontal distance σd from c_x.

For 0≤δ<h0 define

    q(δ) = ab min{ √(h0²−δ²)/h0², √(a²−δ²)/a² }.

For |t|≤δ the half-length (1) is at least q(δ). To see this exactly, set z=h²: the square of its factor is (z−δ²)/z², whose derivative is (2δ²−z)/z³. Its minimum on the closed interval [h0²,a²] is at an endpoint. The stated d makes the two endpoint values equal and q(d)=q. Moreover this choice maximizes δ q(δ) on (0,h0): squared endpoint products are δ²(z−δ²)/z². They cross at d², lying between h0²/2 and a²/2; before the crossing the a² endpoint is limiting and increasing, afterward the h0² endpoint is limiting and decreasing. This is an optimal spacing **within this two-perpendicular-line construction**, not a proven globally optimal lattice or piercing density.

Take a rectangular lattice of horizontal rows spaced 2d, with points spaced 2q along each row. Any assigned ellipse contains a row within d, and its horizontal chord has length at least 2q, hence intersects the lattice. Take also the reciprocal lattice with the roles of horizontal and vertical axes exchanged. Its orientations cover the rest. For strictly open ellipses use both spacings multiplied by 1−η for any η>0; the chord half-width is then strictly larger than half the point spacing. Each lattice still works under any translation of its phase. Letting η↓0, the upper point density of the union is

    2/(4dq) = (a²+h0²)/(2 a² b h0)
             = (u+u^{-1})/(2ab), u=h0/a∈[1/√2,1],
             ≤ 3√2/(4ab).                               (2)

This scales as inverse ellipse area, uniformly even as a/b tends to infinity, rather than as inverse squared minor semiaxis. For a moderate aspect an alternative **single** rectangular lattice uses h0=b (all orientations assigned to horizontal rows). Its optimal spacing in this argument is d=q=ab/√(a²+b²), yielding density (a²+b²)/(4a²b²). Use the better of this and (2); for a circle the single grid gives density 1/(2a²). The single-grid midpoint-shift bound uses σ_all=(a²−b²)/(2ab), by maximizing over k≥0.

## 2. Exact finite-region bound, including improved rectangle boundary counts

For an arbitrary compact convex center region D, let A=area(D) and W,H be its horizontal and vertical widths. Put M=σd+q. For a vertically assigned ellipse, the chosen grid point lies in c+[-M,M]×[-d,d] because of the row and chord-center shift bounds. Thus only horizontal grid points in the Minkowski sum of D with that rectangle are needed; for horizontally assigned ellipses use the exchanged rectangle. Translated grid phases have no influence on the preceding coverage argument. Averaging the number of points of a rectangular lattice in a bounded set over one uniform fundamental-cell translation gives area/set divided by cell area (partition and integrate over all translates). Choose two respective phases of counts at most their expectations. By elementary horizontal and vertical Fubini expansions,

    area(D+[-M,M]×[-d,d]) = A+2 M H+2 d W+4Md.

The sum of the two expected counts, divided by cell area 4dq, gives the following valid integer upper bound for the weak piercing number of the entire center-and-rotation family:

    τ(D;a,b) ≤ floor( [2A+2(M+d)(W+H)+8Md]/(4dq) ).    (3)

For open ellipses, perform the preceding (1−η) contraction in both grid spacings; replace M and d correspondingly. The count bound varies continuously to the displayed expression, so for sufficiently small positive η it has floor at most the displayed floor (even if the limit is an integer). Thus no boundary tie is relied on in (3). The Fubini formula holds for lower-dimensional D as well (D is still nonempty convex). The same averaging argument for the single-grid alternative gives the analogous one-rectangle expression.

For a rectangle D=[0,W]×[0,H], a more economical explicit algorithm avoids grid points outside the useful interval. Choose a positive integer n_y with δ_y=H/(2n_y)<h0 (take n_y=max(1,ceil(H/(2d))) as a convenient option). Place n_y horizontal rows at midpoints of equal subdivisions of [0,H]. All assigned ellipse centers are within δ_y of a row. On each row, every possible horizontal chord midpoint is in [−σδ_y,W+σδ_y], and its open interval has half-width at least q(δ_y). Divide this midpoint interval into

    m_x = floor((W+2σδ_y)/(2q(δ_y)))+1

 equal subintervals and place a point at every subinterval midpoint (when length is zero, place the one midpoint). Each chord midpoint is at distance strictly less than q(δ_y) from one chosen point, even on subdivision boundaries. Repeat swapped for the other orientations. The count is at most n_y m_x+n_x m_y (duplicates may be removed). The free numbers of rows can be optimized for the actual finite dimensions; the formula remains a literal finite count, including W=0 or H=0. For a single orientation-independent lattice replace h0,σ as above. Another independent upper option is a b-disk covering of D, since all these ellipses contain the open minor-radius disk. These simple bounds can be minimized on a given finite region.

## 3. Long-axis degeneration on a bounded region: projection skeleton bound

Let D have diameter Δ, perimeter L (if it is a segment use the segment length instead, or if a point one chosen point). Assume a>Δ, and put

    β=b√(1−Δ²/a²)>0.

Every center c∈D and major-axis direction u have a line c+R u meeting ∂D. Sample the convex boundary cyclically in arc-length pieces of length strictly less than 2β, choosing the midpoint of each piece. For the intersection q∈∂D there is a selected p∈∂D at arc length, hence Euclidean distance, less than β from q. Therefore |(p−c)·v|<β for the transverse unit vector v; and |(p−c)·u|≤Δ because p,c∈D. The squared normalized ellipse power is strictly below Δ²/a²+β²/b²=1. Thus

    τ(D;a,b) ≤ floor(L/(2β))+1                         (4)

for a full-dimensional convex center region; for a segment the corresponding one-segment midpoint construction gives the same formula with its length.

More generally let Γ be a finite connected union of segments, contained with D in a bounded region of diameter Δ' and with convex hull containing D. Every orthogonal projection of Γ is an interval containing that of D, so each center's transverse projection has a point q of Γ with the same projection. Sample every segment of Γ with midpoint subinterval spacing strictly less than 2 b√(1−(Δ'/a)²), provided a>Δ'. The same power bound applies. For D a rectangle use its two diagonals as Γ: each length Δ and their connected convex hull is D. Hence the sharper rectangular long-axis bound

    τ(D;a,b) ≤ 2( floor(Δ/(2β))+1 ),                  (5)

with shared points counted only once. For general D use diagonals of an enclosing rectangle, whose diameter can be at most √2 diam(D) by the bounding-coordinate rectangle. In the limit a/diam(D)→∞ with D fixed and b possibly tending to zero, these bounds are O(diam(D)/b+1), not O(diam(D)²/b²) and not growing like A/(ab)'s inverse-density boundary correction. For rectangles (5) has asymptotic constant at most twice the elementary universal projection lower below, as Δ/b→∞. No smoothness or curvature of D is assumed; this is a true projection argument, not merely a count of plausible anchors.

## 4. Independent lower bounds and finite instances

Any weak piercing set of m points for the entire center family must, for even one fixed orientation, cover D by m translates of the reflected ellipse in **center space**. Thus m πab ≥ A. A matching-order lower witness with finite many query ellipses follows by taking centers on a fine grid in a rectangle, all with that one orientation. If centers are on a square grid of mesh δ, each point can pierce at most πab(1+δ/(√2 b))²/δ² centers: the disjoint grid cells of eligible centers are contained in the translate of E+B(δ/√2)⊂(1+δ/(√2 b))E, since bB⊂E. This gives actual finite family lower bounds tending to A/(πab). Combined with (2)–(3), the weak piercing density is Θ(1/(ab)) with absolute constants as the finite region grows, uniform in aspect ratio when boundary terms are accounted for.

For any chosen unit normal to the major axis, eligible centers of one hitting point have transverse projections in an open interval of length 2b. Choose a normal along a diameter of D. The center segment joining its endpoints lies in D and projects to an interval of length Δ. Placing centers along this segment at spacing exactly 2b gives a finite family of floor(Δ/(2b))+1 pairwise disjoint **open** ellipses in that orientation. Consequently τ≥floor(Δ/(2b))+1. This gives the matching-order lower in the long-axis limit, independent of how large a is, and applies to finite instances. At b=0 with center region having nonempty interior, there is no finite universal piercing set even for closed degenerate parallel segments: their transverse coordinates vary continuously, and an arbitrarily large finite family can use disjoint parallel supporting lines. Hence degeneration cannot be ignored.

## 5. General compact convex shapes of positive area

These results transfer without smoothness to every fixed full-dimensional convex body K allowing its arbitrary translations and rotations: choose an inscribed ellipse E=c+diag(a,b)B after an orthogonal coordinate choice. Any rotated translate of K contains the corresponding actual rotated translate of E, so all of the weak piercing bounds apply to the enclosing region of possible inscribed-ellipse centers. If the reference center of K is chosen to be c, it is exactly D. Otherwise it is contained in D+B(|c−reference|), a finite convex enlargement. In particular the universal planar weak piercing density is O(1/area K), uniformly over rotation and aspect. For an elementary self-contained constant, take a diameter chord of length Δ_K, assume it is horizontal, and select a farthest perpendicular point of height h≥w/2, where w is the perpendicular width. All points project horizontally between the diameter endpoints (otherwise the distance to the opposite endpoint exceeds the diameter). Their triangle contains an axis-aligned rectangle of width Δ_K/2, height h/2 (the upper horizontal chord at h/2 is contained in all lower chords). Its inscribed ellipse has ab=Δ_K h/16≥area(K)/32, since K lies in a Δ_K-by-w rectangle. Equation (2) therefore gives density ≤24√2/area(K). Using the standard planar John ellipse K⊂c+2(E−c), or the symmetric version with √2, improves the absolute constants but is not needed for the elementary result. The weak support properties use no regularity at all, and exact zero width has the separate obstruction above.

## 6. Exact finite controls and scope

`replay.py` uses only the Python standard library and rational arithmetic. It generates actual rational semiaxes, finite rectangular center grids and rational orthonormal rotations, constructs both finite transverse-row piercing grids with explicit rational conservative square-root bounds, and checks literal strict quadratic membership for every physical ellipse. It independently tests the two-diagonal projection construction on actual long thin ellipses, verifies its intersection/sample by rational coordinates, and exercises large aspect ratios. It also verifies the exact squared endpoint balance for d,q, finite pairwise disjoint projection witnesses, and a finite same-orientation area lower computation. None of these are synthetic non-geometric sign matrices. The proof is for every continuous family parameter, independent of the finite replay, while the finite controls themselves are actual ordinary geometry.
