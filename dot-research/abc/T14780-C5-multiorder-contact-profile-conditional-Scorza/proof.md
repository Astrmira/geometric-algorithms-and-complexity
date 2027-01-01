# Multi-order contact-profile dimension law and the conditional regular Scorza bridge

## Theorem
Let S^k be a connected embedded real-analytic projectively nondegenerate submanifold of RP^{N−1}. Its homogeneous cone tangents A_p have dimension k+1. Suppose the sum of any r of these tangents is proper in R^N, where r≥2. In particular, for an ordinary Euclidean analytic support with N=d+2, this condition follows from a positive area-AC macroscopic exact ordinary-ball r-trace density.

For each s=2,...,r let t_s≥0 be a bound such that on a positive product-area set of ordered distinct s-tuples there exists a nonzero common homogeneous tangent covector whose tangent zero/contact locus on the full analytic support has local dimension at most t_s at the last endpoint (or at some endpoint, since we may permute). Put t_1=0. Then
    N ≥ r(k+1) − sum_{s=2}^r t_s + 1.          (1)
For the Euclidean ordinary-ball support this reads d≥r(k+1)−sum t_s−1. This is a general quantitative bound on the whole sequence of generic shared-contact sizes, not a bound from a finite count of sample contacts. For r=2 it recovers the proved half-contact inequality; no algebraic smoothness assumption is used.

In particular for k=a r and t_s=a(s−1), it gives the exact lower bound
    N ≥ r+1 + a r(r+1)/2.                     (2)
The compact rank-one Hermitian `(r+1)×(r+1)` models over R,C,H (respectively a=1,2,4) attain (2) for every r≥2 with actual strict ordinary-ball traces and the stated contact profiles; the octonionic case a=8 attains it for r=2. No construction of larger nonassociative matrix algebras is claimed.

If equality holds in (2) with a>0 and the complex projective Zariski closure is smooth, irreducible, nondegenerate and complex dimension k, then its secant defect sequence is exactly that of a regular r-Scorza variety, and the classical Zak classification identifies the complex closure as one of the quadratic Veronese, square Segre, even-line-Grassmannian families or the exceptional r=2 Cayley plane. Thus the finite ordinary-ball contact-profile setting supplies a direct geometric route to the hypotheses of that classical classification. No general nonalgebraic equality classification is asserted, and higher-r physical Möbius uniqueness is in fact false (a separate Lorentz-moduli theorem).

## 1. Generic cone-tangent span increments
For s=1,...,r let
   l_s=max dim(A_{p_1}+...+A_{p_s}),   Δ_s=l_s−l_{s−1}, l_0=0.
Analytic rank minors show this maximum is attained outside a product-area-null set, simultaneously for all prefixes of a generic r-tuple. Here l_1=k+1. Since the r-sum is proper for every tuple, the same is true for every s≤r; otherwise by adding more distinct points the r-sum would fill.

Fix s≥2 and a generic choice p_1,...,p_{s−1}; let L be their tangent sum, of dimension l_{s−1}. Project M from L to the projective quotient P(R^N/L). This projection ψ_L is analytic wherever the projected lift is nonzero, and that holds for area-almost-every point q: since L is proper and M linearly nondegenerate, containment in L is a proper real analytic subset. At q with nonzero projected lift, the quotient image of A_q has dimension 1+rank(dψ_L)_q (differentiate projective coordinate ratios). Thus
   rank(dψ_L)_q = dim(L+A_q)−dim L−1.
For a product-generic s-tuple the right side is Δ_s−1, its maximum possible for fixed L with this generic dimension, so ψ_L has locally constant rank there. The analytic constant rank theorem gives a local fiber through q of dimension k+1−Δ_s.

Let f be any nonzero common tangent covector of the s selected points. It annihilates L and descends to a projective hyperplane covector in the quotient. Since it annihilates A_q, it contains the projected point and its local derivative image. Every point q' of the local fiber through q projects to the same point, and by constant rank its derivative image is the same tangent to the common local projected submanifold. Hence f annihilates A_q' as well. Thus the full tangent zero/contact locus locally at q necessarily contains that fiber, of intrinsic dimension k+1−Δ_s. This proof is independent of the choice of f and does not assume f is globally supporting.

The stated positive-product-measure contact-size bound intersects the generic tuple set, yielding k+1−Δ_s≤t_s, i.e. Δ_s≥k+1−t_s. Sum this with Δ_1=k+1 and use l_r≤N−1, which proves (1). If one only has a single t_r bound, monotonicity of generic projection increments also yields a corresponding estimate using earlier increments, but the full profile bound here is enough.

## 2. Sharp real ordinary-ball contact loci in the associative projector models
Let A=R,C,H, a=dim_R A and m=r+1. Recall from the earlier associative projector theorem in the C5 archive the fixed compact-projective chart with u=(v,z)∈A^m, first coordinate of u=1, D=||v||², physical Euclidean tensor point
    X(u)=(vv*/D−I/(m−1), v bar(z)/D).
