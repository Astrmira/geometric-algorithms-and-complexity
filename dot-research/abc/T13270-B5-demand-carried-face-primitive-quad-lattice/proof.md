# General B5 demand-carried faces, primitive quadratic lattice, and exact face-Hall criterion

Status: PROVED, for arbitrary productive no-self finite actual planar signed matched-pole comparison graph with fixed circular old roots. No triangle-free, global bipartite, or acyclic hypothesis. We prove an integral lattice isomorphism, an exact graph-theoretic rank identity, and the exact maximum rank for independently choosing one finite literal walk per demand. The rank of the actual common-weight rational response is bounded above by this maximum, not asserted equal to it. Neither the conjectural minimum paid-price bound t≤m nor generic full-response rank is claimed.

## 1. Model and notation

Let the old roots O be at distinct fixed positions on the boundary of a disk, with actual hidden disjoint matched physical poles. Comparisons are physical edges, no comparison joins two old roots or duplicates a matching edge. Every old x is a literal source x and has an abstract sink x* (the latter is not a physical vertex). Each hidden pole u has a mate u*. A comparison {u,v} provides directed literal arcs u→v* and v→u*. The latter is the contrapositive of the former. Matching edges transmit the physical walk from an arrived pole to the departure pole, not an extra freely usable literal comparison.

Let H be the exact loopless old demand graph: ab∈E(H) iff a reaches b*. Require no old x reaches x*. Write t for hidden paid pairs, C for number of actual comparisons, m=|E(H)|. Remove unproductive banks. For each retained bank both literal states are reachable from some old and can reach some old sink: if one state lies on an old-to-old walk, reversing this walk contrapositively proves the counterpart property. Every retained comparison is likewise productive: enter one endpoint from a reachable root, take its literal arc to the mate of the other endpoint, then a coreachable suffix. Old endpoints have only their respective source/sink role, so this argument also applies to old-incident comparisons. In particular all physical connected components with edges contain old roots, and every productive comparison occurs in a walk for some actual distinct demand. The empty-demand case after pruning has C=t=m=0 and all conclusions are vacuous.

An old-root reach can never contain both states of one bank. Otherwise concatenate a prefix to one state and the contrapositive reverse of a prefix to its mate to obtain old self. This applies at every occurrence of a walk, including repeated banks. Every directed closed literal walk is accessible from some old and can then continue to an old sink; a walk containing both states of a bank in one directed cycle would likewise force self. No acyclicity or simple carrier assumption is needed.

Contract only the actual matching edges in their disjoint planar neighborhoods. This creates an embedded comparison multigraph G with hidden bank vertices, old roots, and C comparison edges. We retain the port signs on each contracted incidence: select an arbitrary first pole sign +1 and its mate −1 at every bank; at old vertices all comparison incidences have sign +1. Parallel comparison edges are kept distinct. A legal train route uses opposite signs at every internal bank. One may always expand the bank to its two matched poles, so this signed rotation representation is just the original physical drawing, not an abstract extra-transit operation.

Add an auxiliary rim outside the comparisons through old roots in their circular order, using a vertex in each old gap (for a nonempty network n≥2). Rim edges are NOT admissible comparisons; they only make the ambient graph connected, distinguish the exterior, and permit face/dual arguments. Retain all actual rooted components. Contracting matching edges leaves the old order and genuine topology unchanged.

## 2. Demand carriers fill every enclosed physical face, even with triangles

For a demand h=ab orient it as the literal walk a→b*. Let G_h denote the union of all actual finite a→b* walks projected to G, including all occurrences of banks and comparison edges. It is connected, contains a,b and no third old vertex. At every used hidden bank all a→b* walks use the same literal state, because a cannot reach its two mates. Thus G_h has a single ordinary directed carrier orientation: incoming comparisons use one pole and outgoing comparisons the other. At old a everything departs, at old b everything arrives. A comparison cannot occur in both directions in this carrier: its two literal arcs would give a reachable state and its mate at an endpoint, contradicting old self. Reverse the demand orientation b→a* to reverse the whole carrier orientation.

At a bank in G_h, the reached literal state from a and the reached state from b are opposite, by contraposing the suffix of a→b*. Conversely whenever a and b reach opposite states at a bank, splice the prefix from a to one state and the contrapositive reverse of b's prefix to the opposite state; this is a finite actual a→b* walk through that bank. The corresponding edge statement follows from the same splice, including its comparison in the appropriate suffix/prefix. Thus G_h is exactly the opposite-state overlap of the two rooted footprints, using actual comparison edges. It is not their whole set-theoretic intersection if triangles permit same-state overlap.

