# Exact paid mixed-tag recognition can encode cubic independent set even on a known native YES

2026-12-28. NAV, strict analytic scope boundary for unknown mixed-operation tag acquisition. The earlier exact feasible tag-CSP recognition is polynomial, and the common NU robust theorem gives a conditional near-comparator guarantee, but optimal weighted tag deletion should not be confused with ordinary tag feasibility. No new raw stock or high-girth transfer used here.

## 1. Signed AND table has one possible mixed tag tuple

Let S be the complete Boolean truth table of z=x AND y on its three distinct coordinates. Suppose symmetric idempotent ternary operations p_x,p_y,p_z preserve S coordinatewise. Restrict all three input tuples to y=1. Then z=x and idempotence gives p_y(1,1,1)=1, so preservation implies p_z(a)=p_x(a) for every ternary Boolean input word a. Restrict instead to x=1 to obtain p_z=p_y as well. Denote the common operation p, which belongs to {A,O,M,X}.

Preservation of the full relation now gives p(a AND b)=p(a) AND p(b) for every two ternary Boolean words a,b, with coordinatewise AND on the input words. Thus p is a meet homomorphism. It sends 111 to 1 and 000 to 0. By symmetry its outputs on the three coatoms of the ternary cube (one zero position) are equal. If these outputs were all 1, their meet 000 would have output 1, contradiction. They are all zero. A meet homomorphism is monotone (if a<=b then a=a AND b, and p(a)=p(a) AND p(b)); hence every non-111 word, being below some coatom, has output zero. Therefore p=A=AND3. Conversely coordinatewise AND3 preserves the graph of AND. So S has exactly one admissible tag tuple (A,A,A).

More generally write the signed gate relation
\[
x_o\oplus s_o=(x_i\oplus s_i)\wedge(x_j\oplus s_j)
\]
where o is one selected output port, i,j its two input ports, and s_i,s_j,s_o in {0,1} are fixed signs. Changing the Boolean coordinate orientation by complement conjugates any ternary operation p to its dual p^d(a,b,c)=1-p(1-a,1-b,1-c); this interchanges A and O and fixes M,X. The equation is a coordinatewise orientation of S. Accordingly its unique tag tuple is A at precisely the zero-sign ports and O at the one-sign ports. No other M/X choice, including a mixed one, avoids this forced prescription.

## 2. Arbitrary proper cubic graph becomes the exact tag conflict graph

Let G be any connected simple cubic graph on t vertices, so t is even and G has 3t/2 edges. Make one actual shared Boolean label x_e for each edge. Each vertex will supply a three-port signed AND factor on its three incident edge labels, with no repeated port.

Construct an orientation of G with each vertex indegree in {0,1,3}. Greedily choose a maximal independent vertex set S_0. Orient every edge incident to S_0 toward S_0; its vertices have indegree three. Each vertex outside S_0 has at least one neighbor in S_0, so the induced subgraph outside S_0 has maximum degree at most two. Orient each residual path in a linear direction and each residual cycle cyclically; isolated vertices need no edges. Every outside vertex now has indegree at most one, since all edges from it to S_0 point outward. This is an explicit polynomial construction, independent of the maximum independent set.

At a gate vertex, for each incident edge put sign s=1 at its head and s=0 at its tail. By the orientation, the local signs have Hamming weight 0,1,or3. We may select an output port such that the all-zero ORIGINAL port tuple satisfies the signed gate:
- With sign weight zero, choose any output; all transformed bits zero.
- With sign weight one, choose the one-sign port as an input and either zero-sign port as output. The other input has transformed bit zero, so the AND output is zero.
- With sign weight three, choose any output; all transformed bits one.

Each selected complete signed AND relation is therefore nonempty, has four allowed tuples, and is satisfied by the same all-zero assignment of every shared label in G. This global original CSP is a known YES, not a hard satisfiability carrier.

By Section 1 its true unique mixed tag tuple prescribes O at every incoming edge and A at every outgoing edge. Two neighboring gates prescribe opposite tags on their one shared x_e. Non-neighboring gates have no shared coordinate. For any retained set of gates, one globally consistent variable-specific mixed tag assignment exists iff its vertices form an independent set in G:
- Adjacent retained vertices demand A and O on the same actual label, impossible.
- For an independent vertex set, assign every touched edge label the tag prescribed by its single retained endpoint, and choose arbitrary tags on untouched labels. All retained gates are preserved.

Consequently the maximum number of retained entire gate factors under common mixed-tag feasibility is exactly the maximum independent-set size alpha(G); the minimum owner count to delete is t-alpha(G). This reduction concerns the EXACT structural tag-deletion comparator, not original CSP satisfiability. Already for proper cubic graph families it can contain the entire ordinary independent-set optimization, despite every factor independently admitting its unique tags and a known global Boolean YES. No new general decision-hardness theorem is needed for the scope boundary.

## 3. Explicit positive exact-one source and genuine cubic physical realization

The gate menus above may be realized by actual complete positive exact-one gadgets. For each factor, enumerate its four true allowed ORIGINAL port tuples t^(1),...,t^(4). Introduce four private selector labels b_1,...,b_4, a private complement pair u,u', and three private complement labels for the three shared port bits x_k, denoted x'_k. Use one shared forced-zero label F, acquired from the three positive logical exact-one rows
\[
(P,F,G_0),\quad(P,F,H_0),\quad(P,G_0,H_0).
\]
Their exact-one equations imply F=G_0=H_0 by subtraction; P+2F=1 with Boolean bits forces P=1 and all three others zero. These are four fresh distinct logical labels.

