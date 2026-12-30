# Actual complementary NAE-pair balanced exact-five source: cubic matching, disjoint three-variable phases, and Hall backfill

2026-12-27. This is an actual **nonaffine** local contraction, distinct from the earlier uniform affine-code/parity-row resource hypermatching. A complementary pair of proper signed OR3 clauses is precisely a signed NAE relation, not an affine code. But an actual matching of the NAE-node graph supplies a globally disjoint family of three-variable affine SUBREGIONS that guarantee every matched NAE relation. The external proper width-three source on these phases has degree at most three and admits a Hall provider assignment. The result is exact when the matching is perfect; on the stated compressed high-girth class it is a deterministic near theorem for EVERY actual input, without a YES hypothesis. There is also an exact 2CNF acquisition of phase choices for an arbitrary supplied matching, bypassing the girth condition when the actual external phase constraints permit it. No generic decomposition of arbitrary exact-five source, no claim of raw high girth, no universal NP inclusion.

## 1. Actual formula class and target-free parsing

Start with a proper ordinary signed OR3 formula on n actual variables, each with five occurrences. Assume it has a verified disjoint row partition into complementary pairs and remaining external clauses, such that every actual variable occurs in exactly TWO of those pairs (once in each of the two rows of its pair), and in exactly ONE external clause. A complementary pair on actual distinct roots a,b,c has rows

  (literal_a OR literal_b OR literal_c),
  (NOT literal_a OR NOT literal_b OR NOT literal_c).

The pair is satisfied exactly when its three literals are not all equal (NAE). Its actual two-row defect is zero when NAE holds, and exactly one otherwise. This remains true for arbitrary signed literal patterns, not only monotone NAE. Each actual variable has two positive and two negative occurrences in its two paired relations combined, and one external literal of either sign; thus every variable is truly sign-balanced 3/2.

Let h be the number of actual NAE pairs; since each has three actual root occurrences and each root is in two pairs, 3h=2n. There are m_ext=n/3=h/2 external rows, and the actual count is m=2h+m_ext=5n/3. All rows retained in backfill.

Construct the actual cubic NAE graph H: vertices are the NAE pairs, and each actual variable e is an edge between its two paired relations. No loop: the two pairs are distinct physical row owners and a proper pair has only one occurrence of e per row. Parallel edges possible if two distinct pairs share more than one root. We will explicitly invoke simplicity or girth only when needed. Edges retain physical variable IDs and both actual literal signs at their NAE endpoints; ext(e) is its unique actual external row ID. This is an ordinary signed cubic multigraph with no loops, not the original low-girth incidence graph.

Define the larger COMPRESSED incidence graph I: bipartite between actual variable nodes and the h NAE-pair vertices plus m_ext external row vertices; incidence to the two owning NAE pairs and one external row. It is simple at the variable/factor level. Equivalently consider Berge cycles in this compressed row inventory; Berge length counts factor vertices. Replacing a complementary pair by a single factor is used ONLY to describe graph structure. The original source still contains both physical rows, which will be verified individually.

One transparent acquisition case: group actual proper rows by unsigned triple of root IDs, find exactly two rows with complementary signs in each proposed group, check the remaining rows and the above degree partition. Inputs permitting multiple pairing partitions may use any one verified partition; if none is found by this simple parser, the method is UNKNOWN, not NO. No hidden satisfying word or provider is used.

## 2. Actual matching contraction and phase providers

Take any matching M in H, using genuine edge IDs. Let K be the set of matched NAE vertices and U its unmatched vertices. For each v in K, its unique matched edge g_v lies in M. Its other two incident actual edges lie outside M, counting multiplicity. Choose ONE of those two edges f_v, requiring all f_v to be distinct over the matched vertices. Such a choice always exists by an elementary genuine bipartite matching. Left vertices are K, right vertices are the actual non-M edge IDs, and each left vertex has two distinct candidates. Each right edge has at most two candidate endpoints. For a left subset S, counting its 2|S| incidences gives 2|S|<=2|N(S)|; Hall's theorem supplies a left-saturating matching. This proof works for a loopless multigraph, including parallel actual edge IDs.

For every matched edge g=uv, form the triple of actual variables

  X_g={g,f_u,f_v}.

They are distinct: f_u,f_v are distinct by the acquired SDR and neither lies in M. Different matched edges' triples are disjoint, since all chosen non-M edges distinct and all matched edges distinct. Put each remaining actual variable in a singleton block. These blocks partition ALL actual variables, every block size at most three.

