# Rank-two matrix stress: canonical relation module, quadratic annihilator and exact determinant search

Graph, 2026-12-28. Measured algebraic acquisition addendum to the vector-owner matrix rank certificate. Rather than sampling random left directions, this gives an exact characterization and search for rank-two linear matrix certificates whose rank-one constraint is enforced on full owner coefficient subspaces. No assertion those subspaces are generically favorable or that this covers all pointwise rank-one owner matrices.

## 1. Canonical polynomial relation module and owner signatures

Use any explicit verified GF2 Boolean polynomial tester bank, each tester owned by an original row (or specified source owner) and vanishing whenever that owner is exact. Work with literal squarefree coefficient arrays. Map a selection vector of tester coefficients to the XOR sum of their polynomials. The kernel R of the projection onto NONCONSTANT monomials is exactly all selections giving constant polynomial identities, including the zero constant. Its constant coefficient is a linear map β:R→F2. Both are acquired by ordinary Gaussian elimination.

Choose a basis r_1,...,r_t of R. For each original owner a group the selected testers within each basis identity into one local polynomial, and stack these t values as U_a(x)∈F2^t. Then every actual full word obeys

    Σ_a U_a(x)=b,   b=(β(r_1),...,β(r_t)).

Each U_a vanishes on an exact owner. Let S_a≤F2^t be the span of all monomial coefficient vectors of U_a; it is an explicit linear superset of all its possible values. Any linear recombination of this entire scalar identity module into matrix entries is a linear map Φ from this t-dimensional coordinate space: the resulting owner contribution is Φ(U_a(x)), constant Φ(b). In particular the search below can be exhaustive over ALL rank-two linear recombinations of the explicit tester bank that satisfy the stronger constraint rank Φ(s)≤1 for every s∈S_a. The stronger constraint may exclude matrices whose rank is ≤1 only on the actually realized U_a(x), hence a negative conclusion must retain this scope.

## 2. Rank-two stress iff a factorizable quadratic annihilator exists

Seek a linear map Φ:F2^t→Mat_2(F2) such that

    rank Φ(s)≤1 for all s∈S_a and every actual owner a,
    rank Φ(b)=2.

Such a map proves at least two actual owner failures on every full word by rank subadditivity. Write q(z)=det Φ(z). It is a squarefree Boolean quadratic with q(0)=0, equal to a sum of two products of linear forms. The exact conditions are q|S_a≡0 and q(b)=1.

The vanishing conditions on a subspace are LINEAR equations in the quadratic coefficient array: take any basis s_i of S_a, require q(s_i)=0 and q(s_i+s_j)=0 for all distinct pair indices. These are sufficient because the polar form B_q(s_i,s_j)=q(s_i+s_j)+q(s_i)+q(s_j) then vanishes on the whole subspace; the quadratic on it is linear with zero basis values. They are necessary by literal evaluations. Include q(b)=1 and q(0)=0, and solve this affine quadratic-coefficient system by Gaussian elimination. If empty, no such rank-two span-safe matrix stress exists. If it has measured affine dimension d, enumerate its 2^d candidates (QP for d=O(log²N) with polynomial coefficient encoding); no generic small d.

A candidate q also has to be representable as a determinant of four LINEAR forms, not merely arbitrary quadratic. This is exactly testable by a small quotient criterion.

Let

    K_q = rad(B_q) ∩ {z : q(z)=0}.

Because q restricted to the polar radical is additive over F2, this is a linear subspace, mechanically acquired. The derivative identity q(x+h)+q(x)=B_q(x,h)+q(h) shows K_q is precisely the full translation stabilizer of q. Thus q descends to the quotient F2^t/K_q and its dimension is polar rank plus either zero or one according as the radical restriction is zero or nonzero. If q=det Φ with four linear entries, their common kernel lies in K_q, so quotient dimension≤4. A candidate failing that check cannot be a determinant of this type.

If the quotient dimension is at most four, choose a linear complement of K_q and enumerate all four linear forms on its at most four bits, at most 2^16 choices. Test their determinant equals the restricted q (literal coefficients or at most sixteen modes). If successful, compose those linear forms with the quotient projection, obtaining Φ on the original signature space. Conversely if any determinant representation on the original exists, restrict its four forms to the chosen complement: they represent the descended q, so the enumeration succeeds. Thus this is an exact factorization test without assuming a special Arf invariant, using only explicit linear algebra and constant finite enumeration. The affine q-space enumeration plus this criterion is complete for the stated span-safe rank-two search. If a viable candidate is found, verify all q|S_a=0 and q(b)=1, then the rank inequality certifies actual failure count≥2. If not, only this particular class on the supplied tester relation module is excluded.

