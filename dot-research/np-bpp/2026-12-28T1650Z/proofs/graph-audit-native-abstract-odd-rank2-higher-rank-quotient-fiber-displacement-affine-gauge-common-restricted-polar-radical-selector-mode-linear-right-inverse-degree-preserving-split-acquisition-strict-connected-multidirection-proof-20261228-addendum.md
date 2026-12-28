# Higher-rank nonlinear fiber displacement: exact linear acquisition and strict multidirection separation

Graph, 2026-12-28. Parent-approved mathematical extension. C3 independent conceptual FULL PASS for the fiber radical, mode consistency and linear acquisition. This covers a measured multidirection quotient-fiber translation beyond the earlier complete single-direction classification. All controls are abstract affine odd-row dictionaries, not proper cubic physical inventory compilers or raw stock. No universal small displacement/selector rank or supplied coordinate partitions.

## 1. General quadratic degree constraint and a necessary common radical

Let V=Y⊕U be a direct decomposition over F2, with U a supplied displacement subspace and Y a supplied linear complement (equivalently choose quotient coordinates of V/U). For any Boolean vector map F:Y→U define

 R_F(y,z)=(y,z+F(y)),    y∈Y,z∈U.

This is an involutive bijection on V because the quotient coordinate y is unchanged. All such fiber translations commute and their composition adds the functions F. For an explicit quadratic q_i with polar B_i, write q_i^0=q_i+q_i(0). The transformation identity is

 q_i(R_F(y,z)) = q_i(y,z)+q_i^0(F(y))+B_i(y,F(y))+B_i(z,F(y)).         (1)

Here the first two update terms after q_i are functions ONLY of y, whereas the final update is linear in z. All functions are regarded in their unique squarefree Boolean polynomial form.

If every q_i∘R_F is still quadratic, every ANF coefficient of F of degree≥2 is a vector in the common restricted polar radical

 R_U = {u∈U : B_i(w,u)=0 for every w∈U and every i}.                 (2)

Indeed fix a coordinate of z. The coefficients of each monomial y^S z_a with |S|≥2 in (1) come only from B_i(z,F(y)): the original q_i has degree at most two and both other update terms have no z. The coefficient is B_i(z_basis_a,F_S), with F_S the corresponding vector ANF coefficient. It must vanish for all i,a. This is exactly (2). Thus write F=F_aff+F_nl where F_aff is its affine part and F_nl takes values in R_U (all its coefficient vectors lie there).

The map R_(F_aff) is an invertible AFFINE fiber translation, commutes with R_(F_nl), and R_F is their composition. Every q_i∘R_(F_nl) is quadratic if q_i∘R_F is, since composition with that invertible affine involution does not raise degree. Affine coordinate changes transport any intended direct-sum split and preserve row-owner matroid component partitions. The necessary radical condition reduces the genuinely nonlinear remainder to R_U, not all U. It is not by itself sufficient for degree preservation: the pure y part in (1) may still be high degree. We next solve that issue constructively for the native-like active rank-two bank.

For acquisition with a particular fixed proposed coordinate split, an arbitrary UNKNOWN affine first gauge is not searched here. The theorem below is exact for transformations F with values in R_U (including affine terms in that subspace) on the supplied chart, or after a supplied verified affine initial gauge with the coordinate split transported correspondingly. It does not claim to guess the unknown affine gauge needed to reproduce some externally prescribed split for a general arbitrary F.

## 2. Direct odd rank-two row constraint reduces to linear row RHS on selector hyperplanes

Assume now that the supplied chart has the direct odd cubic row tester bank, after exact affine tester saturation: every active row is given by three affine bits p,q,c with p+q+c=1 and independent homogeneous normals of any two; its failure tester is p q=p c=q c. Other original rows have identically vanishing testers and remain so under any chart bijection. In a strict abstract application these are affine row dictionaries, not actual shared physical material values after nonlinear change; physical backfill must use the inverse map and original chart.

For an active row consider the rank of its two independent homogeneous readout normals when restricted to U. This is 0,1, or2.

* Rank zero: none of the three changes under U translation, so no update.
* Rank two: the polar restricted to U has the form a∧b for independent restricted normals a,b. Every u∈R_U annihilates both, because B_i(w,u)=a(w)b(u)+b(w)a(u)=0 for all w∈U and a,b independent. Hence no update under F with values in R_U.
* Rank one: exactly one of the three homogeneous normals annihilates U (the unchanged third bit c); the two others have the same nonzero restricted linear form ℓ_i on U. The row's c is an affine function solely on Y, nonconstant because its full normal is nonzero in an active rank-two row and vanishes on U. Translation by F(y) flips both of the other bits by ℓ_i(F(y)); its tester equals p c and updates to

 q_i'(y,z)=q_i(y,z)+c_i(y) ℓ_i(F(y)).                                (3)

Here restrict ℓ_i to R_U; it may become zero, which will be correctly handled by the consistency equations.

