# A1: maximum-volume physical-query error parallelotopes, sharp compression dimension, and rotation discretization

## Scope and relationship

This extends the companion work on maximum-volume uncertainty ellipsoids, sharp batch support, and optimal confidence. An ellipsoid fit can waste a factor \(r^{r/2}\) in volume if an actual coordinate quantizer needs a box. Here the directly fitted uncertainty set is a real parallelotope. We prove:

1. For fixed orthogonal axes, maximum-volume boxes are determined by at most \(r\) complete query trajectories; the dimension and sample-complexity orders are sharp.
2. For a fixed right orthogonal factor but arbitrary left positive-definite shear, maximum-volume parallelotopes are determined by at most \(p=r(r+1)/2\) complete queries. The bound is exact in every Hadamard dimension \(r=2^k\) and of sharp quadratic order in every dimension. The witnesses are literal rational Euclidean navigation queries.
3. A data-independent orientation net approximates global maximum volume with a controlled multiplicative loss. Uniform high confidence over that finite net costs its logarithmic cardinality; a claim of compression for arbitrary continuously chosen orientations is not made.
4. In a fixed orthogonal coordinate system and with fixed full dynamic ranges, direct box volume is exactly continuous total-bit minimization and integral rounding costs less than \(r\) additional bits.

The geometry is a common actual query perturbation, not independent site-score intervals. No unknown input formula, general complexity algorithm, B2, Q2, or Q7 is involved.

## 1. Physical-query comparison certificate

Use the exact trajectory model of the companion ellipsoid theorem. Every finite exact adaptive action trajectory at query \(q\in\mathbb R^r\) is certified by finitely many strict affine comparisons, with gap \(g>0\), query displacement variation \(a^T e\), and normalized normal \(v=a/g\). Constant-gap comparisons need no restriction. Let \(\mathcal V(q)\) be the complete finite comparison batch. Strictness and finiteness are required almost surely in the statistical claims.

For any invertible real \(A\), set \(P(A)=A[-1,1]^r\). Then

\[
\sup_{e\in P(A)}|a^Te|=\|A^T a\|_1,\qquad
\operatorname{vol}P(A)=2^r |\det A|.
\]

A complete trajectory certificate is therefore \(\|A^T v\|_1\le1\) for every \(v\in\mathcal V(q)\). For any \(0<s<1\), every exact comparison remains strict under all common actual errors \(e\in sP(A)\); a first-divergence induction proves the same entire action trace even with history-dependent states. For \(s<1/2\), an approximate comparison may be accepted when its signed gap exceeds \(s\|A^Ta\|_1\), with exact fallback otherwise. Every accepted comparison is correct, and a certified exact query has no fallback when its error lies in \(sP(A)\), because its approximate gap is at least \((1-s)\|A^Ta\|_1>s\|A^Ta\|_1\). Zero normals are dealt with directly. This is the probability of a query requiring fallback, not the number of calls.

Define \(R(A)=\Pr_q\{\exists v\in\mathcal V(q):\|A^T v\|_1>1\}\) for an independent fresh query. It is certificate-violation risk, not necessarily actual failure of a particular smaller-scale error distribution.

## 2. Fixed axes: a sharp linear-dimensional fit

Fix an orthogonal matrix \(O\), positive finite caps \(c_i\), and halfwidths \(t_i>0\). Set \(A=O\operatorname{diag}(t_i)\). Fit directly by

\[
\max_{t_i>0}\ \sum_{i=1}^r\log t_i,\quad
t_i\le c_i,\quad
\sum_i |O_i^T v|t_i\le1
\quad(v\in\bigcup_{j=1}^N\mathcal V(q_j)).
\tag{1}
\]

This is a convex-constraints, strictly concave-objective problem. The nonnegative closure is compact; a sufficiently small positive width vector is strictly feasible, and positive product maximization avoids its zero-coordinate boundary. The optimizer is unique.

