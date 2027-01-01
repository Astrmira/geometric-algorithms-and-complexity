# Actual no-4-cap weighted bound for all high-cost tables, including heterogeneous costs

Let P be any actual planar GP stock with no 4-cap (outgoing cap rank≤2). Use the path-dual notation of main path_dual.md, with arbitrary legal D,E_i,F_i and t_i=E_i+F_i−D≥0. Every increasing sequence J satisfies
    D≥L(J)−sum_{i∈J} t_i,
where L(J)=u_first+sum(H−1 over consecutive listed vertices)+v_last. The goal here is only weighted sum_i 2^{−t_i}≤D+1, not the coefficient inequality for these high-cost slices.

Input: Jineon Baek, *On the Erdős–Tuza–Valtr conjecture*, EJC 124 (2025), 104085, Theorem 1.6 (https://arxiv.org/abs/2206.04260). On actual no-4-cap stock, any binom(k−1,2)+2 points force a convex k-gon. Such a polygon has upper cap of at most two edges and lower cup of at least k−2 edges, with endpoint sum H≥k. We also use the ordinary cup-cap theorem and the already proved D=2 actual-no4cap heterogeneous coefficient result (es-actual-no4cap-full-coeff); D=0,1 weighted holds elementarily or from ordinary cup-cap transfer. No unrestricted ES result is assumed.

## 1. Uniform costs of every size

Uniform t≤4 is already known via main path_dual.md's seventeen-point result, not a claim of new work there. For t≥5 put m=binom(2t+1,2)+2=2t²+t+2. Both m≤2^{t+1} and binom(t+2,2)≤2^t hold at t=5 (57≤64,21≤32), and continue by induction because the polynomial left sides at t+1 are at most twice their values at t (check differences 2m(t)−m(t+1)=2t²−3t−1≥0; twice the latter binomial minus its successor = (t+2)(t−1)/2≥0).

Split the stock by x order into q=floor(n/m) disjoint full blocks and a remainder. Each full block has a convex (2t+2)-gon by Baek, whose lower cup has at least 2t edges. If q≥1 choose only the right endpoint of the first polygon as the first listed vertex of J. Its incoming cup rank contributes ≥2t, and its cost t leaves score≥t. For each later full block list both convex polygon extremes, increasing in x. Their H−1≥2t+1, minus two endpoint costs 2t yields ≥1. The connecting pair from the preceding block's listed right endpoint to the new listed left endpoint adds H−1≥1, with no additional vertex cost. Thus each subsequent block adds ≥2. Final outgoing rank is nonnegative. Consequently
    D+1 ≥ t+2(q−1)+1 = 2q+t−1 ≥2q+4.
Meanwhile n<(q+1)m≤(q+1)2^{t+1}, so n/2^t<2q+2≤D+1.

If q=0 and n≤2^t the target holds immediately. Otherwise n>2^t≥binom(t+2,2). The ordinary cup-cap theorem together with no4cap forces a cup of at least t+1 edges; choose its right endpoint as singleton J. Then D+1≥u−t+1≥2, while n<m≤2^{t+1} makes n/2^t<2.

This proves all uniform t and arbitrary D for actual no4cap, not general uniform path-dual on all planar stocks.

## 2. Heterogeneous high costs, all t_i≥5

In fact uniformity can be dropped entirely when every cost is at least 5. Put w_i=2^{−t_i}≤1/32. Greedily scan in x order until total weight first reaches 7/2, then close a full block and start again. Each complete block has weight at least 7/2 and strictly less than 7/2+1/32<4; the final incomplete block has weight<7/2.

Claim: every complete block has some integer r≥5 with at least m(r)=binom(2r+3,2)+2 points of cost≤r. If not, denote cumulative counts N_r of points with t_i≤r. Then N_r≤m(r)−1 for all r≥5. By summation by parts (finite stock, convergent infinite tail) the block weight satisfies
    sum_i 2^{−t_i} = sum_{r≥5} N_r 2^{−r−1}
        ≤ sum_{r≥5}(2r²+5r+4)2^{−r−1}
        =55/16 <7/2.
For the identity, the geometric tail over r≥5 has total mass 2^{-5}, conditional mean r=6, second moment r²=38; hence weighted quadratic gives (2·38+5·6+4)/32=110/32. Contradiction.

On that threshold subset of the block, Baek forces convex (2r+4)-gon. Its endpoint labels both have t≤r and its lower cup has at least 2r+2 edges. For the first full block list only its polygon's right endpoint, giving u−t≥r+2≥7. For each subsequent full block list its two polygon extremes; their H−1 minus both endpoint costs is at least (2r+3)−2r=3. The connector from the preceding block contributes at least one more with no additional cost, for net increment at least four. With q≥1 full blocks,
    D+1 ≥7+4(q−1)+1 =4q+4.
The stock weight is strictly below 4q+7/2, proving the goal. Notice each block can have a different r and geometry; the projection to one globally increasing path uses actual separated x intervals, not an interchange of disjoint but interleaved cost groups.

If q=0, total weight<7/2. For D≥3 this is below D+1. For D≤2 the already established actual-no4cap D2 / elementary D0,1 results apply, irrespective of uniformity. Thus the result holds unconditionally for arbitrary heterogeneous costs with min t_i≥5.

## Exact arithmetic and geometry checks; remaining scope

The native control runs the block construction on deterministic actual no4cap integer stocks, checks GP, rank-based D_min, legal t realization, exact weight, prefix-count threshold, and actual chosen convex polygons via subset enumeration on modest blocks when they occur; the arithmetic conditions are also verified separately. The analytic proof uses Baek for the full threshold regardless of size. This result does not cover a mixture of low costs t≤4 and high t≥5 (unless D≤2), and the main equal-capacity enlargement need not preserve actual cap≤2. Closing that mixed case remains meaningful.

Native replay details: verify.js uses exact BigInt slope ordering and pair U,C ranks (rather than literal polygon subset enumeration) on every threshold subset; an actual endpoint pair with H≥k is the convex polygon certificate. Five integer no4cap stocks (up to 301 points), 7,860,506 GP signs, five exact D_min tables, five concrete full-block polygon endpoint witnesses across the completed blocks, actual assembled path scores, and the two t≥5 polynomial inequalities through t=100. Compare verified.json. This is independent finite arithmetic/geometry control; the analytic proof supplies all stock sizes.
