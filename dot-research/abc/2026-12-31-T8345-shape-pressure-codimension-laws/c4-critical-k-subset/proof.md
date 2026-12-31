# Critical dimension d=k: sharp random k-subset ellipsoid shape palettes

**Theorem.** Fix \(k\ge2\). Let \(P_n\subset\mathbb R^k\) be iid from a bounded density of bounded support, bounded below by a positive constant on a nonempty open ball. Let \(E_{k,k}(P_n)\) be the minimum number of real SPD ellipsoid shapes up to positive scale, each independently translated and scaled per request, needed to strictly select every unordered \(k\)-element subset. Set
\[
 \beta_k=\frac{(k+2)(k-1)}{k+1}
        =k-\frac{2}{k+1}.
\]
Then with constants depending only on k and the sampling law,
\[
 \Pr\left[c n^{\beta_k}(\log n)^{(k-1)/(k+1)}
 \le E_{k,k}(P_n)\le
 C n^{\beta_k}(\log n)^{(k-1)/(k+1)}\right]\to1,
\quad
 \mathbb E E_{k,k}(P_n)=\Theta\!\left(n^{\beta_k}(\log n)^{(k-1)/(k+1)}\right).
\]
Shapes may have arbitrary condition numbers and may be chosen adaptively. The upper construction uses real flat SPD grid shapes and one individual shape for each residual demand. There are almost surely no affine dependencies among at most \(k+1\) sample points, so every request admits at least one ellipsoid.

For \(k=2\) this agrees with the previously proved two-dimensional area pair law \(n^{4/3}(\log n)^{1/3}\). For \(d\ge k+1\) the separate supercritical theorem gives exponent \(k-1\) instead; for \(k\ge d+1\), all-k-subset selection is generally impossible under positive density, by a full-dimensional simplex containing an outsider. Here the critical perpendicular codimension is precisely one.

## 1. Physical necessity from all chosen values, not common boundary

Consider a genuine \(k\)-tuple \(p_1,\ldots,p_k\) affinely independent in its hyperplane \(H\). Use orthonormal chord-hyperplane coordinates \((X,Y)\in\mathbb R^{k-1}\times\mathbb R\) with \(Y=0\) the hyperplane. Let an actual selecting ellipsoid have quadratic
\[
 F(X,Y)=X^T A X+2u^T X Y+dY^2+b^T X+B_0Y+c,\qquad
 Q=\begin{pmatrix}A&u\\u^T&d\end{pmatrix}\succ0.
 \tag{1}
\]
At all chosen points its value is strictly negative. It is not assumed possible to make all chosen points lie on a common ellipsoid boundary by shrinking, and we make no such replacement.

For a barycentric projection \(X=\sum_i\lambda_i X_i\) inside the selected simplex with all \(\lambda_i\ge\eta>0\) and sum one, the quadratic barycentric identity in the hyperplane is
\[
 F(X,0)=\sum_i\lambda_i F(X_i,0)
       -\sum_i\lambda_i(X_i-X)^T A(X_i-X).        \tag{2}
\]
The first term is nonpositive and the entire tangential linear term cancels exactly, without needing to bound \(b\) or \(c\).

Restrict the selected tuples to fixed small disjoint neighborhoods of the vertices of a reference \((k-1)\)-simplex, so all their tangent-coordinate simplices are uniformly nondegenerate and bounded. For central barycentric weights \(\lambda_i\ge\eta\), their covariance matrices \(\sum_i\lambda_i(X_i-X)(X_i-X)^T\) are uniformly bounded below by \(c_0 I\). To verify: each is positive definite because an affine spanning simplex cannot have all projections on a nonzero tangent vector equal; compactness of the localized tuple space and positive barycentric weight set gives a uniform minimum eigenvalue. Thus (2) yields
\[
 F(X,0)\le-c_0\operatorname{tr} A                 \tag{3}
\]
at every such projection, uniformly over all selecting ellipsoid coefficients.

