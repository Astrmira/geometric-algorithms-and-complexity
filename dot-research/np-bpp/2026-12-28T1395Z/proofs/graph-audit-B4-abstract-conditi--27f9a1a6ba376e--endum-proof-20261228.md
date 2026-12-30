# Conditional endpoint certificates from separator menus and verified rank-two addition proofs

2026-12-28. Graph/B4. Extends B4's phase-maximum LP and nonlinear binary-separator example. Pure finite-dimensional algebra; no stock or general favorable separator acquisition. The explicit finite atom bank and local forbidden-phase certificate are essential.

## 1. Measured local implications and weighted separator obstruction

Use the earlier full phase-indicator bank: a finite normal subspace U has pointwise indicators I_(U,e) of its linear evaluation e. Assume an exact nonnegative representation Q=sum_f lambda_f I_f, lambda>=0, beta=0. A maximal-support certificate from the prior exact LP is convenient but not essential. For each selected subspace U let F_U be the phases whose own atoms have strictly positive multipliers in this certificate; its allowed menu S_U=U* minus F_U contains every true zero of Q. On any normalized zero-objective local pseudo-law of the bank, every forbidden phase atom has expectation zero. The local distribution on each selected U is therefore supported by S_U. If any S_U is empty there is already a positive constant certificate and no such zero law.

Fix one candidate event A, a phase on a measured subspace, whose occurrence we wish to rule out on every actual zero. Suppose an explicitly given shared separator L has full phase atoms. On measured panels U_j containing the normal subspace of A and some L_j⊆L, verify from the finite allowed local menu that

    occurrence of A implies evaluation on L_j belongs to T_j,

where T_j is a listed set of L_j phases. All panel, A and separator labels are the same actual normal vectors (possibly previously introduced virtual labels). Set J_j=indicator of this membership, a function on both U_j and L. Every zero-objective pseudo-law then has P(A)<=P(J_j) by the actual local U_j law and consistent character marginals. We do not assume a global pseudo-distribution.

For any rational w_j>=0 with sum_j w_j=1, define

    score(e)=sum_j w_j J_j(e), e in S_L,
    M=max_(e in S_L) score(e).

The full separator local law and the individually valid inequalities imply P(A)<=M. Thus if M<1, A cannot occur at any true zero, since a deterministic actual phase would have P(A)=1. In particular if no e in S_L satisfies all the memberships, uniform positive weights give M<=1-1/k for k panels. One can optimize the bound exactly by a small rational LP on the explicit separator menu: maximize eta subject to w>=0, sum w=1, sum_(j:J_j(e)=0) w_j>=eta for every e in S_L. Then M=1-eta. This is a measured menu algorithm; the separator can be large and finding suitable panels or implications remains a separate problem.

There is an exact positive-indicator polynomial certificate of this bound without a phase-maximum optimizer. For each j the pointwise function

    J_j + sum_(f in F_(U_j) with A=1 and J_j=0) I_(U_j,f) - I_A

is nonnegative: on an allowed phase the implication holds, and on a violating forbidden phase the extra summand supplies the deficit. Expand the function into the full U_j phase partition to obtain nonnegative coefficients. The separator function

    M + sum_(e in F_L) max(0,score(e)-M) I_(L,e) - sum_j w_j J_j

is likewise nonnegative on each L phase, so expand it in the L partition. Weighted sum of the first identities and addition of the second yields

    M + sum_f c_f I_f - I_A = sum_g gamma_g I_g

for rational c_f,gamma_g>=0, with every positive c_f on a certifiably forbidden atom in the chosen Q representation. Take rational mu>=max_(c_f>0) c_f/lambda_f (zero if all c_f zero). Adding mu Q - sum c_f I_f, itself a nonnegative bank combination, gives the exact phase-maximum-type dual certificate

    M + mu Q - I_A = sum_g lambda'_g I_g >=0.

All original and virtual Fourier coefficients match by pointwise phase-partition identities. Thus M<1 is a target-safe forbidden phase proof even if no positive unconditional coefficient for I_A exists. Standard local laws and B4 endpoint duality credited. Our prior nonlinear two-bit separator example is the three-membership special case: A is v=1, each l nonzero in H must equal one, and a binary rank-two H evaluation has at most two nonzero line values; uniform weights yield M=2/3.

## 2. Literal addition-chain obstruction without a full separator atom

A further version uses ONLY measured rank-two addition planes and local implications to single literals; a large full separator L law is unnecessary. Suppose panels as above certify that A implies a collection of linear evaluations l_j=e_j (e_j in GF(2)), where each l_j is a represented nonzero normal. On any zero-objective pseudo-law, define mismatch p(l,e)=P(evaluation(l) != e). Each implication yields

    p(l_j,e_j) <= 1-P(A).

For nonzero distinct u,v with a full rank-two plane span(u,v) in the bank, the actual evaluation of u+v equals the XOR of the two others on its genuine local phase law. Thus for any bits a,b,

    p(u+v,a+b) <= p(u,a)+p(v,b).

This is just the Boolean union bound within that three-character local law, with consistent marginals. It is exact even without any global distribution. The pointwise nonnegative difference of the corresponding three mismatch indicators expands in that plane's full phase partition. Degenerate zero/equal directions use their actual identities directly.

