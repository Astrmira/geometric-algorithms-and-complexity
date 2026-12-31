# C5: exact marked-exterior frontier at both critical plane walls

## Statement and relation to free H(16,3)
Consider the actual critical-wall Types III–IV (four coplanar physical sites K plus the fixed stereographic pole; their five lifted rows have rank four, and no other five lifted rows are dependent). Normalize the contact plane to physical z=0, and call the side z>0 selected. In Type III exactly one other site B has z>0, the target T is B plus the two positive diagonal sites A of the contact circuit (the side of the physical affine relation with positive signed squared-norm sum), and the remaining physical outside m≥1 labels have z<0. In Type IV K consists of an outer triangle T and one interior planar point q, and all m≥1 other sites lie on z<0.

Call a physical outside label u *marked* if some pair of T together with u is an ordinary strict triple trace at the wall, with all other physical labels excluded. The exact minimum number of marked physical outside labels over true sole-wall stocks is **one in Type III**, and **min(2,m) in Type IV**. The bounds are all sharp for every finite positive m, by rational physical constructions admitting sole-wall general position. These are statements about the pair extensions at the wall, not the count of all triples or of safe fives. None of the 16-point controls closes the free H(16,3) problem.

Combining with the previously proved Type I/II sphere-wall sharp minima 1 and 0 gives a uniform restriction on any hypothetical no-safe-five stock: it has a neighboring critical wall, whose old safe-five family is nonempty, consists of fives containing one fixed triple T, and can use as its two further labels at most **10** eligible physical exterior labels. Indeed the critical-wall lemma excludes all remaining physical contact blockers, and every marked exterior is excluded by definition. The available physical exterior counts in Types I–IV at 16 sites are 11, 10, 11, 12; subtracting the sharp necessary minima 1, 0, 1, 2 gives at most 10 in every case, hence at most binom(10,2)=45 possible old safe fives. This is a necessary critical-wall reduction and not a claim that the 45 safe-five bound is attainable, much less that a wall with all off-target fives covered exists.

## 1. Exact marked frontier in the plane's homogeneous coordinate chart
Use raw lifted rows b(x)=(x,1,||x||²)∈R^5, and pole p=(0,0,0,0,1). A strict score is positive on the desired physical labels and negative on the others and at p. The wall score h=z vanishes on K and p, selects B if present, and has negative value on all outside labels. In Type III the two pairs {B,a}, a∈A, and in Type IV all three pairs of T, are themselves ordinary strict traces: their prescribed K-and-pole signs at the wall score's contacts are not the circuit orthants sign(c) or -sign(c), so an arbitrarily small linear score perturbation can strictify them while preserving all noncontact signs. (The restriction map to the five contact scores has rank four and image c^perp, hence meets every open sign orthant except the two exceptional ones.) In Type III the all-contact pair A cannot have ANY outside extension as a strict triple: its prescribed positive signs on A and negative signs on the other two plane contacts and pole are exactly the circuit orthant. This obstruction keeps the pole negative, so it applies to ordinary real balls, not just a prescribed intercept model.

For any such strict pair S let U_S be its actual marked outside labels. Its full-dimensional closed score cone has signed inequalities from K, pole, B (if included), plus each physical outside label. An outside inequality is nonredundant exactly when the corresponding strict triple S+u exists: if one inequality can be violated with all others weakly satisfied, adding a sufficiently small strict pair witness makes the other inequalities strict while preserving the violation. Conversely a strict triple witness is such a violation. These signed homogeneous normals are distinct and none are positive scalar duplicates, so the redundants can be removed simultaneously (equivalently, retain the facet-supporting inequalities of the full-dimensional cone). The finite linear alternative then gives, for each unmarked u,
    b(u) ∈ cone({-b(i): i∈S∩K}, {+b(j): j∈K\S}, p,
                    {-b(B) if B∈S}, {+b(w): w∈U_S}).
The reverse implication for absence of an extension follows by evaluating this identity on any purported triple witness. This is the same exact signed cone principle as for the sphere walls; its projective normalization differs critically here because **the pole is a wall contact**, not an outside positive-normalization base point.

Normalize each outside row by -z>0, taking the same normalization b(B)/(-z_B) of the signed interior row -b(B) when B is included. Then h·row=-1. In the h=-1 affine slice identify
    v(x,y,z)=(X,Y,tau,Q)=(x/(-z),y/(-z),1/(-z),(x²+y²+z²)/(-z)),
    Q tau = X²+Y²+1.
Outside points have tau>0, Q=(X²+Y²+1)/tau>0; the included B maps to the other sheet tau<0, Q<0. The h=0 wall rays have coordinates
    k_j=(x_j,y_j,1,x_j²+y_j²) for K;
    k_p=(0,0,0,1).
The normalized outside row of an unmarked u must lie in
    v(u) ∈ conv(v(U_S) [union {v(B)} in Type III])
              + L_S,
    L_S = cone({-k_i:i∈S∩K}, {+k_j:j∈K\S}, +k_p).
