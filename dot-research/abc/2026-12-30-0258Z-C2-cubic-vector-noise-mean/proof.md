# Cubic key with arbitrary bounded-dimensional vector noise: bare mean linear nets

This gives a complete fixed-system local endpoint for every one-dimensional tangent kernel in the fixed rank-four evaluation complement analysis. The geometric/combinatorial lemma is independent of quadratic equations and has a uniform constant for fixed noise dimension. The remaining exceptional two-dimensional tangent-kernel case and the moving-equation uniform endpoint are not solved.

## 1. Abstract score lemma with pointwise and mean noise

Let sites be labeled pairs $(t_i,e_i)$, with arbitrary real key $t_i$ and error vector $e_i\in\mathbb R^d$, $d$ fixed. A trace is a strict positive set of a score
\[
 f(t_i)+\ell\cdot e_i,\qquad \deg f\le3,\quad \|\ell\|\le1,
\]
where polynomial and coefficient direction may differ between queries. Assume absolute sign margin at least $\gamma>0$ on every label of each test. There is no coefficient bound on $f$ and no spacing, diameter or arithmetic constraint on the keys. At threshold $N/R$, put $M_q=(N^{-1}\sum\|e_i\|^q)^{1/q}$. For every fixed $q>0$,
\[
\tau\le C_{d,q}R\ln(2+M_q/\gamma). \tag{1}
\]
In particular a bare mean noise norm $O(\gamma)$, or any fixed positive-power mean of that scale, suffices for linear cost, for vector noise of any fixed dimension. The result holds also when the polynomial coefficients in the actual application are constrained by an underlying affine score; the stated family is an enlargement.

## 2. Pointwise layer: quantize the vector and count shallow pairs by the common cubic maximum

On any restriction containing $m$ labels with $\|e_i\|\le\rho$, partition the error-vector cube into axis-aligned cells of diameter at most $\gamma/4$, round each vector to one fixed representative of its cell, and let $g$ be the number of nonempty cells. Then
\[
g=O_d((2+\rho/\gamma)^d).
\]
The rounded scores have exactly the original strict signs with margin at least $3\gamma/4$ because $\|\ell\|\le1$. Within a cell the residual contribution is a constant, so all decisions there are the sign of the same univariate polynomial $f(t)$ with a cell-dependent additive constant. In particular the locations of its local maxima are **common to every error cell**.

Fix a constant depth cutoff $L\ge2$. Consider all traces on this restriction of size at most $L$, and count the pairs of labels that occur together in at least one of them. In each cell collapse equal keys into groups, retaining the original group membership and size. Within a rounded cell such labels are inseparable for every trace. A group of size greater than $L$ cannot occur in a nonempty depth-$L$ trace. Order the distinct key groups in that cell.

Call an eligible group exceptional if it is among the first or last $L+1$ distinct-key groups of its cell; all other eligible groups are interior. There are at most $2L(L+1)g$ labels in eligible exceptional groups, since each has size at most $L$. Pairs involving an exceptional label cost at most $O_L(mg)$ even if every partner is allowed.

For each eligible interior group's key, define a fixed closed interval between its $(L+1)$-th preceding and $(L+1)$-th following distinct group keys in its own cell. If that group is hit by a trace of size at most $L$, there is a missed group on each side within these rank windows: otherwise more than $L$ distinct groups, hence labels, would be included. The distinct-key order guarantees the misses' actual keys lie strictly on opposite sides of the chosen key. The positive score at the hit and negative score at both misses force $f$ to have a strict local maximum somewhere between the missed keys, and therefore in the fixed interval. A constant polynomial cannot have such an interior shallow hit, because all groups in the cell have the same sign. A nonconstant polynomial of degree at most three has at most one strict local maximum on the real line, by its quadratic or lower degree derivative. If it has none, interior hits are again impossible. If it has one, this *same actual maximum key* lies in the fixed interval of every interior hit group in this shallow trace, regardless of its cell.

Thus any pair of co-hit interior labels has intersecting fixed rank windows. At any real key the number of such windows covering it within one cell is at most $2L+3$ for distinct groups: their central indices lie in a rank band of that length. Repeating intervals for the eligible original labels in each group multiplies the active count by at most $L$. The global interval ply over $g$ cells is therefore $O_L(g)$, even if distinct cells have repeated keys. Count intersecting interval pairs by charging to the later left endpoint; at that endpoint at most $O_L(g)$ intervals are active. Closed endpoint ties are included and charged once by a deterministic tie direction, and identical-key duplicates cause no problem under the eligible-group bound. There are at most $m$ starting intervals. Hence interior pairs also number $O_L(mg)$.

