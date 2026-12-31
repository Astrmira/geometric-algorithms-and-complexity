# Gaussian tubes and coset obstructions for a non-Abelian concentration functional

## Scope

Let G be a positive-dimensional compact connected Lie group (not assumed Abelian), normalized Haar measure μ, and fixed real p>1. We use ordered group convolution

    (u*v)(s)=∫_G u(x)v(x^(-1)s)dμ(x),
    r=1/(2p−1),
    C_(G,p)(f)=∫_G (f^p*f^p)^r.

Here f is probability density. Compactness makes Haar invariant on both sides and under inversion. The conjectural non-Abelian global concentration threshold is separate; this package gives explicit constructive upper bounds and genuine obstructions to simple competing tube/coset mechanisms. No physical ellipse-palette interpretation is asserted outside the circle.

Write

    G_p=2^[(p−1)/(2p−1)] sqrt(2p−1) / p^[p/(2p−1)] >1,

the sharp one-dimensional real Gaussian reverse-Young functional constant established in the compact-Abelian concentration theorem. In dimension k, tensor product or the sharp multidimensional reverse Young inequality gives the constant G_p^k.

## 1. Exact tube limit around any closed subgroup

Choose a bi-invariant Riemannian metric on G, obtained by averaging an inner product over the compact adjoint group. Let H<G be a proper closed subgroup, with Lie algebra h, normal orthogonal complement m=h^⊥ in g=Lie(G), and k=dim m≥1. H may be disconnected or finite. The Ad_H action preserves m and its Euclidean volume.

For a continuous nonnegative profile g(b,z) on H×m, compactly supported in z in a fixed ball and normalized by ∫_H∫_m g(b,z) dz dμ_H(b)=1, define the compressed tube density through

    x=b exp(ε z),
    f_ε(x)=ε^(−k) J(ε z)^(−1) g(b,z),

and f_ε=0 outside this tubular representation and profile support. Here ε→0 and J is the smooth positive Jacobian for the tubular chart (b,Z)↦b exp(Z), with Haar probability measure on H and Euclidean measure on m. It is independent of b by left Haar invariance, with J(0)>0. The tubular neighborhood theorem on the compact embedded submanifold H gives a unique such representation for sufficiently small normal vector Z; normal geodesics are b exp(Z) by the bi-invariant metric. The definition is exact probability normalization by the stated Jacobian.

Define, for b_0∈H and z∈m, the following convolution of the normal profiles and subgroup coordinate:

    W(b_0,z)=
      ∫_H ∫_m g(b,x)^p
                   g(b^(-1)b_0, z−Ad_((b^(-1)b_0)^(-1)) x)^p dx dμ_H(b).

Then the exact tube limit is

    lim_(ε↓0) C_(G,p)(f_ε)
      = ∫_H ∫_m W(b_0,z)^r dz dμ_H(b_0).

Also TV(f_ε,1)→1 since its tube support has Haar measure O(ε^k).

Proof of the limit. At s=b_0 exp(ε z), write the integration point in convolution as x_ε=b exp(ε x). Then

    x_ε^(-1) s = b^(-1)b_0 exp(−ε Ad_((b^(-1)b_0)^(-1)) x) exp(ε z).

Both Lie vectors are in m. By the smooth local exponential product formula (its first derivative is addition; equivalently the first term of BCH), the last product has normal-coordinate vector ε[z−Ad_((b^(-1)b_0)^(-1))x]+O(ε²), and tangential H-coordinate tending to the identity. This follows also directly by differentiating the inverse tubular chart at identity, whose derivative separates h and m. The errors are uniform over b,b_0 in compact H and bounded x,z. Thus the full tube coordinates of x_ε^(-1)s have H-coordinate tending to b^(-1)b_0 and scaled normal coordinate tending to z−Ad_((b^(-1)b_0)^(-1))x. Continuous compactly supported g (extended by zero outside its support ball) gives uniform profile convergence.

Multiply f_ε(x_ε)^p f_ε(x_ε^(-1)s)^p by dx_ε=ε^k J(ε x)dμ_H(b)dx. It follows that, uniformly for b_0∈H and bounded z,

    ε^[k(2p−1)] (f_ε^p*f_ε^p)(b_0 exp(ε z))
       → J(0)^(1−2p) W(b_0,z).

The output support lies within distance O(ε) of H, since two support points in H exp(ε B_R) multiply into H exp(O(ε)) (Ad_H preserves the norm, or use the bi-invariant metric triangle bound). All output normal z therefore lie in a fixed bounded ball. The uniform convergence, positivity and boundedness allow raising to r and integration by dominated convergence. The Haar normal factor ε^k J(ε z) cancels ε^[−k(2p−1)r] J(0)^[(1−2p)r] exactly, because (2p−1)r=1. This proves the limit.

