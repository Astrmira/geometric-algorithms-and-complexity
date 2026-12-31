# C2: shared radial blocks have an order-only common-height entropy law

## 1. Actual incidence theorem with arbitrary within-block angles and depth

Let P be N distinct real physical labels, an actual strict ordinary-ball bank with ≤K_max actual hits per row and physical label-pair codegree λ≥1, and a finite stock-apex library \((S,a)\) with each actual label in at most \(O(N^{\vartheta_0})\) stock memberships (apices may be arbitrary real points in this theorem). Fix a small target exponent \(\epsilon>0\), choose \(\vartheta_0>0\) sufficiently small in terms of ε, and use an arbitrary fixed finite Cartesian frame palette. Relative to a library apex take one dominant-coordinate chart
\[
 x>0,\qquad |y|,|z|\le x,\qquad
 Y=y/x,\quad Z=z/x,\quad D=1+Y^2+Z^2,\quad
 T=xD,\quad U=1/x .
\tag{1}
\]
Every nonapex point belongs to such a chart for one of six axis/sign choices. Fix geometric base \(B=16\). Separate its stock into annuli \(B^j\le x<B^{j+1}\), j any integer, and into their two parities. In a parity bank, the nonempty annuli in increasing x order are **radial blocks** with inter-block ratio > or ≥ B (the first new lower endpoint divided by the preceding supremum is at least B). Contents of a single block may be arbitrary and angle coordinates may have arbitrarily bad dependence conditioning. The number of occupied blocks is at most N, independent of exponent range.

There exists a fixed constant \(L_{\rm rad}(\epsilon)\), independent of N, λ, all metric scales and coordinate bits, such that the number of rows having actual hits in at least \(L_{\rm rad}\) distinct radial blocks of any one library apex/chart/parity is
\[
                   O_{\epsilon}(\lambda(1+K_{\max})^2 N^{1+\epsilon}).
\tag{2}
\]
Only the cardinality prefactor of the stock library and fixed frame palette enter additional constants. No angular dispersion, metric ratio among angles, or bound on absolute radial span is assumed. The theorem counts rich actual traces, not an exact angular-window representation or a bound for rows hitting only a few radial blocks.

## 2. Strict convexity across blocks and sign transfer

If three physical chart points are chosen from three successively ordered (not necessarily consecutive) distinct blocks, then their x coordinates \(x_1<x_2<x_3\) have \(x_2/x_1\ge B,\ x_3/x_2\ge B\). Their T coordinates increase strictly, their U coordinates decrease. The magnitudes of the two successive secant slopes in the \((T,U)\)-plane satisfy
\[
 \frac{U_1-U_2}{T_2-T_1}
   \ge\frac{1-1/B}{3x_1 x_2},\qquad
 \frac{U_2-U_3}{T_3-T_2}
   \le\frac{1}{(1-3/B)x_2 x_3}.
\]
For the first bound use \(T_2\le3x_2\), \(T_1>0\); for the second use \(T_3-T_2\ge x_3-3x_2>0\). The left-to-right magnitude ratio is at least
\[
           (1-1/B)(1-3/B) B^2/3>1\qquad(B=16).
\]
Thus the actual signed secant slopes are strictly increasing. Any one point from each of any sequence of distinct blocks forms a strict convex graph in increasing T order. In particular its distinct projections have no three collinear. A nonzero affine function of \((T,U)\) vanishes at at most two points chosen from distinct blocks, and on any such ordered list its nonzero signs have at most two changes. Indeed for nonzero U coefficient its restriction is strictly convex or strictly concave as a graph over T, while zero U coefficient is a nonzero affine function of T with at most one root. This also covers constant nonzero affine functions.

Now fix any collection of disjoint contiguous intervals of the radial **block indices**, called color blocks. Their internal stock may contain many angular/radial points within each block. For any nonzero affine test on \((T,U)\), at most three color intervals contain both a positive and a negative label: four such intervals would permit selecting \(+,-,+,-\) in four distinct ordered radial blocks, contradicting the preceding property. At most two color intervals contain a zero label: three yield three collinear projections from distinct blocks. Thus there are at most **five exceptional colors** for any such affine test. On each other color, *every actual label in that color has one and the same strict sign*. This is the order-only sign-transfer substitute for metric closeness of projected marks. No angular distribution is used.