Combining both classes proves a hereditary shallow pair bound $O_{L,d}(m(2+\rho/\gamma)^d)$ for every restriction. The score family has fixed VC dimension at most $4+d$, from the feature vector $(1,t,t^2,t^3,e)$. Apply the existing shallow-pair-to-net lemma of **paper/geometric-transversals/chapters/11-paired.tex**, section Counting pairs, with $P=2+\rho/\gamma$ and fixed exponent $d$. It gives at arbitrary absolute threshold $k>0$ in this pointwise layer:
\[
O_d\left(\frac{m}{k}\ln(2+\rho/\gamma)\right). \tag{2}
\]
The estimate also covers constant whole-cell tests; all exceptional groups were counted explicitly. No projection to a common scalar ordinate, nor a number of query slope intervals depending on precision, is required. 

The cubic degree is essential to this particular shallow-pair argument. Even with zero noise, a quartic polynomial can make two arbitrarily separated individual keys into its two isolated positive peaks, producing the complete shallow pair graph (use a negative square of the product of the two linear root factors plus a small positive constant, on a finite distinct-key stock). We do not infer failure of linear nets for quartics from that graph alone.

## 3. Mean aggregation

Let $\lambda_0=\max(M_q,\gamma)$ and $\lambda_j=2^j\lambda_0$. Partition by pointwise noise radius into the initial layer $\|e\|\le\lambda_0$ and subsequent layers ending at $\lambda_j$. Their relative populations are at most one and $2^{-q(j-1)}$ respectively. Give the layers absolute threshold shares $(1-2^{-q/2})2^{-qj/2} N/R$, skipping any group below its share. Every heavy query qualifies in at least one layer. Apply (2) within each; their actual selected labels form a full original net. The total is
\[
O_{d,q}\left(R\sum_{j\ge0}2^{-qj/2}
       \ln(2+2^j\lambda_0/\gamma)\right)
  =O_{d,q}(R\ln(2+M_q/\gamma)).
\]
This is the desired uniform first-mean (indeed every positive moment) endpoint. It is the vector-noise analogue of the one-ordinate common cubic maximum mechanism, but here the proof is self-contained through the exact shallow-pair count.

## 4. Application to all one-dimensional tangent kernels of a fixed rank-four space

Return to **c2_fixed_rank4_tangent_block_endpoint**. Let $W$ be a fixed four-dimensional complement in the sphere quadratic evaluation space, $x_0$ an exact zero, and suppose its tangent kernel $K=\{v:D V_{x_0}(v)\in W\}$ has dimension one, spanned by unit tangent $v$. Write the local sphere coordinates $s=t v+y$ with $y$ in the two-dimensional tangent orthogonal complement. Projected equation derivatives in those two normal tangent directions are injective. Choose two linear combinations of the fixed equation rows whose derivative minor with respect to $y$ is invertible at the zero. The analytic implicit function theorem gives a graph $y=g(t)$ solving those two exact equations, with $g(0)=g'(0)=0$. For any sufficiently nearby point with full residual $\varepsilon$, its $y$ differs from $g(t)$ by $O_W(\varepsilon)$: a local inverse in the normal coordinates, with bounded derivative on a fixed small neighborhood, compares the actual two residual values with zero while retaining the actual key $t$. Denote the corresponding exact local graph on the sphere by $x(t)$. The remaining equation residuals of $x(t)$ are also $O_W(\varepsilon)$, because physical evaluation is Lipschitz on a fixed compact neighborhood.

Expand in the fixed ambient coordinates,
\[
x(t)=x_0+t v+t^2 A+t^3 B+O(t^4).
\]
Because $y\perp v$ and $g(t)=O(t^2)$, sphere normalization gives $x_0\cdot A=-1/2$ and $x_0\cdot B=0$. In homogeneous notation let $\tilde A=(0,A)$ etc., $X_0=(1,x_0)$, and the Taylor evaluation
\[
V(x(t))=V_0+tV_1+t^2V_2+t^3V_3+t^4V_4+O(t^5).
\]
Here $V_0,V_1$ belong to $W$ by the zero and first-jet conditions. The following alternatives exhaust the possibilities.

