# A3 complete sharp unicyclic residual coefficient 2 (all exterior gate targets, ties allowed)

## Main theorem

Let P be a finite distinct planar point set, no three collinear, with arbitrary distance ties. Let G be a strict station navigating straight-edge graph of cycle rank beta=|E(G)|-|P|+1=1. Let F be the complete compulsory nearest edge set (including all ties), W_0=W(F), B=W(E(G) minus F). There exists a plane strict navigating graph J on the same points which retains every original bridge and bridge cut, retains every original RNG-good edge, and satisfies

W(J)-W_0 <= 2 B.

The already frozen seven-site near-equilateral family a3-cycle-one-lower-two has unique nearest, unique unrestricted optimum beta1, and ratio (C_opt-W_0)/(U_opt-W_0) tending to2. Therefore the worst residual tax for unicyclic unrestricted optimizers is **exactly2 as a supremum**, including genuine tie-free GP; the upper applies even with ties. beta=0 remains exact equality. This closes the original length-price question at bounded cycle rank1, not the general beta>=2 question and not the unit-price problem.

The earlier partial results already prove this bound when there are at most one RNG-defective edges, or two such edges that do not properly cross one another, even with arbitrary exterior bridge targets. The earlier geometric count theorem ensures q_RNG<=2 beta=2. The only remaining case was two RNG-defective original edges properly crossing with genuine exterior targets. This packet proves it, completing the theorem.

## 1. Previous exact ingredients and notation

Use the separately proven:
(a) bridge rigidity and inward gate dominance, including preservation of all original bridge cuts with all strong-Gabriel internal edges;
(b) all open-lune RNG-good edges are strong Gabriel and individually admissible for actual station targets (a proper crossing with a direction that improves a real target implies at least one endpoint of the crossed admissible edge improves the source);
(c) every real target on a unicyclic block has one possible weak local minimum (true target itself or outward bridge inward gate), hence every strict sublevel induces a connected interval on its cycle. In particular for any original directed cycle edge s->u the improving sets of all its covered real targets are nested terminal suffixes of the complementary path s...u;
(d) the two-defect tight cluster theorem: deleting the two open-lune RNG-defects of the unique cycle C splits it into disjoint internally strictly navigating paths A and B with diam(A),diam(B)<K, where K=min cross distance. At a closest pair x in A,y in B, the original defects are xu and yv with u in B, v in A; x,v are endpoints of A, y,u endpoints of B. All cross distances >=K, and convex hulls of A,B are disjoint. Every retained base edge crossing xu is internal to B or an outward bridge with inward gate in B; all blockers of yv belong to A instead. These facts were proved, not inferred from numerical controls. In particular xy is itself RNG-good: no internal third station can be an open-lune witness due to the cross minimum, and any exterior witness would yield an inward gate inside C as a witness, impossible.
(e) the short later-endpoint lemma: if an original defective directed edge s->u crosses any retained RNG-good internal path edge, the later endpoint in its complementary path improves all original targets and lies within |su| of s. For a crossed bridge, its inward endpoint improves all and lies in the open diameter disk of su. This was proved in a3-unicyclic-one-rng-defect-sharp and applies to two defects as long as **all** retained edges are RNG-good.
(f) least-angle visible-spoke and common-first-blocker localization from the earlier A0125 angular visibility work, reproduced below where needed: with a plane base, use first contact p of a guide from s and chosen improving endpoint w of the contacted base edge, then least-angular true station in triangle (s,p,w). The resulting spoke is base-visible, lies in that triangle and inherits all designated targets. The empty wedge implies every base-visible true segment crossing it properly must cross original truncated guide sp. For two plane underlying guides, a proper crossing of their replacement spokes forces the SAME first contacted base edge. This is the exact previously proven empty-wedge localization, including common-source or common-terminal-endpoint guides.

We prove the remaining crossing-defects case. Denote retained base E0=G minus {xu,yv}; all its edges are RNG-good. Let L1=|xu|, L2=|yv|, W=|uv|. Then K<=min(L1,L2), and the proper crossing of the two original segments gives

K+W < L1+L2

by splitting at their interior crossing and strict triangle inequality. All compulsory nearest edges are retained because any such edge is RNG-good even with ties.

