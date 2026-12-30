# B5: mandatory-long protected-region charge, polynomial tree lower and recursive refinement

## 1. Exact scope and input
We use the existing B5 actual signed matching-pair disk model, no old internal transit, no direct old-old comparison in the original realization, all old terminals on the circular rim. The demand is complete multipartite with k>=3 noncrossing color classes, each having at most two circular runs. The auxiliary proof may add actual direct boundary comparisons after taking representatives. This is not a statement about an abstract contact bank without physical planarity.

Let U be the split-chord region tree (one original edge for each color with two runs). At each original region vertex v, attach a cap leaf for every long unsplit color run in that region. The resulting full tree T has degrees d(v), B=sum(max(0,d(v)-2)), b=#original vertices d(v)>=3. An eligible leaf means an original region v of full degree one, with no cap; it is genuinely incident to an original split edge. Let H be the original edges corresponding to split colors with at least one long run, h=|H|. Let l be the number of eligible leaves, and l_0 the number of them whose incident split edge is NOT in H. In the isolated U case the terminology excludes degree-one original regions having only a cap. The old T2010 constructive upper is
    t <= k-1 + B + l_split,
where l_split counts long split runs (therefore h<=l_split<=2h). If every long split has exactly one long run, l_split=h.

We reuse the already proved T2120 actual good-cut localization, the one-protected-gap theorem (t>=k'-2 with exactly one protected repeated color) and the two-protected-gap theorem (t>=k'-1 for two disjoint protected repeated colors); k' always denotes the auxiliary number of colors. The new result is a stronger *necessary* charge, not a claim that all arbitrary demand prices have been solved.

## 2. Simultaneous mandatory-long and protected-leaf lower
For any true realization of paid slack s=t-(k-1), the actual bad split set D satisfies H subset D, |D|<=s. Localize along actual good split cuts. By the retained-bad-root refinement, for each component C of (V(U),D), keep both runs of each internal bad split color and its actual word bank. The local circular demand has k_C colors, t_C paid pairs, slack s_C=t_C-(k_C-1)>=0, and
    sum_C (k_C-1)=k-1, sum_C s_C=s.
Its full region tree T_C consists of C's original split edges, plus a cap leaf in place of each original good split cut incident to C, and the original cap leaves attached at its vertices. Every original vertex retains its full degree. Let B_C,b_C,l_C,l_{0,C} denote the sums of the corresponding original region-vertex weights in C; h_C=|H intersect E(C)|. Each external good cut yields a long unsplit local color, so q_C, the number of long unsplit groups, is the number of external good edges plus original cap leaves attached to C. Whenever the full tree has a genuine original split edge or at least two caps,
    q_C-2 = B_C-l_C.
This is the ordinary connected-subtree degree identity, including singleton regions with external good cuts. The isolated original region with zero or one cap is handled by slack zero.

We now prove the new charge
    s_C >= max(0, B_C-l_C+h_C+min(2,l_{0,C})).             (A)
For any nontrivial component, every eligible leaf inside C has its incident original split edge internal (else it would itself be a singleton component). Select up to two eligible leaves whose internal split edge is NOT mandatory. Keep both occurrences of each selected split color. Their two protected leaf gaps, if two selected, are disjoint and contain short ordinary colors; no original long unsplit cap or external good cut marker lies inside either gap. Each such split has singleton runs. Their distinct split colors cannot coincide unless U has just two vertices and the same edge joins its two leaves, a trivial B=q_C=h_C=0 case where (A) is zero. We retain one ordinary representative for every other short-run color; for every other split color choose one representative run (if it has a long run, retain two consecutive old roots of that run instead of one). For each of the q_C local long unsplit groups, retain two consecutive representatives. The selected protected colors are never mandatory, so this choice retains a consecutive original same-color pair for each of the h_C mandatory split colors, even when both their runs happened to be long (we only use one run). Removing the other occurrence of any such split cannot empty either retained protected gap: the latter is its own leaf region and no other split edge lies inside it. In particular every retained long pair is outside the protected gaps. Delete all other old roots; true hidden paths between retained roots survive, since old roots are never internal transit.

