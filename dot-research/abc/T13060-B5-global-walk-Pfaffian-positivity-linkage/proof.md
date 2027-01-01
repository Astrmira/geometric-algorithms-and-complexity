# General B5 signed boundary walk-Pfaffians: exact positive numeric response and physical linkage support

**Status: PROVED for arbitrary finite actual productive no-self plane signed matched-pole networks, all even old subsets and all positive convergent comparison weights.** The full independent-multivariate coefficientwise nonnegativity conjecture remains **OPEN**. In particular pointwise small-positive real nonnegativity is not presented as formal coefficient positivity. This packet resolves the entire actual linkage-support part of the earlier arbitrary-complex-SCC conjecture, not just one witness class. It concerns only the ordinary B5 fixed-circle model; no B2, manual, or universal complexity-class problem.

## 1. Statement and scope

Use the actual planar comparison/matching graph and paired literal arcs \(a\to b^*\), \(b\to a^*\) with independent weights \(w_e\) described in the earlier B5 Schur response and SCC tensor packet. Old terminals are distinct circular boundary vertices and cannot be transit. No-self means no old input reaches its own output mate. Productive means every retained hidden literal lies on an old-to-old walk; remove nonproductive hidden banks/comparisons first, which changes neither boundary walks nor alternating linkage. A bank-disjoint linkage of an even old set \(S\) is a family of simple actual alternating paths with endpoints exactly \(S\), with no shared hidden bank. Let \(R_{ij}\) sum all finite literal old-\(i\) to old-\(j^*\) walk monomials, symmetric by mate reversal; \(F_S=\operatorname{Pf}\) of the skew matrix with above-diagonal entries \(R_{ij}\) in prescribed circular order.

A positive comparison assignment is called convergent when the nonnegative literal adjacency matrix on hidden states has spectral radius below one. Equivalently it suffices that every hidden SCC has spectral radius below one; inter-SCC arcs are a block upper-triangular part and do not affect this condition. This includes a whole open positive neighborhood of zero, and guarantees all literal walk sums finite. We need no uniform bound on a particular graph's positive weights beyond this convergence condition.

**Theorem A (all actual signed graphs).** For every convergent strictly positive assignment and every even \(S\),
\[
    F_S\ge 0,\qquad
    F_S>0
    \quad\Longleftrightarrow\quad
    S\text{ has an actual bank-disjoint linkage}.
\]
Consequently \(F_S\), as a rational function of the original independent comparison weights or its complete formal power series at zero, is identically zero exactly when there is no such linkage. This strengthens a generic-nonzero or truncated-series statement to an exact all-parameter positivity/support theorem. It does not assert that a nonzero formal \(F_S\) has only nonnegative coefficients.

**Theorem B (pure circular local problem).** In a directed plane graph with distinct input/output boundary ports, no boundary transit, and nonnegative weighted walks that converge, give the symmetric boundary matrix the finite unsigned input-to-output walk sums, zero for same-role pairs, and cyclic above-diagonal skew signs. All its even Pfaffians are nonnegative numerically. In the actual matched-pole/bimodal subclass, a positive convergent assignment gives strict positivity exactly for physical bank-disjoint linkages. In the pure one-SCC case, which is the outstanding local model from the tensor packet, the unsigned circular response lies in the same totally nonnegative Grassmannian positroid as the ordinary dimer boundary response from that same physical graph.

The proof first proves numeric nonnegativity using a genuine annular directed regularization and Pfaffian condensation, then obtains exact support from cyclic interval ranks and the published positroid theorem. This does not require a positive reweighting of every internal comparison to make the response itself a dimer response; generic Jacobian rank equivalence on the same graph is not claimed here.

## 2. Separated circular minors (published loop-erased determinant result)

For a pure directed graph on a disk, label the two classes of boundary terminals inputs \(A\) and outputs \(B\). A selected balanced set \(T\subseteq A\cup B\), with \(r\) inputs and \(r\) outputs, is **separated** if after rotating its own circular order it is
\[
  a_1,\ldots,a_r,b_r,\ldots,b_1
\]
with all \(a_i\) inputs and all \(b_i\) outputs. In this order the noncrossing matching from inputs to outputs is uniquely \(a_i\)--\(b_i\).

