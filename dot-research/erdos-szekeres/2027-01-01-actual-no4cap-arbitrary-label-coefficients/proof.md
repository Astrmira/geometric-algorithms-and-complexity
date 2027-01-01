# Full D=2 coefficient stretch on any actual no-4-cap stock, irrespective of endpoint labels

Let P be an actual planar GP stock in strict x order, with no cap of three edges (no 4-cap), so every actual outgoing cap rank v_i≤2. Allow arbitrary nonnegative integer E_i,F_i,D=2 legal labels; F_i is not assumed ≤2. Denote U_ij,C_ij,H_ij=U_ij+C_ij and t_i=E_i+F_i−2 as in main stretch.md. We prove for every N≥max_i t_i and all A
    sum_i binom(N−t_i,A−E_i) ≤ binom(N,A)+binom(N,A−1)+binom(N,A−2).
The only non-elementary input is Jineon Baek, *On the Erdős–Tuza–Valtr conjecture*, European Journal of Combinatorics 124 (2025), 104085, Theorem 1.6 (https://arxiv.org/abs/2206.04260), the known 4-cap / convex polygon theorem. The contribution here is a new transfer from actual cap-free geometry, even when assigned label F is larger; this is stronger than requiring all F_i≤2, and is not a proof of unrestricted ES. Geometrically reflected version holds for actual no 4-cup.

## 1. Dominating reductions of the labels

First clamp every F_i>3 to 3. Since C_ij≤2 and U_ij≤E_j, every such pair with i as high-F left endpoint still satisfies F_i+E_j≥3+E_j≥H_ij+1. Actual outgoing cap rank remains ≤2 and t_i≥0. Fixed E and decreased F decreases t, so binomial coefficients only increase.

For fixed clamped F, set each E_j to its independent minimum legal value
    E_j = max(0, u_j, 2−F_j, max_{p<j}(H_pj+1−F_p)).
Here u_j is the actual max incoming cup rank; empty prior max omitted. These E_j are ≤ their previous values, preserve all requirements independently of other E's, and t_j stays nonnegative. Decreasing E by 1 at fixed F increases N−t and A−E both by 1. Pascal's identity binom(m+1,k+1)=binom(m,k)+binom(m,k+1) (with out-of-range binomial equal zero) shows pointwise coefficient domination. Original N remains sufficient for all new t. Hence it suffices to prove the assertion for clamped F≤3 and these minimal E values. From now on all labels are in this normalized form.

## 2. Exact geometric cumulative bound with the extra singleton slice

For each integer a≥0, retain each point with F_i≤2 and E_i≤a, replacing it by an ordinary GP extremal cluster of binom(a−E_i+2−F_i,2−F_i) points, local max cup α_i=a−E_i and max cap β_i=2−F_i. Additionally retain every point h with F_h=3 and E_h=a as a singleton (α_h=β_h=0). All other points are omitted. The clusters are sufficiently small translated local blocks sheared so all local slopes are higher than all cross slopes, with disjoint x-blocks. Distinct-cluster triple signs are inherited from P; same-block triples GP; triples with two same-block points have strict slope separation. Thus the new stock is actual planar GP.

As in the existing padding proof, any cup crossing clusters can have local edges only in its final cluster; any cap crossing clusters can have local edges only in its initial cluster. Project cross chains to the original geometry; every consecutive triple across three clusters retains its sign. Thus uniform new incoming cup rank≤a, outgoing cap rank≤2: for normal endpoints this follows from the original E,F bounds and α,β; for a high-F singleton h, E_h=a and actual v_h≤2 suffice. Same-cluster pair H'≤α_i+β_i=a−t_i≤a. Cross pairs with normal initial i satisfy H'≤H_ij+α_j+β_i≤a+1 by original legality (also α_j=a−E_j=0 for high singleton terminal j).

It remains only to handle a cross pair starting from a high-F singleton h, F_h=3, E_h=a. Suppose its new H'>a+1. Since the uniform ranks just proved bound U'≤a,C'≤2, necessarily U'=a,C'=2. The cup projects to a cup from h to the original terminal j of at least a−α_j=E_j edges, and U_hj≤E_j by legality. Thus its projection is a full E_j-edge cup h→…→j. The two-edge cap beginning at h has no internal edges: h is a singleton, and a cap following a cross edge cannot then take a higher local edge. Its projection is therefore a genuine two-edge cap h→k→j, and the intermediate k is one of the retained original points, so E_k≤a.

Write λ for the original first slope of the full cup h→…→j. For every p<h, slope(p,h)>λ: otherwise, by GP the strict smaller slope lets us prepend p→h, producing an (E_j+1)-edge cup ending j and contradicting its assigned incoming bound. In particular h cannot be the end of any two-edge cap p→q→h, since appending the first edge of the full cup to such a cap would yield a three-edge cap (s_pq>s_qh>λ), forbidden in the actual geometry. Thus C_ph=1 for every p<h.

Now use minimal E_h. Since F_h=3, the term 2−F_h is negative. Every p<h has F_p≥1 because it has the outgoing edge p→h. The prior pair term H_ph+1−F_p=U_ph+2−F_p is ≤u_h if F_p≥2, and ≤u_h+1 if F_p=1. Therefore E_h=a=u_h, or a=u_h+1 with some p<h satisfying F_p=1 and U_ph=a−1. (If h is first, E_h=u_h=0.)

On the other hand the two-edge cap h→k→j ensures slope(p,h)<slope(h,k) for every p<h, because the opposite strict inequality would give the three-edge cap p→h→k→j. Consequently h→k can extend any incoming cup ending at h. In the first case a=u_h we get u_k≥a+1 (including the trivial case u_h=0), so E_k≥a+1. In the second case, extend the full U_ph=a−1 cup: U_pk≥a. Since F_p=1 and C_pk≥1, original D2 pair legality gives E_k≥U_pk+C_pk≥a+1. Either way contradicts retained E_k≤a.

This excludes every possible bad high-singleton pair. The complete clone stock is therefore a genuinely legal uniform (a,2) D2 table. By Baek (and elementary a=0,1) it has at most C(a)=1+binom(a+1,2) points. Its cardinality is exactly
    B(a) = sum_{i:F_i≤2,E_i≤a} binom(a−E_i+2−F_i,2−F_i)
           + # {i:F_i=3,E_i=a}.
Thus the cumulative inequality B(a)≤C(a) holds for every a, despite the high labels.

## 3. Signed virtual histogram and the coefficient theorem

Put r=x/(1+x), and write the point contribution as
    x^{E_i}(1+x)^{N−t_i}=(1+x)^N r^{E_i}(1−r)^{F_i−2}.
For F_i≤2, the coefficients of the last factor are nonnegative with cumulative through a equal to the binomial appearing in B(a). For F_i=3, the factor is r^{E_i}(1−r), so its signed histogram is +1 at E_i and −1 at E_i+1; its cumulative through a is exactly 1_{a=E_i}. Therefore the cumulative of the entire signed virtual histogram is precisely B(a). The signs of individual virtual coefficients do not obstruct finite summation by parts.

For 0≤A≤N, w(m)=binom(N−m,A−m) on 0≤m≤A is nonnegative and nonincreasing, extended zero outside this finite range. Compare the signed histogram with c(0)=1,c(m)=m for m≥1, whose cumulative is C. By finite summation by parts, the original LHS≤sum_m c(m)w(m). Formal identity sum_m c(m)r^m=1+r/(1−r)^2=1+x+x² shows that the bound is exactly the proposed RHS. No coefficient from m>A enters the formal substitution.

For A=N+1 or N+2, only points with F≤1 or F=0 respectively can contribute, regardless of high F labels. Use the smaller-D shift described in es-cap-bounded-heterogeneous-coeff: for A=N+k, k=1,2, restrict to F_i≤2−k and replace E by E−k,D by 2−k, leave t unchanged. Rank legality follows since prior F_h≤2−k implies E_i−k≥H_hi−1≥U_hi; first vertex E_i−k≥0 from t≥0. Those cases are respectively cap-bound 1 or 0 and have the proven elementary low-coefficient theorem. Equivalently the direct cup-count proof for F1/F0 applies. A<0 or A>N+2 has zero LHS and RHS.

Finally label reductions step 1 dominate original coefficients, so the original arbitrary legal labels satisfy the entire inequality. This genuinely covers all actual no-4-cap stocks, not just low labels.

## 4. Exact integer controls

Native verify.js deterministically constructs 8,000 candidate integer stocks n=1,…,8, checks no-three-collinear exactly, restricts actual max outgoing cap to 2, assigns arbitrary F up to 5 and original E slacks. It verifies original and normalized tables and explicit high singleton clone expansions with BigInt slope sorting, actual GP and all pair/individual rank bounds. It compares every original/normalized coefficient and the target. The replay yields 4,980 tables, 3,546 with some original F>3, 3,174 mixed normalized F, 19,631 clone constructions including 8,793 with extra high-F singleton, 36,674 clone point occurrences, 43,287 clone GP checks, 39,290 clone pair bounds, 79,716 exact coefficient checks including 19,920 high-degree cases. Strict coefficient dominance in the normalization occurs 48,326 times. Replay node verify.js, compare verified.json. These controls support the transfer; Baek is cited as prior work.
