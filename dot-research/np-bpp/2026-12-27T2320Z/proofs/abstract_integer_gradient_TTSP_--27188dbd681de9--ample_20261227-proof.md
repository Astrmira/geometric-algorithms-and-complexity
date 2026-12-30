# Integer-gradient two-terminal response: a conditional series-parallel extension and an unweighted exponential obstruction

Formal abstract combinatorics only. This note concerns a verified two-terminal series-parallel (TTSP) decomposition of integer difference constraints with nonnegative separable edge costs. Binary-encoded coordinate ranges are permitted. It extends the earlier tree interval-response variation bound, identifies precisely the troublesome operation, and gives a strict counterexample to a general bounded-piece assertion. No general solver claim is made.

## 1. Model and exact response operations

Each original directed edge e=(u,v) has integer difference d=φ_v−φ_u, a finite hard interval [l_e,u_e]∩Z, and a nonnegative integer cost f_e(d). Initially f_e has a supplied finite list of constant-cost integer interval pieces covering its hard interval. A unit-window Boolean defect is 0 on a specified integer interval and w outside, within the hard interval. More generally a quasiconvex interval response has every nonempty integer sublevel set an interval. The hard interval is finite; no absolute unary potential cost is allowed in this TTSP theorem.

A two-terminal subgraph H, with terminals s,t, has response F_H(d)=minimum total cost at φ_t−φ_s=d; the response is infeasible outside its hard attainable interval. Translation invariance permits setting φ_s=0. Its hard attainable interval is obtained recursively by Minkowski sum for a series join and intersection for a parallel join. An empty hard interval means infeasible. Verify the given decomposition: children share only the identified terminal at a series join or the two identified terminals at a parallel join; original edge sets are disjoint. Orient their terminal differences consistently (reverse the interval and piece order if necessary).

At a parallel join, F(d)=F_1(d)+F_2(d), on the intersection of the hard domains. At a series join,

    F(d)=min_{x+y=d} (F_1(x)+F_2(y)).

The minimum is over the child hard intervals. These identities are exact because internal vertex sets are disjoint and integer translation aligns the chosen terminal potentials.

For exact finite-cost step-piece responses, parallel composition uses an endpoint sweep of the two interval lists. Series composition uses all pairs of child pieces [a,b]:c and [p,q]:r. Their offer is [a+p,b+q]:c+r. Every integer in this sum interval has an integer split: x=max(a,d−q), y=d−x. Sweep the offer endpoints to take the minimum active cost; store an attaining child-pair provenance for each output segment. Equal-cost adjacent output segments may be merged for value storage, but retain a list of their subsegments with provenance or recompute a minimizing offer at backfill. Actual backfill recurses using such a split and translates the second child's internal potentials. Hard-feasibility-only backfill works by the same interval sum/intersection recurrence.

Let M be a positive integer cap. We can use cost min(M,F) on the hard domain, and value M everywhere else; hard feasibility is stored separately. For every integer budget 0≤k<M the sublevel is unchanged. These capped profiles compose exactly below M, since costs are nonnegative. In the ordinary exact solver choose M>W, where W is the sum of the maximum possible nonnegative costs of all original edges. Then every feasible exact value is <M. The cap form will also be useful for approximation.

All integer interval endpoint arithmetic is in binary. The largest possible endpoint in this TTSP recurrence is bounded by the sum of the maximum absolute original endpoints, so its bit length grows by at most a logarithmic input-size term. Cost bit complexity is similarly bounded. There is no iteration over every potential value.

## 2. Coarea count and the three join inequalities

For a capped integer response f, extended as M outside the finite hard interval, write A_k(f)={d∈Z:f(d)≤k} for k=0,...,M−1. Let c(A) count maximal consecutive nonempty integer intervals of a finite set A; c(∅)=0. Define

    C(f)=sum_{k=0}^{M−1} c(A_k(f)).

Since adjacent integer values differ by the number of budget thresholds crossed, discrete coarea gives exactly

    TV(f)=sum_{d∈Z}|f(d+1)−f(d)|=2 C(f).

Each finite interval component contributes its entrance and exit. Thus the number of constant runs on the hard interval is at most 2C(f)+1. This identity is for the integer cost scale; it is not a bound in terms of the bit length of M.

