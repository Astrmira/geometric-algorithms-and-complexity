# A physical reciprocal all-pair selector in an arbitrarily narrow macro-distance band

## Statement and scope

For every integer k≥2 and every positive η0, put H=binom(k,2). There are two disjoint blocks of H macros each, k distinct ordinary sites per macro, and H² specified **strictly empty tetrahedral circumspheres** in R³. Index the macros of each block by the unordered pairs of [k]. For the first-block macro indexed by P and second-block macro indexed by Q, exactly the requested tetrahedron in this statement has the two Q labels of the first macro and the two P labels of the second macro. (There may be additional actual tetrahedra.) In particular every one of the H local pairs occurs at every macro in a genuine cross-block facet. The corresponding distances between the macro centers, both in ordinary R³ and after common stereography onto S³, are all in a single positive multiplicative band of ratio <1+η0. By a common scaling ordinary distances can therefore be put in one dyadic band, and the whole stock can be chosen so that the spherical macro distances also lie within one dyadic band. The inscribed four-dimensional formulation follows by stereography and, if desired, an arbitrarily small generic perturbation preserving these strict facets.

Thus the union of literal endpoint pairs in just one macro-distance band can be a complete graph, not O(k), for general real quadratic selector banks. This is not a full Cartesian rectangle demand: each macro pair requests one pair at each end, and their local indices in general differ. In particular it avoids the planar K3,3 obstruction to the full aligned same-index target. It is a two-block construction, not a polynomial-saving independent-set theorem: for the specified cross constraints one can always take all labels of one block. The additional all-facet structure of this architecture is treated separately by the interval-star result.

## 1. The original finite selector and its projective reparameterization

For M≥k+2 set A=16k², Q_b=M^{12(k-b)} for b=1,...,k. The old heights are
\[
                 f_b(T)=b^2-A T/Q_b+(T/Q_b)^2 .
\]
For every 1≤a<h≤k, define \(U_{a,h}=Q_h(h-a)^2/A>0\). These H parameters are distinct: within h by the distinct squares, between h by the successive ratio M¹²>k². At T=U_{a,h}, subtract the tangent line \(2ab-a^2\) of b² at a. The residual is
\[
                   (b-a)^2-A T/Q_b+(T/Q_b)^2 .
\]
For b<h the last two terms have absolute value at most \(k^2/M^{12}+k^4/(A^2M^{24})<1/32\); at h the first two cancel and the remaining value is at most 1/256. At b>h the last two terms have nonnegative sum since \(T/Q_b≥M^{12}/A>A\). The affine interpolant of the residuals at a,h has value at a of absolute value <1/32 and slope of absolute value <1/16. At any other integer b the baseline residual is at least 1 and grows quadratically in |b−a|; the interpolant bound and the early error are strictly smaller. Thus a,h are the endpoints of a strict lower supporting segment of the height bank at U_{a,h}. All these finite strict signs persist in an open interval around each U.

Let a0≠0 and d be arbitrary, and introduce the fractional-linear map \(T=a_0p/(1-dp)\). Multiplying the old heights by \(D(p)^2=(1-dp)^2>0\) yields
\[
 b^2+pL_b+p^2 C_b,\quad
 L_b=-2db^2-Aa_0/Q_b,\quad
 C_b=d^2b^2+Aa_0d/Q_b+a_0^2/Q_b^2.                 \tag{1}
\]
Crucially the constant term remains exactly b², so this is another physically admissible quadratic local bank, not a change in the abscissas. The entire all-pair parameter stock can be compressed toward a pole: for a0=ε>0, d=1, the inverse map is \(p=U/(\epsilon+U)\), all p arbitrarily near 1 from below.

## 2. A new exact macro curve with a per-endpoint parabolic parameter

For s>0 put \(x(s)=s^2,\ \mathbf y(s)=(s^3,s)\), and let \(\mathbf V(s)=(3s/2,1/(2s))\) be the derivative of y with respect to x. For two distinct macro parameters u,v, the unique quartic bitangent power with coefficient one on x² is
\[
 \begin{split}
 x(s)^2-py_1(s)-qy_2(s)-\ell x(s)-c
    &=(s-u)^2(s-v)^2,\\
 p&=2(u+v),\quad q=2uv(u+v),\\
 \ell&=-(u^2+4uv+v^2),\quad c=-u^2v^2.
 \end{split}                                                   \tag{2}
\]
This score is strictly positive at every other macro. The four value/tangent equations are nonsingular: a homogeneous difference has polynomial degree at most three in s and two distinct double roots u,v, which implies it is zero. Since s>0, differentiation with respect to x is equivalent to differentiation with respect to s.

For a fixed macro i with parameter s_i=u, the other endpoint v yields the identity
\[
                         q=(u/2)p^2-u^2p .                    \tag{3}
\]
Hence **any** two coefficients L_b,C_b in (1) can be implemented exactly at this macro in local transverse features. Take
\[
                   B_{ib,2}=-2C_b/u,\qquad
                   B_{ib,1}=u^2 B_{ib,2}-L_b.                 \tag{4}
\]
Then \(b^2-pB_{ib,1}-qB_{ib,2}=b^2+pL_b+p^2C_b\). The choices a0,d, and even the old local stock sizes and coefficients, may vary independently by macro.

## 3. Two independently compressed blocks

