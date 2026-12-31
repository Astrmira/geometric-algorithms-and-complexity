# A trigonometric macro bitangent bank: exact parabola selector, physical 2+2 catalog, and even-bank obstruction

This packet isolates a precise same-template reciprocal mechanism for C6. The trigonometric macro curve itself is genuinely neighborly, and its local bitangent normal ratios trace exactly the parabolic selector curve used in the earlier tree construction. Its independent, identically rotated child shapes nevertheless impose a new elementary restriction on reciprocal **same local index pair** contacts. We also give the full positive product of the two local strict pair banks, including different local pairs. This is not a universal independence bound or an assertion about arbitrary nonidentical banks.

## 1. Exact trigonometric bitangent normal

It is convenient to use the sphere of radius \(\sqrt2\) in \(\mathbb R^4\); a final common dilation makes it the unit sphere. Put
\[
 p(\theta)=(\cos\theta,\sin\theta,\cos2\theta,\sin2\theta).
\]
For any two distinct angles a,b modulo \(2\pi\), the affine score on the curve
\[
 f(\theta)=(1-\cos(\theta-a))(1-\cos(\theta-b))
\]
is nonnegative, vanishes precisely at those two macros, and vanishes to order exactly two at each. Since it is a trigonometric polynomial of degree two, it is an actual affine score on p. Thus every two distinct macros in a finite distinct bank form a strict exposed pair.

The bitangent affine score is unique up to nonzero scalar, even without an outsider condition: multiply a degree-two trigonometric polynomial by \(e^{2i\theta}\) to get a complex polynomial of degree at most four in \(e^{i\theta}\). Double vanishing at two distinct unit arguments forces that polynomial to be a scalar times the product of their two squared linear factors. For real scores the proportionality is real. In ambient affine coefficients this means the two macro value equations and two tangent equations are four independent homogeneous linear constraints on five unknowns. In particular their unique normal line is well-defined and the strict outsider sign fixes its orientation whenever the finite macro bank has at least three distinct points.

Rotate coordinates so a=0 and let \(\Delta=b-a\). The cosine/sine coefficients on the two harmonic pairs are
\[
 (A,B,D,E)=(-(1+\cos\Delta),-\sin\Delta,
                    \tfrac12\cos\Delta,\tfrac12\sin\Delta).
\]
The axial tangent and its two complementary tangent directions at \(p_0=(1,0,1,0)\) are
\[
 p'(0)=(0,1,0,2),\qquad e_c=(1,0,-1,0),\qquad e_s=(0,2,0,-1).
\]
The last two lie in the tangent space of the sphere and are perpendicular to the axial tangent. With \(n=(A,B,D,E)\) the affine score's normal, its relative axial curvature is \(f''(0)=1-\cos\Delta>0\). Put \(t=\cot(\Delta/2)\), finite for distinct angles modulo \(2\pi\) (it may be zero). Directly using \(\cos\Delta=(t^2-1)/(t^2+1)\) and \(\sin\Delta=2t/(t^2+1)\) gives
\[
 \boxed{\quad
   \frac{n\cdot e_c}{f''(0)}=\frac{1-5t^2}{4},\qquad
   \frac{n\cdot e_s}{f''(0)}=-\frac52t .
 \quad}
\]
At the other macro b, in its corresponding rotated local frame, the parameter is −t. This is an exact projective normal parabola, not an approximation by a small arc or a tree-scale estimate.

## 2. Actual child points and their strict local pair selectors

