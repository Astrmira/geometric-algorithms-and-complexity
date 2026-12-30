# A1 explicit quantitative finite hyperbolic ordinal obstruction via a local affine power relation

## Result

For any fixed radius R>0, d>=2, and integer D>=1, one can construct a finite genuine stock of algebraic points in a true hyperbolic ball of radius R whose complete per-source distance ranking INCLUDING TIES cannot be represented by Euclidean distances in R^D, even with arbitrary Euclidean norms. The stock can be constructed with at most

    exp(C D log(2+D/min(R,1)))

sites for a dimension-independent absolute C (one uses a totally geodesic H^2). Consequently for fixed R, the worst required dimension among N-site hyperbolic ordinal tables in that open ball is at least

    c_R log N / log log N

for all sufficiently large N, using padding if necessary. This is a quantitative tied-stock counterpart of the earlier compactness theorem A1-finite-ordinal-unbounded, which also covers generic tie-free stocks but did not give a finite cutoff. Here the explicit equalities are essential and no quantitative tie-free lower is asserted. A separate simple 7-point witness at the end works using strict rankings alone to rule out dimension 2 in any such tiny ball.

The construction is finite and uses the relation between a small hyperbolic dilation and a tiny parabolic translation, not the limiting Lie representation or any unproven complexity hypothesis.

## 1. A Euclidean affine-isometry torsion lemma

Let P,Q be Euclidean affine isometries of a space of dimension m<=D, satisfying

    P Q^q P^{-1} = Q^p,

where p>q>=1 are distinct positive integers. Write their linear orthogonal parts as O_P,O_Q. Equality implies that the multisets of eigenvalues of O_Q^q and O_Q^p agree. Index the complex unit eigenvalues lambda_1,...,lambda_m of O_Q, including multiplicities. There is a permutation sigma with lambda_i^q=lambda_(sigma(i))^p. Along a cycle of length k, repeated exponentiation gives lambda_i^(q^k)=lambda_i^(p^k), so each member's order divides p^k-q^k. Over all cycles k_r of this ACTUAL permutation with sum m, the product

    L = product_r (p^(k_r)-q^(k_r))

is a positive integer at most p^m<=p^D, and O_Q^L=I by orthogonal diagonalizability. We do not need to choose L in advance or take a universal least common multiple over every possible cycle length.

For the affine part, write Q(x)=O_Q x+t. Decompose t into t_0 in the +1 eigenspace of O_Q and the orthogonal component. The latter can be removed by conjugating by a translation, since I-O_Q is invertible on that complement. Thus Q is conjugate to O_Q x+t_0. Its minimum displacement under its k-th positive power is exactly k||t_0||: the invariant component cannot cancel, while the other component can be zeroed at the translated origin. Minimum displacement is invariant under Euclidean conjugation. The displayed relation therefore gives q||t_0||=p||t_0||, so t_0=0. Thus Q has a fixed point and Q^L is genuinely the AFFINE identity. This proves:

    some 1<=L<=p^D satisfies Q^L=Id.

The argument applies even if m<D and if orientation reversals or repeated eigenvalues occur.

## 2. Local source macro-orbit inside an arbitrary small H ball

Work in the upper half plane around o=(0,1), after a source isometry and restriction to a totally geodesic H^2 if needed. Choose positive rational rho comparable within a constant factor to min(1/10,R/100), no larger than that quantity. Put

    K=3D+3,
    q=ceil(4K/rho), p=q+1, s=p/q,
    M=p^D+2,
    J=ceil(2 M K (1+rho)/rho), t=1/J.

Then s^K<=exp(K/q)<=exp(rho/4)<=1+rho. Let A(x,y)=(s x,s y) and T(x,y)=(x+t,y), genuine hyperbolic isometries satisfying EXACTLY

    A T^q A^-1 = T^p.

Define S_j as the set of points obtainable from o by words of length at most j in the MACRO alphabet A,A^-1,T^a for every integer |a|<=M (one T^a counts as one macro). These are nested finite point sets, including coincident results only once. Use j<=K. The use of a huge translation power as one macro is critical: it avoids requiring arbitrarily many successive dilation powers in the physical domain.

Every core point has height y=s^b with |b|<=K. Its horizontal coordinate is a sum of at most K terms of magnitude at most M t s^K, hence |x|<=rho/2, and 1/(1+rho)<=y<=1+rho. The genuine distance to o obeys

    cosh d((x,y),o) = 1 + [x^2+(y-1)^2]/(2y)
                  <= 1+(1+rho)rho^2
                  < cosh(R/8).

In the last inequality use cosh(R/8)-1>=R^2/128, rho<=R/100 and rho<=1/10. Thus every core point and every intermediate rectangle point used below is in the very small ball B(o,R/8). All core coordinates are rational. Their common denominator can be chosen as

    H0=J(pq)^K,

