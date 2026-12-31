# Exact metric-stable dense axis-ellipse lifts cannot retain spherical curvature: a finite orientation obstruction and uniform physical radius escape from planar limits

This theorem strengthens the sphere-or-plane stable-limit result 139. It uses the **exact** finite trace correspondence, generic actual stock labels, and a local differentiability hypothesis, not only vanishing-fraction trace accuracy. It has a separate quantitative planar radius assertion requiring neither differentiability nor the finite orientation proof.

## 1. Statements and hypotheses

Let U⊂R² be open. For every n let P_n⊂U be a finite stock of distinct parameter points, locally dense as n→∞, and X_n:P_n→R³ actual distinct physical sites. Assume:
* Every genuine positive-definite axis-parallel ellipse with compact closure in U has its exact trace realized on P_n by an ordinary actual Euclidean ball (consistent open or closed convention). This holds for all ellipses at each n, including ellipses selected from the actual stock.
* The stocks are generic in the sense that no five distinct rows (1,x,y,y²,x²) on P_n are dependent.
* There is a continuous injective X:U→R³ with convergence sup_{p∈P_n∩K}|X_n(p)−X(p)|→0 on every compact K⊂U.

Then **no genuine spherical open patch of X contains a point where X is differentiable with derivative of rank two.** In particular, if X is locally bi-Lipschitz, no open patch lies on a sphere. By 139 the union of open **planar** patches is then dense in U. In this bi-Lipschitz setting it is impossible that there exist per-fixed-ellipse choices of exact actual witness balls whose radii are bounded in n. Genericity and exactness are used for this new orientation theorem; it does not follow for the weaker positive-fraction approximate trace hypotheses of 139.

If X is a connected regular C³ surface chart, its image lies in **one plane**, by the global 139 conclusion and the spherical exclusion. A connected real analytic injective X likewise lies in one plane: an analytic injective chart has rank two on a nonempty open set of every open patch (otherwise its maximum rank≤1 on that patch and the constant rank theorem at a maximal-rank point contradicts local injectivity). Hence a spherical open patch cannot exist, and an analytic planar relation extends to the connected domain.

Separately, suppose some nonempty open patch V⊂U of X lies in a plane. Then there exist a nonempty relatively compact open neighborhood of genuine ellipse parameters \(\mathcal Q\), all of whose corresponding ellipses remain compactly contained in V, and fixed constants c,C>0 with the following property. For all sufficiently large n, every actual ball whose exact finite trace is any of these ellipses, even when the parameter is chosen depending on n, has radius
\[
                         r_{n,E}\ge c/\eta_n-1,                    \tag{1}
\]
where \(\eta_n\to0\) is an explicit combined physical uniform convergence and source label-density modulus given in §4. This quantitative radius escape does not need genericity, differentiability, or exact representation of the entire family on every stock: it is a necessary condition whenever the specified trace is represented.

## 2. Orientation propagation on a path of actual admissible four-point ellipses

For a four-subset I of P_n whose four rows (1,x,y,y²) are independent and whose fitted normalized axis ellipse is genuine and compactly contained in U, write
\[
             e_n(I)=\operatorname{sgn}
                   \frac{\det[(1,X_n(p))]_{p\in I}}
                        {\det[(1,x_p,y_p,y_p^2)]_{p\in I}} .
\]
Genericity excludes any fifth boundary label. The boundary reconstruction theorem 137 (itself using sign perturbations among genuine nearby ellipses and a convex combination of ordinary normalized ball powers) gives the unique true circumsphere through these four physical sites with all source off-boundary signs strictly preserved and shows the four physical affine rows are independent. Thus the displayed sign is nonzero. As in 138, if two such admissible quads share three labels, then \(e_n(I)=e_n(J)\): the augmented five-row source and physical determinant ratio sign for the shared five-label union coincides with each quad's orientation sign by subtracting its normalized actual ellipse/sphere power column. Both determinants are nonzero because the extra fifth label is strictly off each fitted boundary. This statement works for either consistent finite open or closed convention by strictification in 137.

