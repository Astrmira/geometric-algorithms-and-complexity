# Local effective mark nets with residual signed-SDP response factors

2026-12-28 NAV. Companion to actual approximate marked groups + residual signed XOR/unary SDP direct near solver, prior product spectral nets/actual factor DP. New composition when total mark dimension large but local mark-block dimensions + actual residual component dependency width small: optimize true constant-owner + local graph SDP response costs by exact factor DP, then round actual selected components; Cauchy bounds global rounding independent of component count. Standard factor-tree DP credited. No universal useful partition/joint tail/bag width, no source oracle or new raw.

## 1. Joint local mark net and actual comparator error

Actual proper square cubic A, N materials/rows. Choose disjoint actual marked groups, total marked subset X covering all but P actual rows. Verify actual within-group mean-removal variance sigma² on K=ker_R A as prior mark theorem. Partition marked GROUPS into blocks B_j (each region has positive actual total material size M_j=sum group cardinalities, sum M_j<=N). E marked mean readout weighted norm by actual group sizes. Pick rational local subspaces U_j in each block coordinates, dim r_j, projection P=direct sum weighted projectors, verify one JOINT actual PSD tail

    ||(I-P) E h||_w <=rho ||h||   for every h in K

as prior product net theorem (do not infer from separate tail<=rho each without sum). Can acquire each measured local spectral space separately and verify joint actual inequality; no generic small dimensions.

For each U_j build rational orthogonal lattice net of radius2sqrt(M_j) with step lengths eta sqrt(M_j/r_j)/2..eta sqrt(M_j/r_j), constant-base <=(C/eta)^{r_j} points; r_j0 singleton. For true target x*, h=x*-1/3 norm²2N/9, local projected mean h has norm <=(2/3)sqrt(M_j), so some grid point each yields combined squared error <=(2rho²/9+eta²/4)N. Clip and round each group mean to nearest bit. By prior exact variance decomposition, good product net combination has marked physical Hamming H<=xi N, safe

    xi=4(2sigma²/9+2rho²/9+eta²).

This good combination uses target only for comparison; no hidden actual p/word or need enumerate full product.

## 2. Actual FIXED potential free graph and factor scopes

On actual unmarked material labels construct graph F: for each COVERED physical row with exactly two unmarked labels put edge between them (regardless future mark values; parallel physical owners retained). Components independent of guesses. Covered row with one unmarked label assigned to its component, with two endpoints in same component assigned once to that component; covered row with no unmarked labels is separate all-marked owner factor. Uncovered rows P ignored/paid once (may have three free labels, not included in graph); full final row verification retained. Free labels in no covered row can be arbitrarily assigned.

A mark state variable per block is a local grid choice, yields actual bit guesses on all its marked groups. For each free component C its actual dependency scope consists of block IDs of every marked label in its owned physical rows. For an all-marked row factor scope its actual marked block IDs. Form factor primal graph clique on each such scope. Use measured verified tree decomposition with every factor scope contained in some bag and running intersection; exact checks actual IDs. For bag weight b=sum_{j in bag} r_j, max b over bags; r_j0 domain1. Bag states <=(C/eta)^b. No free-variable rank in bags: solved by local signed graph response. Scope may be large and no useful decomposition guaranteed. Paid rows not counted in any component; every other actual row has exactly one owner factor.

## 3. Actual local response costs and exact DP

For each component C and EACH possible assignment to mark-block states in its scope, instantiate actual fixed marked bits. Use previous covered-row classification:
- fixed selected sum >=2 or impossible no remaining => one constant bad owner;
- fixed sum1 => unary zero on each remaining free (≤2);
- fixed sum0 with 1 free => unary one; with2 free => XOR opposite.
Automatically exact otherwise. All clauses local to component by construction; anchor for unary local, no coupling to other components. Let C_C constant bad owners, F_C optimum signed unit-Gram SDP clause violation cost. Actual comparator bad rows within component imply ≤2 constraints violated per owner. For each scope tuple compute verified rational feasible Gram with cost Fhat_C<=F_C+gamma n_C (n_C number physical rows owned by C, positive if table exists; no clauses cost0). Use prior rational weak SDP strict-interior/finite precision theorem, store actual feasible Gram; if cost slack not certified no guarantee. Exact component factor cost for chosen approximation is rational C_C+Fhat_C. All-marked row factor cost actual 0/1 non-one count with given marks. These are NOT exact integer component optimum; need only certified SDP approximation of lower surrogate and true rounding.

Because each scope contained bag, table domain <=(C/eta)^b. Standard exact min-sum DP over verified tree decomposition, assign each factor to one bag, optimize sum of rational factor responses with backpointers. Polynomial number factors/size, local SDP per tuple polynomial for fixed precision, no overcount. Thus obtain actual complete mark state combination minimizing this chosen surrogate. For fixed eta,D gap runtime (C/eta)^b poly(N, decomposition size, input bits,1/gamma). No weighted arbitrary min-U oracle, local signed graph SDP polynomial.

Good target net marks differ H≤xi N; comparator fills all unmarked bits by exact target. At most3H actual covered rows non-one; per owner either constant charge at most1 or ≤2 clause violations, so total all-marked bad + component constants + true comparator clause violations ≤6H. Therefore optimum surrogate response for good net combo ≤6H+gamma sum_C n_C <=(6xi+gamma)N. Chosen DP combination no worse. Denote total constant actual bad (incl all-marked) C0; F=sum_C Fhat_C. Both nonnegative, C0+F<=(6xi+gamma)N. This avoids any assumption SDP relaxation integral or each component comparator choice known.

## 4. Actual rounding and legal trim, no component multiplicity penalty

For chosen tuple use stored feasible Gram per component and independent common Gaussian hyperplane as prior signed SDP proof (rational finite sampler with sign-law TV<=zeta, unary anchor local sign normalization). Number clauses m_C≤2n_C. Ideal expected violations ≤sqrt(m_C Fhat_C). Sum over components:

    E total violations <= sum_C sqrt(m_C Fhat_C) + zeta sum_C m_C
                       <= sqrt((sum_C m_C)(sum_C Fhat_C)) +2 zeta N
                       <= N sqrt(2(6xi+gamma)) +2 zeta N.

Cauchy applied ONCE globally, independent of number components; no extra factor from many small responses. No need individual success of each component. Markov yields with prob≥1/2 total violations at most twice displayed expectation. Actual reconstructed physical word has U<=P+C0+total violations, because every non-one nonconstant covered owner violates at least one true own clause. Therefore actual legal physical trim D<=2U (3|N; exact YES necessity, generic +2 if not), giving

    D/N <=2[P/N +6xi+gamma +2 sqrt(2(6xi+gamma)) +4zeta].

Every output actual row/weight checked. Repeat rounding constant success amplification, no false pass on true fixedgap NO. SDP/finite precision actual rational verifier as prior; choose precision per owner's n_C, aggregate slack gamma N, and cap randomness across all selected components (union bound). No constraint of weighting legal on quotient, only actual physical trim.

If measured P, sigma,rho,eta,gamma,zeta ensure strict bound<epsilon, solve promised exact YES vs fixedgap NO with randomized C_epsilon^b poly for fixed gap; poly b=O(logN), QP b=O(log²N) given verified joint spaces/decomposition. Total sum r_j may grow polynomially, unlike single global mark net barrier; local width replaces it. No general guarantee of joint spectral locality/low width or mechanical acquisition of arbitrary partition. This method is a conditional local composition, not general NP/BPP inclusion.
