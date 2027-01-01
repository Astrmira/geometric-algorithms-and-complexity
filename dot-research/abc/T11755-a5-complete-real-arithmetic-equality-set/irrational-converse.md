# Irrational converse: uniform local tree perturbations and a complete real arithmetic phase law

**New theorem (subject to independent root audit): every irrational fractional part a∈(0,1) admits a genuine strict dominated-fair energy improvement D(q+a)>E(q+a), for every integer q≥1.** Combined with the already proved rational depth≥3 tree converse and exact equality at every rational depth≤2, this would complete the depth-two spectral arithmetic conjecture on ALL real ratios. This proof does not infer the irrational claim merely from density of rationals or continuity of D. It builds a uniform strictly positive gap along a sequence of actual rational table banks approximating the given irrational ratio.

The new mechanism is bounded-component Euclidean tree truncation, exact balanced three-type label quotas, negative pairwise score covariance with uniform strict slack, local potential bias and exact two-variable fairness repair. All weak core edges remain unchanged.

## 1. Target and rational approximants

Fix irrational a∈(0,1). Its continued fraction has infinitely many positive quotients. Write the first Euclidean remainders

    n=floor(1/a),    b=1−n a>0,
    m=floor(a/b),    c=a−m b in (0,b),

and similarly the next remainders ρ_3,ρ_4,...; all are strictly positive for irrational a. In particular n,m≥1; c<b. Choose any sequence of reduced rationals a_j=P_j/T_j→a, T_j→∞, eventually with the same first FIVE quotients as a and continued-fraction depth greater than five. This is possible by the usual continued-fraction convergents, or by stability of any fixed finite quotient prefix away from rational boundaries.

For every j construct the actual uniform Euclidean transport tree on P_j rows and T_j columns, row sums one, column margins a_j, as in rational-depth-three-plus-global-strict-gain-euclidean-tree-potentials.md. Its energy per column is E(a_j). Denote its first remainders by b_j,c_j,ρ_{3,j},ρ_{4,j},...; for stable quotients these are continuous linear functions of a_j, converging to the corresponding positive irrational remainders.

The goal is to construct genuine finite-type rational table banks at this same a_j with THREE type proportions independent of j and common raw energy at least E(a_j)+g for one fixed g>0. This uniform gap is essential for the limit.

## 2. Truncated components: exact recursion, bounded sizes, internal gadgets

The recursively constructed Euclidean tree can be viewed layer by layer. At stage 1 every original row attaches n leaf columns of weight a_j, leaving the recursive core between original rows and R_j=T_j−nP_j core columns. At stage 2 each core column attaches m leaf ORIGINAL ROWS via edges of weight b_j; those rows carry their n original leaf columns. The remaining core then reverses roles again, with next quotient and edge weight c_j, etc. Each stage attaches a fixed number (its quotient) of roots of one bipartite side, with their previously attached subtrees, to every root of the opposite side, and continues on the unreduced core.

Cut ALL edges of the remaining recursive core after FIVE stages, retaining the full original node set and all five stages' attachment edges. The resulting graph is a disjoint collection of rooted trees, each rooted at exactly one remaining core node. There are just TWO possible rooted attachment shapes (one original-row-root shape and one original-column-root shape), determined solely by the first five quotients. Every shape has its own fixed count L of ORIGINAL COLUMN vertices and finite count of original row vertices. The shapes are the same for all selected rational approximants.

For clarity the original-column counts are obtained by starting (L_row,L_col)=(0,1) and successively replacing the attached-to side's L by L+k L_other at quotient k. After stages 1,2,3 the counts are respectively

    (n,1), (n,1+m n), (n+ℓ(1+m n),1+m n),

where ℓ is the third quotient. Stages 4 and 5 alternately increase the other count by at least the first count. Their minimum after five stages is at least four (indeed for all quotients one the pair is 8,5; nonnegative recurrence monotone in quotients). The same recurrence starting at (1,0) gives original-row counts and a uniform bound on total nodes and internal edges. Thus choose finite constants L_max and N_max for column and node counts in any component. Each component has L≥4.

Every original column belongs to exactly one component. Consequently the number of components per T_j lies between 1/L_max and 1/4. Both remaining root populations may depend on j, but this lower density bound is universal for the fixed shapes.

