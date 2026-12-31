# Weighted isotropic transport and actual mixed simplex-cluster geometry

This is the finite-cluster analogue of isotropic-physical-collinear-transfer.md. It identifies a broader exact variational subfamily and a concrete candidate countermechanism to geometric Conjecture A. No improving weighted pattern is claimed here.

Fix finitely many positive integer cluster sizes g_a and rational proportions π_a>0 on the set of T clusters. Let γ=Σπ_a g_a and H=γT be the number of high smaller labels. Fix rational μ>γ, M=μT, h≥1 fixed, K=M−h, N=K−H, r=T−1, δ=1/(2M−1), a=(M−1)δ, b=Mδ. Take admissible T→∞ for which all these counts (except constants modulo h) are integral; N→∞. Put ν=M/H=μ/γ. Let g=(g_j) be the list of cluster sizes, D=diag(g), u=√g/√H a unit vector, P=I−uuᵀ.

A **weighted isotropic group transport energy** e0>0 is an abstract limiting mixture of actual row-one nonnegative M×T tables V with fixed column sums g_jν, satisfying for G⁰=E VᵀV uniformly

    G⁰_jj=g_j e0+o(1);
    G⁰_ij=g_i g_j(ν−e0+o(1))/H  (i≠j).                  (W)

These moments are compatible with the actual column Gram row sums g_jν. Let e_* be their greatest limiting attainable energy (supremum). We show the following actual geometric class has exact thermodynamic normalized optimum μ/e_*:

- T high clusters of the specified sizes, with all high actual label heights equal s>0, all low N heights zero;
- old contrasts identical inside each cluster, arbitrary between clusters and arbitrary actual old centroid;
- high free vector of each label j,k is z_{jk}=t_j g_axis + η_{jk}, with collinear group centers (t_j arbitrary real before feasibility), and η_{jk} centered regular-simplex contrast in a g_j−1 dimensional subspace, squared norm b(g_j−1)/g_j, mutually orthogonal between clusters and perpendicular to g_axis;
- low free vectors arbitrary subject to original geometry and total free dimension≤K−T.

The forward construction will choose common t across clusters and low free simplex perpendicular to all variation spaces. Distinct clusters need not share old vectors. Singletons have zero variations. This class includes original pure-bin mixed clusters but allows all actual fixed-margin group transport patterns and nonzero old centroids.

## 1. Exact target geometry

Given any attainable e0 and fixed C>μ/e0, choose θ∈(0,1) with e=μ/(Cθ²)<e0. Put c even with c h²/(4Kr)→C and S=hδθ/(2√b), s=S/H. Use one free unit vector g_axis, low −v g_axis plus regular N-point simplex in N−1 perpendicular dimensions, with

    v²=(h+H)δ/N,  low simplex squared radius a−v²>0.

High center t g_axis where t=(δ+√b s)/v, and prescribed within-cluster variations of squared radius b(g_j−1)/g_j. Choose their spaces perpendicular to the low variation space. All high-low full dots equal a by the formula for t; low-low equals a as N v²=(h+H)δ. In high cluster j the shared old vector W_j must have squared norm b/g_j−L with

    L=δ+2√b s+s²+t².

Indeed adding the common height norm b+2√b s+s², center t² and free variation b(g_j−1)/g_j gives full norm 1. Distinct labels within that cluster have full dot 1−[g_j/(g_j−1)]·[b(g_j−1)/g_j]=a. For distinct clusters the sufficient exact dot is W_i·W_j=−L, since their variation dot is zero, making cross-cluster full dot a.

Aggregate old group contrasts (mathcal W_j=g_j W_j) therefore must have exact Gram

    c S² G = b D − L ggᵀ.

D-normalization makes desired G simple:

    D^−1/2 G D^−1/2 = e_K P + ρ uuᵀ,
    e_K=b/(cS²)→e,  ρ=(b−L H)/(c S²).