Enumerate the pairs by i=1,...,H and denote their old times U_i. Take a fixed base u0=1/8 and a sufficiently small positive rational ε. Set
\[
                p_j=U_j/(\epsilon+U_j),\qquad
                v_j=p_j/2-u_0 .
\]
These are distinct and v_j→3/8 uniformly as ε→0. With a further small positive rational ξ let the other block have
\[
                     u_i=u_0-\xi/(2U_i).
\]
The u_i are positive and distinct, and converge uniformly to 1/8 as ξ→0. All u_i and v_j are distinct for sufficiently small choices in this order.

At all first-block macros use (1),(4) with \(a_0=\epsilon,d=1\). At the j-th second-block macro use \(a_0=\xi/p_j^2,d=1/p_j\). For the particular cross pair (u_i,v_j), (2) gives
\[
                 p_{ij}=p_j-\xi/U_i .
\]
The projective parameter at the first endpoint tends to U_j as ξ→0, with ε fixed. At the second endpoint it is exactly
\[
         \frac{(\xi/p_j^2)p_{ij}}{1-p_{ij}/p_j}
                           = U_i-\xi/p_j .                   \tag{5}
\]
For all H² cross pairs, choose ξ sufficiently small that both parameters remain positive and in their respective finite old strict supporting intervals. All projective denominators are then nonzero. Equations (1)–(5) supply exactly the requested local pair Q_j at u_i and P_i at v_j, with strict local outsider margins. Again there is a **single** prescribed pair at each endpoint for each individual macro pair; the complete pair inventory is across different partner macros.

## 4. Physical ordinary spheres and inscribed facets

Fix these finite macro parameters and local features before choosing the final sufficiently small positive rational λ. Use actual sites
\[
 \begin{split}
 X_{ib}&=s_i^2+\lambda b,\\
 \mathbf Z_{ib}&=(s_i^3,s_i)+\lambda b\mathbf V(s_i)
                         +\lambda^2\mathbf B_{ib},\\
 P_{ib}&=(X_{ib},\lambda^2\mathbf Z_{ib})\in\mathbb R^3 .
 \end{split}                                                 \tag{6}
\]
For a requested tetrahedron with two sites at each of u_i,v_j, solve its four equations in pλ,qλ,ℓλ,cλ for the literal power
\[
       X^2+\lambda^4\|\mathbf Z\|^2
               -p_\lambda Z_1-q_\lambda Z_2-\ell_\lambda X-c_\lambda .
                                                               \tag{7}
\]
Within each endpoint macro, subtract one contact row from the other and divide by λ times the nonzero difference of their b labels. The system limit is exactly the nonsingular value/tangent system of (2); thus for sufficiently small λ all the contact sites are affinely independent and the coefficients converge to (2). At every other macro the strict positive quartic limit proves all outsider powers positive.

At one endpoint macro subtract the affine interpolation in b through its two actual zero-power contact rows from the actual outsider power and divide by λ². The affine and constant terms in b cancel exactly at each λ. The squared-norm correction in (7) tends to zero after this division because the fixed finite Z coordinates are bounded. The limit is the strictly positive residual of \(b^2-pB_{ib,1}-qB_{ib,2}\) from its local supporting line, established in §3. This covers every other site in each of the two repeated macros. There are finitely many witnesses and inequalities, so one sufficiently small λ suffices. Formula (7) is genuine Euclidean sphere power in the coordinates (6), with positive radius since there are four distinct contacts. Every prescribed sphere is strictly empty.

Under stereography \(P\mapsto (2P,\|P\|^2-1)/(1+\|P\|^2)\), the sphere power divided by \(1+\|P\|^2>0\) is an affine support on S³; the same four affine ranks are preserved by the invertible homogeneous transformation. Thus it gives an actual tetrahedral facet of the inscribed convex hull. Full-dimensionality follows from any such tetrahedron and one strict outsider. A sufficiently small rational generic perturbation of ordinary sites, if needed, preserves all these strict signs and gives a simplicial inscribed hull.

The ordinary macro centers in (6) are \(C(s)=(s^2,\lambda^2s^3,\lambda^2 s)\). First choose ε small so the v_j nearly coincide at 3/8, then ξ small so the u_i nearly coincide at 1/8, then λ small. All cross distances tend to the same strictly positive distance between the two distinct limiting centers \((1/64,0,0)\) and \((9/64,0,0)\). The same holds after stereography by continuity and injectivity. This gives the asserted arbitrarily narrow ratio. The limiting ordinary distance is exactly 1/8; a common fixed scaling, or selecting ε,ξ,λ sufficiently small on the appropriate side of a band boundary, puts it away from dyadic endpoints if desired. The limiting stereo distance is \(2(1/8)/\sqrt{(1+(1/64)^2)(1+(9/64)^2)}\), strictly between 1/8 and 1/4. All scales may be held in that spherical band for small parameters. No geometry is inferred from an abstract hypergraph.

## 5. Exact control and limitation

The companion check.py builds all pair times, repeatedly halves ξ until every finite local residual in both directions is strictly positive, then chooses a common dyadic rational λ by exact 4-row affine and 5-row squared-norm homogeneous determinant controls. It uses primitive positive homogeneous integer rows, fraction-free Bareiss determinants and exact integer cofactor power evaluations, checks every contact equality, every strict outsider, every local pair inventory, and verifies that both ordinary and stereographic macro distance ratios are below 101/100. All requested facets are examined, not a sample of them. These finite controls illustrate the analytic arbitrary-k and arbitrary-band-width proof above; they do not substitute for it.

The geometric contribution is to remove the old uniform O(k) single-distance-band union premise while retaining a genuine empty tetrahedron for every requested cross-block pair. The companion interval-star obstruction explains why this broad projective compression mechanism still cannot achieve the original polynomial independence saving alone.
