# Exact scalar pure-row purification and spectral integer translation in A5

This supplement proves a strong unconditional *scalar* purification theorem for arbitrary nonuniform transport margins, and an exact integer-translation law for the stricter spectrally dominated-fair invariant. It deliberately separates a new broader purity conjecture (pure-row-spectral-purification-conjecture.md) from proved results. In particular scalar total collision-energy improvement does NOT by itself preserve fair diagonals or the type PSD cap.

## 1. Scalar purification for arbitrary column margins, all powers p≥2

Let V be any nonnegative M×T real row-one table, with any fixed nonnegative column margins m_i, sum m_i=M. Call a row PURE in column i if its only nonzero entry is 1 there. For a fixed p≥2 consider the unweighted energy

    E_p(V)=Σ_{j,i} V_{ji}^p.

**Theorem.** Every table with fewer than floor(m_i) pure rows in some column i can be transformed into another genuine table with the SAME row and column margins and STRICTLY higher E_p, without disturbing any already pure row. Repetition yields a table with exactly floor(m_i) pure rows in EVERY column. Consequently every global maximizer has this property. More generally the proof works for any strictly convex C² energy f on [0,1] with nondecreasing second derivative, after subtracting irrelevant affine terms so f(0)=f'(0)=0. For nonstrict convexity of this curvature class it gives nondecreasing energy.

This is not restricted to the historical uniform transportation theorem, and does not require integer or rational margins.

### 1.1. Exact pure-row transfer

Suppose column i currently has p_i<floor(m_i) pure rows. Remove all existing pure rows from consideration (they remain intact). In the remaining rows its total mass is m_i−p_i≥1. Choose one remaining row r where its entry x is maximal in that column. Necessarily x<1 because no remaining row is pure. Write d=1−x>0 and let y_j≤x be the column-i entries in all other remaining rows. Their total≥d. Choose numbers 0≤t_j≤y_j, sum t_j=d, which is possible by a greedy allocation.

Set entry (r,i) to 1 and reduce each other row's column-i entry by t_j. The removed other-column entries of row r are z_k≥0 (k≠i), Σ z_k=d. Redistribute them into the other remaining rows, choosing a nonnegative matrix of allocations a_{jk} with row sums t_j and column sums z_k. Such an allocation always exists because both total supplies/demands equal d (ordinary greedy transportation). Add these allocations to their respective original entries; set row r's other entries to zero.

Every genuine row sum remains one, column margins unchanged, every entry nonnegative (therefore automatically≤1), all previous pure rows untouched. Row r is now pure in i. No earlier pure row can be lost since only nonpure rows participated.

For the square energy the gain in column i alone is

    1−x² + Σ_j[(y_j−t_j)²−y_j²]
      = 1−x²−2Σ y_j t_j+Σ t_j²
      ≥ 1−x²−2x d+Σt_j²
      = d²+Σ t_j².

Other columns lose the squared energies Σ z_k²≤d² in row r, but all their additions to other rows are nonnegative and can only increase squared energy. Thus the whole energy strictly increases by at least Σt_j²>0. This argument uses the actual largest entry x in the still-nonpure rows, not one assumed already near one.

For the general curvature class, f'(t) is nondecreasing and f is nondecreasing. The loss in other column-i entries is bounded above by f'(x)Σt_j=f'(x)d, strictly if f strictly convex and positive total moved mass. Its gain is therefore at least

    f(x+d)−f(x)−d f'(x)
      = ∫_0^d (d−s) f''(x+s) ds
      ≥ ∫_0^d(d−s) f''(s) ds
      = f(d),

by nondecreasing curvature. The removed other-column energy Σ f(z_k)≤f(d) by convexity with f(0)=0 (superadditivity over nonnegative pieces of total d). All their additions increase f. Thus nondecreasing global energy, strict under strict convexity. Powers f(t)=t^p for p≥2 have exactly this curvature property, including p=2; no assumption about powers below 2 is proved.

### 1.2. Termination and exact scalar reduction

Each transfer creates at least one new pure row and removes none, so finite repetition terminates within M operations. A column cannot have more than floor(m_i) pure rows because its total mass is fixed. If any column is still deficient, the transfer applies; hence all attain exactly this count.

