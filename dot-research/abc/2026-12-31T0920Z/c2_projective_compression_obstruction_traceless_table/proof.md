# No affine or fractional-linear projection of the four-dimensional line table into three-dimensional ball traces

The companion R⁴ traceless-lift construction has q² strict actual ball traces on \(N=\Theta(qr^3)\) rational labels, \(r=\lceil\log_2 q\rceil\) carriers, one label per carrier per trace, pair codegree at most one, and logarithmic coordinate bit length. The companion R³ uniform three-line scale pair-cover theorem excludes any three-dimensional realization using these same parameter scales of line support and precision. Here we remove even the precision assumption from the most natural transfer attempt: **no single real affine/fractional-linear map of the R⁴ stock into R³, with completely arbitrary coefficient sizes and conditioning, can preserve all the designated traces as actual balls**. The destination ball for every trace may be chosen independently and arbitrarily. The claim is about line-preserving projective compression, not arbitrary embeddings or sign-rank representations.

## 1. Statement and stock notation

Use exactly the padded line stocks of the R⁴ traceless-lift packet:
\[
 \begin{split}
 D_\ell&=1+\ell^2,\quad A_\ell=1-\ell^2,\quad B_\ell=2\ell,\\
 u_\ell&=(A_\ell,B_\ell,0,0)/D_\ell,\\
 p_\ell&=(0,0,-(A_\ell^2-B_\ell^2)/(4D_\ell^2),
                           -A_\ell B_\ell/(2D_\ell^2)),\\
 L_\ell&=p_\ell+\mathbb R u_\ell,\qquad \ell=1,\ldots,r .
 \end{split}
\]
The scalar labels on L_\ell are \(t=m/D_\ell\) for consecutive integers \(m_{\min,\ell}\le m\le m_{\max,\ell}\), where \(m_{\min,\ell}=A_\ell q+B_\ell\), \(m_{\max,\ell}=A_\ell+B_\ell q\). Write \(n_\ell=m_{\max,\ell}-m_{\min,\ell}+1\), \(\Delta_\ell=1/D_\ell\). Its designated traces select the label indexed by \(m=A_\ell i+B_\ell j\), for every \(1\le i,j\le q\), independently on each carrier. Any two different carriers' labels identify the unique grid pair, and any single label belongs to at most q designated traces: fixing either i or j when its coefficient is nonzero determines the other, with the zero-coefficient case giving exactly the same bound.

**Theorem.** For all sufficiently large q, there is no fractional-linear map of the form
\[
                     f(x)=\frac{M x+a}{b\cdot x+\beta},
         \qquad M\in\R^{3\times4},\ a\in\R^3,\ b\in\R^4,\ \beta\in\R ,
\tag{1}
\]
defined and finite on every stock label and giving distinct images for all labels, such that all q² designated trace subsets of the image stock are realized by actual open balls in R³. The coefficient values of M,a,b,β may depend on q arbitrarily, including nonalgebraic values or rapidly increasing ill-conditioning. Affine maps are the case b=0, \(\beta\ne0\).

We prove that after removing only O(1) exceptional carriers and at most two labels from each remaining carrier, the surviving projected stocks have a polynomial total scalar-gap spread, independent of the map coefficients. That is sufficient to apply the new R³ uniform pair-cover theorem.

## 2. Exact projected pair distances and near-pole deletion

