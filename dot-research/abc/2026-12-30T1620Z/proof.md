# A5 — Exact universal joint radius-spread and positive angular-margin threshold for shared stations

This is an independent geometry continuation of the shared-site model, supplementing the earlier zero-margin radius-spread result by simultaneously allowing a prescribed radius spread and a positive margin. The proof is self-contained and avoids the earlier OU interpolation argument. Its key estimate uses the one-dimensional cut metric and a two-direction rank-one inverse comparison. It is **not** an assertion that the main monograph's complete minimum-incidence-dimension problem has been solved.

## 1. Model and exact statement

Let \(n\ge3\), \(1\le R<\infty\), \(0<\gamma<1/2\). At a common origin, prescribe distances \(r_i>0\), with \(\max r_i/\min r_i\le R\). A station \(i\) is simultaneously a candidate and a target at \(p_i=r_i v_i\), where the \(v_i\) are unit vectors in an otherwise unrestricted Euclidean dimension. The directed relationship \(i\to j\) is that \(p_j\) is strictly closer to \(p_i\) than the origin is. Equivalently, if \(g_{ij}=\langle v_i,v_j\rangle\), its sign is the sign of \(g_{ij}-r_j/(2r_i)\), by
\[
 r_i^2-\|p_i-p_j\|^2=2r_ir_j\left(g_{ij}-\frac{r_j}{2r_i}\right).
\]
For a positive relationship require \(g_{ij}\ge r_j/(2r_i)+\gamma\); for a negative relationship require \(g_{ij}\le r_j/(2r_i)-\gamma\). Thus the weak inequalities still give strictly correct geometric signs. This is an angular (normalized squared-distance difference) margin; it is not an unnormalized clearance measured in length units.

A table is **pairwise admissible** when, for each unordered pair separately, both directed requirements can be met by real unit vectors at the prescribed radii, with distinct sites. No joint realizability is assumed. In particular, if \(q=\max(r_i/r_j,r_j/r_i)\), both relationships require \(g_{ij}\ge q/2+\gamma\); neither requires \(g_{ij}\le 1/(2q)-\gamma\). A single positive relationship can only point toward the smaller radius, and is feasible precisely when its interval \([1/(2q)+\gamma,q/2-\gamma]\) meets \([-1,1]\); this requires \(q-1/q\ge4\gamma\). For \(q=1\) a one-way pair is impossible. Distinctness is immaterial in this interval when \(\gamma>0\), except that pairs at equal radii must not have Gram entry 1.

Set
\[
 m=\lfloor n/2\rfloor,\qquad k=\lceil n/2\rceil,\qquad
 A_p=\frac12-\gamma+\frac{\frac12+\gamma}{p}.
\]
**Theorem.** The following are equivalent:

1. For every prescribed radius bank with spread at most \(R\), every pairwise-admissible table on the shared stations has a joint Euclidean realization with margin at least \(\gamma\).
2. All symmetric real matrices with unit diagonal and entries, independently for \(i<j\), in
   \[
   \left[\frac12\min(r_i/r_j,r_j/r_i)-\gamma,\;
         \frac12\max(r_i/r_j,r_j/r_i)+\gamma\right]
   \tag{1}
   \]
   are positive semidefinite, for every such radius bank.
3. The exact inequality is
   \[
   \boxed{(R+2\gamma)^2\le4A_m A_k.}
   \tag{2}
   \]

A joint realization under (2) can always be chosen in dimension at most \(n\). Strict inequality in (2) gives positive definiteness for every matrix in (1). At equality the balanced two-block both/neither table below forces rank exactly \(n-1\) and therefore requires dimension \(n-1\) in the shared-direction model. For a strict margin larger than \(\gamma\), local requirements must themselves be strictly feasible; under this convention strict inequality in (2) is necessary and sufficient for the universal guarantee.

