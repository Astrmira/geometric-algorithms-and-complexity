# The full real-projective half of Vassiliev's 1998 conjecture, via distinguishable weights through collisions

## Theorem (all parameters, arbitrary continuous embeddings)

Let k=2^a be a power of two. Let f:RP^k→R^P be a strictly r-neighborly topological embedding, meaning that each r distinct sites in the manifold are the entire contact set of a supporting hyperplane, with all other manifold points strictly on its one side.

For every r≥2 the following two lower bounds hold:
   P ≥ 2kr−r+1                                            (A)
by the fixed-weight product embedding, and for k≥2 the stronger
   P ≥ 2kr−r+2                                            (B)
by the one-parameter weighted product away from its full diagonal.
For r=1, P≥2k. In particular, for all r≤k, these imply
   P ≥ (k+1)r+kr−r(r+1)/2.                                (C)

Formula (C) is exactly the integer form of Vassiliev's Theorem 2 with Δ (stable C² neighborliness) replaced by δ (strict smooth neighborliness), and it is proved here even for arbitrary continuous topological embeddings. Our preceding independent Euclidean packet proves the same replacement in his Theorem 1 (all r, k a power of two). Together the two packets supply a complete candidate proof of the explicit two-part conjecture, pending independent mathematical audit. This does not assert publication, priority, or the exact strict minimal dimension.

Primary source: Victor A. Vassiliev, On r-Neighbourly Submanifolds in R^N, Topological Methods in Nonlinear Analysis 11 (1998), 273–281; journal PDF https://www.tmna.ncu.pl/static/files/v11n2-06.pdf; author arXiv version https://arxiv.org/pdf/1407.7240 (2014), p2 rendered lines 40–66. See Theorems 1–2, equations (2)–(3), and the following explicit two-part conjecture. His strict δ vs stable Δ definitions are printed pp273–274. The Euclidean-half proof and exact scope are in T14635. The earlier moving-cluster partial RP proof is a distinct stronger bound in some parameters. The proof below does not use any of the disputed RP flag computation in Vassiliev's Proposition 3, any Euclidean configuration-class computation, or that earlier cluster construction.

## 1. Strict supports give unique representations with at most r atoms

Use the actual affine span R^p of f(RP^k), p≤P and K=conv f(RP^k). Since the manifold is compact, K is a compact full-dimensional convex body in that span (relative to the original space), with boundary homeomorphic to S^{p−1} by radial projection from an interior point.

Every nonempty set of at most r sites is the exact contact set of a nontrivial supporting affine form. For a set S of size <r, independently choose two disjoint auxiliary subsets of size r−|S| outside S, make their respective padded support forms nonnegative on the manifold, and add them; the zero set of the sum is exactly S. Such additions do not introduce any further zero since both forms are nonnegative. Their restrictions to the actual affine span are nontrivial because they are strictly positive elsewhere.

Every set of ≤r image sites is affinely independent. Otherwise a nontrivial affine dependence gives a Radon equality between positive convex combinations on two disjoint nonempty subsets of these sites; the form strictly exposing one of those subsets contradicts the equality.

It follows that a convex combination of at most r distinct image sites with positive atom weights identifies that set of sites and all its weights uniquely, among all such convex combinations. Indeed if two such combinations are equal, the exact supporting form of the first support set forces all atoms of the second into that set. The form of the second similarly forces the reverse inclusion. Affine independence of the common set then determines its aggregate weights uniquely. This argument applies regardless of whether a labeled tuple giving that combination initially had repeated entries; aggregate its equal points first.

All such weighted combinations lie in ∂K, since their support set has a nontrivial exact supporting form.

## 2. Fixed distinguishable weights: injective full Cartesian product

Choose positive fixed weights
   a_i = 2^{i−1}/(2^r−1), i=1,…,r,
summing to one. Distinct subsets of label indices give distinct subset sums by uniqueness of binary expansion of a nonnegative integer. Define on the full compact product M^r=(RP^k)^r
   G(x_1,…,x_r)=∑ a_i f(x_i) ∈∂K.
This is continuous and injective **even if some or all x_i coincide**. If images coincide, step 1 recovers the unordered support set and the total weight carried by each distinct site. Each such total is the sum of the fixed weights for precisely the subset of indices whose x_i is that site. The binary subset-sum uniqueness recovers this subset of labels exactly. Thus all ordered coordinates are identically recovered, proving injectivity.