General propagation fact: consider any finite actual walk W:x→y*. At an occurrence of a bank on W, a fixed old root a that reaches the same current literal state can follow the entire suffix of W. At any later occurrence its reached state stays aligned, because otherwise a reaches both mates. If a reaches the opposite state at an occurrence, the reverse contrapositive of the prefix is a legitimate continuation from that state to x*; a reaches the opposite state at every earlier occurrence. At old endpoints the same statement follows directly by source/sink conventions: an aligned source must be itself, an aligned terminal is the reachable sink; an opposite terminal starts the reverse prefix. No passage through an old point is used. Equivalently, on the uncontracted physical walk the bit relative to each physical pole flips along every comparison and every matching edge; at an arriving pole the current literal state is its mate. This gives the same alignment rule, without treating the matching edge as an optional direction change.

Let \(\gamma\) be any simple Jordan cycle in the embedded multigraph G_h. Two-edge cycles of parallel comparisons are allowed. Its bounded region lies inside the old disk; no old root lies strictly inside it. Suppose an original productive comparison edge has an interior point inside that region. Choose a finite actual old-to-old walk W using that edge, which exists by productivity. Along W, before and after that occurrence, pick the last and first contacts with \(\gamma\) that bracket the interior segment. Since the graph is embedded, contacts are at vertices or a shared edge; for a shared edge use its endpoint vertices, and if W starts/ends at an old root on the cycle this is a legitimate contact. An interior edge with both endpoints on the cycle is handled by those two vertices. Repeated contacts only change which bracketing occurrences we pick. A continuous old-to-old walk through the bounded region must meet the Jordan boundary both before and after the interior occurrence. In the actual graph edges do not cross \(\gamma\) transversely at their interiors.

At the first contact, precisely one of the carrier roots a,b has its state aligned with W, because their states on G_h are opposite. Call it a, relabeling a,b if necessary. Then a is aligned along the full suffix, including the last contact. At the last contact b is therefore opposite to W; b can follow the contrapositive prefix through every intervening occurrence. Consequently every intervening comparison is traversed by a in W's direction and by b in the reverse contrapositive direction. Concatenate the a-prefix already reaching the first intervening state with the segment and the contrapositive of the b-prefix at its other end. This is an actual a→b* walk using every intervening comparison. Thus the chosen interior comparison belongs to G_h. The same proof applies to productive hidden banks by choosing any walk visiting them. In particular no extra productive graph component can remain inside the region.

This is the key strengthening: an individual rooted footprint can have holes when triangles are present; the opposite-state two-root demand carrier cannot. The two-root suffix/prefix argument uses no assumption on the neighbors of a,b and is valid in arbitrary productive literal SCCs.

It follows that every bounded complementary face of G_h is an actual bounded ambient face with its entire boundary in G_h, and conversely every ambient bounded face whose boundary comparisons are all in G_h is a bounded face of G_h. Indeed a connected embedded graph bounds each finite complementary region by a Jordan cycle (possibly extracting it from a repeated boundary walk); the preceding argument excludes any missing productive graph edge/vertex inside. No rim edge lies in this bounded interior: rim edges lie on the disk boundary, while the cycle is contained in the disk and may touch the rim only at old vertices. The ambient graph is connected by the rim; all productive original components have old roots. Conversely an ambient face with entire boundary in G_h cannot connect to exterior of G_h through a missing original edge, hence already is enclosed by the carrier. Bridges on repeated walks are treated in the usual planar face boundary convention. Thus if F_h is the set of ambient faces wholly carried by h, then
\[
  |F_h|=|E(G_h)|-|V(G_h)|+1 .
\]
Let \(\mathcal F=\bigcup_h F_h\), \(f=|\mathcal F|\). Only faces wholly contained in a *single demand carrier* count. Do NOT substitute the set of all faces of an individual root footprint.

## 3. Integral switch-flow lattice and exact affine path spans