For even \(n\) the exact tradeoff is particularly simple:
\[
 R+4\gamma(1-1/n)\le1+2/n.
\tag{3}
\]
For odd \(n\), (2) is the exact quadratic tradeoff, not merely a bracket. At \(R=1\), the even margin threshold is \(1/[2(n-1)]\); the odd threshold is its distinct algebraic counterpart. The derivation also gives the zero-margin robust PSD result if one sets \(\gamma=0\), but equality at zero margin is not a guarantee of strict geometric signs. We focus on positive margins.

## 2. The cut-metric domination, including nonuniform weights

Normalize \(r_i\in[1,R]\) by common scaling. For every \(x\in\mathbb R^n\), write \(w_i=|x_i|\), \(W=\sum_iw_i\), and \(x_i=\sigma_i w_i\), where \(\sigma_i\in\{-1,1\}\) (choose either sign when \(w_i=0\)). Put \(a=1/2+\gamma\), \(b=1/2\).

For \(R>1\) set \(u_i=(r_i-1)/(R-1)\in[0,1]\). Consider the least possible quadratic \(x^\top Gx\) over (1). It occurs by taking the lower interval endpoint on same-sign pairs and the upper endpoint on opposite-sign pairs. At equal radii its value is
\[
 a\|w\|^2+b(\sigma^\top w)^2-\gamma W^2.
\tag{4}
\]
For a pair write \(q=r_{\max}/r_{\min}\ge1\). Relative to equal radii the same-sign quadratic loses \(w_iw_j(1-1/q)\), and the opposite-sign quadratic loses \(w_iw_j(q-1)\). Both losses are at most
\[
 (R-1)w_iw_j|u_i-u_j|,
\tag{5}
\]
because \(1-1/q\le q-1=(r_{\max}-r_{\min})/r_{\min}\le r_{\max}-r_{\min}\). This is an exact inequality for every pair; no Taylor series or uniform weights have been assumed.

The elementary cut decomposition of linear distance is
\[
 \sum_{i<j}w_iw_j|u_i-u_j|
 =\int_0^1\left(\sum_{u_i\le t}w_i\right)
                 \left(\sum_{u_i>t}w_i\right)\,dt
 \le\max_{\tau\in\{-1,1\}^n}\frac{W^2-(\tau^\top w)^2}{4}.
\tag{6}
\]
The equality of the integral follows from the length of the interval between each \(u_i,u_j\). Choose a maximizing cut \(\tau\). Since the cut may depend on \(w\), its existence is used only for this particular quadratic evaluation, not for a global common choice of cut.

Let \(c=(R-1)/4\), \(d=\gamma+c\). Combining (4)-(6), we obtain for every permitted \(G\)
\[
 x^\top Gx\ge
 a\|w\|^2+b(\sigma^\top w)^2+c(\tau^\top w)^2-d W^2.
\tag{7}
\]
If \(R=1\), (7) follows directly from (4) with \(c=0\), no division by \(R-1\) required. The formula also covers zero coordinates, all-same-sign vectors and the zero vector.

## 3. Exact worst two-cut inverse bound (why odd parity matters)

Let \(J\) be the all-ones column vector and set
\[
 M=aI+b\sigma\sigma^\top+c\tau\tau^\top.
\]
We will show \(M-dJJ^\top\succeq0\) for **all** two sign vectors under (2). This is stronger than needed for (7).

