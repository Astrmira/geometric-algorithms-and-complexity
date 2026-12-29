# A1 — Whole physical-query noise: exact path surface flux and covariance orientation

**Scope.** Finite fixed geometric greedy search with deterministic tie handling, same database and graph, one noisy query vector reused at every decision. No independent score-noise assumption. The Gaussian *physical-query* model below gives the leading probability of first divergence, reunion and terminal changes; no claim about all quantizers, recall on real embedding datasets, or dynamic graph construction. This complements the margin/union bound of main `notes/249_margin_certificates_for_adaptive_navigation.md` (especially §4), rather than modifying its score-width notion. The earlier exact 2D local Voronoi overlay computes radii; here the objective is probability and the error-axis choice.

## 1. Label the physical decision interface, not all comparisons

Let database sites be distinct in \(\mathbb R^d\). At a fixed state, greedy compares squared distances to its fixed finite set of candidates including itself; picking itself stops. We use strict improvement off ties. The finite path therefore terminates in at most \(n\) visited database states. More generally the argument applies to finitely many deterministic decision states whose exact paths terminate off the comparison hyperplanes (history-dependent candidate sets must be counted as distinct states).

Every pair comparison is a hyperplane
\[
 2(p_j-p_i)\cdot q=\|p_j\|^2-\|p_i\|^2.
\]
Let \(\mathcal L\) be the finite set of distinct geometric hyperplanes, deduplicating coincident ones; identically equal actions can be tie-pruned in advance. On each full-dimensional open chamber the entire path is fixed. Denote it \(\pi(q)\). For each hyperplane remove its intersections with all other nonparallel hyperplanes. Its relatively open connected fragments \(F\) (in \(d=1\), points) have two incident chambers with fixed paths \(\pi_F^-,\pi_F^+\); an arbitrarily chosen unit normal \(n_F\) gives the orientation from minus to plus. Distinct parallel hyperplanes do not intersect. The fragment is active exactly when the two paths differ.

An ordered path-pair label is any deterministic function \(L(\pi_0,\pi_1)\), null for equal paths. In particular record the last common-prefix state (the first differing action may be stopping), the first state strictly after that prefix on the first path also present strictly after the prefix on the second path, with both indices, or null for no reunion, and the ordered two terminal states. This defines a reunion even if the suffixes share states in different orders. One may additionally record the whole paths. A query-dependent quality label is covered only if its own defining comparisons are included in the arrangement so the label is constant on chambers; continuous quality scores require a separate analysis. For paths with a stop as one of the differing actions, there is no later state on that stopped path.

All Gaussian surface measures below are \((d-1)\)-dimensional ordinary Euclidean surface measures. Put \(w_F(f)=\int_F f(x)\,dS(x)\).

## 2. Additive anisotropic Gaussian error: exact first-order labelled law

Let \(X\sim N(\mu,\Sigma)\), where \(\Sigma\) is positive definite, and independently let \(Z\sim N(0,C)\), where \(C\) is positive semidefinite (possibly singular). Compare the actual two searches on \(X\) and \(X+\sigma Z\), \(\sigma\downarrow0\). Write \(f\) for the density of \(X\) and \(c_F=\sqrt{n_F^\mathsf T Cn_F}\).

For any set \(E\) of non-null ordered labels, including arbitrary unions,
\[
\begin{split}
 {\Pr}\{L(\pi(X),\pi(X+\sigma Z))\in E\}
  &=\sigma \Lambda_E(C)+O(\sigma^2),\\
 \Lambda_E(C)&=\frac1{\sqrt{2\pi}}\sum_F w_F(f)c_F
 \big[\mathbf1\{L(\pi_F^-,\pi_F^+)\in E\}
 +\mathbf1\{L(\pi_F^+,\pi_F^-)\in E\}\big]. \tag{1}
\end{split}
\]
The constant is finite, uniform over label sets \(E\), for the fixed graph, query Gaussian and error covariance. In particular
\[
 \Lambda_{\rm path}(C)=\sqrt{2/\pi}\sum_{F:\pi_F^-\ne\pi_F^+}w_F(f)\sqrt{n_F^\mathsf TCn_F}, \tag{2}
\]
and replace path difference by terminal difference for the terminal-change intensity. Thus a positive leading path divergence coefficient may contribute exactly zero to terminal-change coefficient. No factor for unreachable local comparisons appears.

