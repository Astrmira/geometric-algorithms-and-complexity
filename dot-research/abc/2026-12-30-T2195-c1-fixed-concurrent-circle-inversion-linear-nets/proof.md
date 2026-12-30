# C1: fixed-concurrent circular full traces have scale-free linear nets

For any finite stock P in R^d (d>=2), fix one common geometric point o, not necessarily a stock site. Consider all actual ball queries B whose **full** trace B∩P is contained in some Euclidean circle C passing through o. The circles can vary arbitrarily in radius, direction and physical location, subject only to this concurrency. Then for every absolute threshold k a strong net of size O(N/k) exists, and the nets can be made nested simultaneously over all integer thresholds. Arbitrary nonnegative site weights likewise admit O(W/r) nets for any positive weight threshold r. No precision, separation, scale, or number-of-circles bound is used.

The proof uses exact inversion and the signed-power interior-owner argument. It does not apply to unrestricted circular carriers with no common geometric point, or balls having additional off-carrier hits.

## 1. Exact inversion of carrier and query

Translate so o=0, and use I(x)=x/||x||^2 for x≠0. This is an involution. If o∈P, put o in the net and remove it from the transformed stock; any original query hitting o is already covered. Unhit original queries have the same hit cardinalities and weights after removal and inversion. If o∉P, no removal is needed.

A circle C through the origin lies in a two-dimensional linear plane E and has center a∈E\{0} and radius ||a||. For x∈C\{0},

  ||x||^2-2a·x=0  ⇔  2a·I(x)=1.

Thus I sends it exactly to an affine line l in E not through the origin, with inverse correspondence. A sphere of dimension two through o similarly maps to an affine plane in its three-dimensional linear span (Section 5).

For an original open ball B(c,R), write Δ=||c||^2-R^2. Substituting x=y/||y||^2 and multiplying the strict power inequality by ||y||^2>0 shows

  x∈B  ⇔  Δ||y||^2-2c·y+1 < 0.

There are precisely three types, all expressed using the same transformed stock:
- Δ>0: the open ball with center c/Δ and radius R/Δ.
- Δ<0: the open exterior of the sphere with center c/Δ and radius R/(-Δ).
- Δ=0: the open halfspace 2c·y>1 (a positive-radius ball has c≠0 here).

For closed balls the original inequality is <=, giving closed inside, closed exterior, and the closed halfspace. Positive multiplication or signed division preserves exactly the indicated distinctions, including all true boundary equalities. In particular every transformed query has its entire actual trace on one affine line.

## 2. Interior-owner lemma for all three types separately

For any full-collinear trace A=Q∩P' on l, a label p∈A is called interior if there are hits on both sides of p along the line. There are exactly |A|-2 such labels for |A|>=2, regardless of gaps or metric scale. We require only two hit witnesses on opposite sides, not that these be the nearest stock neighbors: exteriors can have a gap between their two interval components.

For a transformed ball/sphere center c', radius R', let f(x)=R'^2-||x-c'||^2. If q_-=p-au, q_+=p+bu are opposite-side witnesses with a,b>0 and ||u||=1, their convexly weighted margin average is

  [b f(q_-)+a f(q_+)]/(a+b)=f(p)-ab.

**Inside-ball type:** if a ball contains both witnesses, ab<f(p). If it misses both witnesses on another line through p, f(p)<=a'b'. Since that other line is distinct, its two witnesses are outside the first ball's full trace. Reversing roles makes ab<a'b'<ab, impossible. For closed inside balls the strictness is interchanged; the same strict product ordering results.

**Exterior type:** here both hit witness margins are negative, so f(p)<ab. Both witnesses of another distinct line through p are nonhits for this exterior, hence their margins are nonnegative and f(p)>=a'b'. Reversing roles gives a'b'<ab<a'b', impossible. For closed exteriors hit margins are <=0 and missed margins >0, again producing the same strict product order. This proof uses the same two witnesses for each line in both comparisons, even if a line's trace has two disconnected pieces. No assumption about the nearest stock neighbors is needed. In fact there is a stronger fact for exteriors: if p is interior in one exterior full-collinear trace, p cannot even be a hit (as endpoint or singleton) in a different carrier's full-collinear exterior trace. The first trace's two opposite-side witnesses would both be off that second carrier, hence in its missed convex ball, whose convexity forces p to be missed too. The same argument applies to halfspace complements. We keep the variance proof because it matches the inside-ball mechanism and makes boundary strictness explicit.

**Halfspace type:** use its affine signed hit margin g(x)=2c·x-1; the same weighted average now equals g(p) exactly. If p is a hit of a full-collinear halfspace on one line, and is interior to a trace on another line, that other line's two witnesses are both outside the first halfspace. Their nonpositive weighted margins would equal the positive g(p), impossible. The closed convention again interchanges strictness.

Therefore within each type separately every label can be interior to at most one actual carrier line. We make no claim about common ownership across the inside, exterior and halfspace families.

## 3. Linear-size and nested nets

For each type T and line l, form G_{T,l} of all labels that are interior in at least one actual transformed trace of that type on l. For fixed T these sets are mutually disjoint with total size <=N'<=N. At k>=3 a query with at least k transformed hits contains at least k-2 of its actual line's eligible labels. For inside-ball and halfspace types, intersection with the carrier line is an interval (possibly a ray or whole line). For exterior type it is the union of at most two intervals/rays; this includes the case of excluding only one tangent boundary point in the open convention, retaining the whole line in the appropriate closed convention, or rejecting the entire line.

