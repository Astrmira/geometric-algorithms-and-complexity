# Separated-coordinate deck rigidity of tangent compatibility line map, and reduced-word obstruction

## Statement (rigorous subtheorem toward broad freeness conjecture)

Normalized tangent on unit circle, general real analytic periodic base g(θ) with at least one nonzero Fourier harmonic n≥3 (nonconformal; affine harmonics and shift of anisotropic second harmonic allowed). Shape parameter B=(B_1,B_2) finite real effective plane, complex B=B1+iB2, conic restriction W=g(θ)+Re(bar B e^{2iθ})+a cosθ+b sinθ+c. Compatibility line L(p,q) in B-plane means W has double zeros at distinct angular points p,q for some affine terms; for strong pairs this is necessary and relevant, but line identity below purely exact Hermite condition. Partner maps Φ_B strict nondegenerate analytic branch as previous. 

Theorem A (deck classification). Suppose on some open product of angular p,q, analytic functions A(q),F(p) with noncoincident resulting pairs satisfy line identity
 L(A(q),F(p))=L(p,q).
Then modulo 2π, A(q)=q+α, F(p)=p+α for a constant rotation α, necessarily
 2α∈π Z,    (n−2)α∈2π Z for every n≥3 with g_n≠0.          (1)
Conversely these conditions imply the line identity globally (with endpoint swaps or nonswapped variant equivalent). Thus permissible rectangular deck rotations form finite subgroup of quarter-turns. If any nonzero ODD harmonic n≥3, only α=0, so no nontrivial separated-coordinate deck beyond swapping the two endpoints. If all higher active n even, α=π allowed; quarter-turns iff all n≡2 mod4. This is rigidity of the ENTIRE compatibility line web (not injectivity globally: diagonal dependence of alternative pairs can still map same line).

Theorem B (word obstruction). Consider any nonempty reduced word in partner involutions of independently variable tangent shapes B_i, evaluated on an open regular analytic composition chart of those shapes and starting angle. Suppose resultant map is a FIXED angular rotation independent of all shape values (identity included). Then:
 - no metric generator can appear exactly once;
 - if some metric appears exactly twice, the nonempty intervening reduced subword (other metric shapes) must itself give a fixed rotation α from group (1), independent of shape variables on open chart. Under odd higher harmonic this rotation is identity.
Consequently any shortest nonempty reduced word producing an open fixed-rotation relation must have EVERY occurring generator at least three times (even total length by orientation). More generally any reduced word recursively reducible by a singleton-generator contradiction or a double-generator whose intervening subword is already excluded cannot induce fixed rotation. This rules many commutator-type conic reflection relations (e.g. four independent involutions whose products commute), and all reduced words of length<6. It does NOT yet rule e.g. alternating word (AB)^3, where both appear three times. This is a rigorous broad class subtheorem, not full contact pseudogroup conjecture and not positive-e proof.

## 1. Exact compatibility line direction/intercept

Let m=(p+q)/2, h=(q−p)/2, distinct mod2π so sin h≠0 (local lifts). Write local angle u=θ−m, affine terms a'cos u+b'sin u+c. For G=g+Re(bar B e^{2iθ}), value difference W(q)−W(p)=0 yields b'=−(G(q)−G(p))/(2sin h). Sum derivative constraints W'(q)+W'(p)=0 therefore
 G'(p)+G'(q)−cot h [G(q)−G(p)]=0.
Conversely given this, derivative DIFFERENCE determines a' uniquely (sin h≠0), and value sum then c; so exact compatibility line. Local anisotropic term has coefficient Im(B e^{−2im}) on sin2u, and its contribution to above numerator =4 Im(...) cos2h−2 Im(...) sin2h cot h =−4 Im(...) sin²h. Thus
 L(p,q): Im(B e^{−i(p+q)}) = F_g(p,q),
 F_g(p,q)=[g'(p)+g'(q)−cot h(g(q)−g(p))]/(4sin²h).          (2)
Line direction e^{i(p+q)} (orientation sign irrelevant), fixed purely by endpoint sum.

## 2. Fourier identity and analytic diagonal extension

For harmonic g=e^{inθ}, n≥1, numerator
 2i e^{inm}[n cos(nh)−cot h sin(nh)].
Let U_{n−1}(cos h)=sin(nh)/sin h, Chebyshev second kind. Divide numerator by4sin²h:
 F_{e^{in}}=−(i/2)e^{inm} U'_{n−1}(cos h).
Exact Fourier expansion
 U'_{n−1}(cos h)=2∑_{j=1}^{n−1} j(n−j)e^{i(n−2j)h}.
Proof differentiate U=∑_{k=0}^{n−1} e^{i(n−1−2k)h}. Multiply claimed derivative by −sin h; coefficient of e^{i(n−1−2k)h} equals i[(k+1)(n−k−1)−k(n−k)]=i(n−1−2k), including boundary k=0,n−1 using zero endpoints. This matches dU/dh, so identity by sin h≠0/continuity. Thus for n≥2,
 F_{e^{in}}(p,q)=−i∑_{j=1}^{n−1} j(n−j)e^{i(jp+(n−j)q)}.   (3)
