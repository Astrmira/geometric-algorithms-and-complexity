# An exponential representative obstruction for every maximal independent set and every half split

This closes the arbitrary-split version of the B1.3 **representation** question in notes 132/136: there are infinitely many **connected simple nonbipartite cubic graphs with no equal open neighborhoods** on \(N\) vertices for which every maximal independent set \(I\) and every \(A\subset I\) of size \(\lceil|I|/2\rceil\) have
\[
 q(I,A)\ \ge\ 2^{\,N/156800}.
\]
Here \(q\) is the explicit row hitting set size of note 136, with **ties retained**. In fact the witness columns are all restrictions of globally optimal independent sets, and their conditional-optimum row sets are pairwise disjoint. This does **not** forbid retaining one global optimum, a symbolic representation, a different branching/interface algorithm, or polynomial optimization. Indeed the optima of the constructed graphs have a short linear parameterization plus local clause choices, and one optimum is immediate from the displayed graph construction.

## 1. An exact cubic encoding of the edge-parity code

Choose a connected simple cubic source graph \(X\) with \(n\) vertices, \(m=3n/2\) edges and edge expansion
\[
 |\delta_X(S)|\ge h|S|\quad (|S|\le n/2),\qquad 0<h\le1.
\]
There are infinitely many such graphs with \(h=1/16\). E.g. [Friedman's primary random regular graph theorem](https://arxiv.org/abs/cs/0405020) gives simple cubic graphs with second adjacency eigenvalue at most \(23/8>2\sqrt2\); applying the Laplacian quadratic form to \(\mathbf1_S-(|S|/n)\mathbf1\) gives \(|\delta_X(S)|\ge(3-23/8)|S|(1-|S|/n)\ge |S|/16\). This use of expanders is for existence and requires no graph sample to pass an unproved expansion test.

Introduce one bit \(x_v\) at each master vertex and one bit \(z_e\) at each source edge; the legal assignments obey \(x_u+x_v+z_e=0\) over \(\mathbb F_2\) for \(e=uv\). The \(x_v\) are unconstrained; legal assignments are their exact linear graph. Encode each check by the four ternary clauses which respectively exclude its four odd bit patterns. Each variable of a check occurs twice in each sign, so across all checks master variables have six occurrences in each sign and edge variables two in each sign.

Use the even cycle / clause triangle construction from the SAT-to-MIS reduction of note 135, with a new **degree-preserving padding**. Each variable gets a literal 32-cycle, indexed \(\{\mathrm e_i,\mathrm o_i:0\le i<16\}\) with edges \(\mathrm e_i\mathrm o_i\) and \(\mathrm e_i\mathrm o_{i-1}\) modulo 16. If a variable has \(r\in\{2,6\}\) occurrences per sign, put the distinct positive occurrence ports at \(\mathrm e_0,\ldots,\mathrm e_{r-1}\) and the negative ports at \(\mathrm o_0,\ldots,\mathrm o_{r-1}\). Assign a separate triangle to each clause, and its three vertices by one edge each to their specified literal ports. Thus each used port has one distinct triangle neighbor. Unused sites both have indices \(r,\ldots,15\). Give these sites perfect matching chords: \(\mathrm e_i\mathrm o_{i+1}\) for \(r\le i<15\), and \(\mathrm e_{15}\mathrm o_r\). Every endpoint is unused, every unused site has precisely one chord, and there are no collisions with cycle edges: interior \(i+1\notin\{i,i-1\}\), and at the wrap \(r\notin\{15,14\}\). Chords run between opposite parities, hence do not restrict either optimum alternating phase.

The resulting graph has
\[
 N=32(n+m)+3(4m)=98n.
\]
It is simple cubic, connected since all source edges connect their three variable cores by clauses, and nonbipartite due to clause triangles. For completeness it has no false twins (two vertices with exactly equal open neighborhoods). Clause vertices each have two distinct neighbors in their own clause triangle, while cycle vertices have at most one triangle neighbor. Within a clause triangle the two remaining labels distinguish the vertex, and across triangles the two triangle labels belong to distinct triangles. Cycle ports are distinguished by their literal occurrence neighbor (each clause vertex has only one cycle neighbor). Nonports have neighbors in opposite parity of their own variable cycle, so compare only same parity in one cycle. On each parity, non-wrap spare neighborhoods are distinct consecutive triples of indices modulo 16. The wrap even neighborhood has indices \(\{14,15,r\}\), and the wrap odd neighborhood has \(\{r,r+1,15\}\); neither is a cyclic consecutive triple for \(r=2,6\). Thus these neighborhoods are also distinct.

Every variable cycle contributes at most 16 to an independent set, equality requiring exactly one alternating phase (already true before adding any chords). Every triangle contributes at most one. Hence \(\alpha(G)\le16(n+m)+4m=46n\). Interpret the phase choosing all even sites as bit 0 and the odd phase as bit 1. A clause vertex is available precisely when its literal is true, because its opposite truth phase chooses its incident port. Every legal code assignment therefore extends to an independent set of size \(46n\) by choosing one true literal per clause. Conversely every size-\(46n\) optimum attains equality separately in every cycle and triangle bound; it determines a legal code assignment, with no assumption on how true literal ties are chosen.

## 2. Every balanced split sees many common linear bits

Fix *any* maximal independent set \(I\), not necessarily maximum, and a balanced half split \(I=A\sqcup B\). A core is visible on a side when that side contains at least one of its cycle vertices. Each core is visible somewhere: the 32-cycle has at least 20 nonports and all of their neighbors are in that same core, so maximality rules out absence of all cycle sites from \(I\) (in fact this gives at least five core sites in \(I\)). Membership in an optimal set of any **one** marked site in that core determines its phase bit, including if the site is *absent* from the optimum. This is true of arbitrary marks in fixed \(I\); no occurrence-port selection rule is imposed.

Also \(|I|\ge N/4\), since every cubic closed neighborhood has size four and maximality covers the graph. Each half therefore has at least \(98n/8-1/2\) vertices. At most \(4m=6n\) can be triangle sites even over all of \(I\), and at most 16 in a single variable core. Every half consequently sees at least \((98n/8-1/2-6n)/16\ge n/3\) variable cores.

We obtain at least \(hn/100\) independent bits, each computable from the optimal assignment seen on either side:

* **Many shared cores.** If \(s\ge n/12\) cores are visible on both sides, use their phase forms. A form is \(x_v\) or \(x_u+x_v\); every master coordinate occurs in at most four such forms over the entire code. Greedily picking disjoint supports deletes at most eight eligible forms per pick, giving at least \(s/8\ge n/96\ge hn/100\) nonempty independent forms.
* **Few shared cores.** Otherwise assign each exclusive core to its visible side and each shared core to either visible side, arbitrarily. At least \(n/3-s\ge n/4\) variable labels are assigned to each side, even with this arbitrary assignment. Let \(k\) count checks whose three variables are not all assigned to one side. If \(k\ge n/8\), then \(k\ge hn/20\). Otherwise, on the side with the smaller number \(a\) of assigned masters, the total number of assigned variables is at most \(a+3a/2+k\): an assigned edge variable that is not from a mixed check has both masters on its own side, and internal source edges are counted by the cubic \(3a/2\) bound. Because this side contains at least \(n/4\) labels, \(a\ge n/20\). Each source edge crossing the master cut is a mixed check, so also in this case \(k\ge h n/20\). Greedy matching on these source edges retains at least \(k/5\ge hn/100\) checks with disjoint two-master supports. For each such check, add the bits on one side; the result equals the sum on the other side since the full check sums to zero. Either proper nonempty sum in a three-bit check is one of \(x_u,x_v,x_u+x_v\), a nonzero form. Disjoint two-master supports make the chosen forms independent. Each sum is readable from its own side by the assignment of the variable cores to visible sides.

Since master bits are unrestricted, all \(2^r\) common signatures occur among maximum independent sets, where \(r\ge hn/100\) is the number of chosen forms. Upper and lower bounds refer to the same literal graph with its exact parity equations, not a randomized surrogate.

## 3. From common signatures to mutually disjoint full conditional argmax families

Let \(H=G-I\), and keep note 136's exact conditional objective for \(E\subseteq B\):
\[
 C_E=\arg\max_{D\subseteq A} \bigl[|D|+\alpha(H-(N_G(D)\cup N_G(E)))\bigr].
\]
For each common signature \(\beta\) choose any maximum independent set \(J_\beta\) displaying it, and set \(E_\beta=J_\beta\cap B\). These columns are distinct: the phase bits on the \(B\) side, hence the common signature, can be read from \(E_\beta\).

For a fixed \(E_\beta\), a row \(D\) together with an optimal independent set on \(H-(N_G(D)\cup N_G(E_\beta))\) and the column \(E_\beta\) is a **literal independent set** of \(G\) (because \(I\) is independent). Its maximum conditional size is \(46n\): it is bounded by the global maximum, and \(J_\beta\) attains it in this same column. Therefore **every** \(D\in C_{E_\beta}\), not just the row of the displayed witness, extends with \(E_\beta\) to a globally optimal set of size \(46n\). Its common signature computed from A's marks equals the one computed from \(E_\beta\) by the legal parity code. The A reading is a deterministic function of \(D\) alone, including absence of any designated mark. Hence the optimal row families for two different signatures are disjoint, without assuming uniqueness of any clause witness or any conditional optimum.

An explicit hit list needs at least one row for each of the \(2^r\) pairwise-disjoint row families. Substituting \(N=98n\) gives \(2^{hN/9800}\), and \(h=1/16\) gives the claimed exponent. The proof is uniform over all maximal \(I\) and all balanced halves, and works even if one drops columns that are known not to appear in globally optimal solutions. It leaves open an algorithm that preserves only one globally optimal solution rather than hitting every extendable column.

## Replay and scope

Run python3 -B check.py. On K4 it exhausts all 59,007 eligible abstract placements of the ten code cores as A-only, B-only, or two-sided and checks the common-form construction. On physical size 392 and 980 cubic graphs it checks complete cubic degrees, connectivity, and neighborhood distinction and then the lower certificate on 250 deterministic maximal-set splits each (alternates block-ordered and shuffled). It constructs exact maximum witnesses and checks that all selected signatures appear and are read verbatim on both sides. The controls are not used for the infinite quantifiers; they check the formulas and model conventions. This lower bound concerns the explicit B1 row representative interface only, not search for one optimum, extension complexity or general algorithmic lower bounds.
