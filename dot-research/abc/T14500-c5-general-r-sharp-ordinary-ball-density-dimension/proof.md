# Sharp intrinsic dimension for positive ordinary-ball r-trace density on analytic supports, every order r≥2

## Theorem
Fix integer r≥2. Consider connected embedded real-analytic supports S^k⊂R^d with k≥1 and linearly nondegenerate homogeneous norm lift (1,x,||x||²). Suppose some sequence of distinct ambient finite stocks of sizes tending to infinity has an area-AC weak limiting probability concentrated on S, and a positive limsup of its fraction of unordered exact ordinary-ball r-traces (a ball contains exactly the selected r labels). Then the sharp maximal possible k is

* d≤2r−2: no positive-dimensional such support;
* d=2r−1: maximum k=1;
* d=2r: maximum k=1 if r≥3, but maximum k=2 for r=2,d=4;
* d≥2r+1: maximum k=d−2r+1.

These sharp values hold also if one restricts counted ordinary balls to radii at most any fixed upper bound R>0 (not necessarily the same exact radius for each). Except the exceptional (r,d,k)=(2,4,2) where a positive uniformly bounded-radius density suffices, the matching examples below even have every r-subset trace on generic finite stocks while using radii under a single finite bound. No initial algebraicity or complex smoothness assumption is imposed. This theorem generalizes the complete pair case the published T14480 packet. It does not resolve the original free H(16,3) safe-five question.

## 1. The first codimension bound via the general affine span lemma
The ordinary-ball weak-limit density-to-tangent theorem of the published T14320 packet, §1–2 is valid for any fixed number r of selected labels and arbitrary ambient stocks. It yields that every r-tuple of homogeneous cone tangent spaces A_p of the norm lift has proper sum in R^{d+2}.

Apply the independent analytic affine span-increment theorem the published T14495 packet to the embedded k-manifold {(x,||x||²):x∈S} in affine space R^{d+1}. Its homogeneous cone tangents are precisely A_p. The analyticity and nondegeneracy hypotheses are exactly satisfied. The theorem gives
    d+1−k ≥ 2r−1, i.e. c=d−k ≥ 2r−2.          (1)
This already excludes d≤2r−2 and gives k≤1 when d=2r−1.

We now sharpen it using the physical Lorentz quadric when c takes the minimum value.

## 2. Critical codimension implies a much stronger pair tangent bound
Suppose c=2r−2. Starting from a single A_p of dimension k+1, the ambient gap in R^{d+2} is 2r−1. If some second A_q adds at least three dimensions, the remaining gap is at most 2r−4. By the span-increment lemma (which applies to ANY proper subspace of codimension at least two, adding ≥2 dimensions from some new tangent, and adds one at final codimension one), at most r−2 further tangent spaces fill the whole ambient. This would produce an r-tuple with full sum, contrary to the hypothesis. Therefore for every p,q,
   dim(A_p+A_q)−dim A_p ≤ 2.                 (2)
This reasoning also covers r=2, where an increment of three already fills the ambient.

Now invert at any p, making it the point at infinity. As in the published T14470 packet, quotienting by A_p corresponds in the finite inverted Euclidean chart to homogeneous coordinate (1,π_p(q)), where π_p is the c-dimensional orthogonal normal projection. The rank of the quotient image of A_q is exactly 1+rank(dπ_p). By (2),
    rank(dπ_p) ≤ 1                          (3)
for every p and q distinct. This is sharper than the general rank≤c−1.

At p in a finite chart, write Y locally as analytic graph (u,f(u)) with f(0)=Df(0)=0. The inverted normal projection in polar coordinates is
    G(t,θ)=f(tθ)/(t²+||f(tθ)||²),
which extends analytically to t=0, with G(0,θ)=B_p(θ,θ)/2 (second fundamental form B_p in the normal coordinates). By (3) the full extended map has derivative rank≤1, so the angular curvature indicatrix map has rank≤1. Whenever this angular map has rank one at some θ, the full map has locally constant rank one nearby and its local image agrees with the angular indicatrix's local curve germ (analytic constant rank theorem, as proved in the local curvature packet).

