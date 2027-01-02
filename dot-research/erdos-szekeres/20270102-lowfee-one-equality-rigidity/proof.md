# Rigidity of saturated fee-zero/one substocks

## Definitions and source

In main `experiments/erdos_szekeres_20261231/stretch.md`, equation (1) requires nonnegative integer D,E_i,F_i with E_i≥u_i, F_i≥v_i, t_i=E_i+F_i−D≥0 and F_i+E_j≥D+H_ij−1 for i<j. The points are in actual strict general position, ordered by x; U,C count cup and cap edges, H=U+C, u and v are respectively maximum incoming cup and outgoing cap edge counts. Write S_i=D−F_i. Thus E_j−S_i≥H_ij−1. H_ij is exactly the maximum cardinality of a convex-position subset having endpoints i,j.

This note uses the main stretch formula (2), not any unproved general coefficient bound. For N=1 and any actual all-t≤1 substock it gives z_A≤w_A, since M(2)=2 (three GP points are in convex position). Indeed a strict surplus at any A gives M(2)≥2+1 by choosing its residue modulo D+1. Restriction to a subset only decreases actual ranks and H, so preserves legality.

## Theorem

For an actual legal stock P, let L be a nonempty proper subset consisting of points with t_i∈{0,1}. Then sum_{i∈L} 2^(−t_i)≤D+1/2.

Proof. By the preceding N=1 coefficient bound on L, W_L≤D+1. Assume equality. Let n_f(e) count L points of fee f and E label e. All E labels are between 0 and D+1, and fee-zero labels at most D. Each coefficient is saturated since sum_A z_A=2 W_L=2(D+1)=sum_A w_A:

n_1(e)+n_0(e)+n_0(e−1)=w_e,
where w_0=w_(D+1)=1 and w_e=2 for interior e. Out-of-range counts are zero. For D=0 there are exactly two endpoint bins of capacity 1.

For earlier/later L points p,q, E_q≥S_p+1=E_p+1−t_p. Hence E nondecreases and the fee-zero point of a level is unique, and last in that level. The first low point has E=0 since w_0=1. The last low point has F=0: either n_0(D)=1 and n_1(D+1)=0, or n_1(D+1)=1. Consequently no extra actual point h can be before the first or after the last, by actual u_first≤E_first=0 or v_last≤F_last=0. Choose consecutive low points i,j with i<h<j.

The triangle i,h,j has H_ij≥3, so E_j−S_i≥2. No E gap can exceed 1: if consecutive labels e and e'≥e+2, then empty intermediate level e+1 lies in [1,D], and its coefficient is n_0(e)≤1, contrary to w=2. Thus necessarily i has fee 1, E_i=e, S_i=e−1, and E_j=e+1. Also n_0(e)=0, because a fee-zero point at e must be last, whereas i is last there with fee 1. (If i had fee zero, the pair margin would be only 1.)

If e≥1, there exists a preceding low point k with S_k=e−1. Indeed the saturated bin e gives n_1(e)=2−n_0(e−1); if n_0(e−1)=0 the earlier fee-one point at e works, otherwise the unique fee-zero point of the preceding level works. If e+1≤D, there is a successor j1 with E_j1=e+1 because bin e+1 has n_1+n_0=2. If both exist, consider the five actual points k,i,h,j,j1. By elementary ES(4)=5 there is a convex quadruple. Its left endpoint must be k or i and right endpoint j or j1 (there are only three points excluding either pair). But for every such endpoint pair E_q−S_p=2, hence H_pq≤3, contradicting that quadruple.

If e=0 but e+1≤D, the four i,h,j,j1 are a cap: the two consecutive triples must be caps since a two-edge incoming cup to j or j1 would violate E=1. Therefore H_i,j1≥4 while E_j1−S_i=2. If e≥1 and e+1=D+1, then e=D and F_k=F_i=1. The two consecutive triples of k,i,h,j must be cups (a two-edge outgoing cap from k or i is forbidden); H_kj≥4 while E_j−S_k=2. Finally, if both boundary cases hold then D=0; i has F_i=1 and j has E_j=1, forbidding both possible turns of the triangle i,h,j. This excludes any extra h. Equality impossible, and W_L is a half-integer. ∎

## Consequences, scope

For arbitrary true geometry with remaining points of fees at least T≥2, if their number is m≤2^(T−1), their weight is ≤1/2; the entire weighted bound follows. More generally this is true whenever the total weight outside L is ≤1/2. No convex-hull or no-four-cap assumption.

If an all-low stock alone has minimum feasible D_L and W_L=D_L+1, then its labels evaluated in any strict actual geometric extension require D≥D_L+1 by the theorem. For any high-fee extension of this saturated low stock whose total additional weight ≤1, the full bound follows. This uses full-geometry legality, not just recomputed ranks on L. It is not a claim that the original general weighted conjecture is solved.

## Exact replay

96 independent integer GP stocks, all proper nonempty subsets and all 0/1 fee assignments: 341,904 tables; 31,800 own-stock tight tables, including 19,752 genuinely mixed low tables. In every tight case the minimum full-rank budget increased by at least one. Script computes U,C,H,u,v and minimal D by the exact DAG recurrence for fixed fees. Seed 123→3443043024. This is corroboration; proof above does not depend on enumeration.
