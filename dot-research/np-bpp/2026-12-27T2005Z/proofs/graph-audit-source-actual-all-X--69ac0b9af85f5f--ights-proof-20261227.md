# Approximate all-support physical lower packing from regular rooted-circuit oracles and rational multiplicative weights

## 1. Actual contradiction support family and unit-capacity objective

Retain the preceding exact affine-graphic source/bad-sink framework. For each computed actual bad sink C its original physical core owner rows form B_C; required original affine identity augmented vectors span S_C, with d_C=dim S_C. Every actual subset J of original hard-XOR blocks whose augmented equation vectors span S_C provides a valid support. The original physical row set W(C,J)=B_C union all original hard-block owners of J is intrinsically contradictory EVEN IF an arbitrary physical word cheats on hard equations outside this set. This was proved from actual Gaussian identity support and true closed NAE sink necessity. No true physical lower from strategic W-only parity equations without original-row support.

Let W be the finite family of all such valid physical contradiction supports from the computed sinks. Each is nonempty. For this theorem physical row capacities are UNIT (ordinary false-row count). Let M be the number of actual physical source rows and T* the optimum fractional packing of these supports with total weight at most one at each row. Every feasible packing is a true lower on physical MinSAT. The previous exact graphic bounded-terminal Steiner-forest separation computed T* when its structural conditions held. Here we use a weaker per-single-target regular matroid condition and approximate that all-support packing, without a bound on the number of terminals. General arbitrary support minimization remains outside scope. If no bad sink, this support lower is zero, trivially.

## 2. Per-target exact regular rooted-circuit min-price oracle

For a given bad sink choose an actual binary basis s_1,...,s_d of its augmented required identity space S_C. The basis vectors can be selected from the actual required targets. Zero target needs no support; d=0 means fixed core alone contradictory, valid empty hard support.

Assume for each nonzero basis target s_t the binary column matroid on original actual hard equation vectors a_e plus the one virtual target column s_t has a verified regular representation. Use the previously frozen actual regular augmented/rooted-circuit minimum-cost oracle; we recall its elementary LP reason to make the scope precise. If a priced subset J of hard equation columns spans nonzero s_t, an inclusion-minimal such subset is independent and with the virtual target forms a circuit. Nonnegative prices mean some min support is of this form. Thus min support price equals min weighted circuit containing the virtual target, not selecting a target as a physical hard block.

For a verified totally unimodular representing matrix R of this rooted matroid (same labeled column dependence as the original augmented binary vectors), assign nonnegative prices p_e on actual nonvirtual columns and solve the exact min-cost signed circulation LP R x=0, x_target=1, minimizing sum p_e |x_e|. Split each nonroot variable into positive/negative parts; the nonnegative equality system remains TU with integral RHS, so a finite optimal basic feasible solution can be integral. It is feasible whenever the target lies in span of original hard columns, as it does here; a circuit yields a feasible vector whose coefficients on its support are ±1, because the matrix is TU (solve circuit dependence by unit-absolute nonsingular minors and normalize target). Conversely an integral LP solution's nonroot support spans the target, and its actual sum of support prices is no more than LP objective since each nonzero integer magnitude at least one. Shrink greedily to a minimal support if wanted. This proves equality of optimum and an actual returned rooted support, with rational cost bit complexity polynomial. Only a genuinely verified regular/TU/rooted circuit implementation is licensed; no assertion arbitrary binary augmented matrices are regular. Prior regular rooted binary-column oracle credited.

This is a separate condition per target, not requiring the matrix with all targets simultaneously graphic or regular. Under a dual row price vector q, set p_e to sum of actual owner row prices of hard block e (disjoint actual hard owner blocks), and include fixed B_C core price separately. Each individual target oracle returns a real subset of actual hard block IDs, whose span is checked again against the actual original augmented target. Nothing virtual counted as a physical row.

## 3. Factor-d approximate price separation over ALL supports

For a sink of rank d>=1 obtain its d individually cheapest rooted supports J_t, then return their union J. It really spans the whole target basis, so W(C,J) is a valid actual contradiction support. If J* is any cheapest joint support, each individual minimizer has cost <=price(J*), since that joint support contains every basis target in its span. Hence

    price(J) <= sum_t price(J_t) <= d price(J*).

The original core row price c_B is nonnegative and fixed, so

    c_B+price(J) <= d(c_B+price(J*)).

No false independence or assumption that individually cheapest supports are jointly cheapest; this is an explicit approximation bound only. For d=0 return empty support, exact. Let D=max_C max(1,d_C). Choose the cheapest actual returned W among all computed sinks. Under any nonnegative actual row price vector q this gives

    q(W_return) <= D min_{W∈family} q(W).

