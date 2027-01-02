# A smallest unit counterexample has only strict compatible boxes and three perfect stage-gap transversals

## 1. Hypothetical minimality and notation

Take an actual planar strict-stage unit stock S of n roots with scores s_0+s_1+s_2=0 at every root. Suppose the conjectured direct volume count V>=n fails, and choose a smallest unit counterexample. All proper substocks satisfy the direct count, so V=n−1 and the actual compatible critical triples give n−1 distinct slots.

For a compatible triple t=(e0,e1,e2), write

    lo_r = out_(r−1),    hi_r = in_r,

with cyclic roles. Its actual compatible cut region is the plane intersection of the box ∏_r[lo_r,hi_r]. Compatibility means every lo_r<=hi_r and Σlo<=0<=Σhi. In the previously defined endpoint-restricted replacement graph, the canonical role-r rectangle uses the cut bounds

    a_r = max(lo_r, −hi_(r+1)−hi_(r+2)),
    c_(r+1) = min(hi_(r+1), −lo_r−lo_(r+2)).

These are computed using the other two arcs only. It consists of real roots with s_r>=a_r and s_(r+1)<=c_(r+1). Its endpoint-restricted neighborhood further requires x≤_(F_r) v, where v is the actual in- or out-root of e_r, as the convention specifies. Both endpoints belong to this rectangle, hence each such neighborhood is nonempty. The previously proved substock Hall lower bound applies independently to all six role/endpoint conventions.

## 2. Every compatible triple must be strictly interior-compatible

In any one of those six graphs a slot cannot have a singleton neighborhood {x}. Otherwise deleting x leaves a proper root subset X=S\{x} whose cardinality n−1 exceeds its neighborhood size, at most n−2, contradicting proper-substock Hall.

Now if lo_r=hi_r for some stage r, use the role-r IN convention. The neighborhood forces s_r(x)>=a_r>=lo_r=hi_r, and F_r-endpoint domination forces s_r(x)<=s_r(in-root)=hi_r. Distinct stages give only the actual in-root. Similarly, the role-(r−1) OUT convention at this same stage yields a singleton because its upper canonical output bound is <=hi_r=lo_r and endpoint domination requires output >=lo_r. Thus lo_r<hi_r for all stages.

If Σhi=0, then for each r, a_r>=−hi_(r+1)−hi_(r+2)=hi_r. The same role-r IN argument gives a singleton neighborhood. If Σlo=0, then c_(r+1)<=−lo_r−lo_(r+2)=lo_(r+1); the role-r OUT convention requires s_(r+1)(x)>=out_r=lo_(r+1) and yields a singleton. Neither can occur. Therefore EVERY actual compatible triple of a smallest unit counterexample satisfies

    lo_r<hi_r for all r,    Σlo<0<Σhi.

In particular each such box is full-dimensional as a box, and its cut-plane intersection has nonempty relative interior in the plane. For the latter, the line segment from lo to hi crosses sum zero at a strictly interior convex combination; this point is interior to each coordinate interval.

The statement is stronger than the mere absence of mandatory max-chain roots in canonical rectangles. It is specific to the endpoint-restricted proper Hall reduction and the smallest-unit-counterexample assumption.

## 3. Disjoint adjacent critical input/output supports

For completeness, every pair of adjacent critical arcs whose common stage intervals overlap can really extend to some third critical arc. In cyclic notation take e1=(C,d1), e2=(D,A), with d1<=D, and canonical role0 rectangle

    a>=a0=max(A,−C−D),  c<=c0=min(C,−A−d1).

The actual in-root p of e1 has c_p=C,d_p<=d1 (critical arc endpoints are comparable in the ordinary role order). The actual out-root q of e2 has a_q=A,d_q>=D. If d*=−A−C lies in [d1,D], then p satisfies a_p=−C−d_p>=A,c_p=C, so belongs to the rectangle (q also belongs). If d*>D, then a0=−C−D,c0=C, and p still belongs by d_p<=D. If d*<d1, then a0=A,c0=−A−d1, and q belongs by d_q>=d1. This exhausts cases, including equality.

Thus the actual role0 rectangle has L0>=1 and contains a positive critical arc by the critical rectangle telescoping identity. That arc completes the pair to a compatible triple. No genericity of mixed score sums is used.

If the same actual root label is a positive critical output endpoint of role r−1 and a positive critical input endpoint of role r, their common stage equality satisfies the pair overlap condition and extends to a triple with lo_r=hi_r, forbidden by Section 2. Hence in a smallest unit counterexample the two adjacent critical support sets at EVERY stage are disjoint. Because the stock scores are strict, disjointness in root labels equals disjointness of the stage scores themselves.

This disjointness is not asserted for arbitrary stocks, nor does it forbid nonloop critical arcs.

