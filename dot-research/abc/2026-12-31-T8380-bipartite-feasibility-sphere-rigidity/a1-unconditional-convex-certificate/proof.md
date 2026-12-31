# A1: certificate-square law on the full ball, and exact sphere obstruction C=1,D=d

This resolves the earlier geometric certificate-square conjecture in two sharply different ways. On the **full closed unit ball** a universal quadratic adaptive bound holds, even for affine offsets and any-max ties. On the **unit sphere** the same conjecture is false in the strongest possible ambient-dimension sense, already for actual unit-vector ANN scores with a fixed known anchor. The query domains are explicitly distinguished; they are not interchangeable for certificate complexity.

## 1. Model

Let finite affine scores f_i(w)=c_i+b_i·w in d measured coordinates, known exactly as functions. Query w is unknown in a specified domain (full ball or sphere). An algorithm may probe any coordinate of w at unit tariff, obtaining its exact value, adaptively. Arbitrary linear directions or additional hidden coordinates are not included in the probe catalogue. The task is to return **any** maximizing label i; IDs need not obey any fixed tie-breaking rule.

For a true query w, a certificate consists of a coordinate set S and a label i which maximizes at every point of the domain agreeing with w on S. Let C be the maximum over all domain queries of their minimum certificate cardinality. Let D be the best deterministic adaptive algorithm's worst-case number of coordinate probes required to return a true maximizing label. Computation with the known affine functions/fibers is not counted in probe complexity.

On the full closed ball B^d, a proposed certificate can be checked exactly by the standard directional support condition: for every j,

    c_i−c_j + (b_i−b_j)_S·w_S
        ≥ ||(b_i−b_j)_{S^c}|| · sqrt(1−||w_S||²).

On the sphere S^{d−1}, the same condition holds for any actual compatible fiber with at least one free coordinate because the sphere fiber's convex hull is its residual closed ball (including possible zero residual); if all coordinates measured, the fiber is the actual point. Thus the counterexample is not using approximate score certificates.

## 2. Full-ball theorem: D≤C(2C−1) for C≥1, hence D≤2C²

If C=0 there is a common maximizing label over the whole ball and no probes needed. Assume C≥1.

At any stage let A be the already measured coordinates and consider the actual ball fiber F_A. If F_A has a common maximizing label, output it. Otherwise form the **known zero-filled completion**

    z_k = measured w_k for k∈A,  and z_k=0 for k∉A.

Because measured values come from an actual ball point, z is in the full ball. Choose a minimum certificate S_z and its common maximizing label i_z for this known z, so |S_z|≤C. Probe every yet-unmeasured coordinate in S_z, update A, and repeat. The choice and correctness tests use only observed coordinate values and the known scores; no information about the actual hidden completion is used. Each round must add at least one newly measured coordinate, because otherwise the already observed fiber would have the common label from that certificate.

### Zero-fill certificate conflict lemma (handles ties)

Fix one such round with previous measured set A, zero completion z and certificate S_z,label i. Let x be **any** ball point consistent with the actual previous observations, and assume i is NOT a maximizing label at x. Fix an arbitrary valid certificate S_x,label j for x. We claim S_z and S_x must conflict on some coordinate outside A. Here conflict means a common coordinate on which their fixed values differ; outside A the z value is zero.

Suppose no such conflict. Define W by the x values on A∪S_x, zero elsewhere. Then ||W||≤||x||≤1. It agrees with x on S_x. It also agrees with z on S_z, since on A the observations agree, on its intersection with S_x the assumed lack of conflict makes the x value zero, and everywhere else W is zero. Hence both labels i and j maximize at W, so f_i(W)=f_j(W).

If ||W||=1, the ball constraint on x forces every omitted coordinate of x to be zero; thus W=x, contradicting that i is not a maximizer at x.

If ||W||<1, W is a **relative interior point of the closed ball fiber fixing S_x** in its affine coordinate subspace. Since j is common maximizing on that whole fiber, the affine difference g=f_i−f_j is nonpositive there, and it vanishes at W. An affine function nonpositive over a convex set and zero at a relative interior point is identically zero on that set: along every free direction both small positive and negative displacements remain in the fiber, forcing its linear coefficient to vanish. Therefore f_i=f_j over the S_x fiber, in particular at x, again contradicting that i is not maximizing there. If the fiber is a singleton the conclusion is immediate.

Thus the conflict lemma holds, without assuming a unique global maximizing label or any lex tie rule. This is precisely where convex ball fibers and affine score structure matter.

### Charge any still-possible completion

