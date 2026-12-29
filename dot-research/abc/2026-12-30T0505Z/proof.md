# A5 fixed prescribed radii: arbitrary both-groups and adverse pairs or triples

## Statement (independent verification of the triangle extension)

The source is at zero, and physical vectors are \(p_i=r_i u_i\) with pairwise distinct positive prescribed radii and unit directions. Candidate \(i\) improves target \(j\) iff \(\|p_i-p_j\|<r_j\). For an unordered pair, both means both improve, neither means neither improves, and middle means only the smaller-radius candidate improves. No equality comparison is permitted.

Partition the labels into \(q\) both-groups (arbitrary nonempty sizes, including singletons), and \(k\) neither-groups of sizes \(s_i\in\{2,3\}\). Every inter-group pair is middle. Let \(L=q+\sum_i s_i\), and let \(R=\max_i r_i/\min_i r_i\). For \(L\ge1\), if
\[
 1\le R<1+\frac{10^{-6}}{(L+2)^3},
\]
the exact minimum dimension is
\[
 \begin{cases}
 L,&k=0,\\
 L-1,&k=1,\\
 L-k+1,&k\ge2.
 \end{cases}
\]
The width bound is sufficient, not asserted sharp. It depends on the reduced label count \(L\), not the total number of labels in large both-groups. In the one-site case the dimension is one and the sign constraints are empty.

This is the fixed-prescribed-radius pair/triple extension suggested by an independent analysis. The following proof checks its explicit constants and mixed row/column certificate. It is complementary to the arbitrarily large neither-clique free-radius result and to the four-point interleaved prescribed-radius obstruction.

## Upper construction

Use one unit direction per both-group, with mutual dots \(1/2\), and reuse that direction for all labels in the group. Their Gram is \(A=(I+J)/2\), positive definite for \(q\ge1\) (omit for \(q=0\)). The projection \(w_0\) of a desired adverse-group centroid onto these directions' span has dot \(1/2\) to each, and squared norm \(c_0=q/[2(q+1)]\). For \(q=0\) use \(w_0=0\).

If \(k=1\), take its centroid \(w=w_0\) and squared norm \(c=c_0\). If \(k\ge2\), enlarge by one orthogonal dimension and take a unit-axis component of squared norm \(1/2-c_0>0\), giving the common centroid \(w\) squared norm \(c=1/2\) and dot \(1/2\) with every prototype. For each adverse group use independent residual subspace of dimension \(s_i-1\), perpendicular to the prototype and centroid space. Take a centered regular simplex of \(s_i\) unit points in that subspace, and give actual directions \(w+\sqrt{1-c}\,v\). Their unit norms and group independence yield cross dots \(1/2\), inside-both dots one, and inside-neither dots
\[
 c-\frac{1-c}{s_i-1}=\frac{s_i c-1}{s_i-1}\le1/4.
\]
As \(R<2\), a within-neither dot at most \(1/4\) is strictly below \(1/(2R)\); the prescribed literal signs follow for every chosen radius order. The dimensions are \(q\), \(q+s_1-1\), and \(q+1+\sum_i(s_i-1)\) respectively.

## Lower bound: mixed rank certificate

Choose one representative from each both-group; keep every adverse site. Their actual direction Gram \(G\) has size \(L\). Every inter-group dot differs from \(1/2\) by at most \((R-1)/2\). Make an auxiliary matrix \(\widehat G\) by restoring every such dot to \(1/2\) exactly and preserving all within-group entries. \(\widehat G\) need not itself be PSD.

For each neither-group choose one anchor and form its one or two differences of actual unit directions relative to this anchor. These correspond to row and column test vectors \(e_j-e_{\rm anchor}\) on the Gram coordinates. Within the adverse group all pairwise unit-direction distances are at least one (in fact strictly greater). For size two the one-dimensional contrast Gram entry is at least one. For size three the affine plane of the three distinct directions cuts the unit sphere in a circle of radius at most one; the three points are noncollinear, since a line intersects a sphere in at most two points. Their triangle's circumradius is therefore at most one. The angle between the two anchor differences has sine at least \(1/2\) by the extended sine rule and the opposite chord length at least one. Hence the two-by-two contrast Gram has determinant at least \(1/4\), trace at most eight, and smallest eigenvalue at least \(1/32\).

