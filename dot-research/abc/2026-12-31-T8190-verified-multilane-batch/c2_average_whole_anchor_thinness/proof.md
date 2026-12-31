# C2 short inputs: average whole-anchor projection thinness and common whole-cloud subspace inverse

This strengthens the near-line/few-small-cluster result of c2_almost_diameter_chords_local_line_clusters. It derives a thin-projection statement about the COMPLETE actual horizontal anchor block in its actual collinear-column direction, rather than just its short edges or individual components. The result is averaged across the available height/block/column triples; it must not be asserted at every particular height. In the original target short-bit regime b=O(d) it forces this thinness for a 1−o(1) fraction of those triples. It then upgrades the earlier global line/plane alternative from local components to complete clouds at almost all heights/blocks.

## 1. Inputs and uniform averaging window

Use the q=16 grouped table extraction of height K=Θ(d), with m=floor(K/5), as in the previous sliding-window proof. Fix the original q^K actual column representatives, with varying individually collinear physical center directions d_t (unit). Use all required original singleton anchors in horizontal blocks of heights h≥3. Their distinct actual scalar projection order and contiguous logical subblock intervals in each column follow from the exclusive true ball tests. In particular the positive curvature width W_I(t) is the anchor projection span times its strictly positive convex-secant slope range, and along nested blocks both factors are nonincreasing as one descends. The log range of nonzero W is O(1+b) uniformly in blocks/columns by fixed-degree algebraic height, under both-end rational/bounded-degree algebraic bit-height b<c m².

By the almost-diameter local shape inverse, for EACH usable height h∈[3,K−m] all but e^(−Ω(m)) fraction of its blocks are of one of these two types:
* one physical almost-subdiametric graph component, complete anchor stock within a thin line tube of transverse width O(ηD), with D=diam(I) and common projective short-chord sine≤η;
* several such components, complete stock split into ≤8 true actual spatial groups each of diameter O(sqrt(δ+η)D).
Here δ=η=e^(−m/1000). The inverse holds for every such height by the already verified sliding-window local chain argument; the uniform exceptional proportion can be absorbed into absolute exponential constants. In addition the previous global short-chord degeneracy packet gives at these heights all but e^(−Ω(m)) fraction of blocks for which every individual original short chord (length≤D/4) has aperture <e^(−m/100) on all but an e^(−Ω(m)) fraction of original actual columns. If a good one-component block is involved, pick one such actual short chord as its common line direction; it exists by singleton stock size. The potentially huge number of short chords is NOT union-bounded over columns.

Define the true whole-anchor projection span
          L_I(t)=max_{p∈I} d_t·p − min_{p∈I} d_t·p.
This is the actual scalar span from the physical convex-anchor sequence, not a projected model of a component. Let ε=e^(−m/4000), absorbing the absolute cluster diameter constant O(e^(−m/2000)) for large m, and put ζ=√ε=e^(−m/8000). Thus every small group of a good multiple-component block has actual physical diameter≤εD.

Choose a horizontal root uniformly from all blocks of height K−m, then choose each logical child uniformly while descending to height 3. The attained block at each height is uniform over all blocks of that height. For the main average use heights h=6,…,K−m; there are H=K−m−5=Θ(m) such heights for large m. Starting at height≥6 ensures every relative three-step descendant used below still has height≥3 and a positive W. Choose the column t independently uniformly among the original fixed q^K representatives.

## 2. Single component: actual whole-projection thinness for most columns

For a good single-component block choose its short reference chord unit e0 from §1. For each column outside that chord's own e^(−Ω(m)) exceptional fraction, |d_t·e0|<e^(−m/100). From the local near-line property every almost-subdiametric edge has unit direction within projective sine η of e0, hence absolute d_t projection on that edge's unit direction at most e^(−m/100)+2η. The physical graph is connected, and exact component packing gives a shortest path of at most eight such edges between any two anchors. Each edge is no longer than D. Along this actual path,
          |d_t·(p−q)|≤8(e^(−m/100)+2η)D < ζD
for all sufficiently large m. Thus
                        L_I(t)≤ζD                           (A)
