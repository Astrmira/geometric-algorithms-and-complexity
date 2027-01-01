# C6 — Lorentz collapse for uniformly acute complete-owner sphere families

## Theorem

Let a finite linear strict-Delaunay tetrahedral family have **complete owner adjacency**, i.e. every pair of selected sphere owners has a shared contact label. Let delta=max over distinct owner pairs of (1−cos(theta_ij)), where theta_ij is the angle between their outward unit normals at their common contact (constant along their sphere intersection). For sufficiently small delta>0, a single orientation-preserving-in-the-ball-sense conformal transformation of compactified R³ (possibly a Euclidean reflection) sends all selected balls to bounded balls with normalized sphere parameters within O(sqrt(delta)) of the same unit ball at 0. All actual contact signs, tetrahedral affine independence, and pair angles are preserved exactly.

Consequently for a fixed complete-owner incidence system, uniform acute realizability implies near-common-center/common-radius realizability up to these conformal transformations; the reverse is immediate from the unit-normal formula at shared contacts. This includes the saturated AG(2,3) tetrahedral incidence as a candidate, but **does not establish its arbitrary-acute realization**. The AG3 actual Delaunay theorem from the separate polar-ellipsoid result requires no acute condition; the present theorem identifies a geometric necessity if one strengthens it to all angles tending to zero. It also implies the generic owner-patch/topological defect tax is relevant in the acute complete-owner regime. The strict first-order planar quadratic-envelope model is still stronger: normalized distinct sphere differences or contact directions may degenerate, so no inference to a transverse strictly separated envelope is made.

The argument is a uniform finite-dimensional Lorentz boost, independent of the number of owners.

## 1. Sphere and point model

