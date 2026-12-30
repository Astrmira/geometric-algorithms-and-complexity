# Integral orthogonal lattice glue: discriminant anti-isometry across a cut and effective residue counting

2026-12-28. Pure lattice algebra. Classical discriminant-group isotropic-overlattice and anti-isometry gluing theory is known; we give exact proofs and a measured local-menu/interface application. B4 confirmed its earlier affine-coset residue marginals/CE theorem did not include orthogonal discriminant gluing. Credit that and earlier finite group DP for the counting mechanism; distinct new emphasis here is the intrinsic discriminant cut, primary/rank/order bounds and verified algebraic acquisition. No universal favorable glue size or solver claim.

## 1. Integral overlattices and perfect discriminant pairing

Let L be a full positive definite integral lattice with bilinear pairing <,> integer on L×L (not necessarily even), inside its rational span V. Its dual L^vee={x∈V:<x,L>⊂Z}. The discriminant group D=L^vee/L is finite, with canonical pairing
 b:D×D→Q/Z,     b(x+L,y+L)=<x,y> mod Z.
This is well defined because x,y in dual, and perfect: annihilating all L^vee means x∈(L^vee)^vee=L, the kernel zero; a finite abelian group and its Q/Z character group have equal order. In an integer lattice basis with integral SPD Gram C, identify D with Z^d/C Z^d via dual coordinate C^{-1}z, and b(z,w)=z^T C^{-1}w mod Z. In particular |D|=det C.

For an integral finite-index overlattice L⊂M, integrality gives M⊂L^vee. Let A=M/L≤D. Because M integral, b(A,A)=0 (isotropic subgroup for the bilinear discriminant form). Conversely the full preimage in L^vee of any such isotropic subgroup is an integral overlattice. Its dual modulo L is A^perp, since pairing integrally with M is exactly annihilating its residue. Thus
 M^vee/L=A^perp,      D(M)=M^vee/M=A^perp/A.
The restricted quotient pairing is perfect since (A^perp)^perp=A. Consequently |D(M)|=|D|/|A|² and
 [M:L]=|A|,    [M:L]² divides det C,    [M:L]≤sqrt(det C).
The annihilator order formula follows from perfect pairing and restriction of finite-group characters onto a subgroup: any Q/Z character of a subgroup extends to whole finite group, by successively adjoining generators x of finite order modulo the subgroup, choosing a solution of n alpha=chi(nx) in divisible Q/Z and extending. If L is even, its additional quadratic discriminant q(x+L)=<x,x>/2 mod Z is well defined; the even-overlattice condition is q|A=0 (and then b(A,A)=0 by polarization). We use only bilinear integrality below.

All these are standard discriminant gluing facts, not a claimed new classification.

## 2. Orthogonal cut: intrinsic cross glue as graph of an anti-isometry

Suppose L=L_I⊕L_J orthogonal (for many summands choose any cut). Then D=D_I⊕D_J orthogonal. Define
 A_I=A∩D_I, A_J=A∩D_J,
 D'_I=A_I^perp/A_I within D_I,  D'_J=A_J^perp/A_J within D_J.
Both local subgroups isotropic; both reduced groups have perfect induced discriminant pairing. Each projection of A lies in A_I^perp or A_J^perp respectively because A is isotropic and contains those local subgroup elements. Reduce A in D'_I⊕D'_J. Its image G has kernel A_I⊕A_J, so intrinsically
 G ≅ A/(A_I⊕A_J).
The projection of this reduced image to either side is injective: if (x,y)∈A has x∈A_I, subtract its element (x,0)∈A, leaving (0,y)∈A, so y∈A_J. The reverse symmetric. Therefore the reduced image is precisely the graph of an isomorphism between subgroups G_I≤D'_I and G_J≤D'_J (the two projection images), identified with G. Isotropy becomes the exact anti-pairing relation
 b'_I(g_I,g'_I) = − b'_J(phi(g_I),phi(g'_I)) mod Z.
Restricted forms on these subgroups need not themselves be nondegenerate, so anti-isometry here refers precisely to preservation with opposite sign of their restricted pairings.

Conversely, given local isotropic A_I,A_J and such a subgroup isomorphism graph satisfying the displayed relation, take its full preimage in A_I^perp⊕A_J^perp. The result is isotropic, with those same side intersections (by graph injectivity), hence gives an integral overlattice as in §1. This is an exact classical cut-gluing description, not a generic favorable decomposition claim.

If M is unimodular, A=A^perp and the cross graph is stronger: it identifies the ENTIRE reduced discriminant groups. Indeed
 |G|²=|A|²/(|A_I|²|A_J|²)=|D'_I| |D'_J|,
while |G|≤min(|D'_I|,|D'_J|). Thus both inequalities are equalities, G_I=D'_I and G_J=D'_J, and the graph anti-isometry is on their full perfect forms. Conversely a full anti-isometry yields that cardinality and unimodularity. Without unimodularity, graph subgroups can be proper.

## 3. Primary order and generator-rank bounds

Every finite discriminant group decomposes into its primary subgroups. Distinct prime parts are automatically pairing-orthogonal: their pair value is killed by two coprime orders and hence zero. All subgroups and the above isomorphism respect the primary decomposition. Write D'_{I,p}, D'_{J,p}, G_p for p-parts. Since G embeds injectively on both sides,
 |G_p|≤min(|D'_{I,p}|,|D'_{J,p}|),
 μ_p(G)≤min(μ_p(D'_I),μ_p(D'_J)),
 exp(G_p) divides both corresponding exponents.
