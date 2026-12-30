# A scale-exact reduction to the unresolved mean-height parabolic-cylinder score problem

This identifies a necessary abstract problem for the last fixed rank-four parabolic exceptional branch of the ten-equation spherical net question. It shows why further use of the already established small-product residual conditions alone cannot eliminate the intermediate query directions: a rescaling makes those products arbitrarily cheap while preserving any given finite strict parabolic-cylinder height score bank. No counterexample to the abstract mean-height problem, and no unrestricted spherical endpoint, is claimed.

## 1. The abstract finite problem

Let sites be arbitrary triples $(T_i,Q_i,H_i)\in\mathbb R^3$ indexed by $i$, with a finite family of strict scores
\[
           A T_i+B Q_i+C T_i^2+D H_i-k,\qquad |D|\le1 ,
\]
where the coefficients and threshold constant vary by query, and there is a common absolute margin $\gamma>0$ on all labels for every query. Assume only the bare mean height bound
\[
                            \frac1N\sum_i|H_i|\le K\gamma . \tag{1}
\]
There are no bounds on the two base coordinates or the base polynomial coefficients. This is a halfspace range problem on the rank-one parabolic cylinder with four-dimensional features $(T,Q,T^2,H)$. The height variable is the only component with the moment/margin restriction. Any family, finite or infinite, has only finitely many distinct traces on a fixed finite stock; for the transfer select a representative score of the same declared margin for every trace of interest.

The following is a genuine implication. **If the original fixed-system ten-equation bare-first-mean linear conjecture holds for every stock and query family for a certain one fixed rank-four exceptional complement specified below, then this abstract mean-height problem also has a uniform linear bound in $R=N/r$ for every fixed $K$.** Equivalently any sequence of counterexamples to the abstract conjecture gives actual counterexamples for that same fixed spherical system. The transfer preserves the entire prescribed strict trace bank on its actual labels, not a subset or approximate reconstruction.

## 2. One fixed exceptional evaluation complement

Let $x_0=e_4\in S^3$, with orthonormal tangent vectors $v=e_1,w=e_2,n=e_3$. In homogeneous notation $X_0=(1,x_0)$, set $V(x)=(1,x)(1,x)^\top$, and write $DV(a)=X_0(0,a)^\top+(0,a)X_0^\top$. Define
\[
 W=\operatorname{span}\{V(x_0),DV(v),DV(w),V_2\},\qquad
 V_2=(0,v)(0,v)^\top-\tfrac12 DV(x_0).
\]
This is an actual four-dimensional subspace in the fourteen-dimensional sphere evaluation hyperplane. The first three matrices are independent and compress to zero on $X_0^\perp$, while $V_2$ compresses to the nonzero rank-one $\tilde v\tilde v^\top$, so all four are independent. Its tangent kernel at $x_0$ is exactly $\operatorname{span}(v,w)$: the missing $DV(n)$ is independent of the first three and has zero compression, whereas $V_2$ has nonzero compression. Thus this is a genuine fixed exceptional parabolic complement, not a varying-system surrogate. Its unique affine normal direction at the local parabolic three-flat is $n$.

For any actual nearby sphere point write its three tangent coordinates $(t,q,z)$ and its radial coordinate as $\sqrt{1-t^2-q^2-z^2}$. Its evaluation residual satisfies the pointwise upper bound
\[
 \operatorname{dist}(V(x),W)
       \le C_0\big(|z|+|t|^3+q^2+|tq|\big) . \tag{2}
\]
Indeed subtract the actual $W$ element $V(x_0)+tDV(v)+qDV(w)+t^2 V_2$. The radial displacement differs from $-t^2/2$ by $O(q^2+z^2+t^4)$ on a fixed small local chart. Expanding the rank-one evaluation leaves only a linear $z$ term, tangent products other than the retained $t^2$ term, and the radial corrections. Products involving $z$ are bounded by $O(|z|)$, $t^4$ by $O(|t|^3)$, and remaining radial products by the displayed terms. This proves (2) with an absolute local constant. An orthonormal ten-equation basis of $W^\perp$ gives exactly this residual norm.

## 3. Exact rational stereographic embedding and score identity

