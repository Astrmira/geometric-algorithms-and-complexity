# A3 tie-safe cycle-rank tax with exactly the one-sided SCC branching surcharge

## Theorem (arbitrary distance ties; all true compulsory edges retained)

Let P be a finite planar set of distinct sites, with no three collinear. Let G be any undirected strict station-to-station navigating graph, i.e. every ordered pair of distinct sites s,t has a neighbor u of s satisfying |ut|<|st|. Define ell(v)=min_{w≠v}|vw|, nearest directed arcs v→w for all exact equal minimizers, and F all undirected nearest edges. Thus F is compulsory in every strict navigating graph, including all ties.

Let S range over the SCCs of this directed nearest graph. Every internal arc of an SCC is mutual, all ell in S equal a common ell(S), and every external arc strictly decreases ell. Let a_S be the number of external outgoing directed nearest arcs of S, counting actual source-target pairs, NOT distinct target SCCs. Define
T_branch = Σ_{a_S>0}(a_S−1)ell(S).

The plane strict navigating minimum length C satisfies
C−W(F) ≤ (1+64β)[W(G)−W(F)] +64β T_branch,
where β=|E(G)|−|P|+1 and all lengths are actual Euclidean lengths.

More precisely, for the bridge-free components C_i of G let β_i be their cycle ranks, B_i the lengths of internal original residual G\F, and Q_i the original internal edges failing the strict Gabriel test within C_i (as in a3-cycle-rank-tax-constant64). Define a baseline F_diamond by retaining every mutual undirected nearest edge and choosing exactly one actual outgoing nearest arc at each nonsink SCC; retain no other edge. Put T_i=W((F\F_diamond) ∩ E(C_i)). Then
C−W(F) ≤ W((G\F)∩bridges(G)) + Σ_i [(1+32|Q_i|)B_i+32|Q_i|T_i]
≤ W((G\F)∩bridges(G)) + Σ_i [(1+64β_i)B_i+64β_iT_i].

In particular T_branch=0 whenever every nonsink nearest SCC has exactly one outgoing arc. This applies even when mutual-nearest ties form entire cycles. It is a strictly stronger surcharge than the one-selector forest surcharge; it is NOT a bound with zero surcharge for arbitrary ties. The known exact deficit-two seven-site divergent example has a singleton nonsink with two outgoing one-sided nearest arcs (so T_branch>0).

## 1. SCC geometry and quotient forest

For a nearest arc v→w, ell(w)≤|vw|=ell(v), with equality iff w→v. Consequently any directed cycle consists of mutual arcs (all ell equal), SCCs are exactly connected components of the mutual-edge graph, every internal nearest arc mutual, and every external arc strictly descends ell. The contracted selected nonmutual edges of F_diamond have outdegree ≤1, one per nonsink, strictly decreasing ell. They have no directed cycles and no undirected cycles: on any undirected cycle every vertex would have to use exactly one outgoing arc along that cycle, forcing a directed cycle (parallel edges likewise impossible). Thus this quotient is a forest even if the actual F_diamond has mutual-edge cycles.

Only a_S−1 external arcs are omitted per nonsink, each of length ell(S); no double-counting is possible since an external arc cannot be mutual. Hence W(F\F_diamond)=T_branch regardless of the choices. Since any one-selector baseline has at most |S|−1 internal mutual edges in a nonsink SCC and at most |S|−1 or |S|−2 distinct mutual edges according to the sink orientation, whereas all mutual edges remain in F_diamond and one outgoing edge is kept, the new surcharge is no larger than the optimal selector surcharge. More directly, in each nonsink SCC a connected mutual graph has at least |S|−1 edges and the selected external adds one; at most |S| distinct edges can be selected by one arc per vertex there. In a sink, any forest selector retains at most |S|−1 distinct edges, while the entire mutual graph has at least that many, and all of the respective SCC-selected edges have the same weight ell(S).

## 2. Contacted base length estimates

Repeat exactly a3-cycle-rank-tax-constant64 with retained base P0 consisting of all bridges and all internal strict-Gabriel-good original edges, including **all** F. Only the analysis baseline is changed from F to F_diamond. For a block let B'=B_i+T_i, Qcost=Σ_{e∈Q_i}|e|≤B'. Mutual and nonmutual nearest edges are strict Gabriel-good inside their blocks: a closed diametral-disk witness w would satisfy both |aw|,|bw|<|ab|, impossible when either endpoint has the other nearest.