For (3) to remain quadratic it is necessary and sufficient that on the affine hyperplane c_i(y)=1 the function ℓ_i(F(y)) agree with an affine function g_i(y) of Y. Necessity: a degree≤2 Boolean function c_i·ℓ_i(F) vanishes identically on c_i=0; take c_i as an affine coordinate, factor it from the unique squarefree polynomial, and restrict to c_i=1, yielding degree≤1. Sufficiency: if g_i agrees on that hyperplane the update is exactly c_i g_i on every y. Thus all visible row updates have the form

 q_i'=q_i+c_i g_i                                                   (4)

with unknown affine g_i. This is an exact description of all degree-preserving R_U-valued fiber translations, up to freedom to extend g_i onto the off-hyperplane where its value does not matter. It neither assumes nor enforces one common scalar mode. Different row scalars must be jointly realizable by one F; this is essential.

For any supplied desired coordinate decomposition V=⊕V_j one can impose all cross-polar vanishing of the active q_i' in (4) by linear equations in coefficients of all g_i: multiplication by the fixed affine c_i is a linear map on the affine polynomial space, and taking quadratic polarization coefficients is linear. If one wants each row assigned to a specified block rather than merely an orthogonal decomposition, impose its unwanted linear and quadratic coefficients vanish, also linear. In this native rank-two setting a rank-one-updated tester is c_i(p+g_i), still rank two because p restricted to U is nonzero while both c_i and g_i annihilate U; rank-zero/two updates are unchanged. Therefore after any exact orthogonal split each row tester really is local to its own block (as in the earlier rank-two matroid theorem), and no cross affine residual is lost. For more general quadratic banks one would need separate affine residual accounting; the simple row formula is specifically the direct odd rank-two scope.

## 3. Exact consistency on selector modes gives a single shared vector map F

Collect the homogeneous normals on Y of all the nonconstant c_i among rank-one rows (even rows whose ℓ_i|R_U=0 may be kept). Let their span rank be r. Choose a basis of this selector span, enumerate all its 2^r affine bit profiles. Each profile defines an actual affine fiber in Y; because the basis independent every homogeneous profile is attainable, and all the affine c_i evaluations are computed with their constants.

On one such fiber A_η⊂Y let I_η={i:c_i=1}. The matrix of simultaneous required moved-bit evaluations

 M_η:R_U→F2^(I_η),    w↦(ℓ_i(w))_(i∈I_η)

is fixed, independent of y within the fiber. The unknown vector map F is realizable on this fiber exactly when the vector (g_i(y))_(i∈I_η) is in im M_η for EVERY y∈A_η. Equivalently for every λ in the left-nullspace of M_η, the affine function Σ_(i∈I_η) λ_i g_i vanishes identically on A_η. Compute a basis of the left-nullspace and enforce those identities by evaluation at a fiber basepoint and at that basepoint plus every basis direction. Since g_i unknown affine, these are ordinary linear constraints in their coefficients. No enumeration of all y in a fiber is required. If ℓ_i|R_U=0 the corresponding scalar RHS on any active fiber is forced zero by the same test automatically.

Combine the coefficient cross-kill (or specified row locality) equations from §2 and these relation-kernel constraints for every selector mode into ONE GF2 linear system. Solve exactly. If inconsistent, no R_U-valued fiber translation with the prescribed quadratic bank split exists. Conversely if consistent, for each mode choose a fixed linear section of M_η onto its image. Define F(y) as that section applied to the vector of g_i(y) at the active row indices of y. Thus F(y)∈R_U everywhere, is piecewise affine on the selector fibers, and realizes all required scalar values simultaneously. This construction works even when the active row set is empty, in which case take F=0 on that mode. Equations (3)-(4) then prove degree and all prescribed row-locality/cross-polar conditions exactly for every phase. The coordinate map is involutive by construction, so exact target count/existence and witness backfill hold. Its explicit piecewise-affine evaluator has at most 2^r pieces and polynomial data per piece.

Total deterministic acquisition cost 2^r times polynomial in the explicit input bank and d; Gaussian elimination on the collected coefficient constraints may of course use polynomial powers of this size, giving 2^{O(r)}poly overall. Given U, the radical R_U is acquired by ordinary linear equations on (2). Crucially unknown g_i are solved jointly across all row owners; independent local affine replacements need not arise from a common fiber translation, and are not accepted unless the left-null identities hold. No favorable U, initial affine gauge, prescribed split, or small selector rank is claimed in general. This exact higher-rank completion differs from the earlier polynomial single-rank-two-mode detector: arbitrary selector rank may here be large, and the target partition is supplied.

## 4. Strict connected abstract multidirection control

Use m independent copies of the earlier strict six-dimensional odd-row shear example, with variables a_j,b_j,x_j,y_j,u_j,z_j. In each copy the original product bank (the desired factored output) is

 q_(j,1)=a_j x_j,
 q_(j,2)=(1+a_j)y_j,
 q_(j,3)=b_j(x_j+y_j),
 q_(j,4)=u_j z_j.

