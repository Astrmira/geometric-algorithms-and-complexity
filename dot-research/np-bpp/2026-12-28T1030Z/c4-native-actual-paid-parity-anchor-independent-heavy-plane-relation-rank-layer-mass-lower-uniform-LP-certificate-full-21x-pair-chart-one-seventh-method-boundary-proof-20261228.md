# Anchor-independent physical paid-rank lower bounds by heavy-plane ranks; strict full 21× pair-chart obstruction and private canonical escape

2026-12-28 C4. Method-boundary companion to actual paid parity anchor 2SAT reconstruction outside the odd chart (15,614B) and polynomial unknown-anchor pair-collision rank-density acquisition (9,846B). No new native inventory, no solver lower. Derive exact necessary weighted rank/paid mass inequalities for this PARTICULAR retained parity comparator across arbitrary admissible selected dictionaries and anchors, including polynomial heavy-plane LP certificate. B4 independently checked pair-anchor SFM proof.

## 1. Exact relation projection and uniform t−r owner count lower

Retain actual distinct nonzero homogeneous normal labels G, exact triangle relation space R0⊂F₂^G spanned by actual distinct rank2 plane rows r_P=e_a+e_b+e_c, full line relation kernel R, extra rank a=dimR−dimR0. For ANY admissible selected dictionary S (≥2 labels per plane, required labels selected), O=G\S each omitted label appears in a plane and each plane has ≤1 omission. Projection π_O:R0→F₂^O maps every actual r_P to0 or a single omitted unit, onto. K=kerπ_O has rank t=dimR0−|O| = k(S)−a as earlier.

For ANY choice of actual anchor plane P_h in each omitted-label class C_h, the anchor triangle vectors r_{P_h} are linearly independent (π_O sends them to distinct unit vectors). Denote their span B and define linear map on R0

           ψ(v)=v + Σ_{h∈O} (π_O v)_h r_{P_h}.

Its image is K, since ψ(v) has projection0 and ψ is identity on K. Kernel exactly B (if ψ(v)=0 then v is the indicated anchor combination; conversely anchors cancel). For every distinct actual plane P, ψ(r_P) is precisely the provisional selected parity relation ℓ_P of the earlier paid solver: all-selected triple itself, or r_P+r_{P_h} whose omitted label cancels (support≤4 selected labels), anchor zero. Hence the full finite bank of all parity relation vectors spans K, irrespective of chosen anchors. Actual physical owner weights w_P>0 (number of true rank2 rows with this homogeneous plane); anchors have zero relation and automatically retained.

For any retained parity subspace U of rank≤r, let paid planes be those with ℓ_P∉U. Retained relation vectors span dimension at most r, and each individual paid plane vector adds at most one dimension to that span. Since the entire bank spans K,

                          #paid distinct planes ≥ (t−r)_+.                  (1)

Thus actual paid physical mass L1≥ sum of the lightest (t−r)_+ plane weights even among ALL planes (the latter is conservative since anchors never paid). Duplicate relation vectors or repeated physical rows do NOT permit a rank loss by more than one per paid distinct plane; repeated physical rows counted by that plane's actual w_P when it is paid. This lower is on the measured comparator paid mass, not ACTUAL realized D of its solution (paid rows may happen to satisfy their relation).

If min dictionary deficit over all admissible S is b_min, then t≥b_min−a for every choice, so the same lower holds with (b_min−a−r)_+. A verified algebraic lower on b_min can substitute; absence of a favorable dictionary is distinct from exact physical target NO. Collision-mass surrogate of prior improvement has L2≥L1, inherits every lower. No generic positive lower for D or solver runtime.

## 2. Heavy plane rank profile, exact anchor projection bound and polynomial uniform LP certificate