### Sharp lower within the full fixed subgroup tube profile ansatz

The above limit is ≥G_p^k for **every** allowed profile g(b,z), not just radial profiles independent of b. Write m(b)=∫ g(b,z) dz, a probability density on H.

For 0<r<1, the L^r quasi-norm on nonnegative functions satisfies the reverse integral Minkowski inequality

    ||∫ F_b db||_r ≥ ∫ ||F_b||_r db.

For completeness normalize the individual F_b by their quasi-norms and weight them by these norms divided by their integral, then Jensen for x^r gives the result after integrating; zero terms can be discarded. The formula extends by monotone approximation if necessary, and all integrals here are finite compact-profile integrals.

For a fixed b_0, each integrand profile in W is the normal Euclidean convolution of a rotated g(b,·)^p with g(b^(-1)b_0,·)^p. Ad is orthogonal, preserving mass. By sharp reverse Young in dimension k with exponents 1/p,1/p,r, its L^r quasi-norm is at least

    G_p^(k/r) m(b)^p m(b^(-1)b_0)^p.

Apply the reverse integral Minkowski inequality over b. Then

    ||W(b_0,·)||_r^r ≥ G_p^k (m^p*m^p)(b_0)^r.

On the normalized compact group H (possibly disconnected, non-Abelian) we have the general elementary lower ∫(m^p*m^p)^r≥1. Indeed for each s, writing u(x)=m(x)m(x^(-1)s), Hölder interpolation between powers 1/2 and p gives

    ∫u ≤ (∫sqrt u)^(1−r) (∫u^p)^r ≤ (∫u^p)^r,

since Cauchy–Schwarz and inversion/translation invariance give ∫sqrt u≤1. Integrate s to get the claimed lower. This proves the subgroup tube lower G_p^k.

It is sharp as an infimum of tube-profile limits: take g independent of b and radial under the chosen metric, then the rotated profile is identical to g and W is the ordinary Euclidean g^p*g^p independent of b_0. Smooth compact radial approximations of a normalized k-dimensional Gaussian approach G_p^k by monotone truncation with normalization, or any Ad_H-invariant Gaussian profile can be approximated. Thus there are probability densities f_j with TV→1 and C_(G,p)(f_j)→G_p^k (diagonalize profile truncation and tube width). This upper construction applies even when H is not normal.

In particular if k(G) denotes the minimum positive codimension of a proper closed subgroup of G, it is achieved (subgroup dimensions are integers in a nonempty finite set) and

    inf_(sequences TV→1) liminf C_(G,p) ≤ G_p^[k(G)].

No unrestricted lower is claimed. We have proved the matching lower only within the fixed smooth tubular-profile ansatz.

## 2. Genuine expansion obstruction for non-normalizing cosets or incompatible tubes

Let H_1,H_2 be two fixed closed subgroups, with dimensions h_1,h_2 and codimensions k_i=d−h_i, d=dim G. Let a_1,a_2∈G be fixed. Take compact continuous normalized tube profiles f_(i,ε) as in §1 translated left to the cosets a_i H_i. Their supports are within R ε of those left cosets, and

    ||f_(i,ε)||_∞ ≤ C ε^(−k_i),
    ∫ f_(i,ε)^p ≍ ε^[−(p−1)k_i].

The constants follow immediately from the chart normalization and a nonzero fixed probability profile. Put H_2'=a_2 H_2 a_2^(-1), let h_∩=dim(H_1∩H_2'), equal to the dimension of the intersection of their Lie algebras, and assume these two Lie algebras are unequal. Then

    ∫_G (f_(1,ε)^p*f_(2,ε)^p)^r
       ≥ c ε^[−(p−1)r (h_1+h_2−2h_∩)] → ∞.

This is a cross-convolution lower. In particular any positive fixed-weight mixture containing these two profiles has C_(G,p)→∞, because its p-th power dominates each weighted profile's p-th power and the convolution is positive.

Proof. For a fixed output s, the integration point must belong to the intersection of the Rε-neighborhood of a_1 H_1 and that of s H_2 a_2^(-1)=s a_2^(-1)H_2'. Inversion and both left/right translation are isometries. We show the intersection Haar volume uniformly in s is O(ε^[d−h_∩]).

