# A5 shared physical sites: one large neither-clique among middle comparisons

## Statement

For a source at zero, let the physical site \(i\) be \(p_i=r_i u_i\), where \(r_i>0\) are pairwise distinct and \(\|u_i\|=1\). Candidate \(i\) improves target \(j\) iff \(2r_i r_j\langle u_i,u_j\rangle>r_i^2\), equivalently \(\|p_i-p_j\|<\|p_j\|\). All comparisons here are strict (no equality). For \(r_i<r_j\), the unordered pair is *middle* if only \(i\) improves \(j\), *both* if both improve, and *neither* if neither improves. Write \(R=\max r_i/\min r_i\), \(e=(R-1)/2\).

Partition the labels into one neither-clique \(B\) of size \(m\ge2\) and \(q\ge1\) nonempty other groups. Pairs inside any other group are both (singletons permitted); pairs between different groups, including between \(B\) and the other groups, are middle. Labels within an other group have distinct radii, not repeated physical points.

For \(m\) unit vectors in real dimension \(d\ge1\), write
\[
 a_d(m)=\min_{v_1,\ldots,v_m\in S^{d-1}}\max_{i<j}\langle v_i,v_j\rangle.
\]
The minimum is attained by compactness. Define
\[
 \tau=\frac{q}{2(q+1)},\qquad c=\frac{1}{q+2}.
\]

1. In the exact-neutral model requiring Gram dot product \(1/2\) between groups, with within-\(B\) dots strictly below \(1/2\), the minimum dimension is \(q+\min\{d:a_d(m)<c\}\). Here inside each other group the dot is required to exceed \(1/2\). Equal radii between groups have only neutral equality, not a strict middle orientation.
2. For the actual strict comparison model at distinct radii, the exact-neutral construction remains feasible if \(a_d(m)<c\) and
\[
 e<(1-\tau)(c-a_d(m)),\qquad R<2.
\]
Its dimension is at most \(q+d\).
3. If \(qe\le1/4\) and \(e\le1/56\), every actual realization of dimension \(D\) gives \(m\) unit vectors in dimension at most \(D-q\) with maximum dot at most
\[
 c_+(e)=\frac{1/2-\tau+7e}{1-\tau-7e}\le c+28e.
\]
In particular, if \(a_d(m)>c\), then \(D>q+d\) for sufficiently small \(e>0\).
4. Consequently, if \(c\) is not a critical value of \(a_d(m)\) at the dimension immediately preceding the exact-neutral minimum, the strict near-equal-radii minimum equals the exact-neutral answer for all sufficiently small positive radius windows. The width is explicit from the above bounds. If the exact-neutral residual minimum is one, nonzero residual norms suffice for the lower bound. The spherical-code critical equality case is not asserted.

An unconditional exact family follows. Put \(h=\lceil m/2\rceil-1\). For \(m\ge3\), assume
\[
 q+2>\frac{h(m-2)}{m-2h}
\]
and write \(s_*=(m-2h)/(h(m-2))\). Then for
\[
 0<e<\min\{1/(4q),1/56,(s_*-c)/28\},
\]
the minimum dimension of the actual strict table is exactly \(q+\lceil m/2\rceil\). For \(m=2\), the same dimension \(q+1\) holds without \(s_*\) (use just the first two smallness conditions). The total number of labels in other groups is arbitrary; only their number matters. For odd \(m=2t+1\) the condition is \(q+2>t(2t-1)\), while for even \(m=2t\) it is \(q+2>(t-1)^2\).

## Proof

### Exact-neutral Schur complement and construction

Select one representative from each other group. Their Gram matrix is \(A_0=(I+J)/2\). It is positive definite with eigenvalues \(1/2\) and \((q+1)/2\). Write \(b_0=\mathbf1/2\) for each cross column. Since \(A_0^{-1}b_0=\mathbf1/(q+1)\), the orthogonal projections of all \(B\) vectors onto the representatives' span agree, and the common projection has squared norm \(\tau=b_0^TA_0^{-1}b_0\). If \(G_B\) is the \(B\) Gram matrix, the residual Gram is \(S=G_B-\tau J\). Its diagonal is \(1-\tau\), so normalized residual vectors have off-diagonal dots \(<(1/2-\tau)/(1-\tau)=c\). They are nonzero. Orthogonally decompose the representatives' span and these residuals: the total dimension is at least \(q+\min\{d:a_d(m)<c\}\).

For the reverse, realize \(q\) vectors with Gram \(A_0\), for example \((e_0+e_g)/\sqrt2\) in \(q+1\) coordinates; their span has dimension exactly \(q\). Let \(w=\sum_g u_g/(q+1)\). It has squared norm \(\tau\) and dot \(1/2\) with each \(u_g\). In the orthogonal complement put unit code vectors \(v_j\) and let the \(B\) directions be \(w+\sqrt{1-\tau}\,v_j\). These have unit norm, cross-group dots \(1/2\), and \(B\) dots at most \(\tau+(1-\tau)a_d(m)\). Give all labels within an other group its representative direction. For actual pairwise distinct radii, dot \(1/2\) gives exactly the strict middle orientation, dot one gives both when \(R<2\), and \(B\) dots are below \(1/(2R)\) if \(e<(1-\tau)(c-a_d(m))\), since \(1/2-1/(2R)=(R-1)/(2R)\le e\). Thus all physical labels are distinct, and all signs are strict. The construction works for every set of radii in the stated window.