(a) Any selected one-sided edge f=ba∈F_diamond internal to the block is short relative to B'. Deleting its quotient edge splits the relevant quotient tree; choose the side containing the tail SCC S_b. Every SCC on this side has its directed path to the unique sink passing through that selected edge, so ell(v)≥ell(b)=|f| for every site v on the tail side. Include this full side of original sites in the cut. No edge of F_diamond other than f crosses this cut (mutual edges remain in their SCC). Because f is a nonbridge within the original block, a bypass joining b and a inside the block has an edge r crossing this cut. Then r∈G\F_diamond, internal to the same block, and |r|≥ell(v)≥|f| for its tail-side endpoint v. Hence |f|≤B'.

(b) A mutual edge f=ab may be arbitrarily long if unused. We only need the bound for a **contacted** base edge. Suppose true guide xy properly meets f at p. Both a and b have each other nearest, with L=|ab|. The distinct sites x,a,b are noncollinear. Since |ax|≥L and |ax|<|ap|+|px|, obtain |px|>|pb|. Interchange a,b to get |px|>|pa|. Both inequalities also hold with y. Thus
|xy|=|xp|+|py|>2max(|pa|,|pb|)≥L.
Every selected guide lies in its merged Q endpoint cluster, whose diameter is at most Qcost. Thus a contacted mutual f has |f|<|xy|≤Qcost≤B'. This is the only place where the original internal forced-edge cap is needed.

(c) For any contacted internal base edge in F_diamond, orient f=ab from nearest selector b toward parent a (either orientation for mutual f, fixed once). As in the previous proof, |px|>|pa| and |py|>|pa|. Therefore |xa|≤|xp|+|pa|<|xy|≤Qcost≤B', and |pa|<Qcost. By (a) or (b), also |ab|≤B'. Every canonical angular substitute for this base is in its triangle conv(x,p,w) with w=a or b. Thus all candidate endpoints of a crossing component localized to f lie in the same closed radius-B' ball centered a, and its entire repair hull has diameter at most 2B'.

(d) For any contacted good nonbridge f outside F_diamond (including omitted one-sided forced ties), its length and Qcost are disjoint contributions to B', so |f|+2Qcost≤2B'. Every substitute triangle lies in the Qcost-neighborhood of f, giving the same diameter bound as before. For original bridges, the unchanged inward-gate argument gives diameter ≤2Qcost, so neither their length nor omitted tie weight on bridges is charged in T_i.

All remaining parts of a3-cycle-rank-tax-constant64 are unchanged. Specifically, the improved directed guide count 4|Q_i|, angular candidate count 8|Q_i|, angular localization to a single first-contact base, sequential high-lift constrained triangulation with fixed true wedge (≤2 edges per direction), and preservation of all original base edges and bridge cuts do not require every unused base edge to meet a length cap. Arbitrarily long mutual edges acting as constraints are harmless. Each inserted true edge has length ≤2B', at most16|Q_i| inserted. The plane real graph retains the full F, so no compulsory nearest edge has been discarded, including a tie outside the analysis baseline.

## 3. Residual accounting

Actual already retained internal residual cost ≤B_i, not B_i+T_i; all omitted baseline tie edges are still in F, whose length is subtracted from both sides. Hence the local final residual is ≤B_i+32|Q_i|(B_i+T_i). The metric defect lemma q≤2β_i applies to arbitrary ties (strong-Gabriel-bad edges are open-lune defects; external witnesses cannot alter the inward-gate transfer). Sum the internal bound and original residual bridge lengths. Since T_branch≥Σ_i T_i, the global theorem follows.

## Exact control

check.js is a deterministic BigInt-rational adaptation of the earlier independently audited constant64 construction, with correct quotient forest, exact squared outgoing weight count, actual full F retention, no blanket length assertion on unused mutual edges, and exact contacted mutual length <guide length. It exercises 218 actual GP graphs (15 with nearest ties, ten with ties but zero new surcharge; four mutual-nearest cycles from square controls), 583 retained mutual edges, five omitted one-sided arcs, 506 bad edges, 1,012 original directed guide checks, 4,642 inherited target rows, 1,271 chosen guides, 687 angular records, 58 nearest-parent contacts including ten mutual contacts, 150 residual-base contacts, seven actual nontrivial crossing components and three synthetic controls, 590 added edge budget checks, 12,620 original rows and 7,942 bridge-cut tests. Budgets in the finite control are integer sums of ceil actual lengths, only for exact replay; theorem uses actual lengths.