Take a common small $s>0$ and put
\[
       u_i=(s^4T_i,s^7Q_i,s^{10}H_i),\qquad
       h_i=(1+\|u_i\|^2/4)^{-1},\qquad
       x_i=(h_i u_i,\,2h_i-1)\in S^3.
\]
The sphere identity follows by direct substitution, and this chart is injective in $u$; distinct abstract triples remain distinct actual labels. If multiplicities are desired they can remain indexed labels, or arbitrarily tiny rational perturbations preserving the finite strict score bank can make distinct sites. Rational input triples and rational $s$ give rational actual sites. The tangent coordinates are exactly $t=h_i s^4T_i,q=h_i s^7Q_i,z=h_i s^{10}H_i$.

To an abstract score associate the physical spatial vector and constant
\[
 N=(s^6 A,\ s^3 B,\ D,\ -2s^2 C),\qquad
 k_{\rm phys}=-2s^2 C+s^{10}k .
\]
Since the abstract coefficient bank is finite and $|D|\le1$, for sufficiently small $s$ these physical vectors have norm at most two; divide all scores, thresholds and margins by two afterward to meet the unit-normal convention. The exact physical score divided by $s^{10}$ is
\[
 \frac{N\cdot x_i-k_{\rm phys}}{s^{10}}
   =h_i\big[A T_i+B Q_i+C T_i^2+D H_i+
                       C s^6 Q_i^2+C s^{12} H_i^2\big]-k. \tag{3}
\]
This uses the exact identity $4(1-h_i)=h_i\|u_i\|^2$ and retains the actual radial sphere component. Since $h_i\to1$ uniformly on the finite stock, (3) tends uniformly over the finite query bank to the original abstract score. Choose $s$ sufficiently small to make the difference less than $\gamma/2$ on all labels and tests. Both positive and negative signs then agree strictly. After the coefficient normalization a common physical margin at least $\gamma_{\rm phys}=s^{10}\gamma/4$ is valid.

The exact actual residual bound (2), since $0<h_i\le1$, gives
\[
 \frac{\operatorname{dist}(V(x_i),W)}{s^{10}}
 \le C_0\left(|H_i|+s^2|T_i|^3+s^4 Q_i^2+s|T_iQ_i|\right).
\]
For the particular finite stock, decrease $s$ further so the average of the three extra nonnegative terms is at most $\gamma$. In view of (1), the physical average residual is at most $C_0(K+1)s^{10}\gamma=4C_0(K+1)\gamma_{\rm phys}$. This is the required bare mean residual bound with a constant independent of the stock, margin and vanishing common scale. All sites use the **same fixed** evaluation subspace $W$.

Every spherical strong net for the resulting physical traces at threshold $r$ projects by its actual label indices to an abstract net for the prescribed strict bank. Therefore a bound $O(R)$ with constant depending only on this fixed $W$ and the physical mean budget would give the corresponding uniform abstract bound, proving the implication.

## 4. Why the known two easy coefficient regimes do not cover this reduction

For a query with nonzero fixed base coefficients $B,C$, its physical second tangent coefficient has size of order $s^3|B|$ while the coefficient of the parabolic quadratic term has size of order $s^2|C|$ (the natural second-jet spatial vector has radial component $-1/2$). Both tend to zero. However
\[
 \frac{s^3|B|}{\sqrt{\gamma_{\rm phys}}}
             \asymp s^{-2}|B|/\sqrt\gamma\longrightarrow\infty,\qquad
 \frac{s^2|C|}{\gamma_{\rm phys}^{1/3}}
             \asymp s^{-4/3}|C|/\gamma^{1/3}\longrightarrow\infty.
\]
Thus, for each such test on the fixed abstract bank, the physical family is in the very intermediate regime not handled by either the small-$b$ or small-$c$ theorem, and not by uniform fixed-angle transversality. The product constraints $t^3,q^2,tq$ become arbitrarily small compared to the height part of the residual. They do not force the abstract base stock to have a useful extra spacing restriction.

This is a methodological reduction for the remaining fixed $W$ geometry. It does not imply the abstract problem is hard, but it makes a candidate obstruction precise and avoids proving a bound only for a misleadingly restricted version of the exceptional parabolic branch. The reverse direction is not asserted: actual physical local scores may have additional small variable error components besides the one explicit height variable, and a uniform proof for the abstract one-height problem does not automatically handle them. The larger moving-system endpoint remains even farther.

The replay uses exact rational stereographic sites, the fixed four-space rank and tangent-kernel identities, the exact physical score rescaling, strict finite abstract test banks, and actual evaluation residual upper bounds at vanishing common scales. Its controls certify a transfer, not a lower bound for the mean-height family.
