# Polynomial-rate transfer for higher-depth shallow three-way pair conflicts, and a persistence obstruction

This is a new exact C5 structural theorem, not a proof of all higher-order ball trace leading constants.

Let P be an n-point affine/sphere-GP Euclidean stock in R³. Fix an integer r≥1. For a finite pair p,q, write its **blockers** as sets D of other labels such that {p,q} is a true strict ball pair after deleting D. An inclusion-minimal blocker set is a blocker set with no proper subset also a blocker set. Every such condition is about literal physical balls.

A pair has a **shallow three-way conflict at depth r** if there is a triple C={a,b,c} of other labels for which {p,q} is NOT a strict pair even in the substock {p,q}∪C, and there are three blocker sets D_a,D_b,D_c of sizes≤r satisfying D_x∩C={x} for x∈C. We count pairs, NOT triples C or every witness.

Write M_r(P) for the number of pairs having such a conflict. This includes every pair with three distinct inclusion-minimal blocker sets of sizes≤r forming a 3-sunflower (common core, pairwise disjoint nonempty petals). The sunflower property is sufficient but not necessary.

## 1. From shallow conflict to a strong pair in a small deletion substock

The strict pair condition is equivalent to a strict empty-contact sphere through p,q. Restrict its possible centers to the perpendicular bisector plane of p,q: every outsider imposes a strict affine halfplane there. No four physical points coplanar implies any two comparison boundary lines in this plane are nonparallel, and no five cospherical implies no three concurrent. In particular any two halfplanes intersect; any infeasible family has an infeasible triple by Helly in the plane.

Given C,D_a,D_b,D_c as in the definition, delete

  E=(D_a∪D_b∪D_c)\C.

Then |E|≤3r−3 and E contains neither owner nor any element of C. In P\E, the pair is still missing, since the three infeasible retained constraints C certify its absence. But deleting any x∈C makes it a true pair: E∪{x} contains D_x, so removing all those constraints cannot destroy feasibility. Thus the pair has all three distinct single-label unlockers. No further label can be an unlocker since deleting a label outside C leaves the infeasible triple C intact. It is exactly a strong missing pair in this actual deletion substock, with blocker triangle C. This remains true in every sampled substock retaining p,q and C and omitting E, regardless of which other labels survive.

For the stated sunflower sufficient condition, let D_1,D_2,D_3 have sizes≤r, common core K and pairwise disjoint nonempty petals. The pair is missing in P\K because K is a proper subset of each minimal blocker set. Helly gives an infeasible triple C of retained constraints. Each petal must hit C (otherwise deleting that petal as well would leave the same infeasible triple). Disjointness implies it hits C at exactly one element, three distinct elements in total. Thus D_i∩C is the corresponding singleton, giving the shallow conflict. No unproven statement about arbitrary overlap of three minimal sets is used.

## 2. Bernoulli sampling and quantitative rarity

Sample each label independently with probability p∈(0,1]. For each shallow-conflict pair fix one witness C,E as above. Retaining the two owners and three blockers and deleting E has probability at least p^5(1−p)^(3r−3) for p<1 (for r=1,E=empty and p=1 works). On that event the pair is strong in the sampled actual geometry. Therefore

  M_r(P) p^5(1−p)^(3r−3) ≤ E[s(P_sample)].

This is a deterministic counting inequality expressed via an auxiliary random sample; no distributional assumption on P.

(a) For a two-group all-subset-apex-star GP perturbation of an original two-plane/sphere stock (preceding package), every sampled substock on h vertices has s≤24h by actual high same-group pair marking, so E[s]≤24pn. Hence for r=1 directly M_1≤24n, and for r≥2 choose p=4/(3r+1) to obtain

  M_r(P) ≤ 24 e^4 ((3r+1)/4)^4 n.

Indeed (1−p)^(-(3r−3))=(1+4/(3r−3))^(3r−3)<e^4. This applies to the carefully chosen perturbation retaining original traces, not to every arbitrary nearby GP stock or to the exact degeneracies of the original stock.

