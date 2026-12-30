# Low-degree Boolean-chart SOS optimality from submodular derivative certificates

2026-12-28 C7. Hierarchy certificate extension of actual derivative-neighborhood greedy slack and signed absolute-dominance SFM. Standard Boolean SOS and submodular base/Lovász min–max credited. Key scope: independent Boolean CHART coordinates and displayed objective, not automatic degree transfer to original physical exact-one polynomial system. No generic small derivative SOS degree; measured certificate only. Prior native highgirth SOS lower barriers unaffected.

## 1. Measured derivative SOS and fixed order greedy slack

Let F(b) be explicit real/rational multilinear function polynomial on independent Boolean bits b∈{0,1}^d, degree r. In actual application chart readouts affine over GF2 and verified target-covering odd physical words, F actual Q3 or W or verified submodular surrogate on these independent parameter bits (after actual sign gauge). Such parameter transformations can expand readout polynomials; r is MEASURED on these coordinates. Let D_ij F(T) denote discrete mixed second difference at context T excluding i,j. Assume every pair has a verified Boolean SOS certificate

    −D_ij F(z) = sum_l p_{ij,l}(z)^2  modulo Boolean relations z_k²−z_k=0,

with deg p_{ij,l}≤t0 (coefficients may real; nonnegative weights absorb as square-root coefficients). Context variables only actual derivative scope; identically zero derivative uses empty sum. This entails actual F submodular. Mere pointwise submodularity need not provide such low-degree certificates, so this is extra measured hypothesis.

Fix any total coordinate order (reindex 1..d) and greedy increments s_i=F([i])−F([i−1]), where sets interpreted binary supports. Previous exact pointwise telescoping identity for any Boolean b is

    F(b)−F(empty)−sum_i s_i b_i
      = sum_{j<i} b_i(1−b_j) [−D_ijF(T_ij(b))],

with T_ij(b)={k:k<j} union {k:j<k<i,b_k=1}. It is derived by adding missing predecessors in increasing order inside each selected coordinate's marginal; identity valid without submodularity.

Substitute T_ij into derivative SOS, just fixing some context bits and leaving others b_k, so degree of each p(T)≤t0. Boolean selector b_i(1−b_j) is idempotent, so each term becomes

    b_i(1−b_j) p(T_ij)^2 = [b_i(1−b_j) p(T_ij)]²

mod Boolean. Thus for EACH order, greedy slack F−F(empty)−sum_i s_i b_i has explicit SOS modulo Boolean with squared polynomial degree≤t0+2, original polynomial degree r. All identities from equality as Boolean functions valid in Boolean polynomial quotient with derivation degree bounded by max(r,2t0+4): repeatedly multilinearize any expression using b_i²−b_i (no degree increase; each replacement has multiplier degree at most current monomial degree−2). A polynomial vanishing on whole cube reduces to zero because distinct squarefree monomials linearly independent. No high-degree ideal proof hidden in equality.

## 2. Exact value at low Boolean SOS degree and optional fixed certificate

Set D even at least max(2,r,2t0+4). Let any degree-D Boolean pseudoexpectation normalized Ẽ[1]=1, positive on squares within degree and annihilating degree-admissible Boolean relation multiples. Its unary p_i=Ẽ b_i lies in [0,1] since b_i²=b_i and (1−b_i)²=1−b_i. Sort these p decreasing, choose corresponding order in §1. Apply Ẽ to the SOS slack to obtain

    Ẽ F ≥ F(empty)+sum_i s_i p_i
         = E_{uniform threshold T} F({i:p_i≥T})
         ≥ min_actual_binary F.

Middle chain expression by sorted consecutive differences, true value expectation. Dirac at actual minimizer is feasible pseudoexpectation, so degree-D Boolean SOS relaxation has EXACT minimum value (no claim all optimizer moment laws flat or realizable). Actual threshold chain has min value≤middle expectation; for optimal pseudoexpectation, chain gives true minimizer. This argument uses only degree-D normal Boolean pseudo rules and measured derivative SOS. It is not a faster SFM algorithm.

One may also get single fixed SOS certificate F−m for m=min F, independent of a pseudoexpectation's p order. Standard normalized base polytope B(F−F(empty)) has exact min–max dual s* with

    m=F(empty)+sum_i min(0,s*_i).