Let H_τ be the set of distinct actual rank2 planes with w_P≥τ (τ>0), R_τ=span{r_P:P∈H_τ}, h_τ=dimR_τ. For any S and anchor choices, the actual heavy parity relation span is ψ(R_τ), whose exact dimension is

                r_τ=dim R_τ − dim(R_τ∩B).

Projection π_O is injective on B, so dim(R_τ∩B) ≤ dimπ_O(R_τ). The latter dimension equals the number o_τ of omitted labels actually occurring in at least one heavy plane: every heavy plane projects0 or one unit, and each occurring unit appears by definition. Therefore

                            r_τ ≥ h_τ−o_τ.                                (2)

This is independent of WHICH anchor plane was chosen, even if anchor itself light. Any retained parity span U rank≤r must pay at least (r_τ−r)_+ distinct heavy vectors by the same one-dimension-per-paid argument restricted to H_τ. Thus

   #paid planes of weight≥τ ≥ (h_τ−o_τ−r)_+.

Summing over physical weights (finite layer cake identity),

   L1 = ∫_{τ>0} #paid planes with weight≥τ dτ
      ≥ ∫_{τ>0} (h_τ−o_τ−r)_+ dτ.                                          (3)

Precisely, if 0=ω_0<ω_1<…<ω_L are distinct positive owner weights, integrate as Σ_j (ω_j−ω_{j−1}) max(0,h_{ω_j}−o_{ω_j}−r). All h ranks actual Gaussian.

One can make this lower UNIFORM over every admissible S (unknown omissions) with no supplied comparators. For each threshold construct the elementary physical label fractional omission LP:

 x_h∈[0,1] for every actual label h,
 x_h=0 for every required (non-plane/unary) label,
 Σ_{h∈P} x_h≤1 for every distinct actual rank2 plane.

Maximize Σ_{h appearing in some P∈H_τ} x_h. Every valid omitted set gives feasible indicator, so its integer o_τ ≤ floor(optimum). This LP is merely an upper bound on possible omission count, not asserted integral; solve exact rational poly-time or use any certified upper bound. Insert that bound into (3) to get a polynomial verifiable paid-mass lower across ALL valid dictionaries and unknown anchors/rank-r retained spans. The bound may be weak or zero; no claim generic small/large value. For uniform weights (1) with an independently known exact min b often simpler.

For fixed S AND anchors a stronger directly computable bound replaces h_τ−o_τ by exact r_τ=rank{ℓ_P:P∈H_τ}; its integral of (r_τ−r)_+ equals sum of the lightest t−r weights in a maximum-weight independent basis of K from these actual per-plane nonzero relation vectors. Indeed descending greedy linear-matroid basis has exactly r_τ elements of weight≥τ for every threshold (at that prefix chosen independent set spans all prefix vectors), so after removing the r largest its retained basis-weight count at threshold is (r_τ−r)_+. Any retained subspace rank r includes at most r of the independent basis owners, hence the others necessarily PAID. Duplicate vectors with differing weights are separate owner candidates for the basis, cannot both be independent. This proof gives a certificate lower, not an exact min tail algorithm or arbitrary-anchor optimum. Maximum-weight basis has componentwise largest sorted weight sequence by the same threshold rank property, so optimally strong within this particular basis-lower-bound family.

## 3. Strict actual full physical pair chart: paid fraction at least 1/7 in low-rank regime, even on easy YES

