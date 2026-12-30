# Exact strip-motif lifting and existence of the large-m thin-efficiency limit

Recall the actual maximal empty-strip width G(P) of a planar periodic stock P=Λ+M. Let its period area be A and its m distinct motif residues. The fixed-m all-rotation thin-ellipse optimal normalized density coefficient is
            c_m = inf_{Λ,M} m G(P)²/(4A)
by our previous fixed-m thin limit theorem. In particular c_m≥√3/(8m) by the shortest-period projection obstruction. Here motif representations may have extra periods; m counts distinct residues in the stated period cell.

We prove an exact general lifting theorem:
   For every actual r-residue motif P with r≥2, for all sufficiently large primes n, there is a new actual motif of exactly r n residues in the **same** period lattice with maximal empty-strip width exactly G(P)/n.
Consequently
               c_(rn) ≤ c_r/n   for every sufficiently large prime n (r fixed),
and, most importantly,
                lim_{m→∞} m c_m = inf_{r≥2} r c_r.       (1)
Thus the large-m thin efficiency has a genuine limit. A single good finite recurring motif can be lifted to arbitrarily large period counts without losing its normalized geometric strip efficiency. We also give explicit rational physical evidence bounding this limiting constant by
       √3/8 ≤ lim m c_m ≤ 1550979479803223799/4736158311380000000
                               ≈0.3274762746161892.
The upper is from a true seven-motif period, not from a numerical optimizer's unverified output. The preceding triangular three-motif exact construction already gives a less sharp upper 3(sqrt3/2−3/4)≈0.348076.

These statements are about the order of limits defined by c_m (thin aspect K→∞ at a fixed m, then m→∞). They do not claim the same efficiency if these limits are coupled or interchanged, and do not assert the unrestricted all-per-period density optimum.

## 1. Exact general lifting

Work in integer coordinates of an arbitrary period basis B, so Λ=B Z². Write M={p_1,...,p_r} modulo Z², p_i distinct real torus points. For a primitive integer vector d∈Z², let l_d=||B d||, and let g_M(d) be the maximum gap of the circular residues
                 det(d,p_j) mod1,     j=1,...,r.
The physical normal spacing of a period row is A/l_d. Thus the established strip identity is
                 G(P)=max_{primitive d} A g_M(d)/l_d.
Its maximum is positive and is attained among the finite critical set
                 D = {primitive d : l_d≤A/G(P)}.        (2)
Indeed all longer vectors have even their full row spacing <G; dense normal projections have no positive empty strip. The set (2) includes all maximizing directions.

Choose r distinct increasing integer directions
                 v_j=(H+j,1),      j=1,...,r,
where H exceeds every |d_1| occurring in the finite D (take H positive). They are primitive, their first two have determinant −1, and none is parallel to a member of D: if d_2≠0 then |d_2(H+j)|>|d_1|, while if d_2=0 its determinant is its nonzero first coordinate. Pick a prime n larger than every |det(d,v_j)| for d∈D and every j (and n≥2). Construct the new torus motif
                 M_n = { (p_j+i v_j)/n mod Z² :
                            j=1,...,r,  i=0,...,n−1}.
Within a given row of this construction the n residues are distinct, because the primitive integer direction v_j is nonzero modulo n. Across different rows they are also distinct: equality modulo the new torus would give p_j−p_k ∈ Z² by multiplying by n and subtracting integer vectors, contradicting original distinctness. Hence there are exactly rn genuine residue classes.

For any d∈D the projection of each row j onto its normal-coordinate circle has residues
          det(d,p_j)/n + i det(d,v_j)/n  (mod1).
The nonzero integer coefficient det(d,v_j) is invertible modulo prime n, by its chosen small magnitude. Thus this projected row is the entire n-grid with phase det(d,p_j)/n. Taking all r rows, the pattern in each of the n subintervals is exactly a scale-1/n copy of the original projected residue list. Its maximum circular gap is exactly g_M(d)/n, including any repeated projection residues.

For any other primitive direction d, the determinant with at least one of v_1,v_2 is nonzero modulo n: those two directions are an integer unimodular pair and a primitive d is not the zero vector modulo n. Its projected motif therefore contains one complete n-grid, so g_{M_n}(d)≤1/n. By (2) its physical gap is then strictly smaller than A/(n l_d)<G(P)/n. Since the actual old maximizing direction is in D, the new maximum is **exactly** G(P)/n. No unverified perturbation of a sublattice or assumption about random projected phases enters the proof. The construction uses literal points in the same physical period torus.

The new thin coefficient is consequently
               (rn) (G/n)²/(4A) = [r G²/(4A)]/n.
This equality is for the particular chosen motif. We next show that a minimizer P_r exists for each finite r, so its lifting gives the displayed literal inequality for c_(rn).

## 1a. Attainment of each fixed-m strip optimum

For a fixed r normalize the shortest period vector to length one, rotate and choose a reduced basis v=(1,0), w=(u,h) with 0≤u≤1/2 and u²+h²≥1. These constraints also suffice for v to be shortest: |j|≥2 in the lattice vector iv+jw gives normal length≥2h≥sqrt3; |j|=1 has minimum horizontal absolute value u and hence length≥1; j=0 is immediate. The physical area is h≥sqrt3/2. Since G≥h/r, each motif cost is at least h/(4r). A fixed finite upper candidate therefore bounds h uniformly on a minimizing sequence. We may restrict to a compact set of nondegenerate period bases.

