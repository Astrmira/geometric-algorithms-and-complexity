# Unrestricted local spectral rigidity at every depth-two Euclidean phase

This removes the remaining PURE-CORE assumption of pure-core-arbitrary-fragment-local-spectral-rigidity.md, by a piecewise-linear column charge and a virtual row-polytope decomposition that controls the covariance cost. It is an actual unrestricted finite-type local theorem, not a proof that distant nonuniform margins cannot beat Euclidean energy. The neighborhood depends on the fixed finite type proportions and deviation direction.

## 1. Statement and notation

Fix integers n,m≥2, q≥1, b=1/(nm+1), a=m b, n a+b=1. In particular 0<b<a<1/2, K=n a²+b²=a(1−b)+b²<a, E0=aK. Fix finitely many positive type proportions π_i summing to one and deviation labels d_i satisfying Σπ_i d_i=0, V_d=Σπ_i d_i²>0. Let

    δ_i=x d_i,  ε=max_i |δ_i|,  r_i=a+δ_i,
    μ_i=q+r_i,  μ=q+a,  V_δ=Σπ_i δ_i².

Consider ANY true nonnegative full row-one table bank with column margins μ_i and common limiting type-average full energy q+e, satisfying the true type covariance domination. NO assumption of pure rows, uniform integer-core architecture, residual row/column degree or fragmented margins. For sufficiently small |x| all μ_i have integer part q, but actual pure rows need NOT exist.

**Theorem:** for every fixed nonzero shape d and every sufficiently small nonzero x, every such true dominated-fair bank has e<E0. Thus every fixed finite type direction of nearby nonuniform margins is strictly worse than the true uniform Euclidean value at all a=m/(nm+1), even in the unrestricted class. The theorem also makes sense for q=0 as an abstract dominated-fair statement. It does not compute D(q+a) globally: a distant margin pattern may beat E, and there is no claimed direction-independent uniform radius over arbitrarily varying type collections.

We give all proof for exact fixed margins and normalized counts; the limiting version follows by the same inequalities with actual margins tending to these and passing to size limit first (see final paragraph).

## 2. Column charge: an integer core WITHOUT physical pure rows

For a fragment s∈[0,1] in a type-i full column define

    φ_i(s)=(s−r_i)_+/(1−r_i).

It takes values in [0,1], is piecewise affine, φ_i(1)=1, and φ_i(s)≤s. For ANY column of total q+r_i, its charge obeys

    Σ_col φ_i(s) ≤ q.                                 (Charge)

Indeed, count k fragments strictly above r_i. If k≤q, each has charge≤1. If k≥q+1, their charge sum is (Σ_large s−k r_i)/(1−r_i)≤(q+r_i−k r_i)/(1−r_i)≤q. This exact scalar bound does not imply the column has any actual pure entry.

Use the following full row price:

    c_i=1−2δ_i/a,   λ_i=−K+2bδ_i/a,
    η_i=c_i+λ_i=1−K−(2/a)(1−b)δ_i,
    ψ_i(s)=c_i s²+λ_i s−η_i φ_i(s).

All c_i and η_i positive and uniformly bounded away from zero for sufficiently small ε. Pure unit entries have price zero. On each of the two closed intervals [0,r_i], [r_i,1], ψ_i is a strictly convex quadratic plus affine term; its curvature 2c_i stays uniformly positive.

Let Q_i be total actual charge of all type-i columns, per total column count T. Then Q_i≤qπ_i. Summing the prices over the full table and using actual fixed margins and fair type-average raw energy q+e gives exactly, with G≥0,

    P = e−E0+(2b/a)V_δ+G,
    G=Σ_i η_i(qπ_i−Q_i).                               (Price)

To verify the identity, a type-i column has total price c_i(q+e)+λ_i(q+r_i)−η_i charge in averaged energy; the q coefficient is c_i+λ_i=η_i. Sum all types, use Σπ_i δ_i=0 and Σπ_i r_i=a. No row purification has occurred.

## 3. Virtual row decomposition preserving both marginals and charge

For each actual row, restrict each coordinate to the closed branch interval [0,r_i] or [r_i,1] containing its actual value (at equality arbitrary). Intersect the product of these intervals with the row-one affine hyperplane. This is a nonempty compact polytope containing the actual row, which is a convex combination of finitely many vertices. We use this combination as a probability distribution over VIRTUAL rows; it need not be physically assigned to columns. Crucially it preserves each cell's expected value and each cell's expected charge, since φ_i is affine on that coordinate's chosen branch.

At a vertex every coordinate lies at its branch endpoint, except possibly one interior fractional coordinate: otherwise two fractional entries can vary oppositely along a feasible segment. The vertex endpoints are 0,r_i,1. Shrink ε so

    n(a+ε)<1,   (n+1)(a−ε)>1,
    b−nε>0,    b+nε<a−ε.

