# Positive local indicators are degree-2k Boolean SOS certificates

Graph, 2026-12-28. Scope boundary for the direct native positive local indicator LP. This elementary implication relates it to standard Boolean sum-of-squares pseudoexpectation obstructions. We state the exact pseudoexpectation hypotheses explicitly. No assertion about an archived family's parameters unless that family's separate theorem verifies these hypotheses, no lower bound against arbitrary algorithms, and no automatic GF2 proof-system lower.

Let x denote original physical Boolean material variables and each actual row r=(i,j,k) have exact-one equation L_r=x_i+x_j+x_k−1=0. Use real polynomials. Assume a degree-D normalized linear pseudoexpectation E~ on total-degree≤D polynomials satisfying:

* E~1=1;
* E~[q²]≥0 for every polynomial q of degree≤floor(D/2);
* E~[(x_v²−x_v)g]=0 whenever total degree≤D, for every material v and polynomial multiplier g (equivalently, degree-bounded enforcement of Boolean equations);
* E~[L_r g]=0 whenever total degree≤D, for every actual row r and polynomial multiplier g.

These are the usual exact local row and Boolean equation constraints; a weaker relaxation that only knows row expectations is not sufficient for the following argument.

For each of the five actual count-not-one patterns b∈{0,1}³ of a row, let p_b(x) be its false-pattern indicator, product of the corresponding x_v or (1−x_v). In the Boolean ring,

    L_r p_b = (|b|−1) p_b.

This follows because x_v p_b=b_v p_b on the Boolean cube, with the difference a multiple of x_v²−x_v of degree≤4. Thus for D≥4 the row equation and Boolean constraints imply E~p_b=0, since |b|−1 is a nonzero real number for count0,2,3. Consequently E~F=0 for any weighted sum F of these actual row-pattern fault indicators. In particular F may be their unit-weight sum Q_fail on the full physical cube, or another exact nonnegative pattern-weighted objective. This does not assume actual existence of a satisfying word.

Now any exact positive local indicator identity on original physical material bits with scopes of size at most k has the form

    F−β=Σ_a λ_a I_a,      λ_a≥0,

where I_a is the exact local assignment indicator (product of ≤k actual bit literals). Every I_a is Boolean idempotent: I_a²−I_a=0 modulo the Boolean polynomials. This reduction has total degree at most 2k, because one may reduce one squared literal at a time using x_v²−x_v, multiplying only by the remaining product of total degree≤2k−2. Hence if 2k≤D, E~I_a=E~I_a²≥0. Evaluating the full identity gives

    −β=E~F−β=Σ_a λ_a E~I_a≥0,

so β≤0. The same proof shows that the indicator identity itself is a Boolean SOS lower certificate of degree at most 2k (plus degree of the original objective, here three): replace every indicator by its square times λ and use explicit Boolean-equation reductions. No connected-support assumption is required.

This obstruction applies to the entire positive local semantic/indicator bank, including arbitrary disconnected supports, owner-bundle refinements and any topology-derived certificate of this indicator type, whenever the pseudoexpectation above exists at sufficiently large degree. It does not automatically apply to unrestricted signed identities without nonnegative indicator decomposition, to GF2 polynomial identity certificates, to compressed proofs in other coordinates that are not low-degree actual-bit polynomials, or to arbitrary algorithms. A prior high-girth/fixed-gap family with independently established high-degree pseudoexpectation enforcing these precise actual row and Boolean equations would therefore be a method barrier to extracting positive β on it using logarithmic or other insufficiently large actual-bit support sizes. This conclusion is conditional on that separately verified family; the present note alone does not construct it or establish its degree threshold.

In particular direct low-girth finite positive indicator success does not circumvent high-degree Boolean SOS barriers merely by deriving its support bank from topology. The potential role of topology is support selection, algebraic structure, and characteristic-dependent identities; it does not increase the proof strength of an already bounded-scope nonnegative Boolean indicator identity.

No new raw inventory or pseudoexpectation construction, no generic complexity lower.


## Independently verified archived family premises

After the parent supplied exact repository locators, read the prior proof files on the user-authorized dot branch (not any raw source). The proof `dot-research/np-bpp/2026-12-28T0125Z/proofs/B2-native-actual-highRAWgirth-fixedgap-OR3-XOR-short-boundary-Fourier-SoS-equivalence-pseudo-polydegree-positive-cubic-selector-pair-cloud-typed-lift-method-obstruction-proof-20261228.md`, especially §5, explicitly establishes precisely the normalized degree-2R real pseudoexpectation with PSD and every degree-admissible multiplier of ACTUAL physical row sum-minus-one and Boolean equations. It additionally proves zero expectation of actual count-one failed-row indicators via its verified root-degree-three compiler. The further same-type repair proof `dot-research/np-bpp/2026-12-28T0135Z/proofs/B2-native-actual-highRAWgirth-fixedgap-small-polynomial-sheet-iid-typed-lift-per-incidence-disjoint-cycle-donor-tail-nonseparated-repair-near-linear-SoS-degree-proof-20261228.md`, §5, preserves this pseudoexpectation on the final actual log-RAW-girth all-word fixed-gap cubic NO family and gives R=Ω(N^(1/(1+ε))) for every arbitrarily chosen fixed ε>0, with corresponding girth coefficient. These are the independently archived proof's stated and verified exact hypotheses, not inferred from girth alone. Therefore the elementary implication above applies literally: for these families all actual-bit positive local indicator certificates of positive β are blocked for scope k≤R (and R≥2), even disconnected supports. Equivalently for each fixed exponent a<1 a suitable such family has polynomially large (≥Ω(N^a)) scope obstruction. This is only a method boundary for the stated actual-bit positive indicator form; it does not extend automatically to GF2 identities, dense nonlinear virtual readout atoms, arbitrary algorithms, or a single family with degree Ω(N).
