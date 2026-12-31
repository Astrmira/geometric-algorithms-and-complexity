# B5 arbitrary-ground universal-center fixed order: exact six-ground classification extending the cross-gap interval-cover theorem

**Status: complete finite classification at d=6 ground roots (seven total old labels), with arbitrary triangle structure.** The general actual cross-gap necessary condition R4 from the sibling rectangle-compatibility packet is sufficient in this entire finite size range. No claim is made for d≥7.

In that packet J is ordinary Jordan compatibility, F* the exclusive fan-order necessary law, Q the all-interval rectangular cap necessary law, and R4 a support-exact one-rectangle-per-gap cover whose distinct-gap interval pairs avoid the three proved geometric incompatibilities. All are necessary for ANY physical paid network. The d≤5 sufficiency and two explicit no-gos were established there.

## 1. Exhaustive d=6 ground support counts

Fix linear ground order 0,...,5 and universal x=6 at the cut. Every labeled ordered graph is a subset of the 15 possible ground edges. Enumerate all 32,768 masks without any triangle-free restriction.

There are 2,146 candidates passing J; 1,559 passing J+F*; 1,559 also pass Q and the ordinary graph-only one-gap-cover check, as in the earlier full necessary scan. Exactly 1,518 pass the stronger four-case R4 compatible-cover search (41 newly excluded). These 1,518 exhaust all possibly physical stocks at d=6 by the proved necessary conditions.

We establish ACTUAL feasibility of every one of these 1,518 stocks in two ways.

## 2. Actual signed-chord witnesses for 1,516 stocks

For each J+F*+R4 survivor, construct integer parabola old positions and compute exact proper crossing pairs/orders using rational arithmetic. Enumerate signs in the physical crossing split model. As an acceleration of the previous exhaustive fixed-layout sign search, retain for each original chord's incidence at a crossing its forward and reverse oriented states, along with all old source and sink states. Build the exact strand-continuation arcs along each oriented chord (old at start to old mate at end), even before a crossing sign is assigned. Assigning a crossing sign inserts the two bidirectional switch equivalences between corresponding mate-consistent oriented states. Every additional assigned sign only ADDS literal reachability; it can never remove an earlier reached old sink. Thus if a partial assignment already creates a forbidden old demand or self conflict, every completion is impossible within that tested fixed chord layout. This gives sound pruning, including unit propagation when only one remaining sign can pass the current old-literal reachability test.

For each sign variable only signs allowed by the exact ordinary crossing-pair demands are considered; all surviving choices can be explored. The native uses DFS with a cap for safety, at most five different generic rational layouts per stock. In this execution no search reached the cap. Only successful assignments are used as positive evidence. Each such success is then rebuilt as an actual paid pole comparison graph and checked by an independent physical rotation face walk and literal old-demand BFS, not just the partial-sign graph.

Exact native result:
- 1,516 different R4-passing stocks have genuine fixed-order physical networks by this route.
- 1,513 succeeded on the first tested generic layout; one on the second, two on the third.
- 30,303 actual old-literal reachability tests, 2,260 DFS nodes; no search cap reached.
- The positive networks have in total 26,897 paid pairs and 227,246 audited plane darts.
- Exactly two stocks (ground mask 28623 and 30431, lexicographic edge bit ordering) did not yield a compatible assignment in the five tested generic straight-chord layouts. These failures are NOT nonrealizability proofs; both are actually feasible via the earlier multipartite recursive construction below.

## 3. Both remaining stocks: exact known multipartite construction and independent physical audit

Use the previously proved circular complete multipartite feasibility classification in repository path

`dot-research/abc/2026-12-30-T1835-b5-complete-multipartite-feasibility/b5-circular-complete-multipartite-feasibility-classification-proof.md`.

For at least three colors this admits all orders where no two colors interlace and each color has at most two circular runs. Its constructive proof compresses same-color contiguous runs, splits any two-run repeated color using a two-paid diamond with two opposite hidden gate poles, recursively solves each side plus a universal singleton dummy at its gate, then expands each long run by a local paid proxy fan. The gate identification is exact in the original continuous comparison model. The existing archived replay builds the true physical faces during each diamond and independently verifies the old literal support.

The two remaining stocks are exactly within that proved class:

### 3.1. Ground mask 28623

Full circular color word (including center at its final index):
[0,1,1,2,2,0,3].

Repeated color 0 has two runs, colors 1 and 2 each have one run, and center 3 is singleton. All colors are noninterlacing. Compress to [0,1,2,0,3] with run sizes [1,2,2,1,1]. The old recursive construction uses compressed paid count k−1+2m=4−1+2=5 and two run expansions, total 7 paid pairs.

The retained actual comparison graph has 21 vertices including the seven old labels, 60 plane darts, 11 faces, 7 matching pairs, 16 actual comparison edges. A separate literal BFS from the explicit old/comparison/matching/rotation lists verifies all 18 demanded distinct-color old pairs and zero self, with no other demand.

### 3.2. Ground mask 30431

Full circular color word:
[0,1,1,2,3,1,4].

Color 1 has precisely two runs; all other colors singleton and noninterlacing. Compress to [0,1,2,3,1,4] with sizes [1,2,1,1,1,1]. Compressed paid count 5−1+2=6, one expansion, total 7 paid pairs.

The explicit physical graph has 21 vertices, 62 plane darts, 12 faces, 7 paid pairs and 17 actual comparison edges. The independent BFS/rotation audit verifies precisely the 18 demanded distinct-color old pairs and zero self.

For both stocks, the final native summary contains all actual comparison edges, matching edges and rotation lists, with original fixed order preserved. The verification uses the existing archived recursive plane construction as its source but then independently reconstructs the literal implication graph from those actual lists and walks the actual physical rotation to check Euler characteristic, exterior boundary and all exact old pairs. Neither stock uses an assumed successful straight-chord sign layout.

## 4. Exact conclusion

Of the 1,518 possible physical survivors of the general necessary law at d=6, all 1,518 have actual signed-plane witnesses: 1,516 straight-chord crossing-split constructions plus two genuine recursive nonchord multipartite constructions. Any stock not passing the necessary test is physically impossible by the prior general theorems. This gives exact finite feasibility through six ground roots (d≤5 covered separately).

Native replay: run `node replay.js` to reproduce the exact summary including the two nonchord witnesses. The code incorporates the earlier independent physical-audit implementation and the previously archived complete multipartite constructive code, with a narrow entry point for the two specific remaining stocks. The pure graph R4 search does not presume that every compatible rectangle cover glues physically. Its exactness here is a finite exhaustive classification, established by actual witnesses for every survivor, not a proof of the general sufficiency conjecture.

The existence of these two actual nonchord examples also explicitly prevents confusing arbitrary plane signed network feasibility with the suitability of a particular straight-chord carrier layout.