For r≥2 the image omits a specific boundary point: choose any r distinct manifold sites y_1,…,y_r and take their uniform-weight average. Its support has size r and all weights 1/r. If it were the image of G, step 1 would force the same support and weights, so the labeled tuple could have no collisions (it has r indices and r distinct support sites). Its aggregate weights would be the permutation of the a_i. But they are distinct, so not all uniform. Contradiction. Composing with a homeomorphism of ∂K with S^{p−1} and stereographic projection from that omitted point, G gives a continuous injection
   J:M^r→R^{p−1}.
Notice the full product has no deletion of diagonals and no configuration-space quotient; all its usual tangent characteristic classes are directly available.

## 3. General continuous-injection projectivized-tangent bound

We give the needed obstruction explicitly; it is the same as in the previous strict-neighborly configuration work but needs no configuration regularity.

Let W be a smooth m-dimensional manifold admitting a continuous injective map J:W→R^n. Let E=TW and S(E) its unit tangent sphere bundle for a smooth Riemannian metric. There is a continuous positive function ε(w) small enough that for every unit tangent vector v at w, both exp_w(±ε(w)v) are defined and distinct, by local normal-neighborhood existence and a continuous choice of a smaller radius on the paracompact base. In our compact full-product application one global small radius suffices; in the open-product application below we can also restrict the global radius by a continuous distance to the excluded diagonal and interval endpoints.

The normalized difference
   Φ(v)= [J(exp_w(ε(w)v))−J(exp_w(−ε(w)v))] /
          ||J(exp_w(ε(w)v))−J(exp_w(−ε(w)v))||
is well-defined and continuous by injectivity, and Φ(−v)=−Φ(v). It maps S(E) to S^{n−1}. Consequently its quotient map on P(E) to RP^{n−1} pulls back the real tautological line (the equivariant double covers give the line-bundle map). If u is the first Stiefel–Whitney class of the tautological line on P(E), then u^n=0.

Use mod-two cohomology. The projective bundle theorem gives a free H*(W)-module basis 1,u,…,u^{m−1}, with the relation
   u^m+w₁(E)u^{m−1}+…+w_m(E)=0.
Extracting the coefficient of u^{m−1} after successive powers via this relation gives
   [u^{m−1} coefficient of u^{m−1+i}]=bar w_i(E),
where bar w(E)=w(E)^{−1}. The recurrence is exactly the formal convolution inverse of the total class (starting with coefficient 1 at i=0 and zero for negative i). If bar w_i(E)≠0, then u^{m−1+i}≠0 and hence m−1+i<n. Thus n≥m+i. This is a necessary condition for a continuous injection, regardless of differentiability or local flatness of J.

For a continuous injection into a punctured convex boundary with n=p−1, the condition becomes
   P≥p≥m+i+1.                                           (4)

## 4. Full-product inverse class and proof of (A)

For RP^k, let x∈H¹(RP^k;F₂) be the standard generator. The tangent-bundle formula TRP^k⊕R≅(k+1)γ for the tautological line, and H*(RP^k;F₂)=F₂[x]/(x^{k+1}), give w(TRP^k)=(1+x)^{k+1}. Since k is a power of two and x^{2k}=0,
   bar w(TRP^k)=(1+x)^{−(k+1)}=(1+x)^{k−1}.
The coefficient of x^{k−1} is one, and that class is nonzero.

For W=M^r, m=rk, write x_i for its ith pulled-back generator. Whitney multiplication and Künneth give
   bar w(TW)=∏_{i=1}^r (1+x_i)^{k−1}.
Its degree r(k−1) component is the single monomial c=∏x_i^{k−1}, which is nonzero in the product ring. Set i=r(k−1) in (4) for the injection in step 2. This gives
   P≥rk+r(k−1)+1=2kr−r+1,
as claimed. No RP-specific ordered configuration calculation or cluster geometry is needed.

## 5. Optional stronger one-parameter product: proof of (B)

