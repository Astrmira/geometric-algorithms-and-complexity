# B5 cactus SCCs: exact positive dimer response, geometric linkage support and a coefficientwise class

**Status**: theorem with explicit scope, not the general complex-SCC conjecture. All statements concern the ordinary fixed-circle planar signed comparison network with actual disjoint paid matched pairs. They give no bound on the total price of a general demand graph, and do not concern B2 or any universal complexity-class algorithm.

## 1. Model and results

Let the old terminals be on the boundary of an oriented disk in their prescribed cyclic order. Each hidden bank consists of two physical vertices joined by its private matching edge; comparison edges are ordinary undirected embedded edges between physical vertices, never matching edges. Old terminals are not used as transit. Replace a comparison (ab) by implication arcs (a\too b^*) and (b\too a^*): the latter is the mate reversal of the former. At old vertices, the input and output literals are distinguished, with comparison arcs leaving the input or entering the output; there is no old transit. A literal old-to-old walk projects into a comparison/matching walk in the actual disk. Write (w_e>0) for each comparison weight (the two mate arcs have the same variable), and let (R_{ij}) be the sum of all finite literal input-(i) to output-(j) walks, weighted by products of comparison variables with multiplicity. It is a symmetric rational function, interpreted as a formal power series at zero. No-self means there is no old input-to-its-own-output walk. Productive means all retained hidden literals participate in some old-to-old walk. Nonproductive banks/edges can be deleted without changing any of these walks or boundary linkage; all claims below apply to the resulting productive graph.

For an even subset (S) of boundary terminals, let (F_S) be the Pfaffian of the skew matrix with entries (R_{ij}) above the diagonal in the boundary order. A bank-disjoint linkage of (S) consists of simple alternating physical paths with endpoints exactly (S), using every endpoint once and no hidden bank twice across paths. Define the ordinary weighted matching partition (Z_S) on the induced actual graph consisting of all hidden physical vertices plus exactly (S). Matching edges of banks have weight 1. Such a perfect matching differs from the bank matching in bank-disjoint alternating paths and alternating cycles. Thus (Z_S>0) at strictly positive comparison weights iff the linkage exists. This fact does not require purity or a global orientation.

A **directed cactus SCC** here is a hidden literal strongly connected component whose internal arcs form a connected union of simple directed cycles, each arc in exactly one cycle, any two cycles meeting in at most one vertex, with a tree of incident cycle nodes and articulation-vertex nodes. A length-two directed cycle is allowed (two distinct arcs); a singleton with no loop is allowed. We exclude self-loops as in the model (a comparison joining its own matched poles is not a valid additional edge). A literal SCC and its mate occupy the same physical banks with opposite states. No SCC can contain both states of a productive bank, or reach its mate component: from some old input reaching (u), a path (u\too u^*), followed by the reversal of the old-to-(u) prefix, gives self. In particular an old walk visits at most one SCC of each physical orbit and visits it in one contiguous run. All statements use SCC **orbits** counted once.

**Theorem A (all cactus SCCs).** Suppose every hidden nontrivial SCC orbit is a directed cactus. For every sufficiently small positive choice of (w), there is an explicit analytic positive reweighting (\widetilde w) of exactly the same comparison edges (no new graph or boundary terminals), such that
$$
 R_{ij}(w)=Z_{\{i,j\}}(\widetilde w)/Z_\emptyset(\widetilde w).
$$
Consequently, for every even (S),
$$
 F_S(w)=Z_S(\widetilde w)/Z_\emptyset(\widetilde w).
$$
In particular the actual response Pfaffian is nonnegative on a whole small-positive neighborhood, is strictly positive there iff an actual bank-disjoint linkage exists, and is the identically zero rational function otherwise. The change of comparison parameters is analytically invertible near zero; hence the generic real Jacobian rank of the pair-response map equals that of the normalized ordinary matching pair-response map on the same graph. No formal coefficient assertion for general cactus SCCs follows merely from this numeric identity.