Suppose genuine outsiders \(r,s\) project to these central barycentric regions, with opposite normal distances \(Y_r\in[x/2,x]\), \(Y_s\in[-y,-y/2]\). They satisfy \(F(r),F(s)>0\). Using (3) separately at their possibly different projections and dividing by their opposite-sign normal coordinates,
\[
 B_0+2u^TX_r>c_0\operatorname{tr}A/Y_r-dY_r,
 \quad B_0+2u^TX_s<c_0\operatorname{tr}A/Y_s-dY_s.
\]
Subtract and use bounded \(|X_r-X_s|\):
\[
 C\|u\|>c_0\operatorname{tr}A(1/x+1/y)-d(x+y).
\]
It follows that
\[
 \operatorname{tr}A\le C\|u\|\,xy/(x+y)+C dxy.
\]
SPD gives \(A-uu^T/d\succ0\), so \(\|u\|^2\le d\operatorname{tr}A\). Solving the resulting quadratic in \(\sqrt{\operatorname{tr}A/d}\) yields
\[
 \operatorname{tr}A/d\le C_1 xy .                \tag{4}
\]
If \(xy=h^2\), then for small \(h\) the largest eigenvalue \(\lambda_{\max}\) of \(Q\) satisfies \(\lambda_{\max}\ge d\), \(\|A\|\le C_1h^2d<d/2\). A unit maximizing eigenvector \((w,t)\) obeys
\((\lambda_{\max}I-A)w=ut\), hence \(\|w\|\le 2\|u\|/d\le C_2h\). Its direction modulo sign is within \(C_3h\) of the hyperplane normal. The largest eigenvalue is simple: if its eigenspace had dimension at least two it would have a nonzero vector with normal coordinate zero, contrary to \(\lambda_{\max}>\|A\|\). Thus a single physical shape has one definite near-normal direction for every demand satisfying the opposite-side guard condition. This proof uses only actual strictly selected values and genuine guard inequalities, not simultaneous boundary contacts, a bounded ellipsoid center, or an assumed small eccentricity.

## 2. Physical sufficiency by clearance product

For an arbitrary selected affinely independent \(k\)-tuple (no conditioning restriction), let \(H\) be its hyperplane, and \(w_+,w_-\) the minimum positive distances of outsiders from \(H\) on its respective sides. Use default \(D\) if a side is empty, where \(D\) is a fixed constant larger than the support diameter. In a stock with no \(k+1\) affine dependencies, no outsider lies on \(H\).

Use a regular \(h\)-net of unit normal directions modulo sign of cardinal \(O(h^{-(k-1)})\), and fixed grid shape
\[
 Q=h^2I+(1-h^2)N'(N')^T