Here μ_p is the minimum number of generators of the p-primary group; subgroup generator-rank monotonicity follows because H[p] embeds ambient p-torsion and the dimension of p-torsion of a finite abelian p-group equals its minimum number of generators. In particular the total cross index |G|≤min(|D'_I|,|D'_J|). In an elementary p-primary case, with dim D_{I,p}=d_I, dim A_{I,p}=a_I, perfect pairing gives dim D'_{I,p}=d_I−2a_I, likewise on J. Thus cross p-rank at most min(d_I−2a_I,d_J−2a_J), with equality on both sides in the unimodular full-graph case. No generic small rank follows.

These exact dimensions, subgroups and quotient presentations are mechanically acquired without enumerating huge discriminant groups: use actual integer Gram bases C_i, Smith presentations Z^d/C_i Z^d, and express a basis of M as rational coordinates relative to L. Since M⊂L^vee, multiplying these coordinate columns by C gives integer dual residue generators of A. Subgroup sums/intersections, projections, annihilators (pairing congruences) and quotient invariant factors reduce to finite integer matrix normal forms. Pairing values rational mod Z. The output order may be exponentially large but encoded group and basis sizes polynomial under standard exact integer arithmetic; enumeration of all elements is not presumed cheap.

## 4. Exact local residue interface and counting

Take any finite local menus of actual p_i∈L_i^vee (for example true binary local readouts), possibly with distinct choices sharing one residue, retain their multiplicities. For a cut I,J, first require a side's combined residue d_I annihilate A_I, and d_J annihilate A_J; failure cannot be repaired across the cut. Write their reduced residues in D'_I,D'_J. A remaining global tuple lies in M^vee iff on every graph element g∈G,
 b'_I(d'_I,g_I)+b'_J(d'_J,g_J)=0 mod Z.
Thus the exact cross interface is the character in G^*=Hom(G,Q/Z) contributed from each side, with opposite matching condition. The character maps from either entire reduced discriminant group onto G^* are surjective by perfect pairing and finite character extension, although actual finite menus may access only a small subset. This is an intrinsic algebraic interface after local integrality, not an assumed arbitrary small quotient. More generally without a cut, every local residue contributes a character of A, and total compatibility is precisely sum zero in A^*.

For effective menu-state size, work in that finite character group K (G^* or A^*). For each nonempty actual finite menu take one baseline character c_i and let H≤K be the subgroup generated by all differences chi−c_i across those menus. Then required total shifted character is −Σ_i c_i; if not in H there is no compatible local choice. When K=G^*, this H is the annihilator of the observable-invisible subgroup
 G0={g∈G : (chi−c_i)(g)=0 for EVERY actual menu difference};
indeed finite perfect evaluation pairing gives double annihilator. Thus H≅(G/G0)^*, and similarly for A instead. This quotient is acquired from actual menu differences by finite group Smith arithmetic, not guessed from rank alone.

Use standard finite-abelian convolution DP on H: start count one at zero, for each menu add each shifted character with its actual number of local choices, combining equal sum states. The entry at target −Σ c_i counts exactly compatible tuples of local choices. Empty menus give zero immediately. Runtime polynomial encoded arithmetic times |H|Σ menu sizes; count bit length bounded by total encoded menu count bits. This uses the established generic residue-count method; the new algebraic part is discriminant interface and its intrinsic side/cut/primary bounds. If each menu itself is a product of its primary residue choices WITH multiplicities factoring accordingly, the convolution splits into primary DPs and counts multiply; without that verified product, correlated local primary choices must stay joint (e.g. a menu {(0,0),(1,1)} in Z/2⊕Z/3 is not the product of its projections).

Let e_p=log_p exp(H_p) and r_p=μ_p(H), computable. Then |H|≤∏_p p^{e_p r_p}; alternatively |H|≤exp(H)^μ(H) for μ(H)=max_p r_p. Thus small EFFECTIVE order, or measured sum Σ_p e_p r_p log p=O(log input size), gives polynomial enumeration/counting time, quasipolynomial for a squared-log bound. Prime factors may also be supplied or acquired with verified integer arithmetic; the full group Smith presentation and order-based DP do not require generic polynomial integer factorization. No favorable effective group-size theorem asserted.

## 5. Single-generator integral glue can have exponentially many Boolean residue sums

Let m≥1, Q=2^m, and take m orthogonal rank-one integral lattice summands L_i=Z e_i with <e_i,e_i>=Q². Then D_i=Z/Q² in dual coefficient coordinates. Let A be the cyclic subgroup of their direct sum generated by the residue vector
 a_i=Q·2^{i−1} mod Q²,  i=1,…,m.
It has order Q (first coordinate). Its self-pairing is Σ_i 4^{i−1}, integer, so A is isotropic and defines an actual integral overlattice M by preimage (generated by L and Σ_i 2^{i−1}e_i/Q). Its glue rank is ONE. In each local dual use the two actual choices 0 and e_i/Q², which give true local normal evaluation 0 or1 on e_i. Pairing with the generator of A gives character contribution respectively 0 or 2^{i−1}/Q mod1. Thus the 2^m tuples have all Q=2^m distinct character sums (binary expansion), and effective H=A^* has order Q though μ(H)=1. The Gram entries, glue generator and menus are all polynomial-size binary encodings. This is a precise limitation of a naive finite-state residue DP based ONLY on generator rank: its number of possible states can be exponential. This specific count is easy by binary arithmetic, so it is NOT a general counting hardness or lower bound on every algorithm.

All results are classical lattice pairing structure and measured finite local-menu compatibility, with no generic small glue, favorable decomposition, or unrestricted solver complexity claim.