(b) For unrestricted GP stock use the unconditional earlier s(Q)≤1502 L(|Q|+1), where L(V) is the maximum edge-disjoint triangular-face packing among convex GP simplicial 4-polytopes on at most V vertices. By monotonicity E[s]≤1502 L(n+1). For r≥2 choose p=5/(3r+2) and obtain

  M_r(P) ≤ 1502 e^5 ((3r+2)/5)^5 L(n+1).

For r=1, M_1=s≤1502 L(n+1). Consequently under the external hypothesis (P) L(V)=o(V²), for every fixed r the number of shallow-three-way conflict pairs (and thus of three-small-minimal-blocker-sunflower pairs) is o(n²) uniformly. This is still conditional on the same not independently kernel-rebuilt external (P). The elementary transfer itself is unconditional and has polynomial dependence on r.

## 3. Exact blocker catalogs and independent physical control

For an actual stock, inclusion-minimal blocker sets of sizes≤r are exactly the inclusion-minimal sets T\{p,q} over all actual ball traces T containing p,q of size 2..r+2. In one direction restrict a trace after deleting its other labels. In the reverse direction, choose a strict pair sphere in the deletion substock and perturb/expand the threshold very slightly so no deleted label is on the boundary, while keeping the retained pair and outsider decisions. This yields a full strict trace containing p,q and only some subset of deleted labels. Minimality forces equality of the minimal sets. This does not reconstruct missing traces.

The accompanying exact replay independently obtains full pair/three/four/five trace catalogs from the previously established four-contact sphere vertex enumeration and separate minimal deletion catalogs by strict Fourier-Motzkin feasibility on each actual owner bisector plane (all integer calculations). Every minimal set agrees between the two methods. It enumerates every infeasible triple C by the strictly negative positive-cofactor certificate for the two-dimensional halfplane inequalities; then checks the shallow conflict and sunflower classes at depths 1,2,3, the explicit deletion E, and the retained substock's exact three unlockers. The sunflower witnesses also reconstruct a concrete Helly triple with one blocker in each petal separately. Four different proper sampled substocks per conflict witness independently retain exactly the three unlockers. No sampling bounds are inferred from the finite empirical counts.

Six physical coordinate stocks: H16 joint-neutral, two all-subset-apex plane/sphere stocks, two two-plane leading-half controls, and the rational gap stock in the next section. Inputs and exact full results are provided. Each actual input is either integer coordinates or exact rational strings converted by one common denominator; this does not change ball signs.

## 4. Actual obstruction to substituting these conflicts for all higher-order complexity

There are already simple generic physical bisector arrangements where low-depth components have positive excess without ANY depth-r shallow three-way conflict or sunflower at that pair. Thus the above theorem cannot by itself be used to claim an all-b_k sharp leading coefficient.

In a plane of candidate centers (x,y), take four core strict halfplanes

  x<−1,       x+y/100>1,
  y<−1,       y+2x/100>1.

Add three guard halfplanes per side of a large box, with thresholds near 3 and slopes of magnitude≤0.006 from the four coordinate directions. Choose all sixteen comparison lines generically; the literal rational example provided does so. Any point satisfying at least one guard from each side must have max(|x|,|y|)<4 (bound by 3.005+0.006 max); all four points (±2,±2) satisfy every guard strictly. In that box the first two core inequalities are incompatible, as are the last two. The entire four-core system is infeasible even outside the box (the first pair forces y>200, contradicting the third).

Let U_j be the set of centers satisfying all but at most j of the sixteen strict halfplanes. At depth≤2, at least one guard per side must be satisfied, so the center lies in the box and must violate at least one constraint of each core pair. Thus U_0,U_1 are empty, while U_2 has exactly four nonempty disjoint convex open components, with the four minimal deletion sets

  {a,c}, {a,d}, {b,c}, {b,d},

where a,b are the first two core constraints and c,d the second two. Each component contains its corresponding corner (±2,±2), and the two binary conflicts make the four sign regions pairwise separated by a positive gap. In particular χ(U_2)=4, and the cumulative H0 component count over depths 0,1,2 is 4>3, the one-component-per-level baseline. These four sets have no three-member sunflower. More strongly any infeasible triple must hit all four deletion sets, hence must contain one of the whole core pairs {a,b},{c,d}; but then no low-depth deletion set can hit that triple in only its third label. So there is no depth-2 shallow three-way conflict at this owner pair.