Also add bridge tests a_j a_(j+1) and u_j u_(j+1) for each j<m. These are ordinary odd-row product tests and involve only their respective sides: A has all a,b,x,y variables and the first/second/third and a-bridge row owners; B has all u,z variables and fourth and u-bridge row owners. The exact product A×B is nontrivial even if each side is internally connected. For each copy let v_j flip x_j,y_j,z_j, and let U=span{v_j}. The v_j have disjoint supports and leave all a_j,u_j selectors unchanged. The simultaneous quotient-fiber displacement

 F(y)=Σ_j v_j a_j u_j

is therefore invariant on U fibers and induces U-fiber translation. In every row the normals restricted to U have rank at most one, so R_U=U. Its transformed (ENTANGLED input) bank is

 q'_(j,1)=a_j(x_j+u_j),
 q'_(j,2)=(1+a_j)y_j,
 q'_(j,3)=b_j(x_j+y_j),
 q'_(j,4)=u_j(z_j+a_j),

with both bridge families unchanged. The same displacement is its inverse. Every row remains a rank-two product over affine readouts and corresponds to an odd affine triple.

Within each entangled copy, the four active planes are joined by their internal three-line circuits, shared a_j, and the circuit (x_j+u_j)+y_j+(x_j+y_j)+u_j=0. The bridge rows share their a or u normals with adjacent copies, joining their matroid components. Thus the entire entangled active row-normal matroid is connected. There are 6m active independent coordinates (per copy the full span rank6 persists).

Consider the FIXED desired A/B row-owner partition in the entangled bank. Its A-side polar image span contains a_j,y_j,b_j,x_j+y_j,x_j+u_j for every j, which are five independent coordinates per copy, and all a-bridge planes are already within that span. Thus rank A=5m. The B-side span is generated by u_j,z_j+a_j for every j, independent rank2m, also containing the u-bridge planes. The full rank is6m. The adhesion of this specific cut is therefore

 λ(A,B)=5m+2m−6m=m.

By the earlier single-direction classification, any degree-preserving single-direction displacement (arbitrary Boolean invariant bit) giving this cut a direct split would be equivalent on the bank to an affine map and one rank-two mode shear. An affine map preserves the cut's matroid span intersection rank; the width lemma for one shear can change it by at most4. Hence for m≥5 NO such single-direction bijection can realize this particular fixed partition. In contrast the multi-U fiber map above makes the desired A/B cut exactly zero, because the original product banks have disjoint coordinate spans. This strict separation is only for the fixed desired partition; we do not claim that no single shear can achieve some DIFFERENT component split, or that no sequence of single shears works (the exhibited transformation itself is a sum of m commuting elementary directions).

For completeness the represented target set affinely spans its whole phase chart both before and after the multidirection map: isolated single-copy assignments (all other copies zero) satisfy all bridge rows and give the earlier six-dimensional local affine spanning set, even in the entangled chart. Across disjoint copies these span all6m coordinates. Hence an affine product reinterpretation does not explain this separation. Exact target count in the desired product chart follows by path recursion: for a fixed a_j selector there are three choices of its local b_j,x_j,y_j (two choices at b=0, one at b=1). The a-bridge rows forbid adjacent a_j=a_(j+1)=1, giving 3^m times the independent-set count F_(m+2) on a path. On B, u_j=0 allows two z choices, u_j=1 one; the u-bridges forbid adjacent one, so weighted counts satisfy B_0=1,B_1=3,B_m=2B_(m-1)+2B_(m-2). At m=5 these yield A count3159, B count164, product518076; the nonlinear map preserves this count.

Independent exact mechanical acquisition replay on the m=5 entangled input, not handing it the inverse:
* Phase dimension30, U rank5, quotient Y dimension25 using per-copy invariants a,b,x+y,u,x+z. Selector normal rank10 from a_j,u_j (the third and bridge rows rank0 on U and unchanged).
* Unknown affine g_i coefficients for the three rank-one rows per copy, 15×26=390 unknowns. Impose every transformed polynomial coefficient outside its specified A/B side equals zero (a stronger comparison than polar cross-kill). For all1024 selector fibers, impose all required shared-bit RHS relations: active rows in a copy must have the same evaluation of the single v_j coefficient, checked at a fiber basepoint and each free quotient direction. Across all such equations the exact GF2 linear system contains45,560 constraints and has rank370 (20 free coefficients).
* Free-zero Gaussian solution recovers g_(j,1)=u_j, g_(j,2)=0, g_(j,4)=a_j for every j, i.e. the desired inverse mechanism found from the coefficient and mode consistency system. The constant and quotient-coordinate coefficients were solved, not provided as initial functions. The known analytic transfer above separately proves every row update and count.
* 1000 fixed independent phase checks evaluate the acquired per-mode right inverse and confirm involution and each actual changed function identity; all pass. Independent binary span computation gives ranks A25,B10,full30,adhesion5. Count recursion gives518076. These are fixed abstract arithmetic controls, no raw data or physical claims.

This mechanism demonstrates how multiple displacement directions together expose a fixed direct product partition that no single direction could achieve, but its input U, ten selector directions, and intended split are supplied. The exact acquisition theorem solves the compatible nonlinear mode functions rather than just verifying one hand-written inverse; mechanically finding universally favorable displacement subspaces or low selector rank is unresolved. No generic NP quasipolynomial algorithm or fixed-gap physical conclusion follows.