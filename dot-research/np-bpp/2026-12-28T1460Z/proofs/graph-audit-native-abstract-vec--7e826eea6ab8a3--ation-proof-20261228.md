# Vector-valued original-owner polynomial stress and matrix rank lower certificates

Graph, 2026-12-28. Abstract quantitative extension of the grouped GF2 actual-row failure-tester/prefix identity. The central idea is a CONSTANT matrix polynomial identity whose owner contributions have uniformly small rank and vanish on exact owner rows. Rank subadditivity can prove a large true weighted failure lower without paying once per scalar refutation. We give exact linear tensor-bank acquisition for supplied low-dimensional owner left spaces and a strict affine syndrome family separating this method from scalar identity packing. The family is NOT claimed an actual positive cubic physical encoding or hardness result. No generic high rank, favorable direction assignment, or universal solver.

## 1. Grouped scalar identities and vector syndrome certificate

Work first on any full Boolean variable cube over GF2; each original owner r has a verified actual failure condition B_r(x)∈{0,1}. For direct native inventory r is a physical row, B_r is count-not-one indicator, and Q_fail=Σ_r B_r counts actual failed original rows exactly. For another source use its actual owner semantics. A Boolean polynomial tester u owned by r is admissible if u(x)=0 for EVERY assignment with B_r(x)=0. This support property must be independently verified (e.g. actual row parity-failure times a multiplier, pair product, or residue condition). It is not inferred merely from polynomial degree.

If a scalar polynomial refutation XOR_j u_j ≡1 uses several testers of the same owner, group them by XOR U_r=⊕_{j owner r}u_j. Each grouped U_r remains supported on r failure, degree does not increase, and ⊕_r U_r≡1. Consequently every assignment has at least one failed owner, and Σ U_r≥1 with actual owner load ONE regardless of number of selected testers. The earlier prefix identity gives explicit nonnegative nonlinear-readout atoms for Σ U_r−1. Add the nonnegative differences B_r−U_r (e.g. indicator on the two Boolean readouts B_r=1,U_r=0) to get Q_fail−1 as a positive full-cube identity. No Gram evaluation of high-degree readout characters is needed if the GF2 polynomial XOR identity has itself been verified exactly. Zero grouped testers can be dropped.

For several simultaneous identities, write them as a vector equation

    Σ_r U_r(x)=b ∈ F2^t for EVERY actual assignment,          (1)

where each component of U_r is an admissible polynomial owned by r (vector U_r=0 whenever B_r=0). The vector b is a fixed constant known from the identities; it need not be all ones, and some coordinates may be constant zero constraints. Let S_r be the linear span in F2^t of all monomial coefficient vectors of U_r in its exact squarefree representation. This is mechanically obtained by Gaussian elimination. Then U_r(x)∈S_r for all actual x. Thus for the actual bad owner set T(x),

    b ∈ Σ_{r∈T(x)} S_r.                                      (2)

Any certified lower on the number or weight of owner subspaces needed to span b gives a true allword failure lower. This is a group-syndrome relaxation: allowing arbitrary choices from S_r can only make representation easier, so it is a necessary condition, not a sufficient actual response realization.

For example each dual functional a on F2^t with a(b)=1 gives the necessary scalar cover inequality

    Σ_{r : a|_{S_r} not identically zero} B_r(x) ≥ 1.

Indeed if all those owners were exact, applying a to (1) would give zero. Fractionally pack such explicitly evaluated dual witnesses: choose nonnegative witness weights with sum of weights incident to any owner ≤its original price w_r. Their total is a valid lower on Σ w_r B_r. This is a measured finite LP, not a guarantee of a large pack or polynomial optimization of all witnesses in arbitrary dimension. Stronger rank stress below can greatly exceed this simple scalar cover packing.

## 2. Matrix-valued rank stress

Arrange verified polynomial identities into a matrix equation

    Σ_r U_r(x) = B                                           (3)