Use all these contrast tests first, then the \(q\) representative coordinate tests, on both sides. If \(k\ge2\), append a vertex coordinate of adverse group one on the row side and a vertex coordinate of adverse group two on the column side. No appended coordinate is needed for \(k\le1\). Thus the square test has exactly the desired claimed dimension. Denote it by \(M=U\widehat G V^T\), with test vectors as rows in \(U,V\), not necessarily the same. It has block form
\[
 M=\begin{pmatrix}D&X\\Y&H\end{pmatrix}.
\]
Here \(D\) is the block diagonal contrast Gram, where every distinct-block dot cancels, and \(\|D^{-1}\|_2\le32\) if nonempty. Every contrast with a prototype cancels as well. For \(k\ge2\), \(X\) and \(Y\) have possible entries only in the appended column/row respectively, supported on disjoint contrast blocks (groups two and one). Each such direction-difference dot against a unit vertex has absolute value at most two, with at most two entries, so \(\|X\|_2,\|Y\|_2\le\sqrt8<3\). Therefore \(YD^{-1}X=0\). For \(k\le1\) both mixed matrices vanish. The remaining \(H\) is \(A\) when \(k\le1\); when \(k\ge2\) it is
\[
 H=\tfrac12\begin{pmatrix}I_q+J_q&\mathbf1\\\mathbf1^T&1\end{pmatrix},\qquad
 H^{-1}=2\begin{pmatrix}I_q&-\mathbf1\\-\mathbf1^T&q+1\end{pmatrix}.
\]
For \(q=0\), the appended case is the scalar \(1/2\); the unappended case omits \(H\). Thus \(\|H^{-1}\|_2\le\max(2,4q+2)\) in all nonempty cases, by the symmetric row-sum bound (or the eigenvalues of \(A\)).

The block factorization with zero Schur correction implies \(M\) is invertible. Each inverse unit-triangular factor has operator norm at most \(1+3\cdot32=97\). The diagonal block inverse has norm at most \(32(L+1)\), a safe bound including all empty cases. Therefore
\[
 \|M^{-1}\|_2\le97^2\,32(L+1).
\]
Each row of \(U,V\) has squared Euclidean norm either one or two, and there are at most \(L\) rows, so their operator norms are at most \(\sqrt{2L}\). The symmetric perturbation \(G-\widehat G\) has entries of absolute value at most \((R-1)/2\) and hence operator norm at most \(L(R-1)/2\). The actual mixed test \(UGV^T\) differs from \(M\) in operator norm at most \(L^2(R-1)\). Under the stated spread, their product bound is
\[
 97^2\,32(L+1)L^2(R-1)
 <0.301088\frac{(L+1)L^2}{(L+2)^3}<1.
\]
Neumann inversion now gives full rank of the actual mixed test. Since no row or column test increases rank, the actual direction Gram has at least the claimed rank. This establishes the lower bound for arbitrary prescribed distinct radii, without assuming that both-group directions coincide in a realization.

## Source and distinction

The mixed-row/column approach was suggested in an independent Dreamer checkpoint on the pair/triple extension. The above verification rederived the inverse, explicitly checked the worst perturbation product, and left the full rank statement under its original narrow prescribed-radius quantifier. The companion replay is independent of the earlier 1,256-case report.

## Independent exact controls

The standalone replay verifies 375 group inventories and deliberately shuffled prescribed radius orders, with spread half the sufficient formula. It verifies 72,618 literal strict signs on the upper constructions. It also independently constructs full-rank rational Gram perturbations of the reduced label set (still preserving actual strict physical signs), with 47,250 additional signs; these test the lower certificate without assuming a singular upper construction. Across these two banks it checks 1,500 exact ranks, including 750 independently formed actual/neutral mixed square certificates, 1,260 exact contrast lower bounds, and the explicit perturbation product. The largest full label count is 26 and largest reduced count 20. The data JSON records each inventory and counts. This is an independent replay, not a replication of the former 1,256-case bank.

