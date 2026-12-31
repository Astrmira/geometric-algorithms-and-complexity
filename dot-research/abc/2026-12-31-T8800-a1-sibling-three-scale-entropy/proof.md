# A1: many sibling clusters, relative-support gauge, and a sharp three-scale local decision entropy

## Model and main statements

This extends the preceding two-anchor clustered geometry to multiple sibling groups with their own internal stocks. It is a model of actual normalized vectors and uniform-sphere top1 label decisions; not an asserted general property of arbitrary ANN clusters or an end-to-end recall measurement.

Fix an orthogonal decomposition R^{w+D}=W⊕Z with w≥1, D≥2. Let b_1,...,b_m be distinct fixed unit coarse directions in W, whose convex hull is full-dimensional in W. For w=1 this means the two points ±1. Let E_b be their actual convex hull edge graph, which is connected. For every coarse group i, let U_i=(u_{i,j}) be a labelled stock of distinct unit vectors in Z, with label sets disjoint between groups. For 0<τ≤τ₀ define c=sqrt(1−τ²) and form the true unit stock

       P_τ(U) = { c b_i + τ u_{i,j} : i coarse group, j in group }.

Each internal stock may vary while retaining its labels. If at least one of their hulls is full-dimensional in Z, the lifted stock is full-dimensional in W⊕Z: its group differences span Z and its coarse projections affinely span W. All conclusions on label metrics below do not require the internal hulls to contain 0.

