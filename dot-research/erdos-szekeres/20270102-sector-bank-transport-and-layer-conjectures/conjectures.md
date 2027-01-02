# Structural conjectures opened by the graded-bank and integrated-layer theorems

These are independent mathematical conjectures, not missing-proof labels or claims of completed results. Their value is structural: each would convert a whole geometry family to a simpler invariant and could fail even if the extremal count bound is true.

## 1. Bank-induced upward Hall

Given an arbitrary strict GP actual capped d≤1 zero-slack sector stock with budgets a,b≥2,K=a+b and whole Xcap≤b+1, append the full low positive Pascal bank of pure budgets (a−2,b+1), as in the proved right-bank theorem. Compute exact ordinary outgoing cup/cap rank ideals of the enlarged stock in [a]×[b+1].

The bank's own types occupy every ideal of width at most a−2. Every old label has width at least a−1: the cross edge then the bank's maximal pure cup gives a−1. Every old point with outgoing C edge has width a, because that negative edge can precede the low positive cross and bank cup. Hence old labels of width a−1 are C-sinks, having no full a-edge positive outgoing cup.

**Conjecture.** Fix each old width-a label to its own ideal. Every old width-(a−1) label can be matched injectively to a distinct absent width-a ideal containing its augmented outgoing ideal.

The number of width-a ideals is exactly C(a+b,a) (remove the full first row). This conjecture would therefore prove the full unconditional capped d1 sector bound by an ordinary rank transport after the physical bank, without assuming general ETV. Its strength is not merely the count: it prescribes monotone transport at the level of exact rank types, reducing the remaining burden to C-sinks instead of arbitrary repeat classes.

A tempting stronger local statement is false: one cannot restrict each deficient type to width-a extensions that keep the erased last column fixed. For the actual four-point stock P=((1210,1748),(7523,8982),(9006,506),(9599,8368)), a=b=2, augmented old ideals are (2,1,0),(2,0,0),(1,1,0),(1,0,0). The last deficient type's only same-erased-column extension (2,0,0) is occupied, although a farther upward match (2,2,0) is possible. Thus real nonlocal transport rather than independent column classes is necessary. No counterexample to the broader conjecture is known to us.

## 2. Retained-parent mass compression

For an arbitrary positive B-only parent stock with mixed singleton/negative strict-cap clone weights, satisfying actual Xcup≤a, rotated cup≤b, convex size≤K≥a+b and without requiring ordinary Xcap after compression:

**Conjecture.** There is a nonempty subset of the ORIGINAL parent positions, at which one can assign all remaining parents negative strict-cap clusters of size at least two, preserving the same a,b,K and achieving total mass no smaller than the original mixed stock.

The old child geometries need not be preserved; the selected parent positions are fixed and pure ranks are recomputed in that substock. No new parent position or arbitrary reordering is permitted. This would reduce the entire arbitrary-positive-parent negative-clone family to the integrated ETV all-clone theorem, and would constitute a genuine geometric compression property.

The no-deletion version is false by our explicit low-Pascal+cap-chain family (even with original extra Xcap). Moreover one cannot require arbitrary local preservation of auxiliary incoming coordinate Z under such compression: exact all-clone extremizers at full convex budget have first cluster multiplicity K, and may necessarily exceed the pure input's Z. Thus the conjecture requires global reoptimization and induced parent-rank changes. Keeping extra ordinary Xcap during compression would itself fail already on pure A-long cup chains when b=1, because an all-clone output with pure Bcap zero can have only one parent cluster. No such extra-cap preservation is part of the stated conjecture.

## 3. Suffix-layer partition with actual induced geometry

For the same arbitrary positive-parent negative-cap clone model at K=a+b+c, prescribe each cloned parent j to occur in the last m_j layers t=K−m_j,...,K−1, where m_j is its actual cluster size. Each singleton parent is to be assigned to exactly one layer of one's choice. The required layer bounds are pure ordinary cup≤a−1, pure cap≤b−1, and true convex size≤t (at t=0 permit one label). Every nonfinal clone-only suffix already satisfies these bounds by the actual fixed-endpoint clone inequalities. The challenge is the singleton labels whose parent pure ranks may saturate a or b.

**Conjecture.** One can assign all singleton parents to layers meeting those bounds, using the actual induced geometry/ranks of each layer.

Summing ETV capacities of the layers yields the exact full linear slack law for this clone architecture, and would explain it by a geometric decomposition stronger than the bank count argument. This can be independently falsified by a stock satisfying the original clone constraints despite having the correct total count.

The stronger demand that each pair in a layer retain its original full-stock fixed-endpoint H bound is false. Five positive parents P=((1487,69),(4572,1718),(6048,2181),(7274,2185),(9930,7539)), a=2,b=3,K=5, excesses (0,0,0,1,2), force clone suffixes t2={last}, t3,4={last two}. Every earlier singleton has original H to last≥3, so cannot enter t2 if full-stock H is retained. Every such singleton also forms a cup triple with the last two, violating pure cup one in t3,4. The first two layers can accommodate only two singleton labels; there are three. But recomputing the actual induced layer makes t2 a valid two-point pair, so the actual conjecture is not refuted. This identifies the rank-deletion mechanism a proof must use.

## 4. One cap-boundary deletion obstruction

For the incoming-capped F primitive, a tempting reduction is: delete exactly all sources of maximal pure Bcap b (necessarily singleton), then optimize multiplicities on the remainder while retaining X/rotated/convex and incoming Z bounds, hoping total cannot fall. Actual parent P=((0,0),(3,2),(9,3),(10,7),(12,10),(16,12)), pure p=3,b=3,K=7,z=3, refutes it. Only index2 starts a b-edge Bcap. The original fixed-stock flag optimum is12 (e=(3,2,0,1,0,0)); deleting index2 leaves pure B≤2 but maximum11 (e=(3,2,1,0,0)). The exact optimum enumerates all flag sets and uses the independently attainable maxima for each remaining e from Z and all pair H constraints. This is not a counterexample to unrestricted parent deletion or the sector count, only a state-preserving boundary deletion obstruction.

All four statements keep their quantifiers separate. The conjectures are intended as structural pathways, not as evidence that the underlying ETV conjecture is already proved.