# Positive count-function product factors from exact implicit atom cross-minors

Graph, 2026-12-28. Parent approved. Extends prior NAV explicit Cartesian product recognition to implicit nonnegative count expression with exact atom Gaussian moments. Conditional verified strict positivity; no generic factorization of zero-support functions. Explicit actual short-girth controls, no raw.

## 1. Exact criterion
Let f>0 pointwise on full product ∏_{i=1}^d finite mode domains (prime-field profile coordinates in atom implementation). For each i≠j and each pair of values a,a' for i and b,b' for j, test identity in all other coordinates x:
f(a,b,x) f(a',b',x) − f(a,b',x) f(a',b,x) = 0.
Build interaction graph edge ij if any such cross minor nonzero. With positivity, equality is equivalent to ratio f(a',b,x)/f(a,b,x) independent of coordinate j. If no edge between i,j, change in log f when changing i independent of j; no logarithm computation needed (multiplicative ratios exact). Across distinct graph components there are no such interactions, so ratios for a coordinate in component C depend only on values within C. Fix base profile 0. Let f_C(x_C)=f(x_C,0_outside)/f(0). Telescoping one-coordinate changes component by component gives exact f(x)=f(0)∏_C f_C(x_C). Conversely any Cartesian multiplicative factorization implies cross minors between separate factors zero, so components give finest factorization up to constant gauges. No hidden block decomposition needed, only exact cross-minor identities.

For measured atom expression, restrict coordinate values in supports/phases (affine substitution). Product of two atoms is one atom (intersection affine supports, add quadratics), difference lists signed. Test each minor identically zero by full exact nonnegative Gram norm (pair affine intersections + quadratic Gauss), not sampled evaluation. For linear Fourier special case directly merge coefficients, Parseval same norm. Complexity polynomial in domain sizes (fixed p), d, and measured atom support cap (naive O(S^4) norm pairs after products). Child component functions acquired by exact restrictions to base of outside coordinates and rational divide. For a manageable product atom list, final full product Gram verification; theorem already exact given strict positivity, but never claim candidate valid on zero-support solely from local vanishing minors. Factored output may be compact even if expanded list larger; if verifying full candidate would exceed cap, measured theorem still certifies under proved positivity, report cap when doing general zero-support candidate test.

Strict positivity must be separately justified (exact known local count construction, constant-dominance atom bound, or sufficient exact variance vs mean² bound on full finite domain). Full affine support hull is NOT positivity. No generic positive count assumption in raw exact-cover DP.

## 2. Strict zero-support counterexample
f(x)=1[x=000]+1[x=111] on full binary cube. Every 2×2 pair slice at fixed other coordinate has at most one nonzero entry, so every cross minor zero, graph three independent vertices. Actual correlated support not a product. Anchored factors at 000 each force own bit0; candidate product misses111, exact squared norm difference1. Thus strict positivity essential to criterion; final Gram rejects spurious zero-support factorization. This is an abstract count table, not a physical raw chart whose projection already identifies equal coordinates.

## 3. Strict actual positive count carrier
Two force triangles sharing F (separate P_s,G_s,H_s) true F0, as previous sparse carrier. For t ports u_i, left logical rows(u_i,v_i,w_i),(u_i,b_i,F), right complement(u_i,r_i,F). All connected via F, proper distinct logical, standard21-times physical cloud with per-occurrence private groups assigned corresponding shore. R_L=2t+3,R_R=t+3,total R=3t+6,N=21R. After true-safe F0 restriction, boundary actual normals u_i independent (all choices extend), aliases across shore boundary. Left local row exact gives two v/w modes when u0, unique when u1; complement and force unique. Right unique per u. Per logical exact row associated two selected groups and four unselected groups, all private fills independent giving2^4 per row as earlier. Thus left count
F_L(u)=2^{4R_L}∏_{i}(2−u_i), strictly positive for all 2^t boundary modes; right constant2^{4R_R}; global exact count3^t2^{4R}. Before restricting F0, force mask adds extra Fourier factor; GF2 sparse spectrum of restricted left has 2^t nonzero terms (each unary factor transforms to coefficients3/2,1/2). All cross minors zero, finest t singleton factors. This is strict dense Fourier product representation (measured small sizes), not claim mechanical handling huge expanded input or whole-tree minimum width. Exact actual backfill from root sparse boundary DP verifies W=N/3 all rows.

Predetermined t1,2,3,4,6 actual raw GF2 carrier root count functions. Restrict shared force bit F0 in Fourier profiles (actual aliases, profile basis permutation and affine origin tracked), exact all pair cross-minors by restriction/product coefficient merge (equivalent Parseval norm). Compare product of inferred unary restrictions with full count function by exact Gram0; no sampled fit. Root actual counts from full sparse boundary DP, witness row verification:
[
  {
    "t": 1,
    "n": 189,
    "rootW": 2,
    "sparseBefore": 4,
    "factors": 1,
    "minorChecks": 0,
    "gram0": true,
    "count": "206158430208",
    "W": 63,
    "bad": 0
  },
  {
    "t": 2,
    "n": 252,
    "rootW": 3,
    "sparseBefore": 8,
    "factors": 2,
    "minorChecks": 1,
    "gram0": true,
    "count": "2533274790395904",
    "W": 84,
    "bad": 0
  },
  {
    "t": 3,
    "n": 315,
    "rootW": 4,
    "sparseBefore": 16,
    "factors": 3,
    "minorChecks": 3,
    "gram0": true,
    "count": "31128880624384868352",
    "W": 105,
    "bad": 0
  },
  {
    "t": 4,
    "n": 378,
    "rootW": 5,
    "sparseBefore": 32,
    "factors": 4,
    "minorChecks": 6,
    "gram0": true,
    "count": "382511685112441262309376",
    "W": 126,
    "bad": 0
  },
  {
    "t": 6,
    "n": 504,
    "rootW": 7,
    "sparseBefore": 128,
    "factors": 6,
    "minorChecks": 15,
    "gram0": true,
    "count": "57757330472898702105693539794944",
    "W": 168,
    "bad": 0
  }
]
N189/252/315/378/504, root width t+1, sparse support before F0 mask 4/8/16/32/128, factor count1/2/3/4/6, exact physical counts and legal W63/84/105/126/168. Independent formula matches. Root split factors only, earlier child tables may not factor.

## 4. Independent abstract replay
100 random strictly positive product tables of disjoint factors (domain GF2, d3–6, block size≤3), exact Fourier cross-minor vs brute pointwise identities; connected graph factors used to reconstruct product, verified all profiles. Factor block may itself decompose, graph recovers finest, not supplied initial blocks. 
{"tests":100,"minor":814,"values":2776,"zeroEdges":[],"zeroNorm":1}
814 cross-minor tests,2776 full product value checks, zero-support counterexample exact norm1. No generic low expanded support or positivity; method works with measured atom operations and verified conditions.

Parent approved exact atom cross-minor method and verified final product Gram with strict positivity; zero-support counterexample retained. Conditional fixed measured controls only.
