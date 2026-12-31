# A1: nonconstant known offsets forbid any universal fixed-probe multiplicative tolerance conversion

## Result

The previous equal-known-offset theorem converted an adaptive robust τ policy of worst tariff C into a fixed nonadaptive probe set of tariff ≤C and robust regret ≤2τ. The equal-offset hypothesis is substantive.

For actual unit-vector cosine stocks with one specified exact nonzero anchor projection already known, and a fixed finite catalogue of unit-price coordinate probes, there are arbitrarily large residual ranks in which:

- deterministic adaptive **exact top-1** needs at most three additional probes in the worst case;
- every nonadaptive exact probe set needs at least m additional probes, with m arbitrary;
- for any finite multiplicative tolerance factor β≥0 there is even a positive τ such that adaptive robust τ costs ≤3 but nonadaptive robust βτ costs ≥m.

Thus no universal multiplicative tolerance factor (not just two) gives a fixed-probe tariff conversion for arbitrary known anchor score offsets. This is an actual unit-query/unit-stock information model under an explicitly restricted axis catalogue; it does not give a lower bound for arbitrary user-designed linear mixtures, physical page reads or measured ANN latency.

For completeness an offset-aware upper conversion remains valid: if the known score offsets have spread Δ_c=max_i c_i−min_i c_i, the all-zero adaptive path produces a fixed set of no greater worst-case cost guaranteeing regret at most **2τ+2Δ_c** (see section 4).

## 1. Physical stock and anchor

Take even m≥4 distinct selector unit vectors v_j in a planar subspace E, including opposite pairs. Let e_1,...,e_m be independent mutually orthogonal hidden axes, orthogonal to E. Let e_0 be one more unit anchor axis orthogonal to all. Choose positive rational a,r with a²+r²=1; a=4/5,r=3/5 suffices for all m. The actual unit candidates are

    x_0=e_0,
    x_{j,+}=a v_j+r e_j,
    x_{j,−}=a v_j−r e_j.

Set the positive angular gap parameter δ=min_{j≠l}(1−v_j·v_l)>0 and choose

    ℓ=1−a²δ/8.

We have 0<ℓ<1 and ℓ²>1−a²δ/2, checked directly by expanding the square. Let

    η=1/sqrt(1+ℓ²), L=ℓη.

Assume the exact anchor reading q·e_0=L is already known. Each compatible physical unit query is q=L e_0+q_R with ||q_R||=η and q_R∈E⊕span{e_j}. The known score of x_0 is L and the branch candidates have known anchor offsets zero. Residual score-difference rank is m+2. Additional allowed probes are precisely the two orthonormal selector axes of E and the m hidden coordinate axes, cost one each.

## 2. At most one potentially competitive branch after two probes

Read both E coordinates, obtaining y=P_E q_R. For a branch j, the max of its two still-unknown scores is bounded above by the explicit safe quantity

    U_j(y)=a v_j·y+r sqrt(η²−||y||²).

If U_j≤L, neither label of branch j can beat the known center. Suppose two distinct branches j,l both had U>L. Average their bounds and use two-dimensional Cauchy:

    (U_j+U_l)/2
      = a [(v_j+v_l)/2]·y + r sqrt(η²−||y||²)
      ≤ η sqrt(a² ||(v_j+v_l)/2||²+r²)
      ≤ η sqrt(1−a²δ/2)
      < ℓη=L.

This is a contradiction. Therefore at most one branch can strictly beat the center for any compatible selector read. If no branch has U_j>L, output x_0. Otherwise read its one hidden coordinate, compare both now-exact branch-label scores to L, and return their maximum with the center. Every other branch is certified no better than the center. This gives an exact top-1 answer (ties can use a fixed convention if the requirement is any maximizer) for every compatible query with at most three additional unit-price probes. If a specified deterministic tie-breaking ordering is required, choose the center first among ties; this paper uses score-regret τ=0, not a particular externally prescribed ID convention.

## 3. Missing any hidden axis makes fixed exact certification impossible

If a nonadaptive fixed probe set omits e_j, consider the two actual unit queries

    q_{+}=L e_0 + η(a v_j+r e_j),
    q_{−}=L e_0 + η(a v_j−r e_j).

They share every other possible coordinate measurement, including both selector coordinates, and have the specified anchor L. Their scores are:

- matching j label: η(a²+r²)=η;
- opposite j label: η(a²−r²)=η(1−2r²);
- any other branch l≠j: η a² v_j·v_l≤η a²(1−δ);
- center: L=ηℓ.

Since ℓ<1,r>0,δ>0, the two queries have distinct unique true best labels, namely their matching j signs. Every fixed output on their common observation incurs positive regret on at least one query. A uniform lower bound for that observation is

    G=η min(1−ℓ, 2r², 1−a²(1−δ)) >0.

Consequently every nonadaptive exact policy must read each hidden axis, tariff at least m. More generally, for any finite β≥0 take τ=G/[2(1+β)]>0. The adaptive policy is exact and hence also τ-robust, while βτ<G. Every nonadaptive βτ-robust policy still needs all m hidden axes. As m grows arbitrarily this is the announced unbounded cost separation and excludes a multiplicative tolerance conversion at any fixed factor β.

Selector vectors may all be rational unit-circle directions, and a,r,ℓ are then rational; only the true physical query coordinates involve the displayed normalization square root. No discrete-score surrogate replaces these Euclidean calculations.

## 4. What survives arbitrary known offsets

In the general reliable linear residual model, write score c_i+q_R·b_i, where c_i is fixed known score contribution. Follow any deterministic adaptive τ-guaranteeing policy along its all-zero residual-projection path, exactly as in the previous equal-offset theorem. If the path buys a basis, the fixed set gives exact ranking. Otherwise it stops with output i and remaining orthogonal subspace W. The physically realizable extreme residuals require

    η ||P_W(b_j−b_i)|| + c_j−c_i ≤ τ     for every j.

Consequently η||P_W(b_j−b_i)|| ≤ τ+c_i−c_min ≤τ+Δ_c. Pair-difference projection diameters are at most twice that bound. For arbitrary actual measurements along the same fixed set, return the item maximizing all known score contributions, including the c_i offsets. Its worst unknown difference is then at most 2τ+2(c_i−c_min)≤2τ+2Δ_c. The fixed tariff is again bounded by the adaptive worst tariff, handling the possible impossible final zero reading at full rank as before.

This restores an additive-offset budget conversion rather than an impossible universal multiplicative one. The nonzero offset spread cannot in general be ignored even if exact anchor projections are available.

## 5. Controls and scope

The executable verifier constructs rational selector-circle stocks with opposite pairs and exact δ,ℓ; verifies actual candidate unit norms and the strict two-branch impossibility gap; checks every missing-axis query's score differences to every competitor; and tests the adaptive exact policy on true normalized integer residual query directions with algebraically exact upper-potential and score comparisons. The nonadaptive indistinguishability argument and continuum at-most-one-branch argument are independent of the finite controls. No production system change or actual latency benchmark is claimed.

Native controls: 8 true stocks through m=80, 432 unit vectors, 5,186 pair potential exclusions, 424 physical missing-axis queries, 10,372 competitor inequalities, 4,000 random and 424 targeted normalized queries (489 genuinely active branches), 24,839 exact assertions.