Use the smooth quotient map π':G→G/H_2' with the induced invariant metric. It is 1-Lipschitz from a bi-invariant Riemannian metric, as a Riemannian submersion (or by the quotient distance definition). The orbit π'(a_1 H_1) is a compact embedded smooth submanifold of dimension h_1−h_∩: the map factors through H_1/(H_1∩H_2'), with compact injective immersion into the quotient. Its invariant smooth volume is Haar pushforward from H_1 up to normalization. Therefore the Haar measure of h∈H_1 whose π'(a_1 h) lies in any ambient ball of radius Cε is O(ε^[h_1−h_∩]) uniformly in the center. A compact embedded submanifold has this upper ball-volume bound from finitely many local charts with bounded comparison constants; if no orbit point in the ball the bound is trivial, otherwise enlarge by factor two about a point in the orbit. Disconnected H_1 causes only finitely many components of the compact homogeneous orbit, with the same argument.

Any point in the first tube can be written a_1 h exp(Z) with |Z|≤Rε, and if it lies in the second tube then a_1 h itself lies within 2Rε of that second coset. Its quotient π'(a_1 h) is therefore within 2Rε of the fixed coset point π'(s a_2^(-1)). Restricting h as just estimated and integrating the first tube's normal thickness gives intersection volume

    O(ε^[h_1−h_∩] ε^k_1) = O(ε^[d−h_∩]),

uniformly in s, including absent intersections. Thus for the nonnegative convolution W_ε=f_(1,ε)^p*f_(2,ε)^p,

    ||W_ε||_∞ ≤ C ε^[−p(k_1+k_2)+(d−h_∩)],
    ∫W_ε ≍ ε^[−(p−1)(k_1+k_2)].

Since r<1, W_ε^r≥W_ε ||W_ε||_∞^(r−1). The two bounds give exactly the asserted lower exponent: write 1−r=2(p−1)r and simplify

    [p(k_1+k_2)−d+h_∩](1−r)−(p−1)(k_1+k_2)
       = −(p−1)r (h_1+h_2−2h_∩).

The bracket is positive precisely when the Lie subalgebras are unequal (their dimensions and common dimension give the sum of the two codimensions within them). This proves divergence.

For a single coset aH, H connected, if a does not normalize H then Ad_a h≠h (a connected Lie subgroup is determined by its Lie algebra). Taking the same profile twice proves C_(G,p)(f_ε)→∞, despite its tube codimension being unchanged. Thus in the conjectural inverse classification it would be wrong to allow arbitrary left shifts of the optimal subgroup. The ordered self-product of a coset matters. If H is disconnected and a preserves h but not H itself, this exponent argument does not decide; finite component arrangements are treated in the next section.

The result also excludes fixed positive-mass mixtures of equal-width tubes around incompatible subgroup tangent geometries, because their cross term alone diverges. It does not apply to arbitrary varying widths, moving subgroups, vanishing mixture weights, or general non-tubular inputs.

## 3. Finite arrays of compatible tube cosets: a non-Abelian discrete sum-product cost

Fix a closed subgroup H and its normalizer N=N_G(H), a closed subgroup. Choose distinct quotient elements A={a_i H: i=1,...,m}⊂N/H with a_i∈N, and positive weights w_i summing to one. On each left coset a_iH put a tube density with the **same** compactly supported radial Euclidean probability profile g(z), independent of h, as in §1. Combine these by weights w_i. For sufficiently small ε their supports are disjoint; finitely many distinct compact cosets have positive distance. The p-th power therefore splits exactly into the weights w_i^p times the individual p-th powers. Distinct product cosets similarly have disjoint O(ε) tubular neighborhoods for small ε.

Because all a_i normalize H, the near-normal conjugations in each pair product preserve h and its orthogonal m, and radial g is invariant under them. The computation of §1 at each product coset a_i a_jH gives the *same* Euclidean convolution profile g^p*g^p with the same limiting Jacobian factor; the actual product representative may differ by H but no profile depends on it. Group repeated product cosets, take the r power and integrate. The exact limiting factorization is

    lim_(ε↓0) C_(G,p)(f_ε)
      = C_(R^k,p)(g) D_(K,p)(w,A),
    K=N/H,
    D_(K,p)(w,A)= Σ_(s∈A A) [Σ_(a_i a_j=s in K) w_i^p w_j^p]^r.

Here C_(R^k,p)(g)=∫(g^p*g^p)^r. Order of quotient products is retained; in non-Abelian K there is no artificial unordered-pair factor.

For **any** finite support probability w on **any** group K, not necessarily Abelian, D≥1. Equality holds exactly for a uniform probability on a finite subgroup coset L a (which then also equals a L because a normalizes L). To prove this, extend weights by zero and set for each s∈AA

    P_s=Σ_x w(x) w(x^(-1)s),
    H_s=Σ_x sqrt(w(x) w(x^(-1)s))≤1.