Every component after stage four has a specific INTERNAL potential-gain gadget. To see this, at stage three a remaining original-row root attaches at least one core column via an edge of mass c_j. That core column already has stage-two attached original rows via b_j edges, and both the new root row and a stage-two leaf row have their original a_j leaf columns from stage one. Hence the stage-three row-root component contains a pair of unsplit leaf columns with equal raw energy a_j², whose potential difference in the full tree is exactly 2(b_j−c_j)>0, via their two row potentials at the common core column. All stage-three row-root components have such a gadget. Each stage-four column-root component attaches at least one such row-root component, so inherits it, and stage five preserves/inherits on both sides. Every final component therefore has such a pair, entirely internal, with the same strictly positive lower bound on potential difference for all large j.

The gadget core column has energy at most m b_j²+c_j², because it has m entries b_j and remaining nonnegative mass c_j; its remaining square sum≤c_j². The unsplit leaf energy gap

    Δ_j≥a_j²−m b_j²−c_j²
        =(m²−m)b_j²+2m b_j c_j

is uniformly bounded below by a positive number, since m≥1, b_j,c_j bounded away from zero. Thus ALL components have both (i) two equal-energy leaves with distinct potentials and (ii) two columns of different energy with a uniform positive gap.

Every retained edge has one of the first five positive remainder weights, all bounded below by a fixed ρ>0 for large j. All later, possibly extremely small, edges are cut only in the analytical component partition; they remain in the actual global table and will never be changed.

## 3. Exact fixed-count three-type label law

Set fixed proportions π_+=π_−=1/4, π_0=1/2. In a component with L original columns let

    K0=floor(L/4),   θ=L/4−K0∈{0,1/4,1/2,3/4}.

We assign either K0 or K0+1 plus labels, the SAME number of minus labels, and all remaining labels zero. Since L≥4, every used count K has K≥1 and L−2K≥1 (check L=4 separately where θ=0; for L≥5 the ceiling bound holds). Thus within every conditional assignment set there are all three labels.

Repeat the original rational tree four times disjointly. For each of the two component shapes separately, its population N is then divisible by four. Choose exactly θ N components uniformly to receive K0+1 (all others K0). If θ=0 the count is deterministic. Shape populations are fixed integers, so quotas are exact. Different shape selections independent. Conditional on these counts, independently within each component choose uniformly from all label assignments having exactly K plus, K minus and L−2K zero labels.

This is a finite probability distribution over actual assignments, with rational probabilities. Global type counts are EXACTLY T_total/4, T_total/4, T_total/2 in EVERY assignment: per shape the total plus count is N(K0+θ)=N L/4, and likewise minus. Each component is individually balanced (+ count=− count). Every particular original column has exactly marginal probabilities π, since E[K]=L/4 and assignments exchangeable within its component.

At x=0 the actual table is the original Euclidean table. Each column has marginal probability π of every label, so each type-average square energy equals E(a_j) exactly. This is true globally, even if the two component shapes contain different energy multisets.

## 4. Uniform strict covariance slack under the unbiased label law

Let d=(d_+,d_−,d_0) be an arbitrary real type score with π-weighted mean zero, V=Σπ_i d_i². Write A_d=d_++d_−−2d_0=−4d_0, whence A_d²≤16V (Cauchy on d_+,d_− gives V≥d_0²). The score of each original column has mean zero and variance V.

For two distinct columns in the same component of size L their covariance is identical by exchangeability. Component total score equals L d_0+K A_d, whose variance is Var(K) A_d². Thus distinct-column covariance is

    ρ_L=[Var(K) A_d²−L V]/[L(L−1)].

As Var(K)≤1/4, for L≥5 this is at most −[(L−4)/(L(L−1))]V. For L=4 the count K=1 is deterministic, giving exactly −V/(L−1). Hence for all our component shapes

    ρ_L≤−κ V

for one κ>0 independent of j, since L≤L_max.

For columns in DIFFERENT components of the same shape the quota selection is sampling without replacement. If N≥2, the high-count indicator covariance equals −θ(1−θ)/(N−1)≤0 (direct calculation from fixed total); thus Cov(K_C,K_D)≤0. Conditional on these counts label assignments are independent, and the conditional mean of any column score in such a component is d_0+(K/L)A_d, so the cross-component covariance equals A_d² Cov(K_C,K_D)/L²≤0. Across different shapes choices are independent and covariance zero. When θ=0 everything is deterministic in K and the zero covariance formula still holds. We have N divisible by four whenever positive, so no problematic single-population denominator.