At depth 3, no entire guard side can be violated (that takes all 3 deletions and the core is globally infeasible), hence centers still bounded. If two core inequalities are violated, the kept constraints and guards are satisfied by a corner from that sign region, so it connects within U_3 to a corner by a segment. If three core constraints are violated, the remaining core inequality is satisfied by some corner and all guards are satisfied there as well. Adjacent corners differing only in one core pair connect along the segment with at most three violations. Thus U_3 is connected. No assertion about absence of holes in U_3 is made.

To realize arbitrary such rational comparison halfplanes in true 3D, fix owners p=(0,0,−1),q=(0,0,1). Their tied centers lie at (x,y,0). For desired strict inequality a x+b y<t, choose rational s<t/2 and set

  λ=(t−2s)/(s²+(a²+b²)/4)>0,
  w=(λa/2, λb/2, 1+sλ).

Then ||w||²−1=λt; the strict outsider power inequality relative to the tied owner sphere is exactly λ(t−ax−by)>0. Thus the sixteen constraints have an actual rational 18-point realization. Generic small parameter changes give affine/sphere GP without altering the strict box/branch conditions; the supplied literal stock is verified in GP directly and every feasibility result is independently checked. For this stock, complete deletion-set feasibility enumeration through 3 removals gives exactly the four patterns above, zero sunflowers and zero shallow depth-2 conflicts at the specified owner; all 560 possible conflict triples are tested, 8 are truly infeasible, none qualify. Component counts 0,0,4,1 are computed directly by the intersection graph of the finite convex deletion-feasibility regions (two intersect iff deleting the intersection of their deletion sets is feasible), not by numerical visualization. This is a method obstruction at a single physical pair; no unrestricted b4 counterexample or density statement follows.

## Scope

The pair-sampling estimate controls a genuine class of higher-depth local branching obstructions with explicit witnesses and rates. The exact four-component example explains why a separate geometric or topological argument is still needed for all higher-depth contributions. It does not affect the proved two-surface exact-three leading coefficient, the conditional unrestricted exact-three leading coefficient, or the open finite H(16,3).

## Bounding all qualifying conflict triples at fixed depth

On the actual pair bisector plane, recursively pick an infeasible three-constraint certificate whenever the remaining halfplanes are infeasible, and branch by deleting one of those three labels. Every inclusion-minimal blocker set D of size≤r must follow at least one root-to-leaf branch deleting only elements of D: any infeasible triple must intersect D, and feasibility cannot occur before all elements of an inclusion-minimal D have been removed. Thus there are at most 3^r distinct inclusion-minimal blocker sets of size≤r (a ternary tree's leaves through height r). In any qualifying shallow conflict C, each of its three labels belongs to one such minimal blocker set, because a feasible witness D_x contains a minimal feasible subset still hitting C exactly at x. Hence the number of qualifying C triples per owner pair is at most binom(r3^r,3), and the number of minimal blocker sunflowers at most binom(3^r,3). It follows that even the total count of qualifying conflict triangles over all owner pairs is O_r(n) for the selected two-surface GP stocks, and o(n²) conditionally on external (P) for free GP at fixed r. For original two-surface degenerate stocks, the same pair count transfers for robust certificates whose triple of halfplanes is infeasible even weakly (strictly negative positive Farkas right-hand side), since those infeasible triples and all strict trace witnesses survive a sufficiently tiny chosen GP perturbation. No blanket transfer of nonrobust missing pairs is presumed.

Exact aggregate replay for six stocks: {"stocks":6,"n":91,"catalogChecks":112975,"minimalFeasibilityChecks":100535,"skipDominated":191420,"conflictTests":50163,"sunflowerTriples":88,"sampleChecks":4181,"witnesses":118,"minimalSets":[393,245,208,166],"shallowByDepth":[0,23,70,118],"sunflowerByDepth":[0,23,54,83]}. In particular broader shallow conflicts can occur without a minimal-set sunflower (the two-surface controls show this strictly). All blocker catalogs, conflict witnesses, literal substock deletion sets, and sampled exact pair checks are part of the replay.