For this separated set, its cyclic skew Pfaffian is exactly
\[
 F_T=\det \big(R_{a_i b_j}\big)_{1\le i,j\le r}.
\]
Indeed terms in both sums are the input/output bijections; same-role matrix entries vanish, and the Pfaffian sign of a pairing is its chord crossing parity, which in this reversed output order is the permutation inversion parity. The noncrossing pairing has sign +. This works also for a wrap across the chosen original boundary label cut (crossing parity invariant under cyclic rotation).

We use Fomin's ordinary loop-erased determinant theorem, not the winding-signed cyclic measurement of Postnikov. Specifically, S. Fomin, *Loop-erased walks and total positivity*, arXiv:math/0004083, Theorems 6.1 and 6.4 in the preprint [https://arxiv.org/pdf/math/0004083]. Theorem 6.1 gives the determinant as the signed sum over endpoint permutations and ordered finite walk families in which each later walk avoids the chronological loop erasure of every earlier one. Under the separated planar endpoint condition every wrong permutation contains a pair of alternating-endpoint paths, which cannot have disjoint loop erasures by Jordan separation. Therefore only the identity permutation in the order above survives. The signed determinant becomes a sum of nonnegative walk monomials. A surviving family has pairwise vertex-disjoint simple loop-erased paths, because each later walk (hence its own loop erasure) avoids each earlier loop erasure. Conversely any vertex-disjoint simple path family with the separated endpoints survives, with strictly positive weight at a strictly positive assignment. Thus for all separated sets the determinant is nonnegative and, with strictly positive weights,
\[
  F_T>0\quad\Longleftrightarrow\quad
    \text{a vertex-disjoint directed path family exists}.
  \tag{2.1}
\]
Theorem 6.4 is the planar specialized version. This includes zero-length *internal* state transfer: the actual distinct boundary port stubs make the full input-boundary to output-boundary path nonempty. Port stubs can be given weight 1; they never create cycles and simply multiply a marked endpoint's response. Unselected old ports have degree one and no transit, so the theorem applies to every selected set. Positivity and equality are used only in the convergent region, where the nonnegative path sums and products are well-defined.

In the physical matched-pole model one can contract the private matching edges and use the chosen pure literal orientation. Its contracted directed graph is plane, and its vertex-disjoint paths expand to bank-disjoint alternating paths, and vice versa. Thus (2.1) gives exactly separated support in the actual geometry, not a merely abstract graph of reachable pairs.

## 3. Pfaffian condensation: strict separated positivity forces full strict positivity

For a skew matrix and four distinct labels \(a,b,c,d\) in cyclic order within an even subset \(S\), the ordinary Pfaffian Desnanot--Jacobi identity is
\[
\begin{aligned}
F_S F_{S\setminus\{a,b,c,d\}}
={}&F_{S\setminus\{a,b\}}F_{S\setminus\{c,d\}}\\
 &-F_{S\setminus\{a,c\}}F_{S\setminus\{b,d\}}\\
 &+F_{S\setminus\{a,d\}}F_{S\setminus\{b,c\}}.
\end{aligned}
\tag{3.1}
\]
Using cyclic skewification poses no extra sign: every displayed Pfaffian is a signed endpoint-pairing sum with sign determined by circular crossings, so cyclically rotating the complete set and then restricting retains the same scalar. The identity is the usual Pfaffian version in increasing order; it can also be derived by Pfaffian expansion or the inverse minor identity and polynomial continuation. As usual \(F_\emptyset=1\).

