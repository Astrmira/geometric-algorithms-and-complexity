# A physical nonlocality inverse for ball banks on small-cluster hierarchies

This is a rigorous geometric application of the weighted whole-child quadratic energy theorem. It quantifies how an all-scale ball-hardness construction in a familiar recursively separated-cluster geometry would necessarily have to depart from sparse local whole-child query banks. It does not claim that every original stock is such a hierarchy, or that all actual ball traces have bounded nonlocality.

## 1. Uniform at most four genuinely partial child clusters

Consider finitely many distinct prescribed child centers c_1,…,c_b in real R³ in general position (no four coplanar, no five cospherical). Give each a closed Euclidean cluster ball of radius δ around its center. There exists a sufficiently small positive δ so that the sphere boundary of ANY ordinary real Euclidean ball (arbitrary center and radius) intersects at most four distinct such cluster balls.

For b≤4 this is immediate. Otherwise write Z(c)=(||c||²,c,1)∈R⁵. Every five distinct center rows Z(c_i) are linearly independent: a nonzero annihilating vector with first coordinate zero would give an affine plane through all five; with nonzero first coordinate it gives a real sphere equation through the five distinct centers (a sphere through distinct points cannot have negative/zero squared radius). Both violate GP. Let σ be the minimum positive least singular value of the finitely many five-row lifted matrices. Fix M≥1 bounding the norms of all center points. On their δ≤1 neighborhoods the lift Z has Lipschitz constant ≤C(1+M).

If the sphere boundary of a true ball met five cluster balls, take actual boundary points q_i with ||q_i−c_i||≤δ. Its genuine exterior power vector is q=(1,−2z,||z||²−r²), z true center, r radius. Normalize this nonzero vector by its Euclidean norm. Then its evaluations at all Z(q_i) are zero exactly, so the five-center lifted matrix multiplies the unit vector to a vector of length ≤sqrt(5) C(1+M) δ. This contradicts its least singular value σ when δ<σ/[sqrt(5) C(1+M)]. The normalization covers arbitrarily large actual centers/radii; no bounded parameter or limiting plane assumption is hidden. This is the standard small separated-cluster partial-count mechanism, explicitly recalled here to check its uniform geometric hypotheses.

If the points in the child cluster are some hits and some misses of an actual ball, a segment between two such actual labels lies in their convex cluster ball and meets the physical sphere boundary by continuity (including closed/open endpoint equality). Thus at most four child subtrees can be PARTIAL in any actual ball trace. Entirely included and entirely excluded clusters are not partial. This applies uniformly to all true balls, not merely ones near the chosen center scale.

## 2. Fixed child-representative VC bound despite whole-child containment

Take a genuine finite rooted hierarchy of the original physical stock. For every internal node v, assume each child subtree's points lie in a sufficiently small cluster ball about a distinct fixed GP child center, as in §1. The different hierarchy levels may use entirely different configurations/scales, and unequal child masses are unrestricted. The global leaves are distinct actual labels. Fix one actual representative leaf r_c in each child subtree c.

For a true ball B, define the local full-containment pattern
                    F_v(B)={c child of v: P_c⊆B}.
This is NOT immediately the trace of a ball on a representative point set; whole-child containment quantifies over every physical descendant. But B's actual representative trace on the r_c differs from F_v(B) by deleting at most the four partial children. Indeed a fully contained child has its representative in B, an entirely outside child does not, and any deleted representative-hit child must be partial. Therefore on every m-child restriction, the number of different local full-containment patterns is at most
               C m^4 Σ_(i=0)^4 binom(m,i) = O((m+1)^8).
The first factor is the actual ordinary 3D ball trace growth on the m representative labels, the second the arbitrary at-most-four deviations allowed by the genuine partial bound. This polynomial with universal constant implies uniformly bounded VC dimension of each local full-containment child range system: shattering m children would require 2^m patterns, eventually contradicting the fixed polynomial. Restricting to patterns supported on ≤D_v children cannot increase this dimension.

This is a genuine physical bridge to the weighted hierarchy theorem. It does not conclude that the local full-containment pattern has ≤D_v children; that width cap is a separate scope condition in the following inverse.

## 3. Exact physical parent-piece decomposition and energy

For every actual ball B whose trace is not all of P, the canonical decomposition into maximal wholly hit subtrees is exact. Starting at the root, at each encountered partial node v take its whole-child set F_v(B), output the union of all those complete child subtrees as one parent piece when nonempty, descend its partial children, and skip all fully outside children. This process terminates; any hit singleton leaf is an entire included child of its parent (unless already included in a larger fully hit subtree). Every actual hit label belongs to exactly one of the maximal fully hit subtrees, and the pieces at distinct parent nodes are disjoint. Their union is exactly P∩B, with no extra geometric proxy mass. Write π(B) for the number of parent nodes contributing a nonempty whole-child piece. If the ball contains all of P, treat it as the single root-subtree range, always hit by a nonempty sentinel.