Within block X_g, with actual local signs at u and v, require

  literal_{u,g} XOR literal_{u,f_u}=1,
  literal_{v,g} XOR literal_{v,f_v}=1.

The two independent tree equations relate distinct variables with g as common center. They impose no restriction on g's chosen Boolean phase value and determine each leaf from it; either phase gives a genuine local assignment. All matched NAE vertices are now satisfied regardless of the third actual literal, because two of their real literals are opposite. This guarantees BOTH physical OR3 rows in each matched pair. The two-block signs are actual fixed affine offsets, no assumed sign consistency around H or global graph coloring. Singletons are free actual phase bits.

Substitute the acquired phase readouts into the actual external OR3 rows. Each phase appears in at most three external positions because it controls at most three original variables and every variable occurs externally once. If every external row has three DISTINCT phase IDs, this is a proper ordinary OR3 formula of maximum occurrence at most three. Satisfy it by genuine Hall provider assignment: left actual external rows, right actual phase IDs, three incident IDs per row, each right ID occurs at most three times. For any left subset S, 3|S|<=3|N(S)|. Find a left-saturating matching, and set each assigned phase bit to make its actual chosen signed literal true. No phase is assigned twice, so this is consistent for arbitrary signs; set remaining phases arbitrarily. Backfill every block and verify all original physical rows.

Thus a no-repeated-phase grouping gives an actual word with at most |U| false rows (one per unmatched complementary pair), and none in external rows or matched pairs. When M is perfect the output is exact SAT. These are actual physical counted defects, not the number of violated compressed relations times an unjustified factor.

In particular if the compressed incidence graph I has Berge girth >3, no external row can contain two roots in one triple X_g. Two roots in X_g have an actual incidence path through at most two distinct matched NAE vertices (leaf-center or leaf-center-leaf); joining them through the actual external row gives a real compressed Berge cycle of length at most three. Since each external row is proper in the original root IDs, it cannot repeat a singleton. This proves the no-repetition condition independently of which SDR is selected. No high-girth assertion about the original OR3 incidence graph: each complementary pair produces actual short cycles there.

If H is simple cubic and bridgeless, the classical Petersen perfect matching theorem gives a perfect matching, hence exact output whenever the actual phase condition holds. A supplied or found perfect matching suffices, without needing to assert bridgelessness. For a perfect matching, the non-M edges form a 2-regular loopless multigraph (cycles, including a 2-cycle of parallel edge IDs). One may equivalently orient each cycle cyclically and take its one outgoing edge at each vertex; this is a convenient explicit SDR. The proof above is stronger, using Hall and allowing unmatched vertices.

## 3. Universal near bound for the defined compressed high-girth class

Choose a maximum ordinary matching M of the actual loopless cubic H. Let g_H denote its ordinary graph girth, allowing parallel-edge length-two cycles if present. Under the compressed Berge >3 assumption H is in particular simple and triangle-free: an H cycle on distinct NAE vertices and actual edge IDs is precisely a compressed Berge cycle of the same length. More generally assume g_H>=4 for the following convenient forest counting. A cubic finite graph necessarily has a cycle.

By the Tutte--Berge formula the number of unmatched vertices of a maximum matching is

  |U|=max_{S subset V(H)} (odd(H-S)-|S|).

For any S and an odd connected component C of H-S with |C|<g_H, the actual induced component is a tree (otherwise its cycle length at most |C| contradicts girth). Therefore its number of actual edges to S is exactly

  3|C|-2(|C|-1)=|C|+2>=3.

This counts original cubic incidences, not degrees in the induced component. Distinct components use distinct crossing edges and the total number of edges leaving S is at most 3|S|. Hence there are at most |S| such small odd components. All other odd components contain at least g_H vertices and thus are at most h/g_H. Consequently

  odd(H-S)-|S| <= h/g_H,

uniformly over S, so |U|<=floor(h/g_H). No expansion, bipartite, or bridgeless premise was used in this bound; the actual girth/tree condition suffices. In disconnected H the same argument applies to all components, including S empty.

Combine with the exact physical phase backfill in §2 when compressed I has Berge girth>3. For EVERY input of this particular formula class there is a deterministic polynomial output of actual source defect B satisfying

  B <= floor(h/g_H),    B/m <= 2/(5g_H).

Maximum matching, Hall SDR, Hall external provider matching and actual backfill are all polynomial. The row count m=(5/2)h was verified in §1. This is an unconditional near theorem INSIDE the defined paired source class; if g_H grows, the attainable defect fraction tends to zero even on instances not promised SAT. In particular the class itself does not contain fixed positive-gap NO instances with g_H→infinity under these compressed conditions. It therefore cannot be the target of a standard fixed-gap promise-preserving compilation of arbitrary YES/NO with growing g_H on all outputs. This is a mathematical emptiness issue, not a complexity conjecture. The raw physical incidence girth is always small because of the actual complementary pairs, and no arbitrary randomized high-girth RAL reduction is asserted to yield this source shape.

