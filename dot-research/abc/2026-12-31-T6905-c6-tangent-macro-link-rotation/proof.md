# Actual tangent macro centers with scalable noncommon side orders and full two-pair refinement transfer

This strengthens the companion scalable inscribed matching construction: its pair beads need not remain long edges or unrelated finite points. There are actual ordinary macro centers with prescribed tangent lines, all pairwise uniquely supported by genuine strictly empty bitangent spheres. Their fixed-center/tangent normal parameter polygons have the same strongly varying cyclic side orders. This is directly in the geometry required for adding fine local pair-selector banks.

## 1. Macro data and height metrics

For m≥3 set N=2m. Choose any cyclic ordering σ of the m macro labels (not just the first m−1). Assign each bead its two adjacent integer planar parameters in this σ order: for bead i at zero-based position r choose \(t_{2i}=2r+1,\ t_{2i+1}=2r+2\). In insertion order \(a=0,\dots,N-1\) put
\[
 y_a=(t_a,t_a^2),\quad x_a=H R^a,\qquad
 C=6(N+1)^3,\quad H=(N+1)^2,\quad R=1024C+1 .
\]
The original ordinary points are \(P_a=(y_a,x_a)\in\mathbb R^3\). For each bead take the ordinary center \(p_i=(Y_i,X_i)=(P_{2i}+P_{2i+1})/2\) and direction \(d_i=(\Delta Y_i,\Delta X_i)=P_{2i+1}-P_{2i}\). Each \(\Delta X_i>0\). The centers are distinct in increasing X_i. Write \(V_i=\Delta Y_i/\Delta X_i\), so the prescribed tangent to macro i in chart (X,Y) has direction (1,V_i).

Use the general quadratic lift
\[
 H_\eta(Y,X)=X^2+\eta\|Y\|^2,\qquad 0\le\eta\le1,
\]
with homogeneous row \(L_i=(1,Y_i,X_i,H_\eta(p_i))\) and homogeneous tangent row
\[
 D_i=(0,\Delta Y_i,\Delta X_i,\,
                  2X_i\Delta X_i+2\eta Y_i\cdot\Delta Y_i).
\]
For \(\eta=1\) this is the true Euclidean squared-norm lift. For any \(\eta>0\) it is genuine Euclidean power after the invertible transverse scaling \(Y\mapsto\sqrt\eta Y\). The degenerate \(\eta=0\) is the exact scalar macro lift needed for the subsequent two-scale ordinary sphere construction.

The substitution
\[
        A_i=L_i-\tfrac12D_i,\qquad B_i=L_i+\tfrac12D_i       \tag{1}
\]
has determinant one as a row operation. Their first four affine columns are **exactly** those of \(P_{2i}\), \(P_{2i+1}\), respectively. In the final column their modified pseudo-heights are
\[
 K_{A_i}=H_\eta(P_{2i})-\tfrac14H_\eta(d_i),\quad
 K_{B_i}=H_\eta(P_{2i+1})-\tfrac14H_\eta(d_i).               \tag{2}
\]
In particular A_i does not have an ordinary squared-norm height; its large **negative** pseudo-height is crucial. Equations (1),(2) are algebraic transformations for proof, not new ordinary sites.

For later estimates let \(T_i=x_{2i+1}\), the largest original insertion height in bead i, and \(r_i=T_i/R=x_{2i}\). The singleton macro row L_i has X_i between \(T_i/2\) and T_i. Every planar coordinate norm squared in these original points and their midpoints is at most H²; the squared planar difference of two originals is at most 4H². Since \(H\le r_i=T_i/R\), (2) gives uniformly for η∈[0,1]
\[
          K_{A_i}\le 2r_i^2-(T_i-r_i)^2/4\le -T_i^2/8,
          \qquad |K_{A_i}|,\ |K_{B_i}|\le3T_i^2.             \tag{3}
\]
The first inequality uses \(R\ge16\), very conservative here. We also have \(0<H_\eta(p_i)\le2X_i^2\le2T_i^2\). The T_i increase by the common factor R² across macro insertion indices.

## 2. Determinant observations with planar midpoints

Every original planar three-row affine determinant has absolute value at most C. The same bound applies when some planar rows are affine midpoints of original bead pairs, by multilinearity and convex averaging. If three planar rows use vertices/midpoints from three distinct beads, the sign of their ordered determinant equals the cyclic orientation of those beads in σ: expand any midpoint choices as convex combinations of the corresponding endpoint rows, whose cyclic order is identical because the original bead endpoints are consecutive. Every such integer endpoint determinant has that strict sign and absolute value at least one, so their average has absolute value ≥1. Similarly the determinant consisting of the two endpoints of a bead in their increasing parameter order and one midpoint or endpoint of a different bead is positive with absolute value ≥1.

