# Exact corrected convex nerve at the reach threshold

Status: proof complete, independent audit pending. This is a topological theorem for actual ordinary Euclidean ball sections of a closed positive-reach set. It is not an unrestricted C5 H(16,3) theorem.

## Statement

Let A⊂R^D be nonempty and closed, with reach(A)>=tau>0. Let B_i=B(c_i,R_i), i in a finite index set I, be distinct closed balls with 0<=R_i<=tau. Discard empty sections K_i=A∩B_i. If all are empty the result is vacuous; suppose some are nonempty. Write U=∪K_i, C_i=conv(K_i), V=∪C_i and N for the ordinary nerve of (K_i).

Call i exceptional if R_i=tau, dist(c_i,A)=tau, and K_i is a full great sphere S^{s_i} centered at c_i in an affine (s_i+1)-plane, with s_i>=0. Then C_i is the corresponding closed (s_i+1)-disk. Write Z={c_i : i exceptional} and X=U∪∪_{i exceptional} C_i.

(1) The closed convex cover (C_i) has exactly the same nerve N.
(2) V\Z strongly deformation retracts onto U, fixing U pointwise. Away from ALL hull points at distance tau (including mixed contact-cone centers), the deformation is the common ambient nearest projection along straight segments; mixed centers are handled by a two-stage retraction.
(3) Each exceptional center c_i is private: it belongs to no other C_j. Distinct exceptional disks meet at most in one shared boundary point of A. In particular X is U with a disk of dimension s_i+1 attached along each entire corresponding exceptional sphere, and no identified disk interiors.
(4) The inclusion X→V is a homotopy equivalence, with homotopies fixing U pointwise. Thus the actual nerve N is homotopy equivalent to X, not necessarily to U at exactly the reach threshold. If there are no exceptional spheres, U itself is homotopy equivalent to N.
(5) For each integer q, the relative homology
  H_q(X,U;Z) ≅ direct sum over exceptional i with s_i+1=q of Z,
and therefore the relative long exact sequence gives precisely the sphere-cell corrections to the ordinary nerve. In particular all integral homology groups of U are finitely generated and vanish above a finite degree, and
  chi(U)=chi(N)+Σ_exceptional i (-1)^{s_i}.
The sphere-cell correction is an attachment statement and does not assert a wedge decomposition of U or of N.

Repeated identical balls may be discarded without changing U. The usual indexed nerve with repeats is also homotopy equivalent to the nerve with one representative per equal ball: the collapse of twin vertices has a section and its composite is contiguous to the identity because adjoining any duplicate of a present vertex preserves the intersection. We use distinct representatives throughout.

## Proof

Use the independently frozen critical multiball projection theorem
T15485 (critical multiball projection).
Its proof for each i individually states that for z∈C_i, delta=dist(z,A)<=R_i<=tau; equality delta=tau forces R_i=tau and z=c_i. If delta<tau then pi_A(z)∈K_i. Also use the independent single critical contact cone classification
T15455 (critical section topology):
if R_i=dist(c_i,A)=tau, the normalized section K_i−c_i is the radius-tau spherical intersection of a closed convex cone. A non-great-sphere section is a topological closed ball. We now check the stronger assertion needed here about the center. The convex hull of that spherical section can contain the origin even when the cone is not a subspace (e.g. a half-sphere). Thus it is necessary to treat every contact cone with lineality, not just full great spheres, at the projection stage. The following refined treatment removes their centers and then fills them in with no topological correction.

Let J be all i with R_i=dist(c_i,A)=tau and c_i∈C_i, including both great spheres and mixed cones with nonzero lineality. These are exactly the possible points of V at distance tau from A. If c_i∈C_i∩C_j for j≠i, equality for the second hull gives R_j=tau and c_j=c_i, contradicting distinctness; hence all these centers are private. Each C_i for i∈J is precisely cone_i∩closed ball of radius tau centered at c_i. To see this, every ray hits K_i at radius tau, the origin belongs to C_i by definition of J, and every radial segment is in C_i; the reverse inclusion follows from convexity of cone_i and ball. Let J_great⊂J be the great-sphere indices (the exceptional indices above).

For z∈C_i\{c_i}, i∈J, pi_A(z) belongs to K_i by the projection theorem. Since the radial endpoint c_i+tau (z−c_i)/|z−c_i| is itself in K_i and is uniquely nearest on the full ambient sphere to z, it is this projection. The segment z→pi_A(z) consequently never crosses c_i. For i∉J all of C_i lies at distance strictly below tau. Thus V minus the centers {c_i:i∈J} strongly deformation retracts onto U via straight projection segments. To obtain (2) with only exceptional centers removed, we handle mixed cones below.

