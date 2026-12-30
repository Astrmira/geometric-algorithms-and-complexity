# A3 three-halves strict-convex residual lower bound in every fixed size n>=8

## Statement

The eight-site analytic family in A3-convex-residual-three-halves (the preceding independent packet) has unique nearest neighbors, strict target-local rankings and residual-length ratio tending to 3/2. Here we extend this supremum lower bound to every fixed number N>=8 of distinct strictly convex planar sites, with all pair distances distinct if desired. This is still an ordinary all-ordered strict navigation length result. It does not solve the global sharp upper coefficient, nor use the interior-point lower bound. The old T2915 padding result had lower constants and cloned a station not used by either residual witness; here the cloned station is an endpoint of the unrestricted two-edge optimum witness and its replacement is checked explicitly.

## 1. Base stock and support direction

Use the eight-site analytic P(e) from the preceding packet:

    p0=(-1,e/(2h)), p1=(-e,e^2/100), p2=(e,e^2/100),
    p3=(4e,4e^2/25), p4=(1+e,6e/(2h)),
    p5=(1/2,h), p6=(-1/2,h), p7=(-3/2+3e/4,h-e/(20h)), h=sqrt(3)/2.

Fix sufficiently small e>0. Its exact forced union is F={01,07,12,23,34,45,67}. Every old row from source p2 is already paid by F: nearest attachments 1,3 both present; in particular according to the complete target rankings, p1 strictly improves p2 toward each t in {0,1,6,7}, and p3 strictly improves toward each t in {3,4,5}. Both p1 and p3, independently, have p2 as unique nearest neighbor.