We need only the following finite path consequence. Let \(p_1(t),\ldots,p_4(t)\), \(0\le t\le1\), be continuous role-labelled four points with independent (1,x,y,y²) rows at every t, and with their normalized fitted elliptic equation always genuine and compactly contained in U. Suppose the four role paths are mutually disjoint compact sets (this is true for the cardinal-vertex paths below). The set of admissible ordered source quadruples is open in U⁴: the invertible four-by-four interpolation system for the coefficients with x² coefficient normalized to one is stable, and positive definiteness, positive squared radius and compact containment persist. The compact path of quads has positive distance in product space from the complement of that open set (inside a bounded neighborhood). Choose a finite partition of t sufficiently fine that any role-wise mixture of two consecutive path quads, together with sufficiently small perturbations of the four points, is still admissible. For each large n choose actual representatives near every path-quad point at these finitely many partition times; local density permits the choices to converge to all specified baseline points. The disjoint role paths ensure different roles never give the same label. At each consecutive pair replace the actual current points one role at a time by their next representatives. If a label did not change, skip that step. Every intermediate quad is admissible by the above perturbation margin and genericity. Consequently the two endpoint actual quads have identical \(e_n\) for all sufficiently large n.

This use of finite stock orientation is essential. We do not assume any continuous choice of target balls, hypothesize a projective normalization of all labels, nor identify limit spheres from the cardinal construction itself.

## 3. Spherical-patch contradiction by changing the aspect of a tiny axis ellipse

Suppose \(X(V)\) lies on a fixed genuine sphere of radius \(R_0>0\) for an open V⊂U. Take \(p_0\in V\) where X is differentiable with rank two. Translate parameter origin to p_0. Translate X(p_0) to physical origin and use orthonormal coordinates \(u_1,u_2,w\) with physical tangent plane w=0 and w pointing along the outward sphere normal. These fixed transformations multiply all target affine determinants by the same sign and do not affect the desired comparison. Parameter translations preserve the source determinant (column subtraction), including its y² column.

Differentiating the sphere equation shows that the derivative has image in the tangent plane. Write the two independent tangent-coordinate columns of DX(p_0) as \(d_x,d_y\in\mathbb R^2\), and \(g_{xx}=|d_x|^2>0,\ g_{yy}=|d_y|^2>0\). In a sufficiently small neighborhood of physical origin on the sphere, the true outward normal coordinate is
\[
              w=-R_0+\sqrt{R_0^2-|u|^2}
                  =-|u|^2/(2R_0)+O(|u|^4).
\]
Only first differentiability of X is needed to substitute into this formula: as source increment ξ→0, \(u(\xi)=D\xi+o(|\xi|)\), so \(w(\xi)=-|D\xi|^2/(2R_0)+o(|\xi|^2)\).

For \(a,b>0\), take the four role-ordered cardinal vertices of the actual ellipse centered at p_0 with semiaxes aδ,bδ:
\[
          (a\delta,0),\ (0,b\delta),\
          (-a\delta,0),\ (0,-b\delta)
\]
in the translated source. The affine source determinant \(D_s(\delta;a,b)=\det[1,x,y,y^2]\) is nonzero for every δ>0, has degree δ⁴ and a fixed sign for positive a,b (its magnitude is \(4ab^3\delta^4\)). These four vertices fit exactly the genuine axis ellipse
\[
                         x^2+(a/b)^2y^2=(a\delta)^2
\]
in translated coordinates. The target determinant \(D_t(\delta;a,b)=\det[1,u_1,u_2,w]\), divided by δ⁴, converges to the determinant of the four scaled first-order tangent and second-order normal rows just computed. In that limiting determinant use the two tangent columns as the independent change of coordinates from x/δ,y/δ with determinant \(\det[d_x\ d_y]\ne0\). The last column on the x-axis pair is \(-a^2g_{xx}/(2R_0)\), on the y-axis pair it is \(-b^2g_{yy}/(2R_0)\). Subtract the former constant times column one. The last column then equals the column of (y/δ)² times the constant \((a^2g_{xx}-b^2g_{yy})/(2R_0b^2)\). It follows exactly that
\[
 \lim_{\delta\downarrow0}\frac{D_t(\delta;a,b)}{D_s(\delta;a,b)}
    =\det[d_x\ d_y]\,
                   \frac{a^2g_{xx}-b^2g_{yy}}{2R_0b^2}.           \tag{2}
\]
In the original physical determinant a single possible orientation sign multiplies both sides for every a,b.

