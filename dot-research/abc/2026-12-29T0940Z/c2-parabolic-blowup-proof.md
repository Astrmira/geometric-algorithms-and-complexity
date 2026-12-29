# C2: an exact parabolic blow-up invariant for ten moving equations

This note isolates the remaining transverse-error issue in a genuinely spherical scaling model. It gives the exact limiting ten-equation first moment in terms of a finite parabolic table, and closes the pure longitudinal quadratic-relation branch of that table model. It does not assert the unrestricted bare first-moment endpoint.

## Finite parabolic table and physical scaling

Fix finitely many labeled triples \((T_i,Y_i,Z_i)\) with positive probabilities \(p_i\) summing to one. Write \(\mathbb E\) for their weighted average. Assume there are at least two distinct \(T_i\); a constant \(T\) is an affine two-dimensional stock in the table model. Queries are a finite strict bank of scores
\[
 Q_j(T,Y,Z)=a_j+b_jT+c_jT^2+d_jY+e_jZ .
\]
Only nonconstant queries need be retained. Set
\[
 \psi=\min_{\substack{c^2+d^2+e^2=1\\ a,b\in\mathbb R}}
       \mathbb E|a+bT+cT^2+dY+eZ|.
 \tag{1}
\]
The minimum exists: the directions form a compact sphere, and \(\mathbb E|a+bT|\) is a norm on \(\mathbb R^2\) when \(T\) takes two distinct values with positive probabilities. Thus the optimizing \(a,b\) stay bounded. The coefficients \(a,b\) in (1) are free and are not the query coefficients.

For \(s>0\) use the actual spherical points
\[
 (t,y,z)=(sT,s^2Y,s^2Z),\qquad
 L=t^2+y^2+z^2,\qquad
 x_s=\frac{(2t,2y,2z,1-L)}{1+L}\in S^3 .
\]
These are the physical stereographic lifts from the monograph. Fix the coefficient inner product making the following fourteen quadratic restrictions orthonormal:
\[
 \frac{1}{(1+L)^2}\big(1,t,L,y,z,\ tL,ty,tz,\ L^2,Ly,Lz,y^2,yz,z^2\big).
 \tag{2}
\]
This is a genuine fixed basis of the quadratic restriction space, independent of \(s\) and the sample. Indeed the homogeneous rows \(1,t,L,y,z\) have the sphere relation eliminating \(t^2\), leaving these fourteen quadratic monomials. Any other prescribed fixed coefficient inner product is uniformly equivalent; the limiting constant below uses convention (2).

Let \(M^\star(s)\) be the infimum, over all systems of ten orthonormal quadratic restrictions, of \(\mathbb E\max_{1\le j\le10}|F_j(x_s)|\). The orthonormal frames form a compact manifold, so the infimum is attained.

**Exact limiting residual:**
\[
 \boxed{\displaystyle
          \lim_{s\downarrow0}\frac{M^\star(s)}{s^2}
                    =\frac{\psi}{\sqrt{10}} .}
 \tag{3}
\]
In particular the ten-equation condition is not a consequence of making the spherical cluster arbitrarily small: the remaining coefficient \(\psi\) measures a genuine table-level affine dependence.

### Upper direction

Take a minimizer \(a,b,c,d,e\) of (1). The low-coordinate restriction with numerator
\[
       s^2a+sb\,t+cL+dy+ez
\]
has coefficient norm tending to one. Its normalized evaluations divided by \(s^2\) converge at every label to \(a+bT+cT^2+dY+eZ\). The last nine basis restrictions in (2) have evaluations \(O_{\rm table}(s^3)\), since \(t=O_{\rm table}(s)\) and \(L,y,z=O_{\rm table}(s^2)\). Form the ten-dimensional subspace spanned by the normalized low restriction and those nine orthogonal coordinates. Rotate its orthonormal basis so that the coefficient of the first (low) restriction is \(1/\sqrt{10}\) in every resulting row. Such an orthogonal matrix exists by completing the unit vector \((1,\ldots,1)/\sqrt{10}\). The other nine contributions vanish after division by \(s^2\). Taking the mean of the maximum of the ten absolute evaluations proves the upper limit in (3).