## 3. Critical codimension exclusion unless k=1 or (k,c)=(2,2)
First suppose k≥3. For any two real linear functionals on the c-dimensional normal space, the projection of the curvature indicatrix is the real joint numerical range on S^{k−1} of two symmetric forms (up to factor 1/2). This range is convex for k≥3, by the self-contained connected-level-set proof in the published T14475 packet, §2. It also has empty interior because its angular derivative rank≤1. Therefore every such two-coordinate projection of the curvature indicatrix lies in an affine line or is a point. This forces the entire curvature indicatrix to lie in an affine line or point: if it had three affinely independent target points, a linear projection to R² preserving independence of their two differences would contradict the previous conclusion.

If at some p the curvature indicatrix is not a point, its angular derivative has rank one somewhere. By §2 the inverted normal projection then lies locally in the same affine line as the indicatrix. Since c≥2, this gives a nonzero affine linear relation on the inverted physical support, and hence a nonzero homogeneous linear relation on the original conformal lift. Real-analytic continuation on the connected support makes it global, contradicting nondegeneracy.

If the curvature indicatrix is a point at every p, the support is totally umbilical. A local Euclidean patch of a totally umbilical manifold of dimension≥2 lies in a sphere or affine plane (Codazzi gives parallel mean curvature H; if H≠0 the center x+H/||H||² is constant, if H=0 tangent space is constant). This is the same forbidden global homogeneous linear relation after analytic continuation. Thus k≥3 is impossible at c=2r−2.

Now suppose k=2 and c>2. For any p the curvature indicatrix is
   b_0+b_1 cos(2θ)+b_2 sin(2θ),
hence lies in an affine subspace of dimension at most two in the normal c-space. If it is not a point somewhere, its angular derivative has rank one somewhere, so the local inverted projected curve equals that indicatrix germ by §2. A nonzero affine linear form on the normal space vanishes on this curve because c>2. Thus the inverted support locally lies in an affine hyperplane, again implying global homogeneous degeneracy. If it is always a point, total umbilicity gives the same contradiction. Hence k=2 at critical codimension is possible only if c=2, i.e. r=2,d=4. The previously proved codim-two theorem gives exact real Veronese rigidity in that exception, without algebraic assumptions.

For k=1 the angular sphere is discrete and no further exclusion follows; indeed real moment curves furnish sharp examples.

Combining (1) with these exclusions, for k≥2 except the single r=2,d=4,k=2 exception one needs c≥2r−1. This gives exactly the upper dimension table in the theorem. Since it came from unrestricted trace-density necessity it also bounds the restricted bounded-radius counts.

## 4. Ordinary r-traces on moment curves with uniformly bounded radii
For any m≥2r−1 consider the analytic embedded moment curve
   X_m(t)=(t,t²,...,t^m)∈R^m.
Its homogeneous norm lift is nondegenerate by polynomial independence of 1,t,...,t^m,g(t), where
   g(t)=||X_m(t)||²=sum_{j=1}^m t^{2j}.
For any distinct selected r real parameters u_1,...,u_r, put
   P(t)=prod_{i=1}^r(t−u_i)².
Divide g by monic P to obtain g=P K+H with deg H≤2r−1≤m. Because g−H has double zeros at each u_i, H is the Hermite interpolation matching g and its first derivative at every u_i. For any nonselected t the standard repeated Rolle argument gives K(t)>0:
   consider g−H−C P, C=(g(t)−H(t))/P(t);
   it has at least 2r+1 zeros counting multiplicities (the selected double zeros and t), so some 2r-th derivative is zero at a point ξ between their extreme values. Thus C=g^{(2r)}(ξ)/(2r)!.
The derivative g^{(2r)} is strictly positive everywhere, since it is a sum of nonnegative even powers with positive constant contribution from j=r (m≥r). Therefore K(t)=C>0 for all nonselected t.

Write H(t)=h_0+sum_{j=1}^m h_j t^j, with zero coefficients if above its degree. The actual ordinary center C=(h_1,...,h_m)/2 and squared radius R_0²=||C||²+h_0 satisfy
   ||X_m(t)−C||²−R_0²=P(t)K(t).
