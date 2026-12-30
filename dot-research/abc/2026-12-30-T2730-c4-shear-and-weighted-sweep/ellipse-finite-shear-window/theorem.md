# Finite shear windows: exact Bravais saturation, small-window quadratic order, and exact line-domain counts

For S_t(x,y)=(x,y−t x), consider unit disk covering of S_t P for every real |t|≤T. This is the local very-thin rotating-ellipse model with a bounded actual angle rescale, not the original full-rotation ellipse domain. We prove:
1. Among Bravais lattices, for **every T≥5**, exact smallest periodic closed-cover density is 1/2 (same open-cover infimum).
2. Among arbitrary periodic stocks, the infimal density premium above C0=2/(3√3) is Θ(T²) as T↓0.
3. For a line-segment center domain of length L in unit direction v=(v_x,v_y), arbitrary finite weak piercing stocks for |t|≤T have exact count
       floor(L k(T)/2)+1 for open disks,
       max(1,ceil(L k(T)/2)) for closed disks,
   where k(T)²=v_x²+(|v_y|+T|v_x|)².
   For the unbounded window t∈R no finite weak stock can cover all centers of any domain with infinitely many distinct horizontal coordinates.

We do not claim the minimal T at which the Bravais bound first saturates, nor an exact arbitrary-periodic optimum in the large or unbounded window.

## 1. Every super-square-area Bravais lattice has a real failing shear already in [-5,5]

Let a lattice Λ of covolume D>2 cover unit disks at t=0. Euclidean Gauss reduction gives a nonobtuse lattice basis triangle with actual empty circumcircle radius ≤1, as proved in the preceding Bravais theorem. Thus each of its three side lengths is at most 2 (they are chords of that metric unit-radius bound). Sort the triangle's three vertices by their Euclidean horizontal coordinates. Take the two consecutive side vectors u=(x_1,y_1), v=(x_2,y_2) along this order; they are again a lattice basis of determinant magnitude D. Their horizontal components satisfy

    x_1,x_2≥0, x_1+x_2≤2, x_1 x_2≤1<D/2.

The first two inequalities follow since the vector between extreme vertices is also one of the triangle sides. Also |y_i|≤2 and D=|x_1 y_2−x_2 y_1|≤2(x_1+x_2), so at least one horizontal component exceeds 1/2. Relabel it x_1 if needed, preserving absolute determinant. Its Euclidean slope α=y_1/x_1 has |α|<4.

If x_2=0, shear t=α makes u horizontal and v vertical, giving an orthogonal true lattice basis immediately. Otherwise put γ=y_2/x_2. Their slopes differ by

    |α−γ|=D/(x_1 x_2)>2.

Their post-shear inner product is

    <S_t u,S_t v>=x_1 x_2 [1+(α−t)(γ−t)].

This vanishes at two real roots. One of them lies within distance at most one from α: its distance is (|γ−α|−sqrt((γ−α)²−4))/2≤1. Thus there is an actual shear |t|≤5 with an orthogonal lattice basis. Its orthogonal fundamental rectangle has a true empty circumcircle radius squared

    (||S_t u||²+||S_t v||²)/4 ≥ ||S_t u||·||S_t v||/2 =D/2>1.

The empty circle follows either from rectangle geometry or the previously verified exact lattice triangle lemma; no potential outside lattice points can enter. Therefore the lattice cannot cover after every |t|≤5. This excludes density <1/2 even for closed disks. The axis-aligned square lattice spacing √2 covers after every real shear by nearest column and nearest vertical point. Its slight contraction realizes strict open coverage; at the exact closed optimum the disk-boundary holes become open failures. So the infimal density is exactly as stated for T≥5.

## 2. Small-window order for arbitrary periodic stocks

For T≤1/8, take the two endpoint metrics at t=−T and +T. After normalizing the first by S_(−T), the second relative map is S_(2T), of determinant one and Gram trace 2+4T². The near-compatible palette proof used only these algebraic relative metric conditions, not the existence of an original ellipse aspect; its nonlattice Gram-gap lower thus applies verbatim with τ=2T≤1/4. It gives lower density at least C0+4c T² for the same absolute c>0.

