# Full Betti polynomial of first projective closed Čech metric threshold; non-wedge Cayley phenomenon

Status: analytic consequences of the exact Jordan homotopy pushout, internal proof audit passed. Independent refinement, not new all-radii claim and not H(16,3).

## Statement

Let P=FP^n (F=R,C,H, n≥1), normalize diameter π/2, and use actual closed balls of radius π/4. Let X be either finite-support or completed metric Čech thickening at this endpoint, and G=Gr₂(F^(n+1)). Set d=dim_R F, a=d+1, v=a(a+1)/2−1 and s=a+v−1=d(d+5)/2. Write P_G(t)=Σ dim H^i(G;F₂)t^i.

Then the EXACT mod-2 Poincaré polynomial is
      P_X(t)=1+t^a(1+t^(v−1))P_G(t)−Σ_(i=1)^n t^(id+1).       (1)
For F=C,H all integral cohomology is free abelian and this is also the integral rank polynomial. For n=1 it reduces to 1+t^s, as the exact sphere theorem requires. The expression determines the entire Betti sequence via the classical Grassmannian Schubert polynomial (sum over partitions in a 2×(n−1) rectangle, weighting each box by degree d); no assertion of integral torsionfreeness for F=R is made.

For the Cayley plane P=OP², the exact reduced integral and mod-2 groups are one-dimensional in degrees
          25, 52, 60, 68,
and zero otherwise. In particular X is 24-connected and has homotopy dimension 68. Its positive-degree cohomology products are all zero, but its Steenrod algebra has nonzero operations
          Sq⁸:H⁶⁰(X;F₂)→H⁶⁸(X;F₂),
          Sq¹⁶:H⁵²(X;F₂)→H⁶⁸(X;F₂).
Hence it is not homotopy equivalent to a wedge of spheres, despite the very sparse cohomology. This sharply distinguishes the exceptional projective critical space from the ordinary rank-two sphere endpoint.

## 1. A Thom-space cofiber from the previous exact pushout

Use prior theorem T15950 (Jordan first-threshold theorem): with proper rank-two support base G, U the real traceless rank-(d+1) Peirce bundle, V=Sym₀(U), F=S(U), Y=S(U⊕V), the endpoint is the homotopy pushout P←F→Y. Here f:F→P selects its positive eigenspace point, and F→Y is standard summand inclusion. Denote one actual model by X'=P∪_F Y (ordinary pushout). The second map is a cofibration (closed smooth sphere subbundle), so this actual pushout is homotopy equivalent to the homotopy pushout and P→X' is a cofibration. We speak of X' in relative pairs below; no claim that actual original Wasserstein Dirac subspace is literally this CW model is needed.

Let B=S(V) with projection π:B→G. The quotient Y/F is exactly the Thom space of π^*U over B. Explicitly the unit disk bundle D(π^*U) has points (e,v₀,u), v₀∈S(V_e), ||u||≤1, and maps to Y by (u, sqrt(1−||u||²)v₀). Its sphere boundary maps into F, and on the open disk bundle it is a homeomorphism onto Y\F. After collapsing the entire sphere boundary to a point this is a continuous bijection between compact Hausdorff quotients, hence a homeomorphism. Thus
     X'/P=Y/F=Thom(π^*U).                                   (2)