Consequently for the actual row scores at the unperturbed table,

    Q_base(d)=(1/T_total) Σ_rows E[(Σ_columns A_{RC} d_label(C))²]
             ≤ E(a_j)V
               −(2κ V/T_total) Σ_rows Σ_same-component C<D A_{RC}A_{RD}.

There is a uniform strictly positive lower bound on the overlap sum in this last term: stage two attaches m b_j T_total original rows to core columns by a b_j edge (there are b_j T_total core columns, m children each). Each such original row has an a_j leaf edge to a column in the SAME component as the core column. So its overlap contains at least a_j b_j. These rows are distinct, giving aggregate overlap per T_total ≥m a_j b_j². As a_j,b_j→positive a,b, there is a fixed s0>0 such that

    Q_base(d) ≤ [E(a_j)−s0] V                           (Slack)

for all large j and all π-centered d. This is a true strict type covariance slack, not just equality of type marginals.

At uniform margin the centered mean correction is zero for these d. The exact full type covariance deficit annihilates constants (both raw type Gram and comparator map 1 to type mass vector), so checking all π-centered d suffices.

## 5. Local perturbations never touch weak edges

For any actual balanced global assignment, assign column margin deviation +x,−x,0 according to its label. Inside EACH component, the column deviations sum zero because plus/minus counts equal, and row sum deviations prescribed zero. Solve edge derivative flows on the component's internal tree by leaf elimination, exactly as in the rational converse. This uses only internal retained edges; on cut edges of the full original tree define derivative zero.

The component is a connected bipartite tree, total required divergence zero, hence unique feasible correction. The absolute derivative of any internal edge is bounded by L: after removing that edge, it is the signed sum of ±1 column derivatives on one side (rows zero). Thus every derivative≤L_max in magnitude. All actual internal edges have weight≥ρ>0, uniform in j. Choose x>0 sufficiently small, e.g. x<ρ/(2L_max), also x<a/2. Then every perturbed actual table remains strictly positive on its original internal support, all external edges unchanged, all row sums exactly one and all column margins exactly a_j+x,a_j−x,a_j according to type. This choice of x does not depend on denominator T_j.

For each column C its full energy after perturbation depends ONLY on the label assignment of its own component: its internal incident flows depend only on that component, and its external incident edges are unchanged constants. Each such energy is a quadratic polynomial in x, with coefficients uniformly bounded by a constant depending on the finite component shapes (external constant energy bounded by a_j²). Component total energy polynomial coefficients are uniformly bounded as well. This locality is necessary for the exact fairness repair below.

The derivative of whole-table energy at zero for any balanced assignment follows from global tree potentials,

    (d/dx) E_total at zero = (1/T_total) Σ_C ℓ_C σ_C,

where σ=+1,−1,0. Since only component-balanced divergences occur, the arbitrary potential gauge is immaterial. Under the unbiased label law every Eσ_C=0, yielding derivative zero.

## 6. Uniform bias creates positive first-order gain while preserving base fairness

Choose in every component its internal gadget equal-energy leaf pair C_+,C_− with ℓ_{C_+}>ℓ_{C_-}, difference 2(b_j−c_j). For each shape and each used conditional count K, choose two allowed label assignments identical except C_+,C_− carry +,− in the favorable one and −,+ in the other. Such assignments exist since K≥1. Each has positive uniform conditional probability; the minimum such probability over finitely many shapes and K is some w_min>0 independent of j.

Transfer a fixed tiny rational probability β>0 from the unfavorable to favorable assignment in EACH component's conditional label law. Choose β<w_min/8. This keeps all label counts and quota laws unchanged. It preserves exact base type energies: only two equal a_j² leaves swap +/−. It may alter particular column marginal label probabilities, but their weighted contributions to type-average energy at x=0 remain unchanged. It also leaves the mean type counts exact.

Each component's expected derivative gains exactly 2β(ℓ_{C_+}−ℓ_{C_-})=4β(b_j−c_j), for every used K. Since component density ≥1/L_max and b_j−c_j converges to positive b−c, there exists g1>0 independent of j with

    expected derivative after bias ≥g1.

The uniform quadratic coefficient bounds from section 5 show that before fairness repair the expected total energy is

    E(a_j)+g_j x+O(x²),  g_j≥g1,

