# Exact support dimension for continuous pencils, and discrete scalarization

The multichannel exact-square pencil requires \(d_*=(c+2)(s+1)-1\) inscribed ambient dimensions for the full vector squared-score **numbers**. Merely preserving which entries vanish gives two different answers. For shared continuous feature maps the same threshold is sharp with no score-shape assumption. For fully discrete data, one can preserve all incidences in dimension \(d_0=3s+2\) for arbitrarily many base sites, strictly below \(d_*\) for every \(c\ge2\). This is not a new C6 size-rate bound or a lower bound for arbitrary pruned facet systems.

## 1. Sharp lower bound with only continuous support incidence

Fix \(c,s\ge1\) and \(2s+1\) distinct real base sites \(x_i\). Let \(\mathcal P\) contain a nonempty open subset of the \(c(s+1)\)-dimensional space of polynomials \(p:\mathbf R\to\mathbf R^c\) of degree at most \(s\). Each fiber supplies a continuous map \(F_i:K_i\to\mathbf R^d\) on a compact coordinate box, with all \(p(x_i)\) in its interior on the chosen open coefficient region. Suppose for each such polynomial \(p\) there exists one affine score \(\ell_p\) on the common \(\mathbf R^d\) with
\[
 \ell_p(F_i(y))\ge0,\qquad
 \ell_p(F_i(y))=0\quad\Longleftrightarrow\quad y=p(x_i).
\]
No regularity in the selection of the scores, metric sphere, algebraic feature map, fixed margin, or numerical approximation is assumed. Extra fibers can be ignored.

Let \(C\) be the convex hull of the union of the compact mapped boxes. It is compact. For each \(p\), the supporting face is exactly the convex hull of its \(2s+1\) contact points: every represented point with score zero uses only zero-score atoms. For any subset of at most \(s\) contacts, perturb \(p\) in one output coordinate by
\[
 \delta\prod_{i\in I}(x-x_i)
\]
for a sufficiently small nonzero \(\delta\), using the coefficient openness. Intersect the face for the perturbed polynomial with the original face. The intersection is exactly the hull of the designated subset, so any such subset is itself exposed in the contact hull. In particular all contact points are distinct. They are affinely independent: a nontrivial affine dependence would split some of the \(2s+1\) points into disjoint normalized positive and negative convex combinations. One side has at most \(s\) points and a supporting score annihilates it but is positive on all remaining contacts, a contradiction.

