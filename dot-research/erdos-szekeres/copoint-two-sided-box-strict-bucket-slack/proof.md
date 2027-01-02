# Exact one-role boundary loss and strict bucket slack in a minimal two-sided-count counterexample

Use the preceding cumulative monotonicity and support packets. For actual stocks or arbitrary three total orders, the exact pair-bucket contribution to J(S)=N_S(S,S) with fixed roles 1 and 2 arcs g=(C,D), h=(E,A), D≤E, is L_0(s,t), where
    s=max(A,a_Y), t=min(C,c_X),
    c_X=max{c_x:x∈S,a_x≥A,d_x≥D},
    a_Y=min{a_y:y∈S,c_y≤C,d_y≤E},
when both witness sets are nonempty. A counted arc f=(u,v) is one with u≥s, v≤t. Similar formulas hold cyclically.

## Exact boundary loss

Suppose a counted f has v=t (at the output root x of this arc). By unit critical-arc expansion and the uniqueness of an output coordinate among critical arcs, L_0(s,t)−L_0(s,t^−)=1, where t^− is immediately below this original ambient stage value. Removing x from only the role-0 chain stock, with the other two arc banks and the two full source/target witness sets S unchanged, leaves the bucket thresholds exactly s,t. Its new role-0 chain count is precisely L_0(s,t^−): no remaining root has output t, and all chains at the lower cutoff do not use x. Thus the bucket drops by exactly 1. Every other bucket can only decrease by cumulative monotonicity. The complete mixed-bank count is at most J(S)−1.

If u=s, the analogous argument deletes the input root p from only the role-0 bank. The new bucket count is L_0(s^+,t)=L_0(s,t)−1, because any remaining input is above the removed threshold and the unique critical arc at that input contributed one. These claims do not require that endpoint x or p be used as any source or target witness; retaining the witness sets is important. No conclusion is drawn about a noncounted overlap triple.

## Consequences for a hypothetical smallest scalar counterexample

By the previous packet J(S−x)=J(S)=n−1 for every x. The mixed-bank count with only one role's substock missing x and both witness sets still S is between J(S−x) and J(S), using cumulative and witness monotonicity. Therefore no counted box can have u=s or v=t under any of its three fixed-pair descriptions. For every counted arc in every counted box one has the strict inequalities
    u > max(A,a_Y), v < min(C,c_X).
In particular, every counted box satisfies strict coordinate overlap l<h. Further, for each coordinate r there is a source witness in L_B with z_x,r>l_r, and a target witness in H_B with z_y,r<h_r: take the maximizer c_X or minimizer a_Y in the appropriate cyclic description, and use the strict inequalities. They can be different labels for different coordinates. This is stronger than the earlier support size ≥2 condition; it still does not assert a single source or target lies strictly beyond all three boundaries at once.

The argument permits genuine bank overlap at labels that never occur as shared boundaries of counted boxes. Its conclusion should not be stated as no adjacent overlap for all critical arcs. It proves only necessary conditions on a minimal J counterexample and is not a proof such a counterexample cannot exist.

## Exact replay

Run node check.js. It derives critical arc banks via independent DP table mixed differences, enumerates all fixed pairs and their source/target extremal thresholds, then for every boundary event directly deletes the relevant root from only the appropriate chain bank and checks the exact local drop of one and global mixed-count drop. Both actual stage-generic integer stocks and abstract pair-consistent orders are checked. The bounded controls are not used as the proof.
