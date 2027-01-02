# No adjacent critical support overlap forces exclusive extreme chains and a shared interior core

## 1. Scope

Use actual strict-stage unit stocks. Assume their adjacent critical support sets are disjoint in every stage: no actual root label at that stage is simultaneously the positive critical output root of the preceding role and a positive critical input root of the following role. This is a necessary condition of a hypothetical smallest unit counterexample from the earlier strict-compatible-box theorem. It is not assumed for arbitrary stocks.

Let M_r be the set of maximal roots in the opposite F_r order (input increasing, output decreasing). Define I=S\(M0∪M1∪M2).

We prove:
- The three M_r sets are pairwise disjoint, each an ordinary increasing chain in its own role.
- Removing any root of M_r leaves the ENTIRE chain tables of both other roles unchanged. The same holds simultaneously for any subset of that one maximal set.
- For every role r its original full-stock chain table is exactly the role table on the smaller actual stock I∪M_r. Each role sees only its own exterior chain plus the shared interior core.
- Every original nonloop critical arc in every role has both endpoint labels in I.
- Across adjacent exterior chains all common-stage scores are strictly separated in the compatible direction: s_(r+1)(x)<s_(r+1)(y) for every x∈M_r and y∈M_(r+1).
- In particular if I is empty, all three original critical matrices have only loops, and the previously proved all-loop direct-count theorem excludes a counterexample.

## 2. Elementary deletion lemma for an ordinary extreme root with absent marginal

Consider any one actual role. If x is ordinary-minimal (no strictly earlier ordinary increasing-chain predecessor), and no positive critical arc has x as input endpoint, deleting x leaves its entire role chain table unchanged.

Indeed the input row marginal at score s_x is zero; by critical telescoping, for every output cutoff t,

    L(s_x,t)=L(s_x+,t),

where s_x+ means strict input cutoff. At any larger eligible rectangle that contains x, any ordinary chain containing x starts at x (ordinary minimality), and its remaining members are eligible with input strictly above s_x. Its length is at most L(s_x,t), so it can be replaced by a chain of at least that length in the strict-cut rectangle, avoiding x. This replacement is eligible in the original larger rectangle too. If x is not eligible or no optimum uses x, deletion trivially does not affect that rectangle. Thus no chain maximum ever changes.

Dually an ordinary-maximal root (no ordinary increasing successor) with no positive critical OUTPUT arc also may be deleted without changing the entire role table. Use the output marginal equality L(s,t_x)=L(s,t_x−) and the fact any chain using that root ends at it. These statements concern the full table for all real cuts with the usual inclusive/strict one-sided conventions.

## 3. Every opposite-maximal root affects only its own role

Take x∈M_r. Its own role rectangle with input cutoff s_r(x) and output cutoff s_(r+1)(x) contains exactly x, because any other eligible root would strictly F_r-dominate x. Thus the original critical mixed difference at its own pair is one, a positive loop arc (x,x). The three M sets are disjoint: if x were maximal in two distinct roles it would give two such loops; among any two of the three cyclic roles one is the predecessor of the other, contradicting adjacent input/output support disjointness. Within any M_r, two distinct roots are F-incomparable, hence ordinarily comparable, so M_r is an ordinary chain.

Now x is ordinary MINIMAL in role r+1: an ordinary predecessor y would have s_(r+1)(y)<s_(r+1)(x) and s_(r+2)(y)<s_(r+2)(x), and zero-sum gives s_r(y)>s_r(x), so y strictly F_r-dominates x, impossible. Similarly x is ordinary MAXIMAL in role r−1: an ordinary successor would increase s_(r+2) and s_r, decrease s_(r+1), and again dominate x.

Because of x's positive role-r loop, the no-overlap assumption forbids x as a positive role-(r+1) IN endpoint and as a positive role-(r−1) OUT endpoint. Section 2 applies to these two opposite ordinary extremes. Thus deleting x changes neither of the two other complete role tables.

This persists for deleting an arbitrary subset of M_r sequentially. The ordinary-minimal/maximal property in the other roles is preserved by passing to any substock, and the absence of the corresponding critical endpoint row or column persists because that role's entire table, hence its exact critical matrix, has not changed through earlier deletions. No assumption that the NEW stock remains no-overlap is needed.

