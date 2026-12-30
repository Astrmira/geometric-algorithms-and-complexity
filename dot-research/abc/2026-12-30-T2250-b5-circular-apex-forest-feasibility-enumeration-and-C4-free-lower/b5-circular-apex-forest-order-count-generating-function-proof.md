# Exact enumeration of realizable circular apex-forest demands

Fix Z followed by m distinct labeled old sites in their prescribed linear order, and vary the simple forest F on those m old labels (apex Z is adjacent to every vertex). Two different forest edge sets count separately; do not quotient rotations, graph isomorphism or path reversals. In the actual signed-pole one-disk model, the number f_m admitting a realization is

             f_0=1,     f_1=1,     f_m=2*3^(m-2) for m>=2.

The generating function of connected admissible tree blocks is

             C(x)= x(1-x)/(1-2x-x^2).

The proof uses the exact geometric leaf-interval/caterpillar order classification of b5-circular-apex-forest-order-feasibility-proof.md. It does not enumerate actual hidden networks.

## 1. Unique interval decomposition

Every nontrivial tree component occupies one consecutive interval in the prescribed list, and isolated vertices count as one-site components with no edge. Thus an admissible forest is exactly an ordered sequence of independently admissible **connected** blocks, including the empty sequence at m=0. There is no freedom to interleave components. Once the sizes of the ordered blocks are given and their internal labeled relative orders specified, their old labels are forced to be the corresponding intervals of the fixed list. If c_m is the number of admissible connected tree blocks on m specified ordered roots, with ordinary generating function C(x)=sum_(m>=1)c_m x^m, the forest generating function is therefore

                        F(x)=1/(1-C(x)).

We count connected blocks next. The isolated singleton has c_1=1, and the two-vertex single edge has c_2=1. These are exactly the cases with no nonleaf spine, and contribute x+x^2.

For any connected admissible block on at least three roots, its nonleaf vertices are uniquely identified by the edge set. They are the caterpillar spine and occur in their linear rim order as S_1,...,S_h, h>=1. There is no independent choice of a reversal or relabeling to multiply counts: S_1 always means the first nonleaf in the given ordered block, and the old labels are fixed by the positions. There are h+1 gaps for leaf roots, from before S_1 through after S_h. Exterior leaves all attach to the incident extreme spine vertex. Each internal gap is either empty or consists of a positive number of leaves all attached to exactly one of its two bounding spine nodes. Given all gap counts and choices of bounding parent for every nonempty gap, the old positions of the spine are determined, and each leaf's unique edge and every consecutive spine edge are determined. Conversely the actual edge set determines those same data uniquely.

The requirement that every declared spine vertex really be a nonleaf is crucial for not counting a tree more than once under different purported spines.

## 2. One nonleaf (h=1): stars

With one spine vertex, all other roots are its leaves, split into any numbers to its left and right. The degree of the spine vertex must be at least two; it has no spine-edge neighbor. This rules out total of zero leaves (one choice) or one leaf (two choices). Its contribution is

             C_1(x)= x[(1-x)^(-2)-1-2x].

This includes every star on at least three ordered roots exactly once; the position of its center is determined by the left leaf count, and the center is unique.

## 3. Two nonleaves (h=2)

There are two exterior gaps and a single internal gap. The two declared spine vertices have only one spine edge each, so each independently must have at least one attached leaf. Distinguish three mutually exclusive cases:

- Internal gap empty: both exterior gaps must be positive. Weight (x/(1-x))^2.
- Internal gap nonempty and all its leaves attach to S_1: the left exterior gap is arbitrary, the right exterior gap must be positive, and the internal gap is positive. Weight x^2/(1-x)^3.
- Internal gap nonempty and all its leaves attach to S_2: symmetric, same weight.

Multiplying by the weight x^2 for the two spine vertices gives

             C_2(x)=x^2[x^2/(1-x)^2+2x^2/(1-x)^3].

An empty internal gap has no parent choice, so it is counted once, not twice. The endpoint constraints are both present; the formulas do not count any spine endpoint of degree one.

## 4. Spines h>=3

Internal spine vertices already have two spine neighbors, so their nonleaf condition is automatic. The left and right endpoint constraints now involve disjoint gap variables: the left endpoint controls the exterior gap before S_1 and the internal gap S_1..S_2; the right endpoint controls the analogous last two gaps. For either endpoint (say the left), the allowed cases are:

- Its internal gap is empty, so its exterior gap must be positive: x/(1-x).
- Its internal gap is positive and attaches to this endpoint, so its exterior gap may be empty: x/(1-x)^2.
- Its internal gap is positive and attaches to the *next* spine node, so its exterior gap must be positive: x^2/(1-x)^2.

Thus each endpoint factor is

             x/(1-x) + x/(1-x)^2 + x^2/(1-x)^2
                      = 2x/(1-x)^2.

There remain h-3 internal gaps not adjacent to a spine endpoint. Each is either empty (weight one), or positive and assigned one of its two parents (weight 2x/(1-x)). Its factor is (1+x)/(1-x). This accounts for all gaps exactly once, including h=3 where there are no such middle gaps. The h spine vertices themselves contribute x^h. Summing over h>=3,

             C_(>=3)(x)
                = sum_(h>=3) x^h [2x/(1-x)^2]^2
                                      [(1+x)/(1-x)]^(h-3)
                = 4x^5 / [(1-x)^3 (1-2x-x^2)].

Every gap assignment counted obeys the prior necessary and sufficient geometric condition. The endpoint factors force both declared end vertices to have at least one leaf, so the declared spine is exactly the original nonleaf set, without any ambiguity with shorter or longer spines.

## 5. Simplification and coefficients

Add the two no-spine cases and the three disjoint spine contributions:

 C(x)= x+x^2
      + x[(1-x)^(-2)-1-2x]
      + x^4/(1-x)^2 + 2x^4/(1-x)^3
      + 4x^5/[(1-x)^3(1-2x-x^2)]
     = x(1-x)/(1-2x-x^2).

In particular c_1=c_2=1 and c_m=2c_(m-1)+c_(m-2) for m>=3 (connected counts 1,1,3,7,17,41,...). The ordered forest sequence gives

 F(x)= 1/(1-C(x))
     = (1-2x-x^2)/(1-3x)
     = 1+x+2x^2/(1-3x).

Hence f_0=f_1=1 and f_m=2*3^(m-2) for m>=2 as claimed. The fixed-old-order feasibility replay enumerated all 3271 labeled forest edge sets through m=6 (including m=1), finding exactly 1,2,6,18,54,162 admissible stocks. It also constructed their actual planar signed realizations. Those are independent low-size controls; the full count is the analytic consequence of the unique spine gap decomposition and contiguous components, not extrapolation from these counts.