Define the map from the open coefficient region times the interior of the \(2s\)-simplex by
\[
 (p,\lambda)\longmapsto \sum_i\lambda_i F_i(p(x_i)).
\]
It is continuous and maps into the relative boundary of \(C\). It is injective: if the same image were supported by \(p'\), positivity of every \(\lambda_i\) forces \(p'(x_i)=p(x_i)\) for every \(i\); scalar interpolation componentwise gives \(p'=p\), and affine independence then gives equal \(\lambda\). Let \(m\le d\) be the relative dimension of \(C\). Its boundary is homeomorphic to \(S^{m-1}\) by radial projection from its relative interior. A small domain ball maps into a boundary chart; invariance of domain (padding the target with zeros if necessary) excludes a continuous injection of an open \(c(s+1)+2s\)-ball into lower dimension. Thus
\[
 d\ge c(s+1)+2s+1=(c+2)(s+1)-1.
\]
For example, the simpler unlifted feature list ((x^k)_{k=1}^{2s},(x^i y_j)_{i=0,j=0}^{s,c-1},sum_j y_j^2) already attains this ambient dimension in plain affine space. For maps defined only on open neighborhoods, restrict to compact subboxes around a single graph and shrink the open coefficient region. The proof also works locally whenever all required evaluation maps are continuous on one nonempty open coefficient region. It has no direct implication for arbitrary discontinuous finite encoders.

## 2. Explicit matching continuous upper bound on a rational sphere

Let \(D=(1+x^2)^s\). Form the \(s+1\) rational-coefficient polynomials \(w\) by taking the real/imaginary banks of \((1+\mathrm ix)^k(1+x^2)^{(s-k)/2}\) for \(0\le k\le s\), \(k\equiv s\bmod 2\), omitting the zero imaginary term at \(k=0\). Each bank contributes one copy of \(D\) to the squared norm. Write \(C_s=\lfloor s/2\rfloor+1\), so \(\sum w_i^2=C_sD\). Division by \(\sqrt D\) reduces to distinct frequencies of \(\arctan x\), proving these polynomials are a basis through degree \(s\). Similarly the \(2s\) harmonic polynomials \(H\), real and imaginary parts of \((1+\mathrm ix)^{2j}(1+x^2)^{s-j}\) for \(1\le j\le s\), satisfy \(\sum H_i^2=sD^2\); together with \(D\) they form a basis through degree \(2s\), by frequencies in \(2\arctan x\).

Use unshifted \(Y=y\) and
\[
 P(x,Y)=\bigl(H/D,(Y_j w_i/D)_{j,i}\bigr)\in\mathbf R^{d_*-1}.
\]
It has \(\|P\|^2=s+C_s\sum_jY_j^2/D\). Consequently \(C_s\sum_j(Y_j-p_j(x))^2/D=\|P\|^2+a_p\cdot P+b_p\): all cross terms use the slope banks and the square of \(p\) uses \(H,D\). Map \(P\mapsto Z=(2P,\|P\|^2-1)/(1+\|P\|^2)\in S^{d_*-1}\subset\mathbf R^{d_*}\). The affine score \(1+Z_{\rm last}+a_p\cdot Z_{\rm first}+b_p(1-Z_{\rm last})\) is \(2/(1+\|P\|^2)\) times the Euclidean score. It is nonnegative everywhere and has exactly the required zeros. All coordinates are rational on rational inputs. This unshifted construction achieves the continuous support threshold; it does **not** claim that \(d_*\) arbitrary graph points are independent or that the whole graph is a simplex facet. The companion multichannel exact numerical packet uses a different, deliberately perturbed finite construction for full facets.

## 3. Arbitrary finite rational panels: exact sign-only dimensional compression

Consider any finite rational site set \((x,y)\) and any finite rational menu of vector polynomials \(p\); include every desired cross pair in the incidence test. Choose one positive integer \(L\) making every coordinate of every residual \(L(y-p(x))\) integral, and let \(U\) bound their absolute values. For integer sites, integer x and integer coefficients one may take \(L=1\). Set any integer \(M>2U+1\), or \(M\ge2\) when \(U=0\). Encode each vector vertically by the single scalar
\[
  E(y)=L\sum_{j=0}^{c-1}M^j y_j,\qquad s_p(x)=E(p(x)).
\]
The polynomial \(s_p\) still has degree \(\le s\) by linearity. A bounded integer signed-digit vector sums to zero only if all digits are zero: reduce mod \(M\) to recover the lowest digit in \((-M/2,M/2)\) and divide by \(M\) repeatedly. Therefore \(E(y)=s_p(x)\) iff \(y=p(x)\) on the entire finite panel. Choose \(L\) and \(M\) to clear and bound same-fiber site-to-site differences as well if needed; then the physical vertex map does not collapse different observed sites at one value of \(x\). In a product panel where the quotients are already integral and all residuals are bounded, the added guard is immediate. The first harmonic coordinates separate different real base locations, and the nonzero one-output slope bank together with the same-fiber guard separates points within a base. Applying Section 2 with one output coordinate now gives a rational inscribed ambient space of dimension
\[
 d_0=3s+2,\qquad d_*-d_0=(c-1)(s+1).
\]
The **nonnegative support matrix** agrees entrywise with the original vector graph incidences. For each finite score a positive column rescaling can impose any prescribed minimum positive off-curve margin after this map, if no bound is imposed on the normals. The matrix of original squared magnitudes is *not* preserved. With fixed \(c,s\), bounded integer inputs incur polynomial coordinate sizes and logarithmically many bits in the relevant range bounds. For arbitrary rational panels the common denominator can grow with the input, so no uniform per-coordinate bit bound is claimed there.

On positive rational-square base sites, the same scalarization also gives true \(d_0\)-site **simplex facets** whenever a graph has exactly that many retained sites. Replace \(E(y)\) inside \(P\) by \(Y=E(y)+\tau\sqrt x\), and let the score be \(C_s((Y-s_p(x))^2-\tau^2x)/D\). The \(-\tau^2x/D\) term is in the shared harmonic bank. Encoded residuals are integers, so choose rational \(\tau>0\) with \(2\tau\max\sqrt x<1\). Off-curve scores stay strictly positive, and the graph stays exactly zero. On a graph, multiplying affine feature coordinates by \(D\) yields all even powers \(1,z^2,\ldots,z^{4s}\) and all odd powers \(z,z^3,\ldots,z^{2s+1}\), \(z=\sqrt x>0\), since the known \(s_p(x)w_i(x)\) are in the even bank. These \(d_0\) functions have full rank on every \(d_0\) distinct positive \(z\)'s: any nonzero one-variable polynomial of this sparse form has at most \(d_0-1\) positive roots by Descartes' rule. The inverse stereographic lift cannot reduce this affine rank since its row span is a positive rescaling of the augmented \([1,P,\|P\|^2]\) bank. Thus a retained strict exposed \(d_0\)-contact face is indeed a facet in ambient \(d_0\). This does not say that a dense full graph with more points is a simplex facet, or establish a better global independence exponent after thinning.

The discrete compression cannot contradict Section 1. A finite signed-digit bound makes a projection into one scalar injective on those particular residuals; in any open real coefficient/fiber neighborhood for \(c>1\), a nonzero kernel direction remains for every fixed linear scalarization.

## 4. A finite lower bound and a separate small-panel upper control

Even without continuity, choose \(2s+1\) fixed distinct integers for \(x\), all vector coefficients in \([-R,R]\cap\mathbf Z\), and include the full site box containing their evaluations. This gives \(\Theta(R^{c(s+1)})\) distinct graph traces on \(O(R^c)\) sites as \(R\to\infty\). Their supporting faces are distinct (agreement of whole faces would force agreement at all base sites), regardless of whether some unneeded vertices or affine coordinates coalesce. [McMullen's upper bound theorem](https://doi.org/10.1112/S0025579300002850) bounds the number of proper faces of any polytope in dimension at most \(d\) with at most \(n\) vertices by \(O_d(n^{\lfloor d/2\rfloor})\). Therefore any fixed dimensional shared-support realization for this family requires \(d\ge2s+2\). The finite integer family consequently falls within the proved range \([2s+2,3s+2]\); we do not assert either endpoint is optimal.

For comparison an independent code for any finite panel whose designated sets have size at most \(q\) sends all atoms to \((\Re z,\Im z,\ldots,\Re z^q,\Im z^q)\in\mathbf R^{2q}\) for distinct rational phases \(z=(1+\mathrm it)/(1-\mathrm it)\), and uses \(\prod_{a\in S}|z-z_a|^2\) as the affine score. The latter is a real Laurent polynomial of degree at most \(q\). It exposes exactly \(S\), all points lie on a rational-coordinate sphere of squared radius \(q\), and the affine independence of at most \(2q+1\) atoms follows from the Vandermonde in frequencies \(-q,\ldots,q\). This architecture needs no polynomial-graph structure. At \(q=2s+1\), its dimension \(4s+2\) also separates discrete from continuous for \(c\ge2\), though the balanced-radix scalar pencil is smaller and works for unlimited \(q\).

## Replay

Run `python -B check.py`. Exact rational controls audit the bank ranks/norms, the sphere lift and actual affine scores, every site–curve pair on small integer panels under balanced-radix compression, determinant ranks for designated \(d_0\)-contacts, and the small-panel trigonometric alternative. The dimension lower bounds are analytical.