The KKT objective gradient \((1/t_i)\) is a nonnegative combination of active constraint normals in \(\mathbb R^r\). Conic Carathéodory reduces this combination to at most \(r\) terms (remove linear dependences while preserving nonnegative coefficients). Retain every fixed cap and the complete query batches containing those selected active comparisons. The old optimizer remains feasible and its KKT certificate remains valid, proving this retained subproblem has the identical unique optimizer. There are at most \(r\) retained query batches, irrespective of comparison count per query. Repeated or strongly dependent comparisons are allowed.

Sharpness is particularly transparent for \(O=I\), equal guard caps \(t_i\le5/4\), and individual contacts \(v_i=e_i\). A contact type is observed exactly when its own coordinate cap is tightened to 1. The unique product-maximizing box has \(t_i=1\) for observed contacts and \(t_i=5/4\) for the others. Each omitted type has unsatisfied certificate. Section 5 realizes these exact contact types in an actual rational complete Euclidean navigation graph, without interference from any additional comparisons.

### Fixed-coordinate bit allocation

Suppose, additionally, the full dynamic range \(D_i>0\) in axis \(i\) is fixed, with an ordinary uniform midpoint quantizer using \(2^{b_i}\) bins and no saturation on the specified range. The maximal absolute coordinate error is \(t_i=D_i/2^{b_i+1}\). With the caps \(t_i\le D_i/2\), the real-valued objective \(\sum b_i=\sum(\log_2 D_i-1)-\log_2\prod t_i\) is minimized precisely by (1). To achieve strictly safe scale \(s<1\), use target widths \(st_i\), hence the extra continuous penalty \(r\log_2(1/s)\). Rounding each real bit count upward gives a smaller certified box and incurs less than \(r\) additional bits. This optimization is for fixed axes and fixed full ranges only: transformed dynamic ranges, saturation, coding overhead, nonuniform bin design, and quantization of sites are different problems.

## 3. Arbitrary SPD shear, fixed right orthogonal factor

Every invertible real \(A\) has a left polar decomposition \(A=WO\), with \(W\) symmetric positive definite and \(O\) orthogonal. Fix \(O\). Choose finite fixed homogeneous linear guards \(L_h(W)\le c_h\), \(c_h>0\), whose intersection with the positive-semidefinite cone is bounded. For example, \(\operatorname{tr}W\le M\), or \(w_h^T Ww_h\le c_h\) with spanning \(w_h\), suffices. These guard assumptions also permit the finite sign-linear guards in the sharpness construction below. They are fixed independently of the sample. Scaling toward zero preserves them.

Fit

\[
\max_{W\succ0}\log\det W,\quad L_h(W)\le c_h,\quad
\|O^T W v\|_1\le1\quad(v\in\bigcup_j\mathcal V(q_j)).
\tag{2}
\]

For every sign vector \(s\in\{-1,1\}^r\), the last constraints are equivalently the linear inequalities \((Os)^T Wv\le1\). In \(\operatorname{Sym}_r\), their linear normals are \(\operatorname{sym}(v(Os)^T)=[v(Os)^T+(Os)v^T]/2\), not generally positive semidefinite. Their signs cause no difficulty for conic Carathéodory. They can also be separated by directly finding the sign of \(O^TWv\), without enumerating the sign branches.

As in (1), the PSD closure is compact, small \(W=\eta I\) is strictly feasible, the maximum determinant is positive, and logdet is strictly concave on SPD. Thus a unique optimizer exists, and its inverse is a nonnegative combination of fixed guard normals and active sign-branch comparison normals. Conic Carathéodory in dimension \(p=r(r+1)/2\) reduces to at most \(p\) nonzero terms. Retaining the complete query batches containing those comparison branches, and all fixed guards, preserves the unique optimizer by its KKT conditions. No genericity of active signs, or uniqueness of an inclusion-minimum support-index set, is necessary.

### Sharp p-contact construction in every Hadamard dimension