The inner product is the Frobenius real trace metric on the first block plus twice the standard norm on the second. A fixed linear isometry realizes it in standard Euclidean R^d, d=m−2+a m(m−1)/2. Its homogeneous norm lift multiplied by D is an invertible real linear encoding of uu*. The support has intrinsic k=a(m−1)=ar and is nondegenerate.

For any selected s≤r generic chart labels let U be their s-dimensional right A-linear span. Other labels and the pole e_m lie outside U. Choose any A-basis n_1,...,n_{m−s} of its orthogonal complement, with n_j=(w_j,b_j). Consider
    f(X(u)) = [sum_j |n_j* u|²]/D.
It is a homogeneous linear covector on the physical norm lift, because it is the trace pairing of the positive matrix sum_j n_j n_j* with uu*/D. The actual ordinary squared-norm coefficient is (sum_j |b_j|²)/2, by the explicit relation between the last matrix diagonal |z|²/D and ||X||² from the projector theorem. It is strictly positive because the pole e_m is not in U. All operations here are associative and use the real trace/canonical norm.

The full zero set is exactly the projective A-linear span U in the chart (u belongs to U iff every n_j* u=0). At every such point it is tangent, because the expression is nonnegative and smooth. Its dimension is a(s−1): the nonzero first-coordinate right-linear functional on U maps onto A, and the fiber u_1=1 is an affine real space of that dimension. For s≥2 this covector is actual positive-leading ordinary sphere power with positive radius (two distinct real zeros), so a small strict inflation yields exactly the selected finite tuple. For s=1 the contact is a singleton (small strict ball separately). Thus the sharp full profile t_s=a(s−1) is genuinely achieved by ordinary supporting geometry, not a formal rank count. Generic finite samples in a continuous chart can simultaneously satisfy these independence conditions for all s≤r, and have AC weak limit.

The ambient N=d+2=m+a m(m−1)/2=r+1+a r(r+1)/2 equals (2). This proves sharpness. For r=2,a=8 the same half-dimensional contact profile is already established by the explicit true octonion plane sphere construction (full affine line graph, intrinsic contact dimension a); it is the only octonionic rank-three case needed here.

## 3. Exact conditional Scorza classification at numerical equality
Assume k=ar, a>0, t_s=a(s−1), N=r+1+a r(r+1)/2 and the additional smooth equidimensional complex closure hypotheses in the theorem. Equality in (1) forces l_r=N−1 and EVERY Δ_s=k+1−a(s−1), since none can exceed its lower bound without making the final sum too large. By nondegeneracy one more generic tangent fills the remaining one dimension, so l_{r+1}=N and Δ_{r+1}=1.

At smooth real chart points the complex span of real cone tangents is exactly the complex cone tangent of the complex closure X. The product rank conditions are algebraic and the real included locus Zariski dense, so the generic complex tangent sum dimensions equal the above l_s (maximal nonzero minors at generic real tuples and identical vanishing of larger minors on the closure). Terracini identifies dim S^i(X)=l_{i+1}−1, where S^i is the complex (i+1)-point secant variety. Hence the secant order parameter k_0=min{i:S^i(X)=P^{N−1}} equals r, and the incremental secant defects are
   δ_i=k+dim S^{i−1}(X)+1−dim S^i(X)
      =k+1−Δ_{i+1}=a i,  i=1,...,r.
This includes δ_r=k=ar, from the last one-dimensional increment. We have δ_1=a>0, k_0=k/a=r, and exact additivity δ_i=iδ_1. These are exactly the regular Scorza numerical conditions.

Apply the classical Zak Scorza classification (F. L. Zak, Tangents and Secants of Algebraic Varieties, AMS 1993, Ch.VI Proposition 1.2 and classification Theorem 5.6; see also primary P.-E. Chaput, Scorza varieties and Jordan algebras, https://arxiv.org/pdf/math/0208207 , §§1–2 for the same conditions and regular case; DOI 10.1016/S0019-3577(03)90002-4). In the case δ_1 divides dimension the complex Scorza varieties are precisely the projectivized rank-one loci of simple complex Jordan algebras of rank r+1. Thus here the complex list is the quadratic Veronese P^r (a=1), square Segre P^r×P^r (a=2), Grassmann G(2,2r+2) (a=4), and the exceptional Cayley plane when r=2,a=8. This is a use of classical algebraic classification after verifying its hypotheses, not a new proof of Zak's result.

The additional smooth, irreducible, nondegenerate complex closure with dim_C X=k is essential to this step. The numerical contact-profile theorem (1) does not need it. Nor does the algebraic projective classification assert uniqueness of physical real Lorentz embedding; for rank ≥4 real Veronese projective varieties there are inequivalent Lorentz quadrics giving different real Möbius embeddings, as a separate construction shows.

## 4. Scope
The established formula (1) controls the required ambient dimension from a whole profile of generic contact sizes. It allows product counterexample supports with large shared contact fibers but penalizes their size if one asks for minimal contacts. The equality Scorza connection is conditional on explicit classical smooth-complex assumptions and has exact real Euclidean sphere witnesses in all regular families. Unrestricted analytic equality projective rigidity outside those assumptions remains open; a higher-order claim of real Möbius uniqueness would be false.