## 3. A common robust height without measuring any projected width

Fix one chart/parity and one collection of m_c disjoint contiguous color intervals, each with some stock. For every row in a group choose one actual mark in each color, necessarily distinct. All rows share these color intervals, but their mark coordinates may differ arbitrarily inside them. Assume actual trace intersections between distinct rows have at most one real label. Suppose furthermore the row-exclusive physical label sets are strictly affinely separated in **one common feature triple** \((X,H)\) with projection \(X=(T,U)\). We exhibit an entropy law depending only on sufficiently large fixed m_c, not on any metric parameter.

Choose one fixed stock representative from every color interval, with projections \(q_g\). They are one per distinct radial block, so form the strictly convex chain of §2. Take a planar centerpoint o of their multiset: every closed halfplane through o contains at least \(m_c/3\) representatives. A line through o contains at most two representatives because there are no three collinear. In every direction the open positive halfplane therefore has at least \(m_c/3-2\) strictly positive representatives. Its nonzero affine test has at most five exceptional color intervals by §2. Every other positive representative transfers its strict sign to the corresponding mark of *every* row. For \(h=\lfloor m_c/8\rfloor\) and \(m_c>100\), at least \(m_c/3-7-2h>0\) marks survive on the positive side of every halfplane after deleting any ≤2h marked indices. Consequently o is in the strict interior of every such surviving projection hull (otherwise a supporting or strictly separating line through o would put all surviving marks to one side). Width may be arbitrarily tiny but is never measured or used.

For each row, take the vertical slice at o of the convex hull of its feature triples after each deletion of ≤h marks. These are nonempty compact intervals. Any two have nonempty intersection, by deleting the union (size≤2h) and using the preceding projection hull property. The finite interval family has a common height \(H_i\). This is robust simultaneously under every deletion of at most h original marked indices.

For distinct rows i,j, discard the marked labels of each that occur in the other actual trace (at most one by hypothesis). Their two resulting actual exclusive feature hulls contain \((o,H_i)\), \((o,H_j)\) respectively. The strictly separating affine hyperplane cannot be vertical, since a vertical hyperplane has the same sign at these two points. Also \(H_i\ne H_j\) by strict separation. Order rows by this real robust height. For \(i<j\) in that order, let \(H=A_{ij}(X)\) be one strict separating affine graph, below which all i-exclusive actual labels lie and above which all j-exclusive actual labels lie. In particular \(H_i<A_{ij}(o)<H_j\). For \(i<j<l\), any mark of j not belonging to either i or l lies strictly between the two respective graphs, so
\[
                      (A_{jl}-A_{ij})(X)>0
\tag{3}
\]
at that mark. Such marks exist (at most two deleted indices), so this difference is never the identically zero affine function. Every affine difference used below is of this consecutive triple type, thus the five-exception sign-transfer bound applies. No derivative or lower bound on height differences is used.

## 4. Balanced height entropy: six references with exact order transfers

In a group of M rows choose I uniformly, independently choose G uniformly in the m_c colors, and let Pmark be its actual selected physical label in that color. We show
\[
      H(I\mid Pmark,G)\le h_2(\beta)\log_2 M+O_{m_0,m_c}(1),
          \qquad \beta=8/m_0+100/m_c ,
\tag{4}
\]
for a large fixed terminal size \(m_0>16\), assuming \(\beta<1/2\). Here \(h_2\) is the binary entropy in bits. We will choose m_0,m_c large so \(h_2(\beta)\) is arbitrarily small. No pruning or retained-color bias is necessary.

Recursively split the height-ordered rows into two nearly equal halves, until each leaf has size at most \(m_0\). At a nonterminal node of size m, take the last two left rows \(B'<C'\) and first two right rows \(D'<E'\) as references. Condition on arriving at this node. Given the observed pair (Pmark,G), independently draw two rows from its posterior in the node. Each draw together with its observed color has the same marginal as the original uniform row and color in this node. Thus the chance one of the two drawn rows is a reference is at most \(8/m\).