### Lower direction

Every ten-dimensional subspace of fourteen-space meets the five-dimensional low coordinate space nontrivially. For an optimal orthonormal frame take a unit restriction \(G_s\) in this intersection. As a unit linear combination of the ten rows,
\[
       |G_s(x_s)|\le \sqrt{10}\max_j|F_j(x_s)|
\]
at each site. Write its low coefficients as \((A_s,B_s,C_s,D_s,E_s)\), with squared sum one. The upper construction implies \(\mathbb E|G_s(x_s)|=O_{\rm table}(s^2)\). Since every probability is fixed positive, the evaluation at each site has that bound (with a table-dependent constant). Multiply by the denominators in (2). At every site,
\[
 A_s+B_s sT_i=O_{\rm table}(s^2),
\]
because the last three numerator terms are \(O_{\rm table}(s^2)\). Two distinct keys imply \(B_s=O_{\rm table}(s)\) and then \(A_s=O_{\rm table}(s^2)\). Thus \(C_s^2+D_s^2+E_s^2\to1\). Pass to a convergent subsequence of the bounded vectors
\[
       (A_s/s^2,\ B_s/s,\ C_s,\ D_s,\ E_s)
\]
along a lower-limit sequence. Its resulting polynomial is an admissible direction in (1), and \(\mathbb E|G_s|/s^2\) tends to that polynomial's absolute mean. It is at least \(\psi\), proving the lower limit. No lower bound on a Vandermonde determinant uniform across different tables is used or needed; this is a limit for each fixed finite table.

For a different fixed coefficient norm, one can repeat this argument after using the quotient norm modulo the nine high-coordinate restrictions, or simply use equivalence of norms for the bounded-ratio conclusions. The exact \(1/\sqrt{10}\) constant is stated only for (2).

## Margin and a scale-invariant geometric ratio

For each query replace its score by the actual affine spherical score
\[
       S_{j,s}=\frac{s^2a_j+sb_jt+c_jL+d_jy+e_jz}{1+L}.
\]
Its signs agree with the given table for all sufficiently small \(s\), since
\(S_{j,s}/s^2\to Q_j\) at every site. Its spatial normal in the four affine sphere coordinates is
\[
 \frac12(sb_j,d_j,e_j,s^2a_j-c_j).
\]
Divide by the norm of this vector. Define the positive finite table margin constant
\[
 \Gamma=\min_{\substack{i,j\\c_j^2+d_j^2+e_j^2>0}}
               \frac{2|Q_j(T_i,Y_i,Z_i)|}
                    {\sqrt{c_j^2+d_j^2+e_j^2}} .
 \tag{4}
\]
Assume there is at least one query with a nonzero displayed three-vector. The rest have only constant and linear key terms; their normalized physical margin divided by \(s^2\) tends to infinity for a nonconstant score. Constant traces cost at most one mark and can be omitted. Thus the common true normalized margin of our finite physical query bank satisfies
\[
          \gamma_s/s^2\longrightarrow\Gamma,\qquad
 \boxed{\displaystyle
          \frac{M^\star(s)}{\gamma_s}
                 \longrightarrow\frac{\psi}{\sqrt{10}\,\Gamma}.}
 \tag{5}
\]
If every query has \(c_j>0\), its negative side omits the south pole, and under inverse stereographic projection is a bounded open ball in real three-space (the coefficient of \(L=t^2+y^2+z^2\) is positive). General strict affine tests on \(S^3\) are also preserved by the construction.

In particular, a sequence of finite tables with \(\psi/\Gamma\) uniformly bounded and superlinear hitting cost relative to \(R\) would give an actual counterexample to the ten-equation first-moment endpoint: choose the physical scaling separately sufficiently deep for each table so that all signs, the weighted depths, and the bounded ratio persist. Conversely, in this arbitrarily deep parabolic lifting scheme, a fixed hard table cannot be made to satisfy an arbitrarily smaller residual-to-margin ratio merely by shrinking \(s\) farther. For every table (5) specifies its actual limiting value; it is not a uniform rate of convergence over tables or a characterization of every possible spherical degeneration.

