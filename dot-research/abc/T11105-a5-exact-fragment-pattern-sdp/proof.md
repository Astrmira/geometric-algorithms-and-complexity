# Finite fragment-pattern semidefinite programs for the exact A5 transport invariant

The unrestricted proportional A5 value is μ/D(μ), where D is the finite singleton dominated-fair invariant (unrestricted-singleton-dominated-fair-variational-closure.md). This supplement removes the asymptotically growing table sizes from the *definition* of D at every fixed rational μ>1, replacing them by a family of completely explicit finite SDPs. The number of types, grid denominator, and margins are still unbounded in the supremum; no uniform complexity or certified convergence rate for that supremum is claimed.

## 1. Explicit finite SDP

Fix rational μ>1, any finite k positive rational type proportions π_a and positive rational margins m_a with Σπ=1, Σπ_a m_a=μ, and any positive integer grid denominator d with d m_a integral for every a.

A column pattern of type a is a vector of counts c=(c_1,...,c_d)∈Z_+^d satisfying

    Σ_{l=1}^d l c_l = d m_a.

It describes exactly the nonzero entries l/d and their multiplicities in one column; zero entries are ignored. Let C_a be its finite pattern set and E(c)=Σ_l c_l(l/d)² its column energy.

A row pattern is a vector b=(b_{a,l})∈Z_+^{k×d} satisfying

    Σ_{a,l} l b_{a,l} = d.

Let R be this finite pattern set and A_a(b)=Σ_l b_{a,l}(l/d) its type-a row mass, so A(b)≥0 and Σ_a A_a(b)=1.

Variables x_{a,c}≥0 and y_b≥0 describe numbers of such columns/rows PER TOTAL T COLUMNS, and e≥0. The finite optimization maximizes e subject to

    Σ_{c∈C_a} x_{a,c} = π_a                 for every a,
    Σ_{b∈R} y_b = μ,
    Σ_{c∈C_a} x_{a,c} c_l = Σ_{b∈R} y_b b_{a,l}
                                               for every (a,l),  (Slots)
    Σ_{c∈C_a} x_{a,c} E(c) = π_a e          for every a.           (Fair)

Put p_a=π_a m_a, D_π=diag(π), and B=Σ_b y_b A(b)A(b)ᵀ. The sole extra cone constraint is the rational affine matrix inequality

    B−ppᵀ/μ ≼ e (D_π−ππᵀ).                               (SDP)

All coefficients are rational when π,m,μ,d are rational; no square roots are needed in the SDP form. Indeed normalized type covariance is D_π^−1/2(B−ppᵀ/μ)D_π^−1/2, and its upper cap e(I−vvᵀ), v=√π, is exactly the congruent form above. Its lower PSD condition follows automatically by weighted Cauchy since Σy=μ and Σy A=p (the latter from Slots); its constant kernel follows from A·1=1 and B1=p. Variables lie in finite compact simplices, and e is bounded by every column energy cap, so a feasible program attains its optimum. Infeasible choices can simply be omitted.

**Theorem.** For rational μ>1 the supremum over all these finite programs (type counts, rational π,m and allowed d) equals D(μ) EXACTLY.

In particular the original geometric leading constant at rational μ is the reciprocal-scaled supremum of explicit finite rational affine SDPs. This is a rigorous local row/column fragmented-collision optimization reduction, not merely a necessary relaxation. It leaves evaluating the supremum (and a uniform upper approximation scheme) open.

## 2. Every feasible program has true asymptotic table realizations

The only combinatorial issue is whether consistent row and column fragment frequencies can be matched into a genuine matrix without putting two distinct positive fragments in the same row-column cell.

### 2.1. Bounded degree colored-slot matching lemma

Take any finite left/right vertex sets with prescribed slot categories h, with the same total count of each category on both sides. Suppose total slots per vertex ≤Δ, a fixed bound, and every nonempty category has more than 2Δ² slots on each side. (Arbitrarily large replication makes this true in our application.) Then there exists an edge matching of like-category slots with NO repeated vertex pair, even between different categories.

