# Critical partial rook dominance implies injective dominating canonical-bucket transport

## 1. Statement and exact order

Let F and F' be finite partial matchings on a common input/output score grid, each arc (u,v) representing the closed wedge {input≤u,output≥v}. Use row indices in decreasing input order, column indices in increasing output order. Then the cumulative wedge count is exactly the upper-left prefix count H(i,j) of the 0/1 rook matrix. Assume H≥H' at every threshold. In particular this holds for two true unit chain tables of nested actual stocks by chain monotonicity and the critical arc decomposition.

Fix an arbitrary opposite-role partial matching G in the three-score zero-sum model. For each compatible pair in F'×G, there is an injectively assigned compatible pair in F×G whose canonical missing-role rectangle CONTAINS the old rectangle. This holds also when the changing role is the other one of the two supplying roles. Therefore under enlargement of either/both supplying actual stock subsets, all old canonical buckets can be transported injectively with their entire eligible root sets, hence any existing proper chain assignment remains valid. The new enlarged buckets may have additional unused colors. No claim is made that an extra new root can always be inserted; this is a supply-transport theorem.

## 2. Self-contained padded rook dominance decomposition

Pad the real input and output axes with dummy rows/columns, placing all real rows and columns first in the prefix order (the dummy rows thus have smaller input scores and dummy columns larger output scores than all real ones if numerical values are wanted). For a rectangular real grid one may first add unused rows or columns to make a common n×n real square; this does not alter the prefix domination. Given a partial matching with g real rooks, k=n−g:

- keep its g entries;
- assign unmatched real rows in increasing row-index order to the first k dummy columns;
- assign unmatched real columns in increasing column-index order to the first k dummy rows;
- match the remaining g dummy rows and columns in increasing order.

This is a permutation of 2n. Write its prefix count as H̃. In each extended block the count has an explicit formula:

    H̃(i,j)=H(i,j)                         (i,j≤n),
    H̃(i,n+t)=min(i,H(i,n)+t)              (i≤n),
    H̃(n+s,j)=min(j,H(n,j)+s)              (j≤n),
    H̃(n+s,n+t)=min(n+min(s,t),g+s+t).

The first two cross-block formulas follow by counting the unmatched real rows/columns in the respective prefixes. In the final formula, the contributions are g+min(k,t)+min(k,s)+min((s−k)_+,(t−k)_+), which simplify to the displayed minimum. Hence original rook prefix domination implies padded full-permutation prefix domination.

For completeness, let τ be the weaker padded permutation and σ the dominating target permutation. If they differ, choose their first differing row i. The prefix dominance at that row (all preceding rows agree) forces a=σ_i<τ_i=b. Choose the earliest k>i with τ_k∈[a,b); such a k exists because the target value a is present somewhere later in τ. Swap τ_i and τ_k. This is an inversion swap, so it increases prefix counts exactly by one on rows i,...,k−1 and columns τ_k,...,b−1, leaving all other prefixes unchanged. For a modified prefix row r and column j, the old τ has no value in [a,j] in rows i,...,r (by minimality of k, including τ_i=b outside that interval). The target σ has its value a there. All previous rows agree, and domination at column a−1 is known; adding the [a,j] count therefore proves R_σ(r,j)−R_τ(r,j)≥1. Thus the swap remains below the target domination bound. It strictly decreases the permutation lexicographically at the first differing row. Iterating terminates at σ (finite permutations), proving the exact order characterization in the direction needed here. This is an elementary proof of the familiar prefix/Bruhat swap mechanism; no external Bruhat theorem is assumed.

Project the entire sequence to real rooks only. Every nontrivial projected move is exactly one of:

1. addition of one real rook from a previously dummy pairing;
2. expansion of one real wedge, by moving its row earlier (larger u) or column earlier (smaller v);
3. switch of two real arcs with u_s<u_l,v_s<v_l from the crossed pair
   (u_s,v_s),(u_l,v_l)
   to the loose and tight pair
   (u_l,v_s),(u_s,v_l).

Indeed a padded inversion swap always exchanges a later column in an earlier row with an earlier column in a later row. With both rows and columns real this is case 3. With exactly one real column and both rows real it moves that rook to the earlier real row; with both columns real and only one real row it moves that rook to the earlier real column. With one real row and one real column it can only ADD a real rook, since real indices precede dummy indices. Other swaps are invisible to the real grid. This also handles empty and differently sized partial matchings. No dummy arc is ever used as a real geometric bucket: it is only a proof device for decomposing the real-grid order.

## 3. Every projected move admits direct geometric bucket domination

Rotate missing role to 0. Write role1 arc g=(u_g,v_g), role2 arc h=(u_h,v_h). Pair compatibility is v_g≤u_h, and its canonical rectangle (eligible roots a≥a*,c≤c*) has thresholds

    a*=max(v_h,−u_g−u_h), c*=min(u_g,−v_g−v_h).

All comparisons here use the actual zero-sum canonical cut theorem.

Adding an arc simply creates new possible buckets; map all previous buckets to themselves. Expanding a role1 or role2 arc cannot destroy any compatible pair, and its canonical a threshold can only decrease and c threshold can only increase. Directly rename its compatible pairs; all other pairs fixed.

