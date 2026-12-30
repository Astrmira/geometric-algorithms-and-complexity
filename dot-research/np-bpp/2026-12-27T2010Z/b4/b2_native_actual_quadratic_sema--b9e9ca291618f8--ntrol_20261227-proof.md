# Actual quadratic semantic charts: column-image decomposition of the affine Jacobian pencil and mechanical full-rank fiber acquisition
2026-12-27 | B4 | Pure mathematics | Nonlinear semantic chart backend

Credit the C4 actual common-isotropic affine-fiber theorem and D4 physical compiler (2026-12-27). This new backend does not assume favorable random fiber probability or minimum rank of every polar combination. On a VERIFIED quadratic profile chart and a verified common isotropic direction space, decompose the actual Jacobian matrix image into its full independent-column variation subspaces plus a measured coupled remainder. Ordinary linear/partition matroid intersection then acquires the maximum attainable Jacobian rank with exact actual control preimages. This is an algorithmic acquisition of the full-rank-fiber condition, not a claim that arbitrary SAT admits it.

## 1. Actual quadratic chart and its affine fibers

Let \(P:\mathbb F_2^d\to\mathbb F_2^m\) be a verified ACTUAL quadratic Boolean profile map, with each coordinate a degree-at-most-two squarefree polynomial. Its specified target profile is b (often 0). The original physical problem on this chart is to find P(t)=b with the given actual backfill. The chart must contain the original required target or be otherwise verified target-complete for any negative physical claim. No arbitrary source formula is presumed to have such a chart.

For each actual polynomial define its alternating bilinear polarization
\[
 B_i(u,v)=P_i(u+v)+P_i(u)+P_i(v)+P_i(0).
\]
Let S be a common totally isotropic space, so every B_i vanishes on S×S, with basis \(s_1,\ldots,s_p\) and any chosen linear complement U. C4's Gaussian greedy acquisition supplies one such S without a generic dimension guarantee, or a supplied semantic S is mechanically verified by its actual basis and all B_i. Write t=a+S y with a∈U and y∈GF2^p. Polar vanishing gives the exact restriction
\[
 P(a+S y)=P(a)+J(a)y,\qquad
 J(a)_{ij}=P_i(a+s_j)+P_i(a).
\]
In particular J is an affine matrix pencil in the actual control coordinates a:
\[
 J(a)=J_0+\mathcal M(a),\qquad J_0=J(0),\qquad
 \mathcal M(a)_{ij}=B_i(a,s_j).
\]
All these entries and the linear map \(\mathcal M:U\to\mathbb F_2^{m\times p}\) are actually computed by Gaussian/polynomial coefficient operations, not assumed independent. A full row rank J(a) is sufficient for real backfill of ANY specified profile b, since the actual exact equations reduce to \(J(a)y=b-P(a)\). The RHS may depend arbitrarily on a; full rank handles it. Rank-deficient fibers can still be consistent, as C4 already emphasized.

The present question is mechanical acquisition of a control a that has as high Jacobian rank as possible, not assumed high rank of a random matrix.

## 2. Actual independent-column variation spaces, with coupled-image residual

Compute the actual image vector space
\[
 V=\operatorname{im}\mathcal M\subseteq\mathbb F_2^{m\times p}
\]
by Gaussian elimination on the coefficient matrices of actual control coordinates. Store actual control preimages of a basis, giving a linear right inverse on V. For each column j define
\[
 V_j=V\cap\{X:X_{:\ell}=0\text{ for all }\ell\ne j\}.
\]
Each V_j is mechanically computed by Gaussian constraints on the actual image basis. As matrices in V_j have disjoint column supports, their sum is a direct sum
\[
 V_{\rm ind}=\bigoplus_{j=1}^p V_j.
\]
Choose a complement \(V_{\rm c}\) of \(V_{\rm ind}\) inside V by extending actual bases, and put
\[
 h=\dim V_{\rm c}=\dim V-\sum_j\dim V_j .
\]
This is a measured coupled Jacobian-IMAGE rank; it is not necessarily the dimension of the original control parameter space. In particular controls in \(\ker\mathcal M\) do not inflate h. Every actual matrix variation has a unique decomposition \(C+\sum_j X_j\) for C∈V_c, X_j∈V_j.

