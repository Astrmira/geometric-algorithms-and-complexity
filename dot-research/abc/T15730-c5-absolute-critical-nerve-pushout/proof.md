# Exact absolute restricted-nerve homotopy pushout and geometric filling at sharp reach

Status: full proof complete, independently audited before archival. This STRENGTHENS the earlier cofiber theorem to the homotopy type of the ordinary restricted nerve AND the projection map from the covered union. It also gives absolute torsion exclusion in ambient dimensions <=3. Ordinary Euclidean ball geometry; no unrestricted H(16,3) closure.

## The theorem

Let A⊂R^d be nonempty closed with reach>=tau>0, and let a finite family of actual closed balls B_i=B(c_i,R_i) satisfy the larger sharp center-dependent threshold
 R_i²<=tau²+(tau−dist(c_i,A))².
Write K_i=A∩B_i, discard empty K_i, K_J=∩K_i, U=∪K_i, N the ordinary restricted nerve, and Y the usual blowup of this finite cover. Assume U nonempty. The known blowup equivalence here is established rigorously by the previous latching-cofibration proof, not by an arbitrary closed-cover nerve claim.

As in the prior exact cofiber theorem, let Z be the finite set of centers of full great spheres of radius tau occurring as some actual K_J. For z∈Z its full contact set
 S_z=A∩∂B(z,tau)
is itself a full great sphere of dimension t_z, and is covered by the active local sections K_i∩S_z for I_z={i:z∈conv K_i}. Let N_z be their ordinary local nerve. The geometric filling disk D_z=conv(S_z) lies in the actual ambient Euclidean space. Form
 U^+=U ∪ ⋃_{z∈Z} D_z.
Then distinct filled disks meet only in U (in fact at most one boundary contact point), and each D_z meets U exactly in S_z.

Let X be the space obtained from this actual geometric set U^+ by attaching the finite complex |N_z| at the single actual center point z, for each z∈Z. More precisely identify one chosen vertex of |N_z| with z in U^+, without any other identifications. Then the ABSOLUTE homotopy equivalence and map classification are
  |N| ≃ X,
  f:Y→|N| corresponds under Y≃U and this equivalence to U→X inclusion, up to homotopy.    (1)
The local |N_z| is contractible or the explicit dependence-suspension complex of the full contact normal rank k=t_z+1 as previously established. Its chosen basepoint is immaterial up to homotopy since it is path connected.

Thus in particular the cofiber of f is the exact wedge of S^{t_z+1}∨|N_z| over actual centers, recovering the prior result (including S^0 automatically) and the exact cofiber torsion spectrum. But (1) contains strictly more information: the attachments of the center spheres are the actual geometric inclusions of the full round spheres S_z in U, not unspecified homology maps or arbitrary cells.

**Absolute homology consequence.** The compact Euclidean set U^+ is locally contractible, hence a finite-dimensional metric ANR, and has finitely generated homology. Therefore absolute integral torsion of |N| can occur ONLY in degrees
   [1,d−3] ∪ [6,2d−4].
An interval with upper endpoint smaller than lower is empty. In particular in ambient R^d for d<=3 the restricted ordinary nerve at the full sharp closed threshold is ALWAYS torsion-free in integral homology, irrespective of the underlying closed positive-reach set A. For d=4 only degree 1 is possible; this packet does not assert its sharpness. The main distinction from the earlier cofiber exclusion is that here the first interval comes from the actual filled Euclidean subset U^+ itself, while the second arises from local correction complexes.

## Prerequisites

We use the following independently frozen results and their precise established scopes.
- T15510 (sharp center-dependent reach threshold): weighted ambient projection estimate, reach preservation, and AR-or-full-sphere dichotomy for all closed intersections up to this radius threshold.
- T15530 (closed-cover spectral sequence and ANR latching): local contractions of finite unions, ANR and latching NDR, finite closed cover blowup equivalence.
- T15570 (dependence suspension): every exceptional full sphere lies in full contact sphere, exact non-positive-spanning suspension.
- T15575 (center-resolved cofiber): local geometry, in particular the local sections cover S_z, precise equivalence of a nonempty local spherical intersection with the actual global K_J sphere at z, and nullhomotopy of the local blowup projection f_z:Y_z→|N_z|. We only need those local statements, not its spectral/cofiber proof.
- T15710 (complete cofiber torsion spectrum): local torsion restriction for active normal rank and sharp cofiber spectrum.

