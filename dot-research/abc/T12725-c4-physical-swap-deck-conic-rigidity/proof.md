# Complete physical separated-coordinate deck rigidity: swapped companion forces ellipse

## Theorem

Let γ be a closed real-analytic strictly convex plane oval of positive curvature, NOT an affine ellipse/conic. For exact SPD compatibility lines L(p,q) and analytic local boundary diffeomorphisms A(q),F(p) on independent endpoint arcs, if
  L(A(q),F(p))=L(p,q)
on an open product, then the chord-preserving alternative must hold. The two maps are restrictions of the same identity or (only for centrally symmetric body) central involution. In particular there is NO separated-coordinate CHORD-COMPANION SWAP deck on a nonconic analytic strictly convex oval.

Combining previous chord-preserving theorem with this new swapped impossibility yields COMPLETE physical separated-coordinate deck classification, the actual positive-e counterpart of tangent Fourier deck rigidity. Consequence for independent metric partner words: generator occurring once rules out open fixed map independent of metrics; generator occurring exactly twice forces its intervening nonempty reduced subword to implement identity or fixed central symmetry on open parameters. Thus shortest nonempty reduced word inducing open identity or central involution must contain EVERY occurring generator at least three times (even length). For noncentral oval (e.g. actual odd cos3 radial germ) intervening subword must identity. Full free-word conjecture still open for longer repeated words e.g. (AB)^3.

New proof of swap exclusion: local separated maps extend analytically around entire oval from line intersections of companion directions; symmetry under endpoint exchange yields midpoint/difference rigidity with alternatives equal maps or centrally opposite maps. Diagonal companion direction encodes derivative of curvature radius. In both alternatives, swapping forces radial direction equals that curvature-dependent vector, equivalent h³(h+h'') constant, Pinney equation exactly ellipse. Thus swap leads unexpected affine-differential conic rigidity.

Dependencies: c4_physical_parallel_chord_deck_rigidity_final (compatibility factors and chord-preserving theorem).

## 1. Companion-direction formula and global analytic extension of a local swap deck

Let X(p)=x(p) analytic periodic parametrization of γ, nonvanishing derivative (can later use outward normal angle). For distinct p,q, c=X(q)−X(p), u=X'(p), v=X'(q). Previous exact linear constraint tensor Q(c,w)=0 with projective companion
 W(p,q)=det(c,v)u+det(c,u)v, 
parallel w (nonzero for separated endpoints since tangents not chord-parallel). W analytic on entire torus including zero at diagonal, and antisymmetric W(q,p)=−W(p,q). Those facts follow directly; parameter derivative scaling only nonzero scalar product, projective direction independent.