**Flux proof.** Along the actual straight interpolation \(X+tZ\), \(0<t<\sigma\), every hyperplane is crossed at most once, except zero-probability trajectories lying in it (endpoints have densities). Conditioning on \(Z=z\), a crossing of face \(F\) is parametrized by \(X=p-tz\), \(p\in F\), \(0<t<\sigma\). Its Jacobian is \(|n_F\cdot z|\). The positive direction has \(n_F\cdot z>0\). Hence the expected positive oriented crossings are exactly
\[
 \int_0^\sigma\int_F \mathbb E[(n_F\cdot Z)_+f(p-tZ)]\,dS(p)\,dt.   \tag{3}
\]
The negative direction uses \((-n_F\cdot Z)_+\). There is no counting-on-both-sides ambiguity, since a line intersects a hyperplane at most once. Endpoint ties have probability zero. Given \(z\), the set of starting positions whose segment meets an intersection of two nonparallel hyperplanes has Lebesgue measure zero: the affine intersection has dimension \(d-2\) and its extrusion by one segment has dimension at most \(d-1\). Thus crossings occur in relative fragment interiors almost surely.

For fixed \(z\), the Gaussian integral on a translated hyperplane fragment converges as \(t\to0\), dominated over all fragments by the one-dimensional normal marginal density bound. Multiply by the integrable projected velocity. Independence, symmetry and \(\mathbb E[(n_F\cdot Z)_+]=c_F/\sqrt{2\pi}\) give the stated coefficient for expected counts.