For each gate add these nine positive logical rows:
1. The three selector rows (b_1,b_2,u), (b_3,b_4,u'), (u,u',F).
2. One complement row (x_k,x'_k,F) for each of the three ports, giving three rows.
3. One readout row per port, giving three rows. If the port has bit one in exactly two allowed tuples, say selectors b_a,b_b, use (x'_k,b_a,b_b). If it has bit one in exactly one tuple, use (x'_k,b_a,F). If it has bit one in exactly three allowed tuples (a unique zero tuple b_d), use (x_k,b_d,F).

For any signed AND table, both inputs have exactly two one values among its four allowed tuples; its output has one or three ones, depending on output sign. Thus these readout cases are exhaustive. Every logical row contains three distinct variables. The selector equations and u+u'=1 force sum_l b_l=1, so exactly one allowed tuple is selected. The readout rows impose each actual original port bit equal to the corresponding selected tuple bit. Conversely every allowed tuple extends by its one-hot selector, complement labels and the forced u,u' values. This is a complete exact table gadget with all private labels private to that owner, aside from the common fixed F. It does not introduce any unverified projection.

There are R=9t+3 logical exact-one rows and V=(3t/2)+9t+4 logical labels: the edge labels, nine private labels per gate (four selectors, two u labels and three port complements), and four force labels. All rows are distinct because their private labels and selector positions are distinct, except that force rows have only their own fresh labels and are themselves distinct. The logical incidence is connected: every gate's complement/selector rows meet the common forced zero, the readout rows connect internally to selectors and ports, and the force rows connect to the same F. All source labels occur. The all-zero shared edge assignment selects a legitimate tuple in every gate by Section 2 and so has a complete Boolean exact-one source solution.

For clarity the standard factor-21 occurrence-cloud cubic compiler can be verified directly here. For each logical variable v of occurrence count d>=1, index its occurrences 1,...,d. Choose a connected 3-regular bipartite multigraph on d left and d right vertices (e.g. two parallel incidences from left i to right i and one incidence to right i+1 cyclically; for d=1 three parallel incidences are allowed in this auxiliary graph). Each of its 3d edges is a DISTINCT material clone. Each logical row is replaced by three payload rows, assigning the three clones at each relevant left occurrence vertex bijectively to its three payload copies.

For each left and right cloud vertex, its three incident clone IDs are distinct. Add two fresh private material labels a,b and the three physical rows (clone,a,b) for its three distinct incident clones. All these physical rows are proper distinct triples; distinct private label pairs distinguish different cloud vertices even if the auxiliary multigraph has parallel edges. Their equations force the three clones equal. Each clone occurs once in a payload row and once in each of its left/right cloud vertex groups: degree exactly three. Each new private material appears in the three rows at its cloud vertex: also degree three. Every physical row has size three. Connected auxiliary clouds propagate equality to every occurrence of one logical variable; since the logical source is connected, the physical incidence graph is connected. No claim that the resulting graph has growing girth.

There are 3*3R=9R clone materials, 2*3R=6R cloud vertices each contributing two private materials, totaling 21R materials. Rows number 3R payload plus 3*6R cloud rows, also 21R. Thus the actual proper square cubic native inventory has
\[
N=21(9t+3)=189t+63.
\]
Any logical Boolean assignment lifts by assigning its common logical bit to all its clones; at each cloud vertex choose private a,b with sum equal to one minus the clone bit. Conversely every physical exact word forces coherent clones, so logical exactness is recovered from the payload rows. This gives exact complete canonical table semantics. For a true exact physical word every physical row has one selected material, so by the actual degree-three identity its weight equals N/3; it is legal. The source above therefore gives a genuine native YES.

One may group 21 physical rows per original logical row: its three payload copies, the three cloud-row group at each of its three left occurrence vertices (nine rows), and the three cloud-row group at each of its three correspondingly indexed right occurrence vertices (nine rows). These actual groups partition the physical rows. A right group may touch clones whose payloads belong to a neighboring logical occurrence, but in the canonical logical assignment all those clones are equal by construction; grouping does not assert disjoint variable scopes. Its cost is still the actual owned row count. The exact physical owner cost of one nine-row gate group is therefore 189, with 63 further physical rows owned by the force gadget.

The semantic factor bank is the explicitly verified gate relation on its three actual logical labels, plus the known force-zero backfill. For the retained-canonical relaxation, given any shared edge assignment satisfying the retained gate relations, choose private witnesses for all retained gates and arbitrary private values for omitted gates, keep the true force pattern, and repeat each logical label throughout its cloud. All cloud rows (including those of omitted gates) satisfy by the chosen private cloud bits; every retained gate's logical rows are true, hence its payload rows are true. Only physically paid gate owner rows can fail. This is precisely the complete canonical backfill convention, not a claim that arbitrary physical words satisfying a partial bank must still be coherent.

With these uniform conservative whole-owner weights, the minimum actual paid gate-owner mass to obtain common mixed-tag compatibility of the chosen semantic bank is exactly
\[
189(t-\alpha(G)).
\]
This counts removal of the entire specified semantic factor and its owned physical rows. Different stronger semantic decompositions, partial row payments, or unrelated algorithms might do much better; the equality is not an optimal physical defect theorem. The 63 force rows remain canonically exact and need no tag choice. The ideal all-zero logical target already existed, so this family puts no limitation on solving the native YES itself. We do not claim high-girth transfer of the paid comparator invariant.

# Scope

The four-domain tag CSP has a polynomial exact feasibility algorithm and a shared genuine NU term; the earlier robust algorithm is conditional on a favorable paid comparator. Here the exact whole-factor deletion comparator is as expressive as cubic independent set, even when every local factor's allowed tag tuple is unique and the original positive source is a known proper cubic YES. This is a meaningful limitation of optimizing that particular structural certificate, not a lower bound on the underlying native solver or the universal NP-inclusion objective.