On one carrier abbreviate
\[
 \begin{split}
 U_\ell&=M u_\ell,\quad V_\ell=M p_\ell+a,\\
 \alpha_\ell&=b\cdot u_\ell,\quad \gamma_\ell=b\cdot p_\ell+\beta,\\
 d_\ell(t)&=\alpha_\ell t+\gamma_\ell,\quad
 W_\ell=U_\ell\gamma_\ell-V_\ell\alpha_\ell\in\R^3 .
 \end{split}
\]
The difference of any two image labels is exactly
\[
           f(p_\ell+t' u_\ell)-f(p_\ell+t u_\ell)
                    =\frac{(t'-t)W_\ell}{d_\ell(t')d_\ell(t)}.
\tag{2}
\]
The denominator is nonzero at every stock label by the assumed domain property. Also \(W_\ell\ne0\), since otherwise all the ≥2 labels of that carrier would coincide. Thus each carrier maps to a genuine straight line containing its distinct image labels even if the pole lies between some labels. Equation (2) is valid on both sides of the pole; no continuation across an undefined label is needed.

Set \(S_\ell=\max\{|d_\ell(t_{\min,\ell})|,|d_\ell(t_{\max,\ell})|\}>0\), where \(t_{\min,\ell}=m_{\min,\ell}/D_\ell\) and similarly for the maximum. All label denominators have magnitude at most S_\ell by affine linearity. If all are at least \(S_\ell/2\), retain every label. Otherwise the difference between one denominator of magnitude less than \(S_\ell/2\) and an endpoint denominator of magnitude S_\ell is at least \(S_\ell/2\). Thus the common step of their arithmetic progression has magnitude
\[
                |\alpha_\ell|\Delta_\ell\ge
                          \frac{S_\ell}{2(n_\ell-1)}
                                      >\frac{S_\ell}{2n_\ell}.
\]
There are at most two label denominators with magnitude less than \(S_\ell/(4n_\ell)\), since they lie in an interval of length \(S_\ell/(2n_\ell)\) shorter than the nonzero progression step. Remove them. (The case \(\alpha_\ell=0\) was already in the first branch.) On all retained labels we have
\[
                             \frac{S_\ell}{4n_\ell}
                                     \le |d_\ell(t)|\le S_\ell.
\tag{3}
\]
The deleted labels are the possible ones closest to the projective pole, not a large interval of labels.

Define the positive effective spacing scale
\[
                             G_\ell=\frac{\Delta_\ell\|W_\ell\|}{S_\ell^2}.
\]
Every distinct retained label pair has \(\Delta_\ell\le|t-t'|\le(n_\ell-1)\Delta_\ell\). Combining (2) and (3) gives
\[
          G_\ell\ \le\
          \|f(p_\ell+t'u_\ell)-f(p_\ell+t u_\ell)\|
                   \ \le\ 16n_\ell^3G_\ell .
\tag{4}
\]
This bounds in particular all consecutive scalar gaps in the projected line order, including a consecutive pair from opposite sides of the pole. It holds without needing to know the image ordering.

## 3. Low-degree polynomial evaluations cannot hide many exceptional carrier scales

We use an elementary univariate interpolation observation. A real nonzero polynomial P of degree at most d, with \(r>d\), has \(P_{\max}=\max_{1\le\ell\le r}|P(\ell)|>0\). There are at most d indices \(\ell\in\{1,\ldots,r\}\) such that
\[
                             |P(\ell)|<
                         \frac{P_{\max}}{2(d+1)r^d}.
\tag{5}
\]
Otherwise choose d+1 such distinct integer nodes and interpolate P at any index realizing \(P_{\max}\). Each Lagrange basis coefficient has absolute numerator at most \(r^d\) and denominator a nonzero integer of magnitude at least one, so the interpolated magnitude would be at most \(P_{\max}/2\), contradiction. Zero evaluations, if any, are included in the exceptional indices. This observation is independent of all polynomial coefficient magnitudes.

The special rational carrier parametrization gives uniform degree bounds in the integer parameter \(\ell\), even under the arbitrary real coefficients of (1):
- \(4D_\ell^3 W_\ell\) is a three-component polynomial vector in \(\ell\), each component of degree at most six. Indeed \(u_\ell\) has degree-≤2 numerators over D_\ell, and \(p_\ell\) degree-≤4 numerators over \(4D_\ell^2\). Each product making \(W_\ell\) has denominator \(4D_\ell^3\) and numerator degree at most six.
- Both \(4D_\ell^2 d_\ell(t_{\min,\ell})\) and \(4D_\ell^2 d_\ell(t_{\max,\ell})\) are scalar polynomials of degree at most four in \(\ell\). The endpoint numerators \(m_{\min,\ell},m_{\max,\ell}\) have degree at most two, regardless of q.

For the first observation, let \(P_{\max}\) be the maximum absolute value among all three component polynomials and every integer index. It is positive because all W_\ell are nonzero. Choose a component attaining it. By (5), exclude at most six indices where that component is exceptionally small. For all remaining indices, the whole vector \(4D_\ell^3 W_\ell\) has norm between \(P_{\max}/(14r^6)\) and \(\sqrt3P_{\max}\). Since all \(2\le D_\ell\le1+r^2\), the ratio of the largest to the smallest remaining \(\|W_\ell\|\) is O(r¹²), uniformly over all coefficients.

For the endpoint polynomials choose the one attaining their common maximum absolute value \(Q_{\max}>0\), and exclude at most four indices by (5). At every other index the maximum of the two evaluated magnitudes lies between \(Q_{\max}/(10r^4)\) and \(Q_{\max}\). Dividing by \(4D_\ell^2\), the resulting S_\ell ratio is O(r⁸). In total at most ten carriers have been excluded. On all the remaining carriers,
\[
     \frac{\max G_\ell}{\min G_\ell}
      \le
      \frac{\max\Delta_\ell}{\min\Delta_\ell}
      \frac{\max\|W_\ell\|}{\min\|W_\ell\|}
      \left(\frac{\max S_\ell}{\min S_\ell}\right)^2
                               =O(r^{30}).
\tag{6}
\]
No precision, angular, height, or shift regularity assumption is used.

## 4. Retained trace inventory and contradiction in three dimensions

Discard the ≤10 exceptional carriers entirely. On every other carrier discard the at most two near-pole labels from Section 2. Drop only those designated queries that hit any such near-pole deleted label (we do not drop a query merely for hitting a discarded carrier; we restrict that query's trace to the surviving carrier set). Since an individual assigned label belongs to at most q grid queries, this drops at most \(2rq\) queries. There remain \(q^2-O(rq)\) traces, each selecting exactly one retained label on every surviving original carrier, with
\[
                       r'\ge r-10,\qquad N'\le N=\Theta(qr^3).
\]
For q sufficiently large we have r'>8. Two labels from different surviving original carriers identify the unique original query by the original independent projection forms. Thus the retained traces are distinct, with pair codegree at most one. The presumed actual R³ realizing balls still realize these traces on the retained stock, by restriction.

If two surviving carrier images are the same geometric line, every remaining trace contains at least two distinct labels on that line. The true ball interval there necessarily contains a consecutive retained-image pair in that line's assigned order. After merging labels of coincident carrier images and assigning shared labels consistently, the total number of consecutive pairs across all distinct image carriers is at most N'. The codegree-one property would give at most N' remaining traces, contradicting \(q^2-O(rq)\gg N'\). In particular, under the presumed realization we can assume all remaining image carriers are distinct. At a point lying on several distinct image lines use its original carrier as its assigned carrier; the injectivity of the labels makes all assignments disjoint.

On each such carrier (4) is a bound on every positive consecutive projected scalar gap. Combine it with (6) and \(n_\ell\le N\). The global remaining assigned gap spread therefore satisfies
\[
                               W'\le O(N^3r^{30})=N^{O(1)} .
\]
Its exponent and coefficient bound are absolute, independent of the fractional-linear map. This is the crucial precision conclusion: the images themselves may be arbitrary real numbers, but after removing the bounded exceptional part their along-line gaps have polynomial spread.

Apply the R³ uniform three-line scale theorem (5) from the companion packet to this retained stock, with at most r distinct carrier lines, trace size r' and codegree C=1. Since \(r'=\Theta(\ln N)\), its average incidence degree is at most
\[
                      O\!\left(r'(r+1)^2\max\{1,(W')^{12/r'}\}\right)
                                  =O(r^3).
\]
On the other hand the retained actual trace family has average degree
\[
                      \frac{r'(q^2-O(rq))}{N'}
                                \ge \Omega(q/r^2)\gg r^3 .
\]
This contradiction proves the theorem for every sufficiently large q, including maps with completely unrestricted real coefficients. In particular it is not possible to evade the R³ line-support precision obstruction by making an affine or projective compression extremely singular, or by placing a projective pole arbitrarily close to the original stock.

The proof allows independent arbitrary target balls for every retained trace. It does not assert the absence of an arbitrary nonlinear or non-line-preserving embedding of the same incidence table in R³.