**Parallel.** With cap M, f=min(M,f_1+f_2) on all integers: an infeasible child already contributes M, so the formula is correct. The clipping map is 1-Lipschitz and triangle inequality yields

    C(f) ≤ C(f_1)+C(f_2).

The possible nonquasiconvexity of this sum is not denied.

**Series with one quasiconvex operand.** Suppose child q is quasiconvex and has some sublevel below M; let j_0=min q be its feasible minimum, and J_j=A_j(q), nested intervals for j≥j_0. If k<j_0 the new sublevel is empty; otherwise

    A_k(f*q)= union_{j_0≤j≤k} (A_{k−j}(f)+J_j).

The term with j=j_0 is the base A_{k−j_0}(f)+J_{j_0}. Each interval component I of A_{k−j}(f) lies inside one component I' of A_{k−j_0}(f). Moreover J_{j_0}⊂J_j, so the interval offer I+J_j meets (indeed contains I+J_{j_0}⊂) I'+J_{j_0}. Every extra offer thus intersects the base. It cannot create any extra connected interval component. Minkowski expansion of one base component by an interval also cannot split that component. Consequently

    c(A_k(f*q)) ≤ c(A_{k−j_0}(f)), and C(f*q) ≤ C(f).

If the quasiconvex child has no sublevel below M all new sublevels are empty. In particular the series composition of two quasiconvex responses is quasiconvex (every nonempty new sublevel has at most one component).

**General series.** Write A_i and B_j for both sublevel families. The integer Minkowski sum of any two intervals is one interval. Therefore

    c(A_k(f_1*f_2)) ≤ sum_{i+j=k} c(A_i)c(B_j).

All indices are nonnegative. Summing over k<M gives

    C(f_1*f_2) ≤ C(f_1) C(f_2).

This inequality uses budget convolution; it does not require the individual offers to be disjoint.

The first two operations can only add or preserve the coarea count, whereas a series join of two nonquasiconvex profiles can multiply it.

## 3. Exact complexity from measured mixed-series count

Assume all original edge responses are quasiconvex and have finite constant-cost piece lists. During exact computation, call a series node bad if neither of its two computed capped child profiles has interval sublevels. This is mechanically testable from the piece lists: every sublevel is an interval exactly when the cost sequence through the hard interval is nonincreasing and then nondecreasing (possibly with a flat minimum). The all-cap profile is also quasiconvex. Let m_H be the number of original edges in H and b_H the number of bad series nodes in its supplied decomposition subtree.

For every H,

    C(F_H) ≤ (m_H M)^(b_H+1).

Proof by induction. A leaf has at most M nonempty budget levels each with one component, so C≤M. A nonbad series node has C≤C of one child, and the right-hand side only increases. A parallel node has C≤C_1+C_2; for p=b_H+1≥b_i+1, the induction bounds are at most (m_i M)^p. Since a,b≥0 and integer p≥1, a^p+b^p≤(a+b)^p. At a bad series node b_H=b_1+b_2+1; the product bound has exponent (b_1+1)+(b_2+1)=b_H+1, with each child size bounded by m_H. This proves the claim.

Thus every profile has at most 2(m M)^(b+1)+1 constant runs, where b is the total measured bad count. The direct interval sweep at each series node uses at most the product of its child run counts plus endpoints, and parallel uses their sum. One may impose a predetermined run cap and return UNKNOWN before a larger computation; otherwise this is an exact algorithm polynomial in input size for constant b and polynomial numerical M. With M=1+W it is pseudopolynomial for arbitrary binary-encoded weights, not a bit-polynomial theorem for such weights. It is polynomial for unit weights when b is bounded. Without a favorable b bound, a direct measured piece-count cap is still a valid conditional exact algorithm, not a proof that the cap always succeeds.

A convenient scale-independent sufficient count is obtained from the supplied decomposition alone: mark every series join for which neither child subtree is formed only by series joins of original quasiconvex edges. Every unmarked series node has a quasiconvex child for any monotone rescaling of the original costs, since quasiconvexity survives monotone rescaling and series-only composition. This structural count may overestimate the actual bad-series count, but gives a uniform bound on it.

## 4. FPTAS under a uniform bounded bad-series count