Suppose after r rounds a ball point x remains consistent with the measured answers. Fix one certificate S_x,label j of size≤C for that x. For each prior round t whose selected label i_t is not a maximizer at x, the conflict lemma gives a coordinate in S_x that was unmeasured before that round and is probed during it. These charges are distinct across rounds. Hence the number of past selected labels absent from x's maximizing set is at most |S_x∩A|.

If the current fiber still has no common maximizing label, then S_x cannot be entirely measured for any such x: otherwise the entire current fiber agrees with x on S_x and its label j would be common. Therefore every chosen certificate S_x of size≤C can have at most C−1 charged coordinates while the algorithm has not terminated.

### Two disjoint maximizing classes in any uncertified convex fiber

On a nonempty ball fiber, partition the finitely many affine scores into classes whose restrictions to its affine span are identical. If it is a singleton, a common maximizing label exists; otherwise the relative interior is nonempty in a positive-dimensional affine subspace. Distinct affine restrictions tie only on proper affine hyperplanes there. Their finite union has empty relative interior, so outside it there is one maximizing equivalence class (possibly containing several identical labels).

If all such generic relative-interior points maximized the same class, every label of that class would be common maximizing over the entire closed fiber by density and continuity. Thus if the fiber has no common max, two consistent points x,y exist with **disjoint** maximizing label sets.

For each prior round's selected label, at least one of x,y does not maximize that label. Charge it using that point's fixed certificate as above. The total r of rounds is at most the sum of the two certificate charges, at most 2(C−1). Therefore after at most 2C−1 rounds the algorithm must have certified a common max. Each round probes at most C coordinates. This proves

    D ≤ C(2C−1) ≤ 2C².

This establishes the full-ball branch of the earlier bold conjecture, with arbitrary known affine offsets and any-max semantics including ties. It is an information/probe-count result (finding a certificate by enumeration may be computationally costly), not a general wall-clock algorithm bound.

## 3. Unit sphere: C=1 while D=d exactly

For each d≥2 let

    t = sqrt(1−1/d),  f_0(w)=t,  f_{i,+}(w)=w_i,  f_{i,−}(w)=−w_i

on the **entire unit sphere S^{d−1}**. There are 2d+1 affine labels. Each query w has some coordinate k of largest absolute magnitude M=|w_k|≥1/sqrt(d).

If M≥t, probing that coordinate alone certifies its signed label. Indeed the constant score is ≤M, and every unseen coordinate on the sphere fiber has magnitude at most sqrt(1−M²)≤1/sqrt(d)≤M. The opposite sign is also no larger. Any ties at equality are allowed.

If M≤t, probing that same coordinate certifies the constant label f_0: the measured magnitude is ≤t, and every unmeasured coordinate has magnitude at most sqrt(1−M²)≤sqrt(1−1/d)=t. Thus no signed label exceeds it anywhere in the sphere fiber.

So every sphere query has a certificate of exactly one coordinate (a zero-coordinate certificate cannot exist, because signed-axis points ±e_k have distinct unique signed maxima). Hence C=1.

Yet every deterministic exact adaptive algorithm has worst-case D=d. Take its adaptive path that receives zero on the first d−1 distinct demanded coordinates, which is compatible with an actual sphere point until then. If any coordinate is still unmeasured, ±e_k along such an axis both match all the zero observations and have different unique maximizing labels. There is no common correct output. The algorithm must eventually probe every coordinate on that path, including the sign of the last remaining axis. Reading all d coordinates suffices, so D=d exactly. Repeated probes cannot improve this lower bound.

Therefore no absolute constant K can satisfy D≤K C² on the full sphere with known affine offsets. This is not a failure to prove the sphere branch; it is an unbounded exact refutation.

### Actual normalized ANN realization with a fixed known anchor

The above affine scores are true fixed-known-anchor unit-vector ANN scores, not an arbitrary unrealizable score table. In dimension d+1 let database unit vectors be

    p_0 = e_{d+1},   p_{i,±}=±e_i  (i=1,...,d).

Let ρ²=d/(2d−1), a²=(d−1)/(2d−1), with both positive. The actual query is

    q(w) = (ρ w, a),    w∈S^{d−1}.

Every query is a unit vector, ||q||²=ρ²+a²=1, with known fixed last anchor coordinate a. The unknown residual coordinates measured by the catalogue are exactly w_i (equivalently actual q_i=ρw_i, same probe cost and invertible known scale). Database dot products are a and ±ρw_i; divide all scores by positive ρ to obtain the stated constant t=a/ρ and signed affine scores. Maximum dot product equals nearest Euclidean neighbor for these unit vectors. Hence the refutation is physically realizable in the prior A1 normalized-query/known-anchor model. It does not replace the full sphere residual domain by a hand-selected collection of hard query axes; the certificate bound was checked on every true residual sphere point.