If \(S\) is balanced but not separated, its binary circular input/output word has at least two runs of each role, so select four endpoints with roles input, output, input, output in circular order. In (3.1) the two factors of the middle term remove two endpoints of the same role, respectively. Each remaining marked set is unbalanced, so its Pfaffian is identically zero (the only possibly nonzero entries join different roles). We obtain the **positive product identity**
\[
 F_S F_{S\setminus\{a,b,c,d\}}=
 F_{S\setminus\{a,b\}}F_{S\setminus\{c,d\}}+
 F_{S\setminus\{a,d\}}F_{S\setminus\{b,c\}}.
 \tag{3.2}
\]
If every nonempty separated balanced principal Pfaffian of a numeric matrix is strictly positive, induction on the size of a balanced set now proves all of its balanced principal Pfaffians strictly positive: separated sets are the hypothesis; otherwise all the smaller balanced factors on the right and the denominator on the left are strictly positive or the empty factor 1. Unbalanced sets are zero without induction. No division by a vanishing number occurs in this strict version.

We will realize this strict regime geometrically by a vanishing positive augmentation; cannot simply divide (3.2) when the original graph has zero minors. Moreover (3.2), although with plus on the right, is **not** a proof of coefficientwise positivity of its quotient as a formal series. The divisor may have zero constant or a nonnegative series with an inverse of mixed signs. Only numeric use of (3.2) is made below.

## 4. Actual annulus regularization

Embed the original pure directed graph in a closed inner disk, with all \(n=|A|+|B|\) distinct ordered boundary ports. Add a surrounding annulus with the same circular order on a new outer boundary. At each original port continue a narrow radial directed channel to its corresponding new outer port, inward for inputs and outward for outputs. The former boundary port is now an ordinary directed degree-two transit vertex (with exactly the old connection and the extra radial stub). All old directed graph arcs and weights remain unchanged. Each radial connection has weight 1 in the auxiliary graph.

Choose \(L=\min(|A|,|B|)\ge1\) concentric rings strictly in this annulus, each directed clockwise. Replace each geometric intersection of a ring and a radial channel by a common directed graph vertex, splitting both directions at that vertex; distinct rings and distinct channels otherwise do not meet. Give each comparison arc along every ring weight \(\epsilon>0\), independent or common, and keep radial comparisons at weight 1. This is a finite planar directed graph. If the original graph is in the actual matched-pole class, this augmentation can also be made in that very class: at a radial/ring crossing the four geometric arms alternate radial and tangential, with one input and one output in each opposite pair. The two input arms are therefore consecutive in cyclic order, and the two output arms consecutive. Split them into the two poles of a hidden matching bank (incoming comparisons at the incoming pole, outgoing at its mate), connect the poles by the matching edge inside a small crossing disk. This produces exactly the directed crossing vertex in the chosen reference literal orientation and its mate reversal in the opposite orientation, with no graph crossings. Former port transition and radial subdivision vertices have one input and one output and admit the same split. Joins at the old inner boundary use the original exterior sector, so all existing physical rotations can be retained. The expanded graph has the two independent mate orientations, input-to-output only in the reference orientation; original same-role ports remain unable to communicate, and any old self is impossible. This is strictly a pure auxiliary network, not an attempt to globally lift a nonbipartite demand graph.

If one of the original input/output sets is empty, all nonempty selected balanced sets are absent and the assertion trivial, so no annulus is needed.

### 4.1 All separated subsets have simultaneous network support

The same fixed annulus with \(L\) rings supports **every** separated balanced selected subset \(T\) (with different route choices allowed per subset). Write \(T\) in circular order \(a_1,\ldots,a_r,b_r,\ldots,b_1\). Its unique noncrossing pairing \(a_i\to b_i\) is nested along clockwise intervals, the \(i=1\) interval outermost (contains all the others in its clockwise arc), then \(i=2\), etc. Assign the outermost interval the deepest selected ring (the one closest to the inner disk), the next interval a shallower ring, continuing until the innermost interval uses the outermost ring among these \(r\) rings. There are enough rings because \(r\le L\). Route from \(a_i\)'s new outer port inward along its own radial channel to its assigned ring, then clockwise around exactly the interval \(a_i\to b_i\), then outward along \(b_i\)'s radial channel to that new outer port. No original core arcs are used.