Put v=(1,e/50), w=(0,1). For all other old sites q we have det(v,q-p2)>0. For the two close old neighbors, the determinant is respectively e^2/25 and 9e^2/100; for p0 and p4 it is positive to first order because their positive ordinate derivatives dominate the slope of v (p0's term from its negative abscissa adds instead of subtracting); for the upper sites it is strictly positive at the limit. The projection signs (q-p2)·v are negative precisely for {0,1,6,7}, positive precisely for {3,4,5}: close sites 1,3 use their nonzero leading horizontal differences, and distant ones have nonzero limiting horizontal difference. Thus the sign toward each old target chooses the corresponding strict improving forced neighbor of p2.

## 2. Physical expansion and exact forced union

For fixed N let m=N-7>=1. Replace p2 with the m consecutive sites

    z_j = p2 + delta t_j v + delta^2 t_j^2 w,
    t_j=j(j+1)/2, j=0,...,m-1,

where delta>0 tends to zero after e is fixed. They sit in cyclic order between p1 and p3. All other old sites stay fixed. Convexity:
- every triple containing no new point is unchanged;
- a triple containing one new point tends to an original strictly positive determinant;
- a triple containing two clones and one old site, written in cyclic order, has positive leading determinant delta(t_j-t_i)det(v,q-p2);
- a triple of clones i<j<k has exact orientation delta^3 det(v,w)(t_j-t_i)(t_k-t_i)(t_k-t_j)>0.

The adjacent clone distances to leading order are delta||v|| times strictly increasing gaps j, while all distances to old sites stay positive. Thus for m>=2 every adjacent clone edge is forced (each later clone's unique nearest neighbor is its immediate predecessor; the first's is the second). For old p1 and p3, their strict former nearest comparisons with other old points persist, and their nearest clone is z_0 and z_(m-1), respectively, because (p1-p2)·v<0 and (p3-p2)·v>0. All other old nearest choices are unchanged; none of those old targets had p2 as its nearest source. Consequently the exact new forced union F' is the old F with p2 attachments replaced by 1 z_0 and z_(m-1) 3, together with every adjacent clone edge. This also holds for m=1, where there are no new chain edges.

## 3. Real lifted feasible graphs

Keep the base plane residual completion {06,35,56}; it does not use p2. For the unrestricted residual completion {15,26}, keep 15 and replace 26 by z_0 6. Both lifted witnesses use F' in place of F.

For an old source other than p2 and an old target, any strict original improving witness either uses neither clone nor p2, hence is unchanged, or had p2 as helper. For sources 1,3 its forced attachment supplies a new helper tending to p2; for source 6 in the unrestricted witness use z_0. The original strict comparison persists. A target p2 replaced by any clone similarly preserves every original strict improvement, using the prescribed replacement helper if necessary (when source 6 used direct 26, distance of z_0 to a different clone tends to zero). Finiteness for fixed m makes these simultaneous.

For clone sources toward old targets q, the leading squared-distance change upon a step toward increasing j is -2 delta(t_(j+1)-t_j)(q-p2)·v. Thus a clone can step in the sign direction toward its extreme clone, where the corresponding forced edge to 1 or 3 strictly improves the row as in section 1. The same argument for a row toward another clone uses adjacent motion whose leading distance to the target is strictly shorter. Every clone row is therefore already paid by F', independent of the residual attachment 6 z_0. All lifted plane chords are unchanged old chords, and the new forced chain and attachments are consecutive hull sides, so the lifted plane witness is plane.

Let U'_res,C'_res be the new minima with W0' subtracted. The preceding constructions show

    limsup_(delta->0) U'_res <= |15|+|26|,
    limsup_(delta->0) C'_res <= |06|+|35|+|56|.

For the desired limit it suffices that the right sides tend to 2 and 3 as e->0. No assertion that those masks are optimum for every real e is needed.

## 4. Exact lower contraction, including possible new residual edges

For any expanded feasible graph contract all clones to old label 2, discard loops and merge duplicate edges. The resulting graph contains the original F. For every original source s different from 2 and target t, choose an actual representative target (any clone if t=2). Its improving neighbor exists in the expanded graph and projects to a label different from s. If no clone was involved the comparison is unchanged. If a clone was involved, the limit is a strict original improvement for sufficiently small delta: at a fixed old target no two distinct other labels have an equal original distance, while the case where both the helper and target project to 2 has zero helper distance and is certainly strict. More explicitly this finite collection of actual inequalities can be made uniform over all potential helper choices and actual representatives for fixed m. Original source p2 needs no transferred rows because every one of its old rows is already paid by F.

If the expanded graph was plane the contraction remains plane: any proper crossing between two resulting edges has four distinct old endpoints in alternating cyclic order. At most one of those four endpoints is the replaced site 2. Substituting its actual clone in the same cyclic interval retains the alternation, contradicting expanded planarity. No continuous embedding during contraction is assumed.

All old residual edges in the projected graph must come from at least one expanded residual edge; expanded forced edges only project to old forced edges or loops. Choose one such preimage for each projected residual edge. Their lengths converge uniformly to the corresponding old lengths, and distinct projected edges have distinct chosen preimages, so their total limits are at most the expanded residual sum (which may additionally pay discarded loops, duplicates or old forced edges). With the finite number of possible projected edge masks, this yields

    liminf_(delta->0) U'_res >= U-W0,
    liminf_(delta->0) C'_res >= C-W0.

Equivalently one may quantify the error by the fixed number of old edges times twice the maximum displacement. Thus taking e->0 and, for each e, sufficiently small positive delta, squeezes expanded U'_res->2 and C'_res->3. This proves the lower bound 3/2 for every fixed N>=8. All expanded nearest choices are unique, and the finitely many comparisons used above have strict margins; arbitrarily small perturbations avoiding the finite union of all pair-distance equality hypersurfaces yield all pair distances distinct. For the lower contraction the strict transfer condition is stable: if the projected comparison is not an improvement, its old nonzero gap is strict and the actual corresponding nonimprovement remains strict (except no such case when the two project to the target). The plane crossing, forced attachments, and lifted witnesses are stable as well.

## 5. Independent rational replay

The companion replay embeds two rational eight-site stocks with e=2^-9,2^-17 from the previous bank. It independently verifies the signed strict tangent and chosen improving neighbor for all seven old targets. At each of m=1,2,3,6,12,24 choose delta=2^(-[4k+8 ceil(log2(m+1))+20]) and build the exact rational convex stock. It verifies every orientation determinant, exact forced union and all closest choices, both complete lifted navigation witnesses (one plane), and every actual strict improving comparison from every outside source, checking that each projects to an original strict improvement. This is not just subset coverage or asymptotic numerical plausibility.

Totals 12 rational stocks, 180 points, 12,020 true orientations, 17,248 strict transfer checks, 6,584 full ordered-row checks (both lifted witnesses). The largest actual stock has 31 stations. No attempt is made to enumerate all expanded optimum masks; the exact projection and asymptotic argument above provide the theorem's lower bound. Run node A3-convex-three-halves-padding-replay.js and compare data JSON.