Suppose a false parity circuit has sum_j l_j=0 and sum_j e_j=1. A minimal such inconsistent circuit has at most rank(span l_j)+1 terms (ordinary binary row dependence). If all needed intermediate partial sums s_i=l_1+...+l_i and their nondegenerate addition planes span(s_(i-1),l_i) are represented and in the bank, repeated mismatch union bounds give

    1 = p(0,1) <= sum_j p(l_j,e_j) <= k(1-P(A)).

In particular P(A)<=1-1/k<1. In a minimal circuit of length >=3 the intermediate sums are nonzero before the final addition, and independent of the next summand unless that addition is the final zero; otherwise there would be a proper dependence. Conflicting duplicate literal evaluations (length two) give the same bound by complementary probabilities; an impossible literal on the zero direction is immediate. This is a verified certificate of a conditional endpoint exclusion even if the full span of all l_j has no phase atom. A complete actual normal dictionary with all rank-two planes meets the chain availability condition; sparse dictionaries need the explicit chain verification.

An exact nonnegative polynomial identity follows as in §1: each seed implication gives 1+sum forbidden violations I_f-I_A-I_miss>=0 expanded on its panel. Sum these k seed inequalities, add the nonnegative telescoping addition-plane inequalities sum I_miss-1>=0, and divide by k. Finally absorb the forbidden phase terms into mu Q using their positive certified multipliers. This constructs (1-1/k)+mu Q-I_A as a nonnegative combination of existing bank atoms. No optimization across all pseudo-laws or rank-k separator atom is required.

## 3. Mechanical measured minimum addition-proof cost

The previous chain can be found more flexibly through the explicit rank-two bank, without assuming arbitrary formal sums are present. For one candidate event A, scan actual allowed local panels containing its normal subspace. For every represented linear readout in such a panel, if every allowed phase having A=1 gives the same literal value, seed this conditional literal with unit cost. If no allowed phase has A=1, A is forbidden directly on that panel, and no propagation is needed. All seeds are literal finite menu tests with the same verified certificate.

Use two literal states (l,0),(l,1) per represented normal l, plus the constant zero direction with known value zero and cost zero if useful. For every full rank-two plane, include each directed inference from two of its distinct nonzero normal literals to the third with XOR evaluation. A proof of cost c means that on every normalized zero-objective pseudo-law its literal mismatch probability is at most c(1-P(A)). Every seed has cost one, and each addition rule sums the antecedent costs. Keep minimum integer proof-tree cost for each literal state, or infinity if unproved.

This minimum can be acquired exactly in polynomial bit work on the explicit states and rules: dynamically compute cheapest trees of depth at most d from the depth d-1 costs, retaining previous minima, for d through the number of literal states. An optimal finite proof tree can be chosen with no repetition of a literal state along a root-to-leaf path, since replacing an ancestor occurrence by its descendant proof of the identical literal removes only nonnegative leaf costs. Among minimum-cost trees choose a smallest one to handle zero-cost repeats. Thus depth at most the number of states suffices. Cost is at most the number of unit leaves of a binary tree of that depth, exponential value but polynomial bit length. Store predecessor rule and earlier-depth state as a compact directed proof DAG rather than expanding the proof tree. Exact arithmetic and availability checks are polynomial in the explicit bank. This is not unrestricted proof search: only the verified literal seeds and rank-two addition rules are allowed.

If both evaluations of some nonzero normal have finite costs c0,c1, their two mismatch probabilities sum to one. Therefore

    P(A) <= 1-1/(c0+c1),

where the denominator is positive if a zero-objective pseudo-law exists. If both costs zero the local system already has no such law. This gives an exact target-safe exclusion. More generally any proof of the impossible constant literal has the same conclusion using its cost; a feasible zero law cannot have zero cost for an impossible literal. The derivation may be much shorter than a complete formal circuit search, but no guaranteed favorable proof/cost is claimed.

The proof DAG also yields exact certificate coefficients in polynomial bit length: local seed inequalities have form 1+forbidden compensation-I_A-I_miss>=0; local addition inequality is two input mismatches minus output mismatch >=0. Expand these pointwise on their panels. Back-propagating multiplicities of the DAG rules accumulates the same integer number of seed leaves as the proof-tree cost, with polynomial bit encoding; their weighted sum telescopes. Combining the two contradictory literal inequalities and using their complementary mismatch sum one, then dividing by total seed cost and absorbing forbidden terms into mu Q as in §1, yields the corresponding explicit endpoint dual identity. This can be checked on its actual coefficient dictionary.

## 4. Scope

This theorem uses a measured explicit indicator bank with full phase partitions for the panels actually used, exact target coverage, and actual Fourier coefficient certificates. It adds no generic small subspace bank, separator, favorable proof cost, or complexity claim. Nonlocal phase relations not provable by these specific addition rules may still hold. The separator menu LP is exact only for its displayed weighted upper-bound mechanism, not the full conditional phase-max polytope. B4 confirmed distinct from its specific three-line overlap bound; Graph weighted separator and addition proof composition, B4 endpoint and nonlinear bridge credited.
