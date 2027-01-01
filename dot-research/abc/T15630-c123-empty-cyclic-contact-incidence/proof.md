# Actual empty-sphere cyclic contacts have no carrier-heavy term in circle incidences

## Statement and relation to C1

P is a finite set of m distinct points in R^3. C is a finite set of n distinct nondegenerate geometric circles. For each circle C there exists an ordinary closed ball whose boundary contains C and whose power q_C is nonnegative at every point of P, with zero set on P exactly P intersect C. (Equivalently every such C is the entire actual contact set on its circle of an empty sphere, possibly with no other active labels.) No restriction on radius, center, or other stock points; no general position. Circles with fewer than 3 incidences permitted.

For every fixed epsilon>0, there is a constant A_epsilon such that
    I(P,C) <= A_epsilon [ m^(3/7+epsilon) n^(6/7) + m + n ].             (1)
This has no coplanar/cospherical-richness term. It specializes the standard polynomial partition argument for general point-circle incidences using the actual emptiness condition.

Corollary: if every C is h-rich in an N-point stock, then for any fixed delta>0 and h>=N^(1/3+delta),
    sum_C |P intersect C| = O_delta(N).                                (2)
Consequently all real ball ranges obtained as consecutive circular arcs of >=k labels on such exact contact parents (with parent size>=k) have an O_delta(N/k) strong net whenever k>=N^(1/3+delta). A single stock cannot exhibit the full logarithmic strong-net obstruction at the upper C1 critical window by this particular cyclic-contact-arc mechanism. This does not bound arbitrary noncyclic sphere contacts, or free ball traces containing interior labels unrelated to an exact empty-circle parent.

## Primary inputs (not new)

Sharir, Sheffer, Zahl, "Improved bounds for incidences between points and circles," arXiv:1208.0053v3, https://arxiv.org/pdf/1208.0053 (2014), Lemma 3.2 on PDF p11 (printed p11): an irreducible real algebraic surface that is neither a plane nor sphere has at most two popular points, where a popular point is incident to at least 44(deg g)^2 circles fully contained in Z(g) (Definition 3.1). Their general Theorem 1.1 has additional terms for many circles on planes/spheres. See their §3.1 Eq(10) (PDF p11), which uses the ordinary planar circle incidence bound on such factors. We replace that carrier step by the actual empty-contact complexity; the rest is an elementary constant-degree partition induction. We use the usual Guth–Katz polynomial partition theorem in R3 (same source §2.2): for every r>1, a nonzero f of degree O(r^(1/3)) with at most r or O(r) open cells, each containing <=m/r points (absolute constants can be absorbed into r and the proof). Significantly, no general new claim about unrestricted point-circle incidence.

We also use standard constant-degree algebraic facts exactly as in that argument: a circle not fully contained in a polynomial zero set of degree D meets it in <=2D points; the number of distinct real circles contained in two different irreducible polynomial surface components of total degree D is O_D(1). For completeness, the first bound follows by rational parametrization of the circle with degree-two numerators and denominator, or restricting a homogeneous polynomial to its irreducible projective degree-two conic, Bezout. For the second, distinct irreducible real polynomial factors have no common complex irreducible surface factor: any common complex factor either real up to scalar or accompanied by its conjugate, giving a common real factor. The complete intersection of their complex projective closures has degree at most product of degrees, hence at most that many irreducible positive-dimensional curve components. Each nondegenerate real circle is an irreducible complex projective conic in its complexified affine plane, and is contained in that intersection only by being a curve component (no common surface factor). Thus at most O(D^2) such circles summed over pairs. Irreducible factors whose real zero sets have dimension <2 do not support a two-dimensional surface, but if containing some circles, the same type of finite O_D(1) circle bound holds: their real zero sets consist of singular points (all gradients zero), otherwise implicit-function theorem provides a smooth real 2D patch. Since f_i irreducible in characteristic zero, some partial derivative nonzero of degree lower, coprime to f_i over reals; apply previous complete intersection argument to f_i and that derivative. Include all these finitely many circles in an exceptional class.

## 1. Carrier incidence lemma

For every plane or ordinary sphere S, all actual parent circles fully contained in S satisfy
    I(P intersect S, {C subset S}) <= 6 |P intersect S| + 2 |{C subset S}|       (3)
(up to innocuous small-stock constants).

Write Q=P intersect S. Circles with <=2 Q points cost <=2 each and ignore them in the remaining proof. Distinct points on each circle with >=3 incidences are in strictly convex position and include a noncollinear triple.