For any nested pair of these routes, the one with containing interval is on the deeper ring. Its two radial channels are at endpoint positions outside the contained interval, so they do not intersect the contained route's shallower circular segment. The contained route's two radial segments stop at its shallower ring and never meet the containing route's deeper circular segment. Distinct selected endpoints have disjoint radial channels, and circular segments on different rings disjoint. Thus all routes are vertex-disjoint after introducing crossing vertices, and bank-disjoint after actual physical splitting. This argument also handles arbitrary unselected terminal positions and wrap across the initial boundary cut, by rotating \(T\) to its separated cyclic order. It proves strict separated support **all subsets in one fixed augmented network**, not merely the ability to draw a new gadget for a single subset.

### 4.2 Convergence and exact limiting response

Fix any original convergent strictly positive assignment. In the augmented graph at \(\epsilon=0\), the ring arcs have zero weight and can be omitted. The directed radial chains lead inward only from inputs to old inner input ports, or outward only from old inner output ports to new outer outputs. There is no directed cycle through these chains leaving and reentering the core. Other boundary old vertices are not transit. Therefore the hidden adjacency at zero can be ordered block triangular with the original hidden matrix and additional acyclic radial/port-chain blocks. Its spectral radius is the original hidden radius or zero, thus below one. By continuity of the spectral radius of a finite matrix, convergence holds for all sufficiently small positive \(\epsilon\). The finite inverses \((I-A_\epsilon)^{-1}\) and every boundary pair response then vary continuously (indeed analytically) near zero; the entries at zero exactly equal the original pair response because each original old-to-old directed walk lifts uniquely by its two fixed unit-weight radial chains, and there are no other nonzero walks at zero. Zero-length former port visits do not create additional options. This checks both continuity and exact normalization, rather than approximating by an unrelated network. The same reasoning applies in the expanded pure matched-pole orientation, the mate copies being reversals.

For each such positive \(\epsilon\), every separated balanced set of the outer ports has strictly positive Pfaffian by (2.1) and the explicit nested disjoint paths. By Section 3 all balanced Pfaffians of this augmented actual response are strictly positive. Let \(\epsilon\downarrow0\). Each Pfaffian is a polynomial in the pair-response entries, whose limit is the original response; hence every original even Pfaffian is numerically nonnegative. This proves the first part of Theorem B for any pure directed planar graph, including every pure local orbit. No statement of strict positivity at a vanishing original minor is inferred by this limit. That requires the next step.

## 5. Exact support from cyclic interval ranks in a positive Grassmann chart

Work now in any pure actual matched-pole network with input ports \(I\), output ports \(I^c\), and positive convergent weights. Let \(k=|I|\) and \(n=|I|+|I^c|\). Use the standard exchange chart of \(k\times n\) real columns indexed by the circular boundary order, with rows indexed by inputs in their linear order. For the response \(R\) set the input column at \(i\in I\) to the corresponding unit column. For output \(j\in I^c\), set its entry in input row \(i\) to
\[
  B_{ij}=(-1)^{\,\#\{a\in I:\min(i,j)<a<\max(i,j)\}} R_{ij}.
  \tag{5.1}
\]
For any basis-size column subset \(J\), its maximal minor is exactly
\[
 \Delta_J([I\mid B])=F_{I\triangle J}.
 \tag{5.2}
\]
Here the notation denotes the identity at the input columns, in their actual positions (not concatenating after reordering the boundary). The proof of the sign is elementary. Expand the determinant for \(J\) along the unchanged identity columns: each remaining term pairs the removed input rows \(I\setminus J\) with the inserted outputs \(J\setminus I\). The determinant's permutation sign counts inversions among the source row labels when assigned to the selected columns in boundary order. For an unchanged input \(c\) and changed pair \(i\to j\), the inversion is exactly whether \(c\) is strictly between \(i,j\), and cancels its occurrence in the exponent in (5.1). For two changed pairs \(i\to j\), \(i'\to j'\), assume \(i<i'\). Their inversion contribution is \([j>j']\). Their two extra exponent indicators are \([j>i']\) and \([j'<i]\). The XOR \([j>j']\oplus[j>i']\oplus[j'<i]\) is exactly whether precisely one of \(i',j'\) lies in the open ordinary interval between \(i,j\): when \(j>i\), membership of \(j'\) is \([j'<j]\oplus[j'<i]\), and when \(j<i\) the same XOR holds and \([j>i']=0\). Thus this is chord alternation parity in both orders. Unchanged/unchanged has no sign. Hence the total term sign is the chord crossing parity, exactly the skew Pfaffian sign. The empty exchange is 1. Equation (5.2) also handles the arbitrary original choice of linear cut of the circle; the sign of each resulting scalar is from crossing parity so wrap subsets retain the same identity. Since all \(F\)'s are numerically nonnegative by the annulus argument, this chart is a rank-\(k\) totally nonnegative Grassmann point.