On the **full ball** for the same affine envelope, the origin requires all d coordinates as a certificate: any proper zero-coordinate assignment leaves both signed unseen axis queries feasible in its fiber, with distinct unique maxima. Thus ball C=d, consistent with the theorem. The difference really is the norm-equality promise: a sphere point necessarily has some coordinate carrying ≥1/d energy, making its hindsight one-coordinate witness possible; a ball point need not. The sphere adversarial zero path cannot use zero-fill because zero-fill is not a valid sphere completion. This is why the proof and counterexample fit together rather than contradicting each other.

For clarity the ball score envelope can also be embedded in an actual unit query model with an extra unmeasured slack coordinate q_slack=ρ sqrt(1−||w||²), database coefficient zero there, if desired; the specified probe catalogue remains the d residual w coordinates. It is not legitimate to add a free measurement of that slack and still call it the same probe problem.

## 4. Native exact controls

The verifier directly tests the support inequality on actual rational full-ball points and integer affine score banks. For each observed coordinate mask it enumerates *all* exact valid certificates of the zero-filled point and actual query. For every compatible pair it checks the constructed union point truly lies in the ball and matches both certificates, that their affine maxima tie, and that either full-norm equality forces W=x or a strict-relative-interior tie makes the affine difference constant on the entire target fiber. Incompatible pairs with an absent selected label verify the charged coordinate. It also runs the actual zero-fill adaptive algorithm on the true queries and checks distinct-coordinate charging for every actual target certificate. These are proof controls; finite input samples do not establish the continuous theorem.

For the sphere it generates true rational unit points by stereographic parametrization plus exact signed axes, evaluates the exact squared thresholds and one-coordinate certificates, and checks the physical fixed-anchor norm/score identities algebraically. It checks the signed-axis incompatible outputs for the adversarial path and the ball-origin ambiguity at each dimension.

MATCH:
- 200 actual rational full-ball query/affine banks (101 boundary, 24 tied true maximizing labels).
- 336,044 compatible certificate pairs, including 125,837 strict-interior affine identities and 210,207 full-norm union equalities; 145,466 conflicting pairs, 19,034 absent-label forced-charge pairs.
- 200 true adaptive ball executions, 220 rounds and 772 probes; 575 independent target-cert charge checks.
- 1,320 actual rational sphere queries in 11 dimensions through d=257, verifying 910 constant and 410 signed one-coordinate certificates.
- 499 axis adversary and 499 ball-origin ambiguity controls, true unit fixed-anchor embedding.
- 1,479,528 exact assertions MATCH.

The decisive results are the continuous proof and universal explicit sphere construction, not the empirical sizes.

## 5. More general principle: unconditional convex query domains

The full-ball proof generalizes to every nonempty compact convex domain K⊂R^d invariant under independent reflections of coordinates about a fixed known center (translate that center to zero; affine offsets remain arbitrary). This includes all full ℓ_p balls, 1≤p≤∞, arbitrary centered axis-aligned boxes, diagonal ellipsoids and their unconditional convex combinations/intersections. The same any-max semantics and exact coordinate catalogue give D≤C(2C−1) for C≥1 (C=0 trivial).

The zero-filled completion z is in K because it is the midpoint of any actual consistent query x and the reflection of x across all currently unmeasured coordinates. In the conflict lemma, assume compatible assignments of S_z and S_x for respective labels i,j. The point W defined by x values on A∪S_x and zeros elsewhere lies in K: it is the midpoint of x and x′, where x′ is obtained from x by reversing precisely the signs of coordinates outside A∪S_x. It matches both certificates, so the affine difference g=f_i−f_j is zero at W. Both x and x′ share the certificate S_x, and j is common maximal there, so g(x)≤0 and g(x′)≤0. By affinity,

    0=g(W)=[g(x)+g(x′)]/2,

hence g(x)=0. Thus i is also maximal at x, exactly the contradiction needed for the zero-fill conflict lemma. This argument replaces the earlier full-ball strict-relative-interior/norm-boundary case split and works even at faces of ℓ∞ or other unconditional polytopes. The distinct-coordinate charging and two disjoint generic maximizing classes argument only need convex fibers and affine scores, so they apply unchanged (relative interior is taken in the actual fiber's affine hull, even if lower dimensional). The sphere obstruction is now geometrically transparent: reflection preserves the sphere, but its midpoint need not lie on the sphere, so the conflict lemma fails there. The full convex unconditional body cannot exploit that missing midpoint.