Let \(r=2^k\), so an integer Sylvester Hadamard matrix \(H\) with columns \(s_1,\ldots,s_r\in\{-1,1\}^r\) satisfies \(H^TH=rI\). The dimension \(r=1\) is included. Fix \(O=I\) and define

\[
m_i=r-i,\qquad \eta=\frac1{4r},\qquad \delta=\frac1{1024r^4}.
\]

For each group \(i\) construct \(m_i+1\) rational normalized normals \(v_{i,\ell}=Hb_{i,\ell}/r\), \(0\le\ell\le m_i\), where

\[
b_{i,0}=e_i-\eta\sum_{j>i}e_j,\qquad
b_{i,\ell}=e_i+\eta e_{i+\ell}\quad(1\le\ell\le m_i).
\]

They have \(\operatorname{sign}(v_{i,\ell})=s_i\) componentwise, since \(s_i\) dominates the perturbation, and \(|v_{i,\ell,j}|\ge3/(4r)\). Also \(s_i^T v_{i,\ell}=1\), hence \(\|v_{i,\ell}\|_1=1\). There are exactly \(\sum_i(m_i+1)=p\) contacts, each active at \(W=I\).

The fixed guards are \(\|Wv_{i,\ell}\|_1\le1+\delta\) for every contact, expanded into finitely many sign-linear inequalities. They bound the PSD closure: averaging the branch matrices \(g_{i,\ell}=\operatorname{sym}(v_{i,\ell}s_i^T)\) within each group and summing across groups gives \(I\). Consequently the trace of any guarded \(W\succeq0\) is at most \(r(1+\delta)\). (Each linear branch is at most its full \(\ell_1\) guard.)

The strict sign branches form a basis of \(\operatorname{Sym}_r\). To prove this and construct **every** contact-coordinate corner, use the orthonormal matrix \(T=H/\sqrt r\) and write \(W=TUT^T\). Given \(c_{i,\ell}\in[1,1+\delta]\), the equations \(s_i^T W v_{i,\ell}=c_{i,\ell}\) uniquely set

\[
U_{ii}=\frac{\sum_{\ell=0}^{m_i}c_{i,\ell}}{m_i+1},
\qquad U_{i,i+\ell}=U_{i+\ell,i}=\frac{c_{i,\ell}-U_{ii}}{\eta}\quad(\ell\ge1).
\tag{3}
\]

Indeed \(s_i^TWv_{i,\ell}=e_i^TU b_{i,\ell}\), so (3) follows by averaging and subtracting. All matrix entries are rational in original coordinates as \(W=HUH^T/r\).

Set \(\rho=4r^2\delta=1/(256r^2)\). The symmetric row-sum bound gives \(\|U-I\|_{\mathrm{op}}\le \delta+(r-1)\delta/\eta\le\rho\). Hence \(W\succ0\), \(\|W\|_{\mathrm{op}}<2\), and \(Y=U^{-1}\) satisfies \(\|Y-I\|_{\mathrm{op}}\le\rho/(1-\rho)\le2\rho\). The sign of \(Wv_{i,\ell}\) remains \(s_i\), since each perturbed coordinate differs from \(v_{i,\ell}\) by at most \(\rho\|v_{i,\ell}\|_2\le\rho<3/(4r)\). Thus the full norm \(\|Wv_{i,\ell}\|_1=c_{i,\ell}\).

In the \(T\) basis, \(g_{i,\ell}\) becomes \(\operatorname{sym}(b_{i,\ell}e_i^T)\). Its inverse-gradient expansion \(Y=\sum_{i,\ell}\lambda_{i,\ell}\operatorname{sym}(b_{i,\ell}e_i^T)\) has explicit unique coefficients

\[
\lambda_{i,0}=\frac{Y_{ii}-(2/\eta)\sum_{j>i}Y_{ij}}{m_i+1},
\qquad
\lambda_{i,\ell}=\lambda_{i,0}+(2/\eta)Y_{i,i+\ell}.
\tag{4}
\]

