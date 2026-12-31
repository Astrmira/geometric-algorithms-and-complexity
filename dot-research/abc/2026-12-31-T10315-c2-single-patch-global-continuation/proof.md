# One injective open source patch forces a globally injective stable exact axis-ellipse lift limit

This is a continuation theorem beyond 143. Global injectivity of the continuous limiting map is not assumed. A stable continuous exact limit violating the classified axis-Möbius form cannot have even one injective open subpatch. Nowhere-locally-injective limits remain unclassified.

## 1. Statement

Let U⊂R² be connected open. Let finite parameter stocks P_n become locally dense in U, and actual injective physical maps \(X_n:P_n\to\mathbb R^3\) exactly represent all traces of genuine axis-parallel ellipses compactly contained in U by ordinary actual Euclidean balls, for all n. Suppose X:U→R³ is continuous and the actual label values converge locally uniformly to X as in 139. **Do not assume X is globally injective.**

If X is injective on a nonempty open subset V⊂U, then X is globally injective, lies in a single plane, and is of form (1) in 141/143: in fixed rigid physical coordinates,
\[
       X(x,y)=(\mathcal M(\sqrt\lambda x,\sqrt\mu y),0),\quad
                      \lambda,\mu>0,
\]
with a single planar similarity or inversion-similarity (possibly reflected), no pole in the scaled U. Moreover the common homogeneous normalization built from a fixed compact calibration disk in its initial injective patch gives the global feature normal form, uniformly on actual labels on every compact subset of U, without any further re-zeroing of the normal-height reference or changing its scale. The residual/radius laws 142 consequently apply on any local disk of U as well.

Thus there is no stable exact limit that is locally regular/injective in one region but folded or collapsed in another. We make no claim that nonconstancy alone implies the existence of an injective patch.

## 2. Initial normal form on the injective patch

Restrict the original finite stocks to a connected injective patch V. Every genuine ellipse compactly contained in V is also compact in U, its actual witness restricts exactly to the substock. Local density and locally uniform convergence persist. Theorem 143 (continuous version of 141) gives the classified axis-Möbius planar limit on V. Choose fixed physical rigid coordinates making its plane Z₃=0; retain these coordinates on the entire sequence.

Take a closed source calibration disk K⊂V. The normalized residual theorem 142, as strengthened by 143, gives an invertible homogeneous linear transformation T_n on actual five-coordinate sphere features \((1,Y_{n,1},Y_{n,2},z_n,|X_n|^2)\), with first four output coordinates \(L_n=(1,Y_n,|X_n|^2)\) and final output coordinate
\[
                    h_n^*=s_n(z_n-\ell_n L_n)/t_n ,
\]
where \(s_n=\pm1\), \(t_n>0,\ t_n\to0,\ \ell_n\to0\). Crucially T_n is an algebraic linear coordinate transformation defined on all actual labels in P_n, not just the calibration disk. On K the transformed features converge uniformly on actual labels:
\[
                  G_n^*(p)=(L_n(p),h_n^*(p))
                     \longrightarrow G_*(p)=M_0\phi(p)/d(p),
           \qquad \phi=(1,x,y,x^2,y^2),                            \tag{1}
\]
for one fixed invertible M₀. The first coordinate of \(M_0\phi\) equals d, the positive denominator of the patch's Möbius chart. In scaled coordinates \(u=(\sqrt\lambda x,\sqrt\mu y)\), either d is a positive constant or \(d=|u-p_{\rm pole}|^2/k\) for positive k. In particular d is formally nonnegative on the entire source space and may initially vanish outside V only at the formal pole. Define the formal formula \(M_0\phi/d\) wherever d>0, without assuming this describes the actual limit outside K.

The dual coefficients of a normalized scaled ellipse \(q(u)=c_q V(u)+bS(u)\), \(V(u)=(1,u_1,u_2,|u|^2)\), \(S=u_1^2-u_2^2\), \(b=(a_1-a_2)/2\) for its positive square coefficients a₁,a₂, have the row vector \(v_q\) in transformed homogeneous coordinates satisfying \(v_q G_*=q/d\). By the fixed normal form of 142 its final coordinate is \(bC\), where C>0 is the fixed residual constant of K. Equivalently write q's coefficient row in the original φ basis and \(v_q=q M_0^{-1}\). This is an algebraic identity, even for genuine ellipses not compactly contained in K.

