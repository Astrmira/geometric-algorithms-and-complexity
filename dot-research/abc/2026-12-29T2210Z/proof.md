# New genuine extremal 15-stock: globally no sixteenth-point extension to a no-safe-five stock

**Theorem (new fixed-stock exclusion).** Let P be the fifteen integral points specified in meta.json (the first fifteen labels of the independently discovered 22-safe-five sixteen-stock; these fifteen have no safe five, 84 true exact pairs and 182 true exact triples, and exactly four hull vertices). For every real z distinct from all fifteen points, P∪{z} has at least one safe five. Thus no single insertion anywhere into this *new fixed extremal fifteen-stock* attains τ₃=12. It is strictly outside every similarity of the previously certified stable neighborhood of the main fifteen-site witness (the exact invariant comparison is in abc-c5-shallow-insertion-arrangement-proof.md). The result applies to ordinary 3D balls only. **It does not prove H(16,3)=11, does not treat arbitrary fifteen-site extremal stocks, and does not assert a uniform perturbation neighborhood for the new old coordinates.**

The certificate is a complete compactified-space cover using directed affine circuit blockers and a smaller number of shallow-surface upper catalogue leaves. It is independent of the prior proof for the original main fifteen-stock using pair-score polyhedra. There are 2,745 explicit witness leaves of three kinds: 2,583 ordinary finite/infinity interval leaves, 110 shallow-mutation upper catalogue leaves, and 52 clone-direction interval leaves. Six small finite boxes are delegated to the clone charts. All 19 binary cover trees are independently checked for complete coverage and prefix disjointness.

## 1. Circuit certificate rule

For any augmented stock in strict GP, a five-contact physical affine circuit has signed coefficients λ_i of mass zero and physical mean zero. Orient it by the sign of Δ=Σλ_i||p_i||². Its positive weighted high-second-moment side S and opposite side B exhibit a common-mean obstruction: no true ball trace can include all S and exclude all B. Conversely every missing trace has such a directed five-site obstruction by the extreme support theorem (abc-c5-sharp-triple-unlockers-proof.md). Here the upper exclusion needs only the obstruction direction for regular leaves; the hybrid leaf checker uses the full equivalence.

For each static old five-set store its directed side. For a variable circuit formed by z and four fixed old labels Q, write z's affine barycentric coordinates relative to Q as α_j(z). They are affine-linear. The physical circuit coefficients can be normalized to (−α_1,...,−α_4,1), with the last coefficient for z. Its squared-norm moment is
\[
 \delta_Q(z)=\|z\|^2-\sum_j\alpha_j(z)\|p_j\|^2.
\]
Choose D>0 as the absolute old four-site affine determinant, and store integral affine functions A_j(z)=D α_j(z). This is obtained by replacing a row in the old oriented tetrahedron determinant. Then
\[
 F_Q(z)=D\delta_Q(z)=D\|z\|^2-C_Q\cdot z+b_Q,
\]
where C_Q is the weighted sum of the linear coefficient vectors of the A_j and b_Q the negative weighted sum of their constants, with weights ||p_j||². In augmented GP all A_j(z) and F_Q(z) are nonzero. If their signs are known, the circuit's positive affine side contains z and exactly those old contacts with negative A_j; the heavier forbidden side is this side when F_Q>0, otherwise its complement.

An explicit regular leaf gives a five-label witness W and ten circuit references, one per three-subset T of W. Each referenced circuit's directed forbidden selected side must be contained in T and its other side disjoint. If the reference is static its direction is checked once by integer affine determinants; if dynamic the augmented circuit direction is certified throughout the leaf by interval arithmetic described below. Thus all ten triples are missing for every GP location in that leaf. The ordering of the ten triple references is the increasing lexicographic order of the **two omitted labels** of W, not lexicographic order of its three chosen labels. Static references are −1 minus the index in the lexicographically enumerated old five-sets; dynamic references are +1 plus the index in lexicographic old four-sets.

## 2. Exact ordinary finite boxes and six infinity charts

Let R=34442308456 (four times the maximum absolute old coordinate). Cover the cube [−R,R]³. A box records its binary path from this root. At each split bisect the longest side (ties lowest coordinate); the path digit 0 selects lower child and 1 upper. Coordinates use a common positive dyadic denominator q and integer endpoints, so all arithmetic is exact.