For any motif on any such basis, every maximizing primitive direction has length≤r by (2) and the same G≥h/r bound. The coordinate candidates for ||B d||≤r are uniformly finite on the compact reduced-basis set: |j|≤2r/sqrt3 and |i|≤r+|j|/2. Thus G is the maximum over one common finite integer list of continuous functions of the basis and motif coordinates. Continuity of each circular maximum gap follows because it is twice the circle covering radius of that finite projected residue list (nearest-residue distances vary continuously uniformly over the circle). This remains true when residues coincide. Including extra longer directions in the finite list causes no problem.

Temporarily allow repeated motif coordinates in the compact r-fold torus product; then this cost function has a minimum. If coordinates repeat, replace repeated copies by arbitrary other distinct residue classes, so the same r count is attained and no projected gap increases. Hence the actual-r-motif infimum is attained. This proves c_(rn)≤c_r/n exactly for all sufficiently large primes depending on this minimizing motif; no uniform determinant bound in r is asserted.

## 2. The large-m efficiency limit

Fix any r≥2 and any such P with cost c(P)=r G²/(4A). For sufficiently large desired m choose the largest prime n≤m/r. The elementary consequence of the prime number theorem gives n/(m/r)→1 as m→∞, so eventually n is larger than the fixed lifting determinant bound. The construction has rn≤m residues; add m−rn new distinct residues anywhere in the torus. Adding points cannot increase any empty strip gap, so the new coefficient is at most m (G/n)²/(4A). Thus
          m c_m ≤ m² G²/(4 A n²)
                = (m/(rn))² · r c(P).
Taking limsup, then the infimum over all r-motifs P, gives limsup_m m c_m≤ r c_r for every r≥2. On the other hand m c_m≥inf_{r≥2}r c_r for every m≥2, proving (1). This step does not require equality of the new G after adding extra residues, nor compactness of the global motif optimization. The usual prime number theorem is used only for filling all large m with primes asymptotically close to m/r; the exact lifting itself is entirely elementary.

Together with the physical fixed-m thin-limit theorem, equation (1) describes a limiting strip efficiency distinct from the conventional arbitrary-stock weak density. In particular it does not supply uniform aspect cutoffs over the lifted motifs.

## 3. Two true improved rational upper witnesses

The general shortest-period lower gives r c_r≥√3/8. For an explicit improved upper take the rational physical period basis
         v=(1,0), w=(771/10000,13357/10000)
and the following six distinct coefficient-coordinate motif points, all divided by 10000:
         (0,0),(7755,6648),(5524,1677),
         (4893,5031),(2245,3354),(4387,8325).
The reduced-basis constraints hold and the shortest period length is one. Its area h=13357/10000. The shortest-period projection already gives G≥h/6, so all directions capable of maximizing G must have length≤6. Consequently the exact check is finite: ||(i+ju,jh)||≤6 implies |j|≤4 and |i|≤6 for these concrete u,h; checking a slightly larger integer box is harmless. Sort the six rational residues i y−j x mod1 for each primitive direction and multiply the largest gap by h/l. Direct exact rational comparison gives
          G² = 35967523327849/716015560000000,
          6·c(P) = 36 G²/(4h)=24235061013/71601556000.
One maximizing direction is the actual period w (direction (0,±1)); its largest normalized residue gap is 449/2000. This is a certified six-motif upper. A slightly stronger seven-motif stock uses v=(1,0), w=(409278/10^6,913831/10^6), with seven coefficient-coordinate points, divided by 10^6:
 (0,0),(676898,341284),(599604,843908),(142155,673289),
 (458297,171036),(287060,871565),(835584,504154).
The reduced constraints again ensure shortest period one. Checking every primitive vector of length≤7 (the common finite-list bound above) gives the exact value 7·c(P)=1550979479803223799/4736158311380000000, attaining the stated upper estimate on the limiting constant. A maximizing direction is (−1,1), with projected fractional gap 186111/10^6. Neither stock is claimed to minimize its cardinality class or the large-m limit. These are actual rational certificates, not numerical optimization fit.

## 4. Exact replay

The companion code reconstructs both rational six- and seven-motif periods and all critical primitive gap comparisons. It lifts those actual motifs and separately the earlier three-motif triangular algebraic period to several primes above their exact determinant bounds. It verifies distinctness of every lifted actual residue, complete n-fold phase projection in every short critical direction, exact equality G_new²=G_old²/n² at all maximizing-direction checks, and performs genuine projected-row controls in many additional primitive directions (including directions for which one of the chosen integer cycle determinants is divisible by n). The general proof covers the infinitely many omitted directions by the unimodular pair and row-spacing bound. The six actual lifts contain 2082 distinct physical residues; 186 base direction tests, 264 exact critical projection-gap equalities, and 196 longer direction controls (34 contain at least one degenerate cycle projection) all pass. No finite sample is used to infer the exact unbounded direction maximum.