For rational probabilities this reduction can be interpreted literally on equally weighted labels by taking multiplicities. Positive irrational probabilities may be used for the limiting identities; for upper net bounds one can replace them by positive rational probabilities within a fixed multiplicative factor and halve the absolute mass threshold, costing only a constant factor. All sites and query coefficients in the rational replay below are fixed finite data.

## A solved branch of the limiting table problem: pure longitudinal quadratics

Write \(\eta=\Gamma/2\). For queries having a nonzero triple in (4), divide by its norm, so all separated score values have absolute value at least \(\eta\) and \(|c_j|\le1\). Queries depending only on \(T\) retain their exact signs under any replacement of the quadratic height.

Suppose the table satisfies
\[
              \psi_T:=\min_{a,b}\mathbb E|T^2+a+bT|\le K\eta.
 \tag{6}
\]
Then, for this finite table, independently of the range or distribution of \(Y,Z\),
\[
                          \boxed{\tau\lesssim_K R.} \tag{7}
\]
This is a conclusion about the complete strict separated query bank with the indicated normalization, not just queries with positive quadratic coefficient.

To see it, use an optimizing monic quadratic. If it has two real roots, assign each key to its nearer root \(r\) (a double root is allowed). The squared distance is bounded by the absolute product of its two root distances. If it has no real root, write it as \((T-r)^2+u\), \(u>0\), and use just the vertex \(r\). In either case, the resulting assignment satisfies
\[
                         \mathbb E|T-r|^2\le\psi_T .
 \tag{8}
\]
There are at most two common groups.

On any group with key radius \(|T-r|\le D\), put \(t'=T-r\), and regard the quadratic height as \(f(t')=(t')^2\), absorbing its constant and linear terms \(r^2+2rt'\) into the score. Partition the key interval into boxes of length at most \(\eta/(16D)\) when \(D>0\); there are \(O(2+D^2/\eta)\) boxes. For any pair of occupied boxes choose representatives and use the single affine interpolant of \(f\) at those two keys (a constant for one box). Both \(f\) and the interpolant are \(2D\)-Lipschitz on the key interval, so the height difference on those two boxes is at most \(\eta/4\). Passing to the genuine three-dimensional projected points \((T,Y,Z)\) preserves every query sign on this two-box restriction because \(|c_j|\le1\). This argument does not require any bound on the transverse coordinates \(Y,Z\).

On every restriction to \(h\) labels the co-occurring shallow pair count is therefore
\(O_L(h(2+D^2/\eta))\), by summing the three-dimensional affine-halfspace shallow-pair bound of the monograph's paired projection theorem over box pairs. Each label is counted only once per partner box. The packing/repair conclusion of the same theorem yields the required depth cost \(O((n/k)\ln(2+D^2/\eta))\) on this group. Equivalently, this is its two-box height proof with one longitudinal coordinate, not a change to the query family.

Now group keys in successive radius layers with upper cutoffs \(2^j\max(\sqrt{\eta},\sqrt{\psi_T})\), \(j\ge0\), and split each group between the at most two assigned roots. Use layer depth shares proportional to \(2^{-j}\), summing to one. From (8) the fractions at \(j\ge1\) are at most \(2^{-2(j-1)}\). The sum of all layer net costs is bounded by
\[
 C R\sum_{j\ge0}2^{-j}[\ln(2+\psi_T/\eta)+1+j],
\]
after the constant split across the two root groups. A zero-radius group is already a two-dimensional affine test stock in \((Y,Z)\), with linear nets if it qualifies. This proves (7), and gives the logarithmic upper bound \(O(R\ln(2+\psi_T/\eta))\) without assuming (6).

Consequently an unbounded normalized cost in this parabolic model under the bounded ten-equation ratio (5) would require \(\psi_T/\Gamma\) unbounded despite \(\psi/\Gamma\) bounded. In particular if a small-relation direction \((c,d,e)\) has \(|c|\ge c_0>0\) and its transverse combination satisfies
\(\inf_{a,b}\mathbb E|a+bT+dY+eZ|=O(\Gamma)\), the triangle inequality in the quotient modulo \(1,T\) gives
\[
              |c|\psi_T\le \psi+
                   \inf_{a,b}\mathbb E|a+bT+dY+eZ| ,
\]
so this regime is also linear. Genuine transverse dependence, not just a collapsing quadratic key scale, remains necessary for a counterexample in the model. The unresolved branch is, for example, \(Q=a+bT+cT^2+dU+eW\) with arbitrary transverse \(U\) and small first mean of a signed thin offset \(W\). The preceding proof cannot round away this offset across layers without controlling their geometry.