For a subset of indices of size at least two, any z in their convex hull intersection cannot have delta=tau by the equality condition. It therefore projects into the intersection of all the actual sections. The converse is immediate; singleton and empty conventions agree. This proves (1), including intersections involving mixed contact cones.

For each i∈J choose 0<epsilon_i<tau strictly smaller than the distance of c_i to ∪_{j≠i}C_j, and choose the closed epsilon-balls around the private centers pairwise disjoint. This is possible by finiteness and compactness, with no restriction from an empty union. On V outside these open small balls set F(z)=pi_A(z). On the inner truncated cone C_i∩B(c_i,epsilon_i) set
  F(z)=c_i+(tau/epsilon_i)(z−c_i).
Here the image lies in C_i, and on the common epsilon boundary the two formulas agree by the radial observation. Hence F is continuous and maps V into X_all=U∪∪_{i∈J} C_i. For each individual C_j, F(C_j)⊂C_j; the straight homotopy (1−t)z+tF(z) stays in V and fixes U pointwise. Its restriction to X_all stays in X_all. Thus inclusion X_all→V and F are homotopy inverses relative to U.

Next remove the extra filled mixed cones from X_all. If i,j∈J, i≠j, any common z has dist(z,A)<tau, and projection p=pi_A(z) belongs to K_i∩K_j. The previous multiball theorem shows K_i∩K_j contains at most one point. If z≠p, the radial formulas show z lies on both segments from c_i and c_j toward p, with |c_i−p|=|c_j−p|=tau. Such two segments, from distinct points on the sphere centered at p, meet only at p. Thus z=p; in particular C_i∩C_j=K_i∩K_j⊂U. Also C_i∩A=K_i, since C_i⊂B_i. Hence each filled cone meets the rest of X_all exactly along its spherical section, and these intersections lie in U.

For i∈J\J_great the section K_i is a compact topological disk. It is an absolute retract for metric spaces (homeomorphic to a closed convex disk). Thus there is a continuous retraction r_i:C_i→K_i (e.g. via Tietze after a homeomorphism of K_i with a disk). The convexity of C_i gives the straight strong deformation retraction of C_i onto K_i along r_i. These homotopies glue continuously to the identity on U and all exceptional filled disks, because the sets are finitely many compact sets and all overlaps are among fixed points. This shows X_all strongly deformation retracts onto X. Combining with F proves (3)–(4).

For (2), V\Z has only the great-sphere centers removed, and in fact strongly deformation retracts onto U. First use the same F construction on the mixed private small neighborhoods and use radial pi_A on punctured exceptional disks; this gives a deformation onto U∪∪mixed C_i. For points outside a good or mixed cone, a straight path in their own C_j cannot meet any exceptional center by privacy. For points in an exceptional punctured disk the deformation goes radially outward. The deformation need not fix all the mixed C_i, only U. Then apply the mixed-cone strong deformation. The concatenation is a strong deformation retraction onto U. The ambient projection alone is not defined at mixed private centers, which is why the two-stage construction is needed. In particular mixed lineality sections cause no topological corrections but do require handling their private center. Nothing assumes a nearest projection there.

To identify the nerve, use the classical finite closed convex-cover nerve theorem for (C_i), whose nonempty intersections are convex and compact. This is specifically the finite closed convex theorem, not a nerve theorem for arbitrary closed good covers. For example Bauer–Kerber–Roll–Rolle, "A Unified View on the Functorial Nerve Theorem and its Variations", arXiv:2203.03571 and Expositiones Mathematicae 41 (2023), 125503, DOI 10.1016/j.exmath.2023.04.005, treats these covers directly. Thus V≃|N|.

Finally each exceptional disk meets U exactly in its boundary and distinct such disks meet only in U. X is obtained from U by these finitely many genuine disk attachments. The pair (X,U) is a good pair: the union of U and the open outer half-annuli of all disks is a neighborhood of U in X, and each such annulus retracts radially to its boundary, the finitely many retractions agreeing on overlaps. Thus the relative singular homology is the reduced homology of X/U, a finite wedge of spheres S^{s_i+1}. This gives the exact groups in (5). Because X≃finite nerve, the long exact sequence gives finite generation and eventual vanishing for U even without assuming tameness of A. Taking alternating ranks gives the Euler identity. If, for example, A is a round circle and the only ball is the closed ball with its center and radius equal to the circle's radius, N is a point and U=S^1; the formula gives 0=1−1. S^0 exceptional sections contribute genuine 1-cell attachments and can merge components. The theorem does not claim different critical sphere attachments are homologically independent in absolute homology; the boundary maps in the long exact sequence matter.

Literature: the strict-subreach section geometry appears in Attali–Lieutier (2015) cited in the preceding packet. Here the finite convex hull nerve and private-center analysis give the exact critical sphere-cell correction. No new external open-question closure or priority claim is made.
