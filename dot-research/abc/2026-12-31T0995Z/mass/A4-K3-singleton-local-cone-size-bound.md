# A4: a unified local-cone singleton-mass bound — at least fourteen sites at 33/14, twenty with uniform support

## 1. Main statements

This strengthens and substantially simplifies the preceding finite-size N≥13 theorem for the literal Euclidean R³ fixed-K3 gap. The key is to bound the positive weight of candidates missing just one full-hull extreme target by the number of *actual remaining nonextreme targets* outside the local lower triangle's cone. This is a direct weighted argument, not a geometric search or finite enumeration.

Use source 0, full nonzero physical stock V of size N (all sites candidates and targets), integer optimum K=3, feasible fractional weight total W and normalized probability μ on its positive support of size n. Put δ=1−1/W. Work in the interesting high-gap regime W<4/3, i.e. δ<1/4, or equivalently 3/W>9/4. The previous intrinsic radial and refined lower graph results apply automatically because W<3/2 gives the strict inverted hemisphere by main G21.

Let T be the three actual supported labels of the unique common refined lower triangle, with total normalized weight t>0, and let q be the number of genuinely radially buried positive support labels projecting into its strict interior. The previous overlap result implies q≥2 here and
             B ≥1−3δ+t,   B≤qδ/2,
             δ ≥2(1+t)/(q+6).                                   (1)

Then the new global size inequality is
                             δ ≥ 2/(N−q).                         (2)

Consequences:
- If K=3 and 3/W≥33/14 (δ≤3/14), the earlier radial theorem gives q≥4, and (2) gives N−q≥ceil(28/3)=10. Therefore the full actual stock has **N≥14** nonzero sites.
- In the general regime 3/W>9/4, combining (1) and (2) yields
                    δ ≥ (4+2t)/(N+6) > 4/(N+6).
  In particular the ratio is strictly less than 3(N+2)/(N+6). Integer q further sharpens the bound for odd N: δ≥4/(N+5), i.e. ratio≤3(N+1)/(N+5), as proved below. In this regime N≥12 automatically.
- If a feasible normalized positive support is **uniform** and the ratio≥33/14, the full stock in fact satisfies **N≥20**, using the main monograph's small-cap pair-count theorem in addition to (2).

We also prove a stronger variant taking into account the number of nonextreme labels among the three local triangle vertices and the remaining outside nonextreme target count. For N=14 at the high threshold it yields additional necessary local structure. None of these results asserts an example realizing the stated minimal allowed sizes, or improves the unrestricted asymptotic 33/14 lower construction. The previous N≥13 theorem remains a valid weaker consequence; the present theorem supersedes it numerically.

## 2. Actual extreme targets and the local cone hull

Invert physical coordinates as usual: candidate b=u/||u||² covers physical target t iff its inverted point z=t/||t||² satisfies 2b·z>||z||². Thus its covered inverted-target region is the open ball centered b with radius ||b||, source 0 at the boundary.

Let P=conv({0}∪V*) be the **full** inverted hull and E its set of nonzero extreme vertices, h=|E|. Every such vertex is an actual target. Any candidate covering all of E also covers every nonzero point of P, since for a nonzero convex combination z=∑ λ_i z_i with z_i∈E and ∑ λ_i≤1,
        2b·z=∑ λ_i 2b·z_i >∑ λ_i||z_i||² ≥||z||².
The first inequality is strict because at least one coefficient is positive; the last is convexity of squared norm including the unused weight on 0. Therefore when K≥3 every actual candidate misses at least one extreme target.

The same convexity gives the following local propagation. In the chosen hemisphere chart, each q local buried label projects into the strict interior of the refined lower triangle of T and lies above its lower plane. Its lower projected point belongs to the convex hull of the three chart vertices. Projective inversion preserves convex combinations with the explicit positive height reweighting, and the buried site's actual inverted point is a shorter radial multiple of its lower counterpart. Hence all q inverted targets belong to
                           P_T=conv({0}∪T*).