Let d_i=D(U_i,U_i') be the internal uniform-sphere top1 label disagreement of U_i and U_i' in Z; h_i,h_i' denote their support functions and Δh_i=h_i−h_i'. Then, for a sufficiently small fixed τ₀ depending on the coarse geometry,

       D_full(P_τ(U),P_τ(U'))
         ≍_{b,D} sum_i d_i + τ sum_{ij∈E_b} ||Δh_i−Δh_j||_{L¹(S^{D−1})}.       (1)

The constants depend on fixed b,D, not on the number of points per internal group, τ, or the two internal stocks. This is a two-term **relative-support** metric, not an individual group support metric. It shows a geometric gauge: full decisions are identical if and only if every internal decision fan agrees and all groups' support-function changes are one common function of u. In particular synchronized internal geometry changes can cancel exactly at the coarse-group level.

For fixed full-dimensional internal reference stocks and local normalized tangent parameter radius S, with D≥3, this metric yields the sharp **three-scale** local information law

       B_sib(S,τ,δ)=
            r log₂(1+S/δ)
          + k₁ log₂(1+S(S+τ)/δ)
          + k₀ log₂(1+S²/δ)
          + O_fixed(M).                                      (2)

Here M=sum_i N_i(D−1), K_i denotes each internal exact fan-flex tangent kernel, K=⊕ K_i, r=M−dim K, and

       K₀={v∈K : D h_i(0)v_i is the same function of u for every group i},
       k₀=dim K₀,   k₁=dim K−k₀.

The derivative is the internal support function's true L¹ derivative at the reference, defined precisely below. Constants depend on the fixed coarse and internal stocks, not on sufficiently small S,τ or δ. The code may decode arbitrary ambient label functions; lower bounds are not restricted to a physical representative. No general entropy formula is claimed here for D=2, where exact alternating internal modes persist and the earlier first-order opening proof deliberately does not apply.

## 1. Actual conditional coarse+internal decision decomposition

Use uniform ambient query via independent standard Gaussian X∈W and Y∈Z, writing Y=s u (s=χ_D, u uniform on S^{D−1}, independent). The grouped score maximum is

       c b_i·X + τ s h_i(u).

The chosen group is the argmax of these m scalar scores, or equivalently of

       b_i·X+σ s h_i(u),   σ=τ/c.

Inside the chosen group its winning label is precisely the internal winner α_i(u). All generic queries have unique winners; distinct unit coarse b_i ensure the group-score ties have zero conditional Gaussian probability, and distinct internal u_{i,j} ensure internal ties have zero u measure.

For fixed h=(h_1,...,h_m)∈[-1,1]^m and h' define C_τ(h,h') as the probability over independent X,s that the two shifted coarse score systems choose different groups. Define P_{τ,i}(h,h') as the probability that both choose i. For each internal direction u these objects depend only on the support height vectors h(u),h'(u). The exact identity is

       D_full =
         E_u [ C_τ(h(u),h'(u))
                + sum_i P_{τ,i}(h(u),h'(u)) 1_{α_i(u)≠α_i'(u)} ].      (3)

Different chosen groups necessarily disagree in their labels. If the group is the same, the only possible disagreement is the internal label. These are disjoint cases; no independence between coarse choice and internal winner is assumed, since the formula conditions on u.

## 2. Uniform coarse-shift disagreement is an edge-difference norm

We prove, for any h,h'∈[-1,1]^m and all sufficiently small τ>0,

       C_τ(h,h') ≍_{b,D} τ sum_{ij∈E_b}|(h_i−h_i')−(h_j−h_j')|,       (4)
       0<c_{b,D}≤P_{τ,i}(h,h')≤1  for every i.                         (5)

Let δ_i=h_i−h_i'.

### Upper bound, all comparisons charge connected coarse edges

If the two chosen groups differ, let i win in the first choice and j in the second. Then the pair score difference has reversed sign. Conditional on s, its unshifted value (b_i−b_j)·X lies in an interval of length σ s |δ_i−δ_j| between the two affine offsets. This scalar Gaussian has standard deviation ||b_i−b_j||>0, so the conditional probability is at most

       σ s |δ_i−δ_j|/(sqrt(2π)||b_i−b_j||).

Union bound over unordered pairs and integrate E s<∞. Because the actual coarse graph is connected, for any i,j the absolute contrast |δ_i−δ_j| is at most the sum of edge contrasts along any fixed graph path joining them. Choose all these paths once. Since b is fixed, the union bound is ≤C_{b,D} τ sum_{E_b}|δ_i−δ_j| for τ≤1/2.

### Lower bound from actual old edge-interface patches

For each true coarse edge ij choose a strict pair-interface point X_{ij} in (b_i−b_j)^⊥ where both endpoints have equal score and every other coarse point has a positive strict score gap below them. Such a point exists in the relative interior of the normal cone of a true edge. If w=1 only two coarse points exist, so take X_{ij}=0 with the third-label condition vacuous.

Choose a small compact relative ball A_{ij} in that hyperplane about X_{ij}, and a small slab around it of the normal coordinate, such that throughout the slab both endpoints are strictly above all other coarse sites by a fixed margin. For w=1 the relative ball is the singleton in the zero-dimensional section, with the ordinary slab being an interval. For finitely many true edges the slabs can be chosen disjoint: their center points are distinct because each has a strict specific top pair, and shrink their ambient neighborhoods. Each slab is compact, with positive transverse (w−1)-dimensional section measure (or counting measure in dimension zero).

Restrict s to [1,2], an event with positive D-specific probability. For sufficiently small τ the bounded shifts σ s h_i, σ s h_i' cannot overcome the fixed strict third-label gaps in these slabs, and all pair boundary locations for h,h' lie within the normal-coordinate slab. On the particular interval between the two affine pair thresholds (length σ s |δ_i−δ_j| in the linear score coordinate), the winners of the two coarse score systems are opposite endpoints. Standard Gaussian density on the compact slab is bounded below by a positive fixed constant. Integrating through A_{ij} therefore gives a conditional disagreement measure ≥c_{b,ij} τ|δ_i−δ_j|, and the r-range restriction multiplies by a fixed positive χ_D probability. Sum these disjoint slab events across old edges. This proves the matching lower in (4) uniformly over all h,h'.

### Positive robust common-group regions

For each group i choose an ordinary full-dimensional interior normal cone patch of the coarse vertex b_i, with a strict gap over all others. For s∈[1,2] and uniformly small τ, every allowed shift h,h' keeps i the unique winner throughout that patch. Its Gaussian measure is positive. Finite m gives a common positive lower constant in (5). No group-count-dependent 1/m approximation is used.

The metric (1) now follows by substituting (4),(5) into (3) and integrating u. This proof allows arbitrary h_i(u) in their bounded range; it does not approximate random internal ranks by independent group probabilities.

## 3. Exact common-support gauge

If all internal decision fans agree and Δh_i(u) is the same function for every i, then both coarse score systems differ only by a common additive shift σ s Δh(u). Their chosen groups are exactly identical on every generic query. Internal winners also agree, so full decisions agree. This implication holds for any τ<1.

Conversely if the full decision disagreement vanishes for a sufficiently small τ>0, metric lower (1) implies all d_i=0 and every edge contrast function Δh_i−Δh_j has L¹ norm zero. The support functions are continuous, so each contrast is identically zero; coarse graph connectivity makes the variation common across *all* groups. Thus the exact-fan equivalence is characterized by internal fan equivalence plus one common support-function change. Fixed anchors with fixed supports remove this gauge; freely moving sibling groups need not.

As a concrete family, choose every internal stock to be the same normalized axis-aligned box, and change all boxes to a different common set of positive side coordinates retaining unit vertices. Their internal decision fans are identical orthants, and their support-function variations common, so the full fan is unchanged exactly. Change only some groups' box side coordinates instead, and relative support variation becomes visible through coarse interfaces while internal label decisions remain the same.

## 4. Local support differentials in L¹ for actual normalized internal stocks

Fix now full-dimensional distinct internal reference stocks U_i^0 in Z, D≥3. Use independent tangent-normalization charts v_i and let the combined parameter v lie in an aggregate radius-S/2 ball. Define M=sum N_i(D−1). Each support function derivative at zero is the finite-dimensional linear map

       H_i v_i(u) = u·v_{i,α_i^0(u)}                 (a.e. u),

where α_i^0 is the original unique maximizing label off its fan boundaries. Then for sufficiently small local parameters v_i,w_i in an O(S) neighborhood,

       ||h_i(v_i)−h_i(w_i)−H_i(v_i−w_i)||_1
                              ≤ C_i S ||v_i−w_i||.              (6)

Proof. The base margin to the runner-up at u is positive outside the pairwise wall set. Perturbing all unit vertices within O(S) changes every score by O(S) uniformly in u. Thus outside the bad set where the original top margin is O(S), the original winner persists throughout the segment w_i+t(v_i−w_i). On this good set the support function is just the differentiable score of that one original vertex; the unit normalization derivative differs from its tangent differential at zero by O(S). Integrating the segment derivative gives pointwise error O(S||v_i−w_i||).

The bad set is contained in the finite union of bands |u·(p_j−p_l)|≤C S over distinct original points. Each band has uniform sphere measure O_{U_i^0}(S) by the one-coordinate density bound near zero (the pair length is fixed positive); hence their union does too. On this bad set the max score difference is bounded by the maximum vertex displacement O(||v_i−w_i||), and the frozen linear function H_i introduces at most O(||v_i−w_i||) additional error. Integration proves (6). This proof uses actual top-label margin stability, not a pointwise differentiability claim across moving ties.

Let ℐ be the Banach space of functions on the internal sphere with the summed L¹ norm on coarse-edge-indexed components. Define the linear relative-support map

       ℐ(v) = ( H_i v_i−H_j v_j )_{ij∈E_b}.

For the true relative-support difference functional appearing in (1), write

       ℛ(v,w)=sum_{ij∈E_b} ||[h_i(v_i)−h_i(w_i)]−[h_j(v_j)−h_j(w_j)]||_1.

Equation (6) and the triangle inequality give

       | ℛ(v,w)−||ℐ(v−w)|| | ≤ C_fixed S ||v−w||.       (7)

Let K be the direct sum of individual exact internal fan-flex tangent kernels. On K define K₀=ker(ℐ|_K), the common-support-derivative gauge, and let K₁ be its orthogonal complement *within K*. Since coarse edges connect all groups, K₀ is precisely the common derivative condition in the theorem. On fixed finite-dimensional K₁ the map is injective and its L¹ norm bounds the input norm below by a positive stock-specific constant (compactness of its unit sphere). On K₀ it vanishes exactly. We denote K^⊥=H (hard parameter subspace), and use Δ_H,Δ_1,Δ_0 below.

## 5. Sharp local entropy upper

The preceding universal A1 internal fixed-stock theorem gives for each group

       D_i(v_i,w_i)≤C_i(||Δ_{H_i}||+S||Δ_{K_i}||).

Here H_i in this displayed norm denotes the orthogonal complement of K_i in its tangent parameter space (not the support derivative operator H_i in Section 4). We sum these bounds over the fixed finite number of groups and equivalently use aggregate Euclidean norms on H,K.

By (7), bounded linearity of the relative derivative, and its vanishing on K₀,

       ℛ(v,w) ≤ C_fixed(||Δ_H||+||Δ_1||+S||Δ||).

Insert into (1). Since τ≤1 and S small, obtain

       D_full(v,w)≤C_fixed[||Δ_H||
                          +(S+τ)||Δ_1||+S||Δ_0||].

A product grid in the three orthogonal parameter subspaces, at precisions Θ(δ), Θ(δ/(S+τ)) and Θ(δ/S), covers the radius-S ball. Choose actual parameter representatives in occupied cells. The number of cells gives exactly the upper of (2), up to an additive O_fixed(M) information constant. If a subspace dimension is zero its term is absent; if its tolerance exceeds its extent use one cell.

## 6. Matching local entropy lower

We need a fixed-decomposition lower for the true internal disagreement, not only a count of singular values in an unspecified coordinate basis. The earlier A1 universal first-order opening theorem provides for each fixed normalized U_i^0 a generic tangent perturbation h_i such that the original-edge direction derivative A_i(t)=DΦ_i(t h_i) has A_i(0)|_{H_i} injective, kernel K_i, and A_i'(0)|_{K_i} injective modulo im A_i(0) (this was proved by true polygonal two-face geometry).

Consequently the linear map from H_i⊕K_i with columns [A_i(0)|_{H_i}, A_i'(0)|_{K_i}] is injective. The scaled column map [A_i(t)|_{H_i}, t^{-1} A_i(t)|_{K_i}] converges to it as t↓0. Uniform lower singular bound then yields

       ||A_i(t)(Δ_{H_i}+Δ_{K_i})||
                  ≥ c_i(||Δ_{H_i}||+t||Δ_{K_i}||).

Derivative changes on a sufficiently small radius-c_i' t ball around t h_i are O(c_i' t)||Δ||, which can be absorbed into the right side. Integration along segments and the earlier actual pair-interface core lower comparison of normalized original-edge shifts with true decision disagreement therefore imply on that ball

       D_i(v_i,w_i)≥c_i''(||Δ_{H_i}||+t||Δ_{K_i}||).

Choose each group perturbation center with t a sufficiently small fixed multiple of S, so the resulting aggregate product ball contains a common Euclidean radius-cS ball around this center entirely within the original parameter domain. The true internal metric sum on it dominates

       ||Δ_H||+S||Δ_K||.

Now (7) and injectivity on K₁ show

       ||Δ_1|| ≤ C_fixed(ℛ(v,w)+||Δ_H||+S||Δ||).

Multiply this by τ≤1. By (1) the term τ ℛ is controlled by full decision distance, and the latter two terms after multiplication by τ are also controlled by the preceding internal lower. Hence full distance dominates τ||Δ_1||. Together the lower bounds give

       D_full(v,w)≥c_fixed[||Δ_H||
                          +(S+τ)||Δ_1||+S||Δ_0||]

on this actual cS parameter ball. This does not require the directions in K₀ to integrate to a common-support exact fan deformation: their remaining S² sensitivity comes from the true internal rank opening as in the original theorem.

A product-grid packing in the three orthogonal subspaces on that ball gives ≥c_fixed(1+S/δ)^r (1+S(S+τ)/δ)^k₁ (1+S²/δ)^k₀ stocks with pairwise actual ambient decision distance >2δ. The lower uses the triangle inequality of disagreement: a shared arbitrary label decoder cannot be within δ of two such stocks. Taking logs proves (2). The constants are independent of τ/S, so all three crossover regimes are included for fixed reference geometry.

## 7. Gauge dimensions in a concrete normalized box family

For an internal oriented box with strictly positive side-coordinate vector a of norm one, its support function is h(u)=sum_l a_l |u_l|. Its internal exact fan-flex kernel comprises tangent side changes a·da=0; these d−1 directions preserve the orthant decisions exactly. This can also be read from the known inscribed-cone holonomy result (Manecke–Sanyal, [Inscribable fans I](https://arxiv.org/abs/2012.07724)). It is immediate directly for this box family.

If all groups use the same coordinate axes, a common support derivative means they have the same side-velocity vector da: the functions |u_l| are linearly independent (evaluate at coordinate axes). Thus the K₀ dimension is D−rank of the row vectors of actual group side coordinates. Identical internal boxes give dim K₀=D−1, while sufficiently diverse side vectors reduce or eliminate the synchronized gauge. The exact three-scale theorem above applies to the full unconstrained local normalized stocks around these fixed references; the boxes illustrate the gauge rank rather than imposing box-constrained perturbations on the theorem.

The earlier two-anchor unfreezing family can be viewed as a special pinned support case with a degenerate coarse gap of order R. In the present fixed coarse geometry, relative support has scale τ; no uniformity as coarse b degenerates is claimed.

## 8. Independent actual exact controls

The native replay uses 18 full-coordinate rational sibling-cluster banks with coarse dimensions 2,3 (actual unit boxes) and internal dimensions 2,3,4, three physical τ scales. It independently evaluates full maximum label sets under actual inner products, compares the resulting group ids and internal labels, and verifies exact common support-gauge invariance.

There are 1,800 exact common-gauge query controls; 1,245 generic full conditional group-choice checks; 5,244 deliberate actual old-coarse-interface switching queries between two shifted thresholds; 219 explicit internal label permutations changing rank while the coarse group is unchanged. For every bank an exact width-row rank computes the identical-box gauge and two-width gauge, independently checking D−1 versus D−2. All vectors are actual unit vectors and neighbor changes within a group have small physical displacement. Total 19,104 exact assertions. The exact coarse interface proof and local entropy proof, not finite sampling, establish the universal statements within their stated families.

The engineering interpretation remains carefully scoped: scalar cluster radius is not a sufficient predictor of label-decision compressibility. Relative support information can determine which inter-cluster geometry must be retained, and synchronized hidden modes behave differently from independent hidden modes. A concrete coding system needs actual chart and metadata costs, query distribution, index traversal, and performance validation.
