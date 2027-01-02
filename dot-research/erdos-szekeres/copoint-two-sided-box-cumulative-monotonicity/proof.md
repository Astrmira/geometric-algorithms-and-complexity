# Cumulative rank monotonicity and exact scalar reduction of two-sided Hall

Use the double-sided critical-box flow packet. More generally take any finite multiset of arcs E_r in each of the three cyclic roles, with input and output values in the respective ordered stage sets. A triple of individual arc copies counts separately if some arcs repeat. Define cumulative rectangle counts M_r(s,t)=#{e∈E_r:in(e)≥s,out(e)≤t}. Fix arbitrary two source/target root subsets X,Y in an ambient three-order universe; they do not need to be endpoints of the arc sets. Define N_E(X,Y) as the number of overlap triples having at least one root x∈X above their lower corner and one root y∈Y below their upper corner.

## Exact monotonicity theorem

If E'_r is another arc bank satisfying M'_r(s,t)≥M_r(s,t) for all thresholds s,t, for every r, then
    N_E'(X,Y) ≥ N_E(X,Y).
Proof: replace one role at a time. For role 0 hold both other arc banks fixed and apply the exact bucket formula from the preceding packet. A pair of arcs g=(C,D), h=(E,A) contributes 0 if D>E or either witness set is empty; otherwise contributes exactly M_0(max(A,a_Y),min(C,c_X)), where
    c_X=max{c_x:x∈X,a_x≥A,d_x≥D},
    a_Y=min{a_y:y∈Y,c_y≤C,d_y≤E}.
The thresholds and empty conditions depend only on the fixed pair and the fixed root subsets, not on the bank of role 0. Cumulative domination therefore cannot lower the sum. Replacing roles 1 and 2 in turn gives the theorem. This proof works for arbitrary finite arc multisets, no geometry, no special form of the rank functions beyond the arc counts.

In particular, if B is a substock of S, then the genuine critical arc banks satisfy cumulative domination L_r^S≥L_r^B, by taking ordinary chains in B as chains in S. Embed the stage orders of B back into the original stage universe (keep original scores or ordinal positions, rather than comparing independently renumbered ranks). For fixed X,Y in the ambient universe, replacing any one role's bank from B to S cannot lower the count. One may start from three different substocks in the three roles. No dummy arcs, swaps, or comparison of individual critical-arc labels is necessary.

## Equivalent universal scalar theorem

Write J(S)=N_S(S,S), the number of overlap boxes possessing both a source root and a target root, not necessarily the same label. Then the following are equivalent in any hereditary class of finite three-order stocks:
* For every stock S, J(S)≥|S|.
* For every stock S, the one-step double-sided box network has integral flow |S|.

Proof: a full flow of course uses |S| distinct double-sided boxes. Conversely, for arbitrary X,Y⊂S put B=X∩Y; if B is empty the Hall right-hand side is nonpositive. For nonempty B use cumulative monotonicity with source and target subsets fixed to B, then inclusion monotonicity of the witnesses:
    N_S(X,Y) ≥ N_S(B,B) ≥ N_B(B,B) = J(B) ≥ |B| ≥ |X|+|Y|−|S|.
The exact min-cut formula gives full flow for S. Notice use of the universal scalar premise on the actual hereditary substock B, not just J(S)≥|S| for one specified S. The theorem does not claim single-stock count alone implies all Hall inequalities.

For sum-zero actual geometry every box counted in J(S) is genuinely plane feasible, so proving the scalar inequality in that class would yield the complete desired V≥n. Conversely, J≤V, not equality in general. One may instead try to establish the stronger purely three-permutation scalar theorem. This argument neither assumes additivity for the order formulas nor claims the scalar inequality proved. It removes the global subset quantification from the proposed flow approach.

## Replay

Run node check.js. The replay derives critical arc banks independently from DP table mixed differences, embeds restricted-bank labels in the original universe, directly enumerates overlap triples with source and target witnesses, and checks cumulative replacement inequalities for three successively replaced banks, including different random substocks per role. Actual integer stage orders and abstract pair-consistent orders are included. All held root sets remain fixed during bank replacement. The minimum observed J(B)−|B| is a bounded control, not part of the proof.