Original costs are nonnegative integers given by finite pieces, and original hard domains are feasible. A fixed number b bounding all bad-series counts under the following monotone capped rescalings is sufficient (the scale-independent structural count above is one verifiable way to ensure this). Each original edge cost can be replaced by its threshold of being nonzero and the sum capped at 1. Exact below-cap response computation tests whether optimum zero is achievable. If yes, backfill exact zero. Otherwise OPT≥1.

For powers-of-two guesses G through the total maximum cost W, use a rational 0<ε<1 and K=εG/m, with m the number of original edges. Replace each edge cost c by

    c' = min(U, floor(c/K)),  U=floor(2G/K)+1.

Run the exact capped integer response solver at cap U, querying the required terminal difference (or minimize over it if free). Any backfilled result below U has no individually capped selected entry, hence its original cost is strictly less than K times its scaled sum plus mK. For the correct guess G≤OPT<2G, an exact optimal original word has scaled sum ≤floor(OPT/K)<U, so the scaled optimum is below U. The original cost of the backfilled scaled minimizer is

    < K OPT_scaled + mK ≤ OPT + εG ≤ (1+ε)OPT.

Return the best actual original-cost feasible word over all guesses. The number of guesses is polynomial in input bits; U=O(m/ε); each original monotone rescaling preserves nested interval sublevels. This gives a bit-polynomial FPTAS for the stated uniformly bounded bad-series class. It does not assert that actual bad-series count for one unscaled response remains bounded after scaling. If that extra uniform bound is absent, the guarantee is conditional on completing the scaled response computations. The zero test is included to avoid a relative approximation statement at OPT=0.

## 5. Strict simple TTSP unit-cost counterexample

For positive integers a_1,...,a_n, take n stages in series. Stage i is two parallel edges with hard increment [0,a_i]. The first has desired singleton {0}, the second desired singleton {a_i}; both are original unit-window cost 0 at their desired singleton and 1 otherwise. To make the graph simple, replace each parallel edge by a distinct two-edge s_i→p_i→s_{i+1} or s_i→q_i→s_{i+1} path: first edge has its original increment/cost, second edge hard [0,0] cost 0. All internal vertices are distinct. These are simple TTSP diamonds, and every original edge response is quasiconvex with constant-size piece list.

The exact local stage cost is

    F_i(d)=1 if d∈{0,a_i}, 2 if 0<d<a_i,

on its hard interval. Its minimum is 1. The whole series response has minimum n and for a specified total integer terminal difference T∈[0,sum a_i],

    F(T)=n  iff  T=sum_{i∈S} a_i for some subset S⊂{1,...,n}.

Indeed cost n requires every stage to attain its minimum, forcing its increment to an endpoint. Conversely those endpoint choices satisfy all hard intervals and attain cost n. For a non-subset sum with feasible T the optimum is at least n+1. This is an exact covering of an ordinary subset-sum decision instance with unit edge weights and binary-encoded coordinate ranges. In particular, a general FPTAS for this unrestricted TTSP class would imply a polynomial subset-sum algorithm by using ε<1/n and testing the integer objective. The exact mathematical reduction (not an unconditional complexity lower bound) is the scope here.

For an explicit exponential interval obstruction, choose a_i=2·3^(i−1). All 2^n subset sums are distinct by ternary representation, and any two differ by at least 2. At the minimum budget n, the terminal sublevel therefore consists of exactly 2^n isolated integers. Every exact constant-run representation has exponentially many runs, and C≥2^n for any M>n. The physical graph has O(n) edges/vertices and polynomial bit description (O(n²) bits for all these endpoints). This rules out polynomial in graph size and numerical edge cost total for unrestricted TTSP interval-response piece counts. It does not rule out other compressed symbolic representations or algorithms on subclasses.

Each stage introduces a nonquasiconvex response via a parallel join, and general series joins can combine independent wells. This distinguishes the obstruction from the convex/quasiconvex tree recurrence: the latter never needs to convolve two arbitrary multiwell responses. The conditional theorem of Sections 2–4 captures that distinction exactly. Low feedback-vertex number alone is not asserted false by this construction: the series of diamonds has growing feedback-vertex number. No claims about any external application are intended.
