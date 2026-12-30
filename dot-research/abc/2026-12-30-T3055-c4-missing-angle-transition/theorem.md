# The missing-angle finite-ellipse transition at angular width 1/aspect

Normalize minor semiaxis b=1. Let S_β be all unoriented major-axis directions whose projective distance from the horizontal direction is at least β, so an open angular interval of half-width β is deleted (the endpoints are allowed). Write ρ_N(κ,β) for infimal density of at most N distinct period-coset stocks piercing every translated ellipse of semiaxes κ,1 with directions in S_β. Fix N. For β=β(κ) with κβ→c∈[0,∞), define H=sqrt(1+c²). Then

    **lim_(κ→∞) ρ_N(κ,β(κ)) = M_N(H),**             (1)

where M_N(H) is the minimum density of the actual mixed strip model: all nonhorizontal axial directions demand strip halfwidth one, while the single horizontal axis demands strip halfwidth H. This optimum is attained and admits a finite semialgebraic row-gap formulation for every fixed N,H. The formula is a genuine transition characterization for all N, not merely a formal limit model assumption. For one Bravais lattice it closes explicitly:

    M_1(H) = sqrt(4H²−1)/(8H²),
    lim ρ_1(κ,β(κ)) = sqrt(3+4c²)/[8(1+c²)].       (2)

For c=0, (1) recovers σ_N, the full-direction strip optimum. If instead κ sinβ→∞ then the explicit gap-palette rectangular bound already established gives limit zero. Both open and closed density infima have the displayed limits. In arbitrary physical units multiply densities by b⁻² with κ=a/b. The all-N mixed optimization is not claimed closed in form for N≥2. The proof is entirely for actual Euclidean finite ellipses and periodic row geometry, including the near-horizontal scale.

## 1. Mixed strips and actual finite necessary row conditions

For any period Λ of covolume D and n distinct cosets, the true rows normal to a primitive period v have projected period D/|v| and actual largest phase gap Δ_v. In the mixed-strip model the exact criterion is

    Δ_v≤2 for nonhorizontal v;
    Δ_v≤2H for horizontal v.

Necessity follows from translating a strip into a gap; sufficiency for rational period directions follows directly from actual rows, and for directions not parallel to any period vector the projection is a dense rank-two additive subgroup, hence hits every open strip. This latter fact follows from irrational ratio and elementary pigeonhole approximations.

For an actual finite ellipse cover of direction palette S_β, choose for each primitive v an allowed major-axis direction nearest v. Their projective distance is δ≤β (and δ=0 if v is already allowed). The true support halfwidth of that finite ellipse perpendicular to v is sqrt(κ² sin²δ+cos²δ). Moving this entire projection inside a true row gap would make an empty ellipse. Thus define

    H_κ=sqrt(κ² sin²β+cos²β) →H,

and conclude that every actual row gap obeys Δ_v≤2H_κ; moreover the sharper Δ_v≤2 holds whenever v is tested. The first also bounds the shortest primitive e by |e|≥D/(2nH_κ), since any n-phase row circle has gap≥D/(n|e|). Gauss reduction, with angle≥60° and second basis vector no shorter, gives D≤8n²H_κ²/√3 and suitable Gauss f with length≤4nH_κ/√3. These bounds do not require any commensurability between period lattice and horizontal direction.

## 2. Mixed-strip optimum attained; finite exact formulation

For fixed H≥1 the same estimates with H apply to any mixed strip cover. It is sufficient to test finitely many primitive coefficient pairs v=m e+l f in a Gauss basis. If |v|≥D/2 then Δ_v≤D/|v|≤2 automatically. Otherwise the determinant coefficient bounds imply |m|<|f|/2≤2nH/√3 and |l|<|e|/2≤2nH/√3. Thus a bank |m|,|l|≤ceil(2NH) contains all possibly nontrivial primitive constraints. The number is O(N²H²), independent of the lattice aspect. All these directions use the actual phase differences; with lattice-coordinate coset phases (α_i,β_i), its normalized circle labels are mβ_i−lα_i mod1. After choosing representatives modulo one and sorting in finitely many cases, each consecutive phase gap g must obey the polynomial disjunction

    D²g² ≤4|v|²
    OR (v_y=0 AND D²g² ≤4H²|v|²).