Thus at most n threshold entries r_i can occur in a vertex. A unit endpoint forces a pure row with all other entries zero. If not pure, there must be exactly one fractional coordinate since any at most n threshold entries have sum<1. The vertex has k threshold entries and one remainder, k≤n. If k=n, remainder u=b−L where L is the sum of its n deviation labels; u is positive and below ALL r_i. Call these GOOD residual vertices. If 1≤k≤n−1, remainder lies above all thresholds (shrink ε further if needed, since at ε=0 it is ≥a+b). Call these BAD vertices. The k=0 case would be a unit coordinate, already the pure case. All vertices have support size at most n+1.

For any actual row x and its random vertex v, E[v]=x entrywise and E[φ_i(v_j)]=φ_i(x_j). Its virtual price gain is exactly

    E Σψ_i(v_j)−Σψ_i(x_j) = Σ_j c_i E(v_j−x_j)² ≥0.

Denote the sum of these gains per T by J. In particular

    (1/T)Σ_rows E ||v−x||₂² ≤ J/c_min.                 (Jensen)

The expected virtual type mass is EXACTLY actual type mass. Its total virtual squared energy increases by nonnegative cell variances, whose sum is bounded by J/c_min. These virtual distributions are only a proof device; do not claim they preserve fairness or PSD without the quantitative estimates below.

## 4. Bad vertices have a uniform negative price gap

At ε=0 all threshold entries are a and a bad vertex has k∈{1,...,n−1} such entries and s=1−ka>a in its remaining coordinate. Its charge is precisely (s−a)/(1−a). Its row price is

    g(s)−K,  g(s)=a−a s+s²−(1−K)(s−a)/(1−a).

The function g is strictly convex in s. At s=1, g(1)=K. The smallest possible bad s is a+b (k=n−1); direct subtraction gives

    g(a+b)−K = b[2a−(1−K)/(1−a)] <0,

since 2a<1 and (1−K)/(1−a)>1 as K<a. By convexity every s∈[a+b,1) has g(s)<K. In particular the finitely many possible s=1−ka, all in [a+b,1−a], have a common strictly negative gap. The same holds with fixed negative gap −κ for every small enough ε and every possible type-label assignment: vertex entries differ by at most nε from the corresponding uniform ones and the piecewise-price formulas are uniformly continuous there (all denominators stay bounded away from zero). This covers all k, including n=2's single bad remainder.

Pure vertices have price exactly zero by definition. Good vertices have zero charge; their row price F* is identical to the ideal residual row of the preceding pure-core theorem. For their n threshold deviations δ_j, remainder label D, and L=Σ_j δ_j, expansion is

    F* = (−3+2b/a)Σ_j δ_j²
          + [(aL+bD)²−b²D²]/a² + O(ε³).               (Good)

For complete verification, sum the uncharged price s²−Ks−(2/a)δ s(s−b) over the n entries a+δ_j and the entry b−L. Its constants sum K−K=0; the linear terms cancel. The only omitted cubic is −(2/a)(Σ_j δ_j³+D L²). Thus Good is uniform over vertex labels and F*=O(ε²).

## 5. Energy hypothesis forces quantitative virtual defects

Suppose for contradiction e≥E0. Then P≥0. Let N_bad be the expected number of bad vertices per T over all row mixtures. The full row density is μ=q+a, fixed. Summing vertex prices (pure zero, good O(ε²), bad≤−κ) and comparing with Price and J gives

    0≤(e−E0)+G+J+κ N_bad ≤ C μ ε².                   (Defects)

We discarded the nonnegative term (2b/a)V_δ. This yields e=E0+O(ε²), weighted column-charge deficit G=O(ε²), Jensen gap J=O(ε²), and bad vertex mass N_bad=O(ε²). Every estimate is uniform over all original table fragmentations.

Let P_i be expected count per T of pure vertices in type i. Only pure and bad vertices can carry charge, because good threshold entries and small remainder have φ=0. Each virtual row's total charge≤1 as φ_i(s)≤s. Charge is preserved in the row decomposition. Thus

    0≤ Q_i−P_i ≤ N_bad,
    0≤ qπ_i−Q_i ≤ G/η_min.

Consequently

    P_i = qπ_i+O(ε²).                                  (PureCount)

This is an approximate VIRTUAL pure count, proved from charge/energy, not a claim of q actual pure rows.

Let B_i, S_i be expected counts per T of threshold entries and small representatives tagged by type i in GOOD vertices. Their type mass equals π_i r_i+O(ε²): actual full type mass π_i(q+r_i) is preserved in the decomposition, subtract pure contribution P_i and bad contribution bounded by N_bad. Their type square energy is π_i e+O(ε²) using the bound J/c_min on total variance increase and the same pure/bad removal.

