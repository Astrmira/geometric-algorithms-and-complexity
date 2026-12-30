# Actual growing-budget thin rotating ellipse optimum via convex residues

Let ρ_N(a,b) be the infimal physical density of a stock which is a union of at most N distinct cosets of a full-rank planar period lattice and hits every translated and rotated ellipse of semiaxes a≥b>0. Let κ=a/b. Then for any joint limiting regime

    N →∞,        κ/(N log N) →∞,

we have the exact actual finite-ellipse limit

    **N b² ρ_N(a,b) → √3/8.**                      (1)

Both open and closed infima obey (1). This strengthens the earlier growing-budget consequence that required N=o(√κ), and is a genuinely finite major-radius result, not an interchange with the infinite-strip model. The argument uses a true triangular lattice, a primary finite-field line with a short-direction exclusion, convexity of literal ellipses to force distinct congruence residues for every missed range, and a finite trace-space hitting argument. It does not settle the unrestricted full-rotation thin density (which involves N potentially comparable to κ); the explicit logarithmic separation in (1) is essential to the provided proof.

## 1. Lower and genuine lattice supplies inside thin ellipses

Normalize b=1. A stock with n≤N cosets of period covolume D has shortest primitive period e of length X, whose normal row period is D/X. Cover of every actual ellipse along e implies every row gap≤2, hence D/(nX)≤2. Gauss reduction gives D≥√3 X²/2. Thus density≥√3/(8n)≥√3/(8N). This is the matching lower for **finite ellipses of every aspect**, not merely strips.

For the reverse direction take the true equilateral triangular lattice Λ0 with side ℓ=4/√3 and covolume D0=8/√3, whose actual row periods are all≤2. The previously proved elementary bounded strip-witness lemma supplies, at every real center and orientation, an actual lattice point of transverse displacement ≤1 and Euclidean displacement norm squared ≤D0²+2=70/3<25. Its proof chooses a primitive vector from the Minkowski rectangle, the nearest genuine parallel row, and an actual progression point within one period whose signed axial contribution opposes the transverse error. There is therefore a uniform witness of norm <5, in every real direction. Contract this lattice by λ=sqrt(1−η²), 0<η≤1/2, creating Λ=λΛ0 with shortest separation λℓ≥2 and covolume λ²D0. For it the witness has true transverse displacement ≤λ and norm <5λ≤5.

Consider an actual open ellipse semiaxes κ0,1, center c and unit major-axis direction u. Suppose κ0η≥22. Query the preceding lattice strip-witness property at all centers c+11j u with integer j and |11j|≤κ0η/2. Any resulting lattice point has transverse displacement ≤λ, and its axial displacement from c is at most κ0η/2+5≤3κ0η/4 because κ0η≥20. Its actual ellipse power is at most λ²+9η²/16=1−7η²/16<1. The witnesses attached to these query centers are all **distinct physical lattice points**: their centers are spaced at least 11, while each witness lies in its own radius-five neighborhood, which is disjoint from the others. There are 2 floor(κ0η/22)+1≥κ0η/22 of them. Thus every actual ellipse (including the open convention) contains at least

    K=κ0η/22                                         (2)

points of the original contracted lattice. This is a geometric point count uniform in all real directions and centers, not an average lattice area estimate.

## 2. Primary finite-field line and the exact convexity/residue implication

Fix a large prime p. Write vectors of Λ in its actual rescaled basis e,f. Choose a projective line W⊂F_p² avoiding the reductions of all nonzero coefficient pairs |m|,|l|≤floor(√p/3). Exactly as in the strip-asymptote proof, there are fewer than p+1 forbidden directions, since their number ≤4p/9+4√p/3<p for p≥7. The actual metric norm is (λℓ)²(m²+ml+l²)≥λ²(8/3)(m²+l²). Hence any nonzero lattice vector v of physical length ≤λ√p/2 has coefficient pair in this excluded short box, nonzero reduction mod p, and reduction outside W. Choose a nonzero representative w of W in Λ. Take the primary stock

    P0 = pΛ + { j w : 0≤j<p },

which has exactly p actual cosets of pΛ, whose coefficient residues are precisely the full projective line W including zero.

Let κ0=pL with L≥1. Require L≤p^(1/4) (a slightly larger O(p^(1/4)) bound also works for large p) and p large enough that 2L≤λ√p/2. Consider any real open ellipse E of semiaxes κ0,1 which misses P0. We claim that all the actual points in Λ∩E have distinct residues modulo pΛ.

Suppose two distinct such points x,y are congruent. Then y−x=p v for a nonzero actual lattice vector v, with |v|≤2κ0/p=2L≤λ√p/2. The reduction of v is consequently nonzero and outside W. Every point x+j v, j=0,...,p−1, is a genuine lattice point on the segment [x,y]. It belongs to E by convexity of the open ellipse. Its residues mod pΛ trace an affine line of direction v in F_p². Since this direction is not W, the affine line meets W at exactly one residue (solve the single linear equation, or use that two distinct 1D directions span the 2D field plane). The corresponding **actual** intermediate lattice point belongs to P0, contradiction. This uses convexity of the actual Euclidean ellipse, not a projected line membership surrogate. It even holds for arbitrary convex ranges of the same diameter bound. The same reasoning would hold for closed ellipses; here we use open ones to get strict coverage.

Consequently each missed ellipse contains at least K *distinct* congruence residues in F_p², by the actual multiplicity count (2). None of these residues is in W. This is what permits an o(p)-size geometric residue supplement without needing finite-angle shear interpolation or a universal bounded-strip witness in the enlarged fine lattice.

## 3. Finite actual trace space and deterministic supplement