For any affine four-row determinant in columns (1,Y_1,Y_2,X) whose largest X coordinate Hmax exceeds the other three by a factor at least R/2, if the corresponding planar minor is one of the strictly signed minors just described, expansion in X implies that the largest term controls its sign, its absolute value exceeds Hmax/2, and its absolute value is at most \(4C H_{\max}\). Indeed the three others contribute at most \(6C H_{\max}/R<H_{\max}/2\). The upper bound applies to all such rows even without the strict planar condition. These estimates are uniform in η since the X affine column is unchanged.

## 3. Every macro pair has one actual strict bitangent support

Fix distinct i<j and let l be any other macro. Consider the five-row determinant with rows in order \(L_i,D_i,L_j,D_j,L_l\), equivalently \(A_i,B_i,A_j,B_j,L_l\) by (1). Its sign is strictly positive, as follows.

### Case l<j

Put T=T_j. All affine X coordinates in beads i,l are at most \(T/R^2\). In the determinant expansion in the final pseudo-height column, consider deleting A_j (row 3). Its cofactor sign is positive. The remaining affine four-row determinant contains B_j with largest X=T at its third row and the three other planar rows A_i,B_i,L_l. The cofactor of this largest X has negative sign and its planar determinant is strictly positive; all others are below T by factor R². By §2 this affine determinant is negative with magnitude greater than T/2. Multiplication by the negative \(K_{A_j}\le-T^2/8\) makes this leading term **positive**, magnitude greater than \(T^3/16\).

The term deleting B_j leaves largest affine X at most T/R, so its absolute size is at most \(3T^2\cdot4C T/R=12C T^3/R\). Each of the other three terms has modified height at most \(3(T/R^2)^2\) in absolute value and its affine minor at most \(4CT\). Thus all three together are at most \(36C T^3/R^4\). With R=1024C+1, the sum of all these error bounds is strictly less than \(T^3/16\). The determinant is positive.

### Case l>j

Now X_l≥T_l/2≥R²T_j/2. The term deleting L_l (row 5, positive cofactor) has genuine height at least \(X_l^2\), and its affine determinant consists of the original affine endpoint rows of i,j in insertion order. The largest height T_j is in the last row; its planar minor consists of the first bead's adjacent positively oriented pair and a different endpoint. Thus this minor is positive with magnitude greater than T_j/2. The leading term exceeds \(X_l^2 T_j/2\).

All four remaining terms have absolute pseudo-heights ≤3T_j² and affine minors ≤4C X_l, total ≤48C T_j² X_l. The ratio to the leading bound is ≤96C T_j/X_l≤192C/R²<1. Again the determinant is positive.

The same estimates apply when l lies before or between i,j; the planar pair orientation used in the first case holds for any different bead, not just one on a particular side.

### Unique power and tangency

The affine four-row determinant of \(A_i,B_i,A_j,B_j\) (without the pseudo-height column) is the original affine determinant of the four old endpoints. Its sign is strictly positive by the largest-height argument of §2, and it is nonzero. Thus there is a unique power with coefficient one on \(H_\eta\), of the form
\[
              F_{ij,\eta}(Y,X)=X^2+\eta\|Y\|^2
                                  -w_{ij,\eta}\cdot Y-\ell_{ij,\eta}X-c_{ij,\eta},
                                                               \tag{4}
\]
annihilating \(L_i,D_i,L_j,D_j\). Explicitly the four remaining coefficients solve a nonsingular linear system in their affine columns (equivalently the pair row substitution (1) makes these precisely the original affine endpoint rows). The appended macro determinant proven positive above has the same sign as its power because the unnormalized height coefficient is this strictly positive affine determinant. Hence F is zero at p_i,p_j, has directional derivative zero along d_i,d_j at their respective centers, and is strictly positive at every other macro. For η=1 it is the unique genuine ordinary sphere power through the distinct macro centers, tangential to their prescribed lines. Completing squares gives a positive radius because a real sphere through two distinct points has strictly positive squared radius. For η>0 the scaled Euclidean version is the same. The proof of strict outsider signs and nonsingularity holds **also at η=0**, where we abbreviate \(w_{ij}=w_{ij,0}\).