The scalar ρ>0 and Θ(1/T): write X=√b S/δ=hθ/2. Directly, as in the unweighted bridge but with H instead of T,

    b−L H=δ[
       h M/(h+H)(1−θ) − X²/(M H) − (N/(h+H)) X²/H
    ].

Bracket→hν(1−θ)>0. No off coupling between u and P is present here.

The exact free dimension is 1+Σ_j(g_j−1)+(N−1)=K−T=K−1−r, and high/low unit/dot checks above use actual Euclidean variations. The old contrast dimension is the usual c(M−1).

## 2. Physical realization of the group scores at actual c=Θ(T²)

Sample c/2 independent V tables of the attainable mixture and duplicate for actual c old parts. Center A_l=V_l−1_M gᵀ/H. Actual V row sum one and fixed column gν give A row and column sums zero. Normalize on the right by D^−1/2, put F_l=A_l D^−1/2 (thus F_l u=0). As all g_a bounded fixed, the entrywise Bernstein reasoning in isotropic-physical-collinear-transfer.md Section 1 gives a choice of samples with empirical Gram

    H_F=(1/c)Σ F_lᵀ F_l=e0 P+E,

where E symmetric, E u=0, max diag E=o(1), max offdiag E=o(1/T), absolute row-sum norm o(1). Indeed subtracting fixed center gram from (W) and scaling by D^−1/2 gives population e0P plus these uniform errors. Each underlying V Gram entry is bounded by maximum margin because rows sum one, off means O(1/T); Bernoulli-type scalar concentration as in the unweighted proof applies, with duplicate pairs not counted as independent samples. Exact row identities yield kernel u.

Use R=(H_F+e0 uuᵀ)^−1/2 sqrt(e_K). The mixed-entry analytic lemma from that proof gives R=α I+E', α=√(e_K/e0)→α0∈(0,1), diag E'=o(1), off E'=o(1/T). It commutes with P. Let B_l=F_l R. Their exact Gram is e_K P; per-part columns sum zero, and B_l u=0. Give duplicate pairs opposite zero-sum unit f_l with max entry O(M^−1/2), globally exactly orthogonal to B-l columns. Put

    Htilde_l = (B_l + √ρ f_l uᵀ) D^1/2.

Then its exact aggregate Gram is G, and its columns individually sum zero. The newly added term entry size is √ρ·O(M^−1/2)·O(T^−1/2)·O(1)=O(T^−3/2). The nonmean part B_l D^1/2 = A_l(D^−1/2 R D^1/2), and conjugation by bounded diagonal scalings preserves scalar leading αI, diagonal o(1), off o(1/T). Consequently the normalized shifted group table

    Vhat_l=1_M gᵀ/H + Htilde_l

has all entries nonnegative for sufficiently large T by the same per-entry argument as in the unweighted proof: diagonal coefficient α+o(1)>0 on V_lji, remaining positive constant·g_i/H≥constant/T, off perturbation ≤2 max off=o(1/T) because ||A_l row||₁≤2, mean term o(1/T). Column sums are exactly g_iν, and group row sums need not be one in this final corrected physical score (allowed by actual geometry).

Use the actual old-part simplex tight frame to realize group aggregate contrast scores sqrt b S Htilde_l[j,i]. They sum zero within each old part, so give physical (mathcal W_i) with Gram cS²G, exactly as in isotropic-physical-collinear-transfer.md Section 5. Divide by g_i for W_i of every high point in its cluster. Nonnegative Vhat_l implies each individual score ≥−sqrt b S(g_i/H)/g_i=−sqrt b s, hence old-across actual full dots ≥b. Put W_low=0. Actual high/low Euclidean units, all within part dots a and exact free rank now follow Section 1. Full mean bound also holds genuinely because full smaller Gram bI+aJ and chosen total height S gives orthogonal mean norm² hδ(1−θ)/K−S²/K²≥0 for large T. This proves upper normalized C for every C>μ/e0.

## 3. Reverse: this specified physical class cannot beat the weighted isotropic supremum