### Robust lower bound

From any actual realization choose the same representatives. Let their Gram be \(A=A_0+E\). Every strict middle dot lies between \(1/(2t)\) and \(t/2\), with \(1<t\le R\), and therefore differs from \(1/2\) by at most \(e\). Thus \(\|E\|_2\le(q-1)e\le1/4\) by the row-sum norm. \(A\succeq I/4\) and \(\|A^{-1}\|_2\le4\). Write \(b_j=b_0+\epsilon_j\) for the \(B\) cross columns; \(\|\epsilon_j\|\le\sqrt q\,e\). Let \(x_0=A_0^{-1}b_0=\mathbf1/(q+1)\); \(\|x_0\|^2=q/(q+1)^2\).

The inverse identity \(A^{-1}=A_0^{-1}-A_0^{-1}EA_0^{-1}+A_0^{-1}EA^{-1}EA_0^{-1}\) gives
\[
 |b_0^TA^{-1}b_0-\tau|\le \|x_0\|^2(\|E\|+4\|E\|^2)\le2e.
\]
Here \(\|x_0\|^2(q-1)\le1\) and \(4\|E\|\le1\). Also
\[
 \|A^{-1}b_0\|=\|x_0-A^{-1}Ex_0\|\le2\|x_0\|.
\]
Each mixed term with one \(\epsilon_i\) is at most \(2qe/(q+1)\le2e\); the term with two is at most \(4qe^2\le e\). Summing gives
\[
 |b_i^TA^{-1}b_j-\tau|\le7e.
\]
Hence the orthogonal residual Gram \(S=G_B-(b_i^TA^{-1}b_j)_{ij}\) has diagonal at least \(1-\tau-7e\ge3/8>0\). Its off-diagonal entries are strictly below \(1/2-\tau+7e\), because a strict neither dot is below \(1/2\). After normalization, nonpositive off-diagonal entries automatically satisfy the positive bound, and positive ones satisfy \(c_+(e)\). Moreover
\[
 c_+(e)-c=\frac{7e(1+c)}{1-\tau-7e}\le \frac{224e}{9}<28e
\]
using \(q\ge1\), \(c\le1/3\) and the diagonal lower bound. This proves the claimed dimension/code obstruction irrespective of dot products between labels within each other group.

### Relative bound and exact dimension family

For \(m\) unit vectors in dimension \(h\ge1\) with pairwise dots at most \(s\in[0,1)\), use the quadratic \(f(t)=(t+1)(t-s)\). It is nonpositive for \(-1\le t\le s\), and \(f(1)=2(1-s)\). Let \(G\) be the Gram matrix. Since \(\sum G_{ij}=\|\sum v_i\|^2\ge0\), and \(\operatorname{tr}(G^2)\ge(\operatorname{tr}G)^2/h=m^2/h\), summing \(f(G_{ij})\) yields
\[
 m^2(1/h-s)\le2m(1-s).
\]
When \(m>2h\), rearrange to \(s\ge(m-2h)/(h(m-2))\) for \(m>2\). A negative maximum dot would also fail by taking \(s=0\). At \(h=\lceil m/2\rceil-1\) and the displayed \(q\) condition, the robust upper \(c+28e\) is strictly below this necessary threshold. Consequently residual dimension is at least \(h+1=\lceil m/2\rceil\). For \(m=2\), nonzero residual norms suffice for the lower bound one. For the upper, take \(m\) vectors from the cross-polytope \(\{\pm e_i:1\le i\le\lceil m/2\rceil\}\), whose distinct pair dots are either \(-1\) or zero. Since \(e<1/(4q)\le1/(2(q+1))=(1-\tau)c\), the strict upper construction applies. This completes the exact strict-site result.

## Scope and context

This is a geometric rank formula for a strict shared-site table, not a claim about any general complexity problem. The main A5 frontiers ask for minimum dimension preserving prescribed incidences; the earlier shared-site exact threshold and matching-exception result treated isolated nonmiddle pairs. A large neither-clique introduces a new spherical-code obstruction, and the code-critical equality remains open. The quadratic relative bound used above is included with its proof. The result does not claim a new bound for ordinary Euclidean graph sphericity with independently placed candidates/targets.

## Exact arithmetic controls

Run `node A5-one-neither-clique-spherical-code-replay.js`. The replay reports 80 actual strict radius-window examples (maximum N=186, maximum rank 94), 184,920 literal ordered signs, 95,318 exact independent vector-factor dot reconstructions, and rational residual PSD rank checks. The 216 auxiliary Schur perturbation controls check 7,668 exact projection entries and normalized positive cosines, with explicit rational Gaussian elimination and PSD pivots. These auxiliary matrices satisfy the componentwise middle-dot envelope; they are not claimed to arise from one chosen strict radius schedule. The complete case inventory is in the companion data JSON. Controls are corroboration, not the universal proof.