Extract all these pure rows. The residual row count is precisely

    R=M−Σ_i floor(m_i),

and residual column margins r_i={m_i}∈[0,1) (columns with r_i=0 may be removed). Thus the true maximum of unweighted power energy p≥2 is

    max E_p(V) = Σ_i floor(m_i) + max E_p(residual R×T row-one table with margins r_i).

This integer purification is an exact first reduction for ANY nonuniform margins; it does not say the residual maximum has a single simultaneous majorization order or an elementary closed form. The uniform Euclidean theorem is a further special structure.

Also the transformation need not preserve individual column energies or the type covariance PSD order: moving a fragment may reduce some other column's energy, and purifying rows changes cross-type overlaps. For example four rows all (1/2,1/2) have margins (2,2) and centered covariance zero, but fully purified rows have nonzero centered contrast eigenvalue 2. Thus scalar purification cannot simply be promoted to the fair spectral invariant without substantial new reasoning.

## 2. Exact integer translation of type covariance deficits

Retain the finite singleton dominated-fair invariant. For a true row-one table bank with type fractions π_a, margins m_a, mean μ, common raw diagonal energy e (or their limiting values), write the type-row Gram PER TOTAL COLUMN COUNT as

    B_ab = (1/T) Σ_rows A_a A_b,
    p_a=π_a m_a,
    w_a=π_a(m_a−μ),       Σ w_a=0.

The isotropic comparison and its covariance deficit matrix are

    B_iso = ppᵀ/μ + e(D_π−ππᵀ),
    F=B_iso−B.

The exact type spectral domination is equivalent to F≽0. Raw B is the bank average; the expression is also valid for limiting finite type moments.

### 2.1. Add pure rows and derive the rank-one penalty exactly

For any integer j≥0 append j new pure rows for EVERY column in every table. All real rows/columns valid, type proportions fixed. New margins m_i'=m_i+j, μ'=μ+j, common raw energy e'=e+j, type raw Gram B'=B+j D_π. The new type total p'=p+jπ=(μ+j)π+w. Since p=μπ+w, expand

    p'p'ᵀ/μ'−ppᵀ/μ=jππᵀ+(1/μ'−1/μ) wwᵀ.

It follows EXACTLY

    F'=F−(1/μ−1/μ') wwᵀ.                              (Translation)

The same identity per finite stock without dividing by T uses counts n_a, total rows M, w_a=n_a(m_a−M/T), and coefficient (1/M−1/M').

This is a rank-one loss of type domination due to changed centering, not a presumed preservation. In particular if F≽0, upward integer translation remains dominated iff

    F−t wwᵀ≽0,  t=1/μ−1/(μ+j).

For w=0 it is automatic. For t>0 and w nonzero, it is equivalent to both w∈range(F) and

    t wᵀ F^+ w ≤1,

where F^+ is the Moore-Penrose inverse. Necessity of the range condition follows by testing a null vector not orthogonal to w. On the range, Cauchy in the PSD quadratic inner product gives (wᵀx)^2≤(wᵀF^+w)(xᵀF x), with equality attained in direction F^+w; this proves equivalence. Thus all upward integer translations are simultaneously valid precisely when F≽wwᵀ/μ (take j→∞, with sufficient monotonicity).

### 2.2. Remove existing pure rows

Conversely if every actual table contains at least j pure rows per column, removing exactly j such rows per column is a genuine operation (no two columns share a pure row). The new μ' = μ−j, margins m_i' = m_i−j, fair energy e' = e−j, and undoing Translation gives

    F' = F+(1/μ'−1/μ) wwᵀ ≽0

whenever F≽0 and μ'>0. Thus genuine downward integer removal always PRESERVES spectral domination, provided the required pure rows actually exist and remaining type margins/energies have their legitimate positive values.

For a fixed a∈(0,1), define P_q(a), q≥1 integer, to be the supremum residual fair energy e−q in the following explicit legitimate restricted class at μ=q+a:
- all limiting type margins lie in [q,q+1] (with positive residual when e>q), with actual margins in this range or converging to endpoints as admissible;
- each actual table contains at least q pure rows per column;
- otherwise full same-margins finite-type fair energy and type PSD dominance.