## 4. A tree has an exact distinct-gap assignment in any real vertex order

Let T be any spanning tree on n distinct vertices carrying pairwise distinct real scores. Sort scores z_1<...<z_n. Its n−1 consecutive gaps are the intervals [z_i,z_(i+1)], i=1,...,n−1 (equivalently their nonempty interiors). Join each edge xy to the gaps contained in its closed scalar span between the two endpoint scores.

Every family J of edges has at least |J| such distinct gaps in its union. Indeed the union of gap-index intervals decomposes into disjoint maximal consecutive blocks. Each block of k gaps corresponds to exactly k+1 consecutive vertex positions. The entire span of any edge in J is a consecutive interval of gaps, so it is contained wholly in one block and both its endpoints are among that block's k+1 vertices. The edges in each block form a forest and hence number at most k. Sum over the blocks to obtain the union inequality. By Hall, the bipartite edge-to-gap graph has a matching covering all n−1 edges and gaps.

This is purely finite and does not depend on geometric edge crossings or endpoint ordering orientation.

## 5. The three necessary perfect stage-gap transversals of the SAME slot family

Use the previously proved sixth directional-cover-tree result: for each role and endpoint convention every actual compatible slot of the hypothetical smallest unit counterexample can be assigned one true F_r cover edge within its endpoint-restricted neighborhood, with all n−1 edges forming a tree.

For a fixed stage r use the role-r IN version. Both endpoints of the edge assigned to slot t have stage-r scores >=a_r>=lo_r and <=s_r(v_t)=hi_r. Thus their scalar span lies in the actual original slot interval [lo_r,hi_r]. Apply Section 4 to this tree and the order of actual stage-r scores. It assigns one distinct consecutive gap to each slot, and each assigned gap lies wholly in the original interval [lo_r,hi_r] of that slot. All n−1 physical gaps are assigned exactly once.

The role-(r−1) OUT version gives the identical conclusion independently: its edge endpoints are >=out_(r−1)=lo_r in stage r by domination, and <=its canonical output cutoff<=hi_r. Hence the same necessary perfect interval-transversal property holds for all three stages, with two independent tree derivations for each.

The three stage assignments live on the SAME compatible slot family, but the proof does NOT synchronize the three gap choices into a simultaneous zero-sum cut point inside each slot. Separate interval Hall matchings do not imply such a joint coupling. The exact finite constraints are: for each stage, all n−1 closed slot intervals admit a system of distinct representative consecutive actual-score gaps. They can equivalently be tested by ordinary interval Hall/bipartite matching.

## 6. A genuine negative control to stronger tempting assertions

Absence of boundary-compatible triples, disjoint adjacent critical endpoint supports, and absence of singleton endpoint neighborhoods are all attainable in actual stocks with surplus volume. They do NOT force any role to have only loop critical arcs. A 13-root example, using the ordinary plane coordinates (p,q) with stage scores (p,q−p,−q), is

    (82263,74174), (10013,4964), (40368,6744),
    (9275,35539), (27934,61262), (44386,72704),
    (19651,63289), (59721,81771), (43869,99025),
    (43961,96855), (70011,30244), (25573,20231),
    (36010,15376).

Label roots 0,...,12 in this order. The actual positive critical arcs, shown as (in-root,out-root), are

    role0: (11,9), (10,10), (0,0);
    role1: (7,5), (5,6), (8,8);
    role2: (3,3), (11,12), (12,2), (1,1).

The exact critical tables give 26 compatible triples. Every one is strictly compatible in all five senses of Section 2, every endpoint-restricted neighborhood for every triple in all six conventions has size >=2, all three adjacent input/output support intersections are empty, and all three roles have nonloop arcs. Its independently enumerated actual plane degree body has volume 26>13. Thus it is not a counterexample to the direct count, but rules out proposed universal overlap, boundary triple, singleton endpoint slot, and disjointness-implies-all-loop statements. The raw checker output includes all 26 actual arc triples, their interval bounds, and all six root neighborhoods per triple.

## 7. Exact controls

The checker compares critical triple count against separate actual cut-cell plane-body enumeration on 1,800 stocks (12,638 roots). It tests 39,098 adjacent compatible pairs, including 6,490 shared-stage equalities, by both actual endpoint rectangle witness and actual extension. It enumerates 31,411 compatible triples, including 11,947 boundary triples, and verifies the precise mandatory singleton implication in the appropriate IN or OUT convention for each shared-stage equality and each sum-boundary equality. It checks 64,594 observed singleton endpoints in total (not all caused by boundary). It also independently verifies the distinct-gap theorem on 3,000 random actual vertex-order trees and all 95,023 edge-subset gap inequalities for the smaller trees. The explicit 13-root negative is replayed with the full actual triple ledger. All checks pass.