It suffices to cover centers in a fundamental parallelogram of the genuine period pΛ. Its two sides have lengths pλℓ<3p, so each such center has Euclidean norm <6p (choose its corner at origin). Every ellipse of semimajor κ0 is contained in a Euclidean disk of radius κ0 about its center. Thus all possibly contained lattice points lie in radius R=6p+κ0. The lattice shortest separation is ≥2, so disjoint open unit disks about its points in that radius lie in radius R+1. An ordinary area comparison bounds their number M≤(R+1)². For κ0≤p^(5/4), this is ≤64 p^(5/2) (using R+1≤8p^(5/4) for p≥1).

The number of distinct traces of these M actual points by any open ellipse is bounded by (M+1)^6. Here is the elementary lift argument so the finite trace reduction has no unproved regularity assumption. The ellipse inequality is a linear inequality in six conic coefficients on the lifted vector (x²,xy,y²,x,y,1). On a finite stock, an open trace can be represented by *strict* signs of such a linear form: if any boundary points occur, perturb its constant term slightly positively so they remain excluded and all strictly included points remain included (choose smaller than the minimum nonzero margin where one exists). The same holds for a closed trace by a small negative perturbation. Hence all possible traces are among strict sign regions of the M hyperplanes in R^6 of coefficients, at most sum_(j=0)^6 binom(M,j) ≤(M+1)^6. The hyperplane region bound follows by induction: a new hyperplane creates at most the number of regions cut on itself by the previous hyperplanes, a dimension-one-lower arrangement; degeneracies reduce the count. We are bounding the actual ellipse traces by a larger conic coefficient arrangement, not using arbitrary sign patterns as fake geometric ranges.

Each actual missed open-ellipse trace projects to a genuine subset of F_p² of size≥K, by §2. Their distinct residue sets therefore form a finite universe of at most T=(M+1)^6 such requirements, all disjoint from W. Use the deterministic incidence greedy argument: if U requirements remain unhit, total incidence with p² residues is at least K U, so some residue hits ≥K U/p². Select it and repeat; unhit count decays by factor at most 1−K/p² at each selection (if there are any missed ranges, K≤p²). At most

    s ≤ ceil[(p²/K)(ln T+1)]
      ≤ ceil[ 1342 p ln p/(Lη) ]                   (3)

supplement residues suffice for p≥2. The explicit last constant uses K=pLη/22, M≤64p^(5/2), ln T≤6ln(65p^(5/2))≤60ln p for p≥2, and ln T+1≤61 ln p for p≥3, which is our scope. If there are no missed ranges no supplement is needed. Each greedily selected residue hits at least one previously unhit actual residue trace, and so lies outside W and is new. Select any actual representative of each in Λ and add its pΛ-coset to P0. The resulting stock has at most p+s distinct actual cosets, and meets every open ellipse of semiaxes κ0,1 centered anywhere; center representatives outside the cell are handled by the actual period translation. It therefore meets all ellipses of semiaxes κ,1 with κ≥κ0 by containment of the smaller ellipse at the same center/direction. Its true physical density is no more than (p+s)/(p²λ²D0).

This is an existence/finite exact combinatorial construction; it does not assert efficient enumeration of all conic traces, and the coarse polynomial trace count is only used logarithmically. The physical convexity argument is crucial, as simply counting lattice points would not give a residue hit bound in the presence of repeated period images.

## 4. Fit the actual budget N and take the limit

Let κ and N tend as in (1), and put R=κ/(N ln N)→∞. Define

    L_N = min{ sqrt(R) ln N, (N/2)^(1/4) },
    η_N = sqrt(ln N/L_N),   λ_N=sqrt(1−η_N²).

Both terms in L_N/ln N tend to infinity, so η_N→0 and λ_N→1. For large N, L_N≥1 and N L_N≤κ (sqrt R≤R). Choose a prime p≤N/(1+1500η_N) with p/N→1, for example the largest prime below that threshold; the standard relative prime-gap consequence of the prime number theorem supplies this choice. This is a use only of prime existence asymptotically near a positive real value, not an algorithmic number-theory claim. For large N we have p≥N/2, so L_N≤p^(1/4), κ0=p L_N≤κ, κ0η_N→∞, and 2L_N≤λ_N√p/2. Thus §§1–3 apply. From (3) and ln p≤ln N,

    s≤ceil(1342 p η_N) ≤1500 p η_N

for sufficiently large N (pη_N→∞ follows from L_N≤(N/2)^(1/4)). Therefore the actual number p+s≤N, and its density is at most N/(p² λ_N² D0). Multiplying by N and using the selected prime ratio and λ_N→1 gives

    limsup Nρ_N(κ,1) ≤ 1/D0=√3/8.

Combined with the geometric lower in §1 this proves (1). The constructed stock covers the **open** finite target shapes; hence the same limit holds for closed shapes, and rescaling recovers the factor b². The classical prime number theorem is used for the full budget N here (unlike the preceding infinite-strip constant, whose full limit was obtained by an elementary CRT amplification). A subsequential prime-budget version follows directly without it.

## 5. Exact independent controls

The replay uses actual triangular lattice coordinates with the exact Gram form scaled by λ and exact integer ellipse power inequalities on those real points. It checks finite-field convex interpolation of repeated residues, many physical open ellipse traces along genuine short degenerate directions (which actually miss the primary stock), distinct-residue counting and reconstruction, strict boundary sign perturbations, and a greedy supplement for a finite bank of genuine missed ellipse traces. These finite controls do not claim to approximate the asymptotic multiplier in small samples or substitute for the analytic all-real trace-count argument.