For case 3 first suppose the changing arcs belong to role1 g. Fix any role2 h. Compatibility depends only on v_g. If neither old crossed arc is compatible, there is nothing to map. If only the smaller-v arc is compatible, the old loose successor arc (larger u with that same smaller v) dominates it, and the tight arc with larger v stays incompatible. If both old arcs are compatible, so are both new arcs. Denote by a_s≥a_l the thresholds from u_s,u_l (independent of v). The new loose rectangle has a_l and c_loose≥both previous c thresholds. The tight rectangle has a_s and c_tight=min of the two previous c thresholds, directly from the minima formula.

Crucially the entire rectangles can be matched by direct inclusion, not merely by rerouting chains. If a_s=a_l, assign the smaller-c previous rectangle to tight and the other to loose. If a_s>a_l, then necessarily −u_s−u_h>v_h. Since every compatible v≤u_h, this implies −v_h−v>u_s. Thus the crossed rectangle of smaller u, and the new tight rectangle at that u, BOTH have c=u_s and the same a_s. That previous rectangle maps identically to tight; the other maps to loose. This exhausts the cases.

Now suppose the changing arcs are role2 h, and fix g. Compatibility depends only on u_h. If just the larger-u previous arc is compatible, the loose new one with that same larger u and smaller v dominates it; if neither, ignore. If both compatible, the c thresholds c_s≥c_l depend only on v_s<v_l. The loose new one has c_s and its a is ≤both previous values; the tight new one has c_l and its a equals the maximum of the two previous values. If c_s=c_l, map the previous larger-a rectangle to tight, the other to loose. If c_s>c_l, necessarily −v_l−v_g<u_g, so −u_g−v_g<v_l. Every compatible u≥v_g therefore satisfies −u_g−u<v_l. Both the previous rectangle of larger v and the new tight rectangle have a=v_l and the identical c_l. Match those; map the other to loose.

For each fixed opposite arc the assignments above are injective on the at most two changing compatible buckets. Distinct opposite labels keep their pairs distinct. All unaffected pairs retain identity, while changed arc identities do not coincide with unaffected arcs (each intermediate is a matching). Thus every elementary move gives a global injective dominating map on bucket labels with no hidden multiplicities. Compose the finitely many maps from §2 to obtain the stated injection. Run the procedure for either supplying role then the other; both compositions preserve the same zero-sum missing-role score coordinates. Actual intermediate rook matrices need not themselves arise from one stock, but their explicit compatible pair cut formula and rectangle inclusions are still valid.

## 4. Related elementary ordinary-chain uncrossing

For context, the following more general geometric statement is independently true but not needed for the sharper direct canonical dominance proof. Let a1≤a2,c2≤c1. Two disjoint ordinary increasing chains fitting crossed rectangles (a≥a1,c≤c2) and (a≥a2,c≤c1) can be repartitioned into two ordinary chains fitting loose (a≥a1,c≤c1) and tight (a≥a2,c≤c2). Empty chains are allowed. When either bound equality holds a direct assignment suffices. Otherwise choose a finite large rectangle with bottom strictly below all c and right strictly above all a, extending each chain by nondecreasing NE polygonal segments from its lower-a bottom endpoint to its upper-c right endpoint. The two crossed boundary endpoint pairs alternate along the rectangle boundary. Such continuous paths meet (Jordan separation), and exchanging the suffixes at an intersection gives the loose and tight endpoint pairings, still NE nondecreasing. All original roots are retained once, even if one happens to be the intersection (assign that label to just one adjacent piece); distinct actual a,c coordinates make root-to-root comparisons strictly increasing. Empty paths can be any such monotone polygonal arcs. This proves the ordinary-chain version without requiring a pointwise rectangle inclusion map. Canonical cuts possess the stronger map of §3.

## 5. Independent finite controls

The native replay exhaustively enumerates all partial rook matchings in square dimension 1..4 and every ordered pair (44890 pairs, 12771 dominated pairs), verifies the padded prefix order and every intermediate swap's exact prefix domination, and checks the projected move type. It executes 59454 swaps, including 17835 invisible padded moves, 11973 real additions, 23520 expansions, 6126 two-arc switches.

For 802 actual integer zero-sum stocks and random proper/nonempty subsets, it first independently finds canonical bucket chain covers of the smaller stock in each of the three missing roles (2406 covers, 13536 assigned roots). It transforms both supplying real critical arc matchings into their corresponding actual larger-stock matchings, verifying full root coverage and chain eligibility after every elementary step. This gives 40898 role steps (30408 invisible,3430 additions,5924 single expansions,1136 switches), 21536 fixed-opposite-arc affected operations, 20485 explicit direct rectangle dominance checks, and 43304 full cover checks. There are 4585 incompatible/absent preceding pairs explicitly counted. Every two-chain assignment was transferable without tail exchange, agreeing with the new stronger theorem. The native has a general tail-swap fallback only as a separate chain sanity check; it is never needed in this bank. All conclusions are exact, independent of numerical optimization.

Dependencies: true unit critical-arc ranks and previous feasible triple and canonical-pair formula; canonical chain list conjecture remains open. This supply transport does not prove that new roots can always be added. Classical full permutation rank/Bruhat and NE path uncrossing ideas are rederived here for the exact co-point application.
