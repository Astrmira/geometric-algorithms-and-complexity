# A2: original same-site-count fractional price survives distinct distances

## Theorem (geometric price, without port expansion)

Take the monograph's original unexpanded planar lattice navigation stock P constructed from its finite orthogonal drawing, with the T/A/B/C/H edit types and wire parity convention of main \`paper/geometric-transversals/chapters/19-hardness.tex\`, Section "An integer construction and its local inequalities". Choose the separating grid scale to be a sufficiently large **absolute constant** rather than the particular constant 60000 in main. Let B0 be the original count for this stock and let n be the number of cubic drawing vertices. Then there exists a point set P' with exactly the same labels as P, arbitrarily close to P, with all unordered pair distances distinct, such that

    LP(P') = LP(P) = B0 - n/2.                         (T)

The point count is unchanged from this original unexpanded stock (no port clusters, new sites or deleted sites). The larger absolute scale makes the physical interpolation possible; this is not a claim for every particular drawing already instantiated at scale 60000. The proof below also permits rational and, by common rescaling, integer coordinates of logarithmic bit length in the size of the stock. It concerns the fractional geometric price. The old integer optimum is still a feasible upper bound, but integer equality for general drawing graphs does not follow from (T).

All positive local certificates used here are independent of an optimizer and have already been frozen in the following three dot packages:

- A2-balanced-shear-interface: twelve balanced T banks and eight full-price same-marking sign-reversal interfaces;
- A2-balanced-three-core-prices: A and B, either primary axis and either complementary marking order; H, either primary axis with its required markings;
- A2-C-primary-field-same-count: C, both complementary marking orders and both primary axes, with a named local primary field on 74 original sites.

The global construction is a geometric interpolation of these actual fields, rather than choosing incompatible local comparison orders.

## 1. Nominal drawing scale and allocation of the old price

Main uses an orthogonal grid scaled by 60000, centers A/B as needed at 20000/40000 of a first segment, and edits in a neighborhood of radius 350 of each center. We may instead scale the underlying drawing by S0=60 T0, with T0=10^15, and use A/B positions S0/3 and 2 S0/3 on their designated segments. These are multiples of 100. The minimum center separation is at least 20 T0, and nonincident pieces remain separated by at least this much. All original local-neighborhood and parity proofs remain valid: only the ordinary stretch lengths change, by multiples of 100, and the stated B parity adjustment still changes the formal position count by one. Keep the enclosing rectangle margin at least 20000. This produces a legitimate *original unexpanded* stock P with the main integer and fractional formulas for its new B0.

Assign each original mandatory edge its unit price as follows: charge half at each endpoint if it was reciprocal nearest, otherwise charge one at the source endpoint which was nearest to the other. This assigns exactly the total M. In a straight T period the five band source allocations from mandatory edges are

    (2, 3/2, 2, 3/2, 1).                              (2)

These are verified by integer nearest-neighbor comparisons in the new transition replay. Ordinary grid background sources have half for each existing axial edge. All the other original mandatory allocations are inside the core source regions used by the certificates.

For an original wire with m_e=2k_e+1 formal positions, assign weight 2/3 to its first alternating marking and 1/3 to the complementary marking. The sum of the assigned weights on its formal positions is k_e+2/3. An intermediate block of 2c_X positions contributes exactly c_X of this, regardless of which end is marked. This is the original core residual allocation. Every remaining ordinary live source receives its corresponding marked weight. A vertex H core contributes its residual base 23. Summed over all drawing parts, the objective of the old local allocations is therefore

    M+23 n + sum_e(k_e+2/3)
      = B0-|E|/3 = B0-n/2.                           (3)

The last equality uses the original cubic drawing count |E|=3n/2.

Check also the required arm marking p, which is the ordinary marked allocation at a lower-wall site; a tooth site has ordinary allocation 1-p. On an intermediate A/B/C block the two end positions have opposite marks. Both arm cuts are after a lower-wall position r=800; the first ordinary site on each arm is a tooth at a=850. Thus the two exterior lower-wall allocations are complementary, giving exactly (1/3,2/3) or (2/3,1/3) in the template arm order. At H, all its incident wires have their end ordinary positions in the first marking, of weight 2/3. The three cuts are r=800,750,750, giving lower-wall marks (1/3,2/3,2/3). Along any one uninterrupted straight stretch its lower-wall and tooth types alternate, just as the formal marks alternate, so p stays constant in the common tooth-side frame, even when the longitudinal frame is reversed.

## 2. The finite source partition

At every core center take the region U of the local certificates: all nominal sites of maxnorm at most 500 relative to the center, plus all incident band sources with longitudinal coordinate in [500,1000). These core source regions are disjoint. For each uninterrupted stretch, choose one common longitudinal coordinate x along the stretch and the transverse y toward its teeth. Put all remaining band sources in their periodic bank, except for one four-complete-period patch in the middle of the stretch if a shear reversal is needed. It is centered at a nominal lattice longitudinal coordinate divisible by 100. All such patches are disjoint and far from every other patch and core. Every remaining source is regular background; its existing axial neighbor rows get 1/2 weight each (omit nonexistent boundary neighbors).

The four-period patch replaces precisely four periods' original source allocations by the certificate of objective 36. Individual source weights inside it need not coincide with (2) plus marking, but their total does. At the core boundary, a stretch can have a half-period mismatch under reversal of the longitudinal coordinate; this causes no issue because bank row support and source allocation are defined per source type, and the balanced plus/minus banks are EXACT physical reflections. No whole extra period is counted at a core cut.

The A/B/H and C certificate objectives are exactly the original mandatory source allocations within their U plus their core base plus the ordinary marks in their U beyond the cuts. Every other periodic source has objective (2) plus its ordinary mark if live; every exterior regular source has its original mandatory allocation. This partition therefore gives a candidate global dual objective exactly (3). It remains to realize all comparisons simultaneously and check all column capacities.

## 3. Primary field and fourth field

Fix in the global plane the primary compression along the global x axis. Define a first displacement field W1(p)=(-p_x,0) on all original sites, and add the explicitly named local displacement J(p) from the C package at each original C core, transformed by its actual square symmetry. These added corrections affect only sites of maxnorm at most 400 from that C center, and are disjoint. No correction is added elsewhere.

In coordinates of any oriented core this global primary baseline is the corresponding horizontal or vertical compression: a constant translation drops out of differences, and a possible reversal of the coordinate axis leaves the squared component unchanged. Thus the h/v choice in each local certificate is exactly its actual global primary axis. At C, select the named field with the actual arm marking, including the reflected h-to-v choice if required. This fixes its physical local primary key.

Define also a field W3. At each C center in a square of radius 3000 use the listed local quadratic vector field e ||q||², with q the core coordinates, transformed by its actual square symmetry. For a negative-to-positive same-marking p=2/3 shear interface, use its listed local field (0,||q||²) throughout a square of radius 2000 about its interface center, in that actual stretch frame. These squares are disjoint. Set W3=0 at any other sampled point not covered by these specified regions. The additional fourth level only removes still-tied candidates in the other, weak-three-key certificates.

## 4. Physical second displacement: connecting affine representatives

### 4.1 The core affine fields

At every A/B/H core use the actual local affine field W2(q)=(q_y,0). The C h field has this same second displacement; its reflected v field instead uses (0,q_x). In each case the local third comparison is positive dx dy. Transform this field into global coordinates by the core's actual square symmetry. Define it exactly on the square of maxnorm at most a0=5000 around its center.

Consider one incident straight arm, expressed in longitudinal/transverse coordinates (x,y) from that core, with transverse toward the teeth. The above affine field on this frame always has the form

    ( b y, c x ), with b+c=sigma in {+1,-1},

where one of b,c is zero and the other sigma. This follows because all frame transforms are signed permutations of the coordinates; there are no newly introduced diagonal terms or translations when using coordinates relative to the core center. The local shear sign in this arm is sigma in the third key.

To use the certified sign-reversal interface in a straight stretch, we want its local affine representative to be the *longitudinal* shear (sigma y,0). For c=0 it already is. The following lemma connects the two representatives while preserving every strict third-key comparison used by a periodic T bank.

### 4.2 Interpolation lemma

On a tube |y|<=2000, over the interval [a0,a0+T0], choose the following scalar quintic C(x). Set t=(x-a0)/T0 and

    H0(t)=1-10t^3+15t^4-6t^5,
    H1(t)=t-6t^3+8t^4-3t^5,
    C(x)=c a0 H0(t)+T0 c H1(t)

in the interval; extend C(x)=cx to its left and C(x)=0 to its right. The value, first derivative and second derivative agree at both joins. Put B(x)=sigma-C'(x), and set

    U(x,y)=(B(x)y, C(x)).                            (4)

On the left this matches (b y,c x) exactly; on the right it matches (sigma y,0). This is one coherent rational site field. Its local Jacobian obeys, for displacement d=(dx,dy),

    d^T DU(x,y) d = B'(x)y dx² + sigma dx dy.           (5)

In comparing nominal squared distances tied in both original distance and primary compressed absolute coordinate, both dx² and dy² agree. Hence the diagonal term in (5) cancels; the offdiagonal comparison is exactly the old periodic shear key. We only need to bound the finite-difference error.

On [0,1], coefficient sums bound |H0''|<=360, |H1''|<=192, |H0'''|<=780, |H1'''|<=408. Since T0>=a0, we obtain |C''|<=552/T0 and |C'''|<=1188/T0². For |y|<=2000, every component Hessian entry of U is at most 600/T0 in absolute value (also outside the interpolation interval). The first derivatives agree at the joins, so the same Taylor remainder bound holds across them by integrating the gradient piecewise. Conservatively, comparing two displacement vectors of norm <=R=1000 at the same target, the total absolute error in their scalar products d dot (U(t+d)-U(t)) relative to (5) is at most 4800 R³/T0=3/625<1/2.

All nominal coordinates are integers, so any unequal signed dx dy comparison differs by at least one. Every such strict third-key sign is preserved across (4). The support rows of the periodic banks have target radius <224, so their potentially admitted competitors (which necessarily have no larger original distance) are well within R, and all relevant points lie inside the tube. Equal third keys may break in either direction; the uniform bank already grants them all. Thus the actual candidate sets along the interpolation are subsets of those in the verified periodic bank. This proves the lemma.

### 4.3 Assemble W2

Use (4) on every arm tube to connect its core affine field to its longitudinal representative, and transform it by the actual arm frame into the global plane. The core squares, the arm transition tubes outside those squares, and the two end transitions on any stretch do not overlap except at their specified matching boundaries (all separations are at least 20 T0). The middle of a stretch is much longer than two transitions plus the finite interface margins.

Use a common longitudinal/transverse frame on the middle of the stretch. Reversing the longitudinal frame also reverses the shear sign of the longitudinal representative, so the two end signs must be expressed in this common frame. If they are the same use that affine representative throughout. If they differ, place the already certified four-period sign interface at an integral lattice period in the middle. Its actual field in coordinates about that point is

    (sigma y,0) to the left;
    (-sigma y,0) to the right.

Keep at least 2000 units of the corresponding affine representative on each side of this patch before any interpolation. Since p is constant on the whole stretch, the interface has exactly one of the eight already verified cases. If necessary the W3 field at that interface is the fourth-level field specified above.

This prescription defines W2 on every site in the core squares or strip tubes. At the joins it is consistent; other points in the surrounding regular grid may receive W2=0, since their four-direction row proof only uses the primary compression and is independent of this lower-order field. W2 need not extend smoothly to the entire plane to move a finite set of sites. Every comparison with a band source or core support has its relevant candidates in the assigned tube or square, so no undefined outside value enters a certificate. The tube halfwidth 2000 is much greater than the verified periodic and interface source/candidate coordinate spans. The core square radius 5000 is much greater than the largest support coordinate 1300 and all exterior row neighborhoods checked in the local replays.

### 4.4 Actual perturbed points

For sufficiently small positive rational epsilon define simultaneously

    p' = p + epsilon³ W1(p)
           + epsilon⁴ W2(p) + epsilon⁵ W3(p).          (6)

The square of any pair distance has the original squared distance, then the three successive linear dot corrections, with every quadratic interaction at order epsilon^6 or smaller. Thus any strict sign in the applicable lex keys at each actual local row is attained by (6) for sufficiently small epsilon. In the interpolation regions the lemma shows that every strict sign of the periodic weak key is retained in the actual W2 correction, though its absolute value can differ. Comparison equalities at a key level not yet separated may be resolved arbitrarily; each stated certificate already admitted all its remaining weak ties. Since there are finitely many comparisons, a single sufficiently small epsilon works simultaneously. In particular all originally strict distance comparisons throughout P persist.

A final sufficiently tiny generic rational perturbation makes every unordered pair distance distinct, while retaining the required strict comparisons of (6). No point is added or removed. If desired, choose it also to avoid collinear triples and cocircular quadruples.

For a bit-length bound, all nominal coordinates have magnitude O(N) with absolute large constants, where N is stock size. W1 has that order too, and the local fields W2,W3 have rational denominators dividing an absolute constant (fixed T0 and the integer nominal sites) and bounded magnitude by an absolute constant on their local coordinate tubes/squares. Hence every nonzero lex comparison coefficient has magnitude bounded below by an inverse absolute denominator and above by a polynomial in N. Choosing epsilon an inverse polynomial with a sufficiently large absolute coefficient preserves all strict signs. The rational resulting coordinates have a common polynomially bounded denominator. A further tiny rational grid perturbation on a polynomial grid avoids the finitely many pair-distance equality equations: when adding labels sequentially, each new point must avoid only polynomially many nonzero line/circle equations (and, optionally, collinearity and cocircularity equations with prior points). A degree-at-most-two polynomial vanishes on at most twice the number of grid values per axis in a full square grid, so a polynomial grid larger than twice the number of exclusions contains a choice. Choose the grid square so small that all existing strict signs retain their margins; these margins are inverse polynomial by the common rational denominator. Clearing the final common denominator yields integer coordinates of O(log N) bits. This is solely a coordinate-existence observation.

## 5. Column loads on the actual common stock

Use the row weights already assigned in Section 2. A selected row on the actual perturbed stock cannot gain a competitor whose nominal squared distance to its target was strictly greater than that of its source, because all original strict comparisons persist. Thus all possible candidates lie in the nominal geometric radius tested in the relevant local replay, and the physical lex argument proves they belong to a checked weak candidate set.

Check any undirected column by its source endpoint locations:

- A column touching a core source region U cannot touch another core/patch source region: the checked core edge coordinate span is at most 850 and these regions are far apart. For endpoints both inside U, its complete load is checked in the local certificate. If one endpoint is outside U, its exterior bank or regular row contribution was also checked. All such compared coordinates (including outside targets and candidates) lie within the core's assigned affine/quadratic neighborhood. For C, the primary local field and the exterior regular row disjointness are exactly those verified in the C replay.
- A column touching a four-period interface patch cannot touch another patch or core. Within the certified finite neighborhood the actual fields are exactly those of its verified interface (including the exterior periodic rows); those column loads have already been checked.
- Two band endpoints both exterior to the patches can share a column only on one uninterrupted stretch, or within the vicinity of an interface whose exterior-to-exterior loads were checked. Beyond every core/interface neighborhood, a periodic row's possible candidates are a subset of its uniform bank sets (either affine or the interpolation lemma). On the same stretch the exterior bank at both endpoints is the one appropriate to the same shear sign and same p, and its exact orbit loads are at most one. Two incident arms outside a core start at longitudinal distance at least 1000, whereas the periodic candidate span is at most 365, so they cannot share a periodic band-to-band column across the corner.
- Away from core comparisons, a regular source's four existing axial rows have disjoint weak candidate sets under the primary compression: the two in the compressed axis can use only same-axis points in the corresponding forward/backward direction, and the other two have positive/negative displacement in their own direction respectively. This uses only the original square grid and compressed-axis key. In a straight band the exterior regular sources have transverse magnitude at least 300, and no tooth is within the 100-unit target radius of those sources' axial target rows (closest possible outer target is at y=200, at least 135 away from a tooth). Near core edits where special coordinates could intervene, the local core replays explicitly check the regular source disjointness and all relevant candidate sets, including the C primary modifications. Thus a regular endpoint contributes at most 1/2. The verified band bounds reserve just this allowance for every band-to-regular column; two regular endpoints together contribute at most one. At the outer rectangle, nonexistent targets are omitted and removed points can only shrink candidate sets.
- More distant or nonincident pieces cannot contribute a new column to a local support, by the bounded candidate span and the separation in the nominal drawing.

It follows that the assigned nonnegative row weights satisfy every undirected column capacity of one on the actual perturbed full stock. Summing the row inequalities proves LP(P')>=the objective in (3). The old optimal fractional cover on the same point labels still satisfies every row, since every one of its old strict improving comparisons persists under (6) and the final tiny generic perturbation. Its price is LP(P)=B0-n/2 by the main theorem. Therefore LP(P')<=B0-n/2. Together these prove (T).

This also immediately preserves the integer optimum whenever the old integer and fractional optima coincide; otherwise the unchanged old feasible integral cover is only an upper bound and a distinct integer-price proof would be needed.

## 6. Independent transition and allocation controls

The companion no-optimizer Python replay checks the explicit interpolation field using Fraction arithmetic, the derivative/error constants, and the original mandatory allocations (2) directly on the infinite nominal T lattice. For each of the 12 symmetric periodic banks and for both possible initial affine representations c=0 and c=sigma it tests 38 nominal periods across both joins and through the interior, for 24 cases, 16,720 literal support rows, 17,632 equal-first-two-key candidate checks, and 7,600 strict third-key signs. All pass. The uniform analytic error bound, not these finitely many samples, provides the all-position interpolation proof.

The three previous local packages contain exact physical candidate/capacity replays. The global proof here combines them by an actual single-site displacement field (6), a count of the original row allocation, and the explicit locality/separation checks above. It is an existence theorem for the sufficiently spaced original family, not a claim that the gigantic illustrative absolute scale is practically economical. No new complexity reduction or general solver is being asserted.
