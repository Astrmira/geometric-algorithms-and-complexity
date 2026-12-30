# Projective-invariant sparse-incidence obstruction for logarithmic-bit line stocks

The narrower projective compression packet treats the four-dimensional traceless-lift example using low-degree polynomial evaluation in the carrier index. A general linear-algebra observation removes that special parametrization. For **any** O(log N)-bit rational stock on few straight lines in any fixed-dimensional Euclidean source, an arbitrary real fractional-linear map into R³ still cannot produce C2's logarithmic-size, bounded-codegree polynomial-average-degree actual ball hypergraph. The image coordinates themselves may have arbitrarily high precision, and the map may be arbitrarily singularly conditioned. This is a support-specific projective invariance of the three-dimensional scale pair-cover obstruction.

## 1. Statement

Fix a source dimension d and a constant H. Let \(P\subset\R^d\) be N distinct rational labels with every numerator and denominator in absolute value bounded by \(N^H\) (positive nonzero denominators), assigned to at most g arbitrary straight-line carriers. Consider any real map
\[
                       f(x)=\frac{M x+a}{b\cdot x+\beta},
       \qquad M\in\R^{3\times d},\ a\in\R^3,\ b\in\R^d,\ \beta\in\R,
\tag{1}
\]
defined and finite on the stock and injective on its labels. All its coefficients may depend on N arbitrarily; no coefficient-size, rationality or angular bound is imposed.

There exist constants \(s_0,K\), depending only on d,H (in fact \(s_0\le 2(d+1)(d^2+d)\) suffices, increasing K for small N), such that for \(r>8s_0\), any family \(\mathcal E\) of distinct r-uniform actual open-ball traces on the image stock with pair codegree at most C satisfies
\[
             \frac{r|\mathcal E|}{N}
               =O_{d,H}\!\left(Cr(g+1)^2
                                \max\{1,N^{12s_0K/r}\}\right).
\tag{2}
\]
For \(r\asymp\ln N\), the last factor is bounded by a constant depending on d,H and the fixed logarithmic threshold constants. Thus \(g,C=N^{o(1)}\) imply average degree \(N^{o(1)}\) in the image, despite its potential unbounded coordinate precision. In particular:
- The R⁴ traceless-lift line table cannot be compressed by any real affine/projective map into R³ retaining its actual ball incidence family, even without its carrier-index polynomial structure.
- A fixed common ellipsoid metric of arbitrary conditioning (which may itself change with N) on an O(log N)-bit rational 3D line stock has the same sparse-incidence obstruction, by using the invertible affine map transforming that metric to Euclidean balls.

This theorem concerns line stocks at the source and an injective fractional-linear image. It does not assert an obstruction for arbitrary nonlinear stock images or free-space stocks.

## 2. The bounded-height feature grouping lemma

Let \(z_1,\ldots,z_m\) be rational vectors in a fixed dimension D with coordinate numerators and denominators of magnitude at most \(N^{H_0}\). Let T be **any** real linear map into a normed finite-dimensional real vector space. Suppose \(Tz_i\ne0\) for all retained indices. There is a partition into at most D groups such that within each group the largest and smallest \(\|Tz_i\|\) differ by a factor at most \(N^{O_{D,H_0}(1)}\), uniformly over T.

Proof: sort indices by nondecreasing \(\|Tz_i\|\) and greedily take independent z-vectors as a basis. Begin a group whenever the current vector is independent of the preceding basis. Subsequent dependent vectors up to the next rank increase belong to that group. There are at most D groups. Let \(b_1,\ldots,b_k\) be the basis immediately after a rank increase, and \(S=\|Tb_k\|\) its newest (largest) basis norm. For any dependent \(z=\sum_i\lambda_i b_i\) before the next rank increase, sorting gives \(\|Tz\|\ge S\). On the other hand,
\[
                           \|Tz\|\le \sum_i|\lambda_i|\,\|Tb_i\|
                                            \le k\max_i|\lambda_i|\,S .
\]
Choose k coordinate rows on which the independent rational basis matrix has nonzero determinant. By Cramer's rule each \(\lambda_i\) is a ratio of determinants of at most k-by-k rational matrices whose entries have numerator/denominator magnitudes ≤\(N^{H_0}\). A nonzero determinant has absolute magnitude at least \(N^{-H_0 k^2}\) (a common denominator is bounded by the product of all entry denominators), while every determinant magnitude is at most \(k!N^{H_0 k}\) by expansion. Hence \(|\lambda_i|\le N^{O_{D,H_0}(1)}\). This proves the group ratio bound without any restriction on T. The proof uses only the norm triangle inequality, so it also works with the max norm.

The same argument allows a constant number of different feature sets and maps on the same index inventory: take the common refinement of their respective partitions. The number of groups remains bounded solely by the fixed feature dimensions.

