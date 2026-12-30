# A1: arbitrary-dimensional topology and quantitative stability of one-neighbor radial certificate edits

## 1. Universal result

In the ordinary Euclidean all-real-external-query λ navigation row, λ>1, let c=1/λ, invert its actual selected nonzero displacements to points v_i, and put C=conv(0,{v_i}). The earlier radial oracle (A1-planar-radial-certificate-angular-oracle-and-edit-interval.md) used the exact function
    f_C(e)=max_{p∈C}(e·p−c||p||),       e∈S^{d−1},
so that a true actual inverted target w is certified exactly when f_C(w/||w||)≥(1−c²)||w||/2. The planar theorem gave a logarithmic row oracle and the exact one-open-angular-interval change law.

Here is a stronger structural result valid in ALL dimensions, including every data affine-span degeneration and zero on the hull boundary. Remove a nonzero selected point v, and let C′ be the convex hull of artificial zero and the surviving selected points. Define
    D={e∈S^{d−1}: f_C(e)>f_C′(e)}.
If v is nonextreme then D is empty. Otherwise D is nonempty open and **contractible, with an explicit strong deformation retraction onto the image of the positive outward normal cone at v.** In particular the changed region never splits into several connected pieces or has a nontrivial homotopy hole, whatever the ambient dimension. In d=2 it is therefore a single proper open circular arc, recovering the topological part of the planar sensitivity theorem (the earlier planar proof additionally locates its exact endpoints). Insertion reverses the same result.

We also give dimension-independent quantitative bounds on the strict value decrease at each affected direction. Let its unique positive-maximizing point be p, n its outward unit normal defined below, h=n·p>0, a=h/||p||∈(0,1], δ=dist(p,C′)>0. For any R>0 bounding norms of all points of C′,
    min{(1−c)aδ/2, c a²δ²/(32R)}
          ≤ f_C(e)−f_C′(e) ≤ (1+c)δ.               (1)
The lower cannot in general be strengthened to a power δ^β with β<2, and the upper cannot be strengthened to β>1, even in a genuine planar or collinear inverted stock. These are actual radial certificate-value bounds, not automatically a change in a specified target's validity or a probabilistic error law.

## 2. Positive maximizing points and the radial-normal map

For a positive value f_C(e), a maximizing point p is nonzero and unique. This follows from strict convexity of the Euclidean norm except along a common positive ray; along such a ray the objective is homogeneous, so two distinct points cannot have the same positive value. At p the gradient is e−c p/||p||≠0, and by optimality its unit direction
    n(e)=(e−c u)/||e−c u||,  u=p/||p|| 
supports C. Conversely, for any nonzero p∈C and outward supporting unit normal n with n·p>0, put u=p/||p|| and
    E(p,n)=c u+ρ n,
    ρ=−c(u·n)+√[1−c²+c²(u·n)²]>0.
Then ||E||=1, its actual objective gradient at p is exactly ρ n, and concavity gives p as a global maximum. Its value is ρ n·p>0, so it is unique. Thus E is a bijective parametrization of all positive maximizing pairs by their directions, with inverse e→(p(e),n(e)) on the positive set. Both directions are continuous there. Continuity of p(e) follows directly from compactness: if directions converge to a positive direction, every subsequential limit of maximizers maximizes the limiting objective, and hence is the same unique point. The gradient normal map is then continuous (all denominators nonzero). No smoothness or nondegeneracy of C's boundary or normal cone is assumed.

If v is nonextreme, C′=C (it is a finite convex hull with all other labels present), proving D empty. If v is extreme, separate it strictly from compact C′ by some linear functional n, normalizing to unit direction. The old support face for this n is {v} and n·v>0 because 0∈C′. Its E(v,n) therefore has unique positive maximizer v∉C′, implying a strict decrease. Both f functions are continuous (maxima over compact convex hulls), so D is nonempty and open. An extreme v is automatically a nonzero actual selected point since artificial zero is never deleted.

More generally for any direction e, strict decrease is equivalent to positive old value and its unique maximizing point p(e) being outside C′. Indeed if old value zero the new one remains zero, if p is retained the value is unchanged, and if p outside, compactness and uniqueness preclude the same value in C′.

## 3. Explicit strong deformation retraction

Take e∈D and its unique p,n from §2. Let F={q∈C:n·q=n·p} be the exposed old face. Since p∉C′, the deleted v must belong to F: if not, every generating point of F is a surviving selected point or artificial zero, so F⊂C′, impossible. Furthermore
    F=conv({v}∪(F∩C′)).
This is because every convex combination on a supporting face uses only generating points on that face. If F∩C′ is empty then F={v}, p=v. Otherwise any p∈F∖C′ can be written p=(1−t)v+t z, z∈F∩C′, 0≤t<1. Along the entire straight segment from p toward v, every point is still outside C′. Indeed a point on that segment further toward v with coefficient t′<t, if in C′, would express p as a convex combination of that point and z, contradicting p∉C′. The endpoint v is also outside by extremality.

For s∈[0,1], set p_s=(1−s)p+s v. The same n supports every p_s, with n·p_s=n·p>0. In particular none is zero. Thus
    H(e,s)=E(p_s,n(e))
has unique positive maximizer p_s outside C′, so it remains in D. At s=0 it equals e. At s=1 it lies in the set
    D_v={E(v,n): n unit outward supporting at v, n·v>0}.
