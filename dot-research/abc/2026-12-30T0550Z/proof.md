# A5 two adverse four-point groups: second-order classification on the first-order equality locus

## Statement

Use the strict shared-site two-four-group model and prescribed radii \(r_i=1+\epsilon x_i\) of the companion radius-slope theorem, with eight pairwise distinct fixed real slopes. The uniform small-window range of minimum dimensions remains \(\{5,6\}\). That theorem classified the cases \(D_*>0\) and \(D_*<0\), where \(D_*\) is the maximum, over the nine two-pair partitions, of the cheaper cross matching's mean absolute-distance cost minus the two inside costs.

This note gives a second-order test when \(D_*=0\). It resolves all 131 equality instances in the previous exact 1,050-case bank (102 five-dimensional and 29 six-dimensional). It is not a complete treatment of all equalities: for example the distinct slopes
\[
 A=(0,3,5,6),\qquad B=(2,4,7,8)
\]
have \(D_*=0\) and also zero best second-order margin by exact replay. No conclusion beyond the range \(\{5,6\}\) is made for that instance.

For any pair of pair partitions attaining \(D(P,Q)=0\), relabel the four pairs \(1,2\) in group \(A\) and \(3,4\) in group \(B\) so the cross matching \(13,24\) has minimum cross cost. Call this matching *binding*. The other matching \(14,23\) is also binding if its cost equals the inside sum. Define
\[
 C_{lm}=\tfrac14\sum_{i\in P_l,j\in P_m}|x_i-x_j|,
 \quad S=C_{12}+C_{34}=C_{13}+C_{24},\quad
 T_{lm}=\tfrac18\sum_{i\in P_l,j\in P_m}|x_i-x_j|\max(x_i,x_j).
\]
Here \(P_1,P_2,P_3,P_4\) are all four pairs after relabeling. Write
\[
 T^{(1)}=T_{12}+T_{34}-T_{13}-T_{24},\qquad
 T^{(2)}=T_{12}+T_{34}-T_{14}-T_{23}.
\]

The first-order direction Gram perturbation \(E\) has every interpair entry in the blocks \(12,34,13,24\) fixed to \(-|x_i-x_j|/2\). If both matchings bind, the remaining interpair blocks \(14,23\) are fixed the same way. Otherwise those remaining eight entries range over
\[
 -|x_i-x_j|/2\le E_{ij}\le |x_i-x_j|/2,\qquad
 \sum_{ij\in 14\text{ or }23}E_{ij}=-2S,
\]
where each unordered entry is counted once. The inside-pair entries and zero diagonal can be chosen to complete the tangent matrix as explained below.

Put \(z_l=(e_i+e_j)/2\) and \(t_l=(e_i-e_j)/2\) on the physical label coordinates of pair \(l=\{i,j\}\). Let \(e_{lm}=z_l^TEz_m\). For binding matching \(13,24\) define
\[
 B^{(1)}(E)=2\left[(e_{12}-e_{24})(e_{12}-e_{13})
 +\sum_{j=1}^4 ((z_1-z_4)^TEt_j)((z_2-z_3)^TEt_j)\right].
\]
The analogous \(B^{(2)}\) swaps pair labels \(3,4\).

* For a single binding matching the margin of this pair partition is \(T^{(1)}-\min_E B^{(1)}(E)\), where the minimum is over the eight-entry box/sum polytope above. The objective is affine linear there.
* For two binding matchings all relevant entries are fixed; the partition's margin is \(\min(T^{(1)}-B^{(1)},T^{(2)}-B^{(2)})\).

Let the **second-order margin** be the maximum of these margins over pair partitions with \(D(P,Q)=0\). If it is strictly positive, the prescribed minimum dimension is exactly five for all sufficiently small positive \(\epsilon\). If strictly negative it is exactly six for all sufficiently small positive \(\epsilon\). If zero the test makes no conclusion.

The finite minimization of an affine objective over a box with prescribed sum is elementary: start at all lower bounds and increase coordinates in ascending objective-coefficient order, each to its upper bound or until the desired sum is reached. Any allocation violating this order can be improved by moving mass from a higher coefficient to an unsaturated lower one. This is also an exact proof of the minimum used in the negative certification.

## Necessity: no differentiability assumption on actual realizations

Suppose a sequence \(\epsilon\downarrow0\) has dimension at most five. As in the companion interleaved proof, each limiting within-group Gram block must consist of two residual opposite pairs, with four pair means approaching one pole and four contrast directions orthogonal of squared norm \(1/2\). Along a subsequence choose the limiting pair partitions. The first-order theorem proves the four actual mean differences are \(O(\epsilon)\). More is useful here: all entries of the actual direction Gram differ from its neutral limit by \(O(\epsilon)\). Indeed inside a limiting pair its dot equals \(2\|w_l\|^2-1=O(\epsilon)\) from the same projection estimate; between the two pairs of an adverse group, all four dots are below \(1/2\), while their mean deficit from \(1/2\) is \(O(\epsilon)\), so each deficit is \(O(\epsilon)\). All cross dots are already \(1/2+O(\epsilon)\).