## 2. Choose a lower lifted diagonal, exact for ties and all actual targets

The crossing four endpoints x,u,y,v form a convex quadrilateral. Let p be their crossing point, write
p=(1-lambda)x+lambda u=(1-mu)y+mu v,
where lambda,mu each strictly between0 and1. Choose the names of the two components and defective edges so that the interpolation of squared norms along yv is no greater than interpolation along xu:

(1-mu)|y|²+mu|v|² <= (1-lambda)|x|²+lambda|u|².

At least one such ordering always exists by real comparison; if equality holds either choice is valid. This is exactly the local Delaunay diagonal criterion in lifted form, without needing any generic-circle assumption or strict incircle sign.

For any true or arbitrary Euclidean query t, subtracting the same affine expression 2 p dot t - |t|² gives
(1-mu)|y-t|²+mu|v-t|² <= (1-lambda)|x-t|²+lambda|u-t|².
If u strictly improves x toward t, the right is strictly below |x-t|². Thus at least one of y,v strictly improves x toward t. Use original complementary cycle path
x ... v, y ... u.
Nestedness makes the better-later choice y a common strict helper for ALL true targets originally covered by x->u: since either y or v is in the terminal suffix, y and then every vertex of B are in it. Similarly for reverse original direction u->x, complement
u ... y, v ... x
and y/v alternatives imply v and then **every station in A** strictly improves u toward ALL original u->x-covered targets. This is a genuine statement for all original exterior gate targets, not just internal stations; it invokes the prior exact suffix theorem which covered exterior targets.

Consequently we can replace the forward direction x->u by fixed cross edge xy. For reverse original direction u->x we may use ANY A vertex, in particular the potential guide uv. These two directions of the removed e1 are fully accounted for, with strict comparisons even if the two lifted diagonal heights coincide.

Since xy is RNG-good globally, it is strong Gabriel and is plane with E0; also it cannot cross any original bridge: the earlier inward dominance would put that bridge's cycle gate in its open diameter disk, making xy RNG-bad. These conclusions use the genuine global witness transfer and not merely a local incircle property. Put E*=E0 union {xy}; this is a plane admissible base, all compulsory F retained. The three guides yv (both original directions) and uv (only directed u->v) and xy (fixed) are mutually noncrossing geometrically before considering base blockers: yv is a diagonal of the quadrilateral, uv and xy are two sides, the guides yv and uv meet at v only.

## 3. Exact short repair for direction u->v, whose entire A cluster is improving

Aim to cover all original u->x directions, assigned to the substitute uv. If uv visible through E*, keep edge uv, cost W. Otherwise at its first crossing with a base edge f at z choose a common improving endpoint w. The possible crossed edges are internal A path, internal B path, or original bridges. The fixed xy cannot cross uv because they are quadrilateral sides.

- If f is a bridge, use its inward gate. It improves all designated targets by bridge dominance applied to u and v (v improves by Section2), and lies inside open diameter disk of uv, cost from u <W.
- If f is internal B, one endpoint improves each designated target by admissibility. Use terminal suffixes for ORIGINAL direction u->x, whose complementary path begins u...y...v...x. The later endpoint along u...y then improves all targets. It lies in B, so its distance from u is <K<=W by tight cluster (W is a cross distance).
- If f is internal A, BOTH endpoints already improve all designated targets by Section2. Choose its endpoint b which occurs earlier on A path from v toward x (closer along that internal path to v); let the other endpoint be a. We prove |ub|<=W. If |ub|>W=|u-z|+|z-v|, then necessarily |zb|>|zv|. Thus |va|<=|vz|+|za|<|zb|+|za|=|ab|. Since A is a strict greedy path, its distances from endpoint v strictly increase along v...x, so its earlier b has |vb|<|va|. Proper crossing excludes v from f. Hence v is a strict open-lune witness against f, contradiction to retained RNG-good. This proves the short choice for A too.

In every case w covers the complete assigned true target set and |uw|<=W. Intersection z already improves all designated targets since it is on open uv. Triangle conv(u,z,w) lies in the closed radius-W disk and all relevant strict target disks except at u. Take the least-angular true spoke in this triangle. By empty-wedge visibility it is E*-visible, covers ALL original u->x targets and has length<=W. Call this spoke U. If uv unblocked, U=uv.