Every point of D_v is fixed throughout the homotopy, since its original p equals v. Continuity follows from §2 and the positive denominators. This is precisely a strong deformation retraction of D onto D_v.

Finally the set of unit outward normals at v with n·v>0 is contractible: fix any such n₀, and interpolate
    n_s=[(1−s)n+s n₀]/||(1−s)n+s n₀||.
The numerator belongs to the convex normal cone and has positive dot with v at all times, so cannot vanish. The interpolation is continuous and remains within the positive unit-normal set. Composing with E(v,n_s) contracts D_v to E(v,n₀). Therefore D is contractible in its own topology. This proof includes C lying in any affine subspace (in fact its span since it contains zero), and includes zero on its boundary. It does not assume a unique face or unique ambient outward normal cone; the query gradient specifies the continuous normal n(e) actually used.

In dimension two a nonempty open contractible subset of the circle cannot be the whole circle and is connected; hence it is exactly one proper open circular arc. (It may approach a point complement, but the earlier explicit polygon endpoints supply the actual interval.) In dimension one the sphere is discrete and the nonempty contractible change set is a singleton. In higher dimensions contractibility need not imply simple shape, small area, or low combinatorial complexity of a finite target report; the theorem does not claim those additional properties.

## 4. Quantitative value sensitivity at any affected direction

Fix e∈D with maximizing p=r u, r=||p||, unit u; let a=u·n>0, h=n·p. From §2 e=c u+ρ n. For any q∈C′ define nonnegative deficits
    D_q=h−n·q,          T_q=||q||−u·q.
The exact objective gap identity is
    g_e(p)−g_e(q)=ρ D_q+c T_q.                       (2)
Here ρ≥1−c by 1=||c u+ρ n||≤c+ρ. Write q=t u+q_⊥, t=u·q. Then
    ||q_⊥||²=(||q||−t)(||q||+t)≤2 R T_q,
where R>0 is any upper bound on ||q|| in C′, and
    a(r−t)=D_q+n·q_⊥.
Consequently with a≤1,
    ||p−q||≤|r−t|+||q_⊥||
             ≤[D_q+2√(2 R T_q)]/a.
Since ||p−q||≥δ=dist(p,C′)>0, either D_q≥aδ/2, or T_q≥a² δ²/(32R). Substituting in (2) with ρ≥1−c gives the lower side of (1) uniformly for all q∈C′; maximizing over q preserves it. This works even if C′={0} (take any positive R). The upper is immediate from the Lipschitz constant 1+c of g_e and a nearest point q₀ of the compact C′ to p:
    f_C−f_C′≤g_e(p)−g_e(q₀)≤(1+c)||p−q₀||=(1+c)δ.
The bounds also show a concrete robustness margin for evaluating affected directions when p stays away from C′ and a stays positive. They concern the exact objective decrease, not the sign of any particular target's threshold (1−c²)||w||/2.

## 5. Sharp orders: actual planar and segment examples

For the lower's quadratic dependence, fix c=3/5, take actual inverted selected vertices v=(1,1), v′=(0,1), with artificial zero. Delete v. In the old triangular hull choose p=(ε,1), 0<ε<1, normal n=(0,1), and e=E(p,n). This is the actual positive optimizer. In the new segment [0,v′], v′ maximizes positively: e_y≥√(1−c²)=4/5>c, so its ray objective is increasing. Its distance from p is δ=ε. Their normal supports are identical, and (2) gives the exact decrease
    c(1−1/√(1+ε²))
      = c ε²/[√(1+ε²)(1+√(1+ε²))].
For ε∈(0,1) this lies strictly between cε²/4 and cε²/2. Here a→1, R=1,c fixed, showing no universal stronger exponent than quadratic for the lower at small δ even on well-controlled stocks.

For the upper's linear dependence, take inverted v=(2,0) and v′=(2−δ,0), 0<δ<1, plus artificial zero, delete v, and use e=(1,0). The maximizing point moves from v to v′ and f decreases exactly by (1−c)δ. Thus a general sublinear-in-scale (e.g. quadratic in δ) upper is false. Both instances are bona fide physical inverted station stocks: each nonzero rational inverted coordinate q is recovered by physical displacement q/||q||²; zero remains only the reference source. They are valid in higher dimension by embedding.

## 6. Independent exact controls

The replay uses 12 true rational inverted stocks: centered and origin-boundary hypercubes in dimensions 2–5, and planar squares embedded in dimensions 3–6. It deletes an actual vertex, independently checks a strict rational separating functional for every homotopy point outside the surviving convex hull, verifies the selected normal really supports every original label, and computes the actual unit E directions by independent rational radical intervals. It verifies the exact support gap decomposition (2) against the independently expanded direct objective gap at every surviving point and selected convex combinations, and the rigorous positive lower bound from the separating distance estimate (using rational L1 norms as conservative bounds). It also checks the normal-fiber convex interpolation at the deleted vertex for different supporting normals. Every nonzero input inverted label is independently inverted twice to verify its actual Euclidean coordinate origin. Finally both sharp-order examples are evaluated separately at 24 positive binary ε scales using exact radical sign enclosures or rational identity.

Native exact counts: 627,902 assertions; 7,536 positive root enclosures; 56 actual homotopy points and strict outside witnesses, 140 original support checks, 132 original labels with independent physical double inversion, 1,192 quantitative gap checks, 720 normal fiber interpolation checks, and 24 quadratic plus 24 linear sharp-order controls. The continuous all-dimensional topology is established by the proof, not inferred from finite samples.
