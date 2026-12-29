# Tight robust primal and dual strong-net sizes for congruent rotated ellipses of aspect K

Fix 0<δ<1, R≥2, and a≥b>0, K=a/b. Permit **all translations and rotations of this one actual ellipse**, with semiaxes (a,b). A robust heavy query in the primal has ≥n/R sites in the concentric (1−δ)-homothet of the query ellipse, but a selected point only has to hit the ordinary ellipse. Dually a query point is heavy when in the (1−δ)-homothets of ≥n/R dataset ellipses; selecting an ordinary ellipse that contains that point suffices. Then the worst-case minimum strong-net sizes of this one rotation/translation family satisfy
                    Pδ(R,K), Dδ(R,K) = Θδ(R log(2+min(K,R))).           (1)
Constants depend only on δ. The result holds with precisely specified a,b, not merely a worst-case aspect chosen under a bound. It covers any fixed area since arbitrary world similarity preserves incidences. Shape rotations are essential: one fixed orientation has a linear bound, even without margin. This theorem is not about the earlier common-axis affine laws or their unresolved no-margin primal regime.

The lower bound uses a recent published-as-preprint result, not an independent claim to solve the classical line problem: I. Hoshen and W. Samotij, “Optimal lower bounds for epsilon-nets for lines in the plane,” arXiv:2608.11457v1 (11 August 2026), Theorem 1.2 and Section 4, https://arxiv.org/abs/2608.11457 and https://arxiv.org/html/2608.11457v1. Their integer-grid witness is what allows **linear aspect**, rather than an uncontrolled finite transfer. The transfer below is direct, uses strict membership/exclusion, and works on both incidence orientations.

## 1. Primal upper bound by finite canonical centers and rotations

Let qθ(z)=||diag(a^{-1},b^{-1})R_{−θ}z||₂. Tile the center plane by a square lattice with spacing h=δ b/16, and discretize θ modulo π using a finite uniform angular net of O(K/δ) angles, with angular distance to the chosen θ' at most δ/(16K). For an arbitrary ellipse E=c+{qθ≤1}, choose a nearest lattice center c' with Euclidean distance ≤h (even if the query center lies on a lattice tie). For both relative rotation comparisons,
   qθ'(z)≤(1+δ/16)qθ(z),     qθ(z)≤(1+δ/16)qθ'(z).
Indeed the two conjugated orthogonal rotation matrices differ from identity by operator norm at most K |θ−θ'|, via the Euclidean norm of Rφ−I (≤|φ|). Similarly qθ(c−c'), qθ'(c−c')≤δ/16.

Use the canonical ellipse W=c'+{qθ'≤1−δ/2}. Then
       c+(1−δ)(E−c) ⊂ int W ⊂ W ⊂ int E,                  (2)
since perturbing the norm adds at most δ/16 and multiplies it by at most 1+δ/16, while each available margin is δ/2. This handles either open or closed query conventions.

For any fixed finite point stock of size n, a point belongs to at most Oδ(K³) canonical W: there are Oδ(K) directions, and at most Oδ(K²) lattice centers within Euclidean radius a. The incident canonical list is finite. The number containing at least n/R points is therefore at most Oδ(K³ R). Take each site independently with probability min(1, 5R ln(2+K)/n). If probability is one, all sites already cost at most the stated bound. Otherwise the expected initial count is 5R ln(2+K); each heavy canonical trace is unhit with probability at most (2+K)^{−5}. Insert an arbitrary stock point from each unhit heavy canonical trace. The expected number of additional selections is Oδ(R), so a net of the claimed order exists. Every original robust-heavy query has its associated W heavy by (2), and the resulting point hits the original. This proves Oδ(R log(2+K)). The usual bounded VC-dimension primal ellipse net theorem gives O(R log(2+R)), so take the smaller.

## 2. Dual upper bound by robust cells

Tile the query plane by half-open squares of side h=δ b/4, retaining their closures for membership. If a point x in a square belongs to the inner (1−δ)-homothet of an ellipse, every point y of the closure of that square has normalized distance from the ellipse center at most 1−δ+√2h/b<1. Thus each square has a canonical trace: dataset ellipses containing its entire closure strictly in their interiors. Any robust-heavy point lies in a square with a heavy canonical trace.

Every ellipse contains at most πab/h²=Oδ(K) square closures, because their interiors are disjoint and each has area h². Hence the number of heavy canonical squares is Oδ(KR). Sampling independently and repairing each uncovered heavy trace as above gives Oδ(R log(2+K)); the finite VC-dimension dual ellipse incidence class gives O(R log(2+R)). For instance dual ranges are subsets determined by the sign of the affine expression in the six quadratic coefficients evaluated at (x²,xy,y²,x,y,1), so their VC dimension is bounded. This proves the dual upper bound for (1).

The absolute position of the sample and the number of queries are irrelevant to both upper counts. The argument needs actual congruence (one a,b stock); it does not establish the same upper bound for an unbounded collection of independently scaled ellipse sizes.