Write Y(q)=X(A(q)), Z(p)=X(F(p)) local analytic map images on oval, initial derivatives nonzero. If swap deck, transformed chord Y(q)−Z(p) parallel W(p,q). Their transformed companion, given tangents Z'(p),Y'(q) in this chart, parallel original chord. Thus analytic identities locally:
 det(Y(q)−Z(p),W(p,q))=0,                                (1)
 det(W_YZ(p,q),X(q)−X(p))=0,
 W_YZ=det(Y(q)−Z(p),Y'(q)) Z'(p)
       +det(Y(q)−Z(p),Z'(p)) Y'(q).                      (2)
Exactly follows from compatibility tensor unordered factor pair swapped and nonzero tangents; derivative factors multiply W_YZ scalar.

We FIRST extend Y,Z to global analytic maps into SAME boundary. Choose initial p0 and two q0,q1 in q arc with Y(q0),Y(q1),Z(p0) distinct (local Y arc nonconstant; compatibility pair distinct). Strict convexity ⇒ noncollinear. By (1), W(p0,q0),W(p0,q1) not parallel. Then throughout initial p neighborhood, Z(p) intersection of lines through fixed Y(q0),Y(q1) parallel W(p,q0),W(p,q1). Explicit
 Z(p)=Y(q0)+ W(p,q0) det(Y(q1)−Y(q0),W(p,q1)) / det(W(p,q0),W(p,q1)).   (3)
Denominator nonidentically zero analytic periodic function of p, finitely many zeros on compact circle. Rational quotient of analytic functions gives real-meromorphic periodic extension, initially maps open arc to oval. Show all real singularities removable and image remains boundary:
Follow real parameter along circle from initial p interval. Until first potential obstruction quotient analytic and membership in oval continues: if endpoint approached has finite value on boundary, local real-analytic defining function for smooth analytic embedded oval composed with Z vanishes approaching interval, hence identically zero in neighborhood by identity theorem. If denominator zero at endpoint, Z approaching through valid interval stays bounded since oval compact; finite-order analytic ratio can have no pole while bounded one-sided, therefore removable analytic continuation. Limit on boundary by closedness; same defining-function argument extends membership through zero. Iterate finitely many denominator zeros around circle (or open/closed maximal interval argument). Thus global analytic periodic Z, nonconstant by original arc. Similarly choose p0,p1 on original arc (distinct Z values; noncollinear with Y(q0)) to solve Y using lines and extend globally. This does NOT posit analytic parameter functions A,F globally diffeo; only images global analytic nonconstant into oval, sufficient. Local derivatives may vanish at isolated points.
Now (1),(2) are analytic identities on connected full angular torus and hold open initially, hence hold globally. Even at transformed tangent derivative zeros or endpoints coinciding, identities as written analytic; use nearby regular and limiting directions later.

## 2. Symmetry forces equal or centrally opposite image maps (unless conic)

By antisymmetry of W and nonzero W for p≠q, both Y(q)−Z(p) and Y(p)−Z(q) parallel same direction for all p≠q, hence their determinant zero everywhere. Write
 U(t)=(Y(t)+Z(t))/2, V(t)=(Y(t)−Z(t))/2.
Expanding determinant yields
 det(U(q)−U(p), V(q)+V(p))=0 for all p,q.                (4)
Classify.

If U' spans R², differentiate (4) once p and once q:
 det(U'(q),V'(p))−det(U'(p),V'(q))=0,
equivalently det(V'(q),U'(p))=−det(U'(q),V'(p)).
Choose two independent U'(p) to solve constant linear map M with V'(q)=M U'(q). For all p then adjugate relation det(Ma,b)=det(a,adj(M)b) implies (adj M+M)U'(p)=0, thus tr M=0. Integrate V=M U+v. Substitute into (4); mixed terms cancel because tr M=0 ⇒ det(a,Mb)=det(b,Ma). Hence
 P(U(q))=P(U(p)),   P(x)=det(x,Mx)+2det(x,v).              (5)
If P nonconstant polynomial, U lies in quadratic level conic (possibly degenerate). Y=(I+M)U+v belongs affine image of this conic. I+M must invertible (else Y lies line/point, impossible original nonconstant boundary arc). Therefore Y initial open arc on original boundary lies in nontrivial quadratic equation; analyticity extends to whole oval, implies ellipse/conic, contradiction. If P constant polynomial, det(x,Mx)≡0 ⇒ M scalar I, trace0⇒M=0; linear det(x,v)≡0 ⇒v=0, so V=0 and Y=Z. 
If U' span dimension1, nonconstant U lies on affine line with direction d. From (4), det(d,V(q)+V(p))=0 whenever U(p)≠U(q). Nonconstant analytic scalar U coordinate takes at least3 values; using triples of distinct values yields det(d,V(t))=0 for each t (choose two others distinct). Then V parallel d, so Y,Z lie same affine line, again impossible. 
If U constant o, then Z(t)=2o−Y(t). Since both image curves contain nonempty open arcs of oval related by reflection about o, analytic support-function continuation as previous chord-preserving homothety proof gives K centrally symmetric about o.
Thus for NONCONIC: either (I) Y=Z globally, or (II) U constant and Y,Z centrally opposite, with center o of body. We now rule out BOTH under true swap (2), using diagonal limit.

## 3. Exact diagonal companion direction and curvature notation

Use arclength s locally, T unit tangent (CCW), inward unit normal N, positive curvature κ, T'=κ N, N'=−κ T. Set q=p+ε in arclength. Expand:
 c=εT+(ε²/2)κN+(ε³/6)(κ'_s N−κ² T)+O(ε⁴),
 u=T,
 v=T+εκN+(ε²/2)(κ'_s N−κ² T)+O(ε³).
Hence
 det(c,v)=ε²κ/2+ε³κ'_s/3+O(ε⁴),
 det(c,u)=−ε²κ/2−ε³κ'_s/6+O(ε⁴).
Companion numerator
 W(p,p+ε)=ε³[(κ'_s/6)T−(κ²/2)N]+O(ε⁴).
Thus projective limit is
 w0=κ'_s T−3κ² N  (nonzero since κ>0).                    (6)
Invariant under smooth nonzero reparametrization, since original W scales by product of endpoint speeds; limit projective. 

Parametrize oval by outward normal angle θ, analytic global diffeomorphism positive curvature. Write n=(cosθ,sinθ)=−N, T=Jn, curvature radius ρ(θ)>0, X'(θ)=ρ T, κ=1/ρ, κ'_s=−ρ'/ρ³. From (6),
 w0(θ) ∥ 3ρ(θ)n(θ)−ρ'(θ)T(θ),
angle θ+δ(θ) with δ(θ)=arctan(−ρ'/[3ρ])∈(−π/2,π/2), continuous analytic periodic. All angle parallel statements modπ.

## 4. Case I: Y=Z forces central symmetry and radial companion

Since Y=Z nonconstant analytic boundary map, write Θ(θ) outward normal angle of Y(θ), a continuous circle map with real lift. At noncritical θ (derivative of Y nonzero, omitted isolated by analyticity), as q→p transformed chord Y(q)−Y(p) direction tends tangent at Y; transformed companion direction tends w0 at Y by reparametrization. Equations (1),(2) in limits give
 tangent(Y(θ)) ∥ w0(θ),
 w0(Y(θ)) ∥ tangent(X(θ)).
Extend to all θ by continuity tangent/normal/w0, not assume Y globally diffeo initially. In angles:
 Θ(θ)+π/2 ≡ θ+δ(θ) modπ,
 Θ(θ)+δ(Θ(θ)) ≡ θ+π/2 modπ.
Choose continuous lift on R; first yields exact Θ(θ)=θ+δ(θ)−π/2+kπ with one fixed integer k. Second then gives δ(θ)+δ(Θ(θ))≡0 modπ; range sum (−π,π) forces exactly0. Hence
 Θ(Θ(θ))=θ−π+2kπ,
i.e. Θ²=normal-antipodal shift θ+π mod2π. In particular map is diffeo (its square diffeo; derivatives nonzero), degree1. Applying δ∘Θ=−δ twice gives δ(θ+π)=δ(θ). Then (logρ)'=−3tanδ is π-periodic; logρ(θ+π)−logρ(θ) constant, twice zero by 2π periodicity, so ρ π-periodic. Thus derivative of X(θ)+X(θ+π) equals ρT+ρ(θ+π)(−T)=0, so body centrally symmetric. Translate center to origin, X(θ+π)=−X(θ). Since Θ commutes with its square shiftπ, Θ(θ+π)=Θ(θ)+π mod2π, hence Y(θ+π)=−Y(θ).
Now evaluate (1) at original antipodal pair θ,θ+π. Its chord radial, tangents opposite. From W formula companion direction is tangent at X(θ) (nonzero radial-tangent det since center interior). Transformed chord Y(θ+π)−Y(θ)=−2Y(θ) radial. Swap gives radial Y(θ) ∥ tangent X(θ). Apply same at Θ(θ), use Θ² central: radial Y(Θθ)=−X(θ) ∥ tangent at X(Θθ)=Y(θ). Combining earlier tangent Y(θ)∥w0(Xθ) yields
 X(θ) radial ∥ w0(θ) for all θ.                          (7)

## 5. Case II: U constant also forces radial companion

Body central with center o=0 after translation. Z(θ)=−Y(θ). At p=q transformed chord Y−Z=2Y nonzero radial. For regular derivative Y', transformed companion W_YZ at p=q tangential at Y: use Z'=−Y' so W_YZ=−2 det(2Y,Y')Y', nonzero because center interior, radial not tangential, Y' nonzero. Take q→p in identity (2) dividing original chord by its parameter difference; gives tangent Y(θ)∥tangent X(θ) (extend isolated criticals by continuity). On strictly convex centrally symmetric oval, points with parallel tangents are precisely same normal-angle point or normal-antipodal point = central opposite. Thus Y(θ)=X(θ) or −X(θ), choice continuous hence fixed globally (these never equal). Swap chord identity (1) taking q→p, divide W by its cubic parameter zero and use (6): radial Y(θ)∥w0(θ). Since Y=±X, again (7).

## 6. Radial companion is EXACT conic differential equation

With central origin interior, support function h(θ)=X(θ)·n(θ)>0 analytic. Standard differentiation in normal angle gives X=h n+h' T (since h'=X·T), X'=ρT with ρ=h+h''. Relation (7) using (6):
 det(h n+h' T, 3ρ n−ρ' T)=−h ρ'−3h'ρ=0.
Thus (h³ρ)'=0, h³(h+h'')=C>0 constant. This is Pinney-type support equation, solve explicitly:
 h''+h=C h^(−3);
 multiply by 2h': E=h'^2+h²+C h^(−2) constant.
 y=h² gives y''=2h'^2+2h h''=2E−4h² ⇒ y''+4y=2E.
 Therefore
 h(θ)^2=E/2+A cos2θ+B sin2θ.
Positive for all θ, so this is positive definite quadratic form in unit outward normal n: h²=n^T M n, M SPD. The support function h=√(n^TM n) is exactly centered ellipse support (linear transform of unit disk by M^{1/2}); convex body uniquely determined by support function. Hence oval ellipse, contrary to assumed nonconic. Both Case I/II impossible. Complete swapped-deck contradiction.

## 7. Consequences for metric word rigidity and exact scope

Previous compatibility tensor factorization says any separated line deck either preserves chord or swaps companion on open connected local chart (directions distinct); swapped now impossible on analytic nonconic. Chord-preserving theorem gives only identity or central symmetry (geometric action on boundary; in central normal-angle parameter shiftπ). Thus full classification of analytic separated deck maps in genuine physical conic restriction geometry, not just tangent. (Conversely simultaneous central inversion preserves compatibility lines if body centrally symmetric, since both tangents/chord reverse and quadratic shape constraint unchanged.)

Take open word relation in independently variable SPD shapes, generator appearing exactly twice: choose start after prefix, varying first endpoint p and shape Q gives first partner q plus 1D position along exact compatibility line as independent coords (nonzero root shape derivative), then vary metric along line at fixed p,q. Intermediate word A(q) and required output F(p) fixed, line coincidence. Complete deck theorem forces A,F both identity or central symmetry. Hence intervening nonempty reduced word A implements that same fixed symmetry on open independent parameters (central choice discrete by body, analytic continuity). Any generator appearing once impossible as one fixed pair would need open 2D metric. Thus shortest nonempty reduced word realizing identity or central involution must each occurring generator ≥3, even length (central map orientation preserving). For noncentral body central alternative absent. Recursive elimination of singleton and double-count subwords extends tangent obstruction. Full conjecture for all words remains unproved (ABABAB earliest remaining repeated-word case). 
Uniform deck classification may help ghost split analysis but does not itself solve alternating 6-cycle or all conditional structural identities. It does prove nonconic rigidity in the genuine physical setting via analytic continuation, projective line factorization, and a centro-affine support equation, with no small-e restriction.
