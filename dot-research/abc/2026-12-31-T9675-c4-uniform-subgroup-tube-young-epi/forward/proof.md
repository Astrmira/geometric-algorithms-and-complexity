# Exact sharp forward Young law on shrinking subgroup tubes, uniformly over arbitrary profiles

## Theorem

Let G be a fixed compact Lie group of dimension d, with normalized Haar probability and a bi-invariant Riemannian metric on its identity component (extended invariantly to all components), and H a fixed closed subgroup of dimension m, possibly disconnected or finite. Let T_e(H) be the radius-e open metric tube of H for sufficiently small e>0. Fix 1<p,q,r<∞ with 1/p+1/q=1+1/r and denote the one-dimensional Euclidean sharp Young constant by Y=B_p B_q/B_r, B_t=t^(1/(2t))/|t'|^(1/(2t')), t'=t/(t−1). For nonzero nonnegative functions f,g with supports in T_e(H), let

    M_e = sup ||f*g||_r/(||f||_p||g||_q).

Then

    lim_(e→0) M_e = Y^(d−m).

This holds uniformly over **all** such profiles: arbitrarily irregular shape, oscillation, multiscale concentration and arbitrary relative widths are permitted. The functions need not be constant along H, approximately invariant, or have a fixed scaled normal profile. The same conclusion applies to supports in compatible left/right coset tubes aH and Hb, by translation. In particular H can be a maximal-dimensional proper subgroup, giving the sharp local constant conjectured globally for singular concentration with minimum positive proper-subgroup codimension.

The proof is a new Gaussian tangential localization/descent mechanism using a full-dimensional local theorem, not a pointwise approximation of each irregular function by its scaled tangent profile. It does not establish the global small-Haar-measure law, where input support need not lie in any subgroup tube, nor the reverse Young range.

## 1. Imported exact local theorem and tube geometry

We use Bennett–Bez–Buschenhenke–Flock, *The nonlinear Brascamp–Lieb inequality for simple data*, arXiv:1801.05214v1, Corollary 1.2, https://arxiv.org/pdf/1801.05214. For each η>0 there is an identity neighborhood U such that for all nonnegative F,D,W supported in U,

    ∫_G∫_G F(x) D(y) W(xy) dxdy
       ≤ (1+η) Y^d ||F||_p ||D||_q ||W||_s,   s=r'=r/(r−1),

where 1/p+1/q+1/s=2. This is their Corollary 1.2 with Brascamp–Lieb exponents 1/p,1/q,1/s; it is the local theorem for arbitrary inputs, not merely smooth fixed functions. It applies for any Haar normalization (the trilinear ratio is unchanged by scaling Haar). One can also use their later general nonlinear theorem, arXiv:1811.11052. We need only this positive interior forward case.

Choose an Ad_G-invariant inner product on the Lie algebra; compactness gives one by averaging. Let n be the orthogonal complement of the Lie algebra of H, of dimension k=d−m. H is a compact embedded submanifold by the closed subgroup theorem. For sufficiently small e_0, normal exponential coordinates

    (h,u) ↦ h exp(u),    h∈H, u∈n, |u|<e_0

are a tubular diffeomorphism onto T_(e_0)(H) by the tubular neighborhood theorem. The bi-invariant metric identifies these with Riemannian normal exponentials. Denote the H component by π(x); this is smooth and equivariant under left and right H action. In particular π(x h)=π(x)h, with the normal vector transformed by Ad_(h^(-1)). These facts remain true if H is disconnected, since Ad_H preserves both subspaces and the inner product. For finite H the normal charts are disjoint small balls.

If x=h_1 exp(u), y=h_2 exp(v), both in T_e(H), their product lies in T_(2e)(H) by bi-invariance and the triangle inequality. Write

    π(xy)=h_1 h_2 c(x,y),   c(x,y)∈H.

Then c(x,y)→identity uniformly as e→0. Indeed

    xy = h_1 h_2 exp(Ad_(h_2^(-1))u) exp(v),

and π is equivariant under left H action and smooth near the identity. The two exponentials tend uniformly to identity. We require only this uniform continuity, not any quantitative Taylor error.

## 2. Center averaging on H: exact cancellation of the tangential coordinates