Pass to a convergent subsequence of normalized Gram differences, giving a symmetric first-order matrix \(E\). Its diagonal is zero. If \(w_l=y_l+a_l n\) in the contrast span and its oriented normal as before, all \(y_l=O(\epsilon)\), all \(a_l=1/\sqrt2+O(\epsilon)\), and we may take limits
\[
 \alpha_l=\lim_{\epsilon\to0}\frac{a_l-1/\sqrt2}{\sqrt2\,\epsilon}.
\]
Then \(e_{lm}=\alpha_l+\alpha_m\) for all means, including the diagonal. The first-order inequalities force \(D(P,Q)\ge0\), so under \(D_*=0\) this pair partition attains zero. For a binding matching the summed upper bound on the two inside mean derivatives equals its summed cross lower bound. Thus each of the four mean inequalities used there holds at equality. Each has four constituent individual comparisons bounded on one side; equality of their average forces every individual derivative to saturate the stated lower threshold. This proves the fixed-entry assertions. The remaining cross derivatives obey their boxes and the additive mean identity, giving the displayed sum.

For the next order, the exact lower physical threshold has expansion
\[
 \frac{\min(r_i,r_j)}{2\max(r_i,r_j)}
 =\frac12-\frac{|x_i-x_j|}{2}\epsilon
   +\frac{|x_i-x_j|\max(x_i,x_j)}{2}\epsilon^2+O(\epsilon^3).
\]
The mean of its second-order coefficients is \(T_{lm}\). For binding matching \(13,24\), the strict neither upper bounds and middle lower bounds give
\[
 w_1\cdot w_2+w_3\cdot w_4-w_1\cdot w_3-w_2\cdot w_4
 \le \epsilon^2 T^{(1)}+O(\epsilon^3).
\]
The first-order terms cancel by binding equality. The left side is exactly \((w_1-w_4)\cdot(w_2-w_3)\).

Divide by \(\epsilon^2\). The scalar normal components divided by \(\epsilon\) converge to \(\sqrt2(\alpha_1-\alpha_4)\) and \(\sqrt2(\alpha_2-\alpha_3)\). Their products give the first term of \(B^{(1)}\), since \(\alpha_1-\alpha_4=e_{12}-e_{24}\) and \(\alpha_2-\alpha_3=e_{12}-e_{13}\). For the contrast-span components, the four actual half-difference vectors \(v_j\) have Gram tending to \(I/2\), and
\[
 \frac{(w_l-w_m)\cdot v_j}{\epsilon}
 \longrightarrow (z_l-z_m)^TEt_j.
\]
The projection inner product is given by multiplying these cross-coordinate vectors with the inverse contrast Gram. Its limit is twice their ordinary inner product. This is the remaining sum in \(B^{(1)}\). Thus \(B^{(1)}(E)\le T^{(1)}\) is necessary; the same holds for any other binding matching. No twice-differentiable direction sequence, second-order Gram limit, or rates beyond the established \(O(\epsilon)\) first-order bounds were assumed.

For a single binding matching the pole term is fixed by the saturated mean sums. At \(j=1,4\), the factor \((z_1-z_4)^TEt_j\) depends on the nonbinding block \(14\), while the other factor uses only fixed interpair entries. At \(j=2,3\), the opposite factor can depend on nonbinding block \(23\); its partner is fixed. Also \(z_j^TEt_j=0\) exactly for symmetric \(E\) with zero diagonal, so within-pair entries do not enter. This proves the objective is affine linear in the eight free entries. Necessity of the displayed margin being nonnegative follows.

## Sufficiency: constructing a strict second-order realization in dimension five

Assume a pair partition has strictly positive margin. In the single-binding case take an optimal box allocation. Because the other matching has strictly larger cross cost than \(S\), the desired sum lies strictly between the sum of the box lower bounds and upper bounds. Every box has positive width (slopes are distinct). A strictly interior allocation exists, for instance by a common ratio of lower and upper endpoints. Mix it into the optimal allocation by a sufficiently small positive amount so the first-order comparisons in the nonbinding blocks all become strict, while \(B^{(1)}(E)<T^{(1)}\) remains true. In the double-binding case all fixed entries already give both strict second-order margins.