Choose b=1 and two finite positive a_−,a_+ with
\(a_-^2g_{xx}<g_{yy}<a_+^2g_{xx}\).
The two limits in (2) have opposite nonzero signs. Choose one sufficiently small positive δ such that the actual limiting-chart determinants at both endpoint quads have these respective ratio signs, and all ellipses with a∈[a_−,a_+] and semiaxis δ in y remain compactly inside V. Vary a continuously over this interval, keeping δ fixed. The four cardinal paths are pairwise disjoint compact sets, every quad fits a genuine ellipse with independent source rows. Section 2 gives actual endpoint quads on P_n connected in the admissible graph with identical \(e_n\). But convergence on compact label neighborhoods and continuity of X force the actual endpoint source and physical determinants to converge to the corresponding nonzero source and limiting-chart determinants at the specified endpoints. Hence their signs are opposite for large n, contradiction.

If X is locally bi-Lipschitz, Rademacher differentiability at almost every source point in every open V gives a differentiability point. The lower Lipschitz bound gives \(|D\xi|\ge c|\xi|\) at such a point by taking difference quotients, so the derivative has rank two. Therefore no spherical open patch exists. By 139 every nonempty open V has a local sphere/plane patch, so a planar patch must occur; the union of planar patches is dense open. Also, if each fixed ellipse had bounded-radius choices of exact witnesses along the sequence, 139 would give a spherical open patch inside every open V; this is impossible. For the connected regular C³ case the 139 umbilic global theorem gives one common sphere/plane, and the new argument excludes the sphere. The connected real analytic conclusion follows as in §1.

## 4. A quantitative uniform true-radius lower bound on any planar limit patch

Let V be an open planar patch of the continuous injective limiting X. Identify its physical plane by a fixed rigid orthonormal coordinate change with Z₃=0, writing X(p)=(Y(p),0). By invariance of domain, Y takes every nonempty open subset of V onto an open planar set. The four-valued function
\[
                           L(p)=(1,Y_1(p),Y_2(p),|Y(p)|^2)
\]
therefore spans \(\mathbb R^4\) over every nonempty open subpatch: a nonzero polynomial of degree ≤2 of the indicated shape cannot vanish on an open set in the plane.

Choose a baseline small axis ellipse compactly inside V and four disjoint neighborhoods of its cardinal vertices such that every choice of one point in each neighborhood fits a genuine axis ellipse near the baseline. The independent rows (1,x,y,y²) and openness of the normalized interpolation conditions give these neighborhoods just as in 138. Choose one point \(p_i^*\) in each neighborhood in turn such that the four L-values are independent, possible by local full span. Fit their normalized genuine axis ellipse \(E_*\). It has a local continuous family of four boundary points \(p_i(E)\), e.g. keep their distinct ellipse angular parameters fixed and vary the center and semiaxes. By continuity of X, shrink the ellipse parameter neighborhood to a nonempty open \(\mathcal Q\) with compact closure such that all \(p_i(E)\) stay in V and all four L-row matrices have smallest singular value at least \(\sigma>0\) for \(E\in\overline{\mathcal Q}\). Ellipse closures stay in a fixed compact subset of V, and the semiaxes over this parameter closure are bounded above and positively away from zero.