Call this the local cone hull (bounded polytope). A candidate covering the three actual T demands covers all nonzero points of P_T. The q local labels are genuinely radially buried in the positive-support hull, hence are **not** full extreme labels in E. The three local triangle vertex labels themselves are separate from these q.

Define:
 - T_E the subset of the three T vertices that are full extreme labels;
 - r=|T\T_E| the number of nonextreme actual targets among the three T vertices (0≤r≤3);
 - L the number of full nonextreme target labels whose inverted locations are outside P_T.

The q buried supported targets and the r nonextreme T vertices are distinct nonextreme actual labels inside P_T; the L are outside. Consequently
                         L+r ≤ N−h−q.                            (4)

Since δ<1/4, any four actual target rows have a common positively supported covering candidate, by a union bound on their normalized omitted masses (≤4δ<1). This fact gives, in particular, for each actual outside target z one candidate c_z that covers all three T demands and z. No independent per-target fractional selection is assumed: c_z is a genuine single candidate covering these four actual demands.

## 3. Singleton-miss mass and its upper bound via actual pair failure

Call an actual candidate a singleton-miss candidate if it misses exactly one extreme target in E. Different singleton classes are indexed by their unique missed extreme labels. Denote by μ₁ the normalized weight of the positively supported singleton-miss candidates. (A zero-weight candidate can still be used in an integer pair.)

By the preceding observation every positive support candidate misses ≥1 extreme target, and those not singleton miss ≥2. Each extreme target itself misses at most δ mass. Therefore
                         2−hδ ≤ μ₁.                              (5)

Partition the singleton candidates into three categories:
- **Inside:** unique missed extreme belongs to T_E. Their weight is μ_in.
- **Good outside:** unique missed extreme is outside T_E, and the candidate additionally covers all r nonextreme T vertices. Such a candidate then covers every T vertex (since all extreme ones are not its unique omission), hence covers the entire local cone hull P_T. Their weight is μ_good.
- **Bad outside:** unique missed extreme is outside T_E, but the candidate misses some nonextreme T vertex. Their weight μ_bad≤rδ, by the union of the r actual demand omission sets.

They partition every singleton candidate, so μ₁=μ_in+μ_good+μ_bad. We show for L≥1 the stronger bound
                 μ_in+μ_good ≤ (L+1)δ/2,
                 μ₁ ≤ [r+(L+1)/2]δ ≤ (r+L)δ.                   (6)

**Inside candidates must miss at least two outside targets.** Suppose b is an actual inside singleton missing extreme i∈T_E. For every outside target z, pair b with c_z defined above. The pair covers all extreme targets (b covers all but i and c_z covers i), the local cone hull (c_z covers T), and outside target z. But by K=3 the pair must miss some target, necessarily another outside target that b misses. If b missed no outside targets, or missed exactly one z, one of these pairs would already cover everything. Thus every inside singleton misses at least two outside targets. In particular if L=1 there are no inside singleton candidates. This conclusion holds for actual candidates even of zero fractional weight.

**Cross-class good outside candidates require a common outside miss.** Two good outside candidates whose singleton classes differ cover every extreme and every target inside P_T. Since K≥3 they miss some outside target together. Thus their subsets of missed outside targets intersect. Also a good outside candidate and any inside singleton candidate have different singleton labels (outside versus inside), so this pair covers all extreme targets and P_T as well, and their outside omission subsets must intersect.

If there is a good outside candidate missing *zero* outside targets, no inside singleton candidate can exist and no good outside candidate of a distinct singleton class can exist, by those pair-failure statements. Thus μ_in=0 and μ_good lies in just one singleton class, whose total weight ≤δ because it misses one actual extreme demand. This immediately gives (6) for L≥1.

Otherwise every good outside candidate misses at least one outside target. Let μ_good,1 be the mass of good outside candidates missing **exactly one** of the L outside targets. This mass is at most δ. Indeed if they all belong to one singleton class, the class bound gives δ. If two distinct classes occur, cross-class common-miss forces their singleton outside miss target to be the same z; comparing every other one-outside-miss candidate against a different such class forces it also to miss this same z. Thus the entire mass is at most δ by that row's omission capacity. No further assumption on good candidates with more than one outside miss is needed.