\]
for each grid normal \(N'\). For a pair of hyperplane normals \(N,N'\) within \(h\), in actual coordinates \((X,Y)\) with normal \(N\), normalize \(Q_{YY}=1\). Its tangent block and cross satisfy \(\|A\|\le C h^2,\ \|u\|\le C h\), by projecting \(N'\) onto the tangent hyperplane. Center the coordinates at any selected point; all coordinates are bounded by the support diameter.

Write \(H_+=\max(w_+,w_-)\), \(\delta=\min(w_+,w_-)\), choosing the sign of the normal coordinate \(Y\) so the wider side is positive. Set
\[
 F(X,Y)=X^T A X+2u^T X Y+Y^2-(H_+/2)Y-C_0h^2.
 \tag{5}
\]
With a fixed large \(C_0\), every selected point has \(Y=0\) and \(F<0\). If \(H_+\delta\ge K_0 h^2\) for a sufficiently large fixed \(K_0\), then \(H_+\ge\sqrt{K_0}h\). For outsider \(Y\ge H_+\),
\[
 Y^2+(2u^TX-H_+/2)Y\ge YH_+/4\ge H_+^2/4,
\]
and for \(Y\le-\delta\) the same expression is at least \(H_+|Y|/4\ge H_+\delta/4\), by choosing \(K_0\) large relative to the support/cross-term bound. The tangent term is nonnegative because \(A\succ0\); the only negative constant is \(-C_0h^2\). Enlarge \(K_0\) to dominate it strictly. All outsiders have \(F>0\); this is a genuine SPD selecting ellipsoid since its quadratic matrix is positive definite and its sublevel has the selected interior points. Changing the sign of \(Y\) just expresses the same grid shape in different coordinates.

Thus deterministically
\[
 E_{k,k}(P)\le C h^{-(k-1)}
 +\#\{k\text{-tuples with }w_+w_-<K_0 h^2\}.     \tag{6}
\]
For residual requests one individual SPD shape exists: center on the affine span near its mean, choose tangential axes sufficiently large for the k points, and make the transverse axis sufficiently small to exclude all outsiders, none of which lies in that span.

## 3. A uniform random affine-span distance estimate

Here work in the actual ambient dimension \(k\). The following estimates hold for iid bounded-density observations of bounded support and a fixed guard \(z\) in the support. Let \(V_j=\operatorname{aff}(p_1,\ldots,p_j)\) and \(R_j=\operatorname{dist}(z,V_j)\) for \(1\le j\le k-1\). These affine spans have the expected dimension almost surely. For each \(j\), with \(c_j=k-j+1\) its codimension,
\[
 \Pr(R_j\le r)\le C_j r^{c_j},\qquad
 \mathbb E R_j^{-a}\le C_{j,a}\quad(0<a<c_j),     \tag{7}
\]
uniformly for \(z\) in the bounded support. The same inequalities with enlarged constants are trivial for large \(r\).

Proof: \(j=1\) follows directly by the density bound in dimension k, and the negative moment by radial integration. For \(j\ge2\), condition on \(V_{j-1}\) (and its generating points). Orthogonally project to its perpendicular space of dimension \(c_{j-1}=k-j+2\), translating the projected flat to the origin. The projected independent \(p_j\) has bounded density and bounded support uniformly over previous points and orientation: its density is bounded by the original density upper bound times the maximum volume of a fiber in the containing bounded ball, and its displacement from the projected prior point is bounded. The new affine-span distance satisfies
\[
 R_j=R_{j-1}|\sin\gamma|,
\]
where \(\gamma\) is the angle between the projected \(z\) vector and projected \(p_j\) vector. Values \(R_{j-1}=0\) or zero projected new vector have probability zero, by induction/density; endpoints on a fixed affine span lower than dimension k also have probability zero. A polar cone-volume bound for directions within angular sine \(u\) of a line in dimension \(c_{j-1}\) gives \(O(\min(1,u^{c_{j-1}-1}))=O(\min(1,u^{c_j}))\), uniformly by bounded density/support. Therefore conditional on previous points,
\[
 \Pr(R_j\le r)\le C \min(1,(r/R_{j-1})^{c_j}),
 \qquad
 \mathbb E[R_j^{-a}\mid V_{j-1}]\le C_a R_{j-1}^{-a}\ (a<c_j).
\]
The latter follows by integrating the conditional small-sine probability (\(\int_0^1 u^{c_j-a-1}du<\infty\)). Since \(c_j<c_{j-1}\), the predecessor's negative \(c_j\)-moment is finite by induction. The former then gives the tail in (7); the negative moments follow either the displayed estimate or integrating the tail. This proves the induction for all required j. Constants are uniform in the fixed guard z.

With all \(k\) points, the resulting hyperplane distance \(R_k\) has codimension one. The final projection-direction estimate gives conditional on \(V_{k-1}\)
\[
 \Pr(R_k\le x)\le C\min(1,x/R_{k-1}).
\]
For a fixed common partial endpoint set of \(E\) points, \(1\le E\le k-1\), integrate the intervening negative first moments from the conditional version above (all intervening codimension at least two). Therefore
\[
 \Pr(R_k\le x\mid p_1,\ldots,p_E)
      \le \min(1,Cx/R_E).                     \tag{8}
\]
The analogous estimate for an independently chosen entire simplex, no shared endpoints, is \(O(x)\) uniformly conditional on fixed \(z\), by (7).

In particular, two independently completed hyperplanes with \(1\le E\le k-1\) common endpoint observations are both within respective widths \(x,x'\) of the same independent guard with probability
\[
 O(xx'(1+\log(D/\min(x,x'))_+)).                 \tag{9}
