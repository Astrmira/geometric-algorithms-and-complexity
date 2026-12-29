# C7: an analytic six-run insertion lemma from two cubic-order contacts

This is a sufficient mechanism for gaining six runs in a strict whole-axis cubic envelope. It is conditional on a hidden curve and two suitable old macro switches; it does not assert that the abstract extremizers at 26,27 or arbitrary gain-six insertions satisfy those conditions. It also identifies the limiting equations behind a class of insertion degeneracies.

## 1. Positive two-cube decomposition of a monotone cubic

A real cubic \(F(t)=a t^3+b t^2+c t+d\), \(a>0\), has \(F'(t)>0\) for every real t if and only if it has the unique representation
\[
 F(t)=\lambda(t-u)^3+\nu(t-v)^3,\qquad u<v,\quad\lambda,\nu>0.
\]
Indeed in the forward direction set normalized moments
\[
 m=-b/(3a),\quad s=c/(3a),\quad r=-d/a.
\]
Strict positive derivative is exactly positive variance \(\sigma^2=s-m^2>0\). Solve the unique two-node moment equations using
\[
 S=(r-ms)/\sigma^2,\qquad P=Sm-s,\qquad G(t)=t^2-St+P.
\]
Because \(G(m)=m^2-s<0\), G has distinct real roots u<m<v. Set \(w=(v-m)/(v-u)\in(0,1)\), so wu+(1−w)v=m. The relation \(z^2=Sz-P\) at each root implies the weighted second moment is \(Sm-P=s\); its weighted third moment is \(Ss-Pm=r\) by the definition of S. Hence coefficient matching gives \(\lambda=aw,\nu=a(1-w)\) and the claimed decomposition. Conversely the derivative of a positive sum of two distinct cubes is \(3\lambda(t-u)^2+3\nu(t-v)^2>0\). Uniqueness follows because any such two-node weights obey the same two orthogonality equations for their monic quadratic, uniquely solvable under positive variance, and then the weights are fixed by the mean. This is the exact two-point moment construction, not an appeal to numerical cubic fitting.

## 2. Two-port insertion

Let an existing strict simple-switch cubic envelope use named polynomials, including A and C, and have two different switches at u<v:
* A→B at u,
* D→C at v,

where A≠C and B,D are neither A nor C; B and D may be the same label. Assume there exists a hidden cubic X with
\[
 X-A=\lambda(t-u)^3,\qquad X-C=-\nu(t-v)^3,\quad\lambda,\nu>0,
\]
and X is strictly below the existing envelope at every real t other than u and v. At those points it equals the old maximum by the respective contact equations.

Then a sufficiently small perturbation of the old bank and addition of a new cubic yields exactly the old word with these two transitions replaced by
\[
 A\ X\ A\ X\ B,\qquad D\ X\ C\ X\ C .
\]
In particular the number of runs increases by six and the newly inserted label occurs four times. All switches remain simple and no extra maximum ties occur.

### Proof

Write \(s_u=(B-A)'(u)>0\) and \(s_v=(C-D)'(v)>0\) by the old simple maximum switches. Take a constant \(K>2\max(s_u,s_v)\) and lower each of B,D by Kε, only once if they coincide. Keep A,C unchanged. For small ε>0 the old word persists, by simple switch stability on compact intervals and the tail signs: constant perturbations cannot change eventual polynomial dominance, and all old tail differences are strictly positive with positive minima sufficiently far out. In particular the old A→B switch moves to \(u+(K/s_u)\epsilon+O(\epsilon^2)\), and D→C moves to \(v-(K/s_v)\epsilon+O(\epsilon^2)\).

Let h be the unique Hermite cubic satisfying
\[
 h(u)=h(v)=0,\qquad h'(u)=-\lambda,\quad h'(v)=\nu.
\]
The four independent Hermite conditions at two distinct nodes determine it. Use the new label \(X_\epsilon=X+\epsilon^2h\). For fixed scaled local coordinate z,
\[
\begin{aligned}
 \epsilon^{-3}(X_\epsilon-A)(u+\epsilon z)&=\lambda(z^3-z)+O(\epsilon),\\
 \epsilon^{-3}(X_\epsilon-C)(v+\epsilon z)&=-\nu(z^3-z)+O(\epsilon).
\end{aligned}
\]
The convergence is uniform with its first derivative on each fixed bounded z range, by polynomial Taylor expansion of h. Each difference therefore has three distinct simple real roots near scaled z=−1,0,1, with alternating signs. There are no further roots of these same differences, as each has degree three and nonzero limit leading coefficient.

Near u the only relevant old polynomials are A and lowered B, because the other old maxima were separated by a strict gap there. The derivative of \(B-K\epsilon-X_\epsilon\) is strictly positive throughout a sufficiently small fixed neighborhood (it tends at u to s_u>0). At t=u+2ε its value is \((2s_u-K)\epsilon+O(\epsilon^2)<0\), and at t=u+Mε for any fixed M>K/s_u it is positive for sufficiently small ε. Thus it has exactly one simple zero there, after the third root of X_\epsilon−A. Before that crossing B is below X_\epsilon; after it B is above X_\epsilon, which itself is then above A. The sign pattern of X_\epsilon−A yields exactly A X A X B in this neighborhood.

At v apply the reversed argument. The derivative of \(D-K\epsilon-X_\epsilon\) is strictly negative in a small fixed neighborhood; its unique simple crossing lies near \(v-(K/s_v)\epsilon\), before the first of the three roots of X_\epsilon−C. Before that crossing D dominates both C and X_\epsilon. After it, the three roots with negative leading coefficient give X C X C, hence exactly D X C X C.

Outside these two neighborhoods, X is strictly below the old envelope. On compact parts it is uniformly separated, so small perturbations preserve separation. On the two infinite tails its leading cubic coefficient is strictly interior to those of the old tail winners: the left tail's leading coefficient is ≤ that of A since the left tail wins at negative infinity; the right tail's is ≥ that of C by the analogous positive-infinity argument. The leading coefficient of X exceeds A's by λ and is smaller than C's by ν. Thus strict tail separation persists under the small coefficient change ε²h and constant lowering of B,D. The other old switches retain their simple crossings and strictness, as already argued. This completes the exact word replacement and count.

For rational old data, rational u,v,λ,ν, take rational K,ε and h from the rational Hermite system, so the enlarged bank is rational. The general free-word rational perturbation theorem also gives rational banks for a resulting strict word without these special rational port assumptions.

## 3. Why the conditions matter

The contact equations force \(C-A=\lambda(t-u)^3+\nu(t-v)^3\), a strictly increasing cubic difference. Thus one can recover the only candidate two macro ports for this limiting double-triple-contact mechanism from the moment formula in part 1. Conversely the recovered ports need not be the relevant old switches, and the corresponding X may rise above the old envelope away from them. Those are indispensable further global requirements; not all pairs or prescribed gain-six insertions are covered.

If a convergent sequence of attempted insertions has three distinct new-minus-A roots tending to u and three new-minus-C roots tending to v, with nonvanishing limit cubic leading differences and the indicated orientations, the same equations are necessary in the limit by polynomial factorization. If coefficients diverge without an applicable normalization, a leading difference vanishes, a nominal insertion involves roots at different macro scales, or the new windows are not located at two adjacent old transitions, this diagnostic does not apply.

In particular simply perturbing the hidden X while fixing both old switches would not generally produce six new runs. The leading-order three-root clusters in the Hermite construction are centered at each contact, with one root on each side. The old switch displacements of order ε expose the entire clusters, while the perturbation of X is order ε². This explains an important degree-of-freedom issue in the two-port limit.

## 4. Exact example

Take u=−1,v=1, λ=ν=1, and
\[
 A=0,\quad C=(t+1)^3+(t-1)^3,\quad X=(t+1)^3,\quad B=X+1-t^2 .
\]
The old envelope is exactly ABC with switches −1,1: B>X in between, while outside B<X≤A or C as appropriate. The hidden X is strictly below the old envelope except at the two contacts. The Hermite polynomial is \(h=(t^2-1)/2\). Choose ε=1/100 and lower B by 6ε (K=6>2·2). The resulting four cubics have the strict envelope A X A X B X C X C, a gain of six compared with the old three-run bank.

This is independently checked by exact rational probes and full real-root Sturm isolation in replay.py. The replay also checks the two-point moment formula on arbitrary rational positive two-cube banks, recovering their original port quadratic and positive weights.