Now add an actual direct comparison in a thin boundary collar between each retained consecutive same-color pair, thereby splitting it into two singleton demand colors. These new direct comparisons are mutually noncrossing and do not enter either protected gap. Their only new demand is precisely the formerly same-color pair; all other selected words keep their exact hidden demand. The auxiliary demand therefore has k'=k_C+q_C+h_C colors, with at most two repeated colors, precisely the selected protected ones. If none selected, the unrestricted-direct clique lower gives t_C >= k'-3. If one selected, the one-protected-gap theorem gives t_C >= k'-2. If two selected, the two-protected-gap theorem gives t_C >= k'-1. These three inequalities yield s_C >= q_C+h_C-2 + number selected. Take up to two eligible nonmandatory leaves. The formula is automatic in the singleton eligible-leaf component (q_C=1,h_C=0): it gives zero without selecting any nonexistent internal split. If k' is below the respective auxiliary theorem's minimum, the target is nonpositive (the existence of the selected protected gaps ensures distinct ordinary gap colors; two different gaps ensure k'>=4); use basic nonnegative slack. This proves (A). No mandatory split is double-counted as both a long pair and a protected split.

Combine (A) with:
- s_C>=h_C (actual mandatory bad edges);
- the earlier two-protected-leaf local charge s_C>=max(0,B_C-l_C+min(2,l_C)), permitting mandatory leaves to be chosen as protected by retaining one root per run but not counting their own long copies;
- the all-size branching lower s_C>=F(B_C,b_C), F(B,b)=min(B,ceil((B+b+1)/2)) for B>0, and F(0,b)=0.

Define the local charge
    e(B,b,l,h,l0) = max{0,h,F(B,b), B-l+min(2,l), B-l+h+min(2,l0)}.        (B)
For all actual s, some allowable D obeys
    s >= max{|D|, sum_C e(B_C,b_C,l_C,h_C,l_{0,C})}.                     (C)
We use the maximum, not the sum, of independent necessary quantities within any one component. In particular the result remains valid for both-long-run split colors; the upper price need not match then.

## 3. A global three-leaf tree-distance test and exact high-degree families
Let e0=l-l0 be the number of eligible leaves incident to mandatory edges (count vertices, not colors; the two-region exceptional case does not affect any positive conclusion). Summing (A) gives
    s >= B+h-e0 - sum_C max(0,l_{0,C}-2).
If s<B+h-e0, at least one D-component contains three distinct nonmandatory eligible leaf vertices. Every original split edge in the minimal subtree connecting those three leaves belongs to D, since U is a tree. Consequently set
    L3 = min_{a,b,c distinct nonmandatory eligible leaves}
           (dist_U(a,b)+dist_U(a,c)+dist_U(b,c))/2,
with L3=+infinity when fewer than three exist. The expression is the exact number of edges of their connecting subtree (each such edge counted twice in the pairwise distance sum). Then
    s >= max(0, min(B+h-e0,L3)).                                  (D)
This holds without a degree cap or branch/mandatory separation assumption.

In particular, when every long split has one long run, e0=0 and L3>=B+h, the true minimum is exactly k-1+B+h by the T2010 upper. There are arbitrarily high-degree branch instances: take any r-arm split tree star, use arms of length at least max(2,ceil((r-2+h)/3)) and put h mandatory edges only in their non-leaf portions, each with one long run, with sufficient arm length to accommodate them. Each eligible leaf has a short color in its terminal region. Here B=r-2, L3 is the sum of the three shortest arm lengths, >=B+h. Thus the exact price holds even when mandatory edges start immediately beside the common branch, where prior separated-long-edge results do not apply. The compressed r-arm star with singleton runs is not solved by this test when r>=6: L3=3 and the earlier bound F(B,1) remains relevant. We do not infer equality for those compressed stars.

More generally, for any D-component with no mandatory eligible leaf and at most two eligible leaves, (A) already equals B_C+h_C. Thus the only ways the actual localization can save relative to that constructive charge are: a mandatory eligible leaf, or a single contracted component joins at least three nonmandatory eligible leaves. Root degree alone is no longer the only diagnostic.

## 4. Polynomial tree-state dynamic program for the one-pass lower
Define
    L_1(U,caps,H) = min_{D superset H} max(|D|, sum_C e(C)).
By (C), s>=L_1. This minimization over all D is a combinatorial lower certificate for actual physical geometry. It is NOT a solver for realizations.

Root U at any vertex. Assign to each original vertex the five nonnegative integer weights:
(max(0,d-2), [d>=3], [eligible leaf], number of mandatory edges assigned to this vertex, [eligible leaf with nonmandatory incident edge]).
Each mandatory edge is assigned to either one endpoint (the implementation uses the second endpoint of its input edge). Because admissible D must contain that edge, both endpoints always belong to the same final component, so the component sum counts each mandatory edge once.

For a rooted partial subtree, remember the open connected D-component meeting its root. A state is (w,d0,c), where w is the vector of five sums over that open component, d0 is the total number of selected split edges in the processed subtree (including closed components), and c is the least sum of e over its already closed components. Initialization at v has w=w(v), d0=c=0. While joining one child subtree, with states (w_A,d_A,c_A), (w_B,d_B,c_B), there are just two possibilities:
    contract/select its connecting edge:
         (w_A+w_B,d_A+d_B+1,c_A+c_B);
    cut (only if the connecting edge is not mandatory):
         (w_A,d_A+d_B,c_A+c_B+e(w_B)).
For identical (w,d0), keep the least c, retaining one attaining selection mask or backpointer. This dominance is exact: subsequent operations depend only on the open component weights and current contract count, and increasing a closed sum can never improve the final max. Each admissible edge selection is generated by exactly these local choices; no potentially better value is discarded by the dominance rule. At the root close its open component and take min max(d0,c+e(w)). This equals L_1 exactly.

If N is the number of original vertices plus all caps, every coordinate of w and d0 is O(N) (total degree O(N)); at most O(N^6) distinct states per partial tree. Combining two tables naively costs O(N^12) arithmetic operations and there are O(N) tree edges, so the crude time bound is O(N^13), space O(N^7) for retaining all tables/backpointers. It is a sparse state recurrence, much faster on the tested trees. Selection masks use O(N) bits, hence bit complexity stays polynomial. This is not asserted optimal. The one-pass lower is fully determined by the geometric region tree, cap multiplicities, and mandatory edges, with no LLM or physical-layout search.

## 5. Recursive application is strictly stronger in some stocks
The above DP uses only base charge e at each final component. But every actual localized stock described in Section 2 is itself a smaller valid no-direct circular multipartite geometry stock with full region tree T_C. Its original split edges are E(C); its cap multiplicities at each vertex equal the original cap count plus the number of incident cut edges. Its mandatory set is H intersect E(C), because retained bad split runs are kept and good boundary markers are unsplit. Local degrees and same-color compatibility witnesses are preserved. Some tiny local stocks may have fewer than three colors. Such a stock cannot have nonzero local branching/mandatory requirement other than the exact original trivial two-color bound: a single old color has zero paid minimum; for two colors the nontrivial split case, with one long split admissible in this noncrossing setting, admits the basic slack zero or a possible mandatory charge must be checked. We avoid applying a three-color theorem to those stocks: see the next paragraph, which justifies the recursive tree bound by augmenting local stocks if needed.

For a local two-color stock, a split color with a long run can occur only if the other color also has two runs (otherwise the circular two runs of the split color merge around the other single run), which would be interlaced and forbidden. Therefore a noncrossing local two-color stock has both colors unsplit, U one vertex, at most two caps, hence e=0 and no proper original split subtrees. A one-color stock is also trivial. Thus recursion never needs a positive bound from an out-of-scope local color count.

Define by induction on the number of original edges:
    L_*(U,caps,H)=min_{D superset H} max( |D|, sum_C e_*(C) ),
    e_*(C)= max(e(C), L_*(T_C)) if |E(C)|<|E(U)|,
    e_*(C)= e(C) otherwise.
Here T_C's notation means the smaller original split tree with its own cap counts and mandatory edges, not a tree in which caps can be contracted. The only nondecreasing-size case is when D consists of all original edges and there is one component; use e alone there. This terminates and includes the isolated original region base. Applying induction on actual localized stocks gives s>=L_*. Pointwise e_*>=e, so always L_*>=L_1. The submitted recursion evaluates all allowable D masks using a memoized canonical tree encoding (root at every original vertex, lexicographically least exact rooted tree string with caps and edge-mandatory bits). Its complexity may be exponential; we claim only the polynomial one-pass bound. The recurrence and its strict-improvement example are exact as lower certificates.

## 6. Independent controls and actual matching upper stocks
The native integer tree replay compares the polynomial state recurrence against all allowable D subsets under five variants of e, including original coarse, one-leaf, two-leaf, universal branching, and full (B). All actual minimizing masks are independently re-evaluated by disjoint-set connected components. The checked identity q_C-2=B_C-l_C and local mandatory counts agree, with isolated zero/one-cap exceptions handled separately. Proper exact local type counts recompute on reindexed subtrees. The three-leaf test is independently checked using all pairwise tree distances. There are 464 input trees, 97,775 allowable D checks across five charge variants, 58,450 accumulated DP states and 41,470 state-pair merges; recursive memoization covers 3,424 tree types and 70,821 selection subsets. The new (B) improves the earlier additive two-leaf/branching DP on 177 stocks, the new DP improves the standalone global F/h bound on 219 stocks, and further recursive improvement occurs on six stocks. Forty-two of these stocks with B-b>=3 attain B+h using (B) (we do not assert that all are novel versus every earlier individual criterion). One stock attains B+h only after recursion relative to the present one-pass bound.

The separate actual signed/rotation replay constructs 17 physical stocks (not merely a Boolean code or abstract price table), using the earlier T2010 explicit region composition, actual matching-edge suppressions, and exact old-pair closure after each suppression; it verifies the new lower matches that actual upper. In particular:
- A high-excess example B=7,b=3 has k=13, 28 old roots, exact t=19.
- A mandatory-long example B=8,b=3,h=2 has k=16, 35 old roots, exact t=25.
- A strict recursive example has original region edges
    (0,1 mandatory),(1,2),(0,3),(3,4),(0,5),(2,6 mandatory),
  caps=(0,0,0,0,3,0,0). Here B=3,b=2,h=2,l=2,l0=1, one-pass L_1=4, recursive L_*=5. Actual k=11, 23 old roots, physical t=15=k-1+5, hence the exact price is 15. This does not claim a physical t=14 realization from the one-pass minimizer.
- Six long-arm stars r=6..11 with two mandatory edges incident to the branch (not at leaves) have actual exact prices 29,41,47,53,69,76; maximum 123 old roots and 76 paid pairs.
- Additional eight actual high-excess random trees match lower/upper.

Actual 28,291 expanded old-demand pair checks, 846 individual no-unary witnesses, 3,743,729 post-suppression pair checks, 79,885 no-unary post-suppression checks, 1,126,838 physical rotation darts and 162,799 faces are checked. These are genuine matching upper controls for the new lower, not a claim on all possible prices. All exactness statements preserve the original no-direct planar disk model, one-long-run-per-mandatory-edge assumption where the upper is matched, the true edge localization, and the stated leaf-distance/tree conditions. No B2 or unrelated complexity class is involved.
