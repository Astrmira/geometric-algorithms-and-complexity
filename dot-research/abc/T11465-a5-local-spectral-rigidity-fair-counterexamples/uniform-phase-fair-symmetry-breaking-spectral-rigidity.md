# Fair-only symmetry breaking versus spectral rigidity at inverse reciprocal-complement phases

This is a structural contrast after the unrestricted exact phases m/(m+1). Neither its fair-only examples nor its spectral local stability theorem claim a new unrestricted D(μ) value at the inverse phases. In particular, the examples deliberately FAIL the covariance condition.

## 1. The natural uniform transport architecture

Fix integers n,m≥2. Write b=1/(nm+1), a=m b, so n a+b=1. The uniform Euclidean construction at residual margin a has each residual row consisting of n unsplit pieces a plus one residual b, and each split column receives m residual pieces b. Unsplit columns have density 1−b; split columns have density b; residual rows have density a. Its common averaged energy is

    E0=a K,  K=n a²+b²=a(1−b)+b²,
    E(q+a)=q+E0.

We study arbitrary finite positive type weights π_i summing to one, fixed real deviation labels d_i satisfying Σπ_i d_i=0 and V=Σπ_i d_i²>0. Residual column margin of type i is r_i=a+x d_i, with x sufficiently small. A full column has margin q+r_i and q pure unit entries. Each residual column is either unsplit (one piece r_i) or split (exactly m pieces). Each residual row has exactly n unsplit pieces, and one split-column piece. No restriction on which labels its n large pieces have, how they are correlated, or the types of the m rows assigned to one split column. The mixture of these patterns may even change with x. This is a natural uniform-Euclidean architecture, not a structural characterization of all possible D tables.

Let X_i be the number of split columns of type i divided by T (total columns). Then ΣX_i=b and the residual row density is m b=a. For a split column, let L be the sum of the n deviation labels of the unsplit entries on one of its contributing rows. Its small piece is b−x L by the row-one sum. The split-column sum requires

    Σ over its m contributing rows L = −d_i

whenever x≠0. This also defines the limiting composition at x=0 for any perturbing family.

For each type i let V_i be the mean of Σ L² over its split columns; bounded uniformly by m n² max_i |d_i|². Its split-column mean energy is therefore

    m b²+2b d_i x+V_i x².

Set S0=a(a−b)>0 and

    Δ_i(x) = r_i² − [m b²+2b d_i x+V_i x²]
            = S0+2(a−b)d_i x+(d_i²−V_i)x².

For all sufficiently small |x| these are positive uniformly in every possible pattern mixture.

## 2. Exact fair energy equation and Taylor coefficient

If e denotes common residual type-average energy, exact fairness yields

    X_i/π_i = (r_i²−e)/Δ_i.

Summing X_i=b determines it exactly,

    e = [Σ_i π_i r_i²/Δ_i − b] / [Σ_i π_i/Δ_i].           (Fair)

At x=0, e=E0=a²−b S0 and X_i=π_i b. For small x, the expansion of Fair is uniform over every bounded V_i, including V_i depending on x. There is no derivative of V_i needed: apply the Taylor expansion with its actual bounded value at each x. The mean-zero condition gives e'(0)=0 in this expansion, and

    e = E0 + t x² + O(|x|³),
    t = (−3+3b−4b/m) V + b Σ_i π_i V_i.                 (Coefficient)

For completeness, substitute e=E0+t x², expand the fraction in the fairness identity through x², and the split fraction is

    X_i/π_i =
      b + 2(a−b(a−b))d_i x/S0
        + [(1−b)d_i²+b V_i−t
           −4(a−b)(a−b(a−b))d_i²/S0] x²/S0
        + O(|x|³).

The weighted linear term vanishes; weighted quadratic term must vanish since ΣX_i=b. Use b/a=1/m and S0=a(a−b) to obtain Coefficient. This justifies also X_i=π_i b+O(|x|), so every fixed positive type has positive split density for small perturbations.

## 3. True spectral local rigidity for every finite number of types

For a genuine dominated-fair table, recall the necessary type-projected covariance cap: with y_{r,i} the total type-i mass in full row r, μ_i=q+r_i, μ=q+a and common full energy q+e,

    (1/T) Σ_rows (Σ_i d_i y_{r,i})²
       − (Σ_i π_i μ_i d_i)²/μ
       ≤ (q+e) Σ_i π_i d_i².                           (PSD)

This follows from the Loewner inequality of the weighted type-aggregated centered Gram matrix by testing the deviation vector with type weights. It is necessary for the actual geometric invariant. It is NOT a consequence of fairness alone.

Let D be the deviation label of the split column of a uniformly random residual row, and L its n-large-fragment deviation sum as above. Each split column has exactly m such rows. The law of D is X_i/b; conditional mean relation is E[L|D=d_i]=−d_i/m even if there are multiple compositions of the m rows. Thus

    E[D²]=V+O(|x|),
    E[L D]=−E[D²]/m,
    E[L²]=(1/m) Σ_i (X_i/b) V_i.

These are exact except for the explicitly bounded substitution of X_i by π_i b.

The q pure rows per column contribute qV exactly on the left in PSD. The centered mean term is x² V²/μ since Σ_i π_i μ_i d_i=x V, of order x². For each residual row the weighted deviation score is

    Σ_{large fragments} (a+x d_i)d_i
       + (b−x L)D = a L+b D+O(|x|),

uniformly over finite labels. Residual row density is a. Using e=E0+O(x²), PSD therefore forces

    E[(a L+b D)²] ≤ K V + O(|x|).