**Theorem B (block-two subclass).** In addition suppose each directed cycle block contains at most two distinct articulation states (states common to two or more cycle blocks). Then every coefficient of every (F_S) in the independent original comparison variables is nonnegative. In particular this class includes arbitrary bouquets of directed cycles through one shared state and bidirected-tree SCCs (each block is a length-two directed cycle corresponding to an underlying tree edge). Number/length of blocks, number of external ports, mate orientations, and global nonbipartite demand graph are unrestricted.

A finite truncation is not used for either proof. The accompanying actual-network controls verify the broader numeric identity by exact finite-field arithmetic and check nonnegative finite series separately only for the block-two class.

## 2. Physical outer-port lemma

Contracting a private matching edge changes a visited physical bank into one literal-state visit. For an alternating directed simple cycle (C), the physical expansion is a simple Jordan cycle: all its banks are distinct because the productive SCC cannot contain a mate, every comparison and every matching edge on the cycle is traversed once, and no graph edges cross. Both states of each bank on this cycle lie in the same SCC orbit, in the cycle SCC and its mate, respectively.

Suppose another productive bank strictly inside this physical Jordan cycle were outside this SCC orbit. Choose a productive old-to-old literal walk through that bank. The old endpoints are on the boundary outside the cycle. In the walk's physical projection take the last cycle contact before the chosen interior visit and first contact afterward, treating every crossing bank as a full literal visit (if the first contact is on an entering pole, its output pole mate determines the state after its matching edge). The segment between contacts starts and ends at cycle banks. If the two literal states belong to the same SCC, every intervening state lies in that SCC, contradiction. If they belong to the opposite mate SCCs, there is a path from one SCC to its mate; strong connectivity at the endpoint supplies a path to the mate of the starting state, again forbidden by no-self. Thus **no productive external bank can be strictly inside any directed physical SCC cycle**. An external comparison cannot enter the interior and reach a physical old terminal outside without crossing the Jordan cycle; an external comparison between two banks of this same SCC orbit is either an internal directed comparison (or its reversal), or creates a forbidden path to the mate. In particular external comparisons of a productive orbit cannot use a hidden bounded face lying inside these cycles to leave the orbit.

For a cactus SCC with (h) banks and (c) cycle blocks, the underlying actual physical graph on those banks has (2h) vertices, (h) matching edges and (h+c-1) comparison edges, hence cycle rank (c). Each of the (c) directed alternating physical cycles contains its own comparison edges, disjoint from those of every other block, so the (c) cycle vectors form a basis of its GF(2) cycle space. Every bounded face of this connected plane graph lies inside at least one of those Jordan cycles: winding parity around a point of the face is a linear functional on the cycle space, nonzero on that face's boundary walk (bridges cancel in this cycle vector). Therefore all external productive ports attach on the unbounded face of the orbit subgraph. This is a statement about actual graph faces, not an assumption that the orbit can be embedded anew.

Moreover consider an articulation bank (v). Each incident cycle block has a physical (v^+)-to-(v^-) simple path obtained by removing (v)'s matching edge. These paths are internally disjoint from one another, from the matching edge, and from every other branch of the cactus except at its own descendants: the block incidence tree gives precisely one branch per incident block after deleting (v). In the plane the paths, together with that matching edge, form a collection of internally disjoint parallel arcs between two points. Only the two extreme arcs can lie on the boundary of the unbounded face of this union. Every nonextreme comparison-cycle path is trapped in bounded faces between those extreme arcs; any attached branch can leave those faces only by meeting an extreme arc, which would require another common bank/arc and contradict the block incidence tree and planarity. Thus no productive external port away from (v) occurs in any branch except at most two outermost cycle branches. Equivalently
$$
 \#\{\text{components of the bank graph minus }v
          \text{ having an external port away from }v\}\le2.
$$
If a bank-disjoint path family avoids (v), a path hitting any branch must enter and leave that branch from external ports: it cannot transit (v), nor leave one branch for another internally without (v). Consequently at most two incident branches at an **unvisited** articulation can contain any visited bank, or any cycle touched by visiting one of its banks away from (v). This last observation is used only for Theorem B. A branch may have zero ports; the matching edge itself does not count as an external port.

## 3. Algebra of one SCC orbit

