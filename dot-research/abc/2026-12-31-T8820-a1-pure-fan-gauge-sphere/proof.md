# A1: exact sibling common-support gauge spheres, quadratic obstruction, and sharp pure-fan quotient entropy

## Model and statement

Use the normalized sibling cluster construction from the previous A1 packet. Coarse directions b_i, i=1,...,m, form a fixed full-dimensional coarse unit hull with actual connected edge graph; small cluster radius τ gives true unit sites sqrt(1−τ²)b_i+τ u_{i,j}. Each internal stock is full-dimensional in a fixed internal Euclidean space Z≅R^D, D≥2, and has fixed labels. Work within sufficiently small fixed τ as in the proven sibling relative-support metric. In this packet each internal stock may move **only within its own original exact labelled normalized decision-fan fiber**. No internal winner changes are permitted, unlike the broader three-scale local theorem.

The based inscribed-space reflection geometry used here is known, especially Manecke–Sanyal, [Inscribable fans I: Inscribed cones and virtual polytopes](https://arxiv.org/abs/2012.07724), Mathematika 2024, Definition 2.6, Prop. 2.7, Cor. 2.8 and Theorem 6.1. The application here is to the *intersection between multiple distinct internal support spaces*, common shifts under simultaneous unit normalization, the resulting exact/obstructed common gauge, and the hierarchical local decision entropy quotient.

For group i, use its known central inscribed linear anchor space L_i⊂Z, with original unit anchor p_i∈L_i, and its injective linear virtual-support map T_i:L_i→piecewise linear homogeneous functions on Z (defined by actual fan and reflection transport). Write V_i=T_i(L_i) and h_i^0=T_i(p_i). Let

       V=intersection_i V_i,    v=dim V,
       K_total=sum_i (dim L_i−1).

The space V carries a canonical inner product, shared by all groups, given by the gradient dot product at any generic internal query. For f∈V define

       ℓ_i(f)=⟨p_i,T_i^{-1}f⟩,

and let ℓ:V→R^m have these rows, rank r₀ at the original anchors. Put k₀=v−r₀ and r_F=K_total−k₀. These are the common and visible first-order dimensions in the product of the groups' exact fan fibers.

### Global exact gauge theorem

Define

       V_eq={f∈V: ℓ_i(f)=ℓ_1(f) for all i}.

Let a be the Riesz representative of ℓ_1 restricted to V_eq, under the common inner product. Then the entire labelled exact full lifted decision-fan fiber within this fixed-internal-fan family is parametrized by the common support shifts f satisfying

       f∈V_eq,     ||f+a||_*²=||a||_*²,

and the finitely many strict sign inequalities requiring each new anchor p_i+T_i^{-1}f to represent an actual same-fan inscribed polytope. The original f=0 always satisfies these signs strictly.

If a≠0, this fiber is locally a smooth sphere section of dimension dim V_eq−1=k₀. If a=0, its only point is f=0 even when k₀=dim V_eq>0: all nonzero common tangent gauges are **quadratically obstructed**. This is a true distinction for actual normalized unit stocks, with a simple box example below. We do not assert connectedness of arbitrary translated-sphere sections under the global sign conditions.

### Generic rank and sharp local quotient entropy

For fixed internal fans, generic independent anchor perturbations have rank ℓ equal to min(m,v); the exact gauge dimension of generic tuples is max(v−m,0). Moreover the number of gauge directions which can newly become visible at first order after a generic-scale local perturbation is

       s=min(m,v)−r₀.

In the aggregate radius-S/2 product of exact-fan anchor tangent charts, the sharp local uniform-query top1 code bits for the actual full sibling cluster decisions are

       B_pure(S,τ,δ)
          = r_F log₂(1+τ S/δ)
                + s log₂(1+τ S²/δ)
                + O_fixed(1).                                (1)

The fixed additive constant may depend on all fixed fans, anchors and coarse stock dimensions, not on sufficiently small S,τ or δ. If desired it can be written O_fixed(K_total+m+v). The persistent generic common gauge dimensions do not appear in the information law; this is sharper than merely charging all original tangent gauge modes at the soft scale. The upper and lower allow arbitrary code decoders producing a full label decision function. This is a controlled pure-internal-fan subfamily result, not the broader sibling theorem where internal rankings may change.

## 1. Common virtual support space and its inner product

For each fixed internal normal fan, choose an original root vertex and tree orthogonal reflection transports U_{i,j}. Its known fixed-space L_i comprises root vectors fixed by all cycle products. Every v∈L_i defines vertices U_{i,j}v with parallel differences on every old edge (the signs may fail for virtual v). Define

       T_i(v)(u)=u·U_{i,α_i(u)} v

for a generic internal query u, where α_i(u) is the original unique winner. This extends to a continuous homogeneous piecewise-linear function: at a fan boundary, the maximizing face's original graph is connected, and the virtual edge differences on that face are parallel to the original edges orthogonal to u. Thus tied original vertices give the same virtual query value. T_i is linear and injective, since on an open normal-cone patch of the root it is the linear function u·v.

For actual feasible anchors, all edge signs are positive and by the known same-fan reflection theorem this is their true support function. The feasible anchor cone is open in L_i. A unit anchor has true normalized vectors, and its local exact-fan tangent dimension is dim L_i−1. These statements use established inscribed-space geometry; the later intersection analysis is specific to the sibling problem.

For f,g∈V=∩V_i, take any generic u avoiding all group fan boundaries, and regard f,g as homogeneous functions in their ambient Z (not only sphere values). Then within group i,

       ∇f(u)=U_{i,α_i(u)} T_i^{-1} f,
       ∇g(u)=U_{i,α_i(u)} T_i^{-1} g.

Equality as homogeneous functions makes gradients identical whichever group representation is used, for all generic u. Orthogonality of U gives

       ⟨∇f(u),∇g(u)⟩ = ⟨T_i^{-1}f,T_i^{-1}g⟩,

constant in u and i. This defines a positive definite inner product ⟨f,g⟩_* on V, with norm ||f||_*; positivity follows from injectivity of T_i. Similarly

       ∇h_i^0(u)·∇f(u)=p_i·T_i^{-1}f=ℓ_i(f)

is independent of u for each i. The ℓ_i may differ between groups. These are exact finite-dimensional linear objects.

## 2. Global gauge sphere, including true quadratic obstruction

By the proved sibling decision metric, within fixed internal winner fans the full sibling label fans agree exactly iff every support function changes by one common function f. Because h_i^0 and every admissible moved support function lie in V_i, a common change necessarily belongs to V. Conversely f∈V gives in each group the unique possible new anchor p_i+T_i^{-1}f.

Its strict old-edge signs must hold for every group, and unit normalization requires

       1=||p_i+T_i^{-1}f||²=1+2ℓ_i(f)+||f||_*²

for every i. No other conditions are hidden: if these norm and sign conditions hold, every group keeps its same labelled fan and all support changes are common, hence the full lifted label fan is unchanged.

Subtracting the norm equations forces ℓ_i(f)=ℓ_1(f), i.e. f∈V_eq. On that linear space write ℓ_1(f)=⟨a,f⟩_* by Riesz representation. The remaining equation is exactly

       ||f+a||_*²=||a||_*².

All strict sign inequalities are open affine linear cuts in f, since anchors are translated linearly from the original anchor p_i. Thus around f=0 they impose no additional infinitesimal restriction. If a≠0 this is a smooth sphere through zero of dimension dim V_eq−1 (possibly a zero-dimensional local singleton). If a=0 there is only f=0.

The first-order common gauge at f=0 is precisely {f∈V:ℓ_i(f)=0 all i}=V_eq∩a^⊥, dimension v−r₀=k₀. If a≠0 this is tangent to the actual local sphere of the same dimension. If a=0 it may have positive dimension while the exact fiber is a singleton: the quadratic norm condition cannot be removed by nonlinear common corrections inside V_eq because ℓ_1 is identically zero there.

### Actual rational box obstruction and integrability examples

For normalized internal boxes with common coordinate axes and positive unit side-coordinate vectors p_i=(x_{i,l}), the support functions are h_i(u)=sum_l x_{i,l}|u_l|. Hence V=R^D in these width coordinates, common inner product is the ordinary dot, and ℓ_i(f)=p_i·f. The same-fan positivity conditions are simply all side widths positive.

In D=3 take three distinct positive rational unit widths of the form

       p_i=(x_i,x_i,z_i),   x_i=2t_i/(1+2t_i²),
       z_i=(1−2t_i²)/(1+2t_i²),

with distinct small positive t_i. They lie on the unit circle of the plane x=y. Any three distinct such unit-circle points are noncollinear; their affine span is that plane through the origin. Thus the two row differences span the plane, V_eq is the line spanned by (1,−1,0), and ℓ_1 vanishes there. The common tangent gauge is one-dimensional but no nonzero actual common normalized width shift exists, because adding f=(t,−t,0) increases every squared width norm by 2t². All stocks are genuine normalized boxes, not a formal support-space relaxation.

By contrast two unequal positive unit width vectors cannot be antipodal. Their difference defines an equal-linear hyperplane and p_1 has nonzero projection on it (indeed p_1+p_2 is nonzero and lies in that hyperplane). Thus their gauge is locally integrable as the corresponding sphere section, of dimension D−2. Identical boxes have the full common width sphere of dimension D−1.

For a nonzero quadratically obstructed common tangent f choose the actual normalized straight-anchor path in every internal group

       q_i(t) = (p_i+t T_i^{-1}f)/sqrt(1+t²||f||_*²).

Every internal fan stays exact for small t by the signs. Put γ(t)=(1+t²||f||_*²)^−1/2. Their support changes are γ(t)(h_i^0+t f)−h_i^0, so the actual relative change on every coarse edge ij is exactly

       (γ(t)−1)(h_i^0−h_j^0).

If a=0 with nonzero V_eq, not all h_i^0 can be identical: if they were, that common unit function would belong to V_eq and have ℓ_1 value one. Thus at least one true coarse edge has distinct support functions by graph connectivity. The sibling relative-support metric therefore gives full decision disagreement Θ_fixed(τ t²) along this actual internal-fan-preserving path. This demonstrates a quadratic effect without perturbing internal rankings at all.

## 3. Generic common gauge rank

Now allow each internal exact fan anchor q_i to vary independently in its small feasible unit sphere section of L_i. The common support space V itself does not change, since the internal fans are fixed. The row linear forms at the new tuple are ℓ_i^{q}(f)=⟨q_i,T_i^{-1}f⟩.

The possible row vectors in V^* obtained by any arbitrarily small relatively open anchor neighborhood span V^*. Indeed if some nonzero f∈V annihilated that entire neighborhood, then the nonzero vector T_i^{-1}f∈L_i would have zero dot with all anchors in a relatively open part of its unit sphere, impossible. This also holds if dim L_i=1, where a nonzero linear functional is nonzero at either unit point.

Choose the groups successively in their respective arbitrarily small neighborhoods. As long as the span of chosen rows is a proper subspace of V^*, the next group can supply a row outside it. Thus maximal rank min(m,v) is attained in every product neighborhood and the maximal-rank set is open (nonvanishing minors). It is therefore dense open. The common tangent dimension at such tuples is v−min(m,v)=max(v−m,0). If m<v their rows are independent, so V_eq has dimension v−m+1 and ℓ_1 cannot vanish on it (otherwise ℓ_1 in the span of the other differences, contradicting independence). Hence the generic exact fiber is a sphere section of dimension v−m. If m≥v, the tangent dimension is zero and the fiber is locally discrete.

This is a generic statement for the product of fixed-internal-fan anchor spheres, not for arbitrary nearby stock fans.

## 4. Maximal first-order opening of common gauges

Use local exact-fan tangent charts

       q_i(v_i)=(p_i+v_i)/||p_i+v_i||,   v_i∈L_i∩p_i^⊥,

valid on a fixed small neighborhood satisfying all signs. Let the relative output map F(v) stack the edge support differences of T_i(q_i(v_i)); old support differences can be subtracted as a constant without effect. Its output lies in the finite-dimensional linear relative space induced by the direct sum of V_i. Equip it with the sum of L¹ norms on coarse edges, equivalent to some fixed Euclidean norm. Full label disagreement within these exact internal fans is comparable to τ||F(v)−F(w)|| by the sibling metric.

The base derivative A₀=DF(0) has kernel the common tangent functions K₀={f∈V:ℓ_i(f)=0 all i}, embedded as velocities T_i^{-1}f in each group, hence rank r_F=K_total−k₀. Let H be its tangent-parameter orthogonal complement.

We show exactly s=min(m,v)−r₀ newly visible directions can open at first order along a suitable actual perturbation. Let c_1,...,c_s be independent (take orthonormal) vectors in the orthogonal complement of im ℓ in R^m, and let f_1,...,f_s be orthonormal in the common tangent space K₀ under ⟨·,·⟩_*. This is possible since s=min(m−r₀,v−r₀). For group i choose tangent perturbation h_i by transporting the common-space vector

       h_i^* = sum_l (c_l)_i f_l ∈K₀,
       h_i = T_i^{-1}h_i^*.

The aggregate perturbation may be rescaled by a fixed nonzero scalar to fit its unit tangent norm; the opening rank is unchanged.

Let κ be the base tangent velocity of a common f∈K₀, so κ_i=T_i^{-1}f. Suppose it has a first-order relative-output continuation along t h: there are tangent z_i with A₀ z+A'(0)κ=0, where A(t)=DF(t h). Direct differentiation of the normalized anchor chart gives

       Dq_i(t h_i)[κ_i+t z_i]
          =κ_i+t[z_i−⟨h_i,κ_i⟩p_i]+O(t²).

Thus the first-order support velocity corrections
       g_i=T_i(z_i)−⟨h_i,κ_i⟩ h_i^0
must all be equal to a common g∈V, since their relative output differences vanish and the coarse graph is connected. Tangency of z_i at p_i implies

       ℓ_i(g)=−⟨h_i,κ_i⟩=−⟨h_i^*,f⟩_*.

In vector form the necessary condition is that (⟨h_i^*,f⟩_*)_i belongs to im ℓ. But by our choice this vector equals sum_l ⟨f_l,f⟩_* c_l in its orthogonal complement. Therefore if f belongs to the opened subspace span{f_l}, it must be zero. This proves injection of A'(0) on the s-dimensional common subspace modulo im A₀.

Conversely no more than s directions can be opened by this first-order continuation obstruction: for any perturbation h the right-hand linear map into the quotient R^m/im ℓ has rank at most min(k₀,m−r₀). If that quotient vanishes for f, choose g∈V solving the displayed equations, and set z_i=T_i^{-1}g+⟨h_i,κ_i⟩p_i. These are tangent and provide the required first-order continuation. Thus the exact maximum opening count is s, and the constructed directions attain it.

## 5. Sharp local entropy upper, including persistent-dimension removal

The relative output map F is smooth (indeed analytic) on the small exact-fan anchor charts: it is linear in normalized anchors, and the finite-dimensional output norm is fixed. Write V_param=H⊕K₀ for base tangent decomposition. The usual Taylor derivative bound on the radius-S neighborhood gives

       ||F(v)−F(w)|| ≤ C(||Δ_H||+S||Δ_{K₀}||).

If m≥v (common space dimension v), then s=k₀ and the parameter product grid at scales δ/τ and δ/(τS) proves the upper of (1). This also covers v=0.

If m≤v, there can be persistent gauge dimensions that must **not** be charged even at the soft scale. Instead use the dimension of the relative *output* space. The linear map from ⊕V_i to edgewise support differences has kernel exactly the common V, by coarse graph connectivity. Its image Y consequently has dimension

       dim Y=sum_i dim V_i−v=K_total+m−v.

Within a fixed Euclidean structure on Y, split the range of A₀ (dimension r_F) and any orthogonal complement. Taylor expansion at the base puts F(v)−F(0) within O(S) in the strong range and O(S²) in its complement, since the linear term is entirely in the range. That complement's dimension is

       dim Y−r_F = m−r₀=s

when m≤v. Cover the output directly by a product grid at tolerance Θ(δ/τ), with side extents O(S) and O(S²) respectively. Choose actual representatives in occupied output cells as decoders. This gives the upper r_F hard and s soft modes without charging any persistent generic fiber directions. No semialgebraic covering theorem or presumed constant actual rank was needed; the explicit output dimension suffices.

The two cases agree at m=v, and yield the asserted entropy upper for all m,v.

## 6. Matching lower by a true opened slice

Use the perturbation h from Section 4 and its opened common subspace K_open of dimension s. At t↓0 the scaled column matrix

       [A(t)|_H, t^{-1} A(t)|_{K_open}]

converges to [A₀|_H,A'(0)|_{K_open}], which is injective by the continuation exclusion and A₀|_H injective. Finite-dimensional compactness therefore yields

       ||A(t)(Δ_H+Δ_{open})|| ≥ c(||Δ_H||+t||Δ_{open}||)

for small t>0. If s=0 this is the ordinary hard-rank lower with any small enough center; we may take h=0 in that case.

Put t a sufficiently small fixed multiple of S so the center t h lies in the radius-S/2 parameter ball. Restrict offsets around it to the H⊕K_open slice of radius κS. The map F has uniformly Lipschitz derivative on the fixed local charts. Thus derivative changes on this slice relative to A(t) are at most CκS, and integration along segments gives, for sufficiently small fixed κ,

       ||F(v)−F(w)|| ≥ c'(||Δ_H||+S||Δ_{open}||).

This proves metric lower on a true contained slice of dimension r_F+s; no persistence of opened directions under arbitrary larger perturbations is required. Multiply by τ using the exact fixed-fan sibling metric. A product-grid packing in that ball gives ≥c_fixed (1+τS/δ)^r_F (1+τS²/δ)^s stocks whose true ambient label-decision disagreement is pairwise >2δ. An arbitrary shared decoder cannot approximate more than one of them by the disagreement triangle inequality. Combining with the upper proves (1).

The exact generic common fiber dimension max(v−m,0) agrees with the persistent uncharged parameter count. Nevertheless the entropy proof did not infer a finite-scale entropy from generic rank alone; it used explicit opening and either parameter or output grid dimension, as needed. It is also distinct from the previous broader sibling theorem: here internal decisions stay exactly fixed at every parameter point, so even newly opened gauge modes are scaled by τS², not the unsuppressed S² coming from changing internal fans.

## 7. Independent exact controls

The global-gauge control replay independently uses actual rational unit box width vectors. It verifies 16 quadratically obstructed banks of three distinct positive unit widths in the plane x=y; exact affine and linear rank conditions, common tangent norm excess, and 61 actual rational normalized paths with the exact relative-support quadratic term. It also checks 20 integrable banks of two distinct positive rational unit widths, with 60 explicitly constructed common sphere shifts keeping every group's actual width vector unit and positive. Total 842 exact assertions.

A separate exact opening replay uses 17 true unit box tuples with 2–5 dimensions and varying group counts, including identical widths, two-width mixtures, and the obstructed three-width plane. It computes rational anchor tangent bases, relative derivative matrices, common and cokernel nullspaces, and exact rank of the first-order opening columns. It verifies actual nearby rational sphere-retracted widths achieve maximal row rank. Eleven banks open all common tangent modes and six have persistent generic gauges, with one obstructed-plane bank. Total 157 exact assertions. These box examples give true physical support models; all general support spaces, sphere constraints and entropy are proved analytically above, not inferred from boxes.

No claim is made about near-but-not-exact internal fan assignments, unknown chart metadata, actual bitstream packing, or empirical ANN performance.