This assumes every included sink's basis targets have the verified regular per-target oracle. If a sink fails this recognition, one may restrict that sink to its own explicit valid supports and compare only to that restricted family; no all-support approximation assertion for omitted regularity failures. There is no generic D small guarantee either.

## 4. Rational multiplicative weights gives actual feasible packing without exact separation

Let pi range over distributions on the finite actual contradiction support family. Put
    tau = min_pi max_{q original row} Pr_{W~pi}[q∈W].
It satisfies tau>=1/M because every support nonempty, and tau<=1. The optimal unit-capacity fractional packing T*=1/tau: dividing any nonzero packing by its total gives a distribution with maximum row marginal at most the reciprocal total, and dividing a distribution attaining tau by tau gives a feasible packing. (Finite compact simplex, so optimum exists; this is characterization only, not assumed computable.)

Choose accuracy parameter eta=1/K with integer K>=2, and number of rounds T=M² K² (or any larger polynomial meeting the bound below). Initialize one rational weight per physical row to one. At round t normalize these weights to a row price probability p. Use the verified factor-D oracle of §3 to produce one ACTUAL support W_t with

    p(W_t) <= D min_W p(W) <= D tau.

The last inequality follows by comparing min price with expectation under a distribution realizing tau: sum_q p_q Pr(q in W)<=tau. Multiply each row weight for q∈W_t by (1+eta), leaving others unchanged. Keep actual row counts n_q and list of returned supports (dedup within each support, with original owners); no hidden values of tau are used in the procedure. Then the total weight multiplies at each step by precisely 1+eta p(W_t) <= exp(eta D tau). After T rounds, writing n_max=max_q n_q, the maximal single row weight and total weight give

    (1+eta)^{n_max} <= M exp(eta D tau T).

Taking logs for analysis (the algorithm uses exact rational arithmetic only) and ln(1+eta)>=eta(1-eta/2),

    n_max/T <= [D tau + ln M/(eta T)]/(1-eta/2)
             <= (D+eta) tau/(1-eta/2),

where ln M<=M and T=M² K² imply ln M/(eta T)<=eta/M<=eta tau. This also covers M=1.

Return a packing assigning support W proportionally to its exact occurrence count among the T returned supports, divided by n_max. Since every support is nonempty, n_max>=1 whenever T>0. Every original row's packed load equals n_q/n_max<=1, so this is a REAL independently checkable feasible physical contradiction packing. Its objective is T/n_max and satisfies

    T/n_max >= [(1-eta/2)/(D+eta)] T*.

Thus factor D+small multiplicative loss on the all-support packing optimum, using only approximate min-price oracle calls and no unsupported exact dual separation. D=1 gives the expected near-optimal factor when individual target support exact. This is standard multiplicative-weights regret reasoning with explicit constants; no novel generic MW algorithm claimed. The contribution is the actual regular rooted XOR support oracle on true physical owners and the approximate all-support lower transfer. It cannot exceed the actual physical optimum; uncertain cases return only the true bound.

Bit complexity is polynomial in actual input size and K. At round t every weight is (1+1/K)^{n_q}, whose denominator may be expressed with common K^t and numerator (K+1)^{n_q}K^{t-n_q} of O(t log K) bits. Normalize integer numerators exactly; all price p_e sums have polynomial rational bit length and the regular LP/independence support checks use those measured prices. T=M²K² is polynomial for inverse accuracy K, so total oracle calls times bit complexity polynomial under the verified per-target regular backend. Returned packing may have T supports; this is polynomial-size evidence, can combine repeated ones. No floating logarithm/exponential number is used. All actual row loads verified. For arbitrary exponentially unequal row capacity weights the stated unit-price MW bound does not directly apply; the preceding exact LP or other verified weighted routine is needed. Unit ordinary row count is the target here.

## 5. Scope and comparison

The previous graphic Steiner forest support separation is exact when the entire per-sink actual augmented hard+target matroid is graphic and target terminal count measured small. The new route needs only verified regularity of each single-target augmentation and yields an approximation factor depending on actual target basis dimensions D, not terminal graph or joint regularity. For D small this gives a useful lower even when actual multi-target support graphs aren't recognized; for D large it may be weak. It makes no guarantee of matching the existing consistent source upper. The strict shared-s two masked Fano support carrier remains an example where choosing proofs matters, and exact graphic method already closes it; no claim a new strict non-graphic actual carrier was measured. No general regularity, small target-rank, source-gap guarantee, arbitrary NP claim, or stock rerun.