For all \(i,\ell\), their differences from \(1/(m_i+1)\) have absolute value at most \(2\rho+8\rho/\eta=(2+32r)\rho<1/(2r)\). All coefficients are strictly positive.

For any observed subset of the \(p\) query types, put \(c_{i,\ell}=1\) if observed and \(1+\delta\) if unobserved. The matrix (3) is feasible for all query constraints and fixed guards; every branch in (4) has its constraint active, using the sampled bound when observed or the positive guard cap otherwise. Therefore (4) is an exact positive KKT certificate for the unique maximum determinant, with **each missing contact exactly a certificate violation**. In particular, the complete sample cannot be supported by fewer than \(p\) complete query batches. This is not merely a dimension bound for local sensitivity: it exhibits all fitting patterns.

For arbitrary dimension \(d\), choose the largest power of two \(r\le d\), extend the contact vectors by zeros, use the same \(\ell_1\) guards and additional fixed caps \(W_{jj}\le1\) on the remaining diagonal entries. These guards bound the trace by the same averaging argument for the top block, plus the extra caps. For any feasible SPD \(W=\left(\begin{smallmatrix}X&B\\B^T&Z\end{smallmatrix}\right)\), its top block \(X\) satisfies the \(r\)-dimensional guards and contacts because deleting coordinates cannot increase a vector's \(\ell_1\)-norm. Schur complement and Hadamard's determinant inequality give

\[
\det W=\det X\,\det(Z-B^TX^{-1}B)\le\det X\,\det Z\le\det X.
\]

The block diagonal matrix \(\operatorname{diag}(X_*,I)\), where \(X_*\) is (3), attains this bound and is feasible. It is the unique fit. Thus at least \(r(r+1)/2=\Omega(d^2)\) contacts may be necessary in arbitrary dimension, and the upper quota \(d(d+1)/2\) is exact in Hadamard dimensions.

## 4. Dimension-only risks and optimal order

Use \(k=r\) for (1) and \(k=r(r+1)/2\) for (2). Let \(\widehat A_N\) be the fitted parallelotope from \(N\) independent identically distributed complete query batches; assume the natural measurability of the finite trace batches and unique fits. The support proofs imply

\[
\mathbb E R(\widehat A_N)\le\min(1,k/(N+1)).
\tag{5}
\]

For \(N\ge2k,\ \epsilon\in(0,1)\), they imply the stronger block tail, as in the earlier ellipsoid confidence proof,

\[
\Pr\{R(\widehat A_N)>\epsilon\}\le
\min(1,{2k\choose k}(1-\epsilon)^{k\lfloor N/(2k)\rfloor}).
\tag{6}
\]

For (5), among \(N+1\) queries remove each in turn. Any query outside a complete-fit support set of size \(k\) leaves the fit unchanged, and hence is not a violation of its leave-one-out fit. Exchangeability gives (5). For (6), fix \(2k\) regular disjoint blocks of size \(\lfloor N/(2k)\rfloor\) before drawing queries; retain the short remainder. Some \(k\) regular blocks contain all non-remainder support indices, hence yield the identical fit. For **each fixed block choice**, the retained fit is independent of all omitted \(k\lfloor N/(2k)\rfloor\) query batches. Conditional on the retained queries, a violating-risk fit with risk \(>\epsilon\) obeys all omitted queries with probability at most \((1-\epsilon)^{k\lfloor N/(2k)\rfloor}\). The union bound over the fixed block choices proves (6). No within-query independence or trace-length bound is used.

