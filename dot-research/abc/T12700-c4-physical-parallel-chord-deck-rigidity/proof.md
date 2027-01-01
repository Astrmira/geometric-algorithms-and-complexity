# Physical SPD compatibility tensor factorization and parallel-chord deck rigidity

## Statement (positive-e/general analytic oval)

Let K be bounded real-analytic strictly convex plane body with positive curvature, not an affine conic. For two distinct boundary points x(p),x(q), compatibility of SPD metric Q with quadratic restriction having stationary zeros at both is a projective LINEAR constraint on Q (up to trace normalization). We prove:

1. Its homogeneous linear form factors as a symmetric tensor of TWO real projective directions, namely chord direction c and a companion w equal tangent direction of midpoint locus of parallel chords. Two exact compatibility lines equal iff their unordered pairs of projective directions {c,w} equal.
2. Suppose two analytic local maps A(q),F(p) on independent endpoint arcs give separated-coordinate deck identity L(A(q),F(p))=L(p,q) on open product, and this identity PRESERVES chord direction (rather than swaps chord and companion). Then both endpoint maps are restrictions of same homothety x↦λ x+u preserving entire body. For nonconic, λ=+1 and u=0, or λ=−1 and K centrally symmetric about u/2. Thus if noncentrally symmetric, only identity maps (with endpoint swap as naming convention). 
3. In genuine physical partner-pseudogroup word reduction, any open fixed-identity/rotation-style relation whose generator appears twice must produce such line deck; in chord-preserving case the intervening subword is identity or central involution. For noncentral nonconic a minimal relation with a twice-occurring generator must use the OTHER mechanism, a chord-COMPANION swap deck. We do not rule this swapped case or prove full freeness. Tangent Fourier theorem classified swaps differently in circle normalization; here actual general physical geometry.

This is stronger structural information than merely Δ local injectivity: it classifies separated-coordinate maps preserving whole physical dual compatibility family in one of two canonical cases. Proof elementary affine tensor + parallel redrawings + analyticity; conics are exactly the potential exception forced by quadratic identity.

## 1. Compatibility line factors into chord and companion directions

Denote X=x(p),Y=x(q), c=Y−X, u=x'(p),v=x'(q). Strict convex positive curvature implies u,v not parallel to chord (tangent strictly supports at each endpoint), c≠0. Translate X to origin. Quadratic restriction W(z)=z^TQz+ℓ(z)+c0. Value W(0)=0 gives c0=0; stationary derivative at p gives ℓ(u)=0; value at q gives ℓ(c)=−c^TQc. These determine affine-linear ℓ uniquely since {c,u} independent. Write v=α c+β u, β≠0 (v not chord-parallel). Then raw derivative at q:
 W'(q)=2v^TQc+ℓ(v) = 2v^TQc−α c^TQc = c^TQ w,
 w=2v−α c=α c+2β u.                                  (1)
w not chord-parallel because β≠0. Thus homogeneous linear compatibility in Sym²(Q) is Q(c,w)=0. On fixed trace Q it is genuine affine line (vary offdiagonal traceless component in chord coordinates gives nonzero). 
If choose oriented chord coords, c horizontal, u=(u_x,u_y),v=(v_x,v_y), u_y,v_y nonzero, then w=(v_x+v_y u_x/u_y,2 v_y), so projective direction
 w ∥ u/u_y + v/v_y.                                     (2)
This form swap-symmetric in endpoints up to signs/scale. Geometric interpretation: vary p,q keeping chord direction fixed; infinitesimal v dq−u dp parallel c means v_y dq=u_y dp; midpoint derivative (u dp+v dq)/2 = (u_y dp/2)(u/u_y+v/v_y), nonzero and along w. Thus w is direction of midpoint locus tangent for family of parallel chords (not "perpendicular chord" generally; conic conjugate diameter example).
For two pairs, equality of affine compatibility lines in trace-normalized plane implies their homogeneous nonzero linear functionals on 3D Sym² proportional (same zero projective line; no degeneracy since each genuine affine line). Tensor symmetric coefficients c⊙w. Identify tensor with real quadratic polynomial in covector ξ: (ξ·c)(ξ·w). Unique factorization into two nonproportional real linear factors yields unordered pair of projective direction lines determined uniquely. Therefore line equality iff unordered factors { [c],[w] } equal. On continuous open chart where maps satisfy deck equality, cannot switch between preserving chord and swapping without c,w becoming parallel (impossible); connected local neighborhood one case.

## 2. Parallel-chord rigidity lemma (independent of metric details)