Here is also an explicit uniform quadratic remainder for those counts. Whiten \(X\) by the invertible \(B=\Sigma^{-1/2}\), so \(x'=B(x-\mu)\sim N(0,I_d)\), \(z'=Bz\) with covariance \(C'=BCB^\mathsf T\). Orient each whitened hyperplane by a unit normal \(n\), offset \(b\); let \(z_n=n\cdot z'\), \(z_T=z'-z_nn\). Factor the standard Gaussian density into \(\varphi(b-tz_n)\varphi_{d-1}(y-tz_T)\) on the hyperplane. By the ordinary mean-value estimate for the first factor and the translated-density \(L^1\) directional derivative estimate for the second,
\[
 \int_{\{n\cdot p=b\}}\left|\varphi_d(p-tz')-\varphi_d(p)\right|dS
 \le t\left(\frac{|z_n|}{\sqrt{2\pi e}}+\frac{\|z_T\|}{\pi}\right).  \tag{4}
\]
Indeed \(\sup|\varphi'|=1/\sqrt{2\pi e}\), \(\sup\varphi=1/\sqrt{2\pi}\), and the \(L^1\) norm of the directional derivative of \(\varphi_{d-1}\) is \(\sqrt{2/\pi}\). In dimension one the second term is absent. The same bound controls the *sum* of absolute integral errors on disjoint fragments of this one hyperplane. Multiplying by \(|z_n|\), averaging, integrating \(t\) yields \(\sigma^2/2\) times the finite constant
\(\mathbb E[|z_n|(|z_n|/\sqrt{2\pi e}+\|z_T\|/\pi)]\).
This proves the \(O(\sigma^2)\) expected-count error for arbitrary label unions, after summing over the finitely many whitened hyperplanes. The orientation and coefficients agree with the original coordinates by the change of variables in (3).

To compare expected crossing count with the endpoint label event, let \(H=|\mathcal L|\), after whitening/deduplication, and \(J\) be the total number of distinct hyperplanes crossed. If \(J=0\) the path stays identical; if \(J=1\), the endpoint label equals the oriented fragment label. For two distinct nonparallel whitened planes with normals \(n,m\), offsets \(b,c\), \(\rho=n\cdot m\), crossing both entails
\[
 |n\cdot X'-b|\le\sigma |n\cdot Z'|,\quad
 |m\cdot X'-c|\le\sigma |m\cdot Z'|.
\]
Condition on \(Z'\) and bound the bivariate Gaussian density by \(1/(2\pi\sqrt{1-\rho^2})\). The crossing probability is at most
\[
  \frac{2\sigma^2\sqrt{(n^\mathsf TC'n)(m^\mathsf TC'm)}}{\pi\sqrt{1-\rho^2}}. \tag{5}
\]
For distinct parallel planes orient them consistently; crossing both requires \(\sigma|n\cdot Z'|\ge |b-c|\), of probability at most \(\sigma^2 n^\mathsf TC'n/(b-c)^2\). Thus \(\Pr[J\ge2]\) is bounded by the sum of these finitely many quadratic bounds. On this event, count-versus-label discrepancy is at most \(H+1\). Equations (3)–(5) establish (1), with an explicit constant. Degenerate zero variance velocities are included; they give no crossing of their plane. This proof does not assume any independence between comparisons along a run.

For arbitrary \(\sigma>0\), the disagreement probability of any fixed path feature \(g(\pi)\) is at most the sum of the exact expected crossing counts (3), both directions, on fragments with \(g(\pi_F^-)\ne g(\pi_F^+)\). This is because a feature change between endpoints forces some such crossing. It does not claim that a specified first-divergence tuple must occur on some individual fragment when there are several crossings.

## 3. Stationary correlated queries: exact full-angle crossing rate

An exact stationary alternative is \(q(t)=\mu+\Sigma^{1/2}(U\cos t+V\sin t)\), where \(U,V\) are independent standard Gaussians. Compare \(q(0),q(\theta)\), with \(\theta\in[0,\pi]\) (correlation \(\cos\theta\) in whitened coordinates). In whitened coordinates, with density \(\varphi_d\), the expected number of positive-direction crossings of a fragment is exactly
\[
 \frac{\theta}{\sqrt{2\pi}}\int_F\varphi_d(x)dS,
\]
and likewise for the reverse. This holds for every angle; counts on any fixed finite interval are well-defined almost surely. Consequently the probability of mismatch of any fixed path feature is at most \(\theta\sqrt{2/\pi}\sum_{F:g^-\ne g^+}\int_F\varphi_d dS\), for every angle. The exact first-order joint label law is (1) with \(\sigma\) replaced by \(\theta\), \(X'\) standard and \(C'=I\).

To prove the stationary count without a regularity theorem, write the scalar normal process as \(A\cos t+B\sin t\), with \((A,B)\) standard two-dimensional Gaussian. In polar form phase is uniform, amplitude \(R\) independent. If \(R>|b|\), the offset \(b\) has exactly one positive and one negative transversal crossing per full period \(2\pi\). Otherwise there are none (equality probability zero). The phase shift makes each crossing uniform modulo period. The expected count per direction per unit angle is \(e^{-b^2/2}/(2\pi)=\varphi(b)/\sqrt{2\pi}\). The tangent process is independent of \(A,B\), and at every random normal root its marginal is standard Gaussian in the tangent coordinates. This gives the fragment surface integral and also shows that simultaneous crossings of nonparallel planes have probability zero by conditioning on one plane's finitely many roots.

For completeness, the multiple-crossing error is again \(O(\theta^2)\). For \(0<\theta\le1/2\), crossing a plane implies \(|A-b|\le 2\theta(|b|+|B|)\), since along the interval the total displacement is at most \(\theta(|A|+|B|)\). For different nonparallel planes, condition on \(V\) and apply the bounded bivariate density as above; the pair bound is
\[
 \frac{8\theta^2(1+|b|)(1+|c|)}{\pi\sqrt{1-\rho^2}}.
\]
For distinct parallel planes the range at least \(|b-c|\) entails \(|A|+|B|\ge |b-c|/\theta\), giving \(4\theta^2/(b-c)^2\) by the second-moment bound. For two roots of the same plane within angle \(\theta\), the case \(b=0\) is impossible (separation \(\pi\)); for \(b\ne0\) their shorter spacing is at least \(2\arccos(|b|/R)\). Thus \(R\in[|b|,|b|\sec(\theta/2)]\), of Rayleigh probability at most \(b^2\tan^2(\theta/2)/2\le b^2\theta^2/2\). The total count is at most \(2H\). Count-versus-endpoint discrepancy is zero for zero or one crossing and at most \(2H+1\) otherwise. This proves the error claim, including coincident/tangent/parallel cases.

In \(d=2\) a whitened fragment has equation \(n\cdot x=b\) and tangent coordinate interval \((a,c)\), with infinite endpoints permitted. Its exact surface weight is
\[
 \varphi(b)\,[\Phi(c)-\Phi(a)].
\]
One can therefore compute every label rate by the actual finite overlay, including first divergence and later reunion. This formula needs only one-dimensional Gaussian CDFs after exact line-fragment/path calculations. A full comparison arrangement is sufficient, not asserted output-optimal; irrelevant fragments have zero contribution.

## 4. Covariance-axis allocation: exact rank-one orientation, and failure of a quadratic proxy

Use the active fragments for the desired symmetric path feature (path or terminal equality, for example), and absorb any common constants. The leading risk is
\[
 \Psi(C)=\sum_F w_F\sqrt{n_F^\mathsf TCn_F}.
\]
The standard quadratic surrogate is \(\operatorname{tr}(MC)\), \(M=\sum_F w_F n_Fn_F^\mathsf T\); Cauchy gives \(\Psi(C)^2\le (\sum_F w_F)\operatorname{tr}(MC)\). It is an upper surrogate, **not generally the actual minimizer**.

A useful exact result for rank-one uncertainty \(C=uu^\mathsf T\), \(\|u\|=1\):
\[
 \min_{\|u\|=1}\Psi(uu^\mathsf T)
 =\min_{\substack{\|u\|=1\\u\perp d-1\ {\rm independent\ active\ normals}}}
 \sum_F w_F|n_F\cdot u|, \tag{6}
\]
when the active positive-weight normals span \(\mathbb R^d\). If they do not span, the optimum is zero on their orthogonal complement. For \(d=1\) the single axis is interpreted as the empty perpendicular constraint.

Proof: at a minimizing direction, collect the active normal equalities \(n_F\cdot u=0\). If their common null subspace \(L\) has dimension at least two, choose a unit \(v\in L\) perpendicular to \(u\). On the great-circle arc \(u\cos t+v\sin t\) for small positive and negative \(t\), all nonzero dot-product signs are fixed, and zero signs stay zero. The objective on the arc is \(A\cos t+B\sin t\), with \(A>0\) by spanning. Its second derivative at zero is negative; zero cannot be a minimum (if derivative nonzero, one side decreases; if zero, both decrease). Hence \(\dim L=1\), proving (6). In fixed dimension this gives a finite real-arithmetic candidate search from the active normals. For positive definite axial covariance \(C_\epsilon=\epsilon^2 I+(1-\epsilon^2)uu^\mathsf T\), \(0<\epsilon\le1\), each term differs from the rank-one term by at most \(w_F\epsilon\). The optimal rank-one axis is therefore additively within \(\epsilon\sum_F w_F\) of the optimal axial-covariance leading risk, without claiming equality.

**A literal strict-navigation counterexample to trace-optimal covariance rotation.** Original planar points, start label zero:
\[
 s=(-3,4),\quad a=(0,5),\quad b=(3,4),\qquad
 G:s-a-b
\]
is the undirected three-vertex path. Its nonadjacent distance is six, its adjacent distances are \(\sqrt{10}\), so all ordered distinct database targets are strictly navigable. The query is standard two-dimensional Gaussian, with greedy strict descent and self-stopping.

All sites have squared norm 25. The first decision is across \(3x+y=0\); on its positive side \(a\) is reached, then the decision is across \(3x-y=0\). The third comparison line \(x=0\) between \(s,b\) at \(a\) is never a winning interface. Thus the first line is active in both rays, the second in exactly one ray. There are exactly two active normal types \(n_1=(3,1)/\sqrt{10}\), \(n_2=(3,-1)/\sqrt{10}\) with weights \(w_1=\varphi(0)\), \(w_2=w_1/2\). Path and terminal feature mismatch coincide in this bank. Consequently
\[
 M/w_1=\begin{pmatrix}27/20&3/20\\3/20&3/20\end{pmatrix}.
\]
With mandated error eigenvalues \(1,\epsilon^2\), the large-error axis minimizing \(\operatorname{tr}(MC_\epsilon)\) is the least eigenvector \(u_*=(-t,1)/\sqrt{1+t^2}\), \(t=3/(12+\sqrt{153})\), since the eigenvalues of \(M/w_1\) are \((15\pm\sqrt{153})/20\). The elementary integer bounds \(12<\sqrt{153}<15\) give \(1/9<t<1/8\). Its normalized risk for rank one is
\[
 \frac{\Psi(u_*u_*^\mathsf T)}{w_1}
 =\frac{3(1-t)}{2\sqrt{10(1+t^2)}}>\frac{21}{2\sqrt{650}}>\frac25.
\]
Positive low-axis noise only increases this. Instead take \(u_0=(-1,3)/\sqrt{10}\), perpendicular to \(n_1\), and \(\epsilon=1/100\). Then
\[
 \frac{\Psi(C_\epsilon(u_0))}{w_1}
 =\epsilon+\tfrac12\sqrt{9/25+16\epsilon^2/25}
 \le 3/10+7\epsilon/5=157/500<2/5.
\]
Thus the trace-minimizing rotation loses even for strictly positive eigenvalues \(1,10^{-4}\) and true physical Euclidean query perturbations. By (1) the corresponding actual mismatch probabilities are also strictly ordered for all sufficiently small positive noise scales. This does not say that actual non-Gaussian quantization errors with the same covariance always have this law: for general independent error \(Z\), the first-order factor is \(\mathbb E|n\cdot Z|\), which covariance alone need not determine.

## 5. A literal reunion example: first divergence without terminal loss

Take \(s=(0,-2),a=(-1,0),b=(1,0),c=(0,2)\), root \(s\). Let \(s\) connect to \(a,b\); \(a,b,c\) each connect to all other labels. All ordered database targets strictly navigate: the only absent arc is \(s\to c\), for which either \(a\) or \(b\) makes progress. The line \(x=0\) separates the root's choice of \(a,b\) for \(y>-3/4\). For \(y>3/4\), crossing it changes the paths \(s,a,c\) and \(s,b,c\), so the first differing state is \(s\), both reconverge at \(c\), terminal unchanged. For \(-3/4<y<3/4\) the two terminals are \(a,b\). Below \(-3/4\) this line is inactive for the root path. The isolated intersections and ties have zero surface measure on the line. Under standard isotropic Gaussian error and queries, its positive upper ray contributes \(\varphi(0)[1-\Phi(3/4)]\sqrt{2/\pi}>0\) to the path-divergence rate and zero to terminal-change rate. This directly demonstrates why the two risk objectives cannot be interchanged.

## 6. Independent exact geometry controls and limitations

The accompanying JavaScript replay uses only BigInt rational geometry. It reconstructs all local comparison lines, canonically deduplicates them, cuts each by all other lines using exact rational parameters, and picks points on each relative fragment. Normal perturbations are selected by a literal rational half-slack bound so exactly the chosen deduplicated line flips. Independently direct squared-distance greedy and sign-based greedy are checked on both sides, with unique compared values. For the chain it verifies all six rays (three active) and the exact rational inequalities for the covariance counterexample. For the diamond it independently verifies path pairs at rational points above, within and below the reunion range. Thirty-eight additional random integer banks have undirected edges removed only while retaining literal all-ordered strict navigation.

On all forty banks: 826 strict-navigation target checks, 363 distinct comparison lines, 3,341 rational fragments, 777 active fragments, 48 active fragments with post-divergence reunion and 729 active fragments with differing terminals. These counts are finite controls for the geometric incidence and labelled path computation. The Gaussian integral and asymptotic claims follow from the analytic proofs, not Monte Carlo. The ordinary graph setting and exact Gaussian physical-query noise are essential; no assertion about general state-dependent quantizers, actual embedding-distribution calibration, or finite-runtime ANN guarantees follows.