## 3. A global ellipse crossing a known region has a predetermined oriented transformed dual limit

Call an open subset W⊂U a known region if d>0 there and \(G_n^*\) converges locally uniformly on its actual labels to (1), using the same fixed transformations T_n and M₀,d. In particular X equals the formal planar chart on W.

Let E be any genuine ellipse compactly contained in U whose boundary meets W. Then it has a nonempty open angular boundary arc in W and both nonempty interior and exterior portions there. For any choice of actual witness balls for E on the entire stock, rewrite their true sphere powers as linear functionals on \(G_n^*\) by the invertible T_n and rescale their coefficient vectors to Euclidean norm one **positively**, retaining the actual interior/exterior sign convention. Every subsequential normalized coefficient limit is nonzero and has weak correct signs on W within E and outside its closure, by local uniform convergence and density. Continuity gives boundary zeros on the arc inside W.

The φ rows on any angular open arc of a genuine axis ellipse span dimension four: substituting its center and semiaxes yields the four independent trigonometric modes \(1,\cos\theta,\sin\theta,\cos2\theta\), with one ellipse relation. Multiplication by M₀ and positive denominator division preserves this rank. The limiting dual therefore lies on the unique projective kernel ray of \(v_q=q M_0^{-1}\), with orientation fixed by the strict q/d signs on the two nonempty open sides in W. Consequently every such normalized transformed witness converges to
\[
                              v_q/\|v_q\| .                        \tag{2}
\]
The ellipse need not be contained in W; one boundary arc in the known region determines its transformed dual direction on the whole actual stock. No bounds on its unnormalized original sphere center or radius are used.

## 4. Extend across any point in the closure of a known region

Fix p∈U in the relative closure of W. If p∈W there is nothing to prove. Otherwise take a distinct nearby p₁∈W with a small source disk containing p,p₁ and a larger compactly contained disk around them in U. The circle of diameter \(p p_1\) passes through these two points and fits in the larger disk, so a nonempty angular arc near p₁ lies in W. Perturb its normalized axis-ellipse coefficients a little, keeping it through p and retaining its arc in W, and arrange that its two squared coefficients in the fixed scaled u coordinates are different. This is possible by varying the corresponding quadratic coefficient and adjusting the constant to keep the boundary condition at p; all genuineness, compact containment, and arc-in-W conditions are open. Denote the resulting source power q₀ with anisotropy \(b\ne0\) (inside is q₀<0).

Change only its constant coefficient slightly in the positive and negative directions. This gives two nearby genuine compact ellipses E⁺,E⁻, both with an angular arc in W, with the **same nonzero b** and strictly opposite membership for p and a whole small open source neighborhood O_p around p. Choose O_p with compact closure in U.

The first four coordinates \(L_n\) are uniformly bounded on labels in \(\overline{O_p}\) by the assumed local uniform convergence to continuous X. For both fixed ellipses E⁺,E⁻ their normalized actual transformed witness coefficient vectors converge by (2), and their final coordinates have the same sign and absolute values bounded away from zero, since \(v_q\)'s last coordinate is the same nonzero bC, before positive normalization. The exact opposite source memberships on O_p therefore bound \(h_n^*\) both above and below on **every actual label in O_p**, uniformly for large n. For instance when the final coefficients are positive, the actual inside ball power ≤0 gives an upper bound
\[
    h_n^*\le -(\text{its first four coefficients})L_n/
                          (\text{its positive last coefficient}),
\]
and exterior membership ≥0 for the other ellipse gives the lower bound. With negative last coefficients the roles are reversed. Normalized coefficients are bounded, denominators bounded positively in magnitude away from zero, and L_n bounded. Thus the full transformed features are bounded on those labels. In particular their actual physical normal heights \(z_n=\ell_n L_n+s_n t_n h_n^*\to0\) uniformly there.

