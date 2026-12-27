# Actual arbitrary-region paid boundary, representative maxclosure, and functional gains

Frozen 2026-12-27. This extends the root-reachable surplus Hall result by allowing a region to stop before downstream owners, explicitly paying their unrepresented old1 obligations. Thus a zero full-reach Hall deficiency is not automatically the end of the geometric gain approach. Genuine actual source counts and deterministic acquisition; no hidden target or raw fixture run.

Mother proofs:
 B2-native-source-actual-functional-comparator-chunk-partition-highgirth-multiowner-surplus-conditioned-no-matching-progress-proof-20261227.md
 B2-native-source-actual-bad-root-old1-reachable-surplus-Hall-maxclosure-volume-localized-functional-gain-proof-20261227.md

## 1. Actual region charge, with no reach-closure requirement

At an actual balanced proper exact-five source incumbent, H is its set of bad (old0) physical rows, d(v) the number of actual old1 rows with unique oldtrue owner v. For ANY actual label set U, let
  G(U) = {r in H: all three actual labels of r belong to U},
  r_v(U) = number of actual old1 rows owned by v whose three labels all belong to U,
  c(U) = sum_{v in U} [d(v)-1_{r_v(U)>0}],
  B(U) = |G(U)|-c(U).
All quantities are nonnegative integer counts except the difference B. For d(v)=0 the summand is zero. If v has some fully internal owned row, we reserve one such row as a functional representative and pay at most d(v)-1 other owned rows. If v has no fully internal owned row, pay all d(v) owned rows and do not impose an outgoing representative. This is a loss upper bound, not deletion of original rows. In particular U need NOT contain the false heads of every old1 owner. It may stop before a costly downstream owner, incurring at most one extra unit over d(v)-1 for an included owner with no internal representative.

Suppose the original source has an exact target, with unknown flip support T. Restrict the comparator to T_U=T intersect U. For each v in T_U with a fully internal owned row, choose one such actual row (deterministically least ID if desired) and a true target false head in that row. This head is inside T_U, since the target satisfies this old1 row when its owner flips and all three labels are in U. Add the single actual representative arc v->head. For a label with no fully internal owned row, use no representative arc. As in the functional chunk proof, actual outdegree <=1 and indegree <=3, all selected arcs belong to distinct physical owner rows. Mark each bad row of G(U) on one of its actual flipped labels in T_U; all three available labels lie in U and at least one flips.

No claim is needed that T_U satisfies all old1 constraints, because unrepresented owned rows are explicitly paid in c(U). Old3 remain true for any subset of T_U, since T is exact. Partition this functional graph into actual connected chunks of size <=4L, total representative crossing arcs <=2|T_U|/L (the proved bottom-up tree/cycle-segment partition). Across the individual chunk moves measured against the SAME incumbent, the total new bad-row count from representative old1 rows is at most their crossing arcs. The total from other owned old1 rows is at most c(U), because each selected owner is in exactly one chunk and any owned row can fail only when its owner flips; rows owned outside U never lose their oldtrue owner. Bad rows repaired include all assigned marks in G(U) with no double count of those marks.

If there are no old2 rows, there is no old2 loss. Otherwise require actual source Berge girth g>4L. If both oldtrue labels of an old2 row lie in a chunk, a simple undirected path between them in the connected chunk uses distinct actual labels and distinct selected old1 owner rows; the old2 row itself differs from those actual rows. Adding it gives a Berge cycle of length at most the chunk's label count <=4L<g, impossible. Thus no old2 loss. This is the original incidence girth, not an arbitrary projection. Consequently
     sum_chunks actual gain >= |G(U)|-c(U)-2|U|/L
                              = B(U)-2|U|/L.
If B(U)>0, put L=ceil(4|U|/B(U)); under the no-old2/girth condition the true sum is >=B(U)/2. Hence a genuine positive connected flip support of size <=4L exists. Enumerate connected subsets in the full actual old1 candidate graph restricted to U (degree<=9), evaluate every candidate on all original rows. Cost 2^{O(L)} poly(N). The same actual maximum-gain row-disjoint greedy batch from the mother proof gives gain >=B(U)/(120L), comparing its choices to the disjoint-label positive chunks of total gain >=B(U)/2. All statements concern real source defect, not the charge proxy. No target is used by the acquisition algorithm.

## 2. One maxclosure obtains a certified lower difference

Direct B(U) contains the OR-over-owned-rows indicator 1_{r_v(U)>0}, not necessarily a supermodular reward. Do not silently replace it by one reward per internal row: that could overstate the allowed one representative per owner.