But a/m=b and E[L D]=−E[D²]/m, hence

    E[(a L+bD)²] = a² E[L²] − b² E[D²].

Consequently

    E[L²] ≤ (K+b²)V/a²+O(|x|).

The variance term of Coefficient obeys

    b Σ_i π_i V_i = a E[L²]+O(|x|).

Insert the inequality and K=n a²+b², n a=1−b:

    t ≤ [−3+3b−4b/m+(K+b²)/a]V+O(|x|)
      = −2(1−b+b/m)V+O(|x|).

The coefficient is strictly negative for V>0. In particular there exists ε>0 (depending on fixed finite labels and weights) such that EVERY nonzero |x|<ε, for EVERY pattern mixture in this architecture satisfying both true fairness and PSD, has e<E0. This covers arbitrary variation of the finite pattern mixture with x; the remainder bound is uniform because labels, n,m, and positive weights are fixed. Any finite-type limiting table with this architecture and exact limiting constraints inherits the same conclusion.

This is local spectral rigidity for the genuine Euclidean architecture at all n,m, not an unrestricted proof that D=E. Additional fragmentation patterns outside the architecture are not excluded.

## 4. Fair-only symmetry breaking for every n≥4,m=2

There is an infinite family where the very same architecture strictly beats Euclidean energy if one drops PSD. Fix m=2,n≥4:

    b=1/(2n+1), a=2b,
    π_L=p=n b, π_H=1−p,
    d_L=−c=−(1−p)/p, d_H=1.

Write r_L=a−c x, r_H=a+x. Construct each split column from two residual rows. Each row has n unsplit pieces and one small piece; denote by k the number of its low-labelled unsplit pieces. Its small piece is b+j(k)x, with

    j(k)=k/p−n.

For each high split column use two rows with k=0,n. For each low split column use two rows with k=0,n−1. The sums of their j's are exactly d_H and d_L, respectively: j(0)=−n, j(n)=n+1, j(n−1)=n−1−1/n, d_L=−1−1/n. Thus the actual split-column margins are correct. All fragments are positive for x sufficiently near zero.

There is no hidden row/column supply constraint. The total number of low unsplit entries generated by split groups per T columns is

    (n−1)X_L+n X_H = n b−X_L = π_L−X_L;

the high count is likewise π_H−X_H. Assign every such occurrence to its own unique unsplit column of that label. Each two-row group contributes its two small entries to its own split column. For rational x, fair formula Fair gives rational X_i; choose T a common multiple of denominators and all counts are exact integers. This produces a true finite real nonnegative row-one table - no graph matching relaxation.

Here the two exact V_i equal the sums of j(k)² in their split patterns, and

    π_L V_L+π_H V_H = (2n³+n+1)/n.

Since Var(d)=c=(n+1)/n, Coefficient becomes

    t = (2n³−6n²−7n−1)/(n(2n+1)) >0.

For every integer n≥4 its numerator, substituting n=4+s, equals 2s³+18s²+41s+3>0; hence all sufficiently small nonzero rational x give e>E0. Both X_i remain strictly between zero and π_i by continuity from X_i=π_i b. This is an exact fair-only theorem, and after adding q pure rows the full energy q+e remains strictly above q+E0 for any q≥0.

By the local spectral rigidity theorem, all these improving tables must violate PSD for sufficiently small perturbations. Equivalently the second-order positive coefficient forces the center-pattern variance to exceed the spectral cap. Thus unlike m/(m+1), at these inverse phases an extension of the earlier pure or full fragment-price dual using ONLY fairness and row/column constraints is mathematically impossible. Any unrestricted upper establishing the Euclidean value here must genuinely exploit covariance or another condition absent from the fair-only relaxation.

## 5. Fully explicit finite witness n=4,m=2

Take x=1/360, a=2/9, b=1/9, π_L=4/9, π_H=5/9. Then

    r_L=7/32,  r_H=9/40,
    X_L=19/840, X_H=223/2520,
    E0=34/729, e=653/14000,
    e−E0=37/10206000>0.

Using T=2520 yields 1120 low columns of which 57 split, and 1400 high columns of which 223 split. Exactly 560 residual rows each consist of four unsplit entries and one small entry. Low split groups have low-unsplit counts 0,3 and small pieces 1/10,19/160 (sum 7/32). High groups have counts 0,4, small pieces 1/10,1/8 (sum 9/40). The low unsplit supply is 3*57+4*223=1063 exactly, matching 1120−57; high supply is also exact. Add qT unit rows if desired. Each type has exactly average residual energy 653/14000. By independently symmetrizing within each type, this is a fully legitimate fair-only type bank; it does not satisfy dominated covariance.

To exhibit its PSD failure without a numerical matrix eigensolver, the raw cross-type mass per column is

    C = 1973/126000.

The necessary two-type dominated covariance cross inequality requires

    C ≥ π_L π_H[(q+r_L)(q+r_H)/(q+a) − q − e].

The right side is nondecreasing in q≥0: using deviations r_L=a−c x, r_H=a+x it equals π_Lπ_H[a+(1−c)x−c x²/(q+a)−e]. Its value at q=0 is 78329/1814400, strictly greater than C by 249589/9072000. Hence the true PSD cap fails for EVERY integer translation q≥0, in particular all relevant geometric μ=q+2/9>1.

This exact table shows why the new full fair-only dual cannot be naively transported through reciprocal arithmetic. The PSD condition is a true structural separator in the mathematical model, not an expendable proof artifact. Whether the unrestricted geometric D(μ) is uniform-optimal at any of these new inverse phases remains open.