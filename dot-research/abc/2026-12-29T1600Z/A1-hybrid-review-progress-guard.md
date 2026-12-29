# A1: partial precision review can cycle; independently certify true progress

A new natural safety condition for hybrid exact/quantized greedy policies, separate from exact-path fidelity. The v5 A1 focus is the fixed-policy effect of scalar quantization, margin review, first divergence, state reunion and recall. Here even a static graph with strict all-target navigation and only a query quantization error can exhibit a cycle when an adaptive reviewer alternates scores. The point is not a conventional arbitrary graph cycle: each accepted move was judged strictly decreasing in whichever score the policy used at that state.

## Model and guard

Keep original sites D_i and exact query q. Score s_i=||D_i-q||². Let reconstructed query q'=q+e have coordinatewise errors |e_l|<=h_l/2 in a fixed orthonormal quantization frame, e.g. nearest scalar rounding without clipping; overflow can always trigger exact fallback. Write approximate score s'_i. For a candidate pair x,v,
\[
|(s'_x-s'_v)-(s_x-s_v)|\le B_{xv}:=\sum_l h_l |(D_v-D_x)_l|.
\]
This is a deterministic triangle bound on a **shared score difference**, not independent per-score errors.

Consider a heuristic reviewer at each greedy state: let v be best under approximate candidate scores, including current state x as possible stop (ties with x stop). If any competitor u satisfies s'_u-s'_v<=c B_(uv), review the whole current candidate state exactly and take true winner/stop; otherwise use approximate winner/stop. Here 0<=c<1, factor c deliberately weakens full exact-decision stability certificate. If c=1 and no clipping, the approximate action is exact whenever all these comparisons certify it; uncertain states are reviewed, so exact whole path is reproduced.

**Theorem (two distinct guarantees).**
1. Independent true-progress guard: any proposed approximate move x->v with s'_x-s'_v<=B_(xv) must not be accepted without checking true progress (or exact fallback). If approximate move passes this full pair certificate, it decreases original scalar s. Therefore, regardless of heuristic review factor c, every accepted move strictly decreases a single common exact score and the path cannot cycle; at most n-1 moves. A cheap guard can review just s_x,s_v rather than the entire candidate list (cached s_x if available), and fallback to exact local decision if that check fails.
2. If in addition every uncertain stop or failed true-progress check is resolved by exact candidate comparison, termination is at a true local minimum. For a database target and any strictly all-ordered navigable graph, this means reaching that target, even though the sequence need not equal true greedy sequence. For an external target only true local terminal is guaranteed, not globally nearest.
3. Without the independent guard, for every fixed c in [0,1), there exists a planar, three-site, strictly all-ordered navigable directed graph and a single actual nearest-scalar-rounded query for which the stated heuristic reviewer produces an infinite 2-cycle. This separates ranking-confidence budget from strict-progress safety. A no-repeat stop avoids infinite execution but does not make progress valid or preserve recall.

Proof of 1 and 2: expand squared-score differences. Every accepted exact move or approximate move with positive certified margin strictly decreases exact s. Finite distinct labels imply at most n-1 moves. Exact stop check rejects termination when any true improving neighbor exists. For an indexed target, strict all-orders navigability gives such a neighbor at all other nodes. No probabilistic independence assumed. Clipping only covered if bound is updated or fallback.

## Explicit exact counterexample for every c<1

Set delta=1/5, h=delta(3-c), epsilon=delta(1-c)/4>0. Original query q=(1/2-epsilon,0), reconstructed qhat=(1/2+delta,0). It really is nearest scalar rounding: use phase grid qhat_x+hZ on horizontal axis and hZ on vertical axis. Error delta+epsilon<h/2; the relevant finite quantizer levels can be included if desired.

Let x=(0,0), y=(1,0), r=1/2-delta, u=epsilon, and put
\[
z=\left(\widehat q_x+r\frac{1-u^2}{1+u^2},\quad \frac{2ru}{1+u^2}\right).
\]
Graph out-neighbors: x->y only; y->x,z; z->x,y. For target z from x, y is strictly closer than x (z arbitrarily near y; here epsilon<=.05), and every other pair has direct edge. Thus strict all-ordered navigation holds, coordinates are noncollinear with unique pair distances for every stated epsilon.

Approximate scores at y and z are **exactly equal** (circle centered qhat with radius r), and approximate gap from x to y is 2delta. At x there is only y and self; uncertainty bound is h, while
\[
2\delta-c h=\delta(1-c)(2-c)>0.
\]
So heuristic does not review at x and accepts x->y. At y approximate best is self with z tied, so review is triggered (even c=0 with the stated nonstrict review threshold). Exact y vs x gap is 2epsilon>0; exact z minus x gap is
\[
2\epsilon-2(\delta+\epsilon)(1-z_x)>0,
\]
since 1-z_x=2r epsilon²/(1+epsilon²), epsilon<=.05. Therefore exact review chooses x. On revisit, state-dependent policy repeats x->y->x forever. True-progress guard at x detects 2delta<=h, checks true score and stops at exact closer x. This uses query-only real grid rounding, not an adversarial independent per-state noise source.

Exact BigInt rational replay A1-hybrid-review-progress-guard-replay.js and -data.json checks seven c values from 0 through 999999/1000000, actual quantizer cell, strict all-ordered rows, exact and approximate score orders, reviewer decisions and guard outcome. The continuum parameter proof is analytic.

## Held-out empirical connection

See A1-real-vector-fixed-policy-replay package for calibration/holdout experiments. Independent actual vector run (digits PCA32) reproduced the very mechanism with real scores and a fixed kNN index: original query-only bit2 quantizer, calibration margin-aware rotation/allocation, c=.25 weak reviewer, held-out test index120, vertices 717->777->717. True scores 1061.6133 ->1126.6773 ->1061.6133, approximate 2646.3175 ->2273.2398 ->2646.3175, review flags false,true. The first approximate step actually increases true distance. The independent progress guard removes this failure; exact full ranking certificate c=1 always replays. Empirical cycle cases in synthetic distributions are measured rather than extrapolated. No claim of beam cycles here: a best-first beam with a permanent expanded-label set already cannot expand a label twice, and its fidelity/reunion are distinct outcomes.