## 3. Import the explicit hard line inventory

In the cited Hoshen–Samotij Section 4, for every sufficiently large prime M use an even r=2 floor(γ log M) with a fixed small positive γ, n=rM, V=[n]² of N=n² integer sites, and lines
      ℓ(x,y;h)=(x,y)+t(h,M),   t∈R,
      1≤h≤floor(M/2), 1≤x≤n/2, 1≤y≤M.
Each line takes exactly the r points t=0,...,r−1 of V: gcd(h,M)=1 and vertical coordinates select precisely these integer t, while the horizontal coordinates remain in the grid. All these lines are distinct. The source theorem supplies P⊂V for which any ε-net for these line traces, ε=r/(4N), needs at least cN selected sites with a universal c>0. Put
                         R_M=4N/r=4rM².
Since r=Θ(log M), cN=Ω(R_M log R_M). We use that proven existence theorem only; we do not infer the hard subset from our small finite controls. The hypergraph is linear almost-regular, and the cited Theorem 1.2 checks its random subsetting condition; the source Section 4 verifies exactly this inventory, not arbitrary lines.

## 4. Exact primal embedding by congruent ellipses

For each named line choose the center as the midpoint of its first and last grid points; major direction is (h,M). Every true line point is at longitudinal distance <rM from this center, whereas every off-line integer point has perpendicular distance at least 1/sqrt(h²+M²)>1/(2M), by the nonzero integer determinant. Let prototype semiaxes be
                         A=2rM/(1−δ), B=1/(4M).
All true line incidences have normalized distance <(1−δ)/2 and off-line incidences >2. The aspect A/B=8rM²/(1−δ)=2R_M/(1−δ). The entire finite physical grid stock therefore has that exact strict line/ellipse incidence table, robustly on every true entry. For any specified target a,b with K≥A/B, scale all grid coordinates and center coordinates by τ=b/B, rotate each actual ellipse according to its line direction, and use a≥τA. The normalized longitudinal coordinate only decreases, while perpendicular normalized coordinates stay unchanged. No new off-line incidence can enter, because exclusion is already forced by the perpendicular coordinate alone. Restrict the physical point stock to the cited hard subset P. Each robust-heavy line query remains heavy with exactly the same trace for its ellipse, and the lower bound transfers.

## 5. Exact dual embedding with the same linear aspect threshold

Transpose the original incidence using the bounded dual coordinates:
     original point (X,Y) in V → actual line  v=X/n−(Y/n)u,
     original line ℓ(x,y;h) → test point (u,v)=(h/M,(Mx−hy)/(Mn)).
Incidence is exactly the original integer equality M(X−x)−h(Y−y)=0. Distinct original lines give distinct test points, because u identifies h and the intercept identifies the line. Distinct grid points give distinct dual lines. All test points lie in a fixed bounded box ([0,1/2] in u, [−1/2,1/2] in v). For the dual line from (X,Y), choose center (1/4, X/n−Y/(4n)), major direction (n,−Y). Since slope magnitude Y/n≤1 and u∈[0,1/2], every incident test point lies at longitudinal distance <1/2 from this center. Every nonincident test point is at perpendicular distance ≥1/(Mn sqrt(1+(Y/n)²))>1/(2Mn): the original integer numerator is nonzero.

Take prototype semiaxes A'=2/(1−δ), B'=1/(4Mn). Again all true entries have normalized distance <(1−δ)/2 and all false entries >2. Their aspect is A'/B'=8Mn/(1−δ)=2R_M/(1−δ), exactly the same threshold as in the primal. For any specified actual a,b of aspect K≥threshold scale the whole dual drawing by τ'=b/B'; lengthen major axes to a without upsetting the perpendicular strict exclusion. Take the dataset ellipses corresponding precisely to P⊂V. Every originally heavy line trace becomes the set of these ellipses robustly containing its associated dual test point. Any selected dual net must hit all the same heavy traces. This proves the same lower bound in the opposite orientation. Notice that the transposition is a physical planar construction, not merely a general set-system duality assumption.

Both transfers admit integral site/center coordinates and rational covariance matrices when choosing b=1 and an integer a≥threshold, by scaling primal by 4M, dual by 4Mn. Thus no limiting strokes, degenerate ellipses, or symbolic near-incidences are needed.

## 6. Complete the lower bound for all parameters

For sufficiently large target T there is a prime M with R_M≤T and R_M≥c₀T, for an absolute c₀>0: the grid r increases with log M, consecutive primes have ratio at most two by Bertrand, and r ratio at most two for sufficiently large M. Consecutive R_M therefore have bounded ratio. Set T=min(R,(1−δ)K/2). When T is sufficiently large the above hard block has R_M=Θ(T) and works with the originally prescribed a,b. Put k=floor(R/R_M) independent translates of that finite physical block at sufficiently widely separated distances along a horizontal line. All point/ellipse cross-incidences between distinct copies are excluded (finite drawing, finite diameter). This is valid for either incidence direction and keeps the same actual major/minor axes for every ellipse. Each trace formerly heavy at fraction 1/R_M is still heavy at fraction 1/R on the disjoint union: k/R≤1/R_M. Nets in different blocks cannot service these traces. Thus size at least k Ω(R_M log R_M)=Ω(R log(2+T)), using k≥R/(2R_M). For fixed δ this is Ωδ(R log(2+min(K,R))) when T is large. For bounded T the simple floor(R) disjoint point–ellipse pairs give Ω(R), sufficient because min(K,R) is then bounded in terms of δ. This establishes (1) for all stated parameters.