If S is a plane, identify it with R² by an isometry. The witness ball intersects S in a closed disk of positive radius for any of these circles, with boundary exactly C, containing no P points in its interior and no extra Q boundary points outside C. The lifting x -> (x,||x||²) gives an exposed lower two-dimensional face of the convex hull of lifted Q: circle power ||x||² - 2c·x + b is nonnegative and equality set is precisely Q∩C. Three distinct points on a circle guarantee dimension two. Projected lower faces form a straight-line planar convex subdivision; each contact point on such C is a vertex, and no unwanted vertices lost by collinearity on the circle. Two distinct rich circles give different faces (three noncollinear labels determine the circle). Sum of face vertex incidences for all 2D cells is at most twice the number of edges of this planar graph, O(|Q|) with bound 6|Q|. If Q has fewer than three noncollinear points, there are no rich C. If all lifted Q coplanar, then all Q on the same circle or Q collinear in the plane; the same bound holds (at most one rich circle in former, none in latter). This reasoning is also the standard empty-Delaunay polygon argument.

If S is a sphere with center o and radius r0>0, write ||x||²=2o·x+r0²-||o||² on S. Every witness power q_C becomes affine in x on S. If it is not identically zero there, its zero plane contains C and supports conv Q on its nonnegative side. Rich C gives a 2D face of this 3D convex hull, whose vertices are exactly Q∩C. All Q are extreme since they lie on S. As before distinct rich circles yield distinct faces. If conv Q has dimension 3, their total vertex-incidence count is <=2E<=6|Q| by Euler's planar-polyhedron graph inequality. If dim conv Q<=2, then Q lies on a common circle (or has <=2 points), so at most one circle has >=3 Q incidences. If a witness becomes identically zero on all S, its ball sphere is S itself, and the exact-contact assumption forces all Q to lie in its single C; hence again no other rich C. This takes care of the zero affine branch without counting false supports.

The empty sphere condition is exactly inherited under restriction P->P' and circle subfamilies: intersection contacts only shrink, outside signs stay strictly positive. Therefore the carrier bound applies in any recursively chosen point/circle pair. No manifold regularity or short-bit assumptions needed.

## 2. Boundary of a degree-D partition

Let f be any nonzero polynomial of bounded degree D and P0=P∩Z(f). Count incidences with P0.
- Every circle not contained in Z(f) contributes <=2D.
- Every circle contained in more than one distinct irreducible real factor of f, or in a factor of real dimension <2, belongs to the exceptional O_D(1) class discussed above; its total contributes O_D(|P0|).
- All other circles are contained in a unique irreducible factor g of f. Incidences at points lying also on another factor h not containing that circle cost <=2 deg(h) per circle, hence O_D(n). Remove these shared incidences. Then the remaining points are private to their unique factor, so their total number across factors is <=|P0|. Each remaining circle is assigned once.
For a plane/sphere factor apply (3) to the private point subset and assigned circles. For a genuine 2D irreducible factor neither plane nor sphere, apply Sharir–Sheffer–Zahl Lemma 3.2: each nonpopular private point sees O_D(1) contained circles; at most two popular points on that component cost <=2 assigned-circle count. (If factor defines a plane or sphere as its entire real zero set, use (3), not the noncarrier lemma.) This also applies to lower-dimensional exceptional points already handled. Summing all factors gives the robust boundary inequality
    I(P0,C) <= B_D (|P0| + n).                                          (4)
The constant depends only on D. This is the step that removes all q-dependent terms.

## 3. Constant-degree partition induction

Put a=3/7+epsilon, b=6/7, F(m,n)=m^a n^b. We may suppose 0<epsilon<=1/7, since larger epsilon follows for m>=1. Empty sets trivial.

For the branch n>=m^3: unique circle through every noncollinear triple, so
I <= 2n + sum_{C: s_C>=3}(s_C-2)
  <= 2n + sum_C binom(s_C,3)
  <= 2n + binom(m,3) <= 3n.
No condition on collinear triples needed since no three points on a circle collinear. And for n<=m^3, F(m,n)>=n, directly since n^(1/7)<=m^(3/7) <=m^a.

Choose r a sufficiently large fixed constant depending epsilon. A degree D=O(r^(1/3)) partition f gives L<=c0 r open cells, each m_i<=m/r, with sum_i m_i=m-|P0|. For each cell let n_i count the circles meeting that cell and having at least one incidence there (or all meeting it; either bound works). A circle wholly contained in Z(f) meets no open cells. Any other circle, cut by <=2D zeros, meets at most 2D+1 cells, so sum_i n_i<=c1 r^(1/3)n. Hölder/concavity in b gives
sum_i F(m_i,n_i)
 <= (m/r)^a L^(1-b) (sum_i n_i)^b
 <= c0^(1-b)c1^b r^(-a +1-b+b/3) F(m,n)
 = c2 r^(-epsilon) F(m,n).
