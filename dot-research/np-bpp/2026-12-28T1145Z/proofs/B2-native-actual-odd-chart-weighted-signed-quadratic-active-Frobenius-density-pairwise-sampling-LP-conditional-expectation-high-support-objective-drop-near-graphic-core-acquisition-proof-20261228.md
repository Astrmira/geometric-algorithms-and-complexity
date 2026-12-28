# Weighted signed quadratic density solver on an actual odd chart, with paid high-support exceptions

2026-12-28 C7. Extends earlier deterministic dense simple cographic MaxCut backend to arbitrary verified actual odd affine charts whose measured normal basis is mostly support<=2 in objective. Handles signed offsets, duplicate material weights/net cancellation, high-support residual material cost, many purely unary/free basis directions. Mechanical near-graphic normal-core basis acquisition under supplied exception set. Standard AKK dense sampling/linear LP method credited; C3 exact signed Ising backend adjacent, B4 confirms no identical derivative sample bound. No generic favorable basis/exception acquisition or arbitrary B2 solver.

## 1. Actual odd chart and exact low-support objective reduction

Let actual proper square cubic stock N rows/material IDs, N divisible3. Verified actual GF2 affine odd chart

    x_i = a_i + ell_i · z,   z∈GF2^d,

all chart words odd on every actual original row, actual physical bit readouts. Full odd chart or verified necessary affine restriction containing every exact target. Thus ANY output chart vector yields true odd word; no original row discarded. Selected weight W=Σ actual material bits, odd exact iff W=N/3, and legal arbitrary near can be obtained by monotone odd trim.

Group identical restricted normals ell among original material IDs. Their offset counts n0,n1 determine physical contribution for evaluation p=ell·z:

    W_ell(p) = n1 if p=0, n0 if p=1.

Equivalently constant min(n0,n1) + nonnegative residual weight |n0−n1| times p or 1−p depending which count larger. Opposite-offset balanced pairs cancel EXACTLY in selected objective, but material IDs and actual original rows remain in chart and final check. Zero normal contribution fixed by offsets, count exactly. This cancellation may occur in restricted affine chart; no assumption full odd chart has opposite offsets.

For nonzero normals with support>=3 in chosen basis, drop ONLY their nonnegative residual objective term, retaining all constant contributions. Let H_net be sum of their dropped residual weights (<=actual number of dropped high-support material IDs). Keep unary support1 and pair support2 residuals. Then for EVERY chart z, if W_low is retained objective including constants,

    W_low(z) <= W(z) <= W_low(z)+H_net.                              (1)

This is exact original material-weight comparison, not deletion of original physical constraints or material positions, nor relaxation of actual parity chart. For each retained pair evaluate XOR as z_i+z_j−2z_i z_j in ordinary binary bits. Including signed complement terms yields weighted signed quadratic integer objective

    W_low(z)=C + sum_i b_i z_i + sum_{i<j} q_ij z_i z_j,              (2)

q symmetric notation q_ji=q_ij, q_ii=0, coefficients actual counts after net grouping (q_ij = ±2 residual pair count). b and C exact integers, signed okay. If a coordinate incident to NO nonzero quadratic coefficient, choose independently minimizing its unary term, adjust C, drop that coordinate from active approximation variables; its effect on dropped high-support terms still bounded by (1). Thus active quadratic variable count n (<=d), not whole nullity. If no pair terms, solve W_low exactly by unary minimization. Otherwise let n>=2 active, retain their full signed quadratic (2).

## 2. Deterministic derivative estimator for arbitrary signed weighted quadratic

Fix accuracy eta>0 (constant for gap solver) relative to original physical N. Define integer row norm bounds

    R_i = sum_j q_ij²,   u_i=ceil(sqrt(R_i)),   U=sum_i u_i,
    Lambda=sum_i R_i=sum_{i,j} q_ij².

All actual integer coefficient bit sizes poly(log N,input), square roots bounded by integer arithmetic ceilings. Pad active coordinate count n to Q=2^ceil(log2 n) <=2n with isolated dummy coordinates (all zero coefficients), index by GF(Q). Choose

    s = max(1, ceil(4 Q U²/(eta² N²))).