Now sum normalized omitted masses over the L actual outside targets. Their total is at most Lδ. Inside singleton candidates each contribute at least twice their own weight. Good outside candidates contribute at least twice their own weight except the one-outside-miss mass μ_good,1, so
 Lδ ≥ 2μ_in+2μ_good−μ_good,1 ≥2(μ_in+μ_good)−δ.
This proves (6), including the zero-miss case separated above. Notice the argument would fail for arbitrary unrelated copies of targets: it uses that any two actual candidates are insufficient when K=3, and that the local q buried support labels are themselves actual target labels all within P_T.

If L=0 and any actual singleton candidate exists, choose a common candidate covering all three T demands and that singleton's unique missing extreme target (at most four demands). The pair covers every extreme and all nonextreme (which now lie in P_T), contradiction. Hence there are no singleton candidates at all, and then (5) yields hδ≥2.

## 4. Derive the full finite-size obstruction

If L≥1, combine (5), (6), and (4):
      2−hδ ≤ μ₁ ≤ (r+L)δ ≤ (N−h−q)δ,
and rearrange to prove (2). If L=0, hδ≥2 and N−q≥h since the q local buried labels are nonextreme, giving (2) again.

Likewise for L≥1 retain the stronger coefficient in (6) to obtain
                2/δ ≤ h+r+(L+1)/2,
                δ ≥ 4/(N+h−q+r+1),                              (7)
where the second bound follows by substituting (4). The first form is often stronger when the actual outside target count L is smaller than its counting upper bound. These refine the singleton-clique conditions of the prior package; the proof of (2) itself needs no clique or carrier-triangle counts.

To see q≥2 under δ<1/4, if q=1 its unique local weight B is ≤δ−μ(v) for any different positive support site v (a pair misses some actual row when K≥3). But (2) of the earlier overlap theorem gives B≥1−3δ+t, implying δ>1/4, impossible. Thus pair averaging among q labels gives (1). Combining N−q≥2/δ with q≥2(1+t)/δ−6 yields N+6≥(4+2t)/δ, proving the strict ratio bound claimed in §1.

For integer parity, put a₀=2/δ. We know q>a₀−6 (strict because t>0) and N−q≥a₀. For even N these directly give a₀<(N+6)/2. For odd N=2k+1, if a₀>k+3, integer q>a₀−6>k−3 implies q≥k−2, giving N−q≤k+3<a₀, impossible. Thus a₀≤k+3, δ≥4/(N+5). In the high-gap regime δ<1/4, q>2 so q≥3 and N−q>8 so N−q≥9; hence N≥12. For the 33/14 threshold, q≥4 by (1) and δ≤3/14, and N−q≥10 by (2), proving N≥14.

For N=14 at this threshold necessarily q=4, local t≤5δ−1≤1/14, and n≥12 by combining (1) with 1−t≤(n−3)δ/2 as in the prior N≥13 proof. The stronger (7) yields additional local restrictions. If h=6 or h=7, (5) gives μ₁>0 so L cannot be zero. Plug N=14,q=4 into (7), and δ≤3/14, to obtain h+r+11≥ceil(56/3)=19, i.e. h+r≥8. Thus h=6 requires r≥2 nonextreme T vertices; h=7 requires r≥1. These are necessary patterns, not constructions showing N=14 possible.

## 5. Uniform support strengthening to N≥20 at ratio≥33/14

Suppose positive support on n labels is uniformly weighted. Each pair of positive support labels can be missed together by a genuine row (K≥3), and every row misses at most floor(nδ) labels. With δ≤3/14 this first gives n≥ceil(2/δ)≥10.