## 1. Objectwise contractibility after local cones

Index by the finite poset of nonempty simplices J∈N with arrows J→I when I⊂J. The global diagram K has value K_J and its face maps are inclusions. For a fixed center z, define local diagram L_z(J)=K_J∩S_z if J⊂I_z and that intersection is nonempty; otherwise use the empty space. A face of a nonempty local simplex is again such a simplex, so the face inclusions make this a well-defined diagram (the map from the empty space is unique). Let Q_z(J) be a point if L_z(J) is nonempty and empty otherwise, with the evident maps. These give natural maps L_z→K and L_z→Q_z.

Take the disjoint unions of these diagrams across the finite centers, L=⊔_z L_z and Q=⊔_z Q_z. At each object J construct the double mapping cylinder
 T(J)=K_J ⊔ (L(J)×[0,1]) ⊔ Q(J) / endpoint identifications,
i.e. attach the cone on each nonempty L_z(J) to K_J via the actual inclusion, with separate cone vertices. The face maps commute, making T also a finite diagram. Each T(J) is nonempty.

We claim EVERY T(J) is contractible. By the sharp threshold theorem K_J is an absolute retract (hence contractible) or a full great sphere. Each nonempty local L_z(J) is a spherical convex cone section and therefore a topological disk or full great sphere.
- If K_J is contractible, no local intersection is a full sphere: by the exact local/global sphere equivalence a local sphere would force K_J to be that actual sphere. Hence all nonempty L_z(J) are contractible. Attaching a cone on a contractible space via the double mapping cylinder is a homotopy equivalence of the original space with the pushout, because the other map to its cone point is a homotopy equivalence. This is the standard homotopy-pushout property, valid without the attaching map itself being a cofibration. Finitely many such cone attachments preserve the homotopy type.
- If K_J is a full sphere, exactly one center z contributes an identical local sphere L_z(J)=K_J (the center of a full sphere is unique and its containing indices belong I_z). Attach this cone along the identity first to make the space contractible. Every other local nonempty intersection is a disk (again by the exact equivalence and center uniqueness). Their cones do not change homotopy type as above. The conclusion holds equally for a two-point S^0, whose cone is an interval.

Thus the natural map of diagrams from T to the constant one-point diagram is an objectwise homotopy equivalence.

## 2. Finite bar construction and the global homotopy pushout

We recall explicitly the homotopy colimit model used here to justify both invariance and interchange. For a finite poset diagram D, its bar construction has one copy D(J_0)×Δ^p for each chain J_0⊃J_1⊃...⊃J_p, glued on faces by the structure maps (in particular dropping the first object uses D(J_0)→D(J_1)). This is the standard simplicial replacement/homotopy colimit in compactly generated spaces. For these finite compact diagrams the bar spaces are compact Hausdorff. Filtering by chain length, each stage attaches products D(J_0)×Δ^p along D(J_0)×∂Δ^p, whose inclusion is an NDR cofibration. Thus an objectwise homotopy equivalence of diagrams gives a homotopy equivalence of these bars by finite induction using homotopy-pushout invariance (base stage disjoint union). This elementary argument also proves the specific homotopy-colimit invariance needed here without assuming all face maps are themselves cofibrations.

The bar of K is naturally homeomorphic to the ordinary blowup Y after barycentric subdivision of N: a chain J_0⊃...⊃J_p parametrizes the associated simplex in sd N, and the largest original simplex J_0 determines its fiber K_{J_0}. If the largest simplex is removed on a face, precisely the required inclusion K_{J_0}→K_{J_1} occurs. Equivalently the largest simplex with nonzero barycentric coefficient is exactly the original support of the point in |N|. The bar of the constant point diagram is |sd N|≅|N|. Under these identifications the natural map from K to the point diagram induces exactly the original nerve projection f, with the usual subdivision homeomorphism. The same argument for L_z,Q_z (only chains starting at a nonempty local simplex contribute, and all faces are local) identifies their bars with the local blowup Y_z and |N_z| respectively. The bars of the disjoint-union diagrams L,Q are respectively the disjoint unions of those local spaces, because every structure map preserves the center label.