For each affine A_j compute the exact interval extrema by signs of coefficients. For F_Q compute the exact separable quadratic extrema: on each axis maximize D x²−C_i x over the two endpoints; minimize either at an endpoint or clamped critical point C_i/(2D). The independent verifier multiplies every bound by 4D q² to retain exact rational comparison without rounding. A weak sign bound [0,h] with h>0 or [l,0] with l<0 certifies the strict sign at every GP location, because GP excludes any zero affine or sphere determinant. The all-zero interval is not used. This convention includes all closed box boundaries for the GP claim.

Cover outside the cube by six charts, one per choice of maximal absolute coordinate and its sign. Write
\[
 z=R u/\tau,\quad u_a=±1,\quad u_j∈[-1,1]\ (j≠a),\quad 0<\tau≤1.
\]
The compact parameter box uses the two free u coordinates and τ∈[0,1]; τ=0 is only a limiting parameter, not a claimed finite point. Multiply A_j by τ and F_Q by τ², preserving signs for actual τ>0:
\[
 \tau A_j(z)= R a_j\cdot u+b_j\tau,
 \qquad \tau^2 F_Q(z)=D R^2\|u\|^2-R\tau C_Q\cdot u+b_Q\tau^2 .
\]
Here a_j,b_j are the linear and constant coefficients of A_j. The verifier uses exact rational interval sums, products and squares with common denominator q². This covers every finite point outside the cube, including ties between maximal coordinate choices. Each chart is partitioned by the same longest-side binary rule. Six such charts require 62 ordinary witness leaves total.

## 3. Hybrid finite leaves using shallow-mutation upper catalogues

Some narrow finite boxes cross many irrelevant high-order surfaces. For these 110 leaves use the reduced insertion arrangement theorem already proved in abc-c5-shallow-insertion-arrangement-proof.md and the generic mutation results in abc-c5-generic-trace-mutations-proof.md. For this old stock there are 227 relevant spheres (at most one old interior label) and 24 relevant planes (at least one strict side of size ≤1). All other insertion surfaces change no true triples when crossed at a generic isolated event.

For each hybrid box an explicit rational augmented GP center inside the box is stored. The independent verifier computes the exact true triple catalogue at that center from **all directed circuit obstruction masks** (different from the sphere-power catalogue used to discover the leaf). Form an upper catalogue by adding every potentially changing true triple from any of the 251 relevant surfaces whose sign is not certified fixed throughout the box:
* At a four-old-site sphere, the event contacts C are those old sites plus z, with sides 2+3. If all barycentric signs are fixed throughout the box, their circuit partition is fixed; if uncertain, use every possible 3-subset of C for an empty sphere, or every pair of C joined to its unique fixed old interior label for a one-interior sphere. With known partition use only its appropriate size-three side (empty) or size-two side plus interior label (one-interior).
* At a three-old-site plane, use a coordinate projection onto two axes where the plane area is nonzero to compute coplanar barycentric coordinates of z relative to the three contacts. If those signs are fixed, know the physical circuit partition at any generic crossing. A singleton side cannot be the heavier second-moment side by strict convexity; with a 2+2 split, the sign of the coplanar moment (computed by the same exact quadratic bounds) determines the heavier side if fixed, otherwise allow both. When barycentric signs are uncertain allow every two- or three-subset of the four event contacts as a possible heavier side. Combine it with each of the two known old halfspace sets and keep only resulting triples.

Ignore all possible removals from the center catalogue in this upper catalogue. For any GP point in the same closed box choose a generic path within it (interior except endpoints; the GP endpoint signs persist under an interior approach), avoiding pairwise intersections/tangencies of distinct event surfaces and all other exceptional codimension-two sets. Only the uncertain shallow surfaces can mutate true triples, and each such addition is in the above upper catalogue. Repeated crossings still cannot add any triple outside the union. Thus if every triple of the explicit witness W is absent from this upper catalogue, the witness is safe throughout the GP portion of the box. This does not require a single common circuit blocker for each missing triple throughout the box.

The verifier recomputes uncertain surfaces, circuit partitions where fixed, and the upper trace masks itself. It checks the center is inside the box, GP, and that the claimed witness really avoids the whole upper catalogue. It does not trust any recorded uncertain-surface lists (none are required in the proof data).

## 4. The final clone neighborhoods and blow-up

After 2,583 ordinary leaves and 110 hybrid finite leaves, the only remaining six finite subboxes cluster at old labels 2 and 0. The independent verifier checks that each such entire box lies in one of two L-infinity neighborhoods of radii
\[
 R_2=70451,\qquad R_0=70518
\]
about the corresponding old integer points. Explicit coordinate inequalities are checked after rational reconstruction of the boxes. There is no assumption of a simple independent-nonneighbor omission at these labels (they have very few missing old pairs, so the earlier elementary clone trick is inapplicable).