Fix one directed cactus SCC (C), using one of its mate orientations. For cycle block (i) put (W_i=prod_{ein i}w_e). Its cycle conflict graph (B) has one vertex per cycle and an edge when two cycles share an articulation. Thus for articulation (v) the incident cycles (L_v) make a clique; the bipartite incidence of those cliques and their cycle variables is a tree. The graph (B) is a block graph. Write
$$
 D = \sum_{I\text{ independent in }B}(-1)^{|I|}\prod_{i\in I}W_i
    =\det(I-A_C).
$$
The determinant identity follows by permutation expansion: a nonidentity permutation term uses vertex-disjoint directed simple cycles; these are exactly independent cycle blocks, each with a minus sign. If a set (U) of states is removed, the determinant on the induced remainder discards exactly those cycle blocks touching (U); partial remnants of a cycle cannot create another directed cycle. Use notation (D_{B\setminus T}) for the same independent-set polynomial after deleting cycle variables in (T).

The following finite-walk identity is useful in any finite directed graph. Fix a simple directed path (P) from entry (s) to exit (t) of the SCC. Each finite directed walk with chronological loop-erasure (P=(s=v_0,v_1,\dots,v_k=t)) has a unique factorization into a closed walk at (v_j) in the graph with (v_0,\dots,v_{j-1}) deleted, followed by the edge (v_j\to v_{j+1}), for (j<k), and a final closed walk at (t). This is obtained by cutting at the last occurrence of the current vertex, then recursing on the remainder. Conversely these closed walks produce exactly that loop erasure. The closed walk generating function at (v) in a remaining state graph (D') is ((I-A_{D'})^{-1}_{vv}), equal to the ratio of determinants deleting (v) and retaining (v), by Cramer's rule. Multiplying telescopes. Thus the total weight of all walks erasing to (P) is
$$
 w(P)\,\frac{\det(I-A_{C\setminus V(P)})}{\det(I-A_C)}
 =w(P)\frac{D_{B\setminus T_P}}{D},
 \qquad T_P=\{i: V(i)\cap V(P)\ne\emptyset\}.
$$
This includes the path of length zero at one state. It holds as a formal identity and for small real weights. Across SCCs the simple skeleton follows the literal condensation DAG; a productive path cannot visit both orientations of one SCC orbit. Thus the full old pair response is the sum over actual simple alternating skeleton paths, each weighted by its comparison monomial and this determinant factor for every visited SCC. A path's physical projection really is simple after loop erasure: it cannot contain both states of one bank by no-self plus the old-prefix reversal, and no repeated state by construction.

Set
$$
 x_i=W_i\frac{D_{B\setminus N[i]}}{D},
 \quad p_i=-x_i,
 \quad q_i=\frac{x_i}{1+2x_i},
 \quad r_i=1+2x_i.
$$
Here (N[i]) is the closed conflict neighborhood of (i). The signed hard-core law on independent sets with activity (-W_i), normalized by (D), has singleton occupancy marginals (p_i). Every (x_i) is a nonnegative formal series of zero constant: deleting all states of cycle (i) gives the ratio (D_{B\setminus N[i]}/D), a product of closed walk functions by the same telescope. For sufficiently small positive (w), all (x_i>0), each (0<q_i<1), and all clique occupancy sums (\sum_{i\in L_v}q_i<1). Also define
$$
 R_v=\frac{1+\sum_{i\in L_v}x_i}{1-\sum_{i\in L_v}q_i}.
$$
The letter (R_v) denotes a reweighting factor, not the boundary response matrix entry.

### 3.1 Exact junction-tree factorization