Use R^5 with bilinear form
    <(x,a,b),(x',a',b')> = x·x' + a a' − b b',
where x∈R³. A sphere with center C and radius R>0, oriented by its bounded ball, corresponds to
    s=(C/R,(||C||²−R²−1)/(2R),(||C||²−R²+1)/(2R)).
Its Lorentz norm is 1. For any sphere pair that intersects, their two unit outward normals at a common contact X have cosine
    cos(theta)=(R_i²+R_j²−||C_i−C_j||²)/(2R_i R_j)
              = <s_i,s_j>.
This follows immediately by expanding the squared distances in the ordinary cosine rule and by substituting the Lorentz coordinates. With complete owner adjacency all pair Gram entries are controlled, not only some edges.

The finite point x corresponds to the future null vector
    hat x=(x,(||x||²−1)/2,(||x||²+1)/2).
One has
    <s,hat x> = −(||x−C||²−R²)/(2R).
Thus the sphere equation and exterior/interior signs are exactly orthogonality and signed halfspaces of the null cone. The future null point at infinity is the ray q_inf=(0,1,1), and <s,q_inf>=−1/R<0 for every oriented bounded ball.

We will use linear Lorentz isometries preserving the future null/timelike cone. They induce conformal projective maps of its null rays, i.e. the compactified Euclidean space. For any future null vector q=(x,a,b) not on q_inf, one has b−a>0 and q/(b−a)=hat(x/(b−a)) as follows from its norm-zero identity and the future condition. Hence when such an isometry sends a finite contact to a finite point, its rescaling factor is positive, preserving exact exterior/interior/incidence signs. A transformed spacelike unit vector s' whose b−a>0 is again a bounded oriented ball, with R'=1/(b−a), C'=R' x; its norm-one identity gives the displayed sphere formula.

## 2. Uniform Lorentz boost collapse

First apply an ordinary similarity so owner0 is the unit ball at 0. Its vector is s0=(0,-1,0). Similarities preserve all required geometry/angles. Decompose
    s_i = alpha_i s0 + w_i,
    alpha_i=<s_i,s0>,  w_i ⟂ s0.
Then alpha_i∈[1−delta,1], and w_i lies in s0^perp, a Lorentz space R^{3,1} (three spatial coordinates, b/time coordinate, a=0). The Gram estimates are
    0<= <w_i,w_i>=1−alpha_i² <=2delta,
    |<w_i,w_j>| = |<s_i,s_j>−alpha_i alpha_j| <=2delta.
Cauchy-Schwarz is not valid for this indefinite form; we instead explicitly normalize the nearly null common configuration.

Write w_i=(x_i,t_i)∈R^{3,1} and T=max_i |t_i|. If T<=sqrt(delta), its Euclidean norm obeys
    |x_i|²+t_i² <= 2delta+2T² <=4delta,
so no boost is needed. Otherwise choose an index j with |t_j|=T>sqrt(delta). Spatially rotate in R³ (fixing s0 and time) so x_j=(sign(t_j) a,0,0), a=sqrt(T²+<w_j,w_j>)≥T. Define lightcone coordinates
    u_i=t_i+x_{i,1},  v_i=t_i−x_{i,1},  z_i=(x_{i,2},x_{i,3}).
The Lorentz norm is |z_i|²−u_i v_i, mutual bilinear form z_i·z_j−(u_i v_j+v_i u_j)/2. In particular z_j=0,
    2T <= |u_j|=T+a <=(1+sqrt(3))T,
    |v_j| <=2delta/|u_j|
because z_j=0 and the Lorentz square ≤2delta. For all i, |u_i|≤|t_i|+|x_i|≤(1+sqrt(3))T<1.4 |u_j|. The small mutual Gram with j then yields
    |v_i| <= [2|<w_i,w_j>|+|v_j u_i|]/|u_j|
            <= (4+2.8)delta/|u_j| <7delta/|u_j|.
Also |z_i|²=<w_i,w_i>+u_i v_i≤(2+1.4·7)delta<12delta.

Apply the future-preserving Lorentz boost (positive factor)
    u -> k u,    v -> v/k,    z unchanged,
    k=sqrt(delta)/|u_j|>0.
It preserves the lightcone bilinear form and fixes s0, and produces |u_i'|<1.4 sqrt(delta), |v_i'|<7 sqrt(delta), |z_i'|<sqrt(12delta). Since (x_1')²+(t')²=((u')²+(v')²)/2, all transformed w_i have Euclidean norm <7 sqrt(delta). Combining |alpha_i−1|≤delta gives e.g. Euclidean ||s_i'−s0||<8sqrt(delta) for delta≤1. In particular their b−a all converge to 1 as delta→0, and transformed centers converge to 0, radii to1.

If delta=0 and the original family has more than one linear owner, any two distinct owners at angle0 would have coincident spheres or an internal sphere tangency (distance of centers equals absolute radius difference). A smaller ball entirely contained in the larger cannot have its other required labels strictly outside the larger. Coincident sphere likewise cannot exclude the other's other labels. Thus delta=0 itself does not occur for a nontrivial strict linear complete-owner family; the theorem concerns a sequence with positive delta tending to zero. A one-owner family is trivial.

## 3. The conformal normalization preserves actual strict tetrahedral geometry

The rotations/boost are Lorentz isometries preserving the future cone (positive boost factor in lightcone coordinates, ordinary spatial rotation). For sufficiently small delta all transformed sphere vectors have b−a>0, so the projective infinity direction is strictly exterior to every transformed oriented sphere. No selected contact can be sent to infinity, because it was orthogonal to at least one incident sphere vector and the isometry preserves orthogonality. Every selected finite point thus acquires the positive homogeneous normalization factor described above. The exact sign identity with sphere power proves preservation of every strict empty-sphere sign. Pair normal angles preserved because their cosines are Lorentz inner products.

Nonzero tetrahedral volumes are preserved, even under this non-affine positional map. The original four independent contacts on an old sphere have independent homogeneous paraboloid lifts (1,x,||x||²); on the sphere ||x||² is affine in the preceding four coordinates, so this homogeneous lifted rank is exactly their spatial affine rank=4. The Lorentz null coordinates (x,a,b) are a common invertible linear change of these five homogeneous lift coordinates. The Lorentz transformation is invertible, and each finite null-ray renormalization multiplies its column by a nonzero scalar. Their transformed lifts therefore still have rank4. On the new bounded sphere their lifted rank again equals ordinary affine rank. Thus every transformed owner still has four genuine independent sites and its actual circumsphere is the transformed oriented sphere.

The orientation/positive-pole detail is why a Lorentz boost here does not accidentally send empty bounded balls to excluded exteriors. The argument proves the advertised uniform common-unit limit and the complete-graph incidence restriction is essential in controlling every w_i mutual product.

## 4. Exact rational stress control

The checker starts from five unit-radius sphere vectors with centers 0, (3eta,0,0), (eta,eta,0), (2eta,0,eta), (2eta,−eta,eta), for eta=1/100 and 1/1000. These all-pair intersections have acute angles whose maximum deficit delta is 9eta²/2. It applies a huge rational Lorentz boost on u=t+x1 (factor 10^20) and v=t−x1 (inverse factor), making enormous time-like Euclidean coordinates without changing the Lorentz Gram; all oriented radii remain positive. The maximum-|time| anchor is the known x-axis owner (transverse entries exactly zero), so the anchor normalization argument applies without an irrational spatial rotation. Use the rational comparable factor 3eta/|u_anchor|, within a fixed factor of the exact sqrt(delta)/|u_anchor|. All transformed spacelike unit sphere vectors and all pre/post pairwise Lorentz Gram entries are verified exactly, the normalized spheres have positive radius and squared Euclidean distance from s0 <100delta, and recovered centers/radii are correspondingly near unit. This deliberately stresses indefinite null-direction scaling, rather than merely testing initially bounded sphere vectors. It is an algebraic sphere-parameter control of the general collapse theorem; the control itself does not assign tetrahedral label incidence or claim that those five arbitrary balls form a selected K5 exposed sphere family.