## 4. The parameter polygon and its genuine variable cyclic side order

For η=0, fixing the macro i contact and tangent equation in (4), the normalized score at another center j, divided by the strictly positive \((X_j-X_i)^2\), takes the form
\[
          1-w\cdot C_{ij},\qquad
     C_{ij}=\frac{Y_j-Y_i-(X_j-X_i)V_i}{(X_j-X_i)^2}.        \tag{5}
\]
Thus \(w_{ij}\cdot C_{ij}=1\) and \(w_{ij}\cdot C_{il}<1\) for every l≠i,j. Each \(C_{ij}\) is consequently a distinct exposed vertex of the planar convex hull of the C's, and the normalized empty-support region
\(\{w:w\cdot C_{ij}\le1\ \forall j\ne i\}\)
has a side for each partner j with a strict relative-interior witness \(w_{ij}\) on that side. It may be unbounded; its projective boundary order is the usual polar side order from the cyclic convex-vertex order. The origin is strictly feasible. The cyclic order we use below is precisely that of the actual points \(C_{ij}\), not an arbitrary ordering of pair constraints. Every j-side is nonredundant; if the projective boundary has an extra unbounded gap, it simply inserts a common cyclic gap, not a different order of these actual sides.

To compute this order, subtract affine and tangent terms at i in the homogeneous (η=0) five-dimensional space. In the affine quotient by \(L_i,D_i\) the macro row of j has residual coordinates
\((Y_j-Y_i-(X_j-X_i)V_i,(X_j-X_i)^2)\); dividing by the last positive coordinate gives (5). Thus the oriented triples of the C's have signs of the five-row determinants \(L_i,D_i,L_j,L_k,L_l\), up to a single common sign for this fixed i. Equivalently use A_i,B_i in their place by (1). We now analyze these determinant signs for j<k<l and i distinct from all three; this also shows uniform affine convexity of the C polygon.

Let r be the number of j,k,l preceding i in insertion order. Moving the size-two i block across r singleton rows is even, so the ascending-bead-row sign is the relevant sign.

If r≤2, the largest macro is the singleton L_l; its genuine height is at least \(X_l^2\). Upon deleting it, the largest affine X in the remaining four rows is either the singleton X_k (r≤1) or T_i at B_i (r=2). In both cases it exceeds the other remaining affine X coordinates by at least R/2, and its planar minor is strict by §2. Write this maximum as M. The leading determinant magnitude exceeds \(X_l^2 M/2\). The previous largest macro bead height Tprev is at most 2M, and \(M/X_l\le2/R^2\). Each of the four other final-column entries is at most \(3T_{\rm prev}^2\le12M^2\) in magnitude and each remaining four-row affine minor at most \(4C X_l\). Their total ratio to the leading bound is ≤\(384 C M/X_l\le768C/R^2<1\). Thus the sign is that of the planar triple corresponding to the maximum-M affine cofactor.

For r=0 or 1 that triple is the pair of i's original planar endpoints and the earlier of the other singleton macros (L_j), in a cyclic permutation of positively oriented pair-first order. Its sign is positive. For r=2 the triple is the representatives of j,k followed by A_i, whose sign is precisely \(\sigma(j,k,i)\) by the midpoint observation.

If r=3, the highest macro is the pair A_i,B_i at the final two rows. Deleting A_i (row 4, negative cofactor) gives negative pseudo-height times a four-row affine determinant dominated by B_i's positive last-row X. Its sign is therefore that of the planar triple L_j,L_k,L_l. Its magnitude is again greater than \(T_i^3/16\). Exactly the same other-term bounds \(12C T_i^3/R+36C T_i^3/R^4<T_i^3/16\) from §3 show its sign \(\sigma(j,k,l)\) controls the determinant.

We have obtained exactly the signs of the cyclic word that lists the predecessors of i in σ order starting immediately after i, then lists all its successors in increasing insertion order. Indeed for triples with at most one predecessor this word has positive orientation on the increasing j,k,l order; with two predecessors it has the orientation \(\sigma(j,k,i)\); with three the orientation of σ itself. Signs of all triples determine the cyclic order of a uniform convex polygon, so this word is the actual \(\pi_i\) of (5), up to reversal. This gives the same scalable variation as the companion finite-pair construction, now within true fixed-center/tangent macro data.