where the O constant is denominator-independent.

## 7. Exact global three-type fairness repair, uniformly controlled

We now enforce common actual type-average energies at nonzero x. Counts are already fixed. Let

    H_i(x)= (1/T_total) E Σ_{columns of label i} energy_C(x),
    E_total(x)=Σ_i H_i(x).

Fairness is H_i=π_i E_total. Two independent constraints suffice, e.g.

    f_+(x)=H_+(x)−E_total(x)/4,
    f_−(x)=H_−(x)−E_total(x)/4.

Under the biased law f(0)=0 exactly.

For each component shape and conditional K, use its internal leaf L of energy a_j² and core column Q with energy gap Δ_j>Δ_min>0 from section 2. Choose two additional probability-transfer directions between permitted assignments of the SAME K:
- direction 1 moves probability from one assignment with − on L, + on Q to the identical-other-label assignment with + on L, − on Q;
- direction 2 moves from 0 on L, + on Q to + on L, 0 on Q.
These exist because every used K≥1 and zero count≥1. They preserve all label counts exactly. Their chosen assignments may overlap each other or the gadget-bias assignments; this is harmless as we use small transfers and uniform positive base probability w_min.

Add scalar probabilities θ1,θ2 in these directions to EVERY component's conditional distribution, leaving quota distribution unchanged. For fixed x the expected type-energy vector is exactly AFFINE in θ: each column's energy depends only on its own component assignment, so summing marginal expectations is linear even though K quotas across same-shape components are dependent. Thus

    f(x,θ)=f(x,0)+M_j(x) θ,

an exact 2×2 rational linear system when a_j,x are rational. At x=0, direction 1 changes H_+,H_− by ±Δ_j per component per unit transfer and direction2 changes H_+ by +Δ_j, H_− by zero. The total energy is unchanged at x=0 by either re-labeling. Hence

    M_j(0)= [[D_j,D_j], [−D_j,0]],
    D_j=(1/T_total) Σ_components Δ_{j,component}
         ≥Δ_min/L_max>0.

The holding conditional K probabilities sum one, so there is no missing K factor. Thus inverse of M_j(0) is uniformly bounded. Uniform polynomial coefficients in section 5 imply M_j(x)=M_j(0)+O(x) and f(x,0)=O(x), with bounds independent of denominators. For sufficiently small x, all M_j(x) remain invertible and

    θ(x)=− M_j(x)^{-1} f(x,0)=O(x)

uniformly. This satisfies BOTH type fairness equalities exactly and hence the third. Choose x small enough that all conditional assignment probabilities remain nonnegative (even positive) after the three transfers, since β<w_min/8 and θ=O(x). Rational choices remain rational throughout.

The adjusted common energy equals total expected energy. The θ transfers have zero effects on total energy at x=0 (all labelings have the same unperturbed table), and their nonzero-x effects are O(x) uniformly. Hence the θ correction to total energy is O(x²). The positive first-order gain in section 6 survives, giving

    e_j≥E(a_j)+g1 x−C x².

Fix a sufficiently small positive rational x independent of j. Then

    e_j≥E(a_j)+g,    g=g1 x/2>0                        (UniformGain)

for all large j. Every actual table in the resulting finite bank is genuine row-one, all count/type margin constraints exact, and all three type-average energies exactly e_j.

## 8. Uniform PSD after the bias, perturbation and fairness repair

It remains essential to verify that the modifications do not violate the strict covariance bound.

Normalize a π-centered score d by V=1 (otherwise homogeneous), so max_i |d_i|≤2. Conditional on the K quotas, each component assignment distribution changed in total variation by at most

    τ=β+|θ1|+|θ2|,

since each transfer between two assignments costs exactly its absolute probability amount in total variation. The quota laws themselves have not changed. For any two columns in the same component, their joint-label marginal law changes TV by ≤τ. In different components conditional independence gives joint TV≤2τ by the elementary product-law TV bound; integrating over unchanged potentially correlated K counts preserves this upper bound. The same or better bound holds for any one-column marginal, including diagonal score squares. Score products have magnitude≤4, so each pair expectation changes by O(τ) uniformly.

At fixed original table entries, each row has Σ_{C,D} A_{RC}A_{RD}=1. Its expected score square therefore changes by O(τ) uniformly, and per T_total aggregate changes by O(τ) (row density a_j≤1). This estimate does not require any bound on the number of nonzero entries in a row or on number of components it meets. It accounts for joint covariance, not only marginal probabilities.