Indeed evaluating h on the conical implication gives a total weight of one on the strictly normalized noncontact rows; all K and pole rays lie in h=0. The affine convex base is empty if U_S is empty and no B is included. In that case no outside u is possible under this inclusion. Conversely any displayed convex-plus-cone membership certifies absence of S+u. For Type III the interior B, *not the pole*, is the possible convex base besides U_S.

## 2. Intersection of the relevant signed cones
A general linear-algebra fact covers both cases. The five contact wall rays in R^4 have one dependence, all coefficients nonzero. Rescale each ray positively so its unique relation has the form
    sum_{a=1}^r t_a = sum_{b=1}^{5-r} c_b,
where t are the selected contact part A (r=2 or 3), and c are the other plane contacts and pole. For the pair family considered, its signed K-positive contact set is A minus {t_i} for some i. (For Type III this is a singleton since the pair also includes B.) Define
    L_i=cone(+t_i, {-t_j:j≠i}, {+c_b}).
Writing any vector in coefficient coordinates alpha_a,beta_b, unique up to adding lambda(1,...,1,-1,...,-1), proves
    L_i membership iff alpha_i≥alpha_j for all j≠i and alpha_i+beta_b≥0 for all b.
Indeed choose a representative with alpha_i+lambda≥0, alpha_j+lambda≤0, beta_b-lambda≥0, and eliminate lambda. Consequently
    intersection_{i=1}^r L_i = cone(c_1,...,c_{5-r}).
This identity is invariant under the initial positive ray scaling; both sides are actual cones of the raw wall rays.

## 3. Necessary lower bounds
### Type III
If no outside label were marked, then for both pairs including B the convex base in Section 1 consists only of v(B). Hence every outside u satisfies
    v(u)-v(B) ∈ L_1 intersect L_2 = cone(k_c1,k_c2,k_p).
Returning to raw lifted rows, b(u)/(-z_u)-b(B)/(-z_B) is a linear combination of b(c1),b(c2),p. The coefficients of u and B are nonzero, so the five distinct rows {u,B,c1,c2,p} are linearly dependent. This is a forbidden other minor, since at least one outside u exists, and neither B nor u belongs to the main wall K+p. Thus at least one outside label must be marked. This sole-wall general-position hypothesis is essential to this proof.

### Type IV
For each of the three pairs S, U_S cannot be empty: in Section 1's normalized implication all potential remaining generators otherwise have h=0, which cannot express any outside normalized row at h=-1. Thus every pair of T has at least one marked extension. If m≥2 and just one label w were marked altogether, U_S={w} for every pair. For any other outside u,
    v(u)-v(w) ∈ intersection_i L_i = cone(k_q,k_p).
Translate the physical q to the plane origin (a ball-preserving similarity, maintaining the wall z=0). Then k_q=(0,0,1,0) and k_p=(0,0,0,1), so X_u=X_w and Y_u=Y_w, simultaneously tau_u≥tau_w and Q_u≥Q_w. But both rows lie on Q=(X²+Y²+1)/tau with tau>0; for fixed X,Y this function is strictly decreasing. These inequalities therefore force equality of tau and Q, hence u=w because the chart is injective for z<0. Contradiction. Thus the union of marked exterior labels has size at least two for m≥2 and at least one when m=1.

## 4. Type III sharpness: one marked outside label at a true plane wall
Choose four rational plane contacts
    a_1=(-2,0,0), a_2=(2,0,0);
    c_1=(0,-1,0), c_2=(0,1,0).
Their five lifted wall rows including pole have their sole dependence
    k_a1+k_a2-k_c1-k_c2-6 k_p=0.
Hence they have the required diagonal orientation, A={a_1,a_2}. Choose B=(epsilon,0,1) with epsilon>0 small rational, and one outside w=(0,0,-1). Put all remaining finitely many outside labels close to u=(-epsilon,0,-2), initially allowed to coincide only for determining strict certificates, then independently perturb to distinct sites. Their normalized projective coordinates at the central value are
    v(B)=(-epsilon,0,-1,-1-epsilon²),
    v(w)=(0,0,1,1),
    v(u)=(-epsilon/2,0,1/2,2+epsilon²/2).
For the pair S_1={B,a_1}, choose theta=5/8; for S_2={B,a_2}, theta=3/8. Set
    d=v(u)-theta v(B)-(1-theta)v(w)=(X,Y,tau,Q).
At central values X=epsilon(theta-1/2), Y=0, tau=2theta-1/2>0 and Q-tau=3/2+epsilon²(1/2+theta)>0. In particular X>0 for S_1 and X<0 for S_2. Use coefficients on the two apex rays, with the chosen positive pair's ray negative and the other apex positive, and both c rays and pole positive:
    |X|/4, |X|/4, (tau-Y)/2, (tau+Y)/2, Q-tau.
Both apex contributions have the same required x direction and cancel their tau,Q contributions; the two c and pole terms supply exactly the remainder. All five coefficients are strictly positive. Thus every non-w outside satisfies the conical redundancy condition with convex base {v(B),v(w)} for both pair extensions. The all-contact pair is forbidden on K+p, so no outside other than w can be marked. All strict coefficient conditions persist under sufficiently small independent perturbations of B,w,other outside sites with K fixed; recompute coefficients by these formulas with theta fixed. Achieve sole-wall GP as explained in Section 6. The lower bound now implies w actually is marked, proving sharpness. The m=1 case uses only w and the same lower bound.

