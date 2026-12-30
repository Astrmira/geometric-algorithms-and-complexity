# Positive violating-pattern indicator equivalence and the field local-marginal dual

Graph, 2026-12-28. Small structural addendum to the balanced-support local-function/Macaulay relaxation. It simplifies quantitative acquisition and identifies its exact proof-system interpretation. Standard restricted Sherali–Adams-style local indicator positivity and Boolean Macaulay/linear certificate duality are credited; no new proof-system universality or novelty priority. The selected actual support bank may be mechanically obtained by balanced closure; its size and usefulness remain measured.

## 1. Exact equivalence of the rational local-charge LP

Let F(x)=Σ_C w_C p_C(x) be the weighted count of false original source clauses, with w_C≥0 and p_C the false-pattern indicator. Select actual clause subsets S with named variable scopes V(S). For simplicity include a singleton support for EVERY original clause (this harmless explicitly declared bank enlargement ensures all owners covered). For a local assignment y on V(S), let I_{S,y}(x) be the exact Boolean local assignment indicator. Call y violating if at least one clause in S is false on y.

The direct semantic charge LP of the previous note has arbitrary rational local tables f_S fixed zero on their locally satisfying assignments, nonnegative original-clause charges u_{S,C}, and

    Σ_S f_S ≡ β,
    f_S(y) ≤ Σ_{C∈S false at y} u_{S,C},
    Σ_{S∋C} u_{S,C} ≤ w_C.

Its optimum equals that of the simpler positive indicator LP

    maximize β with F−β=Σ_{S,y violating} λ_{S,y} I_{S,y},
                         λ_{S,y}≥0,                        (1)

where equality is an EXACT full Boolean-cube coefficient identity. Every local indicator can be expanded as a product of actual signed literals; use its unique squarefree coefficient vector. This is a standard positive local indicator certificate restricted to violating patterns of the selected clause scopes.

Proof: for any feasible charge solution define t_S(y)=Σ_{C∈S false at y}u_{S,C}−f_S(y). It is nonnegative and zero on locally satisfying y, so is a nonnegative sum of the indicated local violating-state indicators. Summing gives

    F−β=Σ_S t_S + Σ_C (w_C−Σ_{S∋C}u_{S,C})p_C.

The remaining coefficients are nonnegative by owner caps. Each p_C is precisely the appropriate violating local indicator on its singleton support after normalization of clauses. Thus this is (1).

Conversely take a positive indicator solution of (1), group its terms into the nonnegative violating-supported tables t_S. Assign each original clause weight w_C entirely to one chosen support containing C (singleton supports ensure this exists), all its other charges zero. For every S put f_S(y)=Σ_{C∈S false at y}u_{S,C}−t_S(y). Both terms vanish on satisfying y, the local charge inequality holds, the total owner caps are attained and Σ f_S=F−Σ t_S=β. This establishes exact equivalence, even if a positive decomposition puts a coefficient larger than w_C on a particular atom; converse distributes the original objective weights independently of atom coefficients. If the original selected bank intentionally omits clause coverage, use the objective on covered owners or retain a separately specified unused objective residual; do not silently assume this equivalence without the stated coverage.

This formulation eliminates u variables and arbitrary signed tables for ordinary additive weighted clause objective. Constructing all violating local assignment indicator columns costs polynomial in explicit bank size times 2^{O(k)} for maximum scope k; coefficient vectors may have up to 2^k entries. Exact rational LP maximizes β. It always has a feasible β=0 (the original clause singleton indicators reproduce F), and β≤min_x F(x) by positivity. No universal favorable optimum follows from small local scopes. If independent shared owner capacities are imposed beyond ordinary additive clause weights, retain their actual extra constraints; equivalence above is for the stated F.

Adding indicators of locally SATISFYING assignments enlarges the nonnegative atom bank and can only improve or preserve the optimum. That is a usual full local marginal positivity / restricted Sherali–Adams style relaxation. It is a different, less restrictive proof bank than (1), not automatically exact either. The particular violating-only bank here derives from the support-selection and charge argument, not from an alleged general superiority over standard proof systems.

## 2. Exact rational dual local pseudoexpectation

Work in the finite vector space spanned by all squarefree monomials used by F and selected indicator tables, including 1. The LP dual of (1) chooses a rational linear functional L on that coefficient space with

    L(1)=1, L(I_{S,y})≥0 for every selected violating pattern,
    minimize L(F).

This follows directly by evaluating the equality constraints against the dual coefficient vector; conversely standard finite LP strong duality applies since primal/dual are feasible with bounded finite optimum (a real Boolean assignment evaluation is a feasible dual and gives a finite upper bound). No hidden probability interpretation is assumed. On each actual scope S, the local weights μ_S(y)=L(I_{S,y}) sum to 1 by the indicator partition of unity. They agree on every shared-variable marginal because the indicator polynomial on an intersection is identical to the sum of its local extensions in either scope. In the violating-only LP, good-state weights may be negative, so these are signed pseudo-marginals, not ordinary distributions. If all local indicators are included, every local weight is nonnegative and the usual restricted local-marginal consistency description results. Conversely consistent local table weights define such a functional by assigning a common moment to every monomial contained in any scope, because squarefree monomials are linearly independent and pairwise overlap consistency gives well-defined values. Singleton clause support covers F's objective monomials.

For direct native pattern clauses, F equals actual count-one row failure count (one disjoint forbidden pattern per failed row), so a positive LP optimum β is an exact allword lower, and legal parity defect satisfies D≥2β/3 by the prior cubic degree counting. Exact integer arithmetic may strengthen a fractional lower due to integral failure counts; no generic large β or physical gap is asserted merely by the LP.

## 3. GF2 dual of support-selected local function span

Over any field K, including GF2, the vector space W of allowed local-function sums is generated by all violating local assignment indicators (equivalently sparse selected Macaulay columns p_C·monomial on extra variables, as proved in the preceding note). The constant1 is absent from W iff there exists a linear functional L on the coefficient space with L(1)=1 and L(W)=0: if 1∉W extend a basis of W by 1 and prescribe those values, extending to a whole basis; if 1∈W such conditions are contradictory.

As above, μ_S(y)=L(I_{S,y}) gives normalized K-valued local weights. Vanishing on W means each violating state has weight exactly zero; all weight is supported on genuinely satisfying local assignments. All local overlap marginals are consistent on actual shared variable IDs by the common polynomial identity. Conversely such consistent field local laws define a common squarefree moment functional, which annihilates all bad-state local tables and has L(1)=1. No ordinary probability or positivity is implied in GF2, where normalization means an odd parity sum of weights. This is the exact algebraic certificate/dual alternative for the selected bank, without claiming that every consistent family arises from a global satisfying assignment.

This explains the field-moment obstruction from high-girth tree-supported local generators: the previously constructed rational or extension-field tree laws produce such compatible moment evaluations on their measured local scopes (over an extension, restriction to the prime field gives the same annihilation contradiction for a prime-field constant identity). They obstruct the corresponding local semantic certificate as well as the narrower Čech cycle. It also makes the precise connection to restricted local-marginal/Boolean polynomial proof systems transparent.

No raw stock consulted. Exact finite support/capacity algebra only, no generic degree or normalized fixed-gap theorem.