Choose a small open genuine-ellipse parameter neighborhood \(\mathcal Q\) of q₀ such that every ellipse is compact in U and has boundary arc in W. Use a fixed normalized x² coefficient one in original source coordinates (equivalently normalize any fixed positive square coefficient). For every p' in a sufficiently small neighborhood \(O_p'\subset O_p\) of p, the subset of this parameter neighborhood with q(p')=0 contains a nonempty relatively open part of that affine-normalized hyperplane: q₀(p') is small, adjust the constant to set it zero inside \(\mathcal Q\), and vary the other coefficients nearby retaining that one linear constraint. In the original five homogeneous coefficients, the span of this relatively open affine dimension-three subset is the whole dimension-four hyperplane \(\phi(p')^\perp\).

Take any sequence of actual labels \(p'_n\to p'\) in O_p'. Their transformed features are bounded, hence any subsequence has a further convergent subsequence to some G with first coordinate one. For every fixed q∈\(\mathcal Q\) with q(p')≠0, the actual source labels eventually have the same strict membership as p'; (2) gives the corresponding weak sign of \(v_qG\). For each q∈\(\mathcal Q\) through p', perturb its constant slightly in either direction, staying in this neighborhood; the two limits give opposite weak signs on G. Taking the perturbations to zero and using the linear dependence \(v_q=qM_0^{-1}\) gives
\[
                               v_q G=0
\]
for every q through p' in the relatively open hyperplane part. These q span \(\phi(p')^\perp\), so \(M_0^{-1}G\) is a multiple of \(\phi(p')\). Because G has first coordinate one, this forces
\[
                  d(p')\ne0,\qquad G=M_0\phi(p')/d(p').             \tag{3}
\]
In particular we have excluded any potential formal inversion pole in O_p' by the actual boundedness argument, rather than assuming in advance it was absent.

Every subsequential transformed-feature limit for any such label sequence thus has the same value (3). As d is formally nonnegative and now never zero there, the formula is continuous on O_p'. Its convergence on actual labels is locally uniform: otherwise select a sequence of offending actual labels in a compact subdisk, take a convergent source subsequence and then a bounded transformed-feature subsequence; (3) and continuity of the formula contradict its error being bounded away from zero. Therefore O_p' itself is a known region containing p.

## 5. Global conclusion

Let W be the union of all open known regions for the same fixed transformations T_n and M₀,d from the original calibration disk. W is open by definition and nonempty by (1) on int K. Local uniform convergence on compact subsets of W follows by a finite neighborhood cover. The argument in §4 proves that every relative closure point p of W in U belongs to W: the nearby p₁∈W only needs one small known neighborhood supplying a boundary arc of a genuine compact ellipse. Thus W is relatively closed too. Connectedness of U gives W=U.

Consequently d>0 throughout U and the common normalized feature formula converges locally uniformly across all actual labels. In the fixed physical rigid coordinates, X is everywhere the same globally defined axis-scaled Möbius planar chart. Such a map with both axis scales positive and no pole in the domain is globally injective. This proves the theorem, including that a continuous limiting injective patch cannot coexist with some collapsed or folded region.

## 6. Scope and controls

If a nonconstant continuous stable exact limit not in the already classified form exists, it must be **nowhere locally injective**. Rank-one collapsed limits are allowed possibilities, but no general classification of such maps or exclusion of more exotic nowhere-locally-injective maps is claimed. The method relies on exact full finite traces, the oriented dual limit from a genuine boundary arc, and continuity/local uniform convergence. It does not imply the same conclusion for approximate trace preservation or arbitrary unstable maps.

The independent native control uses actual thin true ball lifts with a calibration stock and genuine ellipse queries crossing that region with boundary arcs and external labels; it checks actual transformed dual directions, opposite-sign bounds on normalized residuals outside the calibration region, and exact homogeneous recovery of external source points from independent through-point ellipse duals. These are illustrative exact physical algebra controls, not numerical evidence in place of the topological continuation proof.