since each horizontal term is t times an integer times s^b and height is s^b, with b in the bounded integer exponent range.

## 3. Finite tie witnesses enforcing cross-source distance equality

For every distinct pair x,y of S_(K-1) and each g in {A,T}, add a finite chain of true hyperbolic sites that forces the Euclidean output distance of (x,y) to equal that of (gx,gy), using only the per-source equality ranks of the augmented stock.

Let r=d(x,y)>0. Join x to gx by straight coordinate interpolation in the above upper-half-plane rectangle; this is just a convenient path, not an assertion of straight hyperbolic geodesic. Subdivide sufficiently finely that successive points x_i,x_(i+1) have true hyperbolic distance <2r. All path points are rational and in B(o,R/8). For each step choose a real z_i with true distance exactly r from BOTH x_i and x_(i+1), possible in H^2 by the perpendicular right-triangle construction (or the explicit algebraic formula below). Since core pair length r<=R/4, each z_i is within B(o,3R/8). If needed an endpoint that already exists as another site is merged, without deleting any equality of distances. All points remain in the given open ball.

The first source x_0=x sees y and z_0 at equal distance r, so their image edge lengths from x are equal. Source z_0 sees x_0 and x_1 at equal distance r, propagating the output edge length. Then source x_1 sees z_0,z_1 equally; continue. At final source gx, distance to the last z and to gy is r since g is an isometry. This chain enforces EXACT output distance equality for the two original core pairs. No global equality-ranking assumption is needed, only ties at each individual source.

Here is an explicit algebraic witness formula. Convert distinct rational upper-half-plane step endpoints to rational unit hyperboloid vectors a,b. Use Lorentz form <a,b>=t_a t_b-v_a·v_b and put gamma=<a,b>=cosh step. Let C=cosh r rational. The step condition gamma<2C^2-1 implies

    m0 = C(a+b)/(1+gamma),  <m0,m0>=2C^2/(1+gamma)>1.

Take rational nonzero spacelike w0 Lorentz-orthogonal to a,b (in H^2 use the ordinary cross product of their Lorentz covectors). Then either vector

    z = m0 +/- sqrt((<m0,m0>-1)/(-<w0,w0>)) w0

has Lorentz norm one and inner product C with both a,b. It lies in the future sheet since C>0 and a is future timelike. Thus all witnesses can be specified as rational plus a single square root vector in actual H^2; no approximate optimizer or guessed sign table is involved.

## 4. Stabilized finite affine span and contradiction

Assume there were a Euclidean realization preserving all the ordinal comparisons of the entire augmented finite stock. Denote it Psi. Consider dimensions of the affine spans of Psi(S_j), j=0,...,K. They form a nondecreasing integer sequence in [0,D], so there are at most D increases. If every equal-dimension run had at most two transitions, the number of all transitions would be <=D+2(D+1)=3D+2<K. Hence some four consecutive levels S_j,S_(j+1),S_(j+2),S_(j+3) span the SAME affine space W (nested affine spaces of equal dimension coincide). Their affine dimension is m<=D, and positive unless strict ranks already fail.

For g=A,T, use the generators Psi(x) with x in S_(j+2). Their g-images lie in S_(j+3) and all corresponding pair distances in output are exactly equal by section 3 (because S_(j+2) is contained in S_(K-1)). There is therefore a unique affine isometry U_g of W defined by Psi(x)->Psi(gx) on these generators: choose an affine independent basis, use equality of its difference-vector Gram matrices determined by pair distances, and extend the resulting isometry. Every other generator must map to its g-image because its distances to the mapped affine basis uniquely determine it. This is a finite exact statement with no assumed continuity of Psi.

On the earlier generators x in S_j evaluate
    U_A U_T^q U_A^-1 Psi(x).

First U_A^-1 Psi(x)=Psi(A^-1 x), since A^-1 x is in S_(j+1) within the defining support. For every 0<=a<=q the point T^a A^-1 x lies in S_(j+2) by a single translation macro, as q<=M. Thus repeated use of U_T's rule gives U_T^q Psi(A^-1 x)=Psi(T^q A^-1 x). The final U_A rule applies there. The true source relation then gives Psi(T^p x), which is U_T^p Psi(x) by the same macro argument (all intermediate translations in S_(j+1)). The earlier level S_j already spans W, hence the two affine isometries are equal:

    U_A U_T^q U_A^-1 = U_T^p.

By section 1 some 1<=L<=p^D<=M-2 has U_T^L=Id. Every T^a o for 0<=a<=L+1 belongs to S_1, so repeated U_T rules give Psi(T^L o)=Psi(o). But at actual source T^(L+1)o, target T^L o is strictly closer than o, because both lie at height 1 with respectively horizontal displacements t and (L+1)t (true hyperbolic distance strictly increases with these displacements). Those two distinct targets have equal output images, contradiction. This does not need any convention of comparing the source to itself or assuming Psi injective. The contradiction is exact.

