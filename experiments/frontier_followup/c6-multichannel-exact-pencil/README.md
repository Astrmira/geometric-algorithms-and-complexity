# Minimal-dimensional exact rational multi-channel C6 pencil scores

Use \(c\ge2\) independent vertical square channels, each with s polynomial slopes and an intercept (\(s\ge1\)). There is an exact rational sphere-score realization at
\[
 d=(c+2)s+c+1=(c+2)(s+1)-1
\]
for the inscribed ambient dimension. It uses one shared polynomial norm bank and one base harmonic bank, no curve-specific score correction, and supports genuinely affinely independent d-site strict contacts. In particular two channels of one slope each fit exactly at d=7; this is a two-vector-channel architecture, not two slopes in a single scalar channel. The earlier [sharp scalar numerical threshold](../c6-sharp-exact-rational-pencil/README.md) and [multi-channel degree-counted rank guard](../c6-residual-root-sieve-obstruction/README.md) concern exactly the numerical architecture, not arbitrary sign-rank. No new global C6 exponent improvement follows merely from using more channels.

## 1. Exact scores at the numerical-rank minimum

Put \(D(x)=(1+x^2)^s\); use the two rational banks from the scalar exact pencil: the \(s+1\) independent slope polynomials w span degree at most s and satisfy \(\sum_i w_i^2=D\), and the 2s harmonic polynomials H satisfy \(\sum_i H_i^2=sD^2\), with \(\{D,H\}\) a basis of degree at most 2s. With \(Y=(Y_0,\ldots,Y_{c-1})\), set
\[
 P(x,Y)=\left( H/D,\ (Y_jw_i/D)_{j,i}\right)\in\mathbb R^{2s+c(s+1)}.
\]
Its norm square is \(s+\sum_jY_j^2/D\). For any c polynomials \(p_j\) of degree at most s and fixed rational \(\tau>0\), the numerical expression
\[
 \frac{\sum_j (Y_j-p_j(x))^2-\tau^2}{D(x)}
\]
is exactly a Euclidean sphere score. Indeed \(-2Y_jp_j/D\) is linear in its own slope bank, \((\sum_jp_j^2-\tau^2)/D\) is affine in the shared harmonic bank, and the quadratic Y contribution is the exact norm square minus s. The row factor \(1/D\) is common to every graph score. The radius is positive: continuous curve locations defined below give many distinct zero-score P points, so the squared radius defined by the affine norm score is a real positive distance.

On any sufficient full grid, the numerical rank of the intended unscaled matrix is \(1+c(s+1)+(2s+1)=d+1\). Isolate the common quadratic \(\sum_jY_j^2\) with three Y values per channel; coefficient interpolation gives c independent linear-in-Y blocks (one polynomial bank each), and the product span is all base polynomials degree at most 2s. Therefore this is the minimum possible inscribed dimension for these exact numerical scores. More generally the same lower bound applies to c copies of a common \((s+1)\)-dimensional analytic slope space containing 1: valuation elimination gives product dimension at least \(2s+1\). Bounds for sign-equivalent trace families need not agree.

## 2. A rational perturbation yielding full contact rank across channels

Put \(k=s+1\), \(u_j=x^{jk}\) for \(j=1,\ldots,c-1\), and \(F=1+\sum_{j=1}^{c-1}u_j^2\). The rational unit direction
\[
 \zeta_0=\frac{2-F}{F},\qquad
 \zeta_j=\frac{2u_j}{F}\quad(1\le j<c)
\]
comes from stereographic parametrization and satisfies \(\sum_j\zeta_j^2=1\). Take \(Y_j=y_j+\tau\zeta_j(x)\), say \(\tau=1/8\). For integer graph coefficients and integer \((x,\mathbf y)\) the exact score vanishes on \(\mathbf y=\mathbf p(x)\), while any nonzero integer residual vector \(\mathbf r\) gives \(\|\mathbf r\|^2+2\tau\,\mathbf r\cdot\zeta\ge 1-2\tau>0\). No algebraic square-root x perturbation or rational square restriction on the base is needed.

On the curve multiply the affine P-coordinate functions first by D, subtract the known \(\mathbf p\)-times-slope polys of degree at most 2s, and then multiply by F. The resulting function space has basis
\[
 \{x^a:0\le a<c(s+1)\}\ \cup\ \{F x^b:0\le b\le2s\}.
\]
Indeed \(\zeta_0F x^i=(2-F)x^i\) yields low powers for \(i\le s\) modulo the already-present base F block; the other perturbations give \(2x^{jk+i}\), \(0\le i\le s\), disjoint consecutive blocks. The degree of F is \(2(c-1)(s+1)\ge c(s+1)\), so these d polynomials have strictly increasing and distinct leading degrees after ordering. For each initial segment the Wronskian has nonzero leading coefficient by the Vandermonde in these degrees. All initial Wronskians are therefore nonvanishing on a common ray \(x>R(c,s)\). The standard induction by dividing by the first function and applying Rolle to its derivatives proves that every nonzero combination has at most \(d-1\) distinct zeros on this ray: the derivative system's initial Wronskians are the original successive ones divided by nonzero powers of the first function. This proves rank d on every d distinct integer x in this ray. For **c=2** the listed basis instead spans all polynomials of degree at most d−1 after multiplication by F, so no ray restriction is needed beyond the strictly positive rational denominators. The genuine supporting d-faces are affinely independent simplex facets after inverse stereographic lifting. Other unspecified facets need not be simplicial.

## 3. Size-rate and resource interpretation

The earlier pencil container/deletion time-scale argument extends to the integer vector curves: one slope vector (c blocks of s coefficients) partitions the q-base grid by c intercepts, with \(O_{c,s}(M^c)\) occupied intercept tuples and at most q points per curve. For k≤s+1 fixed curve sites of distinct x, the same per-channel Vandermonde determines k−1 slope coordinates and the intercept after the remaining slopes are chosen; for k≥s+1 the vector curve is unique. Thus its codegree estimate and repeated terminal regrouping use \(M^c\) in place of M, with the same H exponents, where H is the product of all c s slope ranges. Distinctness in x is necessary if a set of sites comes from one vector graph. Use q integer x points in the fixed ray, coefficient ranges \(B_i=Bq^{s-i}\) in every block, \(M\asymp_{c,s}Bq^s\), and
\[
 B\asymp q^{d(d-1)/(cs)-(s-1)/2}(\log q)^{2d(d-1)/(cs)} .
\]
Then \(H=B^{cs}q^{cs(s-1)/2}\) and \(H^{1/[d(d-1)]}\asymp q(\log q)^2\). The old argument's terminal log count, random thinning and oversized-curve deletions give retained size \(\Omega(f(q))\) and designated-facet independent size \(O(f(q)/q)\), now \(f(q)=M^cH^{-1/d}\). All generated coordinates are rational with \(O_{c,s}(\log q)\) bits. The corresponding size exponent is
\[
 D_{\rm multi}=(d-1)(d/s-1)+\tfrac12 c(s+1).
\]
This is a trade-off in genuinely independently parameterized vector channels at their minimum **numerical** dimension. It generally gives a worse exponent than spending that dimension on more slopes in a single channel where such a comparison is possible; e.g. \(c=2,s=1,d=7\) gives \(D_{\rm multi}=38\). The exact realization is new structure, not an improved worst-case C6 decay claim.

Run python -B check.py. It verifies rational unit banks, exact full sphere score identities on and off the integer curves, and every d-contact rank on consecutive ray points for representative \(c,s\). The asymptotic container argument is analytical, not simulated.
