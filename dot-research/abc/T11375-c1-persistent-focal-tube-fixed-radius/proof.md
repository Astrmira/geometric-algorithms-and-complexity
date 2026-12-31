# C1: persistent radius-matched focal tubes of allowed centers support the full fixed-radius logarithmic order

Ordinary strong nets selecting physical data labels, actual ball centers restricted to a given surface patch, **one fixed ball radius**. This supplies a genuine curvature sufficient condition on the center locus, distinct from prior sample-support nonumbilicity results and from packet177's freely varying-radius center theorem. A sphere of centers with the same single fixed ball radius has a linear upper (177), whereas the following radius-matched nonumbilic channel patch supports a full logarithmic lower. Source lower table is main's existing note49 (congruent balls tangent to a common line / circular cylinder centers) and its Pach–Tardos dual rectangle combinatorics: **the order Θ, not the complete sharp b=1 leading coefficient of Chapter 9, is transferred here**. We do not claim the original C1 full common polynomial-width data stock, C2 short bits, or broad classification of all other surfaces.

## 1. Statement

Fix r>0. Suppose the allowed center surface contains a local genuine tube patch of radius r along a C² regular spine γ, parameterized by local arclength s:
\[
             c(s,\phi)=\gamma(s)+r V_s(\phi),
\]
where V_s(φ) is the unit direction in a continuous C¹ orthonormal normal frame of the spine. At a parameter (s₀,φ₀) suppose the longitudinal tube factor
\[
              g(\phi_0)=1-r\,\gamma''(s_0)\cdot V_{s_0}(\phi_0)>0.        \tag{T}
\]
Then even when all tested **balls have exactly radius r**, all centers are confined to any prescribed open tube neighborhood of c(s₀,φ₀), and actual data are confined to any prescribed neighborhood of the corresponding focal point γ(s₀), the worst-case strong-net order is
\[
 \Theta\big(\min\{N,\ R(1+\ln R)\}\big),\qquad R=N/k,\quad 1\le k\le N.
\]
Constants can be the absolute constants of the existing note49 table lower and ordinary R³ ball upper; geometry only determines how tiny the construction scales have to be. All finite hard witnesses may also contain the same center-patch point c(s₀,φ₀) strictly. Any common-data property already established by the finite main note49 table (for example its stated low-threshold simultaneous guarantees) transfers with exactly the same quantifiers, not beyond them.

An intrinsic sufficient condition is: Σ is an embedded C³ center-surface patch, and with some local signed unit normal n one principal curvature is **identically 1/r** throughout an open patch while the other is strictly less than 1/r. Then Σ is locally a genuine radius-r tube patch satisfying (T), and the preceding full-log order holds. Other principal curvature equal to 1/r as well (spherical case) is not covered, nor is the opposite-sign tube branch g<0. Isolated focal contacts are not covered by the constant-curvature hypothesis. No general converse is claimed.

## 2. Exact tube center expansion, with actual spine curvature