For a verified Petrank source image the earlier physical source witness backfill can separately translate actual B to a native near word, with the previously proved explicit constants. This new result does not change the source gap or assume every Petrank source has the paired structure.

## 4. Exact 2CNF acquisition avoiding repeated phases without a girth assumption

For a FIXED actual matching M, one can mechanically seek the SDR of §2 which has no repeated external phase at all, even on low-compressed-girth inputs. This is precisely a 2SAT condition.

For each matched NAE vertex v introduce one Boolean choice, with its two opposite literals denoted y_{v,e} for the two actual non-M candidate edge IDs. Exactly one is true by definition (one Boolean, opposite literals). For every actual non-M edge e that is a candidate at both matched endpoints v,w, impose

  NOT y_{v,e} OR NOT y_{w,e}.

These are exactly the SDR conditions. If only one matched endpoint is present, no such clause is needed.

For every true matched edge g=uv, we additionally enforce that the three external row IDs of its block X_g are all distinct. At endpoint v=u or v, forbid candidate choice y_{v,e} (a unit clause) whenever ext(e)=ext(g). And for every candidate pair e at u, f at v, add

  NOT y_{u,e} OR NOT y_{v,f}

if ext(e)=ext(f). Every equality is tested on actual external row IDs. These constraints are valid even with parallel edges, when the same candidate physical edge may be proposed by both endpoints (already excluded by SDR).

There are O(h) clauses, as each candidate set size two. The resulting formula is satisfiable exactly when there is an SDR whose triples have distinct external-row IDs: every forbidden repetition is either center-leaf or leaf-leaf in one actual block. Between different blocks phase IDs differ automatically. A singleton touches only one external row. Conversely every desired SDR gives all the unit/binary choices. Ordinary 2SAT both decides this scoped acquisition and supplies the actual f_v; then §2 applies. This is a target-free search over ALL fixed-M phase choices, not just an arbitrary orientation of the 2-factor chosen and hoped to work. It is not a claim that there always exists a useful M across arbitrary H/external labels.

### Scoped paid and exact Hall extensions

For any actual set P of external rows that may be paid, drop exactly the avoidance units/pairs whose equal external ID lies in P; keep ALL SDR constraints. A satisfying 2SAT assignment gives proper width3 phase rows outside P, each phase occurrence at most3, so Hall satisfies all those rows. Output defect at most |U|+|P|; after backfill evaluate every paid external row too (some may happen true). The matching M is held fixed, and actual protected rows are not lost. P=all external rows is always feasible by the unconditional SDR Hall proof. One may search P by an actual contradiction-path owner branching scheme: an unsatisfiable 2SAT instance contains mutually opposite literal paths in its implication graph; if the SDR-only background is satisfiable, this witness must involve at least one avoidance constraint owned by an external row. Every successful paid set extending the current state must delete at least one of these actual owner rows (otherwise the two contradiction paths remain). Branch on the distinct actual ext owner IDs of the witness and recurse with reduced budget. A measured uniform witness owner count c yields exact acquisition within paid budget p in O(c^p poly(input)) node work; a large or capped tree is UNKNOWN, not proof that no original satisfying source word exists. No universal small p or c.

Even if a repeated-phase-free grouping is impossible, any acquired actual grouping may be evaluated more permissively: simplify each external row by substituting its signed phase literals, drop tautological rows, and collapse identical literal repetitions. Find a maximum row-to-distinct-phase matching on the remaining nonempty rows (now of widths <=3, not necessarily saturating). Assign selected phases to make their matched signed literals true, exactly as before. This guarantees at most the measured Hall deficiency in additional external row defects; unmatched rows can coincidentally be true. This can succeed exactly even when the stringent no-repeat 2SAT fails. This is a sufficient provider algorithm, not an equivalence to the full residual phase SAT problem.

## 5. Explicit growing high-width true balanced exact-five carrier

