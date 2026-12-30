# All-row reinsertion in mandatory-basis ghost cuts: exact full objective from measured score width, no paid-union bound

2026-12-28. Graph with C4. Extends C4 mandatory basis ghost paid normal-cut SFM and canonical lattice placement. Distinct exact solver corollary: if nonzero paid group rank/price bounded, simultaneously place free groups and charge THEIR LOCAL rank growth, rather than deleting their global union. Measured integer score width only, no generic low width or NP inclusion.

## 1. Canonical placements satisfy every nonpaid cut, even for globally paid groups

Use C4 actual represented subspace owner groups E_i spanning V, additional distinct unpayable basis ghosts B, integer rank multiplier a>0 and prices p_i>=0. For each terminal subset S⊆B, choose unique coordinatewise least optimal pair A_S⊆C_S with A_S∩B=C_S∩B=S for oracle
  F(S)=min a(dim(span A ∩ span(G minus C)))+p(C minus A).
Here G=owner IDs plus ghosts, and both retained shore spans together span V by basis ghosts. This is equivalent to rank sum minus dim V, exact symmetric submodular by C4 proof. Its least minimizers obey monotonic nesting and disjointness:
  S⊆T => A_S⊆A_T, C_S⊆C_T;
  S∩T=empty => A_S∩C_T=C_S∩A_T=empty.
These properties follow from lattice meet/join minimizers and complementary shore-swap greatest as prior independently audited.

Given any verified subcubic terminal tree, root it internally (or subdivide an edge). For every downward edge let S be descendant terminals, compute its least pair. For ANY owner i, including those free/paid on some cuts, classify on this edge:
- forced left if i∈A_S;
- forced right if i∉C_S;
- free if i∈C_S minus A_S (previously called paid at this edge).
All forced-left edges for a fixed i are ancestor-closed among downward edges by nesting (a descendant forced-left implies every ancestor forced-left), and form a chain: two incomparable edges have disjoint descendant terminal sets, and both forced-left would contradict A_S∩C_T=empty with A_T⊆C_T. Thus either none or there is unique deepest forced-left edge. Place i at root if none, otherwise at child endpoint of that deepest edge. This is exact simultaneous placement of EVERY owner, whether or not it was free somewhere. It obeys each forced-left edge by ancestor-chain property. For a forced-right edge, if placement lay in its child subtree then deepest forced-left would be that edge or its descendant (root placement never lies below a downward edge); nesting would imply i∈A_S⊆C_S, contradiction. Hence forced-right constraints also all satisfied. Free edges may receive either placement outcome. Ghost terminal b placed at its own leaf as before; its forced side at every cut already specified. No owner duplicated or deleted.

## 2. Edge-local rank reinsertion bound

For a downward edge S let witness retained shores A_S and G minus C_S span L,R. Actual full placement shores contain these same retained groups on their assigned side by section1, plus each free group from C_S minus A_S assigned to exactly one side. Adding a group E_i to one span increases its rank by at most dim E_i. Both old and new pairs of shore spans together span the full V because all unpayable basis ghosts survive. Thus actual full adhesion dimension satisfies
  lambda_full(e)=rank(left_full)+rank(right_full)-dim V
      <= dim(L∩R)+sum_{i∈C_S minus A_S} dim E_i.
Suppose every nonzero owner group has positive price (zero-rank groups may have zero price), and define
  beta=max(1/a, max_{i:dim E_i>0} (dim E_i)/p_i),
with empty second maximum0. Nonnegative prices and rank then give
  lambda_full(e) <= beta [a dim(L∩R) + p(C_S minus A_S)]
                 = beta F(S).
If some positive-rank group has zero price no such finite ratio generally; do not infer width. For actual physical row factor groups rank<=2 and integer p_i>=1 on nonzero rank, a>=1, beta<=2. Hence terminal score width k yields actual FULL-bank adhesion width <=2k, despite potentially huge global union of free/paid groups. This is distinct from earlier paid deletion theorem: all original groups are retained, edge-local rank increase is charged by local integer price, not physical defect. For prices rational scaled to integers, both width parameter and beta after scaling matter; no arbitrary tiny-price polynomial claim. Group rank-zero factors contribute no span and are included as constants regardless of price.

One may choose a=1 and all nonzero row group prices p_i=1 (or multiplicity weights when desired). Small score width condition still nontrivial; if all prices0 one could drop all groups at every edge, so positivity essential. This is a measured sufficient exact-width criterion, not universal favorable terminal decomposition. It also does not claim score optimum hidden comparator for any new cost model.

## 3. Exact full actual odd-objective tree DP

Because every owner placed, apply C4 local bag theorem directly to FULL shore spans. At vertex v, local owner span M_v plus its terminal ghost (if any) B_v; incident branch spans U_i. By exact original basis decomposition of any m∈M_v, its branch components lie in each U_i and in opposite shore (rearrange), hence in W_i=actual edge intersection. Thus J_v=B_v+sum_i W_i contains M_v, rank <=3 w+1 for w=max lambda_full. Bag-shore spans equal true full shore spans (each included edge W_f lies within that shore; all its assigned owners/ghosts contained in their bags). Therefore intersections precisely W_e. Enumerate actual GF2 linear functionals on J_v and match on W_e; exact gluing by inclusion-exclusion of linear sums yields one global functional on V. This is the same previously audited tree DP; now it includes ALL owner groups and their costs, no omission. Rank-zero groups assigned local constant cost even if price0. Basis ghost imposes no physical row cost.

For actual target-covering affine odd chart, each original physical row defect is count-three indicator on an actual span rank<=2 with given affine offsets. Group equal/local spans if desired but retain each actual row owner count exactly once and store complete local table. Use DP to minimize TOTAL Q3 over full chart (constants included), Gaussian extend functional to irrelevant normal complement if V smaller than ambient. Backfill every actual material bit and verify every original physical row, parity and weight. Exact YES iff min Q3=0, because true exact targets survive and odd chart all rows count1/3. If min>0, exact target absent, no need small paid physical union or legal near conversion. This exact chart decision is distinct from arbitrary legal nonodd objective minimization.

## 4. Width acquisition, measured complexity and caveats

If supplied terminal tree has verified score cap k, compute its exact least witnesses by submodular oracle, place all owners as section1 and verify actual edge ranks. DP cost 2^{O(beta k)} poly. For automatic acquisition one may use prior Korhonen-Oum exact integer connectivity branchwidth theorem, time 2^{O(k²)} poly oracle cost, or Oum-Seymour approximate Theorem5.3 as stated in same primary paper: if optimum<=k, output width <=3k+c<=4k where c=max singleton<=k, time 2^{O(k)}poly oracle cost. Singleton>k immediately structural failure. Exact score minimum unnecessary because exact all-row DP works on any returned measured bounded width. In GF2 row rank<=2, positive integer prices>=1, beta<=2; approximate acquisition followed by exact all-row DP is deterministic polynomial for measured k=O(log N), QP for k=O(log² N). No global paid union promise needed (unlike C4 original near-paid mode). If width cap search fails, structural method UNKNOWN, not Boolean NO.

C4 hidden retained-tree comparator bound a max(t,b)+p(P*) still supplies sufficient score width when its chosen basis ghost conditions hold; this corollary now can absorb per-cut free choices as rank increments even if union of such choices large. Positive integer per-edge prices may be more restrictive than small-price near paid mode; latter retains separate globally measured union and Lovasz budget methods. This result is not a general low branchwidth theorem or automatic favorable comparator. No NP inclusion.