Reverse the signs of either vector when needed, so \(J^\top\sigma\ge\delta\) and \(J^\top\tau\ge\delta\), where \(\delta=n\bmod2\). This is possible because the signed sums are integers with the parity of \(n\); reversal leaves the corresponding outer product unchanged. Set
\[
 z=\frac{b\sigma+c\tau}{b+c}.
\]
The exact covariance identity is
\[
 b\sigma\sigma^\top+c\tau\tau^\top-(b+c)zz^\top
   =\frac{bc}{b+c}(\sigma-\tau)(\sigma-\tau)^\top\succeq0.
\tag{8}
\]
We have \(J^\top z\ge\delta\) and \(\|z\|^2\le n\) (each coordinate lies in \([-1,1]\)). Since \(a>0\) both matrices are positive definite. Inverse Loewner order reverses positive-definite order; this follows by congruence with the inverse square root of the smaller matrix. The usual rank-one inverse identity, obtained by direct multiplication, then gives
\[
 \begin{aligned}
 J^\top M^{-1}J
 &\le J^\top(aI+(b+c)zz^\top)^{-1}J\\
 &=\frac n a-\frac{(b+c)(J^\top z)^2}{a(a+(b+c)\|z\|^2)}\\
 &\le \frac n a-\frac{(b+c)\delta^2}{a(a+(b+c)n)}
 =D_*.
 \end{aligned}
\tag{9}
\]
This upper bound is attained exactly by choosing \(\sigma=\tau\) to be a balanced sign partition (sizes \(m,k\)). Such a partition has \(|J^\top\sigma|=\delta\) and \(\|\sigma\|^2=n\), hence both inequalities in (9) are equalities. This argument needs neither continuity in the weights nor a relaxation that ignores odd parity.

For \(d\ge0\), the criterion \(M-dJJ^\top\succeq0\) is just \(dJ^\top M^{-1}J\le1\), by writing it as a congruence of \(I-dyy^\top\) with \(y=M^{-1/2}J\). Strict inequality gives positive definiteness. Consequently the common sufficient criterion for all two sign vectors is exactly \(dD_*\le1\).

To identify this scalar condition, evaluate \(M-dJJ^\top\) on the balanced aligned partition. On the orthogonal complement of \(J,\sigma\) its quadratic coefficient is \(a>0\). For a vector constant on each of the two groups, let \(S,T\) be its sums on the groups (arbitrary real numbers in this matrix test). Its quadratic is
\[
 \begin{aligned}
 a(S^2/m+T^2/k)+(b+c)(S-T)^2-d(S+T)^2
 =A_mS^2+A_kT^2-(R+2\gamma)ST.
 \end{aligned}
\tag{10}
\]
Since both \(A_m,A_k>0\), this is positive semidefinite exactly when (2) holds, and positive definite exactly for strict inequality. Thus \(dD_*\le1\) is equivalent to (2), proving the robust PSD assertion (2 of the theorem). Equation (7) transfers strict positive definiteness as well: for nonzero \(x\), \(w\ne0\), and the comparison matrix selected for this \(w\) is positive definite.

## 4. Realization and exact obstruction

Under (2), every entry in interval (1) lies strictly below 1 and above -1 when \(n\ge3\). In fact \(A_m A_k\le3/4\) for \(\gamma\ge0,n\ge3\), so \(R/2+\gamma\le\sqrt3/2<1\); the lower endpoint is \(1/(2q)-\gamma>-1/2\). For each pair choose the upper endpoint for both, the lower endpoint for neither, and any value in the stated interval for a locally admissible single relationship. These choices belong to (1). The resulting PSD unit-diagonal matrix is the Gram matrix of unit vectors in dimension equal to its rank, at most \(n\), by spectral square root. Set \(p_i=r_i v_i\). No two equal-radius stations coincide because off-diagonal Gram entries are less than 1. Different-radius stations are necessarily distinct. Every directed requirement has the specified normalized margin by the identity in section 1.

To prove necessity, suppose (2) fails. First, if \(R+2\gamma\le2\), use the prescribed radii \(1\) on \(m\) labels and \(R\) on \(k\) labels. Require neither direction within each group and both across groups. For all \(\gamma\) in the stated range these requirements are locally feasible: the within-group upper bound is \(1/2-\gamma\), the cross-group lower bound is \(R/2+\gamma\le1\), and if the latter is 1 then \(R>1\) so the pair still has distinct sites.

