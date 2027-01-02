# Critical-support compatible triangles: two exact surjections and their limits

## Definitions

Fix three partial permutations S_0,S_1,S_2 ⊂ {0,...,n−1}² (at most one point in each row and each column of each S_r). Thresholds A,B,C are integers in [0,n+1]. Define

L0(A,C)=#{(u,v)∈S0: A≤u+1, C≤n−v},
L1(B,C)=#{(u,v)∈S1: B≤u+1, C≥v+1},
L2(A,B)=#{(u,v)∈S2: A≥v+1, B≥n−u}.

Let D⁺ be the set of positive integer triples (x,y,z) dominated componentwise by (L0,L1,L2) at some common thresholds, and let g=max(L0+L1+L2). In the actual triangular stock, these are the three threshold LCS capacities from the earlier sparse Monge oracle. The critical support point formulation also applies to arbitrary partial permutations without an actual stock.

A rainbow support triangle is one point (u_r,v_r) from every S_r satisfying all three overlap inequalities v2≤u0, v1+1≤n−v0, n−u2≤u1+1. Its common threshold box is

[v2+1,u0+1] × [n−u2,u1+1] × [v1+1,n−v0].

We count distinct support triangles T, not their boxes' union.

## Theorem: both corner count maps are surjective

For every such triangle define its two opposite cyclic corners

p=(u0+1,n−u2,v1+1), q=(v2+1,u1+1,n−v0).

Both p→L(p) and q→L(q) from triangles onto D⁺ are surjective. In particular |D⁺|≤T. This does not require any common input permutations or physical geometry.

Proof for p. Given positive target (x,y,z)∈D⁺, begin at any feasible thresholds. Iterate these three moves:

1. Raise A to the largest A such that L0(A,C)≥x, keeping B,C fixed.
2. Lower C to the smallest C such that L1(B,C)≥y, keeping A,B fixed.
3. Lower B to the smallest B such that L2(A,B)≥z, keeping A,C fixed.

Every move preserves all targets: the other count affected moves only upward; the third is untouched. Each threshold stays within [0,n+1]. The set of feasible integer thresholds is finite and the three directions are monotone, so the process terminates at a common fixed point (repetition of the three moves, not merely one pass). Because an individual threshold changes a count by at most one (each S_r has distinct coordinates), and the count at its far lowering boundary is zero, each moved count equals its exact target at its extremal setting. In particular this holds simultaneously at the fixed point.

At the fixed point A, raising A by one would reduce L0 below x; hence a unique active S0 point has u0=A−1. At C, lowering C by one would reduce L1 below y; hence a unique active S1 point has v1=C−1. At B, lowering B by one would reduce L2 below z; hence a unique active S2 point has u2=n−B. Positivity ensures all these boundary tests exist: A≤n, C≥1, B≥1. The three selected points are active at the same actual thresholds, so they form a compatible rainbow triangle and its p equals that fixed point; its output is the desired triple.

For q, iterate lowering A to the least value preserving L2≥z, raising B to the greatest preserving L1≥y, raising C to the greatest preserving L0≥x. Exactly the opposite monotonic directions; the same finite argument gives unique active points v2=A−1, u1=B−1 and v0=n−C. They form the triangle with q at the fixed point. Every triangle's output is positive because its selected points are active, so both maps are surjective exactly onto D⁺.

## Failure of injectivity and scope

An actual additive rank stock of 15 distinct planar (b coordinate, or a coordinate as defined in check.js) integer pairs is recorded in control.json. The three coordinate orders are the orders of x,y,x−y; all three are strict. Independent dynamic LCS construction yields the listed S. There are 82 distinct compatible triangles and 81 positive count triples, with g=11. Both specified corner maps have duplicate images, explicitly listed in control.json. In particular neither is a bijection; one must not identify the positive count-body cardinality with the triangle census.

Moreover T≤binom(g,3) is **false** for arbitrary partial permutations. Let n=2 and take S0=S1=S2={(0,0),(1,1)}. Direct enumeration gives g=3,T=2,|D⁺|=1. The two triangle boxes are singleton cuts p=q=(1,2,2),(2,1,1), both with counts (1,1,1). This is not an actual common-stock LCS support triple; even two input roots have only one pair color and cannot have all three full LCS lengths equal to two.

Thus T≤binom(g,3) remains an interesting, more structured conjecture specifically for the three support matrices arising from a common consistent weak-order interval (or actual additive geometric stock). It is *not* a consequence of mere Ferrers pair compatibility. Together with the preceding theorem and the separate still-open inequality N≤|D⁺|, it would imply a sharp cubic bound only if both missing inequalities are proved; neither is proved here.

## Reproduction

Run node check.js; compare structural JSON with control.json. The code computes sparse critical supports from dynamic suffix/prefix LCS rows and checks actual positive count-body and both corner image sets exactly by bounded finite integer threshold enumeration. It includes the two explicit counterexamples, 1457 physical stocks and 1200 arbitrary partial-permutation triples. Separate exploratory larger sampling is not relied on for the theorem.