In any bounded-C sequence of the specified class, lower labels have old contrasts zero by zero heights and nonnegative scores. Average each high cluster's dot inequality to every low label over its centered variations. The low free mean has norm²≤(h+H)δ/N, and its dot to every cluster center is ≤−δ−sqrt b s<0. Thus all centers have the same orientation along g_axis and norm Ω(√δ). For different clusters the physical free center dot is t_i t_j (variations orthogonal). Actual pair upper from old score nonnegativity is O(δ), because each high s=S/H=O(T^−2) and c=Θ(T²). Hence each t_j=O(√δ). The true unit norm in each cluster (subtracting its prescribed variation norm) forces

    ||W_j||² = b/g_j + O(δ).

The nonnegative actual shifted GROUP SCORE table Q has column sums M g_j s, per-part row deviation from S with squared total ||Σ_j g_j W_j||²=O(1) by the full geometric mean bound. Its Gram is (mathcal Wᵀ mathcal W+cM S² ggᵀ/H²). The aggregate old norm lower implies cM S²=Ω(T) from row square sum, so S=Θ(1/T). Normalize by S and average over the c actual old parts to get G. Along a subsequence e_K=b/(cS²)→e>0, the diagonal G_jj=g_j e+o(1) follows from actual unit norms. For distinct groups, true high cross and t_i t_j≥Nδ/(h+H) yield

    G_ij ≤ g_i g_j [M/H² − δ(1+N/(h+H))/(cS²)]
         = g_i g_j (ν−e+o(1))/H.

As in the unweighted reverse, proportionally shrink overfull rows of each actual normalized old-group table then fill nonnegative deficits to get exact row-one tables, retaining true fixed columns g_jν. Aggregate changes of type diagonal and ordered cross sums over all c parts are o(cT), by scaled row deviations squared O(T²) and total O(T^(5/2)) L1 corrections. Gram row sums of repaired tables are g_jν. For each type a, actual total off per T is therefore π_a g_a(ν−e)+o(1), and sum over b of the target cross uppers equals exactly this same quantity. Finitely many asymptotic nonnegative upper defects must each vanish. Type symmetrization yields all moments (W) for e. Thus e≤e_*; true height bound gives e≥μ/C.

As before, abstract attainability on sparse subsequences extends along all admissible T by repeating large but o(T)-sized exact type blocks, filling any admissible residual size, then type symmetrization of aggregate moments. Abstract weighted e_* is positive: use first T rows with a sufficiently small multiple of the centered weighted projection pattern A = q0 P D^1/2 (P as above; rows sum zero since D^1/2 1=√g∝u; columns sum may not be zero in this direct pattern unless left kernel is 1). To ensure both sums, choose an orthogonal map of left unit 1_T/√T to u and use q0 Oᵀ P D^1/2: left 1 is killed, right 1 killed. Such an orthogonal O can be the identity plus a rank-two modification (rotation in span of u and uniform unit); off-diagonal entries O(1/T), diagonals bounded. Then negative entries of this A are O(q0/T); add row mean g/H and take fixed q0>0 sufficiently small for nonnegativity. Remaining M−T rows have only that mean. Gram after D normalization is exactly q0²P. Here the two unit directions have positive mutual dot bounded below by a constant (since g bounded), so the rotation formula O=I+(u vᵀ−v uᵀ)+(u vᵀ−v uᵀ)^2/(1+u·v) for v=uniform unit is well-defined and has the stated entry bounds. If u=v use I. Thus e_*>0; it is bounded by column square caps. 

Consequently the normalized physical optimum in this weighted cluster class has exact limit μ/e_* along admissible T. This goes beyond a mere lower-bound candidate: any future weighted isotropic transport pattern with energy e0>e(μ) would construct a real unrestricted competitor to Conjecture A through this subfamily. The variational equivalence itself does not assert any such superior pattern, nor rule out other free cluster shapes or arbitrary nonclustered geometry.