For each clone neighborhood centered at p_i, cover the punctured cube by six direction/radius charts
\[
 z=p_i+R_i\tau u,\quad u_a=±1,\quad u_{j\ne a}∈[-1,1],\quad 0<\tau≤1.
\]
All distinct locations in that closed cube admit such a chart, again choosing a largest absolute displacement coordinate. Use the same three-parameter dyadic binary partition. The essential desingularization is to cancel the vanishing common radial factors of circuit tests at the coincident label. For any old quadruple Q,
\[
 A_j(z)=A_j(p_i)+R_i\tau a_j\cdot u,
\]
and
\[
 F_Q(z)=F_Q(p_i)+R_i\tau(2D p_i-C_Q)\cdot u+D R_i^2\tau^2\|u\|^2.
\]
If A_j(p_i)=0, use just a_j·u for its sign, dividing by R_i τ>0. In particular whenever Q contains i, all barycentric numerators other than i vanish at p_i. If F_Q(p_i)=0, divide out R_i τ and test
\[
 (2D p_i-C_Q)\cdot u+D R_i\tau\|u\|^2.
\]
This removes the common zero at the clone for every sphere through i. Nonzero-constant cases retain their full expressions. Evaluate each expression by exact interval products and sums with dyadic denominator powers q², q³ or q⁴ as appropriate. Again τ=0 is included only as a conservative limiting boundary in the certificate; the actual coincident z=p_i is prohibited. Direction signs can now be certified without trying to subdivide ever closer to the radial origin. All twelve clone charts (six for each center) close with just 52 ordinary circuit-witness leaves, maximum binary depth seven.

## 5. Coverage and the unrestricted real z statement

The primary cube tree has 2,637 complete leaves, of which six are the reserved clone-transferred boxes, 110 are hybrid upper catalogue certificates, and 2,521 are ordinary finite certificates. The six infinity trees have 62 ordinary leaves. The twelve clone trees use 52 further leaves. Recursively verify each of the 19 binary trees: every nonleaf has both children, no leaf is an ancestor of any other supplied leaf, no duplicate paths appear, and every provided path is consumed. Thus the cube, infinity charts, and clone charts all cover their compact parameter domains. The six reserved primary leaves are entirely covered by the certified clone L-infinity cubes, as separately checked.

For every finite z distinct from old P which is augmented GP, these covers produce a safe-five witness of the full sixteen-label stock. If z is not augmented GP and had no safe-five, every one of its true triples has a strict ball witness. There are only finitely many, so a sufficiently small perturbation of z preserves all true triples and still has no safe-five (avoid the finite collection of old planes/spheres and old labels). That perturbation is GP, contradicting the cover. This establishes the theorem for arbitrary distinct real z, including degenerate locations. No covering argument about varying the old fifteen simultaneously is asserted.

## 6. Independent certificate verification

The standalone verifier independently reconstructs all old five-circuit obstructions and four-site barycentric coefficients from the explicit old integer coordinates; verifies the latter at all old contact vertices; reconstructs every box from its path; checks every requested circuit sign throughout its box with exact integer/rational interval arithmetic; recomputes all hybrid center catalogues using circuit obstructions and their shallow surface upper sets; checks the six reserved boxes are inside a clone radius; and checks every tree's binary coverage. It does not run the search/generators, trust recorded center truth counts, or use floating point. Its replay result:

* 2,583 regular leaves and 52 clone leaves with ten witnesses each: **20,306 static and 6,044 dynamic circuit certificate checks** (26,350 total).
* 110 hybrid leaves: 110 independently recomputed exact GP center catalogues, 4,313 uncertain shallow-sphere and 575 uncertain shallow-plane upper contributions.
* All 19 trees complete; all six reserved boxes covered; zero failure.

The discovery process used 4,153 first-pass nodes with ordinary intervals (2,049 certified leaves, 31 finite boxes unresolved at depth 32, all infinity charts already complete). Refining just those 31 produced 534 more ordinary leaves and 21 unresolved at depth 48; the shallow upper catalogue refinement produced 110 certified leaves and six tiny reserved boxes at depth 60. Exact clone charts completed these last boxes. Only the final leaf proof data matters; the verifier does not depend on those intermediate search counts.

Replay `node verify.js meta.json` with the regular-leaf pieces alongside it. The runner reads all pieces and decodes the compact four-field representation. Optional search generators are also supplied as evidence of how the cover was found; the independent verifier is the mathematical acceptance procedure. All coordinates, coefficients, interval endpoints and certificate arithmetic are exact. The general higher H16 value remains unresolved.