If s>Q, brute force all 2^n active assignments, exact W_low minimum, fits exponential bound below because n<=Q<s. Else choose s distinct field positions t_j, enumerate all Q² affine sample sequences X_j=alpha*t_j+beta with alpha,beta∈GF(Q) (alpha=0 included), and all 2^s guessed binary values epsilon_j at sampled positions. Finite field construction by monic irreducible degree log2 Q brute+gcd polynomial in Q as prior; actual deterministic enumeration. As dense proof, uniform alpha,beta yields pairwise independent uniform X_j, enough for variance.

For fixed sample/guess estimate every linear derivative coordinate:

    hat rho_i = (Q/s) sum_j q_{i,X_j} epsilon_j.

No nonnegative coefficient assumption. For analysis take a fixed optimal Boolean vector z* of W_low, arbitrary dummy bits; the true labels on sample included among guesses. True rho_i*=Σ_j q_ij z*_j, mean estimator rho_i*. Since summands pairwise independent, variance

    Var(hat rho_i) = (Q²/s) Var(q_{i,X} z*_X)
                  <= (Q/s) Σ_j q_ij² = Q R_i/s.

Use second moment of signed summands, not Bernoulli assumption. Therefore expected total absolute derivative error

    E[ total |hat rho_i−rho_i*| ]
        <= sqrt(Q/s) Σ_i sqrt(R_i)
        <= sqrt(Q/s) U
        <= eta N/2.

By averaging at least one enumerated sample with its correct optimum labels has error E<=eta N. We need not know which; every resulting candidate is evaluated, take best W_low. Padded dummy positions contribute zero linear and derivative coefficients, estimator normalization Q exact. All estimated signed values rational (denominator s).

For complexity U²<=4 n Lambda as for positive integer R, ceil sqrt(R)<=2sqrt(R), and Cauchy. Thus s <=1+32 n² Lambda/(eta² N²). Sharper measured U version can be used. Q² sample family poly(n); all guesses 2^s. If brute fallback s>Q, 2^n bounded by same exponent. Hence measured runtime of forthcoming exact LP+rounding

    2^O(1 + n² Lambda/(eta² N²)) * poly(actual input,N, eta bit length),

and sharper directly 2^O(1+QU²/(eta² N²)). This parameter counts actual weighted/net quadratic coefficients, not just number of nonzero supports or assuming simple graph. Example unweighted simple signed pair supports gives Lambda proportional to pair count and recovers density scaling. Repeated material multiplicity may concentrate Lambda, making bound large; opposite-offset cancellations help only when actually present. Unary terms not sampled, exact.

## 3. Exact penalty LP and conditional-expectation minimization

For fixed guess, fractional active variables y∈[0,1]^n, rho_i(y)=Σ_j q_ij y_j. Define linearized objective

    F(y;hat rho)=C+Σ b_i y_i + (1/2)Σ_i y_i hat rho_i.

Independently rounding y to binary gives expected true RETAINED quadratic weight

    E_low(y) = C+Σ b_i y_i+(1/2)Σ_i y_i rho_i(y),

because each distinct variable product expectation factors. Therefore |F−E_low|<=.5Σ_i |rho_i(y)−hat rho_i| using 0<=y_i<=1. Solve exact rational LP

    minimize F(y;hat rho) + (1/2)Σ_i e_i,
    0<=y_i<=1, e_i>=0,
    e_i>=rho_i(y)−hat rho_i,
    e_i>=hat rho_i−rho_i(y).

One may add safe polynomial-size upper bounds on e_i, e.g. (Q+1) times max(1, sum_{ij}|q_ij|) covers all attainable discrepancies; never restrict relevant solutions, compact feasible polytope. Feasible objective >=E_low(y). For optimal binary z* and good estimate total error E<=eta N, choose e_i=|rho_i*−hat rho_i|, objective <=W_low(z*)+E. Thus optimal LP solution for that guess has expected independently rounded weight at most OPT_low+eta N. Exact rational LP polynomial-bit by standard rational linear programming; matrix coefficient bits from actual counts, estimated q/s signed entries and finite bounds. No convexity assumption on signed quadratic or LP integrality.