The interpair mean sums are additive: the sums along each matching are all \(-S/2\), and in the one-binding case the sum constraint on the eight free entries ensures exactly that for the other matching. Hence solve \(e_{lm}=\alpha_l+\alpha_m\) by the two-by-two additive cross representation and a shared inter-group shift, as in the companion first-order theorem, now matching the two inside sums at equality. Set \(E\)'s inside-pair off-diagonals \(4\alpha_l\) and diagonal zero.

Let \(X\) be the neutral rank-five direction matrix with each pair's columns \((e_0\pm e_l)/\sqrt2\). The kernel \(K\) is all \(\sum\beta_l z_l\) with zero coefficient sum. The additive mean property gives \(E|_{K\times K}=0\), so there is a first-order direction matrix \(Y\) satisfying \(X^TY+Y^TX=E\), by the tangent solution in the companion theorem. Let \(y'_l=Yz_l\) be the first-order pair mean directions. Then
\[
 (y'_1-y'_4)\cdot(y'_2-y'_3)=B^{(1)}(E)
\]
by the same projection calculation (or by differentiating the neutral mean/contrast relations). Write \(V_{lm}=y'_l\cdot y'_m\).

For second-order mean derivatives seek entries \(V_{lm}+\gamma_l+\gamma_m\). The two inside upper bounds require \(\gamma_1+\gamma_2<T_{12}-V_{12}\) and \(\gamma_3+\gamma_4<T_{34}-V_{34}\). Binding cross lower bounds require \(\gamma_l+\gamma_m>T_{lm}-V_{lm}\) on each binding pair of blocks. Other cross mean second-order values are unrestricted, due to first-order strictness. The strict positive margin states exactly that the sum of the inside upper bounds exceeds the sum of the cross lower bounds for each binding matching. Choose the total \(\sum\gamma_l\) between the maximum of these matching lower sums and the inside upper sum. For each binding matching split that total into two values strictly above its respective lower bounds; for a nonbinding matching choose any two values with that same total. As before this two-by-two additive cross matrix determines \(\gamma_l\) up to an inter-group shift; adjust the shift to make both inside upper bounds strict.

Now construct a symmetric full second-order Gram increment \(F\) with diagonal zero and with mean matrix \(z_l^TFz_m=V_{lm}+\gamma_l+\gamma_m\) for all \(l,m\). Inside each limiting pair its sole off-diagonal entry is twice the desired mean diagonal. Between pairs whose first-order comparisons were saturated (inside and binding), choose second-order entries \(|x_i-x_j|\max(x_i,x_j)/2\) plus one common shift for that pair-pair block to produce the desired mean. The shift is strictly negative for an inside block and strictly positive for a binding cross block by the \(\gamma\) bounds. For a nonbinding block set its entries to its desired mean, without other restrictions.

Then \(F-Y^TY\) vanishes on \(K\times K\) because its mean form is additive. Again the tangent representation supplies a direction matrix \(Z\) with
\[
 X^TZ+Z^TX=F-Y^TY.
\]
The actual unit vectors obtained by normalizing the columns of \(X+\epsilon Y+\epsilon^2 Z\) have Gram \(G_0+\epsilon E+\epsilon^2 F+O(\epsilon^3)\). This normalization changes entries only by \(O(\epsilon^3)\), since both \(E\) and \(F\) have zero diagonal. Each limiting opposite-pair dot has fixed strict margin; all nonbinding cross comparisons were made first-order strict; every saturated comparison now has strict second-order margin. Therefore the full strict physical table is realized in dimension at most five for sufficiently small positive \(\epsilon\). Uniform lower five gives equality.

## Exact controls

The standalone replay begins from the complete 1,050-case distinct-slope bank and isolates its 131 first-order equality cases. It independently solves all 468 equality pair partitions, including three with two binding matchings, using exact allocation and Gram arithmetic. Their best second-order signs split into 102 positive and 29 negative, with none equal in that bank. Every positive case is turned into a rational raw-direction perturbation of order two by two exact tangent solves; the first and second identities, independent computation of the mean coefficient, and the literal normalized direction comparisons are all checked. All 7,336 ordered signs pass; there are 13,056 first/second tangent identity checks, no final scale halvings and at most one interior-allocation blend halving. A rank-six upper construction is independently verified for every negative case.

For the explicit new third-order unresolved test, take \(A=(0,n+1,n+3,n+4)\), \(B=(n,n+2,n+5,n+6)\). For \(n=1,\ldots,10\) the first-order diagnostic is identically zero in the exact computations, and the best second-order margins are \((n-2)/4\). In particular \(n=2\) gives an additional real equality case outside the previous spacing bank. This is an exact finite family of tests, not a claim about all real \(n\). The unresolved branch of the second-order theorem is meaningful.

