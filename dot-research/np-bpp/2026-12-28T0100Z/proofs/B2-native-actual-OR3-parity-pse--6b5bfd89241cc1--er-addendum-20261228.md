# Charge new touched groups to projected variance: quadratic support budget and sqrt-log joint rank barrier

2026-12-28. Stronger exact addendum to Gaussian Poisson second-moment covering and preceding nearest-plane joint-affine pseudo barrier. No size reduction of integer lifts needed: only NEW source clauses matter for local forest moment realization, and previous-span projection cannot alter their integer coefficients because previous private directions vanish there. Orthogonal actual pair/selector residuals pay for newly touched groups. Direct joint-affine rank obstruction improves from Ω((log N)^(1/3)) to Ω(sqrt(log N)) on actual high-RAW-girth fixedgap OR3 NO family. No general solver lower, no joint minimizer-hull persistence, no numerical run.

## 1. Exact pseudo covariance group structure

Use independently audited OR3 parity-even moment construction and refined q+t integer variance threshold. Independent integer parameters of invariant affine subchart L_* (or repeated L_* typed raw lift) are roots a_v, private selector pair h_{r,1},h_{r,2} for each actual source clause r, independent gadget bits, and free actual first pair splits y_p. Actual physical aggregate label of pair p is x_i; in vector moments centered y_p = -centered x_i/2 + epsilon_p. Private epsilon_p lines mutually orthogonal, orthogonal to all base vectors, squared norm≥1/24 (constant-one pairs pinned and absent). Each clause has distinct orthogonal private selector residual two-space with Gram

    C_res = [[1/18,-1/36],[-1/36,1/18]],

orthogonal across clauses and to roots/gadgets and pair epsilon lines. For INTEGER nonzero coefficients b1,b2 its norm² contribution is (b1²+b2²-b1 b2)/18≥1/18. Actual h3 and slacks are linear functions of these h coordinates and roots. Each actual aggregate gate label has private selector support in at most ONE actual source clause (or none for root/gadget/constant). All this is the previous explicitly verified Gram; no new stochastic independence assumption.

For an integer-affine readout n on L_* (integer coefficients on its independent actual parameter lattice), define:
- P(n) = free pair indices p whose coefficient on independent first split y_p in n is nonzero;
- A(n) = source clauses r whose independent selector coefficient pair (h_{r,1},h_{r,2}) in n is nonzero;
- G(n) = source clauses supporting aggregate gate labels x_i of pairs in P(n) (each pair contributes at most one);
- T(n) = A(n) ∪ G(n).

Its true parameter evaluation depends on these source clauses, their roots and any other pure-root/gadget coordinates, and these active pair splits. If a set of such readouts has union T of size<source Berge girth g, their full first/second moments are simultaneously realized by the genuine local parity-even forest law plus independent conditional pair splits. Extend outside parameters arbitrarily as integers. This is the earlier local moment lemma; no requirement each individual variance small if the union support bound can be proved another way.

## 2. NEW-GROUP residual charging under arbitrary real projection

Let b_1,...,b_r be any sequence of independent actual integer readouts (e.g. integer dual vectors of a normalized joint profile). Work with their centered Gram vectors in the actual pseudo covariance Euclidean space. For j, let

    P_{<j}=∪_{i<j} P(b_i),    T_{<j}=∪_{i<j} T(b_i).

Let δ_j² be squared norm of Gram-Schmidt residual of centered b_j after orthogonal projection onto real span of centered b_i for i<j. Thus this residual is centered b_j MINUS an arbitrary real linear combination of earlier readout vectors (the actual orthogonal projector coefficients; no integrality of these subtraction coefficients). Define new split set

    ΔP_j=P(b_j) minus P_{<j}.

Define newly touched clauses

    ΔT_j=T(b_j) minus T_{<j},

and split it into new gate clauses ΔT_gate=ΔT_j ∩ G(b_j), and other new clauses ΔT_nongate=ΔT_j minus G(b_j).

Every new gate clause is charged to at least one active split p∈ΔP_j: if a pair supporting that gate had already been active, the gate's clause would belong to T_{<j}. Distinct gate clauses can be charged to distinct pairs because a pair gate label has private selector support in at most one clause. Thus |ΔT_gate|≤|ΔP_j|.

For any p∈ΔP_j, every earlier readout's coefficient on private epsilon_p line is zero (its independent first-split coefficient zero), while new actual integer readout b_j has nonzero integer coefficient on that line. Subtracting arbitrary REAL earlier combinations cannot change this coordinate. Hence new residual variance has at least1/24 from each distinct p∈ΔP_j.

For any r∈ΔT_nongate, earlier readouts have neither explicit selector coeff in r nor active split gate with private support r (otherwise r in T_{<j}), so all their centered vectors have zero component in r's private selector residual two-space. New b_j has nonzero INTEGER independent selector coeff pair in r, and no current active split gate contributes private coefficients there because r not in G(b_j). Thus its actual residual component remains exactly its integer selector pair combination after orthogonal subtraction. SPD integer bound gives ≥1/18 from each distinct r∈ΔT_nongate. These clause residual spaces mutually orthogonal and orthogonal to all new pair epsilon lines.