By similarity scale r to one and move s₀ to zero. Work with a C² unit-speed spine \(\gamma(s)\) near zero and curvature vector \(\kappa=\gamma''(0)\perp\gamma'(0)\), choose a C¹ normal frame E₁(s),E₂(s). Set \(V_s(\phi)=\cos\phi\,E_1(s)+\sin\phi\,E_2(s)\) and abbreviate V(φ)=V₀(φ). Fix a finite family of real chart parameters S for query centers and pairs (X,W) for data, with W unit in the normal plane at s=0; let θ>0 be any additional finite data parameter. The common small parameter q>0 will be chosen **after** the finite table and strict comparisons are fixed. Construct actual centers and points
\[
 \begin{aligned}
       C_q(S,\phi)&=\gamma(qS)+V_{qS}(\phi),\\
       p_q(X,W,\theta)&=\gamma(qX)+q^2\,\omega,\qquad
                   \omega=(\theta^2/2)(W-\kappa).
 \end{aligned}                                                     \tag{1}
\]
Here W and κ are actual normal-plane vectors at s=0, so ω is a fixed ambient vector for the data label, independent of query and q. Sites need not lie on the spine. Every tested ball is the genuine unit ball centered at the indicated C_q on the given tube.

Let Δγ=γ(qS)−γ(qX). Exact tube sphere power:
\[
     |C_q-p_q|^2-1=|\Delta\gamma-q^2\omega|^2+
                          2 V_{qS}(\phi)\cdot(\Delta\gamma-q^2\omega).
\]
For fixed finite S,X, Taylor about qS valid with continuous second derivative gives
\[
 \gamma(qX)=\gamma(qS)+q(X-S)\gamma'(qS)
      +\tfrac12 q^2(X-S)^2\gamma''(qS)+o(q^2).
\]
The exact orthogonality \(V_{qS}(\phi)\cdot\gamma'(qS)=0\) cancels the linear term. Also \(|\Delta\gamma|^2/q^2\to(S-X)^2\) by unit speed at zero, and \(\omega\) fixed gives \(\Delta\gamma\cdot\omega=O(q)\). Therefore
\[
 \frac{|C_q-p_q|^2-1}{q^2}
  \longrightarrow
        \big(1-\kappa\cdot V(\phi)\big)(S-X)^2
                           -\theta^2 (W-\kappa)\cdot V(\phi).       \tag{2}
\]
Convergence is uniform over the finite bank and needs only C² spine and continuous frame; no analyticity, third-order jet uniform in all sizes or approximate center assumption. If the angular patch has \(g(\phi)=1-\kappa\cdot V(\phi)>0\), the sign in the limit is the sign of
\[
 \frac{\text{limit}}{g(\phi)\theta^2}
    =\left(\frac{S-X}{\theta}\right)^2-1+
                   \frac{1-W\cdot V(\phi)}{g(\phi)} .             \tag{3}
\]
The crucial curvature correction is W−κ in the small data displacement. Indeed
\((W-\kappa)\cdot V=g(\phi)-(1-W\cdot V)\).
No control over g outside the chosen angular patch is needed. Shrink to a fixed small angular neighborhood of φ₀ on which \(g_0/2\le g(\phi)\le2g_0\), \(g_0=g(\phi_0)>0\). We next choose finite chart parameters whose (3) signs are all strict. Then q sufficiently small transfers all those signs to actual radius-one Euclidean spheres by (2), with centers in arbitrarily small desired neighborhood along s.

All data in this bank approach γ(0) as q→0: the spine parameters qX→0 and additional displacements q²ω→0. Choose angular patch and q sufficiently small so every center is within distance <1 of c(0,φ₀), hence that same fixed point lies inside all witness balls. Actual radius remains exactly one. This common-point and data-neighborhood property is compatible with any finite q chosen subsequently.

## 3. Replaying the existing dyadic rectangle point-query table

Source: Astrmira/geometric-algorithms-and-complexity, main, notes/49_congruent_balls_tangent_to_a_line.md §§1–5 (retrieved and read in full; associated old rectangle path combinatorics and displacement formulas are existing). The source's finite incidence object has one data label per dyadic rectangle block: for depth l≥1, grid (s,t)∈{0,…,2^l−1}², level i=0,…,l, rectangles [u,u+2^i)×[w,w+2^{l−i}) with aligned starts u,w. Query at grid (s,t) must include exactly those blocks containing it. We implement the identical full finite table with the limiting sign (3).

In the normal plane at the anchoring spine point, choose V(φ₀) as initial unit vector. Encode each vertical index t by binary digits from high to low, and rotate along the source digit angles
\[
   \zeta_j=\frac{(K8^j)^2-1+2(K8^j)\,{\rm i}}{(K8^j)^2+1},
                      \quad 1\le j\le l,\qquad
   V_t=V(\phi_0)\prod_{j:t_j=1}\zeta_j ,
\]
interpreting the complex multiplication in the two-dimensional normal frame. Let angle φ_t satisfy V(φ_t)=V_t on that small patch. Choose K≥1 sufficiently large to make all V_t lie in the chosen angular neighborhood of φ₀ and additionally \(1/K^2\le g_0\). Indeed the total angular chord-length movement is ≤2/(7K) by the source digit bounds (tails sum geometric). This choice is independent of the finite depth if desired. For a vertical block [w,w+2^{l−i}) let h=1/(K8^i) and W=V_w. The source elementary geometric comparison is
\[
  1-W\cdot V_t\begin{cases}
       \le 2 h^2/49, & t\text{ inside block},\\
       > 9 h^2/8, & t\text{ outside block}.
       \end{cases}                                             \tag{4}
\]
For clarity, inside the block the first i digits agree, so total tail chord length≤2h/7. Outside, the first differing digit j≤i has chord ≥15/(8K8^j); subsequent differences can alter by at most 2/(7K8^j), giving total chord >3h/2. Half its squared length is 1−dot. These inequalities concern actual unit normal-plane vectors and are independent of the tube spine.

Encode horizontal index s by reading binary digits as large base B digits, denoted A_s. For horizontal block [u,u+2^i), let \(U=B^i\), \(\theta=U/16\). Use S=A_s for query horizontal coordinate, and choose data spine coordinate
\[
       X=A_u+\theta m_i,\qquad m_i=1-\frac{h^2}{4g_0}.
\]
The matching data has normal displacement (1) with W=V_w. Since h²≤1/K²≤g_0, we have 3/4≤m_i≤1 and
\[
                \frac{7h^2}{16g_0}\le1-m_i^2\le\frac{h^2}{2g_0}.
                                                                    \tag{5}
\]
Indeed setting v=h²/g₀≤1 gives 1−(1−v/4)²=v/2−v²/16.

Write x=(A_s−A_u)/θ. If s outside the horizontal block, the source digit code gives \(|A_s-A_u|\ge U(1-1/(B-1))\) and hence |x|>15 for sufficiently large B (highest differing digit at position ≥i). Then (x−m_i)^2>1, the angular term in (3) nonnegative, so strict exclusion regardless of t.

If s inside block, the first l−i high binary digits agree with u and all lower digits of u zero. Thus \(0\le x<16/(B-1)\). Choose B after finite l,K,g₀ sufficiently large that
\[
                     |2m_i x-x^2|< h^2/(32g_0)
\]
uniformly in i,s,u; use h≥1/(K8^l). E.g. choose B with 48/(B−1)<1/(32g₀(K8^l)²) and B large enough that x<1, since |2m_i x−x²|≤3x. This is only a finite scale choice.

Now (3) becomes \((x-m_i)^2-1+(1-W\cdot V_t)/g(\phi_t)\). If both coordinates match their blocks, using (4),(5) and g≥g₀/2 yields upper bound
\[
 \frac{h^2}{g_0}\left[-\frac7{16}+\frac1{32}+\frac4{49}\right]<0.
\]
If horizontal matches but vertical outside, g≤2g₀ gives lower bound
\[
 \frac{h^2}{g_0}\left[-\frac12-\frac1{32}+\frac9{16}\right]>0 .
\]
This exhausts all label/query pairs with strict signs in the limiting comparison. Each data label is a distinct rectangle block: since their sets of contained grid queries differ, after the finite exact physical realization their data points must be distinct (equal physical points would have identical trace signs over all query centers). Every grid-query center is an actual point (1) on the fixed prescribed tube, not a perturbed center outside the surface. If different grid queries happened to share a tube point, their trace sets would coincide; the full table distinguishes them, and local regularity/injectivity of the genuine patch also ensures distinct centers for small q and distinct encoded S,φ. The proof does not require distinctness for queries, only the exact incidence.

Choose q>0 sufficiently small using (2) **after** fixing the finite bank with all its strict signs. Then every corresponding ordinary unit-ball comparison is strictly correct. No small-error-to-exact-incidence inference without a finite margin is made. All data and centers can also be placed in their requested neighborhoods by the same small choice of q and K. Finite independent copies of a rectangle bank, when needed in the old incidence argument, can also be implemented together: horizontally translate all S and X of each copy by a distinct, sufficiently widely separated finite constant, leaving all angles and θ unchanged. For queries and data of the same copy (3) is unchanged; for different copies the horizontal term ((S−X)/θ)^2 can all be made >1, so the nonnegative angular term gives strict exclusion. Fix this joint finite bank before shrinking q, after which all physical centers still lie in the same requested small tube patch and all data near γ(0). Any label may be replaced by finitely many distinct actual nearby points preserving all strict comparisons (radii and center locations already fixed), allowing integer sample replication. Additional distinct filler labels outside all witness balls can also stay arbitrarily near the spine: select any finite X not equal to any query S and take p=γ(qX) (ω=0). In (2) its limiting power is \(g(\phi)(S-X)^2>0\), uniformly finite signs; add these before choosing q, or take distinct small nearby points at such outside sites. This handles arbitrary exact N without leaving the prescribed data neighborhood.

The note49 already derives full order Θ((1/ε)ln(1/ε)) and finite pointwise \(\Theta(\min\{N,R(1+\ln R)\})\) from its dyadic rectangle bank, including strict finite copies, retained-label and replication constructions. All these are purely finite incidence operations, which were preserved above. Its low-threshold simultaneous common-stock statement based on that bank is preserved with its original quantifiers. Unrestricted ordinary ball VC upper gives matching order. The note49 bank does **not** by this result give sharp leading coefficient one for the critical/high thresholds of main's newer 09-switch exact profile on this center tube in the primal orientation. Neither unconditional all-polywindow common-data sample nor logarithmic-bit witness realization is established. This is exactly the fixed-radius full-log order claim in §1.

Scaling back by r gives actual fixed radius r balls on the original tube in the same local neighborhoods; no change of relative geometry across a bank.

## 4. Intrinsic radius-matched focal surface patch gives a tube

Let Σ be C³ embedded on a connected local patch, with a chosen C² unit normal n, and \(S=-dn\) its shape operator (normal derivative identified with tangent). Suppose one principal curvature equals 1/r identically, the other \(\kappa_2<1/r\) throughout the patch (in particular distinct). Consider the focal map
\[
                             F(c)=c+r n(c).
\]
Its derivative on tangent directions is I−rS, rank one everywhere: the first eigendirection is its kernel, the other is mapped by the nonzero scalar 1−rκ₂. By the C² constant rank theorem, after restricting to a sufficiently small local patch, the focal image is a C² regular curve γ(s), parameterized by arclength s, and there are local coordinates on Σ in which F depends only on the first spine parameter. This is a genuine regular local spine, not a limiting plane. Define \(U(c)=(c-F(c))/r=-n(c)\). This vector has length one and is perpendicular to the spine tangent, because the nonzero derivative of F is a tangent vector at c (as I−rS maps into the tangent plane) and n(c) is orthogonal to it.

Choose a local normal frame of the C² spine. Thus every c in this patch equals γ(s)+rV_s(φ(c)) for some smooth local angle φ(c), and along any nonzero local fiber tangent of F the derivative of c−F is the nonzero tangent derivative of c. Since s is fixed along the fiber and |c−F|=r, its φ derivative is nonzero. Hence (s,φ) is a local coordinate chart by the inverse function theorem, with open image; this gives an actual genuine tube patch contained in Σ. We may use a local parallel (Bishop) normal frame along a C² regular spine: choose its normal-plane vectors at one point, solve the linear C¹ parallel transport E_i'=−(γ''·E_i)γ' with continuous coefficients, preserving unit orthogonality and zero normal spin. Then, writing U=V_s(φ),
\[
 C_s=(1-r\gamma''\cdot U)\gamma',\qquad
 C_\phi=r\,\partial_\phi U .
\]
Since the chart is regular, g=1−rγ''·U≠0. With chosen normal n=−U, the principal curvature of C in the φ direction is exactly 1/r, and in its orthogonal longitudinal direction it is
\[
   -\frac{\gamma''\cdot U}{g}=\frac{1-1/g}{r}.
\]
For verification, \(n_s=(\gamma''\cdot U)\gamma'\) in the parallel frame, so S(C_s)=−(\gamma''·U)γ'; divide by g. For φ, \(n_\phi=-\partial_\phi U\), so S(C_\phi)=\partial_\phi U=C_\phi/r\). Thus \(\kappa_2<1/r\) is exactly g>0. This yields the positive tube branch condition (T), completing the intrinsic sufficient result. Note if both curvatures equal 1/r, focal map rank zero (sphere locally), the present mechanism fails, and 177's fixed radius sphere-center upper is linear instead. The proof does not address rank drops only at isolated points or a variable nonconstant focal radius.

## 5. Discovery-track conjecture and open boundary (not proved)

A natural question prompted by this exact center-surface result and 177/179/182 is whether a **persistent matched focal geometry** is essential for full logarithmic hardness on a fixed compact *analytic or tame* two-dimensional center surface when all radii are exactly one fixed r. One possible sharp rule is that a nonumbilic open matched-curvature patch (principal curvature identically 1/r on it, with the opposite direction in the positive regular branch) is the only source of full log, whereas lack of such a persistent focal patch should force sublog. This is a genuinely open conjectural direction, not a consequence of the tube sufficient proof. Isolated curvature matches, g<0 tube branches, higher-order contact and other surface structures may conceivably furnish counterexamples; a genuine analytic center locus with no open matched focal patch supporting Ω(R ln R) at fixed radius would defeat the proposed necessity. Wild nonquasianalytic center curves (180/182) already invalidate any similar criterion without an analytic/tame or equivalent restriction. The problem concerns **centers**, not the curvature of a fixed data support.

Native controls use actual rational tube centers on two toroidal spine examples (positive g branch including a spindle with local regular outward branch), finite full rectangle banks, exact real unit-radius powers and their asymptotic limiting signs. The limiting derivative/tube result and order transfer are proved above, not inferred from the finite replay. This packet doesn't claim a new rectangle-table combinatorial bound or the complete main09-switch leading coefficient.