The key exactness is that ALL independent column choices in this decomposition are genuinely simultaneously realizable by an actual control a. For each C,X_j take their stored actual control preimages and sum them; its image is exactly C+sum X_j. There is no disjointness assumption on the supports of those preimages in the original control coordinates. Independence is certified in the linear image subspaces, so the chosen controls combine by linearity even if their original coordinates overlap. Conversely every real control produces exactly one such decomposition of its image. This is stronger than requiring the original control variables themselves to be partitioned into column-specific blocks.

The value h depends on the actual chosen isotropic column basis and row coordinate presentation (a row-basis change preserves support by columns, but a column-basis change can alter the decomposition). This proof does not claim to minimize it over all isotropic spaces/bases, or infer it from minimum rank of the polar forms. The measured h for a chosen verified chart is enough.

## 3. Exact maximum rank in each independent-column coset by matroid intersection

Enumerate all \(2^h\) actual C∈V_c, storing a control preimage per C by the linear right inverse. For fixed C the jth actual column options are precisely the affine set
\[
 \mathcal A_j(C)=(J_0+C)_{:j}+(V_j)_{:j}
 \subseteq\mathbb F_2^m .
\]
If v_{j,1},...,v_{j,r_j} is a basis of \((V_j)_{:j}\), form the following list of actual feasible option vectors for that column:
\[
 c_j=(J_0+C)_{:j},\quad c_j+v_{j,1},\ldots,c_j+v_{j,r_j}.
\]
They are all genuine affine options with explicit actual control preimages; their LINEAR span equals the linear span of all \(\mathcal A_j(C)\). Indeed their pair differences with c_j recover the basis v, and all listed vectors already belong to the affine option set.

Make a disjoint labeled ground set of all these listed column options. Distinguish the same vector in different columns as different labeled ground elements. Put on it the actual linear vector matroid over GF2 of its option vectors, and the partition matroid allowing at most one option with each column label j. Ordinary polynomial-time linear/partition matroid intersection gives an actual largest common independent set. Its size r_C equals the maximum rank of ANY complete actual matrix with columns chosen from the full affine option sets \(\mathcal A_j(C)\).

Proof of the nontrivial converse: suppose some actual matrix using arbitrary affine options has rank r. Choose r of its independent columns and a nonzero r by r row minor. Each chosen option belongs to the span of its small listed options. Expand that nonzero determinant multilinearly in these r linear combinations. At least one term in the expansion is nonzero, because their sum is nonzero over GF2; this term chooses one actual LISTED option from each of these r distinct columns. Thus the ground lists admit r independent representatives. The other direction holds immediately, since each listed option is an actual feasible column and all choices across columns can be combined. If fewer than r columns total or repeated vectors occur, ordinary matroid independence and partition conditions handle them exactly. Zero options are simply loops in the linear matroid.

The selected independent options give an actual maximizing variation: use their listed column variations, take the zero variation in each unselected column, and sum their stored actual control preimages with that of C. This constructs a real a with rank J(a) at least r_C, and by maximality exactly r_C. Taking the largest r_C over the enumerated C cosets gives the true maximum attainable rank of J(a) over ALL controls in U, together with an actual attaining control.

All per-coset work is polynomial in actual chart size: each of p column lists has at most m+1 entries, rank independence by Gaussian, partition independence by column labels, and standard Edmonds matroid intersection uses these polynomial oracles. The total exact rank acquisition costs
\[
 2^h\operatorname{poly}(\mathrm{input}).
\]
In particular for h=0 or h=O(log input) it is deterministic polynomial, and h=O(log² input) gives strict deterministic quasipolynomial. This is an algorithm for the real maximum affine-fiber Jacobian rank, not just a sufficient random full rank test. If it reaches m, the actual profile P(a+S y)=b is solved exactly by Gaussian with the acquired control and every specified b, then the original physical chart backfill is verified. If it does not reach m, this is an EXACT proof that no full-row-rank fiber exists for this fixed S, but NOT a proof that the required profile b has no preimage; a rank-deficient fiber may be consistent.

This exact independent-column acquisition genuinely handles high output rank m. There is no generic measured bound on h or claim that every quadratic system has a large common isotropic S or a surjective fiber.

## 4. Optional exact rank-deficient fixed-J preimage backend