For a single fixed role r, we may moreover delete all roots in M_s for s≠r, in any order, by exactly the same argument applied to this fixed unchanged role table. The resulting actual restricted role table on I∪M_r is identical to the original full table. Thus no original positive critical arc of role r has an endpoint outside I∪M_r. Since every root of M_r already supplies a unit loop, its critical row and column (total mass at most one each) cannot participate in another arc. Every original nonloop endpoint therefore belongs to the common core I. This last endpoint exclusion uses unit weights (for general nonnegative weights an exact positive-weight maximal loop consumes the entire corresponding root-row and root-column mass analogously, but no additional weighted no-overlap theorem is asserted here).

If I is empty, every original role table is simply that of the ordinary chain M_r, i.e. the number of its eligible roots. Thus all critical arcs are loops. The earlier direct-count theorem for an all-loop role applies and excludes such a smallest counterexample. Hence a smallest counterexample, if any, has a nonempty shared core.

## 4. Adjacent exterior chains are strictly separated

Take x∈M_r and y∈M_(r+1), distinct by Section 3. Suppose s_(r+1)(y)<s_(r+1)(x). Since scores have zero sum, either s_r(y)>s_r(x) or s_(r+2)(y)>s_(r+2)(x), or both.

In the first case y strictly F_r-dominates x, impossible. In the second case x has larger input s_(r+1) and smaller output s_(r+2) than y, so x strictly F_(r+1)-dominates y, also impossible. Thus s_(r+1)(x)<s_(r+1)(y), strict by actual distinct stages. Therefore every adjacent pair of maximal loop arcs is pair-compatible in the required stage direction.

Every actual root x, whether in a maximal chain or in I, has a dominating maximal root in each F_r (finite poset). The loop arc at each such maximal root is active at x's own cut; their triple is therefore genuinely plane-compatible. This only guarantees some pure-max triple for each root, not all Cartesian triples or an injective assignment.

## 5. Full-fiber implication and limits of group deletion

For a hypothetical smallest unit counterexample, deleting any single root leaves the full degree-body volume V=n−1 unchanged. Deleting x∈M_r changes only its own role table, so all other-role critical arcs and their complete pair fibers stay FIXED. The exact rainbow formula evaluated by these fixed pair fibers expresses volume as a sum of their nonnegative role-r chain maxima. Those maxima cannot increase under deletion. If total V is unchanged, equality forces every positive fixed-pair fiber's entire role-r chain capacity to remain unchanged. This gives a genuine one-role fixed-fiber reduction for removing exterior maxima in a smallest counterexample.

It is not generally true that some whole maximal set M_r can be removed with volume loss at least |M_r|, even under the original no-overlap assumption. The exact controls below give examples with all such losses zero, or smaller than the number removed. In particular the 21-root stock has volume 60, maximal set sizes (2,4,4), and losses (0,0,1), while all other role tables stay unchanged for each of these deletions. This is not a direct-count counterexample; it prevents a naive universal group deletion increment claim. Removing one's own maximal set can make formerly irrelevant outer roots become important in that role, even when the original role-exclusive reduction was exact.

Likewise the pure-maximal-loop slots need not by themselves pay all maximal labels: the no-overlap 13-root stock of volume 26 has M sizes (2,1,2) but only four pure-maximal-loop compatible triples, fewer than its five maximal roots. Nonloop/core-arc combinations are essential to further complete-fiber accounting.

## 6. Exact small controls and coordinates

The checker uses the previously frozen six-root fully redundant stock, 13-root all-strict no-singleton nonloop stock, and the following new 21-root unit bank (ordinary plane coordinates p,q, scores p,q−p,−q):

    (39754,73012),(30798,48202),(72355,13167),(33304,21691),
    (61412,58968),(55940,9492),(96889,82545),(63944,51527),
    (81460,70718),(19236,11111),(5812,56045),(98529,51150),
    (1291,50306),(94834,14782),(9291,12187),(37410,71805),
    (72563,72655),(59154,71200),(89281,64903),(68259,85752),(37002,13321).

It independently computes the exact critical tables, verifies disjoint adjacent support, extracts all maximal sets, and recomputes the actual full/substock volumes and critical tables after deleting each maximal set and after keeping just I∪M_r. Observed:

    n=6: V=8, M sizes (2,2,2), I empty, group losses (0,0,0).
    n=13: V=26, M sizes (2,1,2), I size 8, group losses (0,0,0).
    n=21: V=60, M sizes (2,4,4), I size 11, group losses (0,0,1).

All exact equality claims for the exclusive role tables and the unchanged other-role tables pass. The proof of cross-stage separation and endpoint exclusion is structural; the finite bank output also contains the exact role-specific original support lists. These are controls of the stated properties and of the stronger proposed group-loss rule's failure, not a proof of the global root-count bound.