\]
To verify: condition first on guard \(z\), then shared endpoints. The remaining endpoint groups are independent, giving product of (8). If \(E\le k-2\) then \(c_E\ge3\), so \(\mathbb E R_E^{-2}\) is uniformly finite by (7), giving \(O(xx')\). For \(E=k-1\), codimension two gives \(\Pr(R_E\le r)\le Cr^2\). If \(x\le x'\), the ranges \(R_E\le x,\ x<R_E\le x',\ R_E>x'\) can be bounded with dyadic shells: the first costs \(O(x^2)\le O(xx')\); in the middle, shell radius \(r\) contributes at most \(C(x/r)r^2=O(xr)\), summing geometrically to \(O(xx')\); above \(x'\), every shell costs at most \(C(xx'/r^2)r^2=O(xx')\), with \(O(1+\log(D/x'))\) shells. Constants in the min bounds are absorbed by rescaling the width cutoffs. This proves (9) without assuming a density for \(R_E\) itself or a well-conditioned shared simplex. This low-tail estimate is needed only for the upper variance, not the localized lower construction.

## 4. Localized lower witness setup and mean

Scale an interior positive-density ball for notation and choose a fixed nondegenerate \((k-1)\)-simplex in its interior hyperplane \(Y=0\). Take \(k\) disjoint small endpoint boxes around its vertices. Their tangential coordinates remain affinely independent and uniformly well-conditioned; their normals are all close to the reference normal, and their hyperplanes are graphs \(Y=\gamma+\beta\cdot X\) over the fixed tangent plane. Let a fixed small open patch of slopes \(\beta\in\mathbb R^{k-1}\) be allowed. Partition into disjoint full cubes of side \(h\), discarding boundary partial cubes; there are \(B=\Theta(h^{-(k-1)})\) bins. The slope-to-normal map is uniformly bi-Lipschitz on this fixed patch.

The probability that endpoints in their respective boxes form a hyperplane with slope in any prescribed full bin is \(\Theta(h^{k-1})\), uniformly. For the lower bound condition on the first endpoint in a smaller box and all other tangential coordinates in their fixed smaller vertex boxes; the normal coordinates of the remaining k−1 endpoints satisfying a slope bin are parametrized by \(Y_i=Y_1+\beta\cdot(X_i-X_1)\), with determinant bounded above and below by uniform nondegeneracy. Choose the slope patch small enough to keep these normal coordinates inside the endpoint boxes. Positivity/boundedness of density and this Jacobian give the bound. The upper may also be seen by fixing one endpoint; all other endpoints must have projection difference \(O(h)\) along the bin-midpoint normal, each costing \(O(h)\).

For each such tuple use a fixed central barycentric region in its actual simplex (all barycentric weights at least a fixed \(\eta<1/k\)); its \((k-1)\)-volume is bounded above and below uniformly by simplex nondegeneracy. Opposite-side guard regions are over these central projections with indicated transverse distance bands; they lie within the positive-density ball for small widths. Their iid probabilities are \(\Theta(x)\) and \(\Theta(y)\).