### 5.1 Ordinary matching comparison chart

Let \(Z_T\) be the ordinary positive weighted perfect matching partition of the actual local physical graph consisting of all hidden poles plus exactly marked boundary ports \(T\). Private matching edges weight1, comparison edges may be any strictly positive numbers (they can equal the positive walk assignment, with port stubs weight1). Let \(D_{ij}=Z_{\{i,j\}}/Z_\emptyset\). The standard planar matching boundary Pfaffian identity (proved by actual alternating matching superposition in the previous B5 cactus packet) gives
\[
  \operatorname{Pf}(D_T)=Z_T/Z_\emptyset.
  \tag{5.3}
\]
For completeness: superpose matchings in \(Z_T Z_\emptyset\) and a product \(Z_{\{t_1,t_j\}}Z_{T\setminus\{t_1,t_j\}}\), color the two matchings. The uncolored superposition has vertex-disjoint alternating cycles, and noncrossing paths pairing every boundary vertex of \(T\). If all path endpoints have matching colors, only the partner \(t_j\) of \(t_1\), with even position \(j\), contributes to the right alternating sum, matching the left coloring count. If exactly two paths have unlike colors, one containing \(t_1\), the second path's two choices of red endpoint have opposite parity by noncrossing and cancel. Other unlike-color counts give no allowed colorings. Cycle/double-edge multiplicities common. This gives \(Z_T Z_\emptyset=\sum_{j\ge2}(-1)^jZ_{\{t_1,t_j\}}Z_{T\setminus\{t_1,t_j\}}\), the Pfaffian recurrence after normalization. All signs and support use the actual plane graph.

The matching partition is zero unless \(T\) has physical bank-disjoint alternating linkage: alternating paths of the symmetric difference with the fixed hidden matching give exactly such linkage. Conversely take any such paths and retain the fixed matching on every remaining bank. At positive weights this gives \(Z_T>0\) iff feasible. In a pure graph \(D_{ij}=0\) for same-role pairs, because every such path would give disallowed same-role directed reach. Thus the same signed chart (5.1), using \(D\), is a second rank-\(k\) totally nonnegative Grassmann point. Its exact minor support is the ordinary actual linkage signature by (5.2),(5.3). There is no assumption of matching pair response equaling the original unsigned walk pair response; only their positroid support will match.

### 5.2 Equality of every cyclic interval rank

Fix any cyclic interval \(K\) of the \(n\) boundary labels, including wrapping intervals. Identity columns at inputs \(I\cap K\) are independent; quotient their span by simply deleting those coordinate rows. Therefore
\[
 \operatorname{rank}([I\mid B]_K)=
    |I\cap K|+\operatorname{rank} B_{I\setminus K,\ I^c\cap K}.
 \tag{5.4}
\]
This is exact linear algebra: the remaining columns of \(K\) are precisely outputs \(I^c\cap K\), and after quotienting the unchanged input coordinates the indicated rectangle is their matrix. It works also for empty/full intervals and wrap, since no statement about leftmost row/column order is used in taking ranks.