In the special reversed planar order \(\sigma=(m-1,m-2,\dots,0)\), the word is earlier indices in decreasing order followed by later indices in increasing order. With row subset \(I=\{2,5,8,\dots\}\cap[0,m-1]\), any i<j in it has two earlier beads a_1<a_2<i and two intervening beads i<b<c<j. In link i their cyclic restriction starting at a_1 is \((a_1,b,c,a_2)\), and in link j it is \((a_1,c,b,a_2)\); distinct even up to reversal. Thus no global cyclic order can simultaneously account for the two actual normal-side orders. At least \(\lfloor m/3\rfloor\) common global orders are required to cover this family. This property is analytic for every m; the actual rational coordinates also have O(m log m) bits per height.

## 5. True ordinary two-pair refinement transfer at these macros

This is the important distinction from a construction of large *finite noncollapsed* matching edges alone. At every macro i choose an arbitrary finite local stock of distinct real axial coordinates b and transverse coefficients \(\mathbf B_{ib}\in\mathbb R^2\) (this bold local B is independent of the pseudo-row B_i above). The local heights for macro pair i,j are
\[
                      b^2-w_{ij}\cdot\mathbf B_{ib}.
\]
For any strictly supported lower pair of these heights at i and any such pair at j there is a **true empty tetrahedron** in ordinary R³ in one simultaneous sufficiently fine real refinement. Set
\[
 \begin{split}
 x_{ib}&=X_i+\lambda b,\\
 \mathbf z_{ib}&=Y_i+\lambda b V_i+\lambda^2\mathbf B_{ib},\\
 P'_{ib}&=(x_{ib},\lambda^2\mathbf z_{ib}).
 \end{split}                                                    \tag{6}
\]
For a requested tetrahedron solve the four actual equations for its sphere power
\(x^2+\lambda^4\|\mathbf z\|^2-w_\lambda\cdot\mathbf z-\ell_\lambda x-c_\lambda\).
At each endpoint subtract one contact row from the other and divide by λ times their nonzero label coordinate difference. At λ=0 these value and tangent equations are exactly those of the η=0 macro support (4), whose nonsingularity was proved in §3. Hence the actual contact sites are independent, coefficients converge to the unique macro coefficients, and every third macro's sites have strictly positive limiting powers. Within either repeated macro subtract interpolation in b through its two *actual* contact labels from the actual outsider's power and divide by λ². All constant and affine terms cancel exactly, and the norm correction divided by λ² tends to zero. The limiting residual is that from the strict local supporting line, hence positive. Thus all outsider powers of the actual sphere are strictly positive, and its radius is positive by distinct independent contacts. Finitely many local decisions and macro pairs permit one common λ. Stereography gives genuine inscribed tetrahedral facets.

Conversely any repeated 2+2 facet in this fixed-data fine refinement as λ→0 has the necessarily weak local supporting pairs at its two macros: normalize the five affine support coefficients in the above raw homogeneous coordinates, fix the recurring literal pattern, and take a subsequence. The two value and two tangent equations force the unique signed macro support line, whose sign is the positive norm-coefficient one by strict other-macro powers. Interpolating within the two repeated macros and dividing by λ² now gives the asserted weak lower supports. Thus if the finite local banks have no weak-not-strict pair support at these sampled parameters, the **entire actual two-plus-two facet catalogue** is exactly the Cartesian product of the corresponding local lower pair lists for each macro pair (not the impossible full arbitrary pair rectangle inventory). This is a simultaneous actual refinement theorem for these macros, not just independent abstract normal-side assignments.

The original C6 polynomial-saving construction is not proved: one still needs a genuinely rich family of local coefficients on these actual variable parameter polygons and a density proof. The macro side orders here have scalable incompatibility, but their earlier/later decomposition also makes clear why link-order variation alone is not yet such a local construction.

## 6. Independent exact replay

The companion check.py uses primitive integer homogeneous rows and rational center/tangent data. It checks all pair systems for both η=0 and true metric η=1 via cofactor powers (positive norm coefficient, both literal values/tangencies zero and all other macro values strictly positive), positive actual metric radii, and the exact planar normal points C_ij and their true separating witnesses (5). It compares all ordered triples of each parameter polygon with the derived cyclic order, including all incompatible four-label restrictions. It also refines a finite reversed macro stock with genuine nonadjacent local pairs, predicts the full two-plus-two product inventory from the exact local supports, and independently enumerates the actual ordinary simplex facets after refinement by exact ridge pivots; all outsider inequalities and the literal two-plus-two catalogue are compared. These finite controls supplement the analytic arbitrary-m construction and transfer.