Then for all q2>q1≥1,

    P_q2(a) ≤ P_q1(a).

Indeed remove q2−q1 actual pure rows per column. New margins and count ratio lie in the required q1 range, residual energy unchanged, and type PSD deficit gains the positive rank-one term by the exact law. Uniform pure-row Euclidean tables are legitimate in this class; type symmetry with one margin makes covariance automatically dominated in the limit. Thus

    a³ E(1/a) ≤ P_q(a) ≤ a²,

and P_q(a) decreases to a limit as q→∞. No equality of this restricted class with the full D(q+a) is asserted. This makes the stronger purity conjecture highly testable: it predicts monotonic integer-level residual D(q+a)−q for the real unrestricted geometric invariant.

An equivalent residual moment form exposes the mean-variance penalty. Write m=q+r, μ=q+a, e=q+e_r, s=π r, w=s−aπ, residual type Gram B_res=B−q Dπ, with the residual row mass aT. Then Translation algebra gives exact feasibility condition

    B_res−ssᵀ/a + [q/(a(q+a))] wwᵀ
      ≼ e_r(Dπ−ππᵀ).

The rank-one penalty coefficient increases from q/(a(q+a)) to 1/a with q, explaining the proved monotonicity of this particular natural pure-row architecture.

## 3. Genuine nonuniform advantage survives EVERY integer level at fractional ratio 3/5

Use the exact stronger four-table certificate previously frozen in fair-type-free-stronger-margin-counterexample.md. It has T=5, M=8, types α,β,γ of counts n=(2,1,2), margins (47,48,49)/30 respectively, all columns with one actual pure row, common energy

    e1 = 701563/540660,
    e1−162/125 = 21691/13516500 >0.

The actual normalized stock type covariance deficit (unscaled per 5-column block) F0 is the three-vertex path Laplacian with off-diagonal negative weights

    c_{αβ} = 9267/1802200,
    c_{βγ} = 59837/1081320,
    no direct αγ edge.

Both c_{αβ}, c_{βγ}>1/900 exactly. The finite-stock centered margin-deviation vector is

    w = n_i(m_i−8/5) = (−1/15, 0, 1/15).

For any vector x, let A=x_α−x_β, B=x_β−x_γ. Then

    xᵀF0 x = c_{αβ} A²+c_{βγ} B²
            ≥ (1/900)(A²+B²)
            ≥ (1/1800)(A+B)²
            = (1/8)(wᵀx)².

The first is strict on any nonconstant x (both edge weights strictly greater). Thus F0≽wwᵀ/8 with strict positive deficit on the nonconstant 2-dimensional contrast space even after subtracting that upper-limit rank-one penalty.

For every integer q≥1, append q−1 pure rows per column in each of those SAME four actual tables, preserving their exact mixture weights and type symmetrization. New margin ratio is μ_q=q+3/5, every column has q exact pure rows and margins strictly in [q,q+1), fair energy

    e_q=q−1+e1,
    E(μ_q)=q−1+162/125,
    e_q−E(μ_q)=21691/13516500.

The finite integer translation identity shows new F_q≽0 (indeed strict on contrasts), because its subtracted coefficient ≤1/8. Repeating real blocks gives a legitimate finite dominated-fair limit; the established physical geometry bridge and exact unrestricted variational theorem then hold for every integer saving sequence at that ratio, every fixed h≥1. In particular

    D(q+3/5) ≥ q−1+701563/540660 > E(q+3/5),
    C(q+3/5) ≤ (q+3/5)/(q−1+701563/540660).

Thus the historical uniform Euclidean value formula is false at infinitely many distinct ratios, with the SAME strictly positive additive energy gap in every integer level (the normalized physical cost advantage shrinks with q, but remains strict). Even the decreasing pure-row restricted residual limit at a=3/5 remains strictly above its uniform Euclidean baseline, since P_q(3/5)≥e1−1 for every q. This is a genuine physical translation, not a conjectural arithmetic continuity claim.