The C4 affine-fiber algorithm tests consistency even for rank-deficient J. Here an acquired matrix J of rank r provides a larger exact subproblem than one chosen control a. All controls producing THAT SAME actual matrix form a verified affine preimage
\[
 \mathcal A(J)=a_0+\ker\mathcal M
\]
inside U. Rather than retain only a_0, keep the entire preimage. Let \(\lambda_1,\ldots,\lambda_{m-r}\) be a basis of the left kernel of this fixed J. The required profile is attained in the family of S-fibers over these controls exactly when there exists \(a\in\mathcal A(J)\) satisfying
\[
 \lambda_i^\top(b-P(a))=0,\quad i=1,\ldots,m-r.
\]
Necessity and sufficiency are ordinary Gaussian column-space membership. These are exactly m-r actual quadratic Boolean equations after affine parameterizing \(\mathcal A(J)\); no approximation or assertion that the RHS is constant. Solve them by the earlier exact low-number quadratic Walsh-count backend, with complexity \(2^{m-r}\operatorname{poly}\). In brief, use the identity for the number of common zeros as \(2^{-(m-r)}\) times the sum over all GF2 combinations of the corresponding signed quadratic Gauss sums on the free control parameters. Each Gauss sum is polynomial: eliminate a nonzero cross term xy by writing the quadratic as \(xy+xL(z)+yM(z)+Q(z)\); sum over x,y to obtain \(2(-1)^{L(z)M(z)+Q(z)}\), still degree at most two; repeat, then evaluate the remaining affine sum. Exact counts permit greedy pinning of the actual free parameters to a surviving preimage. Finally solve J y=b-P(a) and verify full physical backfill.

Thus one acquired high-rank Jacobian can be used beyond a single random affine fiber when its entire actual preimage is searched via a small residual obstruction rank. If this exact fixed-J preimage problem fails, it excludes only that J. Even a maximum-rank J may be infeasible for b while some different, lower-rank J is feasible. No generic completeness claim for this optional rank-deficient fallback is made. The all-rank maximum certificate of Section 3 is independent of it.

## 5. Strict actual connected D4 physical source control, exponentially rare random isotropic fibers

For a simple genuine control use the exact physical D4 group-factor compiler of C4 (same actual categorical eight-state alphabet, ordered multiplication and equality occurrence packets, bounded occurrence proper OR3 encoding). It is deliberately an easy structured source, not a new hardness fixture or a claim that all factor recognition is hard.