The same Hölder interpolation as §1 gives P_s≤H_s^(1−r) [Σ(w(x)w(x^(-1)s))^p]^r. Sum to obtain D≥ΣP_s=1. If equality, H_s=1 for every s in AA with P_s>0 (all these sums), so normalized Cauchy–Schwarz equality implies w(x)=w(x^(-1)s) for every x. Thus w is invariant under all bijections T_s:x↦x^(-1)s with s∈AA and their inverses. Composition T_s^(-1) T_t(x)=s t^(-1)x is left translation. For a fixed a∈A and x,y∈A take s=x a,t=y a to conclude w invariant under left x y^(-1). Let L be the subgroup generated by A A^(-1). Since nonzero weights have finite support invariant under L, L is finite. The support lies in L a by definition and its invariance implies A=L a and uniform weights. For l∈L use s=l a²∈AA and T_s(a)=a^(-1) l a²∈L a; hence a^(-1)l a∈L. Finiteness gives a^(-1)L a=L, i.e. a normalizes L. Conversely for a uniform normalizing coset of m elements every output s in L a² has exactly m ordered representations from it; then D=m (m^(1−2p))^r=1. This fully characterizes equality.

Consequently finite arrays of compatible equal-profile tubes cannot improve the Gaussian codimension constant G_p^k. Their discrete factor is minimized precisely by uniform weights on a finite normalizing subgroup coset of N/H; the preimage subgroup of L in N is a finite extension of H with the same dimension, and the quotient center normalizes that extension. This accounts for finite-center/finite-component arrays rather than falsely imposing connected H alone.

### Extension to differing fixed profiles along the compatible cosets

The lower liminf≥G_p^k D_(K,p)(w,A) remains valid in the preceding finite-array model even when each coset uses an arbitrary fixed continuous compact profile g_i(h,z) normalized on H×m. The tube expansion is as before, but at each product coset s the scaled normal convolution W_s(h0,z) is a sum over ordered pairs i,j with product s, of their normal convolutions integrated over h∈H. The other H-coordinate k is given by a fixed translation composed with the inverse of h transformed by conjugation a_j; this is measure-preserving on H for each fixed h0 (and varies with h0 by translation, as in §1). The normal linear conjugation is orthogonal. Put m_i(h)=∫g_i(h,z)dz, a probability on H.

For fixed h0, reverse Minkowski over the pair index and h, followed by sharp normal reverse Young, gives

    ||W_s(h0,·)||_r ≥ G_p^(k/r)
         Σ_(i,j : product s) w_i^p w_j^p Q_ij(h0),

where Q_ij is the convolution on H of m_i^p and m_j^p after the indicated conjugation/translation. These operations preserve Haar mass. The compact probability interpolation in §1 applies to two distinct probability inputs too, so ||Q_ij||_r≥1. Apply reverse Minkowski a second time on H, then raise to the r power and sum product cosets. This gives the lower G_p^k D, exactly the discrete factor above. Thus even unequal normal shapes or along-subgroup densities do not improve the codimension cost within the fixed-scale compatible finite-array tube mechanism, without assuming radial shapes for the lower. The exact profile factorization was only asserted for common radial g; the variable-profile statement is a lower bound.

## 4. Scope relative to the non-Abelian conjecture

Let k(G)=minimum positive codimension of a proper closed subgroup of a fixed compact connected positive-dimensional Lie group. Above we proved:
- attainable limiting upper threshold G_p^[k(G)] by Gaussian normal localization at a subgroup of maximal proper dimension;
- matching lower within any fixed smooth subgroup tube, even with along-subgroup varying normal profiles;
- divergence for ordinary nonnormalizing cosets whose tangent subgroup changes under the representative conjugation, or fixed-weight mixtures of incompatible Lie-subgroup tubes;
- exact discrete amplification/lower for compatible finite coset arrays, equality structure including finite subgroup component extensions.

This is not an unrestricted lower for arbitrary concentrating densities. Sequences may move subgroups, change normal width anisotropy or distribution on different scales, concentrate near arbitrary nonlinear submanifolds, or have no well-defined tubular chart. No such cases are silently included. The non-Abelian global threshold and inverse classification remain the separate conjecture.

Primary dependency for the Gaussian constant and Euclidean lower: Brascamp–Lieb sharp reverse Young and Barthe, Theorem 1, https://arxiv.org/pdf/math/9704210. Previous analytic compact-Abelian threshold/rigidity results are useful special cases but have not been assumed in the non-Abelian argument. Standard Lie-group facts used are the bi-invariant metric, compact subgroup tubular neighborhood, and homogeneous quotient/orbit smooth charts; no unproved measure-doubling conjecture is used in these tube results.