For any field of rational functions of small parameters, the hard-core law on this block graph factors as the product of its clique marginals divided by singleton marginals at separators, each singleton (i) raised to degree (d_i-1), where (d_i=\#\{v:i\in L_v\}). To see this, peel off leaf cliques in the clique/variable incidence tree. Conditioned on the shared cycle variable, the independent-set choices on both sides use disjoint variables and have multiplicative activity weights, hence factor exactly. Every clique allows only zero or one occupancy, with probabilities (1-sum p_i) and (p_i). The formula also holds for a single isolated cycle variable (no articulation clique): its own singleton marginal factor remains. All denominators nonzero as rational functions, and there is no probabilistic positivity hypothesis on the signed law.

Conversely for positive (q) with clique sums below 1, these clique distributions and shared singleton distributions are consistent, so the same tree formula glues a positive normalized law: sum out each leaf clique conditional on the shared bit. Its mass is a hard-core law with activities
$$
 \eta_i=\frac{q_i(1-q_i)^{d_i-1}}{\prod_{v:i\in L_v}(1-\sum_{j\in L_v}q_j)}.
$$
Indeed this is the ratio of the glued law's occupancy-only-(i) mass to all-zero mass. For any independent set, changing zero to occupancy at each member changes disjoint clique factors and the corresponding singleton factors, so mass/all-zero is the product of these ratios. Apply the same activity ratio to (p=-x), with activities (-W_i). Using (q_i/x_i=1/r_i) and ((1-q_i)/(1+x_i)=1/r_i) gives
$$
 \eta_i=W_i\prod_{v:i\in L_v}\frac{R_v}{r_i}.
$$
The empty-product case gives (\eta_i=W_i), including a simple cycle.

For a nonempty connected set (Tsubseteq V(B)), its zero-occupancy event has exact marginal
$$
 P_p(T)=\mathbb{P}_p(X_i=0\ \forall i\in T)
       =\prod_{v:\ L_v\cap T\ne\emptyset}(1-\sum_{i\in L_v\cap T}p_i)
        \prod_{i\in T}(1-p_i)^{1-d_i}.
$$
The same holds for (q). This follows from the tree formula by discarding branches off the minimal clique-variable subtree joining (T); since (T) is connected in the block graph, every variable separator on a connecting path belongs to (T). Truncate cliques to their variables in (T); singleton-only factors for discarded branches cancel, equivalently retaining the full (d_i) and all nonempty original clique intersections gives the stated expression. For isolated variable (T=\{i\}), the product directly reduces to (1-p_i). If (T=\emptyset), event probability 1 by convention. In particular (P_p(T)=D_{B\setminus T}/D) for any (T).

For later notation put
$$
 r(U)=\frac{1+\sum_{i\in U}x_i}{1-\sum_{i\in U}q_i},\quad r(\emptyset)=1.
$$
For any connected (T),
$$
 \frac{P_p(T)}{P_q(T)}
 =\prod_{i\in T}r_i
   \prod_{v:\ L_v\cap T\ne\emptyset}
   \frac{r(L_v\cap T)}{\prod_{i\in L_v\cap T}r_i}.
$$
This ratio formula holds for a single cycle variable with no clique too.

## 4. Actual reweighting and pair identity

Define weights on the **original physical comparison edges**, multiplicatively over their endpoints as follows.

* An internal comparison of cycle (i), at a physical endpoint belonging to an articulation bank (v), gets factor (\sqrt{R_v/r_i}). At any nonarticulation endpoint it gets factor 1. Each internal comparison belongs to exactly one cycle orbit. Both endpoints can contribute.
* An external comparison at an articulation bank (v) gets factor (\sqrt{R_v}). At a nonarticulation bank in unique cycle (i) it gets factor (\sqrt{r_i}). At a singleton orbit or old endpoint it gets factor 1. If a comparison connects two nontrivial SCC orbits both endpoint factors apply.
* Every matching edge remains weight 1.

Each directed cycle's comparison product becomes (\eta_i), since each articulation in that cycle contributes on exactly two comparison incidences. The parameters depend only on cycle products, and are invariant under mate reversal. At small positive weights use positive square roots; the factors are analytic at the origin, with constant 1.

The baseline ordinary matching partition for all hidden vertices is (\prod_C Z_+(C)), where (Z_+(C)=\sum_{I\text{ independent}}\prod_{i\in I}\eta_i). Indeed the symmetric difference with the fixed bank matching comprises disjoint alternating cycles, necessarily in SCC orbits, exactly independent cycle blocks within each orbit. A directed simple cycle and its mate reversal describe the same physical cycle, counted once, not twice. Different orbits cannot share a bank. A matching with specified old endpoints likewise corresponds bijectively to a bank-disjoint alternating path system and complementary alternating cycles. No old can be transit because it has degree one in its selected matching. Each such path is a literal reach path (take entering comparison, then the bank mate edge); reverse orientation is equivalent. No-self is part of the actual original graph.

Consider now one skeleton old-to-old path, which visits an orbit in a single simple SCC segment (P). Its touched-cycle set (T_P) is connected: the path follows edges of cycle blocks, adjacent visited blocks meet at a visited articulation; every block touched only at a visited articulation is also connected to those. If an articulation (v) is visited, all members of (L_v) are touched; if it is not visited, at most one member of (L_v) is touched, because after deleting (v) the incident cycles lie in distinct branches of the cactus. Moreover within each cycle block the path segment is a single contiguous directed subpath, or an isolated touched state. Leaving a cycle and entering it again at a different articulation would create an alternate route in the block tree; returning at the same one repeats a state. A cycle touched only by an isolated articulation or nonarticulation is understood as zero-length segment.

The total weight increase on path comparisons attributable to this SCC equals
$$
 \prod_{v\in V(P)\text{ art}}R_v
 \prod_{i\in T_P}r_i^{1-a_i},
 \qquad a_i=\#\{v\in V(P)\text{ art}:i\in L_v\}.
$$
For (R_v), every visited art has precisely two incident path comparisons, internal or external, each carrying the corresponding square root. For (r_i), an actual contiguous nonzero path subsegment has negative half-exponents at internal comparison incidences of its visited articulation states and positive half-exponents at global path entry/exit if nonarticulation. Its two endpoints either are articulations (an articulation at a segment endpoint contributes one negative half instead of two, or has the remaining incidence external/other block), or are nonarticulation SCC entry/exit (positive half). Thus its exponent is (1-a_i). A cycle touched only at one art contributes zero, agreeing with (1-1=0); a zero-length path at nonart has two external comparisons and exponent1. A zero-length path at art contributes (R_v) from its external incidences and zero cycle exponents. These cases exhaust path visits, including when external entry and exit are at the same bank.

By the connected-set ratio above this product is exactly (P_p(T_P)/P_q(T_P)): at an unvisited art the intersection clique is empty or singleton, whose ratio correction is1; at a visited art it is all (L_v), with ratio correction (R_v/\prod_{i\in L_v}r_i). The normalized ordinary matching contribution for this skeleton path is its new monomial times (P_q(T_P)) for every visited SCC, since complementary cycles are exactly those disjoint from the path. This equals its original monomial times (P_p(T_P)=D_{B\setminus T_P}/D). This is precisely the old walk's loop-erasure factor. Summation over all skeleton paths proves the pair identity in Theorem A.

### 4.1 Boundary Pfaffian matching identity (self-contained)

For clarity this is the ordinary plane perfect-matching boundary identity, not a new identity from digitized test data. Let (Z_S) be as in the theorem, (S=(s_1,\dots,s_{2k})) in circular order. Write
$$
 Z_S Z_\emptyset=\sum_{j=2}^{2k}(-1)^j
 Z_{\{s_1,s_j\}} Z_{S\setminus\{s_1,s_j\}}.
$$
To verify it, superpose matchings in each product, retain double edges distinctly, and consider the resulting disjoint alternating cycles and paths pairing all (S), with each hidden vertex of degree two in the superposition. The physical endpoint pairing is noncrossing. Fix the uncolored multiset, and let the partner of (s_1) be (s_b) (noncrossing implies (b) even). In a term on the right color the first matching red: only (s_1,s_j) red and other old endpoints blue. Along any path the edge colors alternate; parity of its length determines whether endpoints have same or opposite color. If all paired endpoints must have the same color, only (j=b) contributes: the path containing (s_1,s_b) is red at both ends, the rest blue at their ends; there is one compatible coloring per path, and the alternating cycle-color multiplicities are unchanged. This is exactly the left product, with all old endpoints blue (swap the two matchings if desired). Otherwise compatibility on the right forces exactly two opposite-colored paths, one incident to (s_1) and the other incident to (s_j), and all remaining paths have same-colored endpoints. The two possible choices of (j) are the two endpoints of that other path; their indices have opposite parity by noncrossing, so their contributions, with multiplicity identical, cancel. The case with other opposite-color paths gives no compatible right or left coloring. A single opposite-color path is impossible here because the red endpoints total two; if a pair contains both red endpoints it needs same colors, otherwise each red endpoint belongs to an opposite-colored path. This establishes the recurrence term by term. Dividing by (Z_\emptyset^2), induction on (k) is exactly the Pfaffian expansion of normalized pair partitions. The empty subset gives 1.

Applying this identity to the positive reweighting proves Theorem A. Equality on an open small-positive set is also a rational identity for the original pair-Pf versus the normalized reweighted partitions, whose square-root factors cancel in every matching (the same path/block incidence counts and cycles give integer exponents). In particular the zero/nonzero assertions concern the complete formal rational functions. The map (W\too\eta) has identity derivative at zero by (\eta_i=W_i(1+O(W))), so analytic inverse near zero by the inverse function theorem. Given transformed comparison variables, their cycle products give (\eta), invert for (W), then divide each transformed variable by its known analytic endpoint scaling factors to recover (w). This is a local analytic diffeomorphism of the full comparison parameter space, not a dimension comparison for different physical graphs. Pair map Jacobians therefore have equal generic ranks.

## 5. Coefficientwise positivity for block-two cactus SCCs

The additional issue is that some individual reweighting factors, in particular inverse factors, need not have nonnegative Taylor coefficients. The following factorization of a whole bank-disjoint path family's contribution resolves that issue under the stated block condition. It is important that the geometry enters here through the outer-port lemma, rather than only through the existence of the dimer identity.

Fix a bank-disjoint linkage, in one SCC orbit let (T_1,\dots,T_k) be the connected touched-cycle sets of its path visits, (T=\bigcup_jT_j); an SCC is visited at most once by each full path. Write (k_i=\#\{j:i\in T_j\}). Its normalized matching contribution, apart from original comparison monomials, is
$$
 P_q(T)\prod_{j=1}^k \frac{P_p(T_j)}{P_q(T_j)}.
$$
Let (U_1,\dots,U_h) be the connected components of the induced conflict graph on (T). Each connected (T_j) lies in a unique (U_ell). We first compare the product of single-path ratios to component ratios.

For a clique (L_v) whose art bank (v) is used, exactly one of the paths visits (v); its (T_j) contains all of (L_v). Every other path avoiding (v) touches at most one member, so all nontrivial clique correction factors for that clique cancel between numerator of the product and its union-component denominator. If (v) is not used, every path touches at most one incident cycle, and by Section 2 at most two incident branches contain any touched cycle. Thus (|L_v\cap T|\le2). For two variables,
$$
 r(\{i,j\})=r_i r_j,
$$
since (r_i r_j(1-q_i-q_j)=1+x_i+x_j). For zero or one variable the analogous equality is immediate. Hence the correction factor of every such clique in the component ratio is also 1. Applying the connected-set ratio formula yields the exact cancellation
$$
 \prod_j \frac{P_p(T_j)}{P_q(T_j)}
 =\left(\prod_i r_i^{k_i-1}\right)
   \prod_\ell\frac{P_p(U_\ell)}{P_q(U_\ell)},
$$
where the product over (i) is only over (T).

We need the exact correlation between disconnected components of (T) in the conflict block graph. Work in its clique-variable incidence tree. Consider the minimal subtree containing all variables of (T), then contract the minimal connected subtree for each component (U_ell), calling the resulting nodes observed clusters. Prune all branches outside this hull (conditional summing of the clique tree is exact). Every remaining unselected variable node has degree at most two since its original cycle block contains at most two articulation states. Every remaining uncontracted clique-node has at most two branches in the hull containing observed variables: if its articulation were visited, all its incident variables would lie in one observed component; otherwise the physical outer-port lemma bounds the number of branches containing touched cycles by two. More explicitly, a branch of the clique-variable tree corresponds to a component of the bank graph after deleting the articulation. If a touched cycle in that branch is visible without visiting the articulation, its visited bank lies in that branch, so the path has an external port in the branch. If the articulation itself is visited, it and all incident variables belong to one component, and that clique-node lies inside its contracted connected subtree (or at its sole variable when it is a leaf). Thus it cannot be an uncontracted branch point. Consequently the connecting portions of the contracted tree are paths with no unobserved branching, with distinct observed endpoints. If an attachment clique has one observed variable and an unobserved continuation this is its unique variable into the observed cluster. If it had two observed incident variables, both are in the same cluster and would already consume the at-most-two branches when the articulation is unvisited; an additional relevant continuation would contradict the outer-port lemma. A visited articulation has all its variable neighbors observed, so any continuation proceeds through one of these variables. This shows that each connector can be represented by a chain of cycle variables (i_0,i_1,\dots,i_b), consecutive variables sharing a clique, with interior variables unobserved and endpoint variables belonging to their observed components. No additional observed variables share a connector clique; if they did the same argument would place it within a cluster or violate the branch bound. Multiple connectors can attach to one cluster, possibly at the same fixed-zero variable. This causes no problem in the correlation formula.

For completeness, directly calculate the all-zero marginal using this hull. The connected-component zero-event mass is (P_p(U_ell)). Across each connecting chain, the clique marginals on its consecutive variables (after the side branches are conditionally summed out) are the two-variable mutually exclusive bit law with singleton occupancy (p_i). The ratio of its joint endpoint zero-event probability to the product of the singleton zero-event probabilities is
$$
 J_p(i_0,\dots,i_b)=
 \frac{\mathbb P_p(X_{i_0}=X_{i_b}=0)}
 {(1-p_{i_0})(1-p_{i_b})}.
$$
The full zero-event marginal (P_p(T)) equals (\prod_\ell P_p(U_\ell)\prod_{\mathrm{connectors}}J_p). One way to see this exactly is the original clique/separator factorization: on each observed cluster retain its own all-zero product, on each intervening chain sum out all interior variables using the two-variable marginals with internal singleton divisors, and divide by the endpoint singleton marginal for each attachment to cancel each duplicate factor. Each connector supplies precisely the indicated ratio. Alternatively peel off a leaf cluster and use conditional independence given its attachment variable, then induct along the tree of clusters. This argument holds algebraically for the signed law as well as the positive law, and gives the same formula for (P_q(T)).

For adjacent mutually exclusive bits in the induced chain law, conditional expectation is
$$
 \mathbb E[X_{j+1}\mid X_j]=p_{j+1}(1-X_j)/(1-p_j).
$$
Iterating the affine regression and using (operatorname{Var}(X_0)=p_0(1-p_0)) yields
$$
 J_p=1+(-1)^b\prod_{j=0}^b\frac{p_{i_j}}{1-p_{i_j}}.
$$
This remains a rational algebraic identity for negative occupancy. Define (y_i=x_i/(1+x_i)). With (p_i=-x_i,q_i=x_i/(1+2x_i)), their respective odds are (-y_i,+y_i), so for (Y=\prod_{j=0}^b y_{i_j}),
$$
 \frac{J_q}{J_p}=
 \begin{cases}1,&b\text{ odd},\\
               (1+Y)/(1-Y),&b\text{ even}.
 \end{cases}
$$
Each (y_i) is a nonnegative formal series of zero constant. Indeed from the independent-set recurrence (D=D_{B\setminus\{i\}}-W_i D_{B\setminus N[i]}) one has
$$
 y_i=W_i D_{B\setminus N[i]}/D_{B\setminus\{i\}}.
$$
Remove any one internal comparison arc of cycle (i) from the chosen literal SCC. That destroys only its simple cycle (every internal arc belongs to precisely one cycle), so the remaining determinant is the denominator (D_{B\setminus\{i\}}). Removing all states of cycle (i) in that modified graph yields the numerator (D_{B\setminus N[i]}). Their determinant ratio is again a product of closed-walk functions, hence coefficientwise nonnegative. This deletion is solely an algebraic auxiliary directed graph; no claim about changing mate edges is needed.

Combining the exact cancellation and correlation formula, the original normalized path-family factor is
$$
 \boxed{\quad
 \frac{D_{B\setminus T}}{D}
 \prod_{i\in T}r_i^{k_i-1}
 \prod_{\mathrm{connectors}\ b\mathrm{ even}}\frac{1+Y}{1-Y}
 \quad}.
$$
Here (D_{B\setminus T}/D) is obtained by deleting all visited states of the original SCC and is nonnegative by the determinant telescope; each exponent (k_i-1\ge0); each (r_i=1+2x_i) is nonnegative; and each remaining ratio equals (1+2Y+2Y^2+\cdots), nonnegative. All factors have constant1. Empty (T) gives 1. Multiplying over SCC orbits and the original path comparison monomials, then summing over the finitely many bank-disjoint path families, proves full coefficient positivity of the normalized matching identity, hence of (F_S). This is **not** an extrapolation from the numeric theorem: the extra physical outer-port and cycle-block degree condition was used to ensure the disconnected-event connectors are linear chains and the exact two-member clique cancellation.

In a bouquet this specializes to one shared clique: when its art is used, the contribution includes the entire clique zero-event and positive powers of the (r_i); when avoided, at most two external branches remain and their two-member ratio factorizes. In a bidirected-tree SCC the conflict graph is a block graph of tree-edge variables, and each cycle contains at most its two endpoint articulations. Both are included without restriction on the underlying tree degree or number of lobes.

## 6. Exact controls and limits

The independent replay builds actual plane matched-pole graphs by attaching directed comparison cycles to a bank along an available face; rotates and extracts old leaves around the genuine exterior. It also glues a triangle comparison network at an old root for nonpure demand examples. Each retained stock has actual rotation/Euler and no-self audit and a productive literal SCC computed by exact reachability. It enumerates all elementary directed cycles in each nontrivial SCC, checks unique internal arc membership, cactus incidence and the at-most-two external-branch assertion. It checks whether every cycle block has at most two articulation banks independently of the generator type. For numeric verification, modular arithmetic over GF(1009) evaluates independent-set partitions, target positive-law marginals, exact literal inverse and boundary Pfaffians. An independent ordinary perfect matching enumerator on the underlying physical graph uses comparison endpoint scaling exponents; the total square-root exponent of every factor in every matching is checked even, so all comparisons are exact rational field calculations, without square-root choices. It checks the baseline partition and all even marked old subsets. A separate coefficient replay specializes all original comparison variables to one common degree variable, then uses exact integer truncated power series of actual literal walks, not transformed dimer weights; only block-two instances enter this finite positive-series control. The theorem itself is in independent multivariate variables. Finite-field poles are excluded and deterministic retries recorded. Native summary contains small and default modes and examples; all exact counts are in its JSON.

These calculations support the proofs but do not replace them. Local curve order and no-self are essential; abstract cactus-shaped transition matrices without a planar physical pole realization do not meet the theorem's hypotheses. General SCCs (e.g. overlapping directed simple cycles sharing comparison arcs, or cactus cycle nodes incident at three or more articulations for Theorem B) are not covered by the coefficient theorem. General cactus numeric positivity and exact linkage support is stronger than the earlier one-cycle-SCC identity, but does not establish arbitrary complex SCC Pfaffian positivity. A deep separate conjecture asks whether every productive actual no-self plane network has coefficientwise nonnegative boundary Pfaffians with support exactly the ordinary physical linkage signature; the general complex-SCC search is archived separately. No generic rank-to-minimum-price inference is established here.

Dependencies: the previously frozen actual B5 symmetric Schur walk response and elementary planar matching boundary identity; the latter's full superposition argument is reproduced above. The present proof also gives its exact determinant loop-erasure derivation and elementary signed hard-core junction-tree factorization, so no outside theorem is needed except standard elementary Cramer's rule and local analytic inverse function theorem. Fomin's loop-erased walk determinant identity (2001, arXiv:math/0004083) and Stembridge's nonintersecting path Pfaffian work (Advances in Mathematics 83, 1990, 96–131) are related general context, not invoked as a shortcut from arbitrary directed paths to this signed physical matching response.