Take \((k+2)m\) independent observations divided into k separate endpoint role groups and two opposite guard role groups, each of size m. Set
\[
 c_*=(k+2)/(k+1),\quad h=(m^{k+2}\log m)^{-1/(k+1)},
 \quad B=\Theta(h^{-(k-1)}),\quad
 \varepsilon=1/(100(k+1)),\quad w=h m^\varepsilon .
\]
Use \(K=\Theta(\log m)\) dyadic levels \((x_j,y_j)=(h 2^j,h2^{-j})\), for \(0\le j\le\lfloor\varepsilon\log_2m\rfloor\). Their products are \(h^2\), both widths at most w. Use half-open positive-side bands \([x_j/2,x_j)\) (negative side \([-y_j,-y_j/2]\)); the bin and level of a witness tuple are unique except probability-zero boundaries, which can also be assigned consistently. A tuple is a witness when its endpoint boxes, slope bin, and two central guard bands all hold. The probability per bin and level for fixed distinct role labels is \(\Theta(h^{k-1}x_jy_j)=\Theta(h^{k+1})\), by the conditional estimates just proved. Thus for the number \(Z_I\) of witnesses in a bin \(I\) over all levels,
\[
 \mathbb E Z_I=\Theta(K m^{k+2}h^{k+1})=\Theta(1).
 \tag{10}
\]

## 5. Full same-bin overlap analysis and occupied-bin concentration

Two labeled tuples have \(E=0,\ldots,k\) common endpoint labels and \(G=0,1,2\) common guard labels, only within the same roles. For fixed type there are at most \(m^{2k+4-E-G}\) ordered tuple pairs. Fully disjoint pairs are independent and contribute at most \((\mathbb E Z_I)^2\); identical label tuples cannot be witnesses at distinct levels and contribute just \(\mathbb E Z_I\).

For all remaining types, conditional on endpoints each distinct guard costs \(O(w)\) (a strip in a fixed bounded support), yielding \(O(w^{4-G})\). For \(E\ge1\), fix one common endpoint. Both hyperplane normals are within \(O(h)\) of the bin midpoint direction, so every other distinct endpoint differs from that common point by at most \(C h\) in projection onto the midpoint normal. Conditioning on the common endpoint, the other \(2k-E-1\) distinct observations lie in strips of width \(O(h)\), so the endpoint cost is \(O(h^{2k-E-1})\). For \(E=0,G\ge1\), a common guard lies within \(w\) of both planes; in the bin-midpoint normal coordinates this forces the second tuple's first endpoint projection within \(O(w)\) of the first tuple's first endpoint projection. Condition first on the entire first tuple, which has angular cost \(O(h^{k-1})\). The second first endpoint costs \(O(w)\); its other k−1 endpoints each cost \(O(h)\) as above. Thus joint endpoint cost is \(O(h^{2k-2}w)\).

The resulting joint probability bounds are
\[
 \begin{array}{c|c|c}
 E&G&\text{bound}\\\hline
 0&1,2&O(h^{2k-2}w^{5-G})\\
 1,\ldots,k&0,1,2,\ E+G\le k+1&O(h^{2k-E-1}w^{4-G})
 \end{array}
\]
where the restriction in the second row omits only the identical tuple. Multiplying by label counts, using \(h\le m^{-c_*}\), the respective exponent bounds in m are
\[
 \frac{-k-2+G}{k+1}+\varepsilon(5-G),\qquad
 \frac{E+G-k-2}{k+1}+\varepsilon(4-G).
\]
Both are strictly negative in their allowed ranges, even after \(O(K^2)\) level choices. Thus \(\mathbb E Z_I^2=O(1)\) uniformly in I; Cauchy–Schwarz and (10) show positive probability bounded below for a witness in each bin.