Start with arbitrary independent category matchings, producing a colored bipartite multigraph. If an edge e=(r,c) lies in a vertex pair of multiplicity≥2, let h be its category. At most Δ distinct right neighbors of r currently exist, and all their degrees≤Δ; hence at most Δ² category-h edges end at those neighbors. Similarly at most Δ² category-h edges start at left neighbors of c. Since there are more than 2Δ² edges of category h, choose some e'=(r',c') of that category avoiding both sets. Then neither prospective pair (r,c') nor (r',c) exists in ANY category, and endpoints differ. Swap their right slot matches: replace e,e' by (r,c'),(r',c). Every prescribed vertex category count stays exact. The total duplicate count Σ_pairs(max(multiplicity−1,0)) decreases by at least one, because removing e decreases its pair multiplicity and both new pairs were absent. Finite termination gives a simple matched bipartite graph. The argument is constructive given the slot lists.

For a row/column pattern bank at grid d, Δ can be max(d, max_a d m_a), independent of T. Category is (a,l). Edges are values l/d.

### 2.2. Real program solutions and rational approximation of ONLY the linear pattern polytope

If a feasible solution's x,y are rational, take T large multiple of their denominators, with row count M=μT, column count π_aT of each type, and exactly T x and T y copies of the declared patterns. All slot counts agree by Slots. Replicate further if needed to make every nonempty category count >2Δ². Apply the lemma. Put l/d in the matched cell and zero elsewhere. It is an ACTUAL nonnegative row-one M×T table with exact same per-type column margins m_a, specified row type masses A(b), and specified per-column energies E(c). Its type symmetrization is a genuine fixed-margin table bank. Raw diagonal type averages and type covariance are EXACTLY Fair and SDP.

If x,y are real, approximate them by rational points in the polytope given by their nonnegative count, row/column total, and Slots constraints ONLY. This is a nonempty rational bounded polytope: its vertices rational (a maximal independent tight rational linear subsystem solves them), and convex mixtures of vertices with rational weights dense. There is no need to assert rational density in the spectrahedron itself. Choose approximants approaching the given x,y and take replicated T→∞ large enough for every positive category (even if some approximants introduce tiny positive categories). The matching lemma gives real fixed-margin matrices at each count. Their actual fair type energies tend to the given e and type covariance tends to the feasible SDP matrix; exact dominance and fairness are required only in the defining limit D. Thus every finite program optimum≤D(μ). This direction is not a moment pseudo-realization: all approximating tables are genuinely constructed.

## 3. Reverse: exact grid programs suffice to approximate every true D energy

By the rational-type equivalence of the preceding unrestricted variational theorem, for fixed rational μ it suffices to begin with any attainable finite fixed rational types (π,m) and same fixed-column real row-one table banks at admissible M=μT, T_a=π_aT, fair energy e>0 and type-centered cap≤e in limit. We construct a grid bank (at some fixed d) with *exact* fair limiting energy arbitrarily close to e and cap. Merely rounding arbitrary real tables could violate the cap; the following strict-margin and exact type-energy correction avoids that.

### 3.1. Strict type-cap slack at arbitrarily small energy loss

For each true table V let a_{ja} be row j's type masses and t_a=π_a m_a/μ their fixed positive means. Let t_*=min_a t_a>0. Choose arbitrary small 0<ρ<1 and ρ'=ρ(1−t_*)<ρ. Apply the exact Damp transform already proved in the unrestricted singleton closure:

    V'_{ji} = (1−ρ')V_{ji} + [(ρ'−ρ)a_{ja}+ρ t_a]/T_a,
    i in type a.

The uniform addition is nonnegative (a_{ja}≤1, t_a≥t_*), row sums and column margins unchanged. Type-centered covariance is multiplied by (1−ρ)^2, because row-type deviations are so scaled; raw per-column diagonal energies are at least (1−ρ')² times previous energies. Consequently

    limsup type upper ≤ U=(1−ρ)^2 e,
    liminf every type diagonal ≥ L=(1−ρ')² e > U.

For one type the type covariance is zero; the same lower bound and strict choice still works. Let e_*=(U+L)/2. It tends to e as ρ↓0 and leaves strict gap to both bounds.

### 3.2. Simultaneous exact grid rounding of every entry AND every row-type sum

Choose d large multiple of all margin denominators. For each real row-one table V', scale by d and build a flow network:
- source to each row j has fixed integer amount d;
- row j to its type-a subnode (j,a) has lower floor(d a'_{ja}), upper ceil(d a'_{ja});
- (j,a) to each column i of type a has lower floor(d V'_{ji}), upper ceil(d V'_{ji});
- each column i to sink has fixed integer amount d m_a.

The actual scaled table gives a feasible real flow. All lower/upper capacities are integers; subtract lower bounds and use the standard integral max-flow construction for remaining integer capacities and supplies/demands (or total unimodularity of a directed incidence matrix). Hence a feasible INTEGER flow exists. Divide by d. The rounded true table V'' has every row sum1 and fixed original margins, every cell on the grid, and simultaneously every cell and row-type sum differs from its predecessor by at most 1/d. This holds even if many tiny dense entries round to zero: no sparsity assumption.

For type a, the total squared-entry energy difference is at most

    Σ_{i∈a,j} |V''²_ji−V'²_ji|
      ≤ (1/d) Σ_{i∈a,j}(V''_ji+V'_ji) = 2T_a m_a/d.

Thus per-column type diagonal energy error ≤2m_a/d. For type aggregate Gram entry ab, use |A''_a A''_b−A'_a A'_b|≤(A''_b+A'_a)/d; summing rows gives error ≤(T_b m_b+T_a m_a)/d. Divide by √(T_a T_b)=Θ(T) to bound each normalized type-covariance entry by O(1/d), fixed type constants. The center term is EXACTLY unchanged by fixed margins. Therefore choosing d sufficiently large (fixed) relative to the finite type constants and strict gap L−U, and then T large, preserves

    every actual rounded type-average diagonal > e_*,
    type-covariance cap < e_* on its nonzero contrast subspace.

We can work with bank averages; each individual table is rounded by a genuine feasible integer flow. No assumption that independently rounding entries preserves margins or type sums is made.

### 3.3. Sparse-unit grid alternative at FIXED row-type masses

For any one of the rounded real grid tables V'', consider its type-a submatrix alone. Its integer row degrees are d times the row-type masses (≤d), its integer column degrees are d m_a (fixed), and totals agree, of order T because π_a,m_a>0 fixed. We can construct a 0–1 matrix with these SAME integer row and column degrees: use the single-category slot matching lemma of Section2, with max degree Δ=max(d,d m_a) and total slots Θ(T)>2Δ² for large T. Divide by d. This gives a genuine alternative type submatrix with every positive value exactly 1/d, identical row-type sums and exact original column margins. Its total squared energy per column is exactly m_a/d (or at most this if additional zero unit entries; the constructed simple graph gives equality). In particular this is <e_* for d sufficiently large.

For each type independently, replace its rounded submatrix by that low-energy alternative with a chosen probability t_a∈[0,1], leaving other types intact. Every resulting full table is still nonnegative row-one, on the SAME grid and fixed margins, since each chosen submatrix has the identical row-type amounts of its original. The entire bank's type-aggregate covariance is EXACTLY unchanged for every choice. Let D_a be the original bank-average type diagonal (>e_*). Its new type-average diagonal varies linearly between D_a and m_a/d, so take

    t_a = (D_a−e_*)/(D_a−m_a/d)

to make it exactly e_*. These are genuine real mixture weights; rationality of weights is not needed. Independent choices over finitely many types define a finite mixture per original table; for general distributions it is the same conditional construction. Type-symmetrization leaves fixed margins and aggregate moments unchanged. Thus we have actual grid table banks with the SAME fixed type counts/margins, EXACT common diagonal e_* at all sufficiently large T, and type covariance dominated by e_* in the limit (strictly within the contrast subspace by chosen gap).

### 3.4. Extract the finite pattern program

Every grid table now has actual integer column patterns and row patterns of Section1. Average their normalized pattern frequencies over the true table bank. They satisfy all linear count, Slots and Fair equalities exactly (e_* fixed). Since their finite pattern variables lie in compact count simplices, take a convergent subsequence. The raw type moments are linear in row frequencies, so in the limit the dominance inequality of Section1 holds. Thus the finite SDP at these exact π,m,d has a feasible solution with energy e_*. Since ρ can tend to zero and d increase accordingly, supremum of the programs≥the original e, hence ≥D(μ). Together with Section2 this proves equality.

The exact grid correction is important: we do not require positive rational feasible matrix inequalities through arbitrary componentwise rounding; actual rounded tables are corrected by same-row-type-mass alternatives after creating strict spectral slack first.

## 4. What follows, and what remains genuinely open

- For each FIXED rational type/margin/grid choice the program is finite with rational linear data and rational affine PSD constraint: a standard explicit SDP over row counts and column fragment counts. Its feasibility at a proposed energy can be decided in principle as a finite real semialgebraic problem, or checked with an exact rational feasible certificate when available. It requires no growing-dimensional geometric coordinates.
- Arbitrary true A5 cost near optimum can be approached by such finite fragment certificates, using the already-proved unrestricted variational closure, colored-slot realization and physical score transfer.
- The historical weighted invariant reduces to these unweighted programs by the weighted-elimination theorem. Neither irregular groups nor noninteger weights are necessary variables.
- There is no claim of a priori bounded number of types, grid resolution, or polynomial time as μ varies; the countable supremum's exact evaluation and effective two-sided approximation remain real open questions. The earlier strict rational counterexamples remain valid lower certificates for D, not claims of optimum.
- This proof treats rational μ exactly. The real-limit transport invariant itself was already proved exact for arbitrary real μ>1; extending the grid-program formulation to irrational means can be handled by a separate ratio-limit continuity theorem, but is not asserted here.