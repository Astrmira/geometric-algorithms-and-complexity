# Backward scores are pure cup shortest-path potentials

## Exact identity

For any actual legal finite x-ordered GP stock with positive fees t_i=E_i+F_i-D and S_i=E_i-t_i, define ordinary endpoint cup lengths U_ij (maximum number of edges in an increasing-slope path i→j; U_ii=0). Define U^h_ij for h<i to be the maximum number of edges in an actual cup path i→j whose first edge i→k satisfies the preceding real cup turn h,i,k (i.e. slope(h,i)<slope(i,k)); subsequent path turns also strictly cup. For j=i, the path is empty, length0 unconditionally (no first edge). For j>i with no such path, omit the candidate from a minimum. Then the actual backward scores are exactly

    lambda_i = min_{j>=i}(E_j-U_ij),
    A_hi = min_{j>=i, admissible}(E_j-U^h_ij),
    e_i = max(lambda_i,max_{h<i} A_hi).

Equivalently the recurrence is just

    A_hi = min(E_i,min_{j>i: h,i,j actual cup}(A_ij-1)),
    lambda_i = min(E_i,min_{j>i}(A_ij-1)).

In particular it is independent of t, F, D among all legal assignments with the same E on the same geometry. The result does not require no-four-cap for this recurrence simplification; that hypothesis remains necessary for later two-bit blocker statements using C<=2.

## Proof

The full backward recurrence uses term A_ij-1+t_i for every actual cap turn h,i,j, term A_ij-1 for a cup, and truncation E_i. By its min definition lambda_i<=A_ij-1 on every j>i; by actual legality S_i<=lambda_i (proved separately by splitting every dynamic candidate path into true cup blocks at cap-turn vertices and summing endpoint pair legality). Consequently every cap candidate is

    A_ij-1+t_i >= lambda_i+t_i = E_i+(lambda_i-S_i) >= E_i.

It can tie the E_i truncation but never lower it, so all cap candidates may be discarded without changing any A or lambda. The resulting recurrence depends only on E and actual cup orientations. Expanding its finite directed acyclic paths subtracts one per edge until any chosen endpoint j; admissible paths for A_hi must start with an actual cup relative to preceding h. The minimum over paths ending at j equals E_j-max length among those paths, giving precisely the stated formulas. Lambda has no initial turn restriction and includes j=i length0. This is a complete proof, including cases of empty admissible successor sets.

For any incoming slope theta not equal to an actual outgoing slope, define A_i(theta) by the same cup-only recurrence replacing the first turn restriction by slope(i,j)>theta. It is a nondecreasing step function of theta. Let mu_i=max slope(h,i) over actual h<i (take unrestricted theta=-infinity for the first point). Then e_i=A_i(mu_i): maximum actual incoming slope gives the largest conditioned A, and lambda is the unrestricted min. At each integer level lambda_i<k<=e_i, the threshold is the maximum outgoing slope over A_ij<=k, a nonempty finite set when k>lambda_i and lambda_i<e_i<=E_i. More explicitly A_i(theta)>=k iff theta is greater than every outgoing slope with A_ij<=k; for generic theta equality is excluded. This follows directly from cup candidates A_ij-1. No geometric assumption about incoming zero anchors is used.

## Canonical cap blocker corollaries, no-four-cap

Let C_ij be actual maximum cap edge count (1 or 2 nontrivial), v_i actual outgoing cap rank. The maximal legal S_i at fixed E, positive fee and budget D is

    S_i^* = min(E_i-1, D-v_i, lambda_i-delta_i),

where delta_i=1 iff some j>i satisfies C_ij=2 and E_j-U_ij=lambda_i, otherwise delta_i=0; in the no-successor case use lambda_i=E_i and the fee ceiling. Indeed the pair constraint bound is E_j-U_ij-(C_ij-1). Min over actual j is lambda_i or lambda_i-1, except the empty length0 term E_i already handled by E_i-1; ties at lambda_i with C2 are precisely the unit decrement. This is just exact cup shortest-path potential plus a two-cap detour at a minimizing endpoint.

For canonical normal form E=e+epsilon_E, the fixed-state binary blocker graph is exactly every i<j with U_ij=e_j-lambda_i and C_ij=2. Its tight-cup witness has A levels lambda_i+1,...,e_j exactly; its separate cap witness i,k,j uses type2 first edge, which means every actual incoming h,i,k cups and therefore slope(i,k)>mu_i. When i has positive offset, the maximizing tight cup starts by an actual minimizing type1 edge with A=lambda_i+1 and lambda of its next vertex increased exactly one. A blocker is thus a real high-slope cap detour plus a low-potential cup path, rather than an arbitrary graph relation.

This formula is a rigorous structural simplification for cumulative retiming potential and blocker-flow analyses. It does not itself show that exact weighted bonuses can be covered globally.