Let u_δ,v_δ,w_δ be nonzero nonnegative continuous functions on H supported in a small identity ball of radius O(δ), with u_δ conjugation-invariant under **all** H (radial cutoffs constructed below have this property). Set

    K_δ(c)=∫_H∫_H u_δ(s) v_δ(t) w_δ(t s c) dsdt.

Choose cutoffs positive near identity, ensuring K_δ(identity)>0. The function K_δ(c) is continuous; for fixed δ its values converge uniformly to K_δ(e_H) when c is restricted to the set of c(x,y) just obtained as e→0.

It suffices to bound the trilinear integral I=∫f(x)g(y)h(xy) dxdy for arbitrary h∈L^s(G), h≥0, supported in T_(2e)(H) (truncate to this tube without changing I or increasing the norm). Write a,b∈H for two tangential centers. Define

    f_a(x)=f(x) u_δ(a^(-1)π(x)),
    g_b(y)=g(y) v_δ(b^(-1)π(y)),
    h_(ab)(z)=h(z) w_δ((ab)^(-1)π(z)),

and consider I_(a,b)=∫ f_a(x)g_b(y)h_(ab)(xy) dxdy. For fixed x,y, put s=a^(-1)h_1 and t=b^(-1)h_2, h_1=π(x), h_2=π(y). Haar measure on H is unchanged under a↔s,b↔t. The factor in the third weight is exactly

    (ab)^(-1)π(xy)=t h_2^(-1) s h_2 c(x,y).

Since u_δ is conjugation invariant, substitute s←h_2^(-1)s h_2 in the double integral over H centers. It follows, without approximating f,g,h, that

    ∫_(H×H) I_(a,b) da db
       = ∫_(G×G) f(x)g(y)h(xy) K_δ(c(x,y)) dxdy.

Thus for each fixed δ and each small η>0, taking e sufficiently small gives

    (1−η) K_δ(e_H) I ≤ ∫_(H×H) I_(a,b) da db.

This is the key positivity and center-averaging identity. The only approximation is in the fixed continuous cutoff K_δ, never in any input profile.

## 3. Full-dimensional local Young and ordinary Young for the centers

Choose δ small enough and then e smaller so the support radii of f_a translated by a^(-1), g_b by b^(-1), and h_(ab) by (ab)^(-1) are inside a common metric ball contained in U from §1. This holds because multiplication of a normal vector of norm ≤2e by a cutoff-supported H vector of size O(δ) costs no more than their sum in the bi-invariant metric.