Fix a local finite bank \((x_\ell,y_\ell,z_\ell)\), with distinct real axial x_\ell shared by every macro. Rotate each local coordinate frame by \(R_a\), the block-diagonal rotation through a and 2a on the two harmonic planes. Around macro p(a), choose actual sphere points with the uniform expansions
\[
 P_{a\ell}(\epsilon)=p(a)+\epsilon x_\ell p'(a)+
    \epsilon^2\big(\tfrac12x_\ell^2 p''(a)+
             R_a(y_\ell e_c+z_\ell e_s)\big)+o(\epsilon^2).
\]
The formula is attainable by rational sphere coordinates for rational local data and rational half-angle macro parameters. Indeed write
\[
 w_{a\ell}=R_a\big(\epsilon x_\ell p'(0)+
   \epsilon^2[(\tfrac34x_\ell^2+y_\ell)e_c+z_\ell e_s]\big),\qquad
 P_{a\ell}=\frac{(1-d)p(a)+w_{a\ell}}{1+d},\quad d=\|w_{a\ell}\|^2/8 .
\]
Here w is tangent to p(a) and this expression has norm squared two exactly. Its second-order expansion is the one displayed, since the axial second derivative has tangential component \(3e_c/2\) and radial component \(-5p_0/2\). Rational half-angle \(u=\tan(a/2)\) gives rational cos a,sin a and cos2a,sin2a, and all formulas are rational.

For macro pair (a,b), the local scalar heights at a corresponding to the bitangent support normal, after dividing the quadratic residual by \(f''(a)/2\), are
\[
          H_\ell(t)=x_\ell^2+\frac{1-5t^2}{2}y_\ell-5t z_\ell.
\]
At b they are \(H_\ell(-t)\).

For any distinct local indices l,m, a strict lower pair at t means the affine line through \((x_l,H_l(t)),(x_m,H_m(t))\) lies strictly below all other height labels. Weak lower pairs allow equality at extra labels. These are ordinary univariate lower-convex-hull contact edges, not a claimed actual sphere until the following lifting argument.

### Necessity, including weak second-order ties

Any actual tetrahedral facet with two local labels at each of two distinct macros, recurring at arbitrarily small ε, has normalized affine support coefficients tending subsequentially to the unique bitangent affine score of §1. Indeed the macro values vanish at a,b, and subtracting the two same-macro equalities and dividing by ε forces the respective tangent derivatives to vanish. The normed limit is nonzero and the polynomial root argument gives positive proportionality to f (the third macro gives strict positive orientation). To get the local inequality without needing a convergence rate of the actual coefficients, at a subtract the affine interpolation in the x indices through the two contacted labels from each support score. The constant and ε-linear terms cancel exactly for the actual coefficients, even if those coefficients have not converged at any prescribed rate. Dividing by ε² and using the expansions gives precisely the residual of the heights H(t) from their line through the pair. All actual outsider scores are nonnegative, so the limiting residuals are nonnegative. Likewise at b they give the weak lower-pair property in H(-t).

Thus every recurring actual 2+2 facet has a pair from each of the two weak local selector banks.

### Sufficiency of independently strict pairs, including different pairs at the two macros

Conversely choose any strict lower pair l,m in H(t) and any strict lower pair r,s in H(-t), not necessarily the same indices. For small ε the four specified labels are affinely independent: in their homogeneous rows, subtract the two same-macro pair rows within each group and divide by the corresponding nonzero ε times axial difference. The limiting rows encode two macro value constraints and the two independent derivatives of §1. Their rank is four. Hence a unique affine support candidate through these four contacts exists, with normalized coefficients converging to the oriented bitangent normal. All labels in other macros are strictly above the support at the limit because f is strictly positive there. Within each contacted macro, subtract the affine interpolation through its pair before dividing by ε² as in the necessity argument. The resulting limiting residual is strictly positive at every other child label by the strict lower pair hypothesis. Thus every outsider is strictly above at sufficiently small ε and the four labels are a genuine strict tetrahedral facet.

Consequently, if the two local selector banks at all the finitely many macro pair parameters have no three collinear height labels, then the entire actual 2+2 facet catalog for small ε is **exactly the Cartesian product of the two local lower-hull edge sets per macro pair**. Different macro pairs and all finite choices share one sufficiently small threshold. The proof gives both necessity and sufficiency on the actual sphere. Other facet patterns (three or four macro groups, or wholly within one macro) are not classified by this statement.

## 3. The even-bank average sharply restricts same-index reciprocity