Base polytope is convex hull of all greedy vectors s^π: for any REAL weight y, sort y decreasing; as in earlier base-polytope proof, prefix inequality yields support-function maximum at greedy vector of order, even negative coordinates (last term uses total equality). Thus equality by convex separation. By finite convex Carathéodory choose representation s*=sum_h alpha_h s^{π_h}, alpha_h≥0, sum alpha=1, at most d+1 terms. For rational F use rational optimal s* (standard exact base LP separation) and rational representation (finite rational convex hull). Existence of this representation sufficient for degree statement; can assemble fixed certificate from a verified greedy decomposition (standard optimization/separation on greedy convex hull) and supplied derivative certificates. No need enumerate d! permutations.

Average their §1 SOS slacks with nonnegative alpha. Then add

    F(empty)+s*·b−m
      = sum_{s*_i>0} s*_i b_i + sum_{s*_i<0} (−s*_i)(1−b_i),

which is degree2 Boolean SOS since b_i²=b_i, (1−b_i)²=1−b_i. Thus F−m has fixed SOS certificate with degree≤D modulo Boolean. This is an exact hierarchy certificate of lower optimal value, not merely running submodular minimization.

## 3. Explicit degree bound for signed absolute-dominance surrogate

Use previous actual chart signed multilinear spin objective

    F = C+sum_S c_S prod_{k∈S}(1−2b_k),

degree r. After verified sign gauge, all retained nonzero pair coefficients c_ij≤0, and actual absolute dominance

    |c_ij|≥sum_{S⊃ij, |S|≥3} |c_S|

for every pair (absent pair requires its containing higher terms zero). This is the same earlier sufficient condition, whether full actual objective or rational surrogate from nonnegative residual omission. For pair,

    −D_ij F
      =4[ |c_ij|−sum_high_containing |c_S| ]
         + 4 sum_high_containing |c_S|
              [1−sign(c_S) prod_{k∈S\{i,j}} (1−2b_k)].

First bracket nonnegative constant by dominance. For context support J=S\{i,j}, split J into two parts with sizes differing ≤1. Let A=prod spins on first, B=prod spins on second (empty product1). Then A²=B²=1 modulo Boolean. For sigma∈{±1},

    1+sigma prod_{J} spins = (A+sigma B)²/2 modulo Boolean.

Thus every nonnegative derivative term has explicit SOS with p degree≤ceil(|J|/2)≤ceil((r−2)/2), plus a nonnegative constant square. For r≥2 take t0=ceil((r−2)/2). Section2 degree bound is

    D = 2 ceil((r−2)/2)+4
      = r+2 if r even, r+3 if r odd,

already ≥r and even. In particular quadratic submodular r2 degree4, cubic r3 degree6; modular r≤1 directly degree2. This bound independent of number of actual chart bits or physical N; only measured highest retained degree r. Actual global submodular objective with cancellations also covered if measured derivative SOS certificate exists (e.g. negative mixed derivative supported close to small context and given as nonnegative local indicator), not from sign condition alone.

## 4. Actual chart hierarchy scope and limitations

If F is true chart Q3 (or true W with threshold N/3), the above proves exact Boolean-chart SOS optimum under verified certificates. When min Q3>0 or min W>N/3, this is a low-degree certificate against exact chart targets expressed by F=0 or W=N/3. If F is a retained submodular surrogate, degree statement certifies THAT surrogate's lower minimum. To extend to full W=F+sum omitted nonnegative parity residual terms, need degree accounting of those higher terms too (each parity bit has Boolean SOS by same spin-halves square, but support may be large). No claim omitted rank alone bounds polynomial degree or that surrogate exactness proves arbitrary full objective exactness.

Crucial: polynomial degree here is in independent Boolean AFFINE CHART parameter coordinates. Original native hard equations A x=1 with physical Boolean material bits are different representation. Verified affine GF2 chart coverage, low support after coordinate change and actual target mapping do NOT imply a degree-preserving polynomial substitution or low-degree derivation of all chart identities from original physical rows. Native SOS lower bounds on hard highgirth stocks not contradicted; actual degree transfer requires separately proved low-degree source/representative/affine identities (a scoped structural family possible). Do not report this as raw-native degree bound absent that proof.

No general favorable gauge, dominance, derivative SOS or measured small r. Standard Boolean algebra and submodular base certificates credited. No new raw stock.