## 5. Quantitative number of sites

We bound the full finite construction, not just the core orbit word count. The rectangle bounds and common denominator H0 show that the number of distinct horizontal coordinates is <=2rho H0+1, while height has at most 2K+1 choices. Therefore

    |S_K| <= (2K+1)(2rho H0+1).

The distinction from counting all macro words is important: many words produce exactly the same rational geometry.

Two distinct core points are separated in at least one upper-half-plane coordinate by >=1/H0. Their heights bounded between 1/(1+rho),1+rho imply cosh r-1>=1/[2(1+rho)^2 H0^2]. Every such core-point distance is <1 because the rectangle size is bounded by rho<=1/10; then cosh r-1<=r^2 proves r>=c/H0. Coordinate interpolation from x to gx stays in the rectangle and has hyperbolic path length at most (1+rho) times the Euclidean coordinate length, bounded by a fixed constant. Thus m=100 H0 equal subdivisions certainly give step distance <2r for all pairs (the numerical safety factor far exceeds the constants just displayed). Each chain requires at most 2m additional points. There are at most 2 |S_K|^2 chains. Consequently the TOTAL augmented stock size is bounded by

    N <= C |S_K|^2 H0 <= C' K^2 H0^3.

From p,q=O(K/rho) and M=p^D+2,
    log J=O(log M+log K+log(1/rho)),
    log H0=log J+K log(pq)=O(D log(2+D/rho)).
As rho is comparable with min(R,1) up to fixed factors, this gives
    N <= exp(O(D log(2+D/min(R,1)))).

The count uses actual possible rational coordinates rather than an exponential count of all macro words; it also uses the ACTUAL spectral cycle product bound p^D rather than the much larger universal lcm of all possible cycle orders. For fixed R and sufficiently large desired stock size N, choose D a sufficiently small positive constant times log N/log log N so the constructed witness has size <=N. Add any extra distinct sites in the open ball if necessary. Restriction to the witness still forbids a dimension-D embedding, since all its ordinal relations are among those of the larger stock. This gives the stated worst-case dimension lower, for stocks allowing exact ties.

## 6. Independent exact algebraic parameter and witness checks

The companion replay samples D=1,2,3,5,8 and R=1/10,1,10. It independently forms the exact integer/rational parameters, verifies s^K<=1+rho, orbit rectangle and common denominator H0 bounds on 120 sampled macro words at EVERY intermediate level per bank (including very long translation macros), and exact source relation A T^q A^-1=T^p on their physical rational upper-plane points. It checks all integer partitions of m<=D for the product-of-cycle-length order bound, and independently samples algebraic character exponents in the finite cyclic groups of order p^k-q^k to verify the p/q spectral cycle equations. For two actual source translations/dilations in each parameter bank it builds rational coordinate steps, the Q(sqrt(radicand)) hyperboloid link formula and verifies EXACT unit norm, both equal-distance Lorentz dots and valid future sheet/ball containment, plus the terminal isometry tie.

Totals: 15 parameter banks, 25,920 exact intermediate macro-word rectangle/denominator/metric checks, 1,800 exact source group relations, 1,344 finite spectral exponent relations, 282 cycle-partition order checks, 30 actual algebraic equal-distance links. This is an arithmetic audit of the explicit finite witness generator, NOT enumeration of the entire immense stock or a numerical search for nonembeddability. The complete finite obstruction and count are the preceding proofs.

An independent simple strict-only seven-point obstruction to dimension 2: take center and six leaves at any positive radius r in a true H^2 plane with successive directional angle pi/3. Their minimum mutual leaf cosine-hyperbolic distance exceeds cosh r by
    [1+(sinh r)^2/2]-cosh r = (cosh r-1)^2/2 >0.
So every leaf ranks the center strictly before every other leaf. In any Euclidean realization let the radii be distances of the leaf images from center image; none is zero, since a different leaf compares it strictly with center. The two mutual strict ranks imply the normalized leaf directions have pair inner products strictly less than min(r_i/(2r_j),r_j/(2r_i))<=1/2. In R^2, six directions cannot all have pairwise angular separation strictly greater than pi/3. Thus even a tiny hyperbolic ball has a seven-point strict-ranking configuration requiring Euclidean D>=3, stable under generic small perturbation. Four true algebraic radial stars with tanh(r/2)=1/1000,1/100,1/10,1/4 independently check all 60 source metric strict gaps exactly.

Run node A1-explicit-hyperbolic-ordinal-obstruction-replay.js and compare its data JSON.
