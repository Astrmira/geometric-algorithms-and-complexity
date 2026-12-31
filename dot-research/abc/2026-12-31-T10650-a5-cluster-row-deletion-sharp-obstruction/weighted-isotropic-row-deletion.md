# Row deletion bound and no improvement from regular-simplex clusters at μ=8/5

This result gives a new simple structural upper on weighted isotropic transport, and closes the candidate nontrivial equal-height cluster architecture for the parameter μ=8/5. It builds on weighted-isotropic-physical-cluster-transfer.md, not on the false fair collision conjecture.

## 1. Exact subtable row-deletion inequality

Let V be any nonnegative M×n table with row sums a_j≤1 and every column sum m (positive real). Put A=nm, L=ceil A≤M, and

    D=Σ_j a_j(1−a_j).

Keep only the L rows with largest row mass, resolving ties arbitrarily. The total mass outside these rows is at most D. To prove it, maximizing the linear objective Σ_j a_j x_j subject to 0≤x_j≤1 and Σ x_j=A uses the largest a_j first and has value at most the sum of those L largest row masses. Choosing x_j=a_j is feasible, hence Σ_j a_j² is ≤ that sum; subtract from A.

The discarded squared-entry energy is ≤ its discarded mass, since each entry≤1. On retained rows all row sums≤1; each column sum≤m≤L/n. The remaining row and column deficits have the same total L minus retained mass. Fill them monotonically to obtain an actual L×n uniform transport table of row sum 1 and col sum L/n. Its squared sum≤n e(L/n), where e denotes the uniform Euclidean transport collision energy per column. Therefore the original squared sum satisfies the exact bound

    Σ V_ji² ≤ n e(L/n)+ D.

No assumptions on individual row masses, column patterns, or integrality of V are needed. The bound extends to mixtures with the SAME row count and column sums by expectation, since L fixed. (For ratios below one, define e(x)=x³ e(1/x) by symmetry of the Euclidean recursion; it is continuous for positive x.)

## 2. Consequence for weighted isotropic group transport

Use arbitrary fixed cluster sizes/proportions g_a,π_a, mean γ, original μ>γ, ν=μ/γ and weighted moments (W) of weighted-isotropic-physical-cluster-transfer.md. Select the columns of type a, count n=π_a T, margin m=g_a ν. In each complete row-one table the selected row mass a_j has complement 1−a_j, so D is exactly the sum of all selected-to-other-type cross products. The limiting squared energy per selected group is g_a e, and

    D/n → g_a η_a (ν−e),
    η_a=1−π_a g_a/γ,

by the weighted off moments (grouping per type). Continuity of e(·), L/n→g_aν, and the row-deletion bound give

    g_a e ≤ e(g_a ν) + g_a η_a(ν−e),
    e ≤ [e(g_a ν)/g_a+η_a ν]/(1+η_a).                  (R)

This holds separately for each type, without assumptions about the other types beyond the same real tables and weighted moments.

If there are singleton clusters, let π_1 be their cluster proportion (merge all size-one types since they have the same margin; the moments allow this) and η=1−π_1/γ. Then

    e≤[e(ν)+ην]/(1+η).

Moreover π_1≤1 and γ−1=Σ_{g≥2}π_g(g−1)≥1−π_1, hence

    η≤2(1−1/γ)=2(1−ν/μ).

The single-column cap also gives e≤f(ν)=floor ν+frac(ν)^2.

## 3. μ=8/5: all nontrivial fixed finite-size distributions in this cluster class are strictly worse

At μ=8/5, the uniform value e_U=e(8/5)=162/125=1.296. If γ>1 (positive proportion of nontrivial clusters), then γ<μ by the architecture's positive low-remainder condition, hence singleton fraction>0 (otherwise γ≥2) and ν=μ/γ<μ.

If 1<ν<1+√(37/125), then the singleton column cap f(ν)=1+(ν−1)²<e_U already excludes improvement or equality. Otherwise put a=ν−1 in [√(37/125),3/5). In particular a>27/50 because 37/125>(27/50)^2. Write b=1−a and q=2a−1. Here 0<q<b. The Euclidean recursion for the uniform energy gives

    e(1+a)=1+a³+b³+E_real(b,q)
         ≤1+a³+b³+b q²
         = F(a)=3−8a+11a²−4a³.

Here E_real is the homogeneous degree-three Euclidean residual value (interpreted first for rational arguments and extended by continuity); its upper is simply total mass bq times max entry q. At a=3/5, q=1/5 divides b=2/5, so F(3/5)=e_U exactly. Also

    F'(a)=−8+22a−12a²,
    F'(27/50)=238/625=.3808 >19/50=.38 =2(μ−e_U)/μ,

and F' is increasing on this interval. Therefore

    e_U−e(ν) ≥ F(3/5)−F(a)
              ≥ (238/625)(μ−ν)
              > (19/50)(μ−ν)
              ≥ η(ν−e_U).

The last inequality uses ν≥e_U in this regime, ν≤μ and the bound on η. Rearrange:

    [e(ν)+ην]/(1+η) < e_U.

By Section 2 this bounds every attainable weighted isotropic e0 by a fixed value strictly below e_U for each fixed γ>1; the supremum e_* is also strictly below e_U. Hence **every specified equal-height collinear regular-simplex-cluster distribution with positive nontrivial cluster proportion is strictly worse than the all-singleton uniform value at μ=8/5**, by the exact physical variational equivalence. At γ=1 clusters are all singleton, abstract e_*=e_U by uniform transportation squared-sum majorization and column symmetry, and the physical bridge gives normalized optimum μ/e_U=100/81. Thus among all fixed finite cluster distributions in this actual class the minimal limiting normalized cost is exactly 100/81. The lower statement is proved for each fixed admissible distribution with μ>γ, not arbitrary sequences with unbounded clusters or zero limiting low remainder. No conclusion about arbitrary non-equal heights or arbitrary free cluster geometry follows.

Independent controls compute the true row deletion inequality on integer-scaled arbitrary partial tables and verify the continuous interval polynomial derivative constants exactly, plus uniform Euclidean values for many rational γ; the analytic proof above establishes the all-γ quantifier at μ=8/5.