over GF2, where B is a fixed h×t matrix and every owner matrix U_r(x) is zero whenever that owner is exact. Require a separately verifiable uniform bound rank U_r(x)≤ρ_r for all actual x. For instance each column may lie in a fixed explicitly known owner left subspace L_r of dimension ρ_r; or a supplied polynomial outer-product representation U_r=b_r(x) a_r(x) c_r(x)^T gives rank at most one and vanishes when its owner failure tester b_r is zero. The latter is a condition to verify, not a generic factorization claim. Exact polynomial coefficient checks verify (3) on the whole Boolean cube, where squarefree representations are unique.

By ordinary subadditivity of matrix rank over GF2, for every actual x,

    rank B = rank Σ_{bad r} U_r(x) ≤ Σ_{bad r} rank U_r(x)
                                              ≤ Σ_r ρ_r B_r(x).   (4)

Thus a constant high-rank matrix with small per-owner ranks gives a true quantitative failure lower, despite potentially many scalar identities sharing the same owners. If all ρ_r≤1 then Q_fail≥rank B; if all ≤ρ_max>0 then Q_fail≥ceil(rank B/ρ_max) in unit-count setting. More generally use actual owner prices and suitably certified ρ_r charge comparison. For direct cubic native row owners this transfers allword lower to legal parity defect by the earlier cubic count arithmetic. If B nonzero this is an exact NO certificate, but a proportional gap requires a rank comparable to physical size at bounded owner charge.

This is an allword certificate: one may evaluate on arbitrary x, not only the homogeneous odd chart or target phases. If identities were initially derived on a restricted chart, an independently verified lifting to actual full-cube testers is required. Do not infer such lifting merely from chart infeasibility.

## 3. Explicit linear tensor-bank acquisition with measured owner left spaces

Fix a finite squarefree polynomial coefficient space P over GF2 (for example all degree≤d monomials actually used by a supplied sparse tester bank plus constant1). For each original owner r let P_r≤P be the span of its explicitly verified admissible failure testers. Every polynomial in P_r vanishes whenever r exact. Select a finite-dimensional left space F2^h and, for each owner r, an explicit subspace L_r≤F2^h of small measured rank (a fixed nonzero direction for rank-one). These left spaces are structural parameters supplied or acquired from other verified geometry, not an inferred hidden target.

Form the linear tensor space

    W = Σ_r L_r ⊗ P_r  ⊆ F2^h ⊗ P.

Its generators are outer coefficient arrays a⊗p for each actual selected basis a of L_r and actual selected tester generator p in P_r, marked with owner r. Compute by exact Gaussian elimination the intersection W∩(F2^h⊗<1>). Equivalently compute

    C={c∈F2^h : c⊗1∈W}.                                    (5)

This is a linear subspace and its basis/decompositions can be acquired mechanically from the explicit tensor column bank, retaining original tester/owner coefficients. One may do it via kernel of the tensor bank projected onto nonconstant monomials, then map to the constant vector block, so no nonlinear constraint solving is hidden.

Let c_1,...,c_t be an independent basis of C. For each j recover a decomposition of c_j⊗1 into the tensor bank, and group the selected vector polynomials by owner r. This yields columns U_{r,j}(x)∈L_r for every x, each identically zero when its owner exact, and Σ_r U_{r,j}(x)=c_j for every x. The representation verifies it directly: each column is a sum of a times a tester value, with a∈L_r. Assemble matrices U_r with these columns, and B=[c_1 ... c_t] of rank t. Every U_r has image contained in L_r and vanishes on exact r. Applying (4) gives

    Σ_r dim(L_r) B_r(x) ≥ dim C.

This rank bound needs no exhaustive evaluation of polynomial matrix rank on all words, because the fixed left-subspace support enforces it mechanically. It is exact for any choice of left spaces; unhelpful choices can have dim C=0 or1 even when scalar refutation exists. Complexity polynomial in the explicit sparse tensor bank size (h times tester coefficient dimension and number of explicit products, plus Gaussian elimination). No generic left-space acquisition or favorable rank. If only one scalar proof is sought, h=1 with all nonzero L_r reproduces the grouped scalar span method.