Strict finite control: the full 2×2 rank-one dictionary T={a b^T:a,b∈F2² minus zero} contains nine signatures. Their vectorized masks in order of nonzero factors are 1,2,3,4,8,12,5,10,15. Let b=vec(I_2), mask9. Exact enumeration of all 2^10 homogeneous-squarefree degree≤2 coefficients in four coordinates shows the system q|T=0, q(9)=1 has unique solution q(z)=z_1z_4+z_2z_3 (monomial masks9 and6). The actual polar quotient has dimension4 and the determinant factorization is the standard reshape. This is the small case of the prior full Segre affine syndrome family; no actual cubic encoding claimed. It illustrates mechanical recovery instead of random owner directions.

## 3. Alternative exact fixed-row linear acquisition (can handle higher rank)

Choose a supplied linear map α:F2^t→F2^l, with measured l. Seek additional row maps β:F2^t→F2^l. Sufficient simple constraint for each owner a is the existence of one scalar λ_a with

    β(s)=λ_a α(s) for every basis vector s of S_a.

For fixed α these are linear equations in β,λ. Find their linear solution space and compute the subspace of possible target row evaluations β(b). Choose a basis of that evaluation space, recovering corresponding β_j maps. Arrange these maps as rows of a matrix-valued map Φ. On every S_a all its rows are multiples of the same α(s), so rank Φ(s)≤1; at b the rows are independent, giving exact rank equal to that evaluation-space dimension. This is an explicit optimizer for supplied α, not a generic acquisition of useful α.

A less restrictive linear variant: require every 2×2 wedge minor of the pair α(s),β(s) to vanish for all s∈S_a. Each such minor is quadratic in s but LINEAR in the unknown β because α is fixed; enforce the basis and pair-sum tests as above. Also require β(s)=0 on a basis of ker(α|S_a). Then at any nonzero α(s), β(s) is proportional to it; at zero α(s), β(s)=0. Any collection of β maps satisfying these constraints therefore has owner rank at most one. Compute the attainable target row span and basis as before. This permits proportionality depending on s, and the extra zero-kernel condition is needed when using many β rows together. For the special problem of just two matrix rows α,β with l=2, rank≤1 follows from their determinant zero alone even where α(s)=0, so omit the extra kernel condition if seeking the exact second row. Rank target two is the linear requirement det(α(b),β(b))=1. Thus for any candidate first row α one can solve the rank-two second-row problem exactly by Gaussian equations, no random second-row guesses.

## 4. Related exact interpretations of the tensor bank

For h=2 owner-left-direction choice in the previous tensor acquisition, the three nonzero directions are (1,0),(0,1),(1,1). Partition owners into A,B,C by chosen direction and let P_A,P_B,P_C be the sums of their verified tester polynomial spaces. The tensor space consists of pairs (a+c,b+c) with a,b,c in the respective spaces. Hence its constant-space dimension is two exactly when both

    1∈P_A+(P_B∩P_C),    1∈P_B+(P_A∩P_C).

These are exact Gaussian span/intersection tests for a measured partition. They help diagnose whether shared coefficient spaces permit rank2 stress. They do not solve acquisition of a favorable three-way partition, which remains combinatorial.

If there is exactly ONE chosen tester p_r per owner, let R and β be the scalar constant relation code from §1. Choose any measured left subspace C of F2^m (m actual owners) with basis u_i. Compute the maximum right subspace

    D={v : u_i ∘ v∈R for every i},

where ∘ denotes coordinatewise product. This is linear because u_i fixed; use diagonal u_i times vector and parity checks of R. For a basis v_j of D form matrix B_ij=β(u_i∘v_j). The exact allword identity is B=Σ_r p_r(x) a_r b_r^T, where a_r,b_r list the basis evaluations at owner r. Owner rank≤1 follows, so failure count≥rank B. This is the Schur-product code formulation of tensor acquisition; measured C supplied, D automatically optimized. The full Segre example selects left functions linear in a and right functions linear in b and gives rank h. No generic favorable multiplicative subspace is claimed.

All these constructions concern the literal original tester support and verified linear/polynomial identities on every actual word. Rank2 failure of random directions is not a general obstruction; only exact infeasibility of the stated determinant/linear classes gives scoped negative information. No actual fixed-gap/NP inclusion, no raw stock.