Derandomize rounding by conditional expectation MINIMIZATION: fix one binary variable at a time to value0 or1 whose expected remaining true quadratic no larger than current; current is probability-weighted average of those two option expectations. Evaluate exact rational quadratic expectation with fixed bits and remaining y probabilities; at end binary W_low no greater. Choose best measured candidate over all samples/guesses and include fixed unary-only choices. Hence deterministic output with

    W_low(output) <= min_chart W_low + eta N.

No use of approximate numerical gradient, spectral heuristic, or random final verification; full legal/row test next.

## 4. True physical gap solver

By (1), same actual chart output satisfies

    W(output) <= min_chart W + H_net + eta N.

If true original exact target exists and chart preserves it, min_chart W=N/3: all odd rows count>=1 force W>=N/3 and target attains. Thus Q3 true original count3 at output satisfies 3W=N+2Q3; delete exactly W−N/3 selected actual IDs to legal weight, toggling at most3 each:

    Dlegal <= 3(W−N/3) <= 3(H_net+eta N)      on true YES.           (3)

All actual original physical row counts and legal final W verified. High-support terms only dropped in objective, full chart preserves every actual parity equation before trim. No claim arbitrary physical constraints removed or ignore actual rows after output.

For fixed epsilon>0, measured H_net/N small enough to choose fixed eta>0 with 3(H_net/N+eta)<epsilon, and measured n² Lambda/N² at most polylog N, above deterministic runtime quasipolynomial for exact-YES vs legal D>=epsilon N fixedgap promise. If parameter O(log N) or constant, polynomial (fixed eta). If actual output D<epsilon N excludes gap NO; if not, true exact YES impossible under these guarantees, so promise NO. Outside promise small legal D only near result, not exact YES. If exception mass or parameter too large, no efficient/NO guarantee. This strengthens dense simple cographic graph scheme to weighted signed pairwise normal bank plus small paid higher-arity material mass. No generic sparse basis or Frobenius bound.

## 5. Acquire support-two basis from a measured near-graphic normal core

Instead of guessing favorable basis directly, suppose after choosing a verified odd affine chart one has a measured exception NORMAL-LABEL set whose residual objective mass H_net is acceptable. Consider remaining nonzero distinct actual normals ell_i (multiplicities retained in weights), whose span V rank r may be less than full d. If their binary vector matroid is independently verified graphic, obtain a graph representation gamma_i on the same labels (standard graphic recognition/construction as earlier C3 verified graphic-readout methods; no generic near-graphic recognition promise). Root each connected graph component's vertex coordinates, delete one redundant incidence row per component, so gamma_i supported on<=2 coordinates in an r-dimensional coordinate space. Verify exact equality of dependency kernels of matrices with columns ell_i and gamma_i (Gaussian) on actual retained labels.

Then map T:V→span gamma by T(Σ alpha_i ell_i)=Σ alpha_i gamma_i. Common dependency kernel makes this well-defined and bijective. Choose actual basis of V, extend to full original normal space, extend T to invertible linear coordinate transform sending complement to extra coordinates. Dual invertible parameter substitution leaves actual odd chart and target coverage unchanged. All retained graph-represented normals now have support<=2; exceptions arbitrary, paid only their measured residual objective mass (if some become low support, can retain them beneficially). Constants/offsets unaffected by linear coordinate change; same-sign and opposite-sign multiplicity handling remains exact. No generic acquisition of SMALL exception set or dense weighted graph promised; verify graphic representation and weighted quadratic density parameter after transformation. Earlier C3 graph matroid representation recognition only standard known backend, no new implementation assertion here.

No arbitrary class or basis acquisition, no universal small exceptional mass or matrix parameter, no new raw inventory or generic NP claim. Standard dense approximation idea credited; actual odd-chart weighted signed reduction, measured variance and physical trim are the scoped result. Independent audit requested.