For each label v with d(v)>0, choose actual nonnegative weights q_{v,r} on its owned old1 rows, summing to exactly one. For d(v)=0 there are no such weights or divisions. A fixed target-independent default is q_{v,r}=1/d(v). Define
     F_q(U) = |G(U)| - sum_{v in U} d(v)
                         + sum_{actual old1 row r wholly in U} q_{owner(r),r}.
For every actual U,
     sum_{r owned by v, wholly in U} q_{v,r}
             <= 1_{r_v(U)>0},
hence F_q(U)<=B(U). In particular, with uniform q this is the precise fractional count r_v(U)/d(v), and no weight is attached to a nonexistent owned row. This is a lower bound on available local gain budget, not an upper approximation that might produce false progress.

For any nonnegative rational volume price lambda, maximize F_q(U)-lambda|U| by a single standard directed maximum-weight closure/mincut:
- actual label nodes, weight -(d(v)+lambda);
- a profit-one auxiliary node for each actual bad row, with directed implications to its three actual labels;
- a profit q_{owner(r),r} auxiliary node for each actual old1 row r, with directed implications to its three actual labels.

There are no unconditional owner-to-head implications between label nodes in this construction: including labels is choosing a region, not claiming its forward closure. Any selected profit node requires its full physical row label set included. Conversely when those labels are included, collecting its nonnegative profit node never lowers the closure objective, so that node can be included. Thus maximizing over closed sets reduces exactly to maximizing the displayed fractional objective over label regions U. Scale finite rational costs to integers and give implication arcs a finite capacity larger than the sum of finite weights; ordinary mincut computes the exact optimum and a chosen actual U. Zero profit auxiliary choices do not matter. Compute true B(U) afterward directly from the actual rows.

If the verified maximum is positive and lambda>0, its actual region satisfies B(U)>=F_q(U)>lambda|U|>0. If lambda=0 and value positive, the same yields B(U)>0. Choosing lambda=4/L0 with positive value, integer L0, implies the actual L=ceil(4|U|/B(U))<=L0. When old2 are present one can choose L0 so 4L0<g. Thus a positive closure objective is a direct mechanical acquisition of the local girth-safe gain condition, not just an oracle over an asserted unknown small region. If price optimum is zero/negative or the exact B(U) is too small for the requested L condition, there is no certified progress from that run; return UNKNOWN rather than original NO. We may also evaluate the actual B(U) even if the lower bound is zero, but no claim that an arbitrary tie region works.

## 3. Relation to the full-reach surplus Hall and target-independent reassignment

When U is forward closed under all old1 owner->false head arcs, every owner v in U has all d(v) owned rows wholly internal. Thus c(U)=sum_{v in U} max(0,d(v)-1) and F_q(U)=B(U) for any normalized weights. In particular a prior full-reach root region is an admissible special case. Arbitrary regions allow stopping before a downstream high surplus at the price of one lost representative, potentially exposing a gain even if full-reach Hall deficiency D=0. D=0 certifies only that every union of full bad-root reaches has enough surplus slots; it says nothing about the paid arbitrary subsets U. This extension therefore does not infer global failure from the former Hall boundary. We do not assert that it necessarily produces a positive region when D=0.

There is also a simple deterministic optional reweighting policy. Given a region U, for each owner having any fully internal owned row choose one such row and put all its weight one there; otherwise choose any single owned row. Then F_q(U)=B(U). This recovers the full integer region objective for that fixed U. Reoptimize maxclosure with these actual weights, and optionally alternate. At a fixed volume price this policy is nondecreasing in the joint (closure,weights) lower objective, and any positive step remains a genuine certified region. No universal convergence rate or positive optimum is established for alternation; it is not a solver for nonlinear OR-of-representative selection. To avoid an unwarranted polynomial iteration claim, use a predeclared cap or an exact ordinal state argument if implementing. The first maxclosure acquisition alone is polynomial and completely target-independent.

## 4. Actual scope and relationship to the main task

This is a strict structural extension of the full-reach maxclosure criterion: it admits all previous regions, and additionally permits paying omitted representative obligations without requiring every reachable label. Its numerical criterion remains conditional on the measured region budget/volume and actual source girth or absence of old2. For originally YES sources the proof ensures a true improving support when that criterion is found. The exact comparator enters only the existence proof of chunk gains; the actual physical move is found by bounded connected enumeration and full row verification. In any actual source, even a NO source, an accepted move is a real improvement, but failure of this criterion proves no general original infeasibility.

After a strict move recompute all actual d(v), bad rows and row types. No global guarantee holds that a favorable region exists on every nonnear word or throughout a reduction output. No new synthetic example or old source trial is included. The method can in principle serve as a reduction-family conditional solver only if that family separately guarantees these mechanical certificates with adequate parameters; neither random padding nor the existence of an exact unknown target alone has proved such a guarantee. Pure combinatorics, not an NP inclusion.

Independent audit requested.