For the upper, the singular values of S_t are s_t,s_t^(-1), s_t=(|t|+sqrt(t²+4))/2. Its metric S_t^T S_t has eigenvalues s_t²,s_t^(-2), so the corresponding unit-area ellipse has **aspect s_t²**, not s_t. For |t|≤T≤1/8 this aspect is ≤s_T²<√3. The exact full-rotation triangular-lattice bound C(κ)=(κ²+3)²/(24√3κ) is increasing for κ≥1 within this regime. Thus a single triangular lattice at density C(s_T²) covers every actual |t|≤T (with slight contraction for open coverage). Since s_T²−1=O(T) and C(κ)−C0=(κ−1)²(κ²+2κ+9)/(24√3κ), this is C0+O(T²). Both lower and upper hold for arbitrary periodic stock optimization since the upper is an actual lattice. This proves the claimed sharp small-window order without asserting its leading coefficient.

## 3. Exact finite line-domain weak piercing

A finite stock P is now required to cover only centers c in a fixed segment of length L (not all plane centers), for every |t|≤T. Equivalently it weakly pierces every S_t^(-1)B_1+c in the original coordinates. Arbitrary stock points are allowed, not just on the segment.

Along the segment the metric length multiplication factor is ||S_t v|| for unit tangent v. Its maximum over |t|≤T is at an endpoint of t and satisfies k(T)²=v_x²+(|v_y|+T|v_x|)². Choose n equally-spaced segment-piece midpoints as piercing points. Every center then has distance at most L/(2n) along the segment to one such point, hence metric distance ≤L k(T)/(2n) uniformly in t. Choose n=floor(L k(T)/2)+1 for strict open disks, or n=max(1,ceil(L k(T)/2)) for closed disks.

For the lower choose a maximizing actual t. The transformed segment has length L k(T). Each arbitrary open disk can cover a subinterval of length at most two and, if this transformed segment has exactly even-integer length, n=length/2 open intervals still cannot cover its *closed* endpoints together with the whole segment: their combined intersection lengths would have to equal the full total lengths, whereas any disk covering the first endpoint has strictly positive open reach past that endpoint, so its contribution inside the segment is strictly below two (unless degeneracies make it even smaller). Equivalently choose floor(L k(T)/2)+1 centers spaced exactly two along the transformed segment; their open disks are pairwise disjoint. This proves the open integer count. For closed disks the projection length bound gives n≥ceil(L k(T)/2) and a nonempty singleton domain still requires one. This is exact even at equality and no general-position assumption is used.

For unbounded t and any finite stock, if a center c has horizontal coordinate unequal to every stock point's horizontal coordinate, then each metric displacement (p_x−c_x,p_y−c_y−t(p_x−c_x)) tends in norm to infinity as |t|→∞; a sufficiently large t simultaneously excludes every stock point. To cover all centers for all t, a finite stock must have at least one shared horizontal coordinate with every center. This is impossible on a domain with infinitely many distinct horizontal projections, even if the domain is bounded. Thus the all-shear periodic plane density problem is not the same as finite weak piercing of a fixed bounded domain after unboundedly many shears.

## 4. Independent exact controls

The replay constructs actual rational lattices with area >2 covering at t=0, Euclidean reduces them exactly, sorts their actual metric-cover triangles horizontally and constructs the true algebraic orthogonalizing shear inside [-5,5]. It verifies the exact empty radius >1 and metric dot/basis determinant for actual physical lattice points (not a surrogate interval). Additional real shears on scaled triangular lattices verify the small-window upper, and genuine finite segment center grids/actual metric powers verify the exact closed/open cardinal and distinguished integer endpoints. The tests support the finite-window proof, not the unknown minimal saturation threshold or unrestricted periodic optimum.