Select every t-th eligible label in ordered G_{T,l}, with t=k-2 for inside/halfspace and t=ceil((k-2)/2) for exteriors. Any query has an interval component with at least t eligible labels, and this component is a contiguous subsequence of the eligible line stock. Hence the query is hit. Counting per type, the total is <=N'/(k-2)+N'/(k-2)+2N'/(k-2)<=12N/k. Adding o if present increases cost by at most one <=N/k for k<=N. For k<=2 use all sites; k>N is vacuous.

For nested nets, replace each type's t by its largest preceding power of two. The selected multiples nest across thresholds and cost at most twice as much. The fixed o is included throughout when needed. Invert the chosen labels back to original stock; no new geometric sites are used.

Weighted version: for each type first mark labels of weight >=r/4, at most 4W/r. Any remaining unhit relevant trace has its two endpoint weights totaling <r/2, leaving interior-label weight >r/2. For inside/halfspace the eligible intersection is one interval, and for exterior it has at most two components, one of weight >r/4. Weighted greedy interval marks at thresholds r/2 or r/4, respectively, cost O(W/r) by charging each mark to its preceding disjoint accumulated block. Global heavy labels can be shared among types; the total is at most (4+2+2+4)W/r=12W/r plus the common anchor o if present. If r>W no mark is necessary. Over a finite dyadic threshold family, union weighted nets at all coarser thresholds, again giving nesting at the same constant order.

## 4. Local pair-ownership consequence without a fixed global anchor

There is also a consequence for arbitrary full-circle traces when the anchor varies. Fix an actual stock site p and consider all original open full-circle traces containing p. Invert around that p and discard it. All those queries become exteriors, since p is strictly inside each original ball, and their carrier circles become lines. Their transformed interior labels thus have unique exterior-line ownership by Section 2. A second hit q has this interior property precisely when in the cyclic order of the original finite hit set it is neither of the two neighbors of p; the order is cut at p by inversion. The stronger exterior observation in Section 2 implies that for any two distinct original circles sharing p,q as hits, q cannot have that interior property in either trace: p and q must be cyclic neighbors in both. Equivalently this follows directly because a ball's intersection with a circle is a connected circular arc or the whole circle; a second ball containing p and q must include one intervening arc, so if the first trace had other hits on both arcs then an off-carrier hit in the second trace would be forced. This gives a coordinate-free ordered-pair obstruction independent of circle positions. It does not by itself give a global linear-size net for arbitrary nonconcurrent circles, since the owner decomposition depends on the anchor.

## 5. Concurrent spherical carriers with robust/anchor interior after inversion

In R^3 a sphere through o has center a and radius ||a|| and maps exactly to the plane 2a·y=1. Thus arbitrary full co-spherical traces whose carrier spheres all pass through fixed o become full planar traces of the three types in Section 1. The convex-variance identity of the full-planar robust-interior note applies separately to inside or exterior types; for exteriors its two variance inequalities reverse. For halfspaces the signed affine margin has zero variance term, and if a robust-interior p lies in two distinct carriers, its convex witness avoiding their intersection and lying in the other trace would consist entirely of missed labels in the first halfspace, contradicting p's hit status. Thus robust-interior labels after inversion (deleting each line through p in the plane leaves p in the convex hull) have unique plane ownership within each type. For exterior and affine types a robust-interior label cannot even be any hit on a different carrier, since its first robust convex witness avoiding the intersection would lie in the second query's convex missed region.

The wider finite-anchor criterion also transfers with the appropriate LP objective:
- For inside balls, use the fixed *minimum* variance convex witness support as in that note.
- For exteriors, the fixed *maximum* variance support works: a hit witness yields f(p)<v_B<=v_max; if all maximizing support points were missed, f(p)>=v_max, impossible. More simply any fixed convex witness support works here, because the missed region is convex, and if all support points were missed then p would be missed too.
- For affine halfspaces, choose any fixed convex witness support of size <=d+1 whenever one exists. If p is a hit, at least one support point must be a hit by affine averaging; no variance minimization is needed.

For each type carry out both first anchor and second off-line anchor steps, each with at most four labels in R^3, giving at most 16 candidate planes per stock label per type. In any full planar trace containing at least eta k of these anchor-interior labels, or of robust-interior labels, we apply a linear net on each corresponding eligible stock plane. Inside queries restrict to disks, exteriors to complements of disks, and affine queries to halfplanes. All three planar range types have O(1/epsilon) strong nets by the classical 3D halfspace theorem on the paraboloid lift (complementary disks use the opposite halfspace orientation). With the total eligible-plane membership O(N), the resulting net costs O(N/(eta k)), with the same weighted and finite dyadic nested extensions. If an original co-spherical trace hits o it is covered separately. The interior conditions are measured **after inversion**, not on the original sphere; this is a restricted but scale-free spherical result, not a solution of arbitrary free 3D balls.

## 6. Exact controls

The companion replay verifies the explicit inversion identity and the exact carrier equation, constructs actual original open and closed balls of all three inversion types with full concurrent-circle traces, recomputes all powers on both original and transformed stocks, and checks exterior owner/interval nets (including gaps and boundary ties) independently. It also tests a genuine co-spherical robust/anchor example after transforming planar stocks, and varying-anchor cyclic adjacency. All claimed scope and strength follow from the preceding proofs, not finite test coverage.