Every square minor in this rectangle has its input rows in the complementary cyclic interval (outside \(K\)) and its output columns inside \(K\). Thus the selected opposite-role endpoints are separated in circular order. For the signed exchange chart, the vanishing of its square subdeterminant equals the vanishing of that balanced-set Pfaffian by (5.2), expanding the relevant basis-size minor along its unchanged identity columns (only a determinant sign can differ). More explicitly, if \(K\) wraps the original linear cut, the two endpoint lists can be rotated so inputs come first, outputs last; (5.1) and the identity expansion only change row/column and overall determinant signs, never rank or zero support, while the Pfaffian itself is invariant under rotating its ordered paired set. Hence all such separated minors in the original unsigned chart are nonzero iff the same selected ports have a bank-disjoint linkage, by Fomin's separated theorem (2.1). In the ordinary dimer chart this is the same actual support by (5.3). The two rectangular matrices thus have identical possible nonzero square minor index sets, hence equal ranks. By (5.4) **all their cyclic interval ranks agree**, not just those of the original source prefix or their pair matrices.

We use the precise published positroid classification: Suho Oh, *Positroids and Schubert matroids*, J. Combin. Theory Ser. A 118 (2011), 2426–2435, arXiv:0803.1018, Theorem 6 of the accessible preprint [https://arxiv.org/pdf/0803.1018]. It states that a positroid consists of exactly the bases satisfying the cyclic componentwise Schubert inequalities against the members of its Grassmann necklace, which are its lexicographically minimal bases under each cyclic order. See also the necklace/positroid definitions and Postnikov's Theorem 17.2 in Oh's preprint. We need only its injective consequence: **the cyclic interval ranks determine a positroid**. To see this directly from the theorem, in the cyclic order starting at any label \(a\), the greedy lexicographically minimal basis is obtained by taking precisely the positions where the rank of the prefix \([a,\ldots,b]\) increases. Each prefix is a cyclic interval, so the interval ranks determine this necklace member. Doing it for all \(a\) gives the entire necklace; Oh's characterization determines all bases. This consequence does not hold for arbitrary real matroids merely having the same interval ranks; it is used only after the two charts have been proved totally nonnegative.

The two charts therefore have the very same positroid, meaning exactly the same nonzero maximal minor index sets. Every balanced boundary subset \(T\) is \(I\triangle J\) for a unique basis-size subset \(J\); unbalanced subsets give zero automatically. By (5.2),(5.3) and numerical nonnegativity,
\[
 F_T>0 \ \Longleftrightarrow\ \Delta_{I\triangle T}([I\mid B])\ne0
       \ \Longleftrightarrow\ Z_T>0
       \ \Longleftrightarrow\ \text{actual bank-disjoint linkage}.
\]
This proves the strict assertion of Theorem B, in particular the **nonexistence ⇒ exact zero** direction for all complex SCCs. It is not just a limiting or generic argument, and applies to every convergent strictly positive assignment.

## 6. Return to general signed actual graphs

Use the independently established arbitrary SCC port tensor gluing theorem, packet froze as
`b5-general-scc-tensor-gluing-exact-external-multiaffine-pure-local-reduction` (general physical exterior-port geometry, labelled-occurrence cancellation and actual Boolean matching tensor). For every productive no-self graph it partitions hidden banks into SCC mate orbits, puts all external comparison incidences in their genuine local exterior cyclic port orders, and yields exactly
\[
 F_S = \sum_{\substack{U\subset E_{\rm ext}\\ S(U)=S}}
          \left(\prod_{e\in U}w_e\right)\prod_C \Phi_C(T_C(U)).
 \tag{6.1}
\]
Here \(S(U)=S\) means exactly one selected external comparison incidence at each marked old and none at unmarked olds, and \(T_C(U)\) is the chosen port set in orbit \(C\). Local Pfaffians on odd sets vanish. External edges may be used at most once in (6.1); labelled repeated external ports give adjacent identical skew rows and cancel. No physical orbit can occur twice in an old macro walk or be on an external directed cycle, which is how the tensor's signs and Boolean matching decomposition were proved. In particular local incidence order is actual, not an abstract global coloring.

Each local orbit is precisely a pure planar directed input/output network as in Theorem B, with internal variables and external port stub weights factored out; its internal positive assignments converge because they are diagonal SCC blocks of the original hidden walk matrix. Thus every local factor in (6.1) is numerically nonnegative and strictly positive just when the selected ports admit an actual local bank-disjoint linkage. Every external variable \(w_e\) is positive. The finite global sum is therefore nonnegative, and positive iff some selected external edge set has all local linkage feasible. By the tensor's independently exact Boolean physical matching identity, this is precisely feasibility of an ordinary matching of all actual hidden poles and the marked old terminals, equivalently the desired actual bank-disjoint old linkage. This completes Theorem A including nonbipartite global demand graphs and all possible complex internal SCC structures.

Since a whole open region of sufficiently small positive independent comparison assignments is convergent, the rational \(F_S\) vanishes identically iff it vanishes there. Its formal expansion at zero is uniquely that same rational function's expansion (all literal walk arcs of positive degree). Hence an infeasible linkage subset has its **entire formal Pfaffian identically zero**, whereas a feasible one is strictly positive at every convergent positive assignment and so nonzero rationally. This is exact support, not coefficientwise positivity for the feasible case. The remaining conjecture of nonnegative independent-multivariate coefficients on the nonzero feasible Pfaffians is explicitly left open.

## 7. Exact independent controls

Replay uses actual productive stocks with both genuinely complex cyclic SCCs and nonpure global glued demand graphs, extracts physical orbit exterior port rotations, and evaluates **numeric signs over rational comparison assignments**, not mod-prime sign representatives. It uses fraction-free integer adjugate/inversion of the full literal matrix with a common positive denominator, checking every division exact, positive determinant and nonnegative adjugate; the latter together with invertibility certifies convergence for the tested nonnegative adjacency (the inverse applied to the all-ones vector gives a strictly positive vector \(h\) with \(Ah<h\)). It evaluates each global even Pfaffian numerator exactly as BigInt and compares its sign and zero/nonzero to an independent actual ordinary-perfect-matching existence oracle for all old subsets.

For each retained pure orbit the runner independently constructs the genuine standard exchange chart, checks every basis-size signed determinant equals the corresponding even Pfaffian after the precise common-denominator powers, compares all supports to actual matching feasibility, computes every cyclic interval's rank by integer elimination and the separate identity-column rank formula, compares ranks to actual matching basis ranks, reconstructs each greedy necklace, and checks the Oh inequalities against every actual basis. The greedy rank check is direct, not a lookup of the response Pf result.

A separate actual annulus generator preserves the original physical rotations, splits former boundary port and every ring/radial crossing into a private matched bank with exactly two adjacent incoming and two outgoing incidences, independently audits rotation dart counts/Euler and full pure literal reach, verifies every separated subset's explicit nested paths are valid literal sequences and share no actual bank, and checks the response at \(\epsilon=0\) equals the original exact rational entries (cross multiplying their integer adjugate denominators). For a fixed small positive ring weight it verifies exact strict positivity of every balanced even Pfaffian and exact zero for unbalanced ones. These controls test the simultaneous geometric regularization and its exact zero limit, not just a random numerical positivity sample. Complete counts and stocks are in the native summary.

References invoked: Fomin arXiv:math/0004083, Theorems 6.1 and 6.4 (separated unsigned directed walk determinant and loop-erased paths); Oh arXiv:0803.1018, Theorem 6 in preprint (cyclic Schubert characterization of positroids). Postnikov's Grassmann necklace theorem is as cited within Oh and not confused with Postnikov's winding-signed boundary measurement. The proof uses those actual published statements and the previous B5 physical SCC tensor and elementary boundary matching identity; no attribution of general unsigned interleaved response positivity to those works and no priority claim.