Relative cohomology by the Thom isomorphism is
     H^j(X',P;A) ≅ H^(j−a)(B;A) · T_U                       (3)
over F₂, and over Z whenever U is orientable.

We need the connecting map δ_X:H^j(P)→H^(j+1)(X',P). The pushout pairs give it as f^* into H^j(F) followed by δ_Y of (Y,F). The disk bundle coordinates above give an actual map of pairs (D(π^*U),S(π^*U))→(Y,F), inducing the cofiber homeomorphism (2). On the sphere bundle boundary its map to F is the pullback projection of F along π. By naturality of connecting homomorphisms and Thom classes, δ_Y equals, under (3), the pullback along π of the original sphere Gysin pushforward p_!:H^j(F)→H^(j−(a−1))(G), where p:F=S(U)→G. Thus
      δ_X(α) = π^*(p_! f^*α) · T_U.                        (4)
Orientation convention on each bundle and Thom class may change signs over Z, never any asserted rank or exact unit magnitude.

## 2. Standard projective flags, vanishing Euler class, and formula (1)

For associative F, the flag F consists of a 2-dimensional F-plane and one line L in it. The tangent bundle U is not invoked: it is the real traceless F-Hermitian endomorphism bundle, rank a; its sphere is exactly this projective-line flag by Bloch coordinates. Write x=f^*ξ for the tautological generator ξ∈H^d(P;F₂), corresponding to w₁ of the real tautological line, c₁ of the complex one mod2, or c₂ of the quaternionic line as a complex rank2 bundle mod2. Its restriction to each projective-line fiber S^d is its generator. In the complex/quaternionic cases the analogous integral generators also restrict to integral generators (orient each fiber accordingly).

Leray–Hirsch for this sphere bundle gives H*(F) free as H*(G)-module on 1,x, hence p^* injective. The class relation is
      x²−c₁^F(E)x+c₂^F(E)=0,
with signs interpreted mod2 as plus; E the tautological rank2 F-bundle on G, c_i^F the usual degree id field characteristic classes (Stiefel–Whitney, Chern, even Chern for quaternionic). Indeed pull E back to F, where it splits orthogonally as the tautological line L and the second line L'. The multiplicative characteristic polynomial has roots x and the characteristic class of L'. This yields the displayed equation. In quaternionic case use underlying complex bundle of rank4, whose two H-line summands have only c₂ in positive degree; its even Chern classes give this relation with degrees4,8.

The fiber pushforward p_! integrates x to 1 and 1 to 0. By the relation and projection formula, p_!(x^i) for i≥1 equals the signed complete symmetric (equivalently Segre, up to the usual sign convention) class in degree (i−1)d of E. More explicitly recurrence g₀=1, g₁=c₁^F(E), g_j=c₁^F(E)g_(j−1)−c₂^F(E)g_(j−2). This class is nonzero for 1≤i≤n: restrict to the sub-Grassmannian of 2-planes containing a fixed F-line. It is FP^(n−1), and E splits as one trivial fixed line plus a tautological variable line in its orthogonal complement. Then g_(i−1) restricts to the (i−1)-th power of that line's generator, nonzero, and a primitive element of the integral group. This also proves each g_(i−1) primitive in H*(G;Z) in the torsion-free complex/quaternionic cases. Classical P-cohomology ring has ξ^(n+1)=0, every ξ^i, 0≤i≤n, a generator in its degree.

The sphere bundle B=S(V) has zero Euler class for all these cases over F₂ and for F=C,H over Z. Reason: pulling V back to F=S(U) produces a nowhere-zero actual section x₀⊗x₀−Id/a, where x₀ is the tautological unit real U-vector. It is symmetric traceless nonzero because a>1. Its Euler class therefore vanishes; injectivity p^* from Leray–Hirsch shows original Euler class zero. Integral orientations hold since complex and quaternionic Grassmannians are simply connected, so U,V and base orientable. Thus sphere-bundle Gysin exact sequence gives, additively,
      H*(B;A) ≅ H*(G;A) ⊕ H^(*−(v−1))(G;A).
For F₂ these are vector spaces and split additively; for Z in C/H classical Grassmannian Schubert cells have even dimensions and torsionfree cohomology, so all groups in the short exact sequences are free, likewise split. Also π^* injective, and for integral coefficients its image is primitive. (No canonical global ring splitting is claimed.)

By (4) δ_X is injective on all positive-degree H*(P), with one primitive image in relative degree id+1 for each i=1,...,n. At degree zero δ_X=0. The long exact sequence then says every positive-degree class of X' comes from relative cohomology, with quotient by exactly these images. Formula (1) follows from (3) and the above additive ranks. Free integral groups follow because there is at most one such image per degree and it is primitive (also after π^*). This proves full associative scope.

## 3. Cayley flag pushforward integrally, without assuming associative bundle theory

Here G=P=OP² via complementary idempotent b=1−e, F=S(U) consists of a point p orthogonal to b (Peirce rank-one). It is the ordered orthogonal pair space. We use the standard OP² integral cohomology ring Z[y]/(y³), |y|=8, and the fact that a projective line OP¹ embedded as fixed-coordinate rank2 Peirce block is the 8-skeleton. Direct source: M. Lackmann, The octonionic projective plane, arXiv:1909.07047 §§3.3,4, Thm4.2, PDF pp.6–7, https://arxiv.org/pdf/1909.07047; it constructs the 0,8,16-cell CW structure and computes Hopf invariant ±1 via Poincaré duality. Transitivity of the compact Jordan automorphism group makes the same restriction assertion true on every rank2 Peirce line.

Fix one generator ξ of H⁸(OP²;Z), let x,y∈H⁸(F;Z) be its pullback from p,b respectively. Its restriction x to every S⁸ fiber of b-projection is a generator, so orient that fiber with ∫x=1. Leray–Hirsch gives H*(F;Z) free over H*(G;Z) on 1,x with x³=y³=0. In particular H⁸ has basis x,y and H²⁴ has generator xy². Consider the third orthogonal primitive c=1−p−b, and z its pullback ξ. On each fiber with b fixed the map p→c is antipodal on the rank2 Bloch S⁸, hence degree (−1)^9=−1, so z=−x+βy. By the symmetry exchanging p and b (an ordered-pair involution), independent x,y and invariant z imply β=−1. Thus z=−x−y integrally. Cubing gives 0=z³=−3(x²y+xy²), so torsionfree H²⁴ implies x²y=−xy². Since H¹⁶ free on xy,y², writing x²=αxy+βy² and multiplying by y yields α=−1. Exchange of p,b then gives β=−1 as well: x²+xy=βy², y²+xy=βx²; subtract to get (1+β)(x²−y²)=0. The class x²−y²≠0 because its xy coefficient is −1. Therefore
               x²+xy+y²=0,  p_!x=1, p_!x²=−y.               (5)
No quaternionic or octonionic multiplication of cohomology is presumed; these are ordinary cup products on the flag. This is sufficient to compute both connecting maps in positive P-degrees.

The base is simply connected, so U,V orientable, and the same nonzero section of pullback V plus Leray–Hirsch method proves e(V)=0. Here a=9,v=44, B sphere fiber dimension43; H*(B;Z) additive Z in degrees 0,8,16,43,51,59. By (3), relative cohomology degrees 9,17,25,52,60,68, each Z. By (4) and (5), H⁸(P)→H⁹ relative and H¹⁶(P)→H¹⁷ relative are isomorphisms. This yields exactly the four asserted positive cohomology groups, no torsion. Same over F₂. Since actual CW model X' is simply connected (Y sphere bundle with simply connected base and sphere, F and P connected and P simply connected; use van Kampen on the double mapping cylinder), integral UCT and Hurewicz imply 24-connectivity. Specifically finite CW homology groups are finitely generated, reduced cohomology vanishes below25 and H²⁵ is free, so UCT gives no hidden lower-degree torsion (any torsion in H₂₄ would inject as Ext into H²⁵); induction gives H_i=0 for 1≤i≤24. If there were a first nonzero π_i with i≤24, Hurewicz identifies it with H_i=0, contradiction. H²⁵=Z guarantees nonzero degree25, so exactly 24-connected. Top degree68 nonzero proves sharp homotopy dimension using the already-proved model dimension. Positive products vanish by degree: smallest positive degree25; 25+25=50 absent and all other sums≥77>68.

## 4. Exact Steenrod operations show the space is NOT a sphere wedge

Work over F₂ and write y for the mod-2 base generator degree8, with y²≠0. The bundle U has rank9, so possible nontrivial positive Stiefel–Whitney class only w₈(U). In the sphere/disk pair (D(U),S(U)), connecting δ sends x→T_U by p_!x=1. By (5), δ(x²)=y T_U mod2. Steenrod squares commute with the connecting homomorphism (they are stable operations on reduced/relative cohomology), and Sq⁸x=x² by instability. Thom identity says Sq⁸ T_U=w₈(U)T_U. Hence w(U)=1+y.

We compute w(V)=1+y for V=Sym₀(U) of rank44. Under mod-2 splitting principle choose formal Stiefel roots r₁,...,r₉ of U, with e₈(r)=y and other positive e_i=0 (and base truncation y³=0). Real symmetric square has split line summands L_i⊗L_j for i≤j, with roots r_i+r_j. The i=j summands have root0, and removing the trace trivial line does not change total Stiefel class. Thus
       w(V)=product_(i<j)(1+r_i+r_j).
This polynomial is symmetric, so its universal expression in elementary e_i can be specialized to e₈=y, e_i=0 otherwise. To evaluate that specialization exactly, before truncating work in F₂[b] and substitute multiset of nine roots (0,b,b,b,b,b,b,b,b); its elementary polynomial is t(t+b)^8=t^9+b^8 t, so exactly e₈=b^8, all others0. The product over pairs is (1+b)^8=1+b^8 (pairs of two b contribute 1). The polynomial map F₂[y]→F₂[b], y↦b^8, is injective. Therefore after original specialization indeed w(V)=1+y, in particular w₁₆(V)=0. This argument does not require actual cohomology roots to be equal or introduce a false geometric splitting; it is an identity in symmetric polynomials specialized to the known characteristic classes.

In B=S(V), choose its unique nonzero z∈H⁴³(B;F₂), fiber generator. Under the disk/sphere pair (D(V),S(V)) connecting map sends z→T_V. In degrees ≥43 that connecting map is an isomorphism to relative shifted base cohomology, since all base positive cohomology above16 vanishes. Thom identity and stability now give
       Sq(z)=z (1+y)
in the B cohomology ring (all possible positive squares land in the two upper dimensions 51,59; Sq⁸z=yz and Sq¹⁶z=0). We use y also for pullback along π, injective.

Relative cohomology of (X',P) is Thom of U over B. Let T be its degree9 Thom class. The upper positive classes H⁵²,H⁶⁰,H⁶⁸ are images of zT, yzT,y²zT respectively under the forgetful map H*(X',P)→H*(X'), which is an isomorphism in these degrees because P dimension16. Hence their operations can be computed in relative cohomology and passed to absolute by naturality. Cartan formula and Thom identity give
       Sq(zT)=zT (1+y)²=zT(1+y²).
Thus Sq¹⁶(zT)=y²zT≠0 (Sq⁸ here is zero). Also Sq(y)=y+y² by instability and possible degrees, so
       Sq(yzT)=zT(y+y²)(1+y²)=zT(y+y²)
since y³=0. It follows Sq⁸(yzT)=y²zT≠0. This proves the claimed operations.

In a wedge of spheres every positive-degree cohomology class is a sum of summand pullback generators, each of whose higher squares vanish by naturality and dimension. Our nonzero squares therefore rule out wedge-of-spheres homotopy type even though the ordinary positive-degree cup-product ring is square-zero.

## 5. Scope and possible next route

These are exact computations in the proven first closed metric models; no empirical enumeration or abstract Čech replacement. For OP² the proof uses conventional F₄ incidence only to get the projective-line fiber and complement frame; all operations otherwise follow from Thom/Gysin and a nine-root symmetric polynomial identity. More refined stable or unstable attaching maps, all-radii projective topology, and comparison with abstract Čech at all radii remain open here; a nontrivial Steenrod operation is not a full homotopy classification beyond the already exact pushout model.