Possible measured left-space choices: actual verified syndrome signature tensors; known rank-one factors of a source coefficient chart; explicit finite direction banks; or structural cooccurrence/data-independent choices. Any comparison needs exact constant-subspace rank (5) and original owner support verification. Random independently selected directions have no generic favorable guarantee. Root reported a negative predeclared finite control: across six small native cubic N9/12 cases, 64 fixed direction banks each for h=2 and h=3 (128 per case), the maximum obtained constant-space ranks were 0,1,0,0,0,1; no rank2 obtained despite four exact-NO cases. This is a measured failure of that naive acquisition heuristic, not a bound on the rank-stress proof system. No raw re-execution by this worker.

For a single larger tracked polynomial refutation, Root reported an independent exact grouping of 38,476 testers into 1,147 nonzero original owner functions, 115,015 monomial terms, XOR constant1. This is a concrete owner-load-one certificate (h=1). It is exact allword Q_fail≥1, not a normalized gap. The tensor acquisition above is the rigorous stronger parameterized direction; larger rank is not inferred from number of raw testers or number of scalar identities.

## 4. Strict abstract matrix advantage over fractional scalar dependency packing

Fix integer h≥2. Create m=(2^h−1)^2 error coordinates indexed by all ordered pairs (a,b) of nonzero vectors a,b∈F2^h. Let H be the h²×m binary matrix with column at (a,b) equal to the vectorization of rank-one outer product a b^T. H has full row rank h² because its dictionary includes every unit outer product e_i e_j^T. Let the fixed syndrome s be vec(I_h). Choose a particular c supported on the h distinct diagonal unit pairs (e_i,e_i), so Hc=s. Let K be a computed linear basis array of ker H. Define affine Boolean error readouts

    f(x)=c+Kx

on full independent binary free parameters x. This is exactly the complete affine syndrome fiber {f:Hf=s}. Regard each error coordinate f_r=1 as one original failed AFFINE constraint f_r=0. These are ordinary abstract affine constraints, not asserted physically realized in a cubic positive inventory.

For each actual x the matrix equation is

    Σ_{a,b} f_{a,b}(x) a b^T=I_h.

Every nonzero summand has rank1, giving Σ f≥h by (4). Equality is attained by x=0 (the chosen diagonal c), so the exact minimum failed constraints is h. This is also precisely the tensor acquisition (5): choose L_(a,b)=span(a), P_(a,b)=span(f_(a,b)); for each matrix column j the coefficients b_j retrieve constant e_j, so C=F2^h.

Compare with the fractional packing of scalar GF2 linear refutations of these same affine constraint violation functions, each owner capacity one. A scalar identity Σ_r λ_r f_r≡1 with λ_r∈F2 is equivalent to λ annihilating ker H, hence λ=H^T vec(A) for some h×h matrix A; its constant term is <A,I_h>=trace A=1. Thus λ_(a,b)=a^T A b, and A is nonzero. If rank A=r≥1, then at least 2^h−2^{h−r}≥2^{h−1} nonzero a have A^T a≠0. For each, the nonzero linear functional on b takes value1 on exactly 2^{h−1} vectors b (none zero). Hence EVERY scalar refutation uses at least 2^{2h−2} distinct original error-coordinate owners.

If any finite/nonfinite scalar-refutation bank is fractionally packed with total charge≤1 per owner, summing owner constraints gives

    Σ_refutation weights · 2^{2h−2} ≤ m,
    so total scalar packed lower ≤ m/2^{2h−2} <4.

The matrix rank stress proves the exact lower h, which grows unboundedly, despite every scalar identity having broad owner support and any such additive scalar packing bounded by4. This is a strict quantitative comparison of proof forms, not a lower bound on other scalar deduction methods (the scalar identities can be combined nonadditively), not a claim weighted MaxSAT on these affine fibers is hard, and not a physical fixed-gap example. Here the region is exponentially larger than h, so the bound is not a constant relative gap either. The value is the rank-metric structure and exact many-identity compression under shared owners.

The example uses only linear coefficient geometry; the general tensor construction applies to verified nonlinear polynomial failure testers just as well. No generic large constant-subspace rank or efficient universal source solver is established.