Let \(\partial_I:\mathbb Z^C\to\mathbb Z^t\) be the signed incidence matrix at hidden banks: a comparison column contributes its port sign at each hidden endpoint; old coordinates are omitted. Write
\[
 L=\ker_{\mathbb Z}\partial_I .
\]
Also let \(\partial_O:\mathbb Z^C\to\mathbb Z^{|O|}\) sum comparison incidences at old endpoints with sign +. For a finite literal walk W:a→b*, let \(p(W)\) be its nonnegative integral edge-count vector, counting repeat occurrences. Because arriving and departing at a bank use opposite poles, \(p(W)\in L\) and \(\partial_O p(W)=e_a+e_b\). For a closed literal walk, \(\partial_O p(W)=0\).

The hidden incidence rows have rank t over every field and admit a t×t determinant ±1: take a spanning forest of the contracted graph rooted at all old vertices (e.g. choose at each hidden bank one edge reducing distance to its nearest old root). The chosen parent columns give a triangular matrix by distance, with unit diagonal sign. Every hidden bank can reach an old vertex in the undirected graph. Hence L is free rank C−t, primitive, and its mod-p reduction is the full kernel over any prime field. There is also an integral strictly positive vector \(w\in L\): sum one actual productive old walk for each comparison. This ensures any integral z∈L is the difference of two nonnegative integral vectors in L, e.g. z+Nw and Nw for enough integer N.

For any nonnegative integral \(x\in L\), place \(x_e\) labeled copies of each comparison e. At each hidden bank pair the copies incident to its + side bijectively with those incident to its − side; this is exactly the switch equation. At old vertices leave all copied ends as distinct terminal endpoints. Each resulting strand component is an old-to-old path or a closed cycle, because every internal copied end is paired and every old copied end is terminal. Read any path from either endpoint by the actual literal rule across comparisons and matched poles. It cannot connect two copies of the same old root, since that would be self. A closed strand can likewise be read as a literal closed directed walk, reversing contrapositively if desired. Repeated banks and repeated edges are allowed; if preferred, split a repeated literal state into a smaller walk and a directed cycle. No use of a path through an old root, no negative or half-integer physical strand, and no implicit topology assumption is involved. This is a decomposition of every nonnegative integral switch flow into legal old-demand walks and closed literal walks.

For each demand h fix any walk representative \(p_h\). The support graph G_h admits ordinary directed orientation a→b as above. Its signed incidence becomes ordinary directed incidence after multiplying each vertex row by a sign: the fixed departure pole chooses the hidden sign, while old a and b have opposite row gauges. Therefore the lattice of edge-count differences on G_h with zero incidence at *all* vertices is the usual integral cycle lattice of its underlying connected multigraph, in that directed edge orientation.

Every difference of two a→b* walks belongs to this lattice. Conversely this cycle lattice is generated integrally by such differences. For a prescribed integral cycle vector z, sum a→b* walks containing every comparison of G_h, obtaining an everywhere-positive integral directed flow u on G_h with boundary \(\ell(e_b-e_a)\) in the directed convention. For sufficiently large N, z+Nu and Nu are nonnegative integral directed flows with the same total a→b flow Nℓ. Decompose each by ordinary path/cycle decomposition in this carrier into exactly Nℓ a→b paths plus nonnegative directed cycles. A directed cycle of this carrier can itself be written as the difference of two a→b walks: choose a path/walk through one of its states, insert the full cycle there, and subtract the original walk. This gives z as an integral combination of a→b walk differences. It uses finite walks, not only vertex-simple paths. In particular any directed closed literal cycle anywhere in the productive graph is contained in some G_h: prepend an old prefix and append an old-sink suffix through its initial state, which gives a finite demand walk. Its vector lies in the corresponding difference lattice.

Standard planar cycle-lattice fact, with proof: in any connected planar directed graph the signed oriented boundaries of its bounded faces are an integral basis for its ordinary cycle lattice. A circulation z gives a constant integer face potential on components of the dual by integrating crossing values along dual paths, starting with exterior zero; no ambiguity because crossing around each primal vertex sums zero. Then crossing each edge recovers its coefficient as the potential difference across that edge, so z is an integral linear combination of face boundaries. Equivalently eliminate dual-tree faces by unit pivots and use Euler's cycle-rank count. This includes bridge edges (zero in a cycle vector), face boundary darts with repeated vertices, and parallel edges.