The bar of the objectwise double mapping cylinder T is naturally homeomorphic to the double mapping cylinder of the bars
  Y ← ⊔_z Y_z → ⊔_z |N_z|.
This can be seen directly: expand each T(J_0)×Δ^p into the three pieces K(J_0)×Δ^p, L(J_0)×[0,1]×Δ^p, and Q(J_0)×Δ^p. Taking face identifications and endpoint identifications in either order gives the same quotient of the same finite disjoint union, with the same topology (all constituent spaces compact Hausdorff, products with compact simplices preserve these finite quotients). This yields the actual double mapping cylinder model of the homotopy pushout, not a naive interchange of ordinary colimits with arbitrary unions.

Since T→point is objectwise a homotopy equivalence, the bar invariance just proved identifies this global double mapping cylinder up to homotopy with |N|. Moreover its restriction on the included bar K=Y is precisely f, since the map K→T→point is the original constant point projection. Thus it is a comparison of the map, not just a comparison of unlabelled homotopy types.

## 3. Replace the local right maps by constants, preserving the left map

By the previously verified local center theorem each local nerve map f_z:Y_z→|N_z| is nullhomotopic. Replace each by a constant at a chosen vertex of the local nerve; homotopy invariance of the double mapping cylinder under a homotopy of either leg gives a homotopy-equivalent pushout, preserving the included Y up to homotopy.

The projection Y→U is a homotopy equivalence by the latching-cofibration proof. Likewise Y_z→S_z is a homotopy equivalence (apply the same theorem to the actual restricted hemisphere cover of S_z). Their LEFT inclusion square commutes EXACTLY: both these projections send the blowup point to its underlying actual Euclidean point. The right maps are now constants and also commute with these replacements. Thus objectwise homotopy-pushout invariance gives the model
  U ← ⊔_z S_z → ⊔_z |N_z|,
with each right map the constant at its local chosen vertex. Its double mapping cylinder is U with the cone on each S_z attached along the actual inclusion, and |N_z| attached at the corresponding cone apex. These cones are the genuine filled Euclidean disks D_z, as we prove next. This sequence of equivalences tracks the original map f as inclusion of U. It handles disconnected U and the two-point spheres without any fundamental-group or basepoint restriction.

## 4. The filled spheres give an actual embedded Euclidean space

For z∈Z, S_z=A∩∂B(z,tau) and dist(z,A)=tau. Thus A∩D_z=S_z, because every relative-interior point of the radius-tau disk D_z is in the excluded open ball, and the boundary in its affine span is exactly S_z. All of S_z lies in U (covered by its active local hemispheres), so D_z∩U=S_z.

Let distinct centers z,w have a common disk point x. For each disk separately, x belongs to the convex hull of the contact section A∩B(center,tau). The earlier weighted radius<=tau projection theorem says dist(x,A)<=tau, equality forcing x equal to that center. Since the disks have distinct centers, dist(x,A)<tau. Its unique ambient projection p belongs to both full contact spheres. If x lies in a punctured disk, this projection is its radial unit endpoint: among points of the full sphere the unique nearest to a noncenter point in its affine disk is the radial endpoint, and the weighted theorem places the ambient projection in that sphere. If x=p, it is already in U. Otherwise x lies in each of the two radial segments from z and w toward p. Both centers are at distance tau from p and are distinct, so those segments meet only at p. This contradiction shows every common disk point lies in the boundary sphere intersection, hence in U. The earlier contact-only critical ball theorem additionally bounds that sphere intersection by at most one point. Consequently the quotient obtained by attaching the topological cones to U along the actual full spheres is homeomorphic to the subset U^+ of R^d: the natural map is a continuous bijection from a compact space into a Hausdorff space. Each cone apex is genuinely the center z. This finishes the geometric identification of the absolute model X and the map statement (1).