At r≥2 distinct selected labels this is zero, so R_0²>0. At all other t it is strictly positive. For any finite stock with distinct t, inflate the squared radius by min(1, one-half minimal outsider power) (or by 1 if no outsiders). This gives a strict ordinary-ball trace of precisely that r-subset.

There is a common finite radius bound for ALL such witnesses when u_i∈[−1,1], even when nodes approach each other. In the monic polynomial division, coefficients of H are polynomial functions of the coefficients of P and g (successive subtraction of monic leading terms); they are thus bounded on the compact space of all u_i∈[−1,1], including repeated roots. Hence center and squared radius are uniformly bounded. The inflation is at most one in squared radius. If desired a crude explicit bound follows by ||P||_1≤4^r and at most 2m−2r+1 division steps, giving ||H||_1≤m(1+4^r)^{2m−2r+1}, then ||C||²+h_0+1 bounded accordingly. No near-node singularity or growing radii is needed.

For d=2r−1 take m=d; for d=2r (r≥3) also take m=d. In these cases the moment curve with k=1 realizes the maximal dimension and all finite generic r-traces under a uniform radius bound. Rational distinct t samples dense on a compact interval give an area-AC weak limiting probability.

## 5. Sphere products reach all larger ambient dimensions under bounded radii
For d≥2r+1 put m=2r−1 and b=d−2r≥1. In R^d=R^m×R^{b+1} use the connected analytic product support
    S={ (X_m(t),z): t in a real open interval, z∈S^b },
a manifold of intrinsic dimension 1+b=d−2r+1. Its homogeneous norm lift is nondegenerate: an affine relation among the moment coordinates, sphere coordinates, and squared norm first loses its sphere linear coefficients by varying z on the entire unit sphere, then the remaining relation among distinct-degree monomials and g(t)+1 is impossible by the highest-degree term.

For a selected r-tuple with distinct t, extend the true supporting ball from §4 by center (C,0) and squared radius R_0²+1 in the physical product space. Along the whole support its power is still exactly P(t)K(t) since ||z||²=1. Its contact locus is the union of the selected r whole sphere fibers; if the finite stock has all t labels distinct, then exactly the intended r stock labels are contacts. Inflate the squared radius as in §4 to get a literal strict ordinary r-trace for every selected tuple. The same uniform radius bound on compact t remains finite after adding one to radius squared. Rational sphere points are dense (standard stereographic rational chart), and choosing rational mesh samples in product coordinate patches with arbitrarily small distinct-t perturbations gives any desired continuous area distribution there as weak empirical limit. Hence the exact r-trace fraction is one on generic finite stocks while the intrinsic dimension is precisely maximal.

Finally for the special r=2,d=4 case use the genuine R4 Veronese pair support. As proved in the sharp pair theorem, positive bounded-radius density follows by counting a positive fraction of pairs with first chart parameter separated by fixed δ>0 in a compact box (explicit sphere slopes and radii bounded); unrestricted density is one for generic stock. This achieves k=2. All lower examples fit any prescribed positive common upper radius by a uniform Euclidean scaling of their supports and balls.

## 6. Native exact controls and scope
The shared control.py in the published T14495 packet contains 20 independent ordinary-ball banks for r=2,3,4,5,6: moment curves at m=2r−1 and m=2r, and actual moment × sphere products with b=1 and b=4. It directly computes exact rational monic divisions, actual Euclidean centers and squared radii, every selected r-tuple strict inflation, all point powers and a rigorous coarse uniform radius bound; sample lift ranks are also verified modulo two primes. 3668 true selected ordinary-ball r-traces and 37324 exact Fraction power checks passed. This is not an inferred formal affine hyperplane count. The proof establishes the law for arbitrary fixed integer r, not only those five native orders.

This dimension law is compatible with the earlier smooth complex algebraic secant classification (which has stronger hypotheses and may impose tighter bounds). It explains why simply requiring positive-leading and bounded-radius support cannot force a Severi dimension ratio at high codimension, while a different half-contact-size condition can restore such a ratio. No classification of general extremal supports at codimension 2r−1 or equality under the additional half-contact hypothesis is claimed.