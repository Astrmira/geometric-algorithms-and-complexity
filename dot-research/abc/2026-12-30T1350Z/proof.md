# A1: regular-cone lower geometry is extremal within the common-response adaptive template

This is a structural follow-up to \`A1-high-dimensional-regular-cone-adaptive-lower.md\`. The latter constructs an explicit full \(D+1\)-exact-call lower above a dimension-dependent mixed noise line, by a regular cone of \(D\) unit outer sites plus the origin and an adaptive common-answer reflection bank. Here we show that the regular cone is not merely a convenient symmetric choice: it is **optimal among all outer unit-site geometries of that common-response template**, even with nonsymmetric positions and with any common central query radius \(r\le1\). Equality forces precisely the regular cone Gram matrix and unit-radius tied queries.

We also give a slightly weaker but very close universal lower noise requirement for the same template allowing arbitrary unequal outer station radii at least one. These are limitations on this particular adaptive lower-construction method. They do not give an upper exact-call threshold for all arbitrary high-dimensional query geometries.

## 1. General template and main extremality claim

Let the center site be \(0\in\mathbb R^D\) and let \(p_1,\ldots,p_D\) be any \(D\) outer unit sites. Assume a common exact-response bank with points \(q_*,q_1,\ldots,q_D\) has the following equalities and inequalities:

* their center distances all equal \(r\in(0,1]\);
* all outer distances of \(q_*\) equal some common \(L>r\);
* the distances of \(q_i\) to \(p_j\) for \(j\ne i\) also equal \(L\), and its own distance to \(p_i\) is at most \(r\).

These are the natural first-response and own-winner tabular constraints of the preceding adaptive lower. If the additional mirrors of \(q_i\) across the affine hyperplane of outer points have the appropriate central winner and common reports, this pattern gives the adaptive lower there. For a necessary bound we do **not** need to assume anything more about those additional mirrors, planarity, positions, or separation among the outer sites.

Let \(a_D\) and \(L_D\) be as defined in that companion: \(a_D\) is the unique small root of
\[
                 \mu_D(a_D)=\frac12,\qquad
  \mu_D(a)=\frac{a(2D-1-D^2 a^2)}{1+D(D-2)a^2},
  \qquad L_D=\sqrt{2+2a_D}.
\]
Then
\[
\boxed{L-\rho r\ \ge\ L_D-\rho\qquad(\rho\ge1).}
\tag{1}
\]
In particular, a common mixed noisy report for this bank is impossible if \(\rho+b<L_D\). A site has a distance \(L\) and its own distance at most \(r\), so its report would require \(L\le\rho r+b\); (1) precludes this below the regular-cone line.

At equality \(L-\rho r=L_D-\rho\), necessarily \(r=1,a=a_D\), the outer unit sites form the regular cone up to orthogonal transformations and permutations, and every own query distance equals one. Thus a strict own-winner version of this template cannot attain the endpoint. The regular-cone construction with ordinary tie priority realizes equality.

## 2. Dual-basis equations for arbitrary nonsymmetric outer sites

Let \(P\) be the matrix with columns \(p_i\). The equal squared-distance constraints at radius \(r\), when subtracted from those for \(q_*\), imply that \(P^T(q_i-q_*)\) is zero except possibly in coordinate \(i\), whose value equals
\[
             \lambda_i=\frac{L^2-|q_i-p_i|^2}{2}
                      \ge\frac{L^2-r^2}{2}>0 .
\tag{2}
\]
These \(D\) distinct nonzero coordinate directions in the image prove that \(P\) is automatically full rank. This independence is not an additional template assumption.

Write
\[
 a=\frac{L^2-1-r^2}{2r},\qquad W=P^{-T},\quad w_i=We_i,\quad
 G=P^TP,\quad H=G^{-1}=W^T W .
\]
Then \(P^Tq_*=-ra\,\mathbf1\) because every outer norm is one. Consequently \(q_*=-ra W\mathbf1\), \(q_i=q_*+\lambda_i w_i\), and the common norm constraints give
\[
 a^2\mathbf1^TH\mathbf1=1,\qquad
 \lambda_i H_{ii}=2ra(H\mathbf1)_i .
\tag{3}
\]
The first shows \(a\ne0\). Summing the second gives \(\sum_i\lambda_i H_{ii}=2r/a>0\), so \(a>0\). Also \(a<1\), because it is the common projection of all unit \(p_i\) onto the unit direction \(-q_*/r\); if \(a=1\) all outer points coincide, contrary to the rank condition.

Equation (2) becomes \(\lambda_i\ge1/2+ra\). Let \(T=\operatorname{tr}H\). Summing (3) thus proves
\[
                      (1/2+ra)T\le2r/a.
\tag{4}
\]

## 3. Sharp trace constraint and the optimal weakest-own margin

The Gram matrix \(G\succ0\) has trace \(D\), since the outer points are unit. In an orthonormal basis whose first vector is \(\mathbf1/\sqrt D\), block-decompose \(H\) into
\[
 H=\begin{pmatrix} h&z^T\\z&K\end{pmatrix},\qquad
 h=\frac1{Da^2}.
\]
The value of \(h\) is from (3). By block inversion, the upper-left entry of \(H^{-1}\) is \(1/(h-z^T K^{-1}z)\ge1/h\), and the lower principal block is
\[
K^{-1}+\frac{K^{-1}zz^TK^{-1}}{h-z^TK^{-1}z}\succeq K^{-1}.
\]
Thus \(\operatorname{tr}K^{-1}\le D-1/h=D(1-a^2)\). Cauchy--Schwarz on the positive eigenvalues of \(K\) gives
\[
\boxed{T\ge
        \frac1{Da^2}+\frac{(D-1)^2}{D(1-a^2)}
      =\frac{1+D(D-2)a^2}{Da^2(1-a^2)}.}
\tag{5}
\]
Equality holds exactly if \(z=0\) and \(K\) is scalar on the orthogonal complement (for \(D=2\) the latter condition is automatic).

A stronger interpretation of (5) is useful independently of (4). In the common-response template, the second sphere-intersection point preserving all outer readings except \(i\) must differ from \(q_*\) in the dual basis direction, and its own dot product \(q_i\cdot p_i\) is \(-ra+\lambda_i\). The weighted average of these own dot products with positive weights \(H_{ii}\) is therefore
\[
 -ra + \frac{\sum_i H_{ii}\lambda_i}{T}
 = -ra+\frac{2r}{a T}
 \le r\,\frac{a(2D-1-D^2a^2)}{1+D(D-2)a^2}
 =r\mu_D(a).
\tag{6}
\]
Hence at least one own dot product is at most \(r\mu_D(a)\). At fixed positive axial projection \(a\) and central radius \(r\), no nonsymmetric design can improve the weakest own dot over the regular cone. The symmetric cone achieves all own dot products equal to the right side. If all own distances are at most \(r\), each own dot must be at least \(1/2\), so either (6) or combining (4)-(5) yields
\[
                             r\mu_D(a)\ge1/2.
\tag{7}
\]

Since \(r\le1\), (7) implies \(a\ge a_D\). For completeness, \(\mu_D(a)\) is strictly increasing in \(0\le a\le1/(2D)\), by the derivative computation in the regular-cone lower theorem (that computation is valid on the larger interval from \(x=Da=0\) through \(x=1/2\)). Its unique small root \(a_D\) lies there. Thus if \(a<a_D\), (7) is impossible. No monotonicity assertion is needed beyond this interval.

The common far distance obeys \(L=\sqrt{1+r^2+2ra}\). For fixed \(r>0\) this increases strictly with \(a\); for fixed \(0<a<1\), the derivative of \(L-\rho r\) is
\((r+a)/\sqrt{1+r^2+2ra}-\rho<1-\rho\le0\).
Therefore its minimum under \(a\ge a_D,\,r\le1\) occurs at \(a_D,r=1\) and equals \(L_D-\rho\). This is (1).

At equality \(r=1,a=a_D\), (4)-(5) and (7) must all be equalities. Hence every \(\lambda_i=1/2+a_D\), every own distance equals \(r=1\), and the Gram inverse has eigenvalue \(1/(Da_D^2)\) in the \(\mathbf1\) direction and isotropic complement eigenvalue \((D-1)/(D(1-a_D^2))\). Inverting, the Gram matrix is forced to be
\[
          G=a_D^2\mathbf1\mathbf1^T+
           \frac{D(1-a_D^2)}{D-1}(I-\mathbf1\mathbf1^T/D).
\]
That is exactly the regular-cone geometry up to a global orthogonal change of coordinates. The equal outer unit projections determine the same axis; the dual equations determine the corresponding nontrivial own-query points. If every own winner must be unique against the center, each own distance is strictly below \(r\), so equality is impossible.

The same result immediately extends to the template with a common outer norm \(c\ge1\): scale all lengths by \(c\) to make the outer sites unit and the common query radius \(r/c\le1\). This yields \(L-\rho r\ge c(L_D-\rho)\ge L_D-\rho\) whenever the relevant \(\rho\le L_D\); if \(\rho>L_D\) the regular-cone line is already supercritical.

## 4. Unequal outer norms: close universal necessity within the broader template

For arbitrary different outer norms \(|p_i|\ge1\), keep the same common central radius, same common far distance \(L>r\), other-site responses and own-distance \(\le r\). The matrix \(P\) is again full rank by (2). Put \(\gamma=(L^2-r^2)/2>0\), \(a_i=(\gamma-|p_i|^2/2)/r\), \(\alpha=(\gamma-1/2)/r\). Then \(a_i\le\alpha\). With the previous definitions \(H=(P^TP)^{-1}\), \(W=P^{-T}\), we have
\[
 q_*=-rWa,\qquad a^THa=1,\qquad
 \lambda_i H_{ii}=2r(Ha)_i,\quad \lambda_i\ge\gamma.
\tag{8}
\]
In particular every entry of \(Ha\) is positive. Thus
\[
 1=a^THa\le\alpha\,\mathbf1^THa
 \le\alpha\sqrt{\mathbf1^TH\mathbf1}
\]
by the Cauchy--Schwarz inequality under the positive-definite inner product of \(H\). It follows that \(\alpha>0\). Write \(S=\mathbf1^TH\mathbf1>0\). Since \(D\ge2\) and \(H\succ0\), \(\operatorname{tr}H>S/D\) by decomposing the trace along the unit vector \(\mathbf1/\sqrt D\) and its positive-trace complement. Summing (8) gives
\[
 \gamma S/D<\gamma\operatorname{tr}H
     \le2r\,\mathbf1^THa\le2r\sqrt S .
\]
Therefore
\[
    \alpha\ge1/\sqrt S>\gamma/(2rD),\qquad
    \boxed{\gamma>\frac{D}{2D-1}.}
\tag{9}
\]
Consequently for any concrete unequal-norm common-response template one has
\[
 L-\rho r>\sqrt{r^2+2D/(2D-1)}-\rho r
           \ge \sqrt{2+1/(2D-1)}-\rho
\]
using the monotonic decrease of the intermediate expression in \(0<r\le1\). A necessary common-report bound on the pure relative/additive threshold is thus \(\rho+b>\sqrt{2+1/(2D-1)}\). This is strictly a weaker lower threshold than the symmetric unit-norm result, not asserted sharp for unequal norms. It is quantitatively close: in dimension 3 it is \(\sqrt{2.2}=1.4832396974\ldots\), compared with \(L_3=1.4869068935\ldots\) for the regular cone; both tend to \(\sqrt2\). It narrows where a better lower example could exist within the broader same-common-responses template. The actual arbitrary adaptive tree in \(D>2\) need not use this template at all.

## 5. Exact controls

The independent rational replay constructs 308 strictly positive-definite unit-diagonal Gram matrices, including nonsymmetric shapes, in dimensions 2 through 12. It computes their exact inverses, verifies the trace lower (5), the exact weighted own-dot identity (6), its symmetric-cone upper, and the appropriate own-margin implication. There are 280 strict trace inequalities and 28 equalities (the two-dimensional unit-diagonal family is necessarily equicorrelated). It also verifies 152 exact equicorrelation Gram equality cases in dimensions 2 through 20, with 456 exact own-response identities and algebraic root-condition equivalences at varied common radii. Every sign decision uses BigInt rationals. The Gram matrices describe actual realizable Euclidean unit vectors by positive definiteness; the proof above, not numerical tests, gives the full template extremality and (9).

Run: node A1-high-dimensional-common-response-template-optimality-replay.js.