We use the established main monograph finite cap counts, Section 17-segment, including its two-set argument: on n≥6 generic points in R³ at most 3n−6 unordered pairs are isolatable by a two-point halfspace trace; on n≥11 generic points at most 6n−18 unordered pairs belong to a halfspace trace with at most three labels. These are the prior main results, not newly proved here. They also bound our arbitrary finite support's pair witness counts: each missed row is a closed halfspace (ordinary non-strict complement of a strict coverage test). Translate each of the finitely many chosen pair-witness planes slightly to make all its supported signs strict while preserving the trace; then perturb the points to generic position, preserving these strict traces simultaneously.

For n=10 the row omission budget is at most two, so all 45 pairs would be isolatable, exceeding 3·10−6. For 11≤n≤18 the omission budget is at most three, while every one of binom(n,2)>6n−18 pairs must belong to such a trace, impossible by the main three-cap theorem. Thus n≥19.

If N already≥20 done. Otherwise n=N=19. Uniform weights make t=3/19 and B=q/19, so (1) gives
 q ≥ ceil(19(1−3δ)+3) ≥ ceil(19·5/14+3)=10.
The new size inequality gives N−q≥ceil(2/δ)≥10, contradiction to N=19. Hence N≥20. This argument needs only uniform feasible support at the stated ratio, not minimality of its weights; if weights are an optimum then the largest integer omitted count s satisfies δ=s/n exactly by uniform rescaling to the tightest coverage row, consistent with the replay.

The result does not imply existence at N=20 or that the original main 28m-support construction can be shortened.

## 6. A sharper four-buried-label incidence consequence

At the threshold δ≤3/14, if the common local triangle has q=4 buried support labels, then **all four labels cover every actual target row that misses any two of the three T vertices**. To see it, choose any such row and supplement it with a missed row for each other vertex pair (exists by K≥3). The common lower point implies each includes its own third vertex. Their intersection mass is at least 1−3δ+t≥5/14+t and all intersection labels are among the four local buried labels by the refined M-matrix argument. If only three or fewer belonged, the pair-weight inequality would bound their total by 3δ/2≤9/28<5/14, contradiction. As the first chosen row was arbitrary, every such row contains the whole quartet.

Moreover each of the four individual weights is at least B minus the weight of the other three, hence
          μ(p_i) ≥1−(9/2)δ+t ≥1/28+t.
This is an incidence and weight rigidity condition, especially relevant to any minimal-size N=14 candidate (where q must be exactly four); it is not a new lower example.

## 7. Independent exact controls

The standalone rational replay checks the singleton mass argument on 8,104 weighted abstract omission-pattern banks with one to four outside targets and zero to three nonextreme T vertex targets, multiple disjoint singleton classes, one-outside-miss class overlap, inside candidates charging at least two outside rows, and the allowed zero-outside-miss single-class case. Every bank verifies the one-outside-miss mass bound and both versions of (6) by independently summing actual class and target omission loads; six control patterns attain each displayed inequality's upper limit. Some of these abstract banks relax additional geometric pair-failure requirements and are expressly sanity controls of the mass counting, not actual Euclidean K3 instances.

It also enumerates 2,600 finite integer stock/support/buried counts under the exact necessary inequalities and finds N≥14, checks 496 uniform-support arithmetic cases using the main small-cap bounds and finds N≥20, and checks 317,927 compatible rational δ/q/N parity cases. These arithmetic tests are independent of the proof and do not assert feasibility of the first surviving sizes. The earlier actual shared-site rational geometric replays verify the underlying radial classification, local triangle and cone containment; the present improvement needs no coordinate search.

Files A4-K3-singleton-local-cone-size-bound-replay.js and -data.json. Dependencies: A4-radial-outer-support-K3-equivalence.md, A4-lower-graph-support-refinement.md, A4-lower-triangle-overlap-refined.md (local mass and chart geometry), A4-inverted-hull-Delaunay-deletion-cover.md (convex hull coverage propagation), main 17-depth G21 and 17-segment small-cap counts. The earlier A4-K3-threshold-thirteen-sites.md is superseded numerically by this simpler mass result but its graph clique and carrier-triangle structural conclusions remain valid.