For \(\delta_0\in(0,1)\), the sufficient confidence cost is \(O((k+\ln(1/\delta_0))/\epsilon)\). The examples in Sections 2, 3 and 5 make this order necessary for these fits, for \(0<\epsilon\le1/4,\ 0<\delta_0<1/2\). In fact each unseen contact type is a distinct violation and a safe query type never violates. Give the \(k\) contacts mass \(1/(N+1)\) each for \(N+1\ge k\), the rest to the safe type. Exact expected risk is \(k/(N+1)\,(1-1/(N+1))^N\), achieving (5) up to a universal factor. For a confidence lower bound, give each contact mass \(2\epsilon/k\). In \(N\le k/(8\epsilon)\) draws, the expected total nonsafe draws is at most \(k/4\). With probability at least \(1/2\) fewer than \(k/2\) nonsafe draws occurred; hence fewer than half the contact types were observed and strict risk exceeds \(\epsilon\). Alternatively give just one contact mass \(2\epsilon\), remaining safe. Risk exceeds \(\epsilon\) with probability \((1-2\epsilon)^N\), requiring \(N\ge\ln(1/\delta_0)/(4\epsilon)\) for the indicated range. For arbitrary dimension the embedded Hadamard count is \(\Theta(k)\). These lower bounds are for maximum-volume calibration, not for an arbitrary deliberately smaller error region or arbitrary learning algorithm.

## 5. Literal rational Euclidean sharpness and loss of the ellipsoid route

For the finite list of contact normals \(v_1,\ldots,v_k\) in Sections 2 or 3, all satisfy \(\|v_l\|_1=1\). Set \(L=100d^2\) in ambient dimension \(d\), cluster centers \(c_l=L l e_1\), and stations \(p_l^\pm=c_l\pm v_l/2\), together with the origin station. Use the complete Euclidean navigation graph: at each state choose the strictly nearest among all stations including the current one; at the global nearest stop. Contact queries are \(q_l=c_l+v_l/\|v_l\|_2^2\) and the safe query is 0.

The own winning station is \(p_l^+\), with squared comparison gap against \(p_l^-\) equal to 2. Its affine normalized normal equals \(2(p_l^+-p_l^-)/2=v_l\). These are literal squared-distance winner-vs-loser comparisons. All other stations are strictly farther, with extra comparison normals harmless. To see this, query displacement from its cluster center has norm \(1/\|v_l\|_2\le\sqrt d\le d\), and station displacement at most \(1/2\). A foreign station is at distance \(D\ge L-d-1/2\); own winner is at distance \(a\le d+1/2\); a normalized normal has norm at most

\[
2\|p_{\rm win}-p_{\rm foreign}\|_2/(D^2-a^2)
\le2/(D-a) \le 2/(L-2d-1).
\]

The same estimate is valid for the safe origin query (indeed stronger). This is \(<1/(2\sqrt d)\). All fitted shear matrices in the contact-corner proof have operator norm \(<2\); all fitted axis widths are \(\le5/4\). Consequently every foreign comparison is strictly slack, using \(\|A^T n\|_1\le\sqrt d\|A\|_{\mathrm{op}}\|n\|_2\). For fixed-axis guards this bound even applies throughout the guard box. All sites and queries constructed are rational. The policy's possible second state at the nearest site repeats the same winner comparisons, so complete batches impose exactly the same constraints. If more ambient-span sites are desired in the embedded construction, put finitely many stations sufficiently far in the additional directions; their normals remain strictly slack at every contact-corner optimizer.

For the fixed-axis contact bank with every query observed, the simultaneous exact robust body is the cube \([-1,1]^r\) (the own axis comparisons are precisely its defining slabs, and all additional comparisons are slack over it). Its maximal centered error ellipsoid is the unit ball: each diagonal entry of its covariance matrix is \(\le1\), and Hadamard gives determinant \(\le1\), attained by \(I\). Any parallelotope \(A[-1,1]^r\) inside that ball obeys \(\operatorname{tr}(A^TA)\le1\) by averaging squared vertex norms over all sign vectors. Thus \(|\det A|\le r^{-r/2}\) by arithmetic-geometric mean on the squared singular values, with equality for \(A=I/\sqrt r\). The direct cube achieves determinant 1. So fitting an ellipsoid and then fitting a box inside it can lose the exact volume factor \(r^{r/2}\), even allowing arbitrary shears inside the ellipsoid. For fixed equally normalized coordinate ranges in the axis model, this means an extra \((r/2)\log_2 r\) continuous bits before safe-scale or integral rounding. It does not assert all ellipsoidal methods have this loss on every geometry.