As a check, collapsing U in X produces precisely the wedge over z of S^{t_z+1}∨|N_z|. The inclusion U→X is a cofibration: disk attachments along their boundary use the boundary cofibrations, and the subsequent finite complex attachments at their chosen vertices use vertex cofibrations. Pushout preserves cofibrations. Thus relative quotient computes its homotopy cofiber, which recovers the earlier result with a simpler proof and no S^0 splitting. For the present theorem it is the actual absolute filling model, not this quotient alone, that matters.

## 5. Local topology of U^+ and absolute torsion upper bound

The finite union U is already compact ANR and locally contractible, with arbitrarily small ambient-ball neighborhoods contractible within themselves, by the previous common projection proof. To see that U^+ is locally contractible too, first take x∉U: it belongs to the relative interior of exactly one filled disk and has positive distance to the finitely many other compact pieces, hence a small neighborhood is convex in that disk. If x∈U, shrink an ambient neighborhood so it meets no filled disk not containing x (finitely many compact disks). For a disk D_z containing x, x belongs to its boundary S_z. For a point y of this disk within rho<tau/2 of x, radial projection outward to q∈S_z is defined (since |y−z|>=tau−rho>0), satisfies |y−q|=tau−|y−z|<=|y−x|, and hence |q−x|<=2rho. The radial straight homotopy stays within the disk and within B(x,2rho). For points in U keep them fixed. These finitely many local deformations agree on all intersections, which lie in the fixed boundaries in U, so they paste continuously. Then the resulting points of U near x can be contracted by the common projection contraction of U in a sufficiently small chosen neighborhood. This yields a contraction of a sufficiently small neighborhood of x in U^+ within any prescribed neighborhood of x. Thus U^+ is compact, finite dimensional and locally contractible, hence ANR by Borsuk's theorem. Its homology is finitely generated directly from the finite disk attachments to U (which already has finitely generated homology via the prior finite spectral sequence), and vanishes above a finite degree.

For a compact locally contractible subset U^+ of R^d, view it inside S^d via one-point compactification. Alexander duality gives
 H~^{d−1}(U^+;Z) ≅ H~_0(S^d\U^+;Z),
a free abelian group, and H^j(U^+;Z)=0 for j>=d (the omitted infinity point ensures a nonempty complement; standard reduced conventions). Universal coefficients for these finitely generated groups imply H_i(U^+;Z) has no torsion for i>=d−2, since any nonzero finite torsion subgroup in H_i injects via its Ext into H^{i+1}, which is free in the first possible degree and zero above. H0 is always free. Consequently the only possible torsion degrees of U^+ are 1..d−3 (empty in d<=3).

The local complexes N_z are contractible or the previously classified nonspanning complexes in rank k=t_z+1<=d. Their possible torsion degrees are k+1..2k−4 for k>=5 and none for k<=4, hence all local torsion lies in 6..2d−4. Attaching these path-connected local complexes by a single vertex gives no additional homology torsion: each such 1-point attachment is the usual wedge at its connected component, with reduced positive-degree homology direct sum. Formula (1) proves the stated union of absolute torsion ranges, including absolute torsion-freeness in d<=3. This result does NOT say an arbitrary nerve in ambient d>=4 is torsion-free, and it does not yet classify all degrees in the low Euclidean interval by realization.

## Scope and literature

This is an absolute homotopy/map classification, strengthening the earlier cofiber wedge. The finite bar construction is the usual one used in Bauer–Kerber–Roll–Rolle, "A Unified View on the Functorial Nerve Theorem and its Variations", https://arxiv.org/pdf/2203.03571, Section 5; the explicit finite chain filtration and double-cylinder interchange above justify our application. Alexander duality and universal coefficients are used for compact locally contractible finite-dimensional subsets, not arbitrary wild covers. Critical sphere contact, exact physical ball inequalities, and closed threshold hypotheses are retained throughout. No unrestricted H(16,3) closure or priority claim is made.