## 5. Type IV sharpness: two marked outside labels at a true plane wall
Choose the outer triangle and interior plane contact
    t_1=(1,0,0), t_2=(-3/5,4/5,0), t_3=(-3/5,-4/5,0), q=(0,0,0).
The wall rays including pole satisfy the unique dependence
    (3/8)k_t1+(5/16)k_t2+(5/16)k_t3-k_q-k_p=0.
This is the desired 3+2 orientation. Let w_1=(0,3,-1), w_2=(0,-3,-1), and put all other outside sites near u=(5,0,-5). Their central normalized values are
    v(w_1)=(0,3,1,10), v(w_2)=(0,-3,1,10), v(u)=(1,0,1/5,10).
For i=1,2,3 let S_i=T minus {t_i}, and choose theta_i=1/2,1/6,5/6 respectively. Then d_i=v(u)-theta_i v(w_1)-(1-theta_i)v(w_2) has spatial position (1,0), (1,2), (1,-2) respectively, tau component -4/5 and Q component 0 in every case. We give a strictly positive representation of each d_i in L_i on the three signed t rays (positive only t_i) and the positive q,pole rays:

* i=1: coefficients (1/10,3/4,3/4,3/5,7/5).
* i=2: coefficients (19/50,1/10,12/5,47/25,67/25).
* i=3: coefficients (19/50,12/5,1/10,47/25,67/25).

These identities follow by direct substitution of the five raw plane rays. For example in i=2 the spatial x is -(19/50)-(3/5)(1/10)+(3/5)(12/5)=1 and y=(4/5)(1/10+12/5)=2; the signed coefficients on the t rays sum to -67/25 for both tau and Q, so adding the stated q and pole coefficients gives -4/5,0.

Each signed cone spans R^4; alternatively keep the positive t_i coefficient 1/10, solve the two independent negative t-ray coefficients for the first two components of d_i, and use q,pole coefficients for tau,Q after subtracting the signed sum. This is a continuous formula for perturbations of d_i and all five coefficients have strict margin. Therefore after sufficiently small independent perturbations of w_1,w_2 and the other outside labels, the conical redundancy from convex base {v(w_1),v(w_2)} holds for every other outside and every target pair. None except w_1,w_2 can be marked; the lower bound gives both marked when m≥2. When m=1 choose w_1 alone and use the proved per-pair lower bound. All arbitrary finite counts are thus sharp in actual geometry.

## 6. Sole-wall GP and exact finite controls
For either rational plane bank, every four of the fixed five raw lifted wall rows K+p are independent (the four physical contacts are nonconcyclic, and any three physical contacts are noncollinear). The only 5-minor involving no variable outside/interior site is the prescribed wall. Every other determinant is not identically zero in the independent small open perturbations: the raw lifts of a physical open 3D neighborhood span R^5 (a nonzero restricted affine quadratic cannot vanish identically on an open set), so choose each variable row successively outside the span of the previously fixed/variable rows. Thus avoidance of all the other finitely many minors is dense; rational perturbations give actual sole-wall GP and preserve all displayed strict conic coefficients.

The input.json contains seven exact rational controls: Type III m=1,6,11 and Type IV m=1,2,7,12, hence independent physical 11- and 16-point controls in both types plus the small cases. The verifier uses integer Bareiss determinants to check all five lifted minors including pole. It verifies the pole-containing wall circuit, plane sides, normalized equation tau Q = X²+Y²+1, and exact positive coefficients for all conical redundancies. Independently it computes the complete ordinary strict triple catalogue from rational physical centers of all 4-contact circumspheres. It skips exactly the four nonconcyclic coplanar K contacts, whose normal rank is three and which cannot be a finite circumsphere at all. All other 4-contact subsets are affinely independent by sole-wall GP; each such circumcenter has exactly those four boundary labels (an extra fifth would force another five-row minor). Enumerating every independent contacting quadruple and all allowed boundary sign choices is exhaustive because any strict chamber in the four-dimensional affine score parameter space has pointed polyhedral closure (normal rows span); its closure has a vertex with four independent active rows. At that contact set any choice of boundary signs is realizable by sufficiently small affine score perturbation, preserving strict outside scores. The empty score chamber does not affect the triple catalogue. For every marked target-pair extension the verifier additionally extracts a genuine rational bounded ordinary ball with all strict actual squared-distance signs by solving the four affine score perturbation equations independently and choosing a rigorously sufficient step size. Every reported marked count matches the exact cone proof, and 11/16-point controls have many safe fives not containing T.

Run `python verify.py` for the deterministic standard-library-only replay; its SHA and compressed full data are included in the manifest. The marked-frontier results are exact for their stated critical plane-wall classes and combine with the earlier two sphere-wall classes. The free H(16,3) dichotomy remains open.