Now suppose the **same unordered local pair** {l,m} is contacted at both macro endpoints. At t and −t its respective interpolated lower residuals are nonnegative by §2; if the pairs are locally strict, each residual is strictly positive away from l,m. Average those two linear interpolations at every x. Interpolation is linear in the heights, so this gives a lower support through l,m of
\[
         \frac{H_\ell(t)+H_\ell(-t)}2
              =x_\ell^2+\frac12y_\ell-\frac52t^2 y_\ell.
\]
This is a linear score after lifting the local labels to the actual three-dimensional ordinary stock
\[
                   (x_\ell,x_\ell^2,y_\ell)\in\mathbb R^3.
\]
In the strict case, the pair is a true exposed edge of this stock, regardless of its other degeneracies. In the weak case, if these ordinary lifted points are in affine general position through four labels, the proper exposed face has at most three affinely independent labels. The pair is again a true edge (small simplex stocks are immediate). Every label is a true ordinary vertex of this lifted stock: the affine functional in its first two coordinates \(x^2-2x_\ell x+x_\ell^2\) exposes precisely the distinct x_\ell.

The planar graph of this three-dimensional convex hull has at most 3k−6 edges when full-dimensional, and a proper four-coloring (small/lower-dimensional cases no worse). Thus there exists one subset of at least k/4 local labels such that selecting it identically in **every** macro avoids all actual reciprocal same-index 2+2 facets satisfying the weak lifted general position property, or all those with strict local selectors even in a degenerate bank. Indeed any such completely selected facet would include an even-bank graph edge in that fixed subset.

This obstruction is not a graph cover for different-index products from §2, nor a statement about all actual facets. In particular the full 2+2 product frequently contains many different-pair contacts. Also two independently chosen nonidentical local templates, reflected frames other than the same harmonic rotations, or higher-order perturbations in a genuinely degenerate even lifted hull fall outside the stated obstruction.

There is a mild generalization of the averaging observation: for any scalar banks \(H_\ell(t)=C_\ell+A_\ell t+B_\ell t^2\) with common distinct axial x, strict reciprocal same-pair support at t and −t gives a true edge in the ordinary three-dimensional stock \((x,C,B)\) by averaging. The graph of accessible strict pairs is planar even if individual \((x,C,B)\) labels are not all vertices; nonvertices cannot form a strict two-label exposed face. The specific spherical construction above additionally handles weak local ties under the indicated general position and supplies a literal positive product catalog.

## 4. Independent exact rational controls

The checker uses rational half-angle choices and the exact sphere formula of §2, with random-seeded small rational local heights chosen so all \((x,x^2,y)\) four-row affine ranks are full and the finitely many local hinge residuals are nonzero. It computes each of the two strict selector pair sets by exact rational interpolation signs; independently enumerates the true three-dimensional even-lift hull edges; checks every predicted reciprocal same-index pair is in that planar edge graph and all its averaged residuals strict; forms the full predicted product for every macro pair, including unequal local pairs. It then enumerates all actual four-dimensional facets by integer homogeneous cofactors and tests every actual outsider sign. The literal actual 2+2 catalog is required to coincide with the complete predicted product, not merely contain designated examples.

Four true rational banks of 18,20,24,25 points use ε=2^{-14}; the actual full facet inventory is respectively 76,102,135,126. There are 147 predicted/actual 2+2 facets: 4 same-index and 143 different-pair products, all verified. The even-lift ordinary graphs have 12,9,12,9 edges. The physical replay includes 2,040 exact local hinge comparisons, 15 strict averaged outsider residuals for reciprocal same pairs, and 598,530 exact actual four-dimensional outsider signs. No finite test is taken as a substitute for the limiting argument.

The fixed highly symmetric macro shape gives a natural bridge from pair selector design to actual four-dimensional facets, but identically rotated same-pair banks cannot solve the polynomial-rate problem by that one mechanism. The remaining freedom of genuinely different local banks and different-index products is not resolved here.