Good threshold entries are a+O(ε), small representatives b+O(ε), row counts bounded by μ. Hence

    a B_i+b S_i = π_i a+O(ε),
    a² B_i+b² S_i = π_i E0+O(ε).

Invert the 2×2 system (determinant ab(b−a)≠0, (K−b)/(a−b)=1−b):

    B_i=(1−b)π_i+O(ε),   S_i=aπ_i+O(ε).

For fixed finitely many types this gives the quadratic weighted frequencies

    Σ_good expected Σ_threshold δ_j² /T = (1−b)V_δ+O(ε³),
    Σ_good expected D² /T = a V_δ+O(ε³).             (Frequencies)

No geometric or transportation feasibility of an integral virtual table is needed.

## 6. Control the covariance cost of the virtual decomposition

For any labelled row w, write Y(w)=Σ_j δ_{type(j)} w_j. The original true covariance cap in the deviation-vector quadratic direction gives

    (1/T)Σ_actual rows Y(x_row)²
       ≤ (q+e)V_δ+V_δ²/μ.                            (ActualPSD)

Here Σπ_i δ_i=0, so the centered mean correction is (Σπ_i μ_i δ_i)²/μ=V_δ²/μ and the isotropic type cap contributes (q+e)V_δ. This is the actual physical covariance condition, applied before any virtual rearrangement.

For a vertex v in a row's mixture, the positive coordinates of v−x are a subset of the support of v, size≤n+1. Because both sum to one,

    ||v−x||₁=2Σ_{j:v_j>x_j}(v_j−x_j)
             ≤2√(n+1)||v−x||₂.

Hence (Y(v)−Y(x))²≤4(n+1)ε²||v−x||₂². The expected score is preserved by entrywise E[v]=x, so its squared increase is exactly the variance E(Y(v)−Y(x))². By Jensen and Defects the total covariance increase per T is at most

    4(n+1)ε² J/c_min = O(ε⁴).

Thus ActualPSD also bounds the virtual total squared score up to O(ε⁴). Subtract its pure contribution Σ_i P_i δ_i²=q V_δ+O(ε⁴) by PureCount, and discard all bad vertices' nonnegative squares. Since e=E0+O(ε²), the good virtual vertices satisfy

    (1/T)Σ_good expected Y(v)² ≤ E0 V_δ+O(ε⁴).

On each good vertex Y(v)=aL+bD+Σδ_j²−D L = aL+bD+O(ε²) and |Y(v)|,|aL+bD|≤ε. Therefore

    (1/T)Σ_good expected (aL+bD)² ≤ E0 V_δ+O(ε³).    (GoodPSD)

This proves why virtual row decomposition is legitimate for a SPECTRAL bound despite ordinary scalar purification not preserving PSD. The sparse vertex inequality and controlled Jensen defect, rather than any physical rearrangement of exact columns, are essential.

## 7. Final spectral price contradiction

By nonnegative J, Price and G, original price exceeds or equals e−E0+(2b/a)V_δ and is at most the virtual price. Pure zero and bad negative can be discarded in that upper. Summing Good and using Frequencies with GoodPSD,

    e−E0+(2b/a)V_δ
       ≤ [ (−3+2b/a)(1−b)+(E0−a b²)/a² ] V_δ
          +O(ε³).

Use (E0−a b²)/a²=n a=1−b to simplify,

    e−E0 ≤ −2(1−b+b/m)V_δ+O(ε³).

For fixed shape d, V_δ=x² V_d>0 and ε=|x|max|d_i|, so the negative quadratic dominates the uniform cubic for all sufficiently small nonzero x. This contradicts e≥E0. No pure physical rows or fragmentation assumptions remain.

In the finite-type variational invariant, actual margins/counts may converge rather than equal prescribed limits. For fixed x apply the same price with actual r_i, actual type weights and mean, row decomposition and uniform small neighborhood. Actual weighted deviation mean tends zero and all scalar price identities acquire only vanishing terms; covariance cap and row density converge to the stated limits. Taking size/bank limit gives precisely the displayed inequalities before x tends to zero. All bounds in the proof are uniform over the actual finite fragmentation, and type count is fixed; no exchange of x-limit and size-limit is used.

This theorem strengthens support for the depth-two spectral arithmetic conjecture by giving unrestricted local stability in every fixed finite deviation direction, rather than only an exact Euclidean architecture. It still cannot rule out remote margin patterns or sequences whose number of types and normalized deviation shape degenerate concurrently, and does not prove D=E globally at new ratios n≥2.