* If $V_2\notin W$, the projected graph residual is bounded below by a fixed positive multiple of $t^2$ for small enough $t$. Because the actual approximate graph residual is $O(\varepsilon)$, $|t|^2\le C\varepsilon$. Approximate the actual point by the degree-one polynomial $x_0+t v$ with vector error $O(\varepsilon)$.
* If $V_2\in W$ but $V_3\notin W$, similarly $|t|^3\le C\varepsilon$. Approximate by $x_0+t v+t^2 A$, a degree-two polynomial, with error $O(\varepsilon)$.
* If $V_2,V_3\in W$, they and $V_0,V_1$ are independent, and $V_4\notin W$. To verify this algebraically rather than assume jet general position, compress matrices onto $X_0^\perp$ by orthogonal projection $\Pi$. Set $w=\Pi \tilde A$. It has a nonzero component perpendicular to $\tilde v$: the radial $x_0$ component of $A$ is $-1/2$, whose homogeneous projection has a nonzero component perpendicular to all sphere tangents. The first two compressed jets vanish. The second and third compress to $\tilde v\tilde v^{\mathsf T}$ and $\tilde v w^{\mathsf T}+w\tilde v^{\mathsf T}$, which are independent by that perpendicular component. Hence the four jets form a basis of $W$. The fourth compressed jet equals $w w^{\mathsf T}+\tilde v z^{\mathsf T}+z\tilde v^{\mathsf T}$, where $z=\Pi\tilde B$. Compress further perpendicular to $\tilde v$. Both of the preceding nonzero jet blocks vanish, while the fourth becomes $w_\perp w_\perp^{\mathsf T}\ne0$. It cannot belong to $W$. Thus $|t|^4\le C\varepsilon$, and the degree-three polynomial $x_0+t v+t^2 A+t^3 B$ approximates every actual point in this fixed neighborhood with vector error $O(\varepsilon)$.

In all three cases the approximation is one fixed polynomial map of degree at most three, using the actual key, with vector noise norm at most $C_W\varepsilon$ at every nearby site. A separated affine score on the actual site has the form in §1: plug the polynomial map into its affine part to get a cubic-or-lower $f(t)$, and use its spatial vector (norm at most one) on the actual approximation error. Equation (1) gives linear nets on that local group under any fixed positive-power mean of its actual residual at the margin scale. No rank or coefficient conditioning is needed in the cubic scoring lemma; only the constant in the fixed-system Taylor approximation depends on $W$.

There are at most four exact zeros globally as proved in the previous note. For zeros with $K=0$, $t_0=3$ or other quadratically nondegenerate kernels use its distance-squared proof, and for any $t_0=1$ use the stronger argument above whether or not the tangent-block condition holds. Thus **if every zero either has $t_0\ne2$ or is quadratically nondegenerate, the fixed ten-equation system has the full bare-mean linear endpoint**. To combine local groups, allocate fixed equal threshold shares among their finitely many neighborhoods and the compact complement. For each neighborhood of relative mass $p$, its conditional residual moment is at most the global one times $p^{-1/q}$; the local inverse fraction is $O(pR)$. The logarithmic bound contributes $O(pR[1+\ln(1/p)])$ after the global budget $M_q=O(\gamma)$, and the finite sum is $O(R)$. The complement of the zero neighborhoods has residual bounded below by a fixed positive constant; its mass is $O(\gamma^q)$. Use there the sphere diameter-based logarithmic bound $O(pR\ln(2+1/\gamma))=O(R)$. This last step is needed rather than a VC bound containing $\ln R$. Larger fixed margin cases are handled by a fixed finite margin mesh. Constants depend on $W$ and the budget constant.

The remaining local possibility from the previous note is a two-dimensional tangent kernel with its one-dimensional compressed rank-one block. Its controlled parabolic key and second tangent coordinate satisfy $q^2,|tq|,|t|^3=O(\varepsilon)$, but the second coordinate is not yet an $O(\varepsilon)$ vector error to a univariate polynomial. One cannot silently apply (1) to it. Also, the current fixed-system Taylor constants need not remain bounded for moving $W$; the global moving ten-equation endpoint remains open.

The replay checks the abstract shallow-pair rule on actual exact polynomial plus vector scores with quantized error cells, repeated keys and endpoint intervals, and verifies the third-jet case on one explicit fixed sphere evaluation space with a nonzero cubic normal coefficient. The quartic positive-two-peak contrast is checked separately as a failure of the pair-count mechanism, not a net lower bound.