Let \(W\) count occupied bins. Its expectation is \(\Omega(B)\). For each label a, let \(D_a\) count all witnesses containing it over all bins/levels. Replacing observation a by an independent copy changes W by at most \(D_a+D'_a\), so Efron–Stein gives \(\operatorname{Var}W\le2\sum_a\mathbb E D_a^2\). In this sum only pairs of tuples with at least one shared label matter, weighted by overlap count at most k+2. We may ignore slope-bin restrictions altogether, introducing **no** factor \(B^2\), since every witness tuple occurs in at most one actual bin. For \(E\ge1\) bound the joint probability by \(O(w^{4-G})\) just conditioning on endpoint locations. For \(E=0,G\ge1\), condition first on one common guard z; each independent endpoint tuple's hyperplane is within w of z with probability \(O(w)\) by section 3 (no common endpoints). The remaining \(3-G\) distinct guards cost \(O(w^{3-G})\); total \(O(w^{5-G})\). Therefore the weighted sum is bounded by the finite overlap-type sums of
\[
 K^2 m^{2k+4-E-G}w^{4-G}\quad(E\ge1),\qquad
 K^2 m^{2k+4-G}w^{5-G}\quad(E=0,G\ge1).
\]
Compared with the polynomial exponent \(2c_*(k-1)=2k-4/(k+1)\) of \(B^2\), the excess exponents are respectively
\[
 -E+G/(k+1)+\varepsilon(4-G),\qquad
 -1+(G-1)/(k+1)+\varepsilon(5-G).
\]
Both strictly negative for k≥2 in the listed ranges. Including logarithmic factors, \(\operatorname{Var}W=o(B^2)\). Consequently \(W=\Omega(B)\) with high probability by Chebyshev.

Choose one witnessed k-tuple per occupied bin. By (4) and product \(x_jy_j=h^2\), every physically selecting SPD shape must have its unique largest-eigenvalue axis within \(O(h)\) of each witnessed simplex normal; the slope patch is bi-Lipschitz, and the bins are side h in fixed dimension k−1. Thus one shape covers at most a constant number of occupied-bin demands. The palette count is at least \(c B\) on this event, proving the asserted sharp lower in high probability and mean for sample sizes \((k+2)m\). General n follows by ignoring a bounded number of samples and using monotonicity: restricting selected ellipsoids from a larger to a smaller stock preserves every request of the smaller stock.

## 6. Matching upper: concentration of small clearance products

Set \(h=(n^{k+2}\log n)^{-1/(k+1)}\), \(B=\Theta(h^{-(k-1)})\), \(s=K_0 h^2\), and apply the deterministic grid (6). It suffices to bound residual product-clearance demands.

First count those with one side clearance at most \(s/D\), including any bad request with a side empty (whose default clearance is D). Such requests are bounded by ordered \((k+1)\)-tuples with one outsider in a width-\(s/D\) strip about their hyperplane, expected at most \(C n^{k+1}s=o(B)\) by bounded density. Markov controls them by \(o(B)\) in probability.

For all other bad requests both guards exist. Choose dyadic levels \(x_j=2^j s/D,\ y_j=2s/x_j\) covering positive clearance \((s/D,D]\), using \(K'=O(\log n)\) levels. Each width is between constants times s and bounded above by \(2D\). If the positive minimum is in \((x_j/2,x_j]\) and its product with the negative minimum is below s, the negative minimum is below \(y_j\). Thus every such bad request supplies at least one ordered distinct-label \((k+2)\)-tuple with k endpoints and two opposite-side guards whose respective distances are at most \(x_j,y_j\). Use a measurable normal-sign convention for each ordered hyperplane; bounds do not depend on the sign. Let \(Z_{\rm all}\) count these tuples over all levels; no barycentric constraint needed for the upper. Conditional on endpoints, each level costs \(O(x_j y_j)=O(s)\), so
\[
 \mathbb E Z_{\rm all}=O(n^{k+2}s K')=O(B).      \tag{11}
\]

To prove it is \(O(B)\) with high probability, randomly partition observations into k+2 disjoint equally sized roles of size \(m=\lfloor n/(k+2)\rfloor\), independent of positions, discarding at most k+1 leftovers. Let \(Z_c\) count quadruple-or-higher witnesses restricted to those roles. Conditional on the full stock,
\[
 \mathbb E[Z_c\mid P_n]=\pi_n Z_{\rm all},\qquad
 \pi_n=m^{k+2}/[n(n-1)\cdots(n-k-1)],
\]
where \(\pi_n\) stays bounded below by a positive constant depending only on k. Therefore \(\operatorname{Var} Z_{\rm all}\le\pi_n^{-2}\operatorname{Var}Z_c\) by conditional variance. The distribution of \(Z_c\) is the same as with fixed independent iid role groups. In its variance disjoint tuples are independent, even across levels. For all remaining pairs let E be common endpoints and G common guards, as before; count at most \(m^{2k+4-E-G}\) label pairs and \(O((K')^2)\) level pairs. For their widths \(x,y,x',y'\) we have \(xy=x'y'=2s\). The complete joint probability bounds are:

* \(G=0,E\ge1\): four independent guards given all endpoints cost \(O(xyx'y')=O(s^2)\).
* \(G=1,E=0\): condition on the common guard; each independent hyperplane's line-proximity probability \(O(x),O(x')\) follows from section 3 (or \(y,y'\) if the common guard is negative). Remaining distinct guards conditionally cost \(O(yy')\). Thus \(O(s^2)\).
* \(G=1,1\le E\le k-1\): condition on shared guard and use the integrated shared-partial-span estimate (9) for the two hyperplanes, then the two independent nonshared guards; total \(O(s^2\log(1/s))\).
* \(G=1,E=k\): identical hyperplane; common guard costs \(O(\min(x,x'))\), other two \(O(yy')\), or the reverse; together \(O(s^2/\max(x,x'))=O(s)\) because widths are at least a constant times s.
* \(G=2,E\ge1\): condition on endpoints; the two shared guards are in respective strip intersections of at most minimum widths, cost \(O(\min(x,x')\min(y,y'))=O(s)\).
* \(G=2,E=0\): condition first on one shared guard. The two independent hyperplanes cost \(O(xx')\); then the other shared guard costs \(O(\min(y,y'))\). Reverse the conditioning to obtain the alternative \(O(yy'\min(x,x'))\). Their minimum is \(O(s\min(x,x',y,y'))=O(s^{3/2})\), since width products equal \(2s\).

These bounds use genuinely independent observation groups conditional on the named shared labels. The partial-span estimate includes arbitrary near-degeneracies of shared endpoints, not only localized lower-witness tuples. The sums of label and level counts times these bounds are all \(o(B^2)\). To see the explicit polynomial margins, write \(c_*=(k+2)/(k+1)\), so \(s=O(n^{-2c_*})\) and \(B^2\) has polynomial exponent \(2k-4/(k+1)\). The combined \(O(s^2\log(1/s))\) cases have at most \(n^{2k+3}\) label choices, giving exponent at most \(2k-1-4/(k+1)\). The \(G=1,E=k\) case has exponent at most \(k+1-2/(k+1)\). The \(G=2,E\ge1\) case has exponent at most \(2k-1-2/(k+1)\). The \(G=2,E=0\) case has exponent at most \(2k-1-3/(k+1)\). Every listed exponent is strictly below \(2k-4/(k+1)\) for k≥2; all extra logarithms are harmless. Thus \(\operatorname{Var}Z_c=o(B^2)\), and consequently \(\operatorname{Var}Z_{\rm all}=o(B^2)\). Equation (11) and Chebyshev prove \(Z_{\rm all}=O(B)\) with high probability using a fixed constant, not merely in mean.

Combine the grid, single very-close guard contribution and dyadic opposite-guard contribution. This proves the stated high-probability and expectation upper and completes the sharp law.

## Scope

The essential exponent balance in critical codimension one is \(n^{k+2}h^{k+1}\log n\asymp1\): k endpoints, two guards, k−1 normal-direction coordinates, and logarithmically many asymmetric width products. In supercritical codimension at least two a continuously variable normal sphere enables the proved \(k-1\) exponent instead. The lower bound here is a genuinely physical SPD obstruction, using central simplex variance at both guard projections without any simultaneous boundary hypothesis. The upper variance uses the uniform affine-span distance tail and truncated negative moment estimates, so it does not discard nearly affinely dependent selected subsets.