By Section 2, the faces of G_h are precisely F_h. For an ambient face f'∈\(\mathcal F\), choose one demand carrier containing it, and let z_f' be its signed oriented boundary vector in the C comparison coordinates: a comparison appears with sign + if its carrier direction agrees with the oriented face dart and − otherwise; opposite repeated bridge darts cancel. The vector has zero signed incidence at all hidden and old vertices. Its choice is unique up to global sign: two carrier orientations on the same connected face boundary must agree or reverse at one incidence and then propagate consistently along each edge and at each bank (the two opposite sides determine all incident carrier directions); at old endpoints all incidents are source or sink in each carrier. Thus no ambiguity in the generated lattice.

We have proved the exact integral and affine statements
\[
\begin{split}
 \langle p(W)-p(W'): W,W'\text{ finite walks for }h\rangle_{\mathbb Z}
   &=\big\langle z_{f'}: f'\in F_h\big\rangle_{\mathbb Z},\\
 \operatorname{Aff}_{\mathbb F}\{p(W):W\text{ for }h\}
   &=p_h+\operatorname{span}_{\mathbb F}\{z_{f'}:f'\in F_h\},
\end{split}
\]
over \(\mathbb R\), and over any coefficient field via reduction of the integral identities.

## 4. The demand-carried faces make a primitive independent lattice

Let \(L_0\le L\) be generated by all same-demand walk differences and all directed closed literal-cycle vectors. By Section 3 the cycle generators add nothing and
\[
 L_0=\langle z_f: f\in\mathcal F\rangle_{\mathbb Z}.
\]

This sublattice is saturated in the ambient comparison lattice \(\mathbb Z^C\), not merely in L. Work with the dual of the actual connected plane comparison graph augmented by the auxiliary rim. The dual is connected, with loops for bridges. The exterior face is not in \(\mathcal F\). Flood the dual starting simultaneously from every unfilled face (including the exterior), and order filled faces by increasing distance from the unfilled set, breaking ties arbitrarily. For every filled face f choose a dual parent edge leading to a face of strictly smaller distance; its primal edge e_f is shared by these two distinct faces. It is a true comparison, because all of f's boundary is in one demand carrier, which never contains rim edges. It is not a bridge, so f's oriented boundary has coefficient +1 or −1 at e_f. These pivot edges are distinct: an edge joins just two dual faces, and both cannot choose a strict descent to the other. No later filled face is incident to e_f. Thus the matrix with rows z_f and columns e_f in flood order is triangular with diagonal ±1. In particular the rows are independent over \(\mathbb Z\) and every field. Eliminating these coordinates in the order of the flood, using integer multiples of the face rows, shows every integer vector in their rational span is an integer combination of them. This is an explicit primitive minor, irrespective of nontrivial sign holonomy around unfilled faces. It also provides a unique integer representative mod \(L_0\) with all pivot coordinates zero. Consequently
\[
 L/L_0 \ \text{is free abelian of rank }\ C-t-f.
\]
If one uses the uncontracted physical graph, a dual pivot might have been a matching edge. This is why the proof uses the actual *contracted* plane comparison rotation throughout, with incidence signs preserved; every counted/pivot coordinate really is a comparison.

## 5. The physical quadratic lattice and exact quotient

Let \(\mathbb Z^{E(H)}\) have basis \(\epsilon_{ab}\) for unordered demand edges. At a hidden bank s define the two actual reached-root sets
\[
 A_s=\{a\in O:a\leadsto s^+\},\qquad
 B_s=\{b\in O:b\leadsto s^-\}.
\]
They are disjoint and nonempty. All pairs A_s×B_s are in H by the prefix/contraposition splice. Define
\[
 Q_{\rm phys}=\left\langle
  \epsilon_{ac}+\epsilon_{bd}-\epsilon_{ad}-\epsilon_{bc}
  : a,b\in A_s,\ a\ne b,\ c,d\in B_s,\ c\ne d,\ s\text{ an actual bank}
 \right\rangle_{\mathbb Z}.
\]
Thus these are the genuinely physical rectangle switches, not all abstract 4-cycles of H. The set is determined by actual BFS root traces. Relabel the sides if desired.

For completeness, any generator above really is a switch on actual walks: choose a→c*, b→d* walks containing the bank, via the two old prefixes on opposite sides. Treat overlapping occurrences as distinct labeled copies. At the designated bank swap the partners across its opposite-pole pairings. With equal aligned incoming states this exchanges suffixes; using the reverse orientation for a counterpart is exactly literal contraposition. It replaces the two endpoint pairs ac,bd by ad,bc without altering the comparison-copy multiset. Both new routes are legal at every bank, with no old transit. Thus \(\epsilon_{ac}+\epsilon_{bd}-\epsilon_{ad}-\epsilon_{bc}\) is realized even if the resulting walks have loops, which our model allows.

Define a map on nonnegative integral switch flows by choosing any strand pairing decomposition from Section 3 and taking the sum of its terminal demand basis vectors mod \(Q_{\rm phys}\). Closed strands contribute zero. This class is independent of all choices. Label comparison copies once; any two bijections of + to − ends at a bank differ by local transpositions, and one can transform all local permutations independently. A transposition of two strand connections at a bank has these exhaustive effects:
* If both belong to the same strand, it can split off/merge a closed subcycle or change an internal traversal. The unordered terminal endpoints of an open component are unchanged.
* If they belong to distinct components and at least one is closed, there are zero or two open endpoints in the affected components, so the terminal multiset is unchanged (closed components can coalesce or split).
* If they belong to two open components, there are four copied old ends before and after; following the two local partners shows the new open endpoint pairing is the cross exchange between opposite trace sides at that bank. With four distinct old labels this is precisely a generator of \(Q_{\rm phys}\). With repeated old labels a changed pairing either gives the same unordered multiset or would create a same-root old path, which cannot occur because no-self holds for every legal local pairing. Thus the class is invariant in all cases.
These arguments concern the copied strand-component connectivity, so they remain valid for repeated visits to the bank and shared comparison supports. Arbitrary labeling of identical copies only relabels local bijections. Addition of flows corresponds to taking disjoint unions of copied strand pairings, giving additivity.

Using the strictly positive integral w, extend this additive map to all of L by \(\phi(z)=\phi(z+Nw)-N\phi(w)\) for sufficiently large N; additivity makes it independent of N and defines a group homomorphism
\[
 \phi:L\longrightarrow\mathbb Z^{E(H)}/Q_{\rm phys}.
\]
It is surjective, since a representative for h maps to \(\epsilon_h\). It annihilates \(L_0\) by its definition on walks and cycles.

Conversely map \(\epsilon_h\) to the chosen comparison vector \(p_h\) in \(L/L_0\). All choices of p_h give the same class by definition. The genuine physical switch preserves the sum of comparison vectors, so this map kills every generator of \(Q_{\rm phys}\). Every integral element of L is a difference of two nonnegative integral switch flows, each decomposed into walks/cycles; consequently the induced map from \(\mathbb Z^{E(H)}/Q_{\rm phys}\) to \(L/L_0\) is surjective. The two maps send the generating demand classes to each other, hence are inverse. In particular the kernel is exact, not just an inequality or finite-field conjecture.

**Theorem (integral physical square/face identity):**
\[
 \boxed{\quad \mathbb Z^{E(H)}/Q_{\rm phys}\ \simeq\ L/L_0
           \ \simeq\ \mathbb Z^{\,C-t-f}.\quad}
\]
Equivalently \(Q_{\rm phys}\) is a saturated sublattice, with no finite torsion in the quotient, and independently of the choice of coefficient field
\[
 \boxed{\quad C-t = m-\operatorname{rank} Q_{\rm phys}+f.\quad}
\]
No assumption on the triangle content of H appears. This is different from the earlier triangle-free filled-root-footprint multinerve: here individual *demand* carrier faces generate a lattice in signed comparison variables, and bank-local quadrics on **edge-degree** monomials are the quotient. In a nonbipartite graph these are not the ordinary oriented graph-cycle relations on H.

A comparison of different realizations shows why "physical" is necessary: take four old roots in alternating color order and draw a separate one-bank route for each of the four adjacent circular demand edges (K2,2 with no crossing chords). All those routes fit in disjoint boundary sectors, each bank sees just its two endpoints, and there are no bounded comparison-only faces. Thus f=0, Q_phys=0, C=8,t=4,m=4. The abstract H has a nontrivial 4-cycle relation between the two perfect pairings. The usual two-bank directed ring realization of the same order instead has C=6,t=2, f=1 and rank Q_phys=1; both satisfy the exact identity. One must not replace Q_phys by all abstract quadrics.

For any H define Q_all as the lattice generated by every quadratic exchange between two perfect pairings of four distinct roots present in H. Then Q_phys⊆Q_all, so \(C-t-f\ge m-\operatorname{rank}Q_{\rm all}\) over any field. There is also an exact integral necessary condition for local circular Jordan switches: for a crossing pair of demanded chords, actual paths with distinct roots must intersect at a hidden bank; the matching-pole state switch produces one of the two uncrossed pairings. If exactly one uncrossing is present in H its relation is forced in Q_phys. If both are present at least one such relation is forced, possibly both. For any selection of relations actually forced/realized with subgroup A, saturation gives
\[
  \operatorname{sat}_{\mathbb Z}(A)\subseteq Q_{\rm phys}\subseteq Q_{\rm all}.
\]
Thus an abstract circular instance whose required choices violate this integral inclusion cannot be realized. We do not assert here that this new necessary test is sufficient, genuinely separates an additional H, or is always strict. It is especially not an algorithmic claim about a general problem.

## 6. Exact face-Hall obstruction for independent walk choices

Let \(V=L\otimes\mathbb F\) and \(U=L_0\otimes\mathbb F\), with F=|\(\mathcal F\)| independent face directions. Let \(R=Q_{\rm phys}\otimes\mathbb F\) of dimension r, regarded as a subspace of \(\mathbb F^m\). This is exactly the kernel of the quotient path-representative map
\[
  \mathbb F^m\longrightarrow V/U,\quad\epsilon_h\mapsto p_h+U,
\]
because the integral quotient is primitive and free. Its rank is m−r=C−t−F. Let \(\lambda_h:R\to\mathbb F\) be the h-th coordinate functional, and for a face f define \(H_f=\{h:f\in F_h\}\), \(W_f=\operatorname{span}\{\lambda_h:h\in H_f\}\subseteq R^*\).

For each h we are allowed to choose one walk vector independently of the other demands. Section 3 says its allowable affine span is \(p_h+\sum_{f\in F_h}\mathbb F z_f\). Choose independent indeterminates x_hf for these face additions. Then the map from \(\mathbb F^m\) to V has fixed quotient map modulo U and, when restricted to R, its component along each f is one affine-linear functional on R:
\[
 \ell_f=\ell_f^0+\sum_{h\in H_f}x_{hf}\lambda_h .
\]
Here \(\ell_f^0\) is the f-coordinate of the unique expansion of \(\sum_h q_h p_h\) in the independent face basis for \(q\in R\). Keep this genuine affine offset. It is not legitimate to replace every \(p_h\) by its global face-pivot-reduced representative and then vary only the faces in \(F_h\): the global reduction may use faces not individually carried by h. The offset can lie outside \(W_f\), as the concrete family in Section 7 proves.

Define
\[
 \widetilde W_f=\operatorname{span}(W_f,\ell_f^0).
\]
This space does not depend on the initial actual walk representatives: changing p_h changes it by a combination of faces in F_h, so the f-coordinate offset shifts only by a linear combination of \(\lambda_h\) for h in H_f. The spaces can be computed exactly by integral face-pivot elimination of the path sums for any generating set of R (dependent generators suffice).

The determinant rank of the independent choices is fixed quotient rank plus the rank of the map R→U with rows \(\ell_f\). The span of each affine set \(\ell_f^0+W_f\) is \(\widetilde W_f\); the indeterminates for different faces are disjoint. By multilinearity, the maximal rank obtained by a separate choice of one functional from each affine set is the same as the maximal rank obtained by choosing from the linear spans \(\widetilde W_f\). This does not require that zero belong to the affine set.

The standard linear matroid representative theorem admits a short proof. A family of linear subspaces admits independent representatives precisely if every subfamily S spans dimension at least |S|. Necessity is immediate. For sufficiency, induct on the number of spaces. If a nonempty proper subfamily is tight, choose independent representatives there and quotient by its span; the remaining Hall inequalities follow by adjoining that tight family. If no proper nonempty family is tight, select any nonzero vector from one space and quotient by its one-dimensional span; every remaining subset before quotient had dimension at least its size plus one, so induction applies. The same argument works over any field. To determine maximum rank rather than only full independence, add a common dummy vector space of dimension equal to maximum Hall deficiency; all augmented Hall inequalities hold (for nonempty subfamilies), and independent augmented representatives project to rank at least number of spaces minus that deficiency; the upper bound follows by taking a deficient subfamily. Thus
\[
 \delta=\max_{S\subseteq\mathcal F}
 \left(|S|-\dim_{\mathbb F}\sum_{f\in S}\widetilde W_f\right)
\]
(empty S gives 0) is exact.

It follows that
\[
 \boxed{\quad
 \max_{\text{one finite actual walk independently per demand}}
 \operatorname{rank}\{p(W_h)\}
 =C-t-\delta.\quad}
\]
Indeed the quotient rank is fixed, and for each f the residual functional choices are independent; replacing affine rows/functions by their spans does not change maximal rank by multilinearity in each independently chosen row. Conversely any nonzero minor attained by elements of the row affine span has a nonzero minor after selecting one actual walk vector per demand, since each affine representative is an affine linear combination of finitely many actual walk vectors. The interval of choices need not be convex positive; the conclusion concerns existence of a rank witness, not a common physical weight vector. Over a finite field the same multilinear argument uses actual coefficients in the base field; no generic-density assumption is required.

One especially useful sufficient test, involving only bank quadrics and carried face incidence, drops the shifts:
\[
 \delta_0=\max_{S\subseteq\mathcal F}
 \left(|S|-
 \operatorname{rank}Q_{\rm phys}[:,\,\bigcup_{f\in S}H_f]\right).
\]
Then \(\delta\le\delta_0\). If \(\delta_0=0\), independent actual walk choices reach full C−t. If \(\delta_0>0\), the true obstruction is \(\delta\), not necessarily \(\delta_0\). Section 7 gives an actual planar family where the two differ; their equality on a random sampled stock is not a theorem.

For the common-weight unsigned response \(R_h(w)=\sum_W w^{p(W)}\) at positive convergent weights, its log-Jacobian row \(\partial\log R_h/\partial\log w_e\) is a normalized positive weighted mean of walk exponent vectors for that demand (absolute convergence in a neighborhood justifies differentiation). It belongs to the same finite-dimensional affine span; hence actual Jacobian rank is at most C−t−δ. Equality may fail because the coefficients across demands are constrained by the common edge weights. In particular F≤rank Q_phys is necessary for full rank by the exact quotient identity; more generally the shifted face-Hall inequalities are necessary. Whether every minimum witness has δ=0 and whether a common positive response generically achieves this rank are separate open questions. A rank comparison alone is not yet any unconditional B5 paid-price theorem.

## 7. Actual affine-offset counterexample: parallel branches

Take \(r\ge2\) banks \(u_1,\ldots,u_r\) in r parallel old-a-to-old-b corridors. At every bank, a contacts the input pole, b the output pole. At only the top bank also attach old c to its input and d to its output; at only the bottom bank attach old e to its input and f to its output. These are six roots with circular order a,c,d,b,f,e. Their straight-line positions can be chosen on the unit circle: a=(-1,0), b=(1,0), c=(-1/2,√3/2), d=(1/2,√3/2), e=(-1/2,-√3/2), f=(1/2,-√3/2). Put the two physical poles of bank i at \((-1/4,y_i)\), \((1/4,y_i)\) where \(y_i=0.48-0.96(i-1)/(r-1)\). Connect the prescribed edges by straight segments. The a and b fans occupy disjoint left/right strips, all matching segments are parallel and disjoint, and the four private old edge segments lie outward above the highest or below the lowest respective bank. Consequently no crossings or hidden overlaps occur. The native rotation is independently obtained from these coordinates and verified with the outer rim.

The exact demand graph is the union of two K2,2 rectangles \(\{a,c\}\times\{b,d\}\) and \(\{a,e\}\times\{b,f\}\) sharing only ab. No root reaches itself, since all paths traverse exactly one bank from one pure side to another (with old roots terminal). There are 7 demands, t=r, C=2r+4. The comparison graph after contraction has r−1 bounded lens faces between consecutive corridors, each carried by ab and by no other demand (all other pairs have a unique single-bank route). Thus F=r−1, \(Q_{\rm phys}\) has rank exactly two, generated by
\[
 q_T=\epsilon_{ab}+\epsilon_{cd}-\epsilon_{ad}-\epsilon_{bc},\quad
 q_B=\epsilon_{ab}+\epsilon_{ef}-\epsilon_{af}-\epsilon_{eb}.
\]
The two have distinct private-edge coordinates and hence are linearly independent.

For each lens face f, \(W_f\) is the line spanned by \(\lambda_{ab}\), which takes values (1,1) on (q_T,q_B). Choose the actual ab representative via the top bank. Then the comparison sum for q_T vanishes exactly, whereas the q_B comparison sum is top ab vector minus bottom ab vector, which is the sum of all intervening lens-face boundary vectors with compatible signs. In particular each offset \(\ell_f^0\) takes values (0,±1) on those two generators. Therefore \(\widetilde W_f=R^*\) of dimension 2 for every f: the offset genuinely lies outside W_f. The deficiencies and maximum independent walk rank are
\[
 \delta_0=\max(0,r-2),\qquad
 \delta=\max(0,r-3),\qquad
 \max \operatorname{rank}=\min(r+4,7).
\]
For r=3 the shift-free formula would give rank 6, but the actual rank is 7: choose the ab path via the middle bank, and the two residual face directions from q_T and q_B are the two lens boundaries. This is a direct exact physical counterexample to dropping the affine offsets, not a numerical issue. For r>3 any interior representative still gives rank 7. The actual common positive response Jacobian also attains these ranks in this family: the six non-ab rows are the unique route vectors, three independent vectors in each extreme bank's separately supported comparisons. If r=2 the ab row is a weighted mean of the two extreme ab routes, each a linear combination of the three private rows in its own bank. If r≥3 every interior comparison occurs in the log-Jacobian row for ab with strictly positive coefficient and in none of the other six rows, giving rank 7.

The intermediate bare corridors for r≥3 are redundant for exact support, so this example does NOT refute full rank on comparison-essential or minimum-price witnesses. It establishes that the shifted criterion is mathematically necessary for the arbitrary actual-network theorem, and that the distinction does not disappear even when the actual common positive response is considered. The native counter family audits r=2,...,8 with exact real rotations, dual faces, integer quotient, both deficits and independent path-affine ranks.

## 8. Controls and scope

The native replay builds actual planar signed comparison stocks from previous exact small-bank and Manhattan/cyclic physical constructions, contracts real matching edges using explicit comparison-ID rotations, adds the auxiliary rim, and traverses all actual darts. It audits carrier orientation by two independent reachability conditions, carrier connectivity/Euler cycle rank, all ambient face labels, signed incidence of every filled face, the diagonal-unit dual pivot minor, all bank-defined quadratic generators as exact vanishing integer vectors after primitive face elimination, alternative actual BFS walk vectors, and the quotient rank over several distinct fields. The face-Hall calculation uses all subsets of the actually carried faces (finite sample cap 16), linear matroid ranks, and direct independent affine coefficient ranks constructed from the ORIGINAL actual walk representatives. The rational offsets are represented integrally on the generating quadrics by exact face elimination. Both shifted and shift-free rank expressions in the finite control use \(\mathbb F_{1009}\); restricted-column ranks need not agree with real ranks for arbitrary matrices, so we do not infer characteristic-zero Hall properties from this finite computation. The integral proof is independent of the controls.

General stock default: 523 actual networks, 210 nonpure, 231 complex SCC stocks, 3887 paid banks, 8306 comparison edges, 5411 demands, 1443 distinct demand-carried faces (417 in nonpure stocks), 21466 total per-demand face inclusions, 76176 per-demand carrier comparisons, 67813 ambient face tests, 9766 distinct physical quad checks, 3975 triangular-pivot checks, 16233 alternative actual BFS representatives, 2615 five-field full quotient rank controls, 44349 exhaustive finite face-subfamily Hall tests. Both deficits agree in these random/general stock families (all per-face offsets happen to lie in W_f there; 6 stocks with deficit 1). The separately constructed parallel family explicitly separates the true and shift-free formulas for every r≥3. These counts are controls, never the proof.

The connection to toric graph edge lattices is conceptual: the usual relation lattice for quadratic monomials \(X_aX_b\) is signless degree incidence; our Q_phys uses exactly the actual bank rectangle switches. We do not assert novelty of graph toric ideals, signed incidence lattices, ordinary cycle bases, or matroid representative theory. The new proved statements are the physically forced carrier-face filling without triangle-free restriction, the saturated integral physical quotient, and its exact face-coordinate walk-rank criterion. The prior triangle-free multinerve proof uses a different root-footprint quotient and does not imply this general statement.