The first branch permits stronger-than-needed horizontal coverage as well. Endpoints 0 and 1 can be duplicate representations; the cyclic gap formula is unchanged.

Restrict density ≤1 using an ordinary spacing-two square lattice feasibility. Then D≥n, |e|≥D/(2nH)≥1/(2H), Gauss lengths bounded as above, determinant stays nonzero, and coset lattice coordinates lie in the closed unit square. The actual lattice orientation is not fixed: include real basis vectors e,f with positive determinant, Gauss inequalities and the bounded region. These yield compact semialgebraic parameter/phase-order banks. The row constraints are closed even at the horizontal exception; if a vector is nonhorizontal in the limit, nearby vectors are eventually nonhorizontal as well. The density objective n/D is continuous on each bank, so a minimizing stock exists over 1≤n≤N. Duplicate limiting cosets can be deleted, only decreasing density, and the resulting genuine stock belongs to a bank with fewer labels; a minimum therefore uses only distinct counted cosets. For arbitrary real H this is semialgebraic over the corresponding parameter field; if H is algebraic the optimum is algebraic by real-closed-field quantifier elimination. No computation complexity claim is made. This finite reduction proves the asserted exact mixed optimization model independently of a limiting argument.

## 3. Lower convergence to a genuine mixed strip cover

Consider a sequence κ→∞ with κβ→c and near-minimizing actual finite ellipse stocks. Their densities can be assumed bounded by two (the b-disk grid gives a uniform bounded cover) so D stays bounded away from zero for each n, after passing to a subsequence with fixed n≤N. The estimates of §1 bound D above and the Gauss basis lengths above and the shortest length below. Pass to a subsequence of the actual oriented basis vectors and coset lattice-coordinate offsets in their compact domains. The limit lattice has positive determinant. For each fixed primitive integer coefficient pair its real period vector converges to a nonzero vector. The largest circular phase gap is continuous even if phases collide or wrap: it equals twice the maximum over circle coordinates of nearest circular phase distance, which is continuous in the finite phase list by uniform distance convergence. Hence its true physical row gap converges.

If the limiting primitive vector is nonhorizontal, it is eventually tested by S_β since β→0, so the limiting gap is ≤2. For a horizontal limiting vector the bound Δ_v≤2H_κ yields gap≤2H. Thus the limit actual lattice/coset stock satisfies **every** primitive mixed row condition, and hence covers the mixed strip model. Collapsing duplicate cosets only decreases its physical density below the limit of n/D. Consequently the liminf of actual finite-ellipse densities is at least M_N(H). This compactness lower does not presume the directions of the shortest periods remain fixed or that any individual orientation omitted in the finite family persists in the same lattice basis.

## 4. Upper convergence; real finite horizontal row witnesses at the transition

Choose an actual minimizing mixed strip stock P. Fix any contraction factor λ<1 and use Q=λP. This is a strict open mixed-strip cover: at inversely scaled centers the closed witnesses become strict inside the requested strip width. We show that Q covers **all** finite ellipses of the prescribed palettes for all sufficiently large κ in the sequence.

If not, take a sequence of actual failed centers modulo Q's fixed period lattice (compact fundamental cell) and allowed directions, with c_j→c_* and projective major direction u_j→u_*. If u_* is nonhorizontal, Q has a fixed actual strict width-one strip witness p at c_* and u_*. Its finite ellipse power at the nearby c_j,u_j has transverse term strictly less than one for large j by continuity, and its axial term tends to zero since κ_j→∞ and the point and centers stay bounded. This contradicts failure. If u_* is horizontal but Q's period lattice has no nonzero horizontal vector, its vertical projections are dense; again some actual point lies strictly within transverse distance one, and the same continuity argument applies.

Finally suppose u_* is horizontal and Q has a primitive horizontal period. Its actual horizontal rows have true maximum consecutive gap ≤2λ H; at each c_j choose a nearest actual horizontal row with signed vertical displacement |τ_j|≤λH. For the failed ellipse (whose angle θ_j tends to horizontal), its vertical support halfwidth is

    h_j=sqrt(κ_j² sin²θ_j+cos²θ_j) ≥ H_(κ_j),