for most actual columns of each good one-component block. This uses only the aperture exceptional set of the one chosen real chord e0 and a deterministic geometric bound on all other directions, not an unjustified simultaneous aperture assertion over all chords.

## 3. Multiple components: wide full projection incurs a large expected real curvature drop

Let I be a good multiple-component block of height h≥6, with its ≤8 actual groups of diameter≤εD. For any fixed real column t, the scalar d_t projections of each group lie in a real interval of length≤εD. Merge overlapping intervals. Their union consists of at most eight closed disjoint intervals with total length≤8εD. The actual projected anchor intervals of the q³ distinct relative three-step descendants of I are disjoint, since the logical horizontal blocks are contiguous in this very column's strict anchor order. At most seven descendant intervals can meet two of the merged component group intervals: each such interval crosses one of at most seven separating gaps, and no two disjoint descendant intervals can cross the same gap. All other relative descendants I' have
                        L_{I'}(t)≤8εD.
Suppose the TRUE complete parent projection is wide, L_I(t)>ζD. For a uniformly chosen relative three-step descendant, with probability at least 1−7/q³, we therefore have
      L_{I'}(t)/L_I(t)≤8ε/ζ=8ζ,
      W_{I'}(t)/W_I(t)≤ L_{I'}(t)/L_I(t).
The second inequality is exactly monotonicity of the actual adjacent convex-secant slope ranges on contiguous nested blocks. Hence the log W drop on such a successful jump is at least c_1 m, for example c_1=1/16000 and sufficiently large m. This is the geometric event linking actual spatial clusters to actual scalar curvature cost; it remains true if the logical order of children differs among columns. Crucially a wide parent is defined from the complete anchor span, not the sizes of its already separated components.

## 4. Overlapping jumps and a simple O(b/m²) averaged inverse

Fix any actual column t and use the random root+chain of §1. Let W_h>0 be its actual width at the reached block of height h. All W are monotone along the nested chain. For every h≥6 through K−m put
                    D_h=ln(W_h/W_{h−3})≥0.
Even though these three-step jumps overlap, deterministically
         Σ_{h=6}^{K−m} D_h ≤ 3 ln(W_{K−m}/W_3) ≤ C(1+b).   (B)
Indeed each adjacent nonnegative log drop is counted at most three times. Conditional on the current block at height h being good multiple-component AND wide for this t, §3 gives E[D_h | current and preceding choices]≥c_2 m. No independence of the future/ past block types is assumed. For all other events the drop is nonnegative. By linearity of expectation applied to (B),
      Σ_h Pr{good multicomp parent reached at height h is wide for t}
                              ≤ C'(1+b)/m.                   (C)
This holds for every fixed t, independent of its original direction or the others. Average over the actual original columns and divide by H=Θ(m), using uniform current blocks at each height. It follows that the fraction of height/block/column triples belonging to such good multiple-component wide parents is at most C''(1+b)/m².

Combining (C) with the good-single-component bound (A) and the at-each-height exceptional shape and short-direction block rates, we obtain the full physical inverse
       Pr_{h uniform, I uniform at h, t uniform}
              { L_I(t)>ζ diam(I) }
                    ≤ C_3 (1+b)/m² + e^(−c_3 m).             (D)
The true widths and diameters are those of the complete original horizontal anchor stocks. The constants are absolute and H=Θ(m) for the selected sliding range. This result is an average bound over every involved object; in particular it does NOT say that a specific height chosen in advance or every physical column must have thin projection. The good-shape inverse used above assumes b<c m²; at the target bound b=O(d)=O(m), (D) tends to zero as O(1/m), with a true relative exponential projection thickness ζ.

Unlike previous rare-event chain proofs, this does not even require a conditional Chernoff estimate for the average: the nonnegative overlapping drop budget suffices. A related consequence is that for any fixed t the expected number of wide good multi-component parents along its length-Θ(m) random chain is only O((1+b)/m). At logarithmic bit height this is O(1), not a macroscopic portion of the levels.

## 5. A common whole-stock line/plane alternative

Let a_m=C_3(1+b)/m²+e^(−c_3m) denote the bound in (D), capped by one if needed. Work in the informative regime a_m→0 (in particular original logarithmic bit target). For each column t let f(t) be the failure proportion of (A) over the uniform height/block distribution. Then E_t f(t)≤a_m. At least a 1−sqrt(a_m) fraction of the fixed original columns are **regular**, meaning f(t)≤sqrt(a_m). This threshold is purely a counting choice, based on actual projections on complete blocks.

Put kappa=sqrt(ζ)=e^(−m/16000). There are two exact alternatives.

**Regular columns with two directionally separated normals.** Suppose two actual regular columns t_1,t_2 have |d_{t_1}×d_{t_2}|≥kappa. For at least a 1−2sqrt(a_m) fraction of all height/block pairs, (A) holds for both fixed columns. Let e be the unit direction perpendicular to their span. For every actual chord y=p−q in each such COMPLETE stock I, both |d_{t_1}·y|, |d_{t_2}·y|≤ζD. The two-row linear map restricted to their span has smallest singular value at least kappa/√2 (det Gram = cross², maximum eigen≤2). Therefore
               ||proj_{e⊥} y|| ≤2 ζD/kappa=2sqrt(ζ)D.
Thus the whole stock lies within transverse thickness O(sqrt(ζ)D) of a real line parallel to one fixed common direction e, not simply several parallel short-edge components. It holds on almost all height-block pairs, with no assumption on separation between component offsets.

In addition choose one such whole-line block on which at least 1−O(sqrt(a_m)) of original columns satisfy (A); this exists by the average failure bound and the abundance of these blocks for a_m→0. Its actual diameter pair has unit direction within O(sqrt(ζ)) projective distance of e by the just proved whole-stock bound. Each column satisfying (A) on that block consequently has |d_t·e|≤O(sqrt(ζ)). Hence most original actual column directions lie in a common narrow plane cone around e⊥. The full-stock geometry and the query-direction side are aligned; the same fixed two normals used in the proof need not occur in every vertical prefix. 

**Otherwise all regular directions nearly parallel.** If no pair of regular actual columns has such cross magnitude, fix any regular direction d0. Every regular direction is projectively within angle sine<kappa of d0, giving one dense near-parallel direction cluster among all original columns. For at least a 1−sqrt(a_m) fraction of height-block pairs, (A) holds for d0. This says the whole physical anchor cloud, with arbitrary degeneracies and arbitrary component offsets, lies in a slab of thickness ζD normal to the common actual direction d0.

This extends the previous global short-chord near-line/near-plane dichotomy to the **entire** physical anchor clouds at almost all block-height pairs under logarithmic bit height. It is a strong form of coherent narrow geometry that emerges from averaged bit/curvature budget, not an imposed aspect hypothesis. It does not imply identical centers, exact parallelism or a single fixed line containing all anchors of all blocks: translations/offsets can differ. It also does not assert exact slab thinness on every ancestor of a selected individual vertical prefix, nor rule out extremely tiny nonzero slopes compatible with those thin groups.

The remaining obstacle is to exploit this complete-cloud geometry, together with the dual slope-rank/critical full-retarget circuits, to obtain an unrestricted C2 contradiction rather than another inverse. No such contradiction is claimed here.

## 6. Independent actual physical controls

Run node check.js. Six exact real integer anchor-stock banks (q=4,8,16 descendant arities) use actual collinear-center exclusive balls and two well-separated spatial groups whose x-projections are respectively wide or extremely narrow. Their true scalar intervals, gap-crossing child count, and exact convex-anchor W ratios are verified; the small clusters are physical sets. For every anchor its true own-ball sign and selected extreme/adjacent true miss signs are checked, and the entire singleton relation in these banks follows analytically from their equal perpendicular norm and distinct integer x coordinates. Two separate real connected line stocks with almost-perpendicular actual center directions use exact tangent parabola-derived spheres, testing all true singleton signs and the complete thin projections; their overlapping-jump product telescoping is checked exactly (the log identity in (B) follows from that positive product). Two further whole near-line stocks have exclusive true sphere columns in both independent coordinate directions using their exact strictly convex scalar functions; all original true signs are tested and the two-independent-projection physical tube criterion checked. These are actual exact interface controls, not low-bit full hard dyadic-table realizations.