For each fixed assignment, changing entries along internal edges by x affects a row's entry vector in L1 by at most C|x|, because its component has bounded size and each edge derivative≤L_max; all external edges unchanged. Both old/new rows are nonnegative row-one, so their score magnitudes≤2 and squared-score difference≤C|x|. Averaging gives additional O(x) total per T_total. Thus the actual perturbed raw score form satisfies

    Q_new(d) ≤ E(a_j)−s0 + C(β+|θ1|+|θ2|+x).

Choose β rational positive sufficiently small relative to s0 (and w_min as before), then x rational sufficiently small to absorb all remaining terms using θ=O(x). Choices still leave a fixed positive derivative g1∝β and fixed positive UniformGain g∝xβ. So for all normalized centered d,

    Q_new(d) ≤ E(a_j)−s0/2 < e_j.

The true covariance comparator has upper e_j V plus the NONNEGATIVE centered mean correction [Σπ_i(a_j+δ_i)d_i]²/a_j. We therefore satisfy it with strict slack for every π-centered d, and the constant-null property of the deficit proves PSD for every d. This is genuine full type Gram domination with exact fairness. No reliance on a nonuniform perturbation approximately preserving PSD.

Appending any q pure rows per column increases centered d's raw score by exactly qV and common raw energy by q. The centered mean correction at mean q+a_j remains nonnegative (π-centered d cancels its q part). Hence the same inequalities establish true full dominated covariance for EVERY integer q≥0, with the same x and g uniformly. No x shrink depending on q.

## 9. Pass to irrational finite-type limit with a fixed strict gain

For the chosen sequence j, all actual banks have fixed three type proportions (1/4,1/4,1/2), actual full margins q+a_j+x,q+a_j−x,q+a_j, and common full raw energy q+e_j. Their row counts per column tend q+a. Type margins tend the positive prescribed q+a±x,q+a. Along a subsequence e_j converges since it is bounded by a_j, and all entries of the normalized type Gram converge along a further subsequence (fixed finite 3×3 size, bounded by row masses). Exact row/column feasibility, exact common type-average fairness and PSD hold at every finite stage, and their limiting type moments satisfy the legitimate finite-type dominated-fair invariant. Repetition/symmetrization within types can be used without affecting these aggregate facts, just as in the established variational equivalence.

For completeness E(a_j)→E(a) follows directly from the Euclidean recursion, without using D-continuity. For an irrational a the positive Euclidean remainders tend zero (every two successive remainder steps at least halve the earlier positive remainder by the standard division identity). Fix an arbitrarily long finite prefix of its Euclidean quotients. For all sufficiently close rational approximants this prefix is the same; the attachment masses and numbers of attachment edges per original column count are continuous linear functions of the starting a_j with these fixed integer quotients (row/column counts and remainders follow the recursive subtractions). Thus the sum of square energies of the prefix attachments converges. Every remaining core edge after that prefix has weight at most the next remainder ρ_prefix, so their total normalized square energy≤ρ_prefix·(total normalized residual mass)≤ρ_prefix, both at a and eventually at a_j up to vanishing errors. Let prefix length tend infinity. This proves E(a_j)→E(a), with the infinite Euclidean recursion defining the same E(a) as the uniform energy function. No estimate of how close a_j approximates a relative to denominator is needed.

UniformGain thus yields a limiting common energy e≥E(a)+g. The legitimate finite-type dominated-fair limit gives

    D(q+a)≥q+e≥q+E(a)+g>E(q+a)

for every q≥1. The original unrestricted normalized geometric leading value is accordingly strictly below Euclidean uniform. The additive gap can depend on a (through its first five quotient shapes and positive remainder values), but is independent of denominator and q.

Combining this irrational converse with the rational converse and exact all-depth-two spectral dual gives the full real arithmetic phase classification:

    D(q+a)=E(q+a)
       iff a=0 or a is rational of canonical continued-fraction depth≤2,

for q≥1 and 0≤a<1. Deeper rationals and all irrationals admit genuine strict nonuniform dominated-fair improvement. This resolves the proposed depth-two spectral arithmetic conjecture's equality set. It does not give an explicit closed form for D at strict-gain ratios, nor claim all original A5 geometric variants beyond this normalized leading invariant are closed.