If the draws disagree on side and are not references, denote the left by \(L'\) and right by \(R'\). Both their g-marks are the same actual label p, and
\[
                        L'<B'<C'<D'<E'<R'.
\]
Consider the following potential failures:
* p is in the actual trace of \(B'\) or \(E'\) (at most two colors for a fixed \(L'\)).
* The g-mark of \(B'\) is in \(L'\) or \(C'\), or the g-mark of \(E'\) is in \(D'\) or \(R'\) (each condition at most one mark per fixed pair of rows, because selected colors are distinct actual labels in each row).
* The g-mark of \(C'\) is in \(B'\) or \(D'\), or that of \(D'\) in \(C'\) or \(E'\) (at most four fixed colors).
* The color g is exceptional for any of the four affine tests
\[
 A_{B'C'}-A_{L'B'},\quad
 A_{E'R'}-A_{D'E'},\quad
 A_{C'D'}-A_{B'C'},\quad
 A_{D'E'}-A_{C'D'} .
\]
Each has at most five exceptional colors by §2–3. The first depends only on the particular left endpoint (and fixed references), the second on the right endpoint, the last two only on references.

If none of these failures occurs, actual exclusive signs at p give
\(A_{L'B'}(X_p)>H_p>A_{E'R'}(X_p)\).
By (3) at the g-mark of \(B'\), and sign transfer in its common color, the first affine test is positive at \(X_p\). Similarly the second, using the g-mark of \(E'\). Thus
\[
                  A_{B'C'}(X_p)>A_{D'E'}(X_p).
\]
On the other hand, the third and fourth tests are strictly positive at the respective exclusive marks of \(C',D'\). Their signs transfer to \(X_p\), yielding the opposite strict inequality, a contradiction. This is an exact six-reference proof, with no approximation of any marked position, no gradient norm, and no positive height-gap threshold.

Every failure dependent only on a fixed possible left endpoint and color excludes a bounded number of colors for that endpoint. Its probability for either of the posterior draws acting as the left endpoint is bounded by twice this number divided by \(m_c\), by the uniform marginal of row and color; similarly for failures dependent only on the right endpoint. Fixed-color exclusions are bounded by their fractions as well. Summing the displayed exclusions, a conservative bound of \(100/m_c\) suffices. Including ignored references, the probability of posterior disagreement is at most \(8/m+100/m_c\le\beta\). For a binary posterior with probabilities v,1−v, its Bayes error \(\min(v,1-v)\) is bounded above by the disagreement probability \(2v(1-v)\); average and use concavity of binary entropy to bound the conditional child entropy at this node by \(h_2(\beta)\). Balanced splitting has depth at most \(\lceil\log_2 M\rceil\), and the leaf contains ≤m_0 rows. The entropy chain rule proves (4). Conditioning additionally on node causes no marginal distortion because it is a deterministic subset of the original uniform row index, and G was independent uniform. Thus the prior metric-gap/comb branch of 102 is not needed in this special convex-color projection model.

## 5. Put exact ball differences in that projection and encode the group

For an actual ball translated to the shared apex with center c, radius R, put \(h=2c,\ C=\|c\|^2-R^2\). Dividing the true positive physical power by the positive x gives exactly
\[
                  f_i=h_x+h_yY+h_zZ-T-CU.                      \tag{5}
\]
If some angular coefficient is nonzero, choose one of h_y,h_z and its sign as a flag, and divide f_i by its positive absolute value. For all rows with the same flag the chosen angular coefficient is the same \(+1\) or \(-1\). In the difference of two such true normalized scores that coordinate cancels **exactly**. The difference is an affine function of \(X=(T,U)\) and the other angular coordinate H. It is strictly positive on actual i-only labels, strictly negative on actual j-only labels. Thus §3 applies in that common feature triple, even though (5) has independently varying radius and row-specific positive normalization. No code for the value of the normalization, angular angles, or radius is present. If the two angular coefficients both vanish, the actual chart trace is itself a halfspace in (T,U). The shallow halfspace trace count \(O(|S|(1+K_{\max})^2)\) on this 2D stock (or embedding in 3D), each trace with two genuine labels charged at most λ, counts this zero-angular subclass separately; coincident 2D feature values simply give identical signs on their physical labels.

Color the conflict graph of rows sharing any two actual labels as before. Its degree is ≤\((\lambda-1){K_{\max}\choose2}\), and at most \(\lambda(1+K_{\max})^2\) colors suffice. Within a conflict color all actual row intersections ≤1 and pair codegree one. We perform the count in one such color, including only nonzero-angular rows.

For each chosen apex/frame/chart/parity build the high-arity rank tree on its **nonempty radial blocks**, of which there are at most N. Let \(B_r=\max(2,\lceil N^{\vartheta_r}\rceil)\) for a small fixed exponent \(\vartheta_r>0\), pad with empty leaves as necessary and use equal contiguous rank children. It has bounded depth \(D_r\le \lceil1/\vartheta_r\rceil+1\) for N≥2. If a row meets more than \((m_c-1)^{D_r}\) distinct radial leaf blocks, one occupied internal node has at least m_c occupied children: otherwise its whole induced occupied tree has at most \((m_c-1)^{D_r}\) leaves. Choose such a node, m_c distinct ordered occupied children as color intervals, and one actual hit mark in each. The marks are distinct physical labels. This does not need to retain a fixed fraction of an original row, since overlap of its *full* trace with another row is ≤1 after conflict coloring.

Take \(L_{\rm rad}=(m_c-1)^{\lceil1/\vartheta_r\rceil+1}+1\). Group by the stock-apex, frame/chart, parity, angular normalization flag, chosen rank ancestor and list of m_c child indices. All rows in a group use the same stock feature map and same ordered disjoint radial color intervals. Given any selected physical label Pmark, it belongs to at most \(O(N^{\vartheta_0})\) apex group stocks, with fixed finite frame/chart/parity/flag choices. Its occupied radial leaf determines its ancestor choices up to the bounded depth, and the list of child offsets has at most \(B_r^{m_c}\) possibilities. Thus for the full group key J,
\[
             H(J\mid Pmark)\le
       (\vartheta_0+m_c\vartheta_r)\log_2 N+O_{\vartheta_r,m_c}(1).
\]
Sample uniform row I from the conflict color bank and uniform G from its chosen m_c mark indices. Here \(H(I\mid G)=\log_2 M\); within each group (4) applies to its own uniform row and color law. The entropy chain rule gives
\[
  (1-h_2(\beta))\log_2 M
             \le (1+\vartheta_0+m_c\vartheta_r)\log_2 N+O(1).
\tag{6}
\]
Choose m_0,m_c first, sufficiently large that \(h_2(\beta)\) is small for target ε, then \(\vartheta_0,\vartheta_r\) sufficiently small that the exponent \((1+\vartheta_0+m_c\vartheta_r)/(1-h_2(\beta))<1+\epsilon\). All constants, including \(L_{\rm rad}\), are fixed before the actual stock and radii. This gives \(O(N^{1+\epsilon})\) per conflict color. Sum colors and the separately counted zero-angular branch using the stock library membership bound. This proves (2).

## 6. Exact replay and limits

The independent replay uses genuine ordinary balls at shared apex charts, with arbitrary distinct row centers and radii, actual angular patches and separated radial blocks with multiple points per block, strict physical power signs, common \((T,U)\) feature cancellation (variable T and U coefficients), and actual shared labels in selected color blocks. It checks strict secant convexity for distinct radial blocks, mixed/zero-color counts of across-block affine tests, separator differences with their actual exclusive signs, and qualitative common projected hull/robust height examples, by exact convex polygon clipping of every possible survivor-hull chord, also checking fixed-representative depth cores. The finite controls use fewer colors than the theorem's conservative entropy-bound parameters; they verify the exact geometric mechanism, not the asymptotic constant choice. It also checks the rank-tree extraction and group multiplicity at arbitrary block addresses; these finite controls need not exercise the conservative asymptotic number of colors or large-row threshold. The theorem uses exact geometric inequalities and entropy above.

In particular this theorem does not require a finite direction-library conditioning constant and is valid for angular as well as radial combs. It does not itself imply that an arbitrary row on free real stock inhabits sufficiently many radial blocks around some bounded-multiplicity stock apex; that is a separate geometric extraction problem. Neither a strong-net bound for arbitrary high-overlap ball families nor the full unrestricted C2 original net conjecture follows only from (2).