Take m>=1 pairs of generator groups A_i,B_i, with A_i in the rotation axis {1,r,r²,r³} and B_i in the second axis {1,r²,s,r²s} of D4. The actual quotient coordinates of these two groups are respectively (a_i,0) and (0,s_i), with central bits free. Use a SINGLE shared identity group I, pinned to 1, and distinct inverse variables U_i,V_i imposing the actual ordered factors \(A_i U_i=I\), \(B_i V_i=I\). Use three distinct new groups T_i,R_i,C_i with actual ordered products
\[
 T_i=A_i B_i,\qquad R_i=T_i U_i,\qquad C_i=R_i V_i .
\]
Pin each C_i to r². Every input and output within a factor is a distinct semantic variable. The actual D4 commutator formula in C4's verified section \(r^{x+2z}s^y\) gives
\[
 C_i=[A_i,B_i]=r^{2a_i s_i}.
\]
Equivalently the exact actual quotient and center elimination (first I's singleton, then each inverse center and each fresh product center with unit coefficient) leaves precisely the m independent obstruction equations
\[
 a_i s_i=1\quad(i=1,\ldots,m).
\]
There are no additional generator quotient constraints: all product/inverse quotient values are determined, and C_i's quotient is identically zero as required by its singleton. Every solution of the displayed equations extends by exact actual group operations for all arbitrary generator center bits. Conversely the true group equations and pins force them. The verified quotient chart therefore has dimension 2m and obstruction polynomial rank m; its only satisfying QUOTIENT word is all a_i=s_i=1. This is not a hidden target supplied to the rank acquisition algorithm.

For each i the actual polar form is
\[
 B_i((a,s),(a',s'))=a_i s_i'+a_i' s_i .
\]
The real chart subspace S on the s coordinates is common isotropic and has dimension m. In fact any common isotropic subspace has dimension at most m: projection to each independent two-dimensional coordinate pair is isotropic for its rank-two alternating form, hence dimension at most one; the total projection into these disjoint coordinate pairs is injective. Any maximal such subspace has dimension exactly m, since a smaller subspace can be extended inside the direct product of its projected lines (choose a line for a zero projection). With only one valid quotient word, any uniform random parallel-fiber sampler for such a maximal S has exactly one consistent fiber out of \(2^m\). This is the precise exponential rarity for the earlier random affine-fiber backend, not a solver lower bound.

Choose the verified natural S of pure s directions, using actual semantic generator quotient coordinate labels (no blind S-basis optimization claim). Its actual pencil is
\[
 J(a)=\operatorname{diag}(a_1,\ldots,a_m).
\]
The actual image variation space is the direct sum of its m independent diagonal column spaces, so the measured h is zero. The column option bank is {0,e_j} for each j. Linear/partition matroid intersection acquires m independent columns, with actual control preimage a=all ones. Gaussian then solves the requested profile all ones for s. Thus the new deterministic method succeeds on the exact chart in polynomial work although random affine fiber selection is exponentially unlikely even for ANY maximal isotropic direction space. The source is also easy by its explicit semantic independent-product structure; this control demonstrates a distinct acquisition guarantee, not hardness.

### 5.1. Actual connected bounded-occurrence proper OR3 physical realization and counts

For clarity the control is physically realizable with the actual categorical compiler already verified by C4, not only an abstract polynomial map. Each semantic relation in the preceding construction is a genuine ordered D4 Latin multiplication factor or an actual axis/singleton restriction. The shared I makes the entire semantic incidence connected via the inverse factors, with all forward product chains attached.

There are M=5m multiplication factors and G=7m+1 actual semantic group variables (A_i,B_i,U_i,V_i,T_i,R_i,C_i and the shared I). There are 2m axis unary factors and m+1 singleton factors. Create one separate physical categorical occurrence packet per actual factor incidence and join all packets of each semantic group into an equality path of its actual eight-state equality relations. Thus K=3M+2m+(m+1)=18m+1 occurrence packets and K-G=11m equality wires, each packet used in one original factor and at most two equality factors. This bounded occurrence fanout also handles the shared identity group regardless of m.

Use C4's explicitly verified actual encoding: each eight-state onehot packet has 41 Boolean variables and 62 proper OR3 rows (OR8 chain and every at-most-one pair with private helper); each true multiplication has 448 forbidden triple rows; each equality has 112 rows and 56 private helpers from its forbidden unequal category pairs; each axis restriction has 16 rows and 8 private helpers, each singleton restriction 28 rows and 14 private helpers. These are the same real truth-table factors, not a change of semantics. All physical port packets have distinct variable IDs and all private helpers fresh. Hence the full actual counts are
\[
 \begin{split}
 n_{\rm Bool}&=41K+56(K-G)+8(2m)+14(m+1)=1384m+55,\\
 m_{\rm OR3}&=62K+112(K-G)+448M+16(2m)+28(m+1)=4648m+90 .
 \end{split}
\]
Every actual indicator occurs at most \(15+56+2\cdot14=99\) times, every private helper at most four; every actual row is proper and distinct by factor packet/tuple/helper IDs. Physical incidence is connected because the semantic graph is connected, each occurrence packet and each equality encoding joins its actual semantic incidences, and every helper lies on its local encoding. The actual group truth and onehot/equality backfills extend the constructed quotient solution to all counted physical Boolean rows, which are independently verifiable from their actual signs. This is NOT exact5 and has no claimed growing girth. The dependency on m is linear physical size. No raw stock was rerun and no unverified general parser is assumed.

## Scope

The new theorem acquires full-row-rank affine fibers (or exact maximum Jacobian rank) on a verified nonlinear semantic chart using actual matrix-image decomposition and standard matroid intersection, rather than a probability assertion about random controls. This is distinct from C4's underlying common-isotropic theorem, its random fiber/character-sum methods and its group compiler, all credited. The measured coupled IMAGE rank h may remain large, S may be small or poorly chosen, or fullrank may not be possible. No generic small h, universal semantic recognition or general source NP/QP/BPP result is claimed.

Independent checks: NAV reviewed Sections 1–4 and reports PASS for the actual affine restriction, disjoint-column image decomposition with actual common preimage, determinant multilinearity of the actual affine-option lists, exact linear/partition maximum rank acquisition, and fixed-J quadratic preimage count/backfill. C4 independently confirms the column acquisition is distinct from the earlier random/isotropic theorem and verifies all physical D4 control counts, shared-identity clone connectivity and maximal isotropic dimension/rare-fiber reasoning in Section 5. No raw rerun.