Write X(p)=x(p), X(q)=x(q) on original arcs, Z(p)=x(F(p)), Y(q)=x(A(q)) with analytic local diffeomorphisms into boundary. Assume chord-preserving condition
 det(Y(q)−Z(p), X(q)−X(p))=0    for independent p,q open arcs.   (2)
Differentiate once in p and once q:
 det(Y'(q),X'(p)) = det(X'(q),Z'(p)).                     (3)
Choose two p values with independent X'(p) (positive curvature ensures tangents vary on every open arc). Their two equations (3) solve linear system for Y'(q) in terms of X'(q), giving CONSTANT real 2×2 matrix M with Y'(q)=M X'(q). Use 2D determinant identity
 det(Ma,b)=det(a,adj(M)b),
adj(M)=tr(M)I−M (holds also singular). Then (3) and two independent q tangents imply Z'(p)=adj(M) X'(p). Integrate on respective arcs:
 Y(q)=M X(q)+u0,   Z(p)=adj(M) X(p)+v0.                 (4)
Substitute into (2). Put c0=u0−v0 (not chord c). Cross terms cancel by 
 det(Ma,b)+det(a,Mb)=tr(M)det(a,b).
Remaining condition
 P(X(q))=P(X(p)),  P(x)=det(Mx,x)+det(c0,x).             (5)
Since p,q independent, P constant on open original boundary arc, and real-analytic continuation around connected γ makes P constant on whole oval. P degree≤2. For nonconic closed strictly convex oval, any nontrivial constant-level quadratic equation containing boundary would force ellipse (degenerate or unbounded conic cannot contain whole closed curved boundary; or invoke classification). Thus P is constant polynomial on plane. Its homogeneous quadratic component zero ⇒ M=λ I (inspect coefficients: M entries a,b,c,d give (a−d)xy+b y²−c x²), linear zero ⇒ c0=0. Then adj(M)=λ I and both
 Y(q)=λ X(q)+u0, Z(p)=λ X(p)+u0.                         (6)
λ≠0 since maps local diffeos and speed nonzero.

Now homothety H(x)=λx+u0 maps nonempty open boundary arcs to boundary. It maps entire analytic strictly convex body to analytic strictly convex body. Their boundaries share open arc and curvature inward side agrees (local convexity), hence support functions as functions of outward normal angle coincide on open interval. Positive curvature analytic Gauss map gives support functions analytic on circle; identity theorem ⇒ coincide everywhere. Convex body determined by support function, so H(K)=K. Area or diameter scaling forces |λ|=1. If λ=1, bounded body invariant under translation ⇒u0=0 (iterate), identity maps. If λ=−1, K=−K+u0 centrally symmetric and both maps induced by central involution. This proves stated deck rigidity in chord-preserving case. 
Note this does not assume line-map Δ regularity; needs only nonconic analytic convex boundary and independent endpoints. It also shows why conic exception natural: (5) can hold as nontrivial quadratic exactly then.

## 3. Word reduction implications and real remaining obstacle

As previous tangent word theorem, suppose reduced composition of strict metric partner involutions with independently varying shapes realizes fixed rotation/identity on open chart and some generator Q appears exactly twice. Fix input p to first Q and its output q, use regular shape/root variable change to vary Q along compatibility line L(p,q). Intermediate word A sends q→r, later required fixed relation and inverse suffix give s=F(p), independent of this varying Q. Thus both (p,q) and (A(q),F(p)) compatible along open Q segment, line equality. The maps A,F analytic endpoint local diffeos. By §1 deck either preserves chord or swaps with companion. If chord-preserving, §2 intervening subword A is fixed geometric identity or central symmetry of body (independent of metric variables, discrete on open connected set). In noncentral case A identity and if intervening nonempty shorter reduced word, can induct on minimal relation. Once-appearing generator still impossible for any nonconic or conic strong shape as one fixed pair cannot constrain open2D Q.
 
**Swapped chord-companion deck is real obstruction.** We have not shown that separated maps satisfying new chord direction = original midpoint tangent direction must be conic or impossible. The differential condition now involves both original tangents and determinants, not ordinary parallel redrawings; (3) cancellation fails. Could be related to dual curves or nonconic self-duality. It is not excluded by line-map Δ alone. At tangent pure cos3 Fourier intercept, independent separated swap was ruled by different harmonic rigidity proof, but not justified transfer to positive e without new argument. Thus this theorem narrows the general freeness conjecture rather than falsely completing it.
 
For radial cos3 positive-e oval, body has threefold rotational symmetry about origin; central symmetry if any center unique for bounded body and preserved by 120° rotation, so would be origin. But r(θ+π)=1−e cos3θ differs, so not centrally symmetric. Thus chord-preserving deck strictly identity in this actual germ.