Fix a compact neighborhood K⊂V of those ellipse closures, with a positive source distance from the closures to the complement of K. Denote the local stock covering distance on K by
\[
                    h_n=\sup_{p\in K}\min_{z\in P_n}|p-z|.
\]
Local density implies h_n→0 by the finite source-net compactness argument; choose \(h'_n=h_n+1/n\). Use a slightly smaller compact K' inside the interior of K containing the ellipse closures and all small boundary offsets used below. For each ellipse boundary point \(p_i(E)\) there exist one source label strictly inside and one strictly outside E within \(C_0 h'_n\) of that point and lying in K, uniformly over \(E\in\overline{\mathcal Q}\). To see this explicitly, use affine axis coordinates \(z=(p-\operatorname{center}(E))/\operatorname{axes}(E)\) on each ellipse, so its defining boundary is \(|z|=1\). Take inner and outer radial source offsets in these coordinates by positive \(\gamma h'_n\), where \(\gamma>2/\min_{E,j}\operatorname{axes}_j(E)\). Their Euclidean distance in source from the boundary point is at most \(C h'_n\), and a source displacement of at most \(h_n\) changes the norm of z by at most \(h_n/\min\operatorname{axes}\); hence their nearest actual labels remain strictly inside and strictly outside respectively. Uniform bounds keep offsets and labels in K for large n. No need for labels to lie exactly on E.

Put \(b_n=\sup_{p\in P_n\cap K}|X_n(p)-X(p)|\) and let \(\omega_K(t)\) be a uniform metric modulus of X on K, e.g. its maximum image distance for two K points within t. Set
\[
                     \eta_n=b_n+\omega_K(C_0h'_n)+1/n .
\]
This is positive, tends to zero and bounds the physical distances between the limiting boundary position \(X(p_i(E))\) and the mapped actual inside and outside representatives just selected. Constants depend only on the patch and compact ellipse neighborhood, not n or E.

Consider ANY actual witness sphere power \(F(Z)=|Z-c|^2-r^2\) for the represented finite trace of any \(E\in\mathcal Q\). At a mapped inside representative we have \(F\le0\), and outside \(F\ge0\), whether the convention is open or closed. At least one inside hit exists, with uniformly bounded mapped physical norm ≤M by convergence on K. The true center therefore satisfies \(|c|\le r+M\). All four limiting boundary positions and their actual representative positions are uniformly bounded, say by L. Thus for each pair of boundary and nearby representative points,
\[
 |F(X(p_i(E)))-F(X_n(z))|
    = | (X(p_i(E))-X_n(z))\cdot
           (X(p_i(E))+X_n(z)-2c)|
      \le C_1(r+1)\eta_n .
\]
Using the signs at both representatives,
\[
                     |F(X(p_i(E)))|\le C_1(r+1)\eta_n .           \tag{3}
\]

In the rigid plane coordinates the restriction of this actual normalized sphere power to the plane is
\[
                       F(Y,0)=e-2c_1Y_1-2c_2Y_2+|Y|^2,\qquad
                       e=|c|^2-r^2.
\]
In particular the coefficient of \(|Y|^2\) is **exactly one**, independent of center, radius, and approximation quality. Its evaluations on the four boundary points form the matrix with L-rows applied to \((e,-2c_1,-2c_2,1)\). The lower singular value bound yields
\[
          1\le \|(e,-2c_1,-2c_2,1)\|
               \le \sigma^{-1}\sqrt{\textstyle\sum_i|F(X(p_i(E)))|^2}
               \le (2C_1/\sigma)(r+1)\eta_n .
\]
Rearrange to obtain (1), uniformly over all actual witness choices and all ellipses of \(\mathcal Q\), including moving parameters.

This argument is fully geometric and relies neither on exact target boundary reconstruction nor on the finite determinant sign theorem. It only uses local dense near-boundary labels with exact membership for the queried ellipse and the actual ball power's fixed quadratic coefficient. For a Lipschitz X the denominator is at most a constant times the sum of uniform physical mapping error, source covering scale and 1/n. It shows one genuinely open family of forced escaping radii on every planar limit patch. It does not assert that all individual ellipses have this escape, nor a uniform lower bound over arbitrary metric-unstable maps.

## 5. Controls and scope

Independent native exact controls exhibit actual rational points on the sphere (via stereographic coordinates) for both endpoint aspect shapes, and verify opposite affine/source determinant signs and the leading-order formula (2) in exact rational algebra along decreasing δ. They also check genuine finite mixed-role ellipse interpolation on a path and the exact fixed-coefficient radius inequality in a true planar small-lift family. These illustrative controls are not a replacement for the finite orientation/path and analytic proofs, nor a claim of impossible exact finite stocks.

The result excludes bounded-radius exact realizations within the specified stable generic class; it leaves metric-unstable maps, approximate trace correspondences, arbitrary continuous nondifferentiable spherical parametrizations, degenerating planar limits, and the dense projective normalization conjecture open. It has no implication for existence of strict finite true-ball lifts with sufficiently thin parabolic/saddle changes and large radii, which are known coherent physical constructions.