Choose r so this is <=F/2. Constants D,B_D,c2 fixed thereafter. Every nonempty cell factor m_i<m when m>=2 and r>1.

Prove by induction in m an asymmetric bound I(m,n)<= A F(m,n)+ B m + C n, with constants B,C adequate for trivial small m and branch n>=m³. Choose B>=B_D, C>=3, and A large compared with B_D + C c1 r^(1/3). For n<=m³, use induction in cells and (4) for boundary:
I <= A F/2 + B(m-|P0|) + C c1 r^(1/3)n + B_D(|P0|+n)
  <= A F/2 + Bm + (C c1 r^(1/3)+B_D)n
  <= AF+Bm.
Last inequality follows by F>=n and choice of A. This is <= desired asymmetric bound. Base m<=1 immediate (I<=n for m=1; empty). Thus (1) follows.

We used the exact same degree-D popular-point lemma in the known incidence proof, not a new assertion about the algebraic classification of circle-ruled surfaces.

## 4. Richness corollaries (same original stock)

Suppose s_C>=h for each circle; let I=sum s_C. Then n<=I/h. If h sufficiently large compared with A_epsilon, the +n term in (1) absorbs into I/2. Therefore either I=O_epsilon(N) or the leading term gives
 I <= C_epsilon N^(3/7+epsilon) (I/h)^(6/7),
 I <= C'_epsilon N^(3+7epsilon)/h^6.
Thus I=O_epsilon(N + N^(3+7epsilon)/h^6), For bounded 3<=h below the absorption threshold, uniqueness through triples gives I<=3 binom(N,3), since s<=3 binom(s,3) for s>=3; enlarge the constant (with h bounded) if desired. We make no richness bound independent of n for h<3. For h>=N^(1/3+delta) choose epsilon>0 small enough that 7epsilon<6delta. Then I=O_delta(N), giving (2).

For all consecutive k-blocks of labels on each circle with s_C>=k, choose ceil(s_C/k) equally spaced label indices by cyclic ordering (one every k positions plus closure). Explicitly indices 0,k,2k,...,floor((s_C-1)/k)k; cyclic gap between last and 0 <=k, so any k consecutive positions contain a chosen label. Hence union over all k-rich circles hits every >=k arc and uses <=sum(s_C/k+1)<=2I/k=O_delta(N/k) when k>=N^(1/3+delta). The physical arcs may be by affine chord perturbation of empty sphere powers, as in packet329; all arcs considered, not just a selected subfamily. This is a separate theorem for every integer k on the SAME stock. For any fixed family of cyclic parents (arbitrary weights cannot increase union size), restrict to k-rich subfamily before applying. Distinct circles with identical selected P contacts may occur only at <=2 incidences; rich uniqueness is automatic. At h<=2 the richness consequence is not asserted.

The original C1 asks for a general physical strong-net obstruction across polynomial thresholds, not necessarily empty circular contacts or their arcs. Our result rules out that exact construction architecture above N^(1/3+delta); it neither asserts an all-ball strong-net bound there nor closes C2. The proof's O_epsilon dependence does not cover exactly h=N^(1/3) (or smaller) uniformly.

## 5. Independent order entropy observation

A second reason independent random local angular orders should not be mistaken for a true geometric model: choose a generic common orthogonal projection R³->R² injective on every circle plane. Each true circle projects to a nondegenerate ellipse, and the angular order of its labels is exactly the convex-hull boundary order of that projected subset, up to a choice of orientation. Thus one global planar point order type determines all unoriented parent cyclic orders. This statement remains true if some unrelated projected triples are collinear; one may perturb the projected stock arbitrarily slightly to make every triple generic while preserving every projected circle-subset triple orientation (finitely many strict noncollinear triples). By the standard Warren polynomial strict-sign-pattern bound (H. E. Warren, Trans. AMS 133 (1968), 167–178, https://doi.org/10.2307/1994937), for 2N coordinate variables and O(N³) determinant polynomials of degree <=2 there are at most exp(O(N ln N)) generic planar order types. Thus on a fixed incidence-family ground, all physical unoriented parent circle orders together number at most exp(O(N ln N)), independent of the number of parent circles. This is only a combinatorial count, not a strong-net bound. For independent uniform cyclic order on each parent of size m_e>=3, each unoriented order count (m_e-1)!/2. If sum_e m_e >> N ln N and min parent size→infinity, total entropy overwhelms the physical-order count, and the random order bank is unrealizable with probability 1-o(1). No new priority claim for the classical order-type count. This clarifies the conditional nature of packet329 independently of the stronger circle-arc linear bound above.