Reuse prior verified connected proper square-cubic 21× occurrence-cloud completion of any connected simple positive d*-regular bipartite pair source graph H, with n independent logical core normal labels, R logical edges (new R here denotes EDGE COUNT, not relation space; denote relation space R_line if necessary). Each logical edge row contains its two core bits and fresh mate with homogeneous normal equal to their sum. Logical distinct nonzero high labels count H_count=n+R, rank d0=n (simple graph, independent core unit normals, each distinct edge mate sum different and nonunit). Prior full chart compiler: N=21R actual physical rows/materials, 3R payload rows (three per logical row), g=6R independent private cloud groups (two groups per logical incidence), 18R cloud rows (three per group), all private group normals h,u_g,h+u_g with independent u_g and nonzero logical label h. All graph core payload planes distinct (distinct edge endpoint unit pair + unique sum); all cloud planes distinct from each other and payload, since private axes independent. Thus EXACTLY R+6R=7R distinct actual rank2 planes, EVERY physical plane weight3. No rank0/1 here (all h nonzero). Full affine odd chart dimension n+6R, G count n+R+12R=n+13R. Full ordinary parity relation completeness gives a=0 (actual rows project to triangle relations or0); direct rank check also: core triple relations independent via unique mate label, plus each cloud plane's independent private labels ⇒ relation rank R+6R=7R.

Previous exact full dictionary deficit calculation applies: any omitted high label bars private omissions from all its attached cloud groups (at least two; groups disjoint across high labels), any group contributes at most one omission. Thus max omitted count≤g, attained by no omitted high labels and one private omission per group. Exact min full-chart b_min=|G|−d−g=(n+13R)−(n+6R)−6R=R. In particular EVERY admissible S, no matter how acquired and no matter which anchors, has t=k(S)≥R. Apply (1) and exact weight3: for ANY rank≤r retained parity span,

               L1 ≥ 3(R−r)_+,
               L1/N ≥ (1/7) max(0,1−r/R).                                 (4)

Same lower on pair-collision paid surrogate L2. Thus for growing R and r=o(R) the weighted low-rank condition of previous outside-odd anchor solver CANNOT attain paid mass fraction below 1/7 on this full chart, irrespective of anchor optimization, span choice, or alternate admissible dictionary. This holds even on the bounded-treewidth cycle case where actual quadratic cut-signature DP solves full chart with bounded width; also on graph expander cases where that width premise fails for every basis. It is a real METHOD-comparator obstruction, not a lower bound on actual best physical near word, actual optimizer performance, or exact solvability.

Indeed this is a true easy YES family. The earlier full chart proof establishes actual exact target words affine-span the full original real and binary charts: choose allzero core or any singleton selected core, fill mates; these true core differences span all core directions. For each private group its actual logical label selected bit can be0 in some true exact word (allzero core for a core label, or select one endpoint for an edge mate), enabling either of its two private phases independently. Thus every private direction spanned by true exact-word differences. So no target-safe PROPER affine restriction retaining ALL true targets can fix the full-chart structural bound (4), subject to more general nonlinear/equivalent chart changes not being excluded. Actual optimal legal D is0.

Safe private canonicalization demonstrated in prior proofs instead sets actual p_g=0 and other phase bit q_g to complement logical clone, all cloud rows exact regardless of logical odd state. Any exact logical target extends; restriction preserves existence, not all true private modes. Then only high logical labels remain nonzero distinct, cloud rows automatic rank1 (constant0 plus complement), choose all independent core labels selected and omit every edge mate label (one per payload plane, unique anchor and no other plane occurrence). Canonical chart b=0, all residual parity relations trivial/none and paid L1=0. Ordinary 2SAT on positive pair constraints gives exact actual physical backfill. This escape is already verified; no universal canonical phase parser/recourse asserted. The bound (4) exposes obstruction before such safe nonlinear/existence-preserving preprocessing, not a universal limit after it. No new raw, high-girth transfer only if independently verified repeated actual chart/owners preserving argument.

## 4. Scope

The anchor projection and heavy rank inequalities apply exactly to original actual plane relation owners and the measured retained parity-span comparator. They do not constrain a solver that happens to satisfy paid planes, chooses different necessary equations, performs safe private recourse, or leaves this specific relaxation. They provide structural rejection/lower certificates for the new rank-density acquisition and a genuine uniform actual family where low weighted rank cannot be guaranteed, while the same family still has zero physical legal optimum. This prevents falsely promoting the conditional polynomial near method to an all-input solver. No NP inclusion established.