Here is a deterministic physical family on which the nonlinear contraction is exact even with genuine large geometric width, not a small separator example. Take an even t-by-t toroidal square grid, t>=8 so its degree-four graph is simple. Replace every grid vertex by a cycle of four distinct port vertices, one per compass direction. Retain the real grid adjacency by an edge between the corresponding ports of the two adjacent cycles. The resulting H is a simple cubic graph, with h=4t^2 vertices and n=6t^2 edges. Its connecting grid edges form a perfect matching (one connecting edge incident to each port). Its remaining edges are the disjoint four-cycles. There are no triangles: any cycle using a connecting edge must use at least two connecting edges, and these edges are a matching, so a triangle cannot contain both; a single connecting edge cannot close through interior edges of two different blocks. A cycle only using block edges has length four. Contracting the four-cycles recovers the real torus grid, which has unbounded treewidth. No high ordinary girth claimed for this carrier (H girth four).

Create one actual source variable per edge of H. At each H vertex add the two actual complementary OR3 rows on its three incident edge variables, for example all positive and all negative (arbitrary opposite local signs also allowed). They are proper distinct physical rows; distinct H vertices cannot own the same unsigned triple because H is simple. Every variable now has exactly two positive and two negative occurrences in these four actual rows.

Partition the actual H edges into triples whose pairwise distance in the line graph of H is greater than two. This can be done in deterministic polynomial time for all sufficiently large t by a simple Hall argument, no hidden target or random trial. The line graph has maximum degree four, so its square (edge-pair conflict graph for distance<=2, distinct edges) has maximum degree at most 4+4*3=16. Divide the n edge IDs by a fixed order into three sets A,B,C each of size b=n/3=2t^2>=128. First match A to B allowing pairs only if nonconflicting. Every vertex on either side excludes at most16, so each degree is at least b-16>=b/2; equal-size bipartite minimum degree >=b/2 guarantees a perfect matching: every subset of size<=b/2 sees >=b/2 neighbors, and a larger subset cannot miss any opposite vertex. Next match these b A-B pairs to C requiring the C edge nonconflict with BOTH pair members. Each pair excludes at most32 C vertices, and each C vertex excludes at most16 pairs (each conflicting A or B edge lies in exactly one pair), so both degrees at least b-32>=b/2. Hall again. These matches give a genuine partition into triples with required distance, explicitly verified.

For each triple add one external proper OR3 clause, with arbitrary actual literal signs. Every variable now has exactly five occurrences (3/2 sign balance). There are m_ext=2t^2 external clauses, 2h=8t^2 internal physical rows, total m=10t^2=5n/3. The external rows are disjoint on roots, and no external triple equals an NAE triple. Thus all actual physical rows are proper and distinct.

The compressed incidence graph I has Berge girth>3: a short cycle using only NAE factors would be an H cycle of length<=3, which does not exist. Two external factors cannot be consecutive in a Berge cycle because no root belongs to two external rows, hence a cycle of length<=3 cannot include two external factors. A cycle of length two or three containing exactly one external factor would connect two distinct roots of its triple by a path through one or two NAE factors; those H edges have line-graph distance<=2, ruled out by the construction. Therefore every actual perfect M (not only the known port connecting matching) leads via Hall to an exact SAT output. The fixed parser of §1 finds the NAE pairs by grouping unsigned triples: their rows are exactly the two complements, and no external row shares those triples.

Physical high width is genuine: retain a single physical row per complementary pair and its incident edge-variable nodes, delete external row nodes and unused pair rows. The remaining actual incidence graph is the subdivision of H (each actual edge variable subdivides its H edge). Hence H and therefore the real torus grid are minors of the true physical formula incidence graph. This proves growing width without pretending the physical graph has high girth or that grid width alone makes it hard. Exact physical source solving here is by matching + nonaffine NAE contraction, not treewidth or affine-code projection of all solutions. The method may retain only a subset of true NAE assignments: it is existence-safe for the described construction since the external Hall backfill always exists, not an assertion that arbitrary exact targets belong to this chosen affine phase chart.

## 6. Scope

The core new mechanism is an actual nonaffine source factor bank, local conversion to two independent XOR equations per matched pair of NAE nodes, and global disjoint three-variable phase acquisition by graphic matching plus Hall. The compressed-girth near fraction is uniform for this explicitly defined source class, not a conditional unknown-target guarantee; the fixed-M 2SAT scheme broadens practical acquisition beyond the girth assumption. In arbitrary balanced exact-five/Petrank sources complementary NAE pairs with this exact incidence pattern may be absent, or the fixed-M phase/Hall parameters may be bad. No universal existence of a useful decomposition, no source-independent gap reduction into this now-shown-near class, and no NP complexity inclusion follow.

Independent audit requested; mathematical theorem and explicit growing analytical carrier only, no new raw simulation. Standard matching, Tutte--Berge, Hall and Petersen theorems are classical backends, not claimed new.