If \(R+2\gamma>2\), simply reduce the hard-bank ratio to \(R'=\min(R,2-2\gamma)\ge1\), which is still within the radius-spread promise. Since \(2\sqrt{A_m A_k}\le\sqrt3<2\), the strict failure persists at \(R'\). Thus we need never rely on an individually impossible relationship. For a strict-local-feasibility variant one may choose \(R'\) slightly below the endpoint \(2-2\gamma\).

Choose a test vector with entries \(S/m>0\) on the first group and \(-T/k<0\) on the second. The margin requirements imply for **any** Gram matrix realizing the table
\[
 x^\top Gx\le A_mS^2+A_kT^2-(R'+2\gamma)ST.
\tag{11}
\]
With \(T=1\) and \(S=(R'+2\gamma)/(2A_m)>0\), the right side is \(A_k-(R'+2\gamma)^2/(4A_m)<0\), impossible for a Gram matrix. This proves necessity even for the genuinely pairwise-feasible realization statement (1 of the theorem), not only for the interval matrix property. By choosing the literal interval endpoints, it also directly disproves robust PSD beyond (2).

At equality use \(R'=R\). The same test vector makes the right side zero. Every pair coefficient in (11) is nonzero, so any realizing Gram must saturate every same-sign upper bound and every cross-sign lower bound. The resulting matrix is the constant-block endpoint matrix of (10) after conjugating by the group signs. The two group-constant directions have a rank-one PSD form and the \(n-2\) other directions have eigenvalue \(a>0\). Thus this table forces Gram rank exactly \(n-1\). If one required a margin strictly larger than \(\gamma\), every constraint in (11) becomes strict, contradicting PSD at equality. Conversely, when (2) is strict and every pair is locally strictly feasible at \(\gamma\), there is a common \(\gamma'>\gamma\) small enough to preserve (2) and all finitely many local feasibility intervals; the weak theorem at \(\gamma'\) then supplies the strict margin.

## 5. Scope, tiny cases, and exact controls

The theorem is for a single common origin, a shared candidate/target point bank, freely chosen directions, and prescribed positive radii with a ratio budget. It does not determine the optimal realization dimension for every table at interior parameters, does not treat independent source/target point sets, and makes no claim about unnormalized Euclidean distance margin. For \(n=2\), any individually feasible directed table is trivially jointly feasible (there is only one pair); the independent interval PSD property is instead equivalent to \(R+2\gamma\le2\). For \(n=1\) no pair is present. We do not claim the universality result for \(\gamma\ge1/2\), when locally admissible pairs themselves change qualitatively.

The included independent BigInt rational replay uses exact LDL Schur elimination, exact linear-system inversion and an explicit cut enumeration. No floating eigenvalue decisions occur. The only Number seed is a rational conic parametrization to produce odd boundary values; every resulting boundary condition is verified exactly. It checks:
- 54 rational sharp boundary banks across \(n=3,\ldots,20\), each tested at exact equality and on both sides, including 108 exact PSD rank checks, 54 rank-\(n-1\) cases, 54 positive-definite below-threshold cases and 54 exact negative quadratic witnesses above threshold.
- 23,922 ordered normalized margin and literal squared-distance checks.
- All 16,440 interval-cube vertices of 45 small banks (\(n=3,4,5\)), including 18 singular vertices; exact PSD for each vertex and strict rank for below-threshold banks.
- 640 diverse weighted quadratic evaluations, including 160 all-same-sign choices and zero coordinates; 81,600 individual cut states; 640 direct rational inversions verifying the bound (9) and the full quadratic chain (4)-(7).
- Fourteen \(R=1\) cases (\(n=3,\ldots,16\)), including exact even boundary and rational brackets of the odd algebraic threshold, with 28 side/rank checks.

These finite computations corroborate independent parts of the analysis; the proof above is the reason the theorem holds for arbitrary real weights, radii, signs and dimension.