n=1 zero, constant zero. Negative harmonics complex conjugate. Every mixed positive Fourier exponent (j,n−j) for active positive n≥2 appears with nonzero coefficient independently of other n or negative modes. Since real analytic g coefficients decay exponentially, series (3) times g_n converges normally in smaller complex angular strips (polynomial n³ factor), giving analytic periodic F_g everywhere including diagonal. This extension permits global Fourier identity comparison from local open p,q. 

## 3. Deck classification proof

Line identity implies normals directions equivalent up to sign:
 A(q)+F(p)=p+q+kπ 
on connected open coordinate neighborhood, integer k constant (chosen lifts; equality modπ). Differentiate independent p,q gives derivatives1, hence A(q)=q+α, F(p)=p+β with α+β=kπ. Offset identity from (2):
 F_g(q+α,p+β)=(-1)^k F_g(p,q)
on open p,q, therefore globally by real analyticity of periodic intercept (3). For active harmonic n≥3, compare ALL its mixed Fourier modes (j,n−j), j=1,...,n−1. Symmetry in pair and coefficient j(n−j) gives
 exp(i[jβ+(n−j)α])=(-1)^k=exp(i(α+β)).
Consecutive j values imply β−α≡0 mod2π (n≥3 essential). Then sum relation 2α≡kπ, and nα≡2α ⇒ (n−2)α≡0. Since at least one such harmonic, conclusions. n=2 mode imposes no additional constraint (automatic by sum); n≤1 vanish. Conversely simultaneous shifts satisfying these phases multiply every active mixed intercept mode by required sign; direction sign correct, hence line identity. Finite quarter-turn options α∈{0,π/2,π,3π/2}: odd n gives only0, even active all allow π, quarter-turn iff all n−2 divisible4. Nonswapped variant same because L symmetric.

Important: this only classifies equality where each resulting endpoint depends on a DIFFERENT single original endpoint (rectangular deck). It does not imply arbitrary pairs with same L coincide; tangent cos3 can have distinct pairs whose lines same but correspondence mixes both endpoints. Thus no misuse in global multibranch incidence.

## 4. Word reduction proof

Regular composition of strict partner involutions analytic locally; each branch derivative with respect to endpoint nonzero (orientation reversing from S_p,S_q), so compositions local diffeos with inverses whatever word order. Root derivative w.r.t shape not zero: in (2) row normal nonzero, S_q nonzero at compatible strict root; varying B changes partner across local endpoints. 

If generator Q occurs once, fix all other shape values and vary Q over 2D open. Its input p fixed by earlier composition and starting angle, pre-specified output q fixed by later composition inverse and required final rotation. Then Q compatible with fixed pair p,q for open shape set, impossible affine line. Even works for any prescribed map independent of Q, not only rotation.

If generator Q occurs twice, fix other metrics and vary starting angle and Q. Let p be endpoint entering first occurrence (after prefix word independent Q), q=Φ_Q(p). Open regular chart parametrization (starting p,Q)↔(p,q,t) where t along exact compatibility line L(p,q): use line equation solve one shape coordinate, implicit S_q nonzero, so independent open coords. Let intermediate subword A (nonempty, reduced, contains no Q by exactly twice) act on q to r=A(q). Required closure through suffix word and prefix inverse/fixed rotation determines s=F(p), the endpoint after second Q, independent of Q. For fixed p,q and other shapes, vary t freely, then both pairs (p,q) and (A(q),F(p)) compatible with same varying Q; two affine lines containing same open line segment must coincide. Thus deck theorem applies on open p,q, so A(q)=q+α, F(p)=p+α for α in finite group (1). In particular middle subword gives fixed rotation. As other shapes vary in connected open parameter neighborhood, α discrete and A analytic, so α locally constant, independent of all its own metric shape variables. Prefix/suffix may share those variables but A still rotation on open projection; no need independent subgroup relation. If any odd higher harmonic, α=0 identity. 
Choose shortest nonempty reduced word producing any fixed angular rotation in open independent metric variables. No singleton by first argument. If double occurrence, yields strictly shorter nonempty reduced rotation word A, contradiction. Odd length impossible since orientation reversing composition cannot equal orientation-preserving rotation. Therefore minimal word every generator occurs ≥3, even length; length2-4 impossible, minimum candidate length6 (AB)^3. More generally recursively eliminate words with singleton or with double-count generator whose intervening word eliminated (finite syntactic exclusion). This excludes four-reflection conic commutation word (r_1 r_2 r_3 r_4 r_2 r_1 r_4 r_3) (commutator of products, each occurs twice, middle e.g. between r2 repetitions has singleton r3/r4) and analogous independent product rotation relations for tangent nonconformal g.

No statement that the remaining words all free; higher repeated generators may have analytic periodic identities requiring further geometry. Proof uses circle tangent line directions/Fourier intercept, not arbitrary positive-e nonconic ellipse curvature, so full conjecture remains ambitious. This is genuine partial validation/falsifiable deck classification.