For x=a x', y=b y' one has xy=ab(b^(-1)x'b)y'. Conjugating x' by b preserves Haar and the metric identity ball, so all three translated/recentered functions fall within the domain of the imported local theorem. Consequently for every center pair,

    I_(a,b) ≤ (1+η) Y^d ||f_a||_p ||g_b||_q ||h_(ab)||_s.

Let A(a)=||f_a||_p, B(b)=||g_b||_q, C(c)=||h_c||_s as functions on probability Haar H. The ordinary global forward Young inequality on compact H, with constant one, plus Hölder implies

    ∫_(H×H) A(a)B(b)C(ab) ≤ ||A||_(L^p(H))||B||_(L^q(H))||C||_(L^s(H)).

This needs no connectedness or commutativity of H. For the center norms Fubini gives exact cancellation:

    ||A||_(L^p(H)) = ||f||_(L^p(G)) ||u_δ||_(L^p(H)),
    ||B||_(L^q(H)) = ||g||_(L^q(G)) ||v_δ||_(L^q(H)),
    ||C||_(L^s(H)) = ||h||_(L^s(G)) ||w_δ||_(L^s(H)).

For example ∫_H u_δ(a^(-1)π(x))^p da=∫_H u_δ^p independently of x. Combine with §2:

    I /( ||f||_p||g||_q||h||_s )
     ≤ [(1+η)/(1−η)] Y^d
          ||u_δ||_p||v_δ||_q||w_δ||_s / K_δ(e_H).

The input functions and their arbitrariness have disappeared from the remaining factor.

## 4. Optimal tangential cutoffs remove exactly m Gaussian dimensions

For m>0 choose smooth, compactly supported, nonnegative radial functions U,V,W on R^m positive near the origin and whose Euclidean trilinear Young ratio

    R=∫_(R^m×R^m) U(s)V(t)W(t+s) dsdt
             /(||U||_p||V||_q||W||_s)

is arbitrarily close to Y^m from below. Such choices are obtained by smoothly truncating the radial Gaussian equality functions of classical sharp Young (including the dual test W). The supports can be fixed at a finite radius after selecting the desired ratio. Let u_δ(exp_H(X))=U(X/δ) in the identity exponential chart, zero outside; similarly v_δ,w_δ. These are continuous, conjugation-invariant throughout H (including across disconnected components) by the invariant inner product, radiality, and the equivariance of the exponential chart. 

In these coordinates Haar H is c_H(X)dX with c_H continuous and c_H(0)>0. By scaling X=δs, the three cutoff norm factors have product asymptotic c_H(0)^2 δ^(2m) ||U||_p||V||_q||W||_s, since 1/p+1/q+1/s=2. On the compact scaled supports the Campbell–Baker–Hausdorff expression δ^(-1)log(exp(δt)exp(δs)) tends uniformly to t+s. Thus K_δ(e_H) is asymptotic to c_H(0)^2 δ^(2m) times the Euclidean trilinear integral, by dominated convergence. Their ratio satisfies

    K_δ(e_H)/(||u_δ||_p||v_δ||_q||w_δ||_s) → R.

If m=0, H is finite. Take each cutoff to be 1_(e_H). Their trilinear factor K and norm product both equal |H|^(−2), so R=1=Y^0 exactly.

Now first select these radial functions to make R≥(1−η)Y^m, then choose δ small for the local theorem and cutoff convergence, then e→0 for §2. The displayed uniform bound in §3 tends to Y^(d−m) as η→0. Duality with arbitrary L^s tests proves the claimed limsup bound on M_e. The order of choices is crucial: we never send cutoff scale to zero simultaneously with unknown input oscillation scales.

## 5. Exact sharpness without any localized inverse assumption

For k=d−m>0 choose compactly supported nonnegative continuous radial functions F,D,W on n≅R^k with Euclidean trilinear ratio arbitrarily close to Y^k (truncated Gaussian equality functions). In G's normal coordinates choose f_ε(h exp(εu))=F(u) and g_ε(h exp(εv))=D(v), with zero extensions, and h_ε(h exp(εz))=W(z). The input support radius is at most ε times a fixed bound, so these are admissible for tube sizes tending to zero. The manifold measure has the form J(u)dµ_H(h)du, with J smooth positive near zero and independent of h by left invariance. For compact Lie G and H it can equally be obtained from the smooth tubular diffeomorphism; normalized Haar H absorbs the constant along H. The product normal coordinate of exp(ε Ad_(h_2^(-1))u)exp(εv), divided by ε, tends uniformly on the fixed supports (and compact H) to Ad_(h_2^(-1))u+v, by the derivative of the inverse tubular chart at identity and the product differential. Hence the trilinear integral divided by J(0)^2 ε^(2k) tends to

    ∫_H ∫_(n×n) F(u)D(v)W(Ad_(h_2^(-1))u+v) du dv dµ_H(h_2)
       = ∫_(n×n) F(u)D(v)W(u+v) du dv,

where radiality of F and orthogonality of Ad_H make the equality exact. The three norm product divided by the same factor tends to the Euclidean norm product, again by scaling and exponent sum two. Duality therefore supplies liminf M_e≥Y^k (choose ε=e/R_0 with a fixed support bound R_0 large enough). Let the Euclidean radial approximation approach equality. If k=0 the constant one is attained by functions constant on H, which is then an open subgroup; ordinary Young is already sharp there.

For compatible cosets aH,Hb, left-translate the first input by a^(-1) and right-translate the second by b^(-1). The output similarly translates on the left/right and its L^r norm is unchanged. Thus the same result holds independent of a,b, even varying with e. An arbitrary pair of other subgroups or incompatible cosets is not asserted to have the same constant.

## Scope

The new mechanism combines sharp nonlinear local BL in ambient dimension with a second Gaussian localization integral on the subgroup itself. It removes the tangential dimensions exactly, in forward Young, for irregular profiles without linearizing them. Unlike a fixed normal-profile scaling calculation, this proves an operator norm limit. It does not prove a reverse nonlinear local constant or the full compact global singular concentration conjecture. Localization onto some subgroup from abstract small-measure input alone is still a separate, serious problem.