Fix constants A>0 and S≥1. Restrict attention to any family F of actual ball traces such that in this genuine hierarchy each contributes only local pieces with at most D_v≤A ln(2+n_v) whole children at parent v, and each trace has at most S participating parent pieces overall. These conditions may be checked on any supplied lower-witness subfamily; they are not asserted for every ball. Whole-stock ranges may be included separately.

Theorem (actual hierarchical nonlocality energy):
       Σ_j (τ_F(k_j)/R_j − 2S)_+² ≤ C_A S² [ln(2+N)]²,       (1)
where k_j=2^j, R_j=N/k_j, j=0,…,floor(log_2 N), and τ_F is the strong hitting number for the same F's k_j-heavy actual traces on original P.

Proof. Form the local whole-child bank at every parent of all actual full-containment patterns supported on at most D_v. Its local child VC dimension is absolute by §2; its label tree is exactly the arbitrary mass hierarchy from the weighted quadratic energy theorem. Thus its normalized excess energy above one is O_A(ln²(2+N)). For k_j≥S choose the lower dyadic threshold
                         k'_j=2^(j−ceil(log_2 S)).
It obeys k'_j≤k_j/S and k_j/k'_j≤2S, and distinct eligible j map to distinct j'. Every k_j-heavy allowed actual trace is a disjoint union of at most S true local ranges and therefore has one member of size at least k_j/S. A local-bank k'_j-strong net hits it at an original leaf wholly inside B. The local sentinel also hits root-subtree ranges. It follows that normalized τ_F/R_j is at most (2S) τ_local(k'_j)/R'_j . For k_j<S, all N labels give τ_F/R_j≤k_j<S, so zero excess. Square the positive excess above 2S and sum, using the local model energy. This gives (1). Nothing is inferred from the number of partial children alone: their recursive paths can visit arbitrarily many parents and generate large π(B).

## 4. Real nonlocality necessary for a full-log multi-scale lower in this setting

Suppose for some constants 0<a<b≤1 and c>0 we have M distinct dyadic thresholds with R_j∈[N^a,N^b] on one stock. At each such threshold a finite family of actual k_j-heavy witness balls requires at least cR_j ln R_j selected original labels. Take their union as F. If every one of these actual witness traces has local piece cap D_v≤A ln(2+n_v) in the chosen genuine hierarchy, then
                         max_(B∈F) π(B) ≥ Ω_(A,a,c)(sqrt M).  (2)

Indeed if S=max π(B) is ≥c a ln N/4 then (2) holds immediately since M≤1+log_2 N. Otherwise on every hard scale the normalized excess above 2S is at least ca ln N/2. Sum its squares across these M scales and apply (1), obtaining S²≥constant·M. In particular if this one hierarchy is used to witness full-log hardness throughout Θ(ln N) dyadic scales in a polynomial window, then some actual hard witness ball must have Ω(sqrt ln N) distinct genuine contributing parent nodes, unless the sparse local width cap itself fails. This is a precise restriction on the proposed hard geometric construction, not a global claim about all arbitrary ball stocks.

The inverse complements the earlier weighted whole-child obstruction. Even if every individual node's child subconfiguration is very carefully separated so only four children can be partially crossed at once, combining many such partial paths can be mathematically necessary for difficult actual ball queries. A global C1 construction cannot obtain its full-log lower at all scales solely from few isolated local banks of the stated width.

## 5. Actual geometry control

check.js generates two physical nested hierarchies with true three-dimensional moment-curve child-center arrangements, scaled by an extremely small common rational factor at each depth. The points are genuine stock leaves; sphere centers/radii for support quadruples are computed by exact integer Cramer formulas on the common scaled geometry. It tests 180 actual true sphere queries, including spheres through four genuine child centers at different nodes and arbitrary local ordinary balls, across 194 actual tree nodes and 150 aggregate leaf labels. All 14,850 actual Euclidean leaf signs are directly evaluated; 4,410 partial-child counts and representative-pattern checks agree, maximum partial children exactly four observed. All 180 actual full-child recursive decompositions recover the exact true trace, with disjoint leaf pieces whenever nonempty; 334 actual parent pieces, maximum eight parent pieces in a single finite tested query. These are exact geometry and decomposition controls rather than empirical validation of the asymptotic energy inverse. The proof of uniform control over EVERY true sphere is the actual normalized-power matrix argument in §1.