## Exact control

A symmetric weighted stock makes the invariant analytically computable. Take \(T=0\) with probability \(1/2\), and \(T=\pm T_0\) each with probability \(1/4\), independently of symmetric \(Y=\pm Y_0\), \(Z=\pm Z_0\), with \(T_0,Y_0,Z_0>0\). Convexity and symmetry permit \(b=0\); the optimal constant shift centers \(cT^2\). Let \(u=|c|T_0^2/2,v=|d|Y_0,w=|e|Z_0\). For three independent symmetric signs the mean of the absolute sum is exactly
\[
                       \max\{u,v,w,(u+v+w)/2\}.
\]
One may verify this by ordering \(u\ge v\ge w\) and averaging the four sign patterns up to global negation. Its sublevel of value one is the cube \(0\le u,v,w\le1\) cut by \(u+v+w\le2\). The maximum of the convex coefficient-norm square
\(4u^2/T_0^4+v^2/Y_0^2+w^2/Z_0^2\) occurs at a vertex, hence is the largest sum of two of the three coefficients. Thus
\[
                   \psi^2=\frac1{\max\{4/T_0^4+1/Y_0^2,
                        4/T_0^4+1/Z_0^2,\ 1/Y_0^2+1/Z_0^2\}}.
\]
The replay verifies this calculation on 2,184 rational coefficient triples and the 21 stock/polytope vertices for three different scale choices. Each stock has 12 rational labeled sites with fixed probabilities and 48 strict nontrivial bounded-ball queries. Five actual spherical scales \(s=2^{-5},2^{-8},2^{-11},2^{-14},2^{-17}\) are checked, with 8,640 exact affine-score/sign/margin comparisons. The candidate low-row numerator cancels the common fourth-order transverse term; the lower and upper enclosure for the minimal unit low-row absolute mean are derived below.

For a symmetric stock, let \(L_{\max}\) be the largest spherical chart value, \(D_0=(1+L_{\max})^2\), and \(Q_0=Y_0^2+Z_0^2\). If a unit low row has absolute mean \(m\le Ks^2\), its conditional numerator averages at \(T=0,\pm T_0\) have respective absolute bounds \(2D_0m,4D_0m,4D_0m\) by the masses and the bounded denominators. Consequently its constant and key coefficients obey
\[
       |A|\le 2D_0Ks^2+s^4Q_0,\qquad
       |B|\le 4D_0Ks/T_0 .
\]
Its remaining three coefficients have squared norm at least one minus the two squared upper bounds. Removing the denominators and the harmless common constant \(Cs^4Q_0\), the exact symmetric-stock value \(\psi\) bounds its numerator mean below by \(s^2\psi\sqrt{C^2+D^2+E^2}\). This proves a rational squared lower bound for \(m/s^2\); the case \(m>Ks^2\) only strengthens the bound for the chosen \(K=1+T_0^2+Y_0+Z_0\). The replay uses the explicit optimal numerator row for an exact squared upper enclosure. For the complete orthonormal system, the earlier intersection and equal-spreading arguments divide the leading value by \(\sqrt{10}\) and add at most the sum of the absolute mean of the nine high rows. These bounds converge to the quotient in (5), for all three stocks, with actual physical signs unchanged. This is an independently calculated limiting control, not just a proxy singular-value computation.

A second replay on two different longitudinal stocks (40 and 20 sites) covers real-root and no-real-root cases. Positive rational geometric weights give \(\mathbb E|T^2+a+bT|\le5\eta\) even with larger-radius tails. It checks the nearest-root radius inequality, all 372 exact two-box height interpolations on the successive layers, and 13,392 preserved signs for 36 separated scores in each stock. This independently tests the table-scale geometric mechanism of the solved longitudinal branch. No finite control is claimed to prove the unresolved transverse case.