## 7. Exact control

The companion standard-library integer replay constructs the full original grids (not the probabilistically selected hard subsets), the actual primal congruent ellipses after unit-minor scaling, and the actual dual congruent ellipses after unit-minor scaling. It independently checks every designated line/point pair against the integer squared metric of both physical drawings, strict membership inside the inner margin, strict outside distance, line uniformity, and injection of dual query coordinates. These are independent finite controls of the geometric transfer; the imported probabilistic existence theorem is cited, not claimed re-proven by them.
## 8. Sharp joint aspect and prescribed angle window (strengthening of (1))

If rotations must lie within a single prescribed arc of length β∈[0,π] modulo π, with the same actual a,b, then the full refinement is
         Pδ(R,K,β), Dδ(R,K,β) =
                  Θδ(R log(2+min{Kβ,R})).                  (3)
The constants are independent of β, K, R. At β=0 the meaning is Θδ(R). Formula (1) follows by taking β=π.

For the primal upper bound improve Section 1: choose angular mesh spacing at most δ/(16K) over the prescribed arc, using only O(1+Kβ/δ) representatives (including endpoints). For each angle representative independently use a center lattice aligned with its principal axes, spacings δa/32 and δb/32. Its nearest center satisfies qθ'(c−c')≤δ/16, rather than relying on Euclidean closeness. The reverse bound in the original θ-norm is at most (1+δ/16)δ/16. The canonical inner factor 1−δ/2 and containment (2) continue to hold with the same strict margins, by these bounds and the conjugated rotation operator estimate. Each fixed point lies in Oδ(1) canonical ellipses of each angle: in that angle's normalized coordinates the center lattice has equal spacings δ/32 and eligible centers must lie inside a unit disk about the normalized point. Thus the number of heavy canonical traces is Oδ(R(1+Kβ)), and sampling/repair with Oδ(R log(2+Kβ)) suffices. The usual VC upper cap remains.

For the dual upper bound fix one representative angle θ0 at an arc endpoint and make the invertible affine change diag(1/a,1/b)R_{−θ0} on the whole drawing. In transformed coordinates the ellipse linear matrix is
     Lθ=diag(1/a,1/b) R_{θ−θ0} diag(a,b).
It has determinant 1 and operator norm at most 1+Kβ by its difference from identity; its reciprocal minimum singular value equals its operator norm. Thus all transformed ellipses have area π and centered inner Euclidean radius at least 1/(1+Kβ). Tile the transformed space by squares of side δ/[4(1+Kβ)] and repeat Section 2. For each robust containing ellipse, the entire square closure lies strictly inside the original transformed ellipse, because the norm perturbation is bounded by (1+Kβ) times Euclidean displacement. Each ellipse contains at most Oδ((1+Kβ)²) square closures by area. Sampling and repairs now cost Oδ(R log(2+Kβ)), with the VC cap as before.

For the lower when β>0 use e=min(1,β), measured in radians. Before the primal embedding apply the coordinate contraction (X,Y)↦(eX,Y) to the grid and its lines. All major axes then lie in an arc of length arctan(e/2)≤β, and one common rigid rotation fits this arc into the prescribed interval. Incident midpoint-to-site longitudinal distances remain <rM. Every nonincident grid site has perpendicular distance at least e/sqrt(e²h²+M²)>e/(2M) by the determinant formula. Therefore choose primal prototype A=2rM/(1−δ), B=e/(4M). The true/false normalized margins remain as before. Its aspect is 2R_M/[(1−δ)e].

In the bounded dual drawing instead contract the vertical coordinate (u,v)↦(u,ev). All major slopes now lie between −e and zero, an angle arc of length arctan(e)≤β; a rigid rotation fits it into the prescribed interval. Incident longitudinal distances remain <1/2. Every nonincident test point has perpendicular distance at least e/(Mn sqrt(1+(eY/n)²))>e/(2Mn). Prototype semiaxes A'=2/(1−δ), B'=e/(4Mn) have identical aspect 2R_M/[(1−δ)e] and the same robust margins. Scale to the required actual b and lengthen to a. For both choose T=min(R,(1−δ)eK/2), apply the prime-grid lower at R_M=Θ(T), and use separated copies when R>R_M. Because e≥β/π for β≤π, the resulting lower is the order in (3); bounded T uses disjoint linear pairs. The zero-angle case has the linear lower and the same primal/dual upper. These arguments are exact for any prescribed nonempty angular interval, including very narrow intervals whose width varies with R and K.