## 3. Rational carrier parameters, map features and grouped effective scales

Ignore empty assigned parts. Single-label parts can be immediately charged as endpoints in any r-uniform bounded-codegree family; their combined edge count is at most \(gC(N-1)/(r-1)\). For each part with at least two distinct sites, use its actual source endpoints p and p+v, in either order, to parametrize its carrier by \(x=p+t v\) with \(t\in[0,1]\). Both p,v are rational of polynomial height in N, uniformly by the source coordinate bound. Each label parameter t is also rational of polynomial height: choose a nonzero rational coordinate \(v_j\) and use \(t=(x_j-p_j)/v_j\). Its smallest positive consecutive gap, and therefore any distinct parameter difference, is at least
\[
                          a_* = N^{-K_1}
\tag{3}
\]
for a constant \(K_1=O_H(1)\) common to all parts, after increasing it for small N.

On a carrier write
\[
 \begin{split}
 U&=M v,\qquad V=M p+a,\\
 \alpha&=b\cdot v,\qquad \gamma=b\cdot p+\beta,\\
 d(t)&=\alpha t+\gamma,\qquad W=U\gamma-V\alpha .
 \end{split}
\]
For distinct parameters \(t,t'\) the exact difference formula is
\[
                   f(p+t'v)-f(p+tv)
                       =\frac{(t'-t)W}{d(t')d(t)} .
\tag{4}
\]
Every stock denominator is nonzero, and W≠0 for each multisite part by injectivity. Put \(S=\max\{|d(0)|,|d(1)|\}>0\). Affine linearity gives \(|d(t)|\le S\) throughout the parameter span.

We now apply the feature grouping lemma twice.

First, W is the image of the rational feature vector \(z_W=(v,v\otimes p)\), of dimension \(D_W=d+d^2\), under a single real linear map depending on the coefficients of f. Indeed
\[
 W=(Mv)(b\cdot p+\beta)-(Mp+a)(b\cdot v).
\]
The bilinear terms in v,p are linear in the tensor feature (possibly with interchanged indices), and the remaining terms are linear in v. These features all have numerator/denominator heights \(N^{O_H(1)}\). Therefore there is a partition into at most \(D_W\) groups on which the nonzero \(\|W\|\) values have polynomial spread, regardless of M,a,b,β.

Second, the pair \((d(0),d(1))=(b\cdot p+\beta,b\cdot(p+v)+\beta)\) is the image of the rational endpoint feature vector
\[
                                (p,1,p+v,1)\in\R^{2(d+1)}
\]
under another single real linear map, measured in the max norm S. The endpoint features have polynomial height, so there is a partition into at most \(D_S=2(d+1)\) groups on which S has polynomial spread.

Take their common refinement: at most \(s_0=D_WD_S\) carrier groups. Within each, the positive effective image scale
\[
                                     G=\|W\|/S^2
\tag{5}
\]
has polynomial spread, uniformly over the arbitrary real map coefficients. This is the key difference from an unconditioned argument in physical coordinate scales. No aspect of the arbitrary carrier geometry is used beyond its two rational endpoints.

## 4. Remove at most two near-pole labels per carrier

For each original part, if every stock denominator has magnitude at least S/2, retain them all. Otherwise the difference between one denominator of magnitude <S/2 and an endpoint of magnitude S is at least S/2. Since the full parameter span is one, this implies \(|\alpha|\ge S/2\). Adjacent original label denominators then differ in magnitude as signed real numbers by at least \(|\alpha|a_*\ge Sa_*/2\). Remove the possible labels with
\[
                                    |d(t)|<Sa_*/8 .
\]
They lie in an interval of length \(Sa_*/4\) shorter than that adjacent denominator spacing, so there is at most one such label, certainly at most two. If \(\alpha=0\) this deletion is unnecessary. All retained denominators obey \(Sa_*/8\le |d(t)|\le S\).

Both before and after the pole, (4) holds for every retained pair. Since \(a_*\le |t-t'|\le1\), this gives
\[
       a_* G\le \|f(p+t'v)-f(p+tv)\|
                             \le 64 a_*^{-2}G .
\tag{6}
\]
The projected points lie on one true straight line with scalar distances equal to these Euclidean distances. Thus all consecutive gaps in each retained image part, including those across a pole, obey (6), irrespective of their linear order. Combining (5), (6) and fixed (3), within every group from Section 3 the overall ratio of maximum to minimum positive consecutive image gap is at most \(N^K\) for a fixed d,H-dependent K. This also allows a part reduced to one label after deletion: it contributes an endpoint and no consecutive gaps.

Discard from \(\mathcal E\) every trace containing any of the removed source endpoint-only labels or near-pole-deleted labels. There are only O(g) such labels. Since original r-uniform pair codegree at most C remains true under the injective image map, their edge-degree bound is \(C(N-1)/(r-1)\). Thus only \(O(CgN/(r-1))\) traces need be charged. Every surviving trace still has exactly r labels on the retained image population.

## 5. Apply the uniform group-scale pair cover, including coincident image carriers

The projected geometric lines of different assigned source parts need not be distinct. We need not merge their assigned label orders. In the uniform R³ pair-cover argument, charge endpoint hits or two hits in one assigned part exactly as before. If a query has one singleton hit on each of two assigned parts whose image lines are coplanar, including coincident lines, the true ball restricts to a two-point disk trace on their combined assigned labels. Planar lifting proves O(m_i+m_j) such pairs, also for collinear labels. Thus any remaining triple of hit parts is pairwise skew with distinct geometric lines, the exact hypothesis of the uniform pair-cover lemma. This is why possible coincident image carriers do not introduce uncontrolled interleaved gaps in the proof.

For every group from Section 3, partition its remaining interior labels by local maximum neighboring image gap at scale base B as in the uniform line theorem. Its positive gap spread is ≤\(N^K\) by Section 4, so it has at most \(\lfloor \log_B N^K\rfloor+2\) nonempty classes. The uniform theorem's within-group scale pair cover costs \(O(N_j(g_j+1)^2 B^3)\) pairs, even when adjacent parts' line geometries degenerate. Summing over groups costs \(O(N(g+1)^2 B^3)\) pairs. Pair codegree bounds the number of traces containing any covered pair by C times this count.

Choose \(B=\max\{2,N^{4s_0K/r}\}\). Across all at most s_0 groups there are no more than
\[
               s_0(\log_B N^K+2)\le r/4+2s_0<r/2
\]
different (group,scale) classes. After charging endpoints, multi-hits and coplanar part pairs, a trace not containing a covered pair has at most two labels per (group,scale), contradicting its r labels. Every remaining edge is therefore covered. The total count yields
\[
        |\mathcal E|\le O_{d,H}\!\left(
            CN\left[\frac g{r-1}+1+g+(g+1)^2B^3\right]\right).
\]
Multiplying by r/N gives (2). At logarithmic r the factor \(N^{12s_0K/r}=\exp(12s_0K\ln N/r)\) is constant, as claimed.

The earlier specialized R⁴ polynomial-index argument gives sharper explicit exceptional-carrier counts and a direct polynomial gap-spread formula for that particular stock. The present feature-rank argument instead proves the same dimension-separation consequence for *any* fixed-dimensional logarithmic-bit source line stock, using a constant number of effective-scale groups rather than deleting all exceptional carriers. It is unaffected by arbitrary real projective coefficients and does not require the projected site coordinates themselves to be rational.


## 6. Variable-bit version: a projectively invariant quadratic-log precision barrier

The same proof gives a useful quantitative source-bit statement, replacing the fixed logarithmic source height assumption by a variable maximum bit length L≥1 per rational numerator/denominator. In every fixed source dimension d, the endpoint parameters in (3) have lower distinct gap \(a_*\ge2^{-O_d(L)}\). The rational feature coordinates also have bit length \(O_d(L)\); the determinant/Cramer argument therefore bounds every feature-basis coefficient by \(2^{O_d(L)}\). Both norm groupings have at most the same constant \(s_0\) groups, with effective scale spread \(2^{O_d(L)}\) within each; the near-pole removal estimate (6) preserves this order of gap spread. Thus choose the scale base \(B=\max\{2,2^{O_d(s_0L/r)}\}\). The proof of (2) gives the uniform bound
\[
           \frac{r|\mathcal E|}{N}
                  =O_d\!\bigl(Cr(g+1)^2\,2^{O_d(L/r)}\bigr),
                   \qquad r>8s_0 .
\]
If \(r\asymp\ln N\), \(g,C=N^{o(1)}\), and the actual image average degree is at least \(N^\delta\) for fixed δ>0, necessarily
\[
                                    L=\Omega_{d,\delta}((\ln N)^2).
\]
In particular subquadratic-logarithmic source bit precision cannot be compensated by unbounded real coefficients in a projective map from such line supports to R³. This is stronger than a statement about only logarithmic-bit source sites, and is again a source-support restriction rather than a free-space lower bound.

An invertible Möbius transformation of the target after the fractional-linear map also cannot evade the bound: pull each actual target ball back under that inversion to an ordinary interior ball, an exterior ball, or a halfspace on the line image stock. Any nonempty exterior/halfspace trace on a line contains an assigned endpoint, and these traces are charged as before. If necessary discard one stock label at the inversion pole; every other label remains finite and injective. The interior-ball family uses the same unchanged effective group-scale bounds. Thus the source precision requirement is robust under this extra Euclidean inversion as well.