## 4. Repair locally lower original diagonal yv

If yv visible to E*, simply retain it, charging its one length L2. It pays both original directions and no repair for them is necessary. Otherwise repair its two directions as follows.

Forward y->v: use original short later-endpoint lemma at first crossing and least-angular spoke. This gives Y=one E*-visible actual edge of length<=L2 covering every original y->v target. The blocker must lie on A side (Section1(d)); if internal path edge, its chosen endpoint is the later in the original complementary path y...u...x...v, i.e. earlier on A from v toward x. If a bridge, choose inward gate in A.

Reverse v->y: at its first crossing with E*, the ordinary short-endpoint lemma yields a common helper w in A (internal A endpoint or inward A gate, opposite-cluster blocker property). Here |vw|<K by tight cluster. We want a visible repair remaining within A, rather than the longer  L2 bound. Treat actual segment vw as intermediate guide, covering the entire ORIGINAL v->y true target set. If it is E*-visible, take it.

If vw crosses E*, any crossing must be internal A edge or bridge anchored in A: internal B edges live in disjoint hull, and a bridge anchored in B would have its inward gate inside open diameter disk of vw by bridge dominance, giving distance <|vw|<K from v and w to B, impossible. A bridge not incident C cannot cross a core chord at all by a separating bridge cut. The fixed xy cannot cross any A chord: the neighbor x1 of endpoint x in the internally greedy A path is strictly closer than x to EVERY other A station (x has only that one path neighbor). Thus all A except x lie strictly on x1's side of their perpendicular bisector. The closest cross pair y is on the closed x side, since |xy|<=|x1 y|. The segment xy lies on that side and cannot properly cross any chord of A (if it shares x, already noncrossing). The same statement holds symmetrically for B.