Assume r≥2, k≥2. Let Δ⊂M^r denote the full diagonal (all r entries equal), and W₀=M^r\Δ. We allow every other kind of collision. Define v=(1,…,1,−(r−1))∈R^r; its total sum is zero, and the sum over any nonempty proper subset of labels is nonzero. Let t vary in a sufficiently small open interval I=(-δ,δ), and define weights a_i(t)=a_i+t v_i. Choose δ so all weights are positive and all the possible subset-sum intervals corresponding to distinct subsets of labels are disjoint. This is possible because the fixed binary subset sums have minimum positive separation 1/(2^r−1) and the finite list of slopes is bounded. Also choose δ smaller if needed so at least one individual weight's entire interval omits 1/r (the fixed weights are not all uniform).

The map
   G₁:W₀×I→∂K,     G₁((x_i),t)=∑ a_i(t) f(x_i)
is continuous and injective. From a shared image, step 1 recovers all distinct support sites and aggregate weights. Disjoint subset-sum intervals at once recover which label subset occurs at each site, independently of unknown t. Since the tuple is not on the full diagonal, there is a nonempty proper subset at some site. Its nonzero slope sum implies that equality of its aggregate weights determines t uniquely. Therefore both t and all labeled coordinates coincide.

It again omits the uniform r-distinct mixture: a tuple mapping to that mixture would have r distinct sites and all individual weights uniform, excluded by the choice of I. Thus this smooth parameter manifold W=W₀×I of dimension m=rk+1 admits a continuous injection into R^{p−1}. Its tangent bundle is the restriction of T(M^r) plus a trivial line. We prove its degree i=r(k−1) inverse class c is still nonzero after removing Δ.

The diagonal is a smooth closed embedded copy of M of codimension (r−1)k in the compact manifold M^r. Tubular-neighborhood excision and the mod-two Thom isomorphism identify the kernel of restriction
   H^i(M^r)→H^i(M^r\Δ)
with the image of the diagonal Gysin homomorphism
   Δ_!: H^{i−(r−1)k}(M) → H^i(M^r).
For i=r(k−1) the source degree is k−r. If r>k it is negative and the kernel is zero, so c survives automatically. For r≤k, let the complementary-degree r classes in H*(M^r) be
   z_0=x_1x_2⋯x_r,
   z_1=x_1² x_3⋯x_r
(where for r=2 the remaining product in z_1 is empty). Both restrict to precisely x^r on Δ. The mod-two Gysin projection formula and fundamental-class pairings show that every class in the Gysin image has equal evaluations against z_0 and z_1. In contrast,
   ⟨c z_0,[M^r]⟩=1,
   ⟨c z_1,[M^r]⟩=0.
The first is the product of the top projective generators x_j^k; the second contains x_1^{k+1}=0. Hence c does not lie in that kernel. It survives on W₀, and therefore on W by the contractible interval factor. Applying (4) with m=rk+1 and i=r(k−1), we get P≥2kr−r+2.

This one-parameter enhancement is not needed for the conjecture, but is an independently justified stronger bound. Both maps use actual convex combinations of the original embedded manifold and all coefficients remain positive.

## 6. r=1 and exact comparison with the external conjecture

If r=1, all sites are strictly exposed and f(M)⊂∂K. For k≥2 the image cannot equal the entire boundary sphere: otherwise compact injectivity would make RP^k homeomorphic to a sphere, impossible by its mod-two cohomology (or fundamental group). Thus it again admits a continuous injection into R^{p−1} via an omitted point. The single-projective-space tangent class in degree k−1 gives P≥k+(k−1)+1=2k by (4). For k=1 and r=1, convex boundary dimension already gives P≥2, also the conjectured value.

Theorem 2's integer lower expression is (k+1)r+kr−r(r+1)/2 = 2kr−r(r−1)/2. For r≥2,
   (2kr−r+1) − (2kr−r(r−1)/2)
      = (r−1)(r−2)/2 ≥0.
So even (A) proves the full claimed replacement Δ→δ for every r≤k; (B) increases it by one. For r=1 we proved the required P≥2k separately. This is precisely all parameters of the RP conjectural part. Combining with the preceding Euclidean-half proof establishes all statements in the explicit two-part 1998 conjecture, not merely the stable special cases.

The earlier moving-cluster bound P≥2kr for popcount at most two is stronger than (B) when r>2, and remains a distinct result. This packet's fixed/variable weighted product maps, by permitting collisions and distinguishing labels via aggregate weights, avoid the high-degree inverse class which fails on the orthogonal flag submanifold of the primary proof. No claims about finite C5 H(16,3) or exact strict minimal ambient dimensions follow.