since the angle is tested and its projective distance from horizontal at least β_j. As H_(κ_j)→H, the ratio |τ_j|/h_j is at most (1+λ)/2<1 for all sufficiently large j. The actual horizontal chord at that genuine row has halfwidth

    W_j = κ_j/h_j · sqrt(1−τ_j²/h_j²),

by completing the actual quadratic ellipse form at the fixed row. Since h_j/κ_j=sqrt(sin²θ_j+κ_j^-2 cos²θ_j)→0, while the square-root factor stays bounded below by a positive constant, W_j→∞. The row contains an actual arithmetic progression with the fixed horizontal primitive period, so for large j its open chord hits an actual stock point. This contradiction handles the transition directions where a naive fixed open width-one strip witness could fail. It does not assume the tilted ellipse's horizontal chord is centered at c_j; any true row chord interval of growing length suffices.

Therefore Q meets every allowed finite ellipse eventually. Its density is M_N(H)/λ². Let λ↑1 to obtain limsup≤M_N(H), completing (1) for closed/open finite covers. The mixed closed and open infima agree under contraction. No unproved interchange of shape limits or period lattices was needed.

## 5. Sharp Bravais mixed optimum and explicit finite lower

Now N=1. For H≥1 let a feasible period lattice have determinant D and shortest primitive e of length s. If e is nonhorizontal its row gap D/s≤2; Gauss area lower D≥√3 s²/2 then gives D≤8/√3.

If e is horizontal, choose a Gauss basis e,f with horizontal component of f at most s/2 in absolute value and true vertical row spacing t>0. Then D=st, t≤2H, and |f|≥s implies t²≥3s²/4. Also f is nonhorizontal and its strip gap D/|f|≤2 gives

    s²t²≤4|f|²≤4t²+s².

If t≤2, D≤2t²/√3≤8/√3. If t>2 then s≤2t/sqrt(t²−1), hence

    D≤2t²/sqrt(t²−1) ≤ 8H²/sqrt(4H²−1).

The function on the first right side is increasing for t>2 (differentiate, sign t²−2). The latter maximum is at least 8/√3 for H≥1. This proves the determinant upper. Exactly the same lower density bound with H_κ in place of H holds for the actual finite ellipse palette as soon as β<π/6: if e is tested, its gap≤2 and the base bound holds; if e is omitted, its gap≤2H_κ. A Gauss f makes projective angular distance at least π/3 from e, so it cannot lie in the missing arc of total width 2β<π/3. Thus f is tested and the other row bound still applies. The geometry here is true period vectors, not independently assumed row directions.

## 6. Attaining the mixed Bravais bound by an actual staggered rectangle

Take the period lattice with generators

    e=(s,0), f=(s/2,t),
    t=2H, s=2t/sqrt(t²−1).

Its density is sqrt(4H²−1)/(8H²). Its horizontal row period is t=2H as required. Every nonhorizontal primitive v=m e+l f with l≠0 has length at least st/2. Indeed if l is odd, its horizontal component has magnitude≥s/2 and vertical magnitude≥t; the defining relation for s gives sqrt(s²/4+t²)=st/2. If l is even, its vertical component has magnitude≥2t≥st/2 because s≤4 (in fact s≤4/sqrt3). Thus its actual row gap D/|v|≤2 in all such directions; irrational directions again follow by dense projections. This actual lattice achieves the determinant bound, proving (2). At H=1 it is the equilateral triangular base; as H grows it becomes elongated with alternating horizontal half-offset rows. The finite ellipse convergence is exactly §4, not a numerical guess of its shape.

## 7. Independent controls

The exact rational replay tests actual staggered lattices slightly contracted from the displayed algebraic spacing, independently verifies even/odd primitive row inequalities across a large coefficient bank and the determinant/spacing formulas, and constructs actual finite ellipse row-chord points for rational directions both away from and approaching the deleted horizontal angle at the 1/κ scale. It additionally verifies true mixed-cover rows of multi-coset rational stocks and exact finite necessary normal-support relaxations. The proof is the compactness plus real chord argument, not an angular mesh certificate for the universal limit.