At the first blocker of vw, if it is a cycle edge, admissibility provides some improving endpoint per assigned target (w improves all). The nested suffixes of ORIGINAL v->y path v...x...u...y select the later endpoint toward x, a common true helper in A. If bridge, choose inward gate in A. The crossing of vw and chosen endpoint are inside conv(A), so the least-angular triangle yields a visible true spoke V with both endpoints in A, hence length< K. No outside station can lie in conv(A) (other bridge components separated from conv(C) by bridge cuts, and B's hull is disjoint). All true original v->y targets improve via V. This extra within-cluster step is essential: naively charging a full L2 for both directions would lose the desired sharp factor.

## 5. Simultaneous noncrossing, including shared first blocker

All repaired edges by construction are E*-visible, so no crossing of retained edges, compulsory edges, original bridges, or fixed xy. It remains only their mutual compatibility.

If yv unblocked and retained, it cannot cross U. If uv itself unblocked, they share v. If U is a replacement and crossed yv, empty-wedge implication forces yv to properly cross the initial truncated uv, impossible since both original guides meet only at v. There is no other new edge.

Otherwise we have three spokes Y (from y), U (from u), V (from v within A). If V crossed Y or U, the relevant empty-wedge implication (or unchanged original guide if unblocked) forces a proper crossing by a segment starting at v of the line of yv or uv at a different point. Both underlying guide lines already contain v, so this is impossible. Therefore V noncrossing with both. This argument does not rely on its intermediate internal guide being plane with yv or uv, only on its own actual E*-visibility and starting endpoint.

If U is itself uv (unblocked), and it crossed Y, empty-wedge implication for Y would force a proper crossing of original uv with truncated yv, impossible. Otherwise both Y and U are angular replacements of the TWO guides yv and uv. These underlying guides meet only at common endpoint v and are a plane guide stock. If the replacement spokes crossed properly, the prior exact localization forces the SAME first blocker f. This f belongs on the A side because yv crosses only A-side retained edges and bridges. The common chosen endpoint w is the SAME for both:
- if f internal A, for y's original direction the later station along x...v is earlier along v...x, exactly U's choice in Section3;
- if f bridge, both use the same inward gate.

Now let p_y and p_u be the first-contact points on f of guides yv and uv. They are distinct and interior (no three stations collinear, underlying guide lines meet only at v; v cannot be a proper crossing). Both lie on segment f in the same ray from endpoint w. Suppose p_y lies nearer w than p_u (the reverse case is symmetric). The line uv crosses f at p_u, so w and p_y lie strictly on its same side. Further y lies strictly on that side as well: y,p_y,v collinear in that order along yv, and yv intersects uv only at v, hence the nonterminal segment y...p_y never crosses the line uv. Thus all of the triangle conv(y,p_y,w), and therefore Y, lies strictly in one open halfplane of line uv. It cannot properly cross truncated underlying uv. But a proper crossing of Y with U would force exactly that by U's empty-wedge implication. Contradiction. This is the explicit orientation-side lemma resolving the shared blocker case. It uses only strict geometric proper intersections and works regardless of distance or lifted ties.

Thus the entire assembled graph is truly plane, retaining original bridges and their cuts (all new edges are inside C, which follows from the construction triangles inside conv(C), separated from other blocks). All original directed coverage is paid: original E0 preserved; original x->u by xy, u->x by U, y->v/v->y by retained yv or Y,V. Hence fully strict navigation.

## 6. Length accounting completes factor2

All fixed base residual lengths retained. The new cross xy costs K.
If yv retained, additional cost <= K+L2+W < L1+2L2 <=2(L1+L2).
If repaired, additional cost <= K+L2+K+W < L1+2L2+K <=2(L1+L2), by K+W<L1+L2 and K<=L1. (The second K charges the within-A V, actually strictly shorter.) All added edges that already exist or coincide can only reduce total purchase. Since both deleted old defects were residual, total W(J)-W0 <= W(E0 minus F)+2(L1+L2) <= 2B. This proves full unicyclic coefficient2. Together with the earlier seven-site actual unique-optimum family approaching2, the exact sharp supremum follows for beta1 with arbitrary residual count, in particular including the one-residual subclass.

## 7. Independent exact native control, including all residual difficult cases

check.js extends the earlier tight-cluster and noncrossing-defect proof replay to all crossing-defect cases. It chooses lower diagonal by exact rational lifted height at the intersection (BigInt homogeneous arithmetic), checks ALL original target memberships of both opposite clusters, explicitly confirms xy strongGab/plane with base, computes first blockers and least-angle spokes, verifies within-cluster reverse repair, all chosen endpoints length/coverage, and the shared-first-blocker SAME endpoint / triangle strictly to one guide line side lemma. It verifies complete final navigation and pairwise noncrossing, and length comparison by rigorous integer-square-root intervals at denominator10^12 for the crossed diagonal sums and the entire purchase.

The replay includes the rectangle [(0,0),(0,1),(3,0),(3,1)] with crossed cycle, thus a true cocircular lower-lift tie, 5 actual GP perturbed simultaneous-both-guide-blocked examples from the preceding negative-control packet, and 2200 random actual integer stocks, six navigation graphs each. Among690 two-defect unicyclic graphs,335 noncrossing originals are independently repaired via the previous method,355 crossing originals have this complete new repair, including genuine exterior target examples,5 both-original-guides-blocked, and the true lower-height tie. New crossing checks: 4804 exact all-cluster coverage comparisons,355 xy bridge/base-visible proofs,13 strict within-A reverse repairs,355 uv short repairs,9 same-first-blocker/same-endpoint and explicit halfplane triangle cases,10354 final navigation rows and7322 complete final pair crossing checks,355 rigorous final cost comparisons. All pass (the illustrative largest newly repaired crossing ratio in the bank is <1.707, not an asserted bound). These are controls for every branch of the construction; the analytical argument above supplies the universal theorem. Ordinary earlier <=1-defect upper and the earlier original lower provide the remaining theorem dependencies.

**Scope corrections.** This settles exact unicyclic sharp residual factor2; all previous partial upper constants at beta1 are now superseded, and the tentative5/3 possibility remains explicitly false. It does not settle the general beta>=2 residual coefficient, where nested suffixes and the two-tight-path cluster decomposition no longer follow. The user should not confuse this with the separate exact crossing-cover count2 beta achieved even at general unique optimizers.