Therefore

    δ_j² ≥ |ΔP_j|/24 + |ΔT_nongate|/18
          ≥ (|ΔT_gate|+|ΔT_nongate|)/24
          = |ΔT_j|/24.

Summing the disjoint new-clause increments over the sequence proves

    |∪_{j≤r} T(b_j)| ≤ 24 Σ_{j≤r} δ_j².

This is the improvement: actual integer vectors b_j may have arbitrarily large ORIGINAL variance or coefficients in OLD touched groups; only new touched clauses are charged using their previously zero, still-integer orthogonal residual components. No nearest-plane size reduction required. The argument explicitly does not claim full residual coefficients integer (they need not be).

## 3. Smaller growing-rank threshold with Gaussian projected-dual stopping

Use exact genuine profile image normalization and Gaussian Poisson second-moment covering/Schur proof from separate frozen note

B2-native-actual-OR3-parity-pseudomoment-growing-joint-rank-Gaussian-Poisson-second-moment-covering-dual-nearest-plane-touched-forest-cubic-rank-budget-proof-20261228.md.

Normalize any tested rank-t joint profile after restricting to L_* to actual integer coordinates u∈Z^t (use true basis of image, lower rank if necessary; retain any nonprimitive index). Covariance C SPD by full parameter covariance. Coefficient Z^t Euclidean metric C; every integer vector b gives true integer-affine scalar readout bᵀu. Maintain rational span H_r of selected independent integer b_1,...,b_r. Orthogonal projection of Z^t to H_r^⊥ is discrete full lattice of dimension s=t−r (primitive H_r∩Z^t extends to integer unimodular basis). If s=0 stop. If projected lattice shortest length ≥2sqrt(s), stop with residual complement covered by Gaussian Poisson lemma. Otherwise choose any actual integer lift b_{r+1} of a nonzero projected vector with length δ_{r+1}<2sqrt(s). No need to control its original variance or size; projection short. This defines Gram-Schmidt residual norm δ_{r+1} independently of which lift chosen. At most t selections.

By new-group charging §2,

    |T|≤24 Σ δ_j² < 24·4 Σ_{s=1}^t s
        = 48 t(t+1) ≤ 96 t².

For exact non-strict sufficient threshold take g>96t². Thus all chosen readouts' needed clauses jointly form actual source forest, whose true local parity-even law plus relevant pair fibers simultaneously gives first/second moments of them. Integer affine forms of primitive H_r∩Z^t are real linear combinations of chosen basis b_i (their support contained same union), so that one genuine local law realizes all primitive H coordinate v moments, including actual integer values.

If H spans full coefficient space, all profile moments realized by true normalized lattice values and every quadratic nonnegative on Z^t pseudo-valid. Else extend primitive H basis unimodularly, write profile coordinates (v,w) integer full lattice. Schur residual covariance S on w exactly metric of projected dual lattice (min over real H), its shortest ≥2sqrt(s). Gaussian Poisson lemma gives for every real h and PSD Q some actual integer w with (w−h)^T Q(w−h)≤tr(Q S). For nonnegative quadratic f(v,w) (leading PSD, singular handled via f+ε||u||² and limit), complete square in w:

    f=f_red(v)+(w−h(v))^T Q_ww(w−h(v)).

Each actual integer v has f_red(v)≥−tr(Q_ww S) by this integer choice; actual local v moment law gives pseudo expectation same lower. Pseudo covariance of w−h(v)≥S by Schur residual plus PSD difference from optimal linear predictor, so square expectation≥trace. Hence E f≥0. This is exactly previous completion proof, with new smaller touched budget and no bound on original lift lengths. No efficient projected SVP algorithm needed, only existence of short vector or Gaussian-covered complement.

## 4. Consequence on actual high-RAW-girth fixedgap OR3 NO

The prior independently audited OR3 high-source-girth base and generic typed iid entropy/repair theorem give actual high-RAW-girth proper connected native fixed-gap NO family with source Berge girth g=Ω(log N_raw), repeated stable affine integer subchart and the parity pseudo moment functional supported on it. Thus for every direct joint affine quadratic envelope rank t with 96t²<g, pseudo lower validity holds on any current true chart containing L_* (restrict image normalization as above). PSD projector/resource frame remains valid on same pseudo exactly at physical binary radius 2N_raw/9. Therefore no such direct affine lower frame certifies positive excess for growing t=Ω(sqrt(log N_raw)) on this family. This is strictly stronger threshold than earlier O(t³) nearest-plane Gaussian budget, itself stronger than O(t⁴) Banaszczyk covering budget. No arbitrary NP/SAT algorithm lower or guarantee all fixedgap stocks; explicit method family only. Tight JOINT minimizer integer-hull persistence and further virtual-readout semantics not implied; pure direct affine lower criterion.

The new-group charge is general for this actual orthogonal residual architecture and could support other projected rank selections. Its exact assumptions are prior per-group zeros and genuine integer independent coefficients; if prior vectors had nonzero contributions in a supposedly new group, or group basis were not independent private directions, the charge would not follow. No stock computation needed.