## 6. Optimizing the right orientation: a controlled finite grid

Now allow \(O\) to vary over the orthogonal group in (2), with the same fixed linear guards on \(W\) independent of \(O\). Compactness of the guarded PSD region and of the orthogonal group, and strict feasibility of a small \(W\), give a positive global optimal determinant. This globally nonconvex problem is not assumed to have a \(p\)-batch support.

For any \(\xi>0\), take a data-independent operator-norm \(\xi\)-net of orthogonal matrices \(\mathcal O_\xi\). If \(W,O\) are feasible and \(O'\) is within \(\xi\), then for each comparison normal

\[
\|O'^T Wv\|_1
\le\|O^TWv\|_1+\sqrt r\,\xi\|Wv\|_2
\le1+\sqrt r\,\xi.
\]

Consequently \(W'=W/(1+\sqrt r\,\xi)\) is feasible for \(O'\), since all linear positive-cap guards are preserved upon shrinking. Its volume is the original divided by \((1+\sqrt r\,\xi)^r\). Optimizing the finite convex (2) at every net orientation and choosing largest determinant therefore approximates globally optimal parallelotope volume within that factor, with no conditioning assumption on the particular \(W\).

An explicit net exists by eliminating entries via at most \(a=r(r-1)/2\) Givens rotations in a fixed elimination order and a diagonal sign matrix. Rounding each rotation angle to grid spacing at most \(\xi/a\) perturbs that rotation's operator norm by at most \(\xi/a\) (chord distance is at most angle distance); telescoping products of norm-one matrices gives error at most \(\xi\) for the entire product. Cardinality at most \(2^r (1+\lceil2\pi a/\xi\rceil)^a\) is sufficient when \(a>0\); for \(r=1\), use the two signs. Thus relative volume loss can be made \(1-O(\tau)\) with \(\xi=O(\tau/r^{3/2})\).

Let \(M=|\mathcal O_\xi|\). Each fixed orientation has (6); the union bound over all deterministic orientations shows the postselection risk satisfies

\[
\Pr\{R(\widehat A_N^{\rm grid})>\epsilon\}
\le \min(1,M{2p\choose p}(1-\epsilon)^{p\lfloor N/(2p)\rfloor}).
\tag{7}
\]

A sufficient sample count is \(O((p+\ln M+\ln(1/\delta_0))/\epsilon)\). The finite grid need not be computationally affordable in high dimension, and (7) is not a statistical theorem for exact continuous-orientation maximization. The guard set must be independent of \(O\); orientation-dependent bin ranges, diagonal-only axes that cannot shear, and different physical transforms require distinct arguments.

## 7. Independent exact replay

The companion standalone JavaScript uses rational BigInt arithmetic with no numerical optimization. It verifies (i) 5,630 fixed-axis corners, 62,978 coordinate checks, 1,012 literal unique-winner comparisons, and 954 additional strict slack normals; (ii) 50 rational nontrivial sheared fixed-orientation banks with 550 SPD tests, exact orthogonality, 2,240 KKT coordinates and 500 feasible perturbation competitors; (iii) 6,840 exact rotation-shrink comparisons and 540 exact determinant-volume identities; (iv) 1,280 sharp Hadamard corner masks across \(r=1,2,4,8,16\), 34,622 strictly positive dual coefficients and literal exact full norm values, 404,498 sign-stability checks, 2,560 SPD/operator checks, and 40,176 physical winner comparisons (39,990 extra normals verified slack). It also verifies 488,189 exact weighted occupancy sequences for the expected-risk lower example and 2,441,250 leave-one-out sequences. Larger dimension corner controls are representative masks explicitly including every single omitted contact and random masks; the proof establishes all corners without reliance on enumeration.

Run: node A1-volume-parallelotope-query-batch-compression-replay.js.
