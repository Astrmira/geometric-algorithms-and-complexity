# The final two-universal sigma-two minimum counterexample has at most eleven roots

## Scope and exact conclusion

Assume there exists a minimum-cardinality counterexample to J≥n among the hereditary sigma≤2 class of pair-consistent three-order stocks. By the prior sigma≤1 exclusion, sigma monotonicity under deletion, the no-/one-/three-universal sigma-two exclusions, and all-loop-role count theorem, the sole remaining possibility has exactly two universal loops (rotate to roles1 and 2, at P,Q). Its nonuniversal role0 has at least two loops and a nonloop, hence g0≥3. Here J=n−1=Σg, all single deletions preserve J and all ordinary maximum-chain heights. Its two opposite inner compatibility matrices each have exactly one pair: (F,G) in E0/E1, (H,F') in E2/E0. The only exceptional boxes outside the three extreme lines are (F,G,Q),(F',P,H), and no counted box contains both a role1 nonanchor and a role2 nonanchor. By the already-proved central bound, g0≤4.

We prove the remaining necessary inequalities
   min(g1,g2)=2, max(g1,g2)≤4,
hence 8≤n=g0+g1+g2+1≤11. When one outer height is two, there are at least three mutually disjoint ordinary pairs in that role, another necessary condition. This analytic bound is for a minimum counterexample; it is not an arbitrary-stock height assertion. A separate exact compiler eliminates the finite interval.

## 1. A forbidden mixed box constrains every two-step path

Let z→x be ordinarily increasing in role1 (c,d increasing) and x→y ordinarily increasing in role2 (d,a increasing). In particular d_z<d_x<d_y and the three roots are distinct. The first ordinary pair has a rank-two spanning rectangle and gives a nonanchor role1 arc g=(C,D) with C≥c_z,D≤d_x. The second gives a nonanchor role2 arc h=(E,A) with E≥d_x,A≤a_y. Thus D≤E.

We claim necessarily y→z is an ordinary0 pair. Otherwise, because d_z<d_y, pair consistency says either z→y is ordinary1 (c_z<c_y,a_z>a_y) or z→y is ordinary2 (a_z<a_y,c_z>c_y). In the former case z itself belongs to the role0 rectangle with input threshold max(a_z,A), output threshold min(c_y,C): A≤a_y<a_z, and C≥c_z. In the latter case y itself belongs to that rectangle: a_y≥a_z,A, and c_y<c_z≤C. The rectangle is therefore nonempty, hence contains a critical f=(u,v) with u≥max(a_z,A), v≤min(c_y,C). The triple (f,g,h) genuinely counts. All three overlaps v≤C, D≤E, A≤u hold, and y is an actual lower source witness (a_y≥A,c_y≥v,d_y≥D); z is an actual upper target witness (a_z≤u,c_z≤C,d_z≤E). Both g and h are nonanchors, forbidden by the two-exception hypothesis. Therefore the only possible comparison is y→z in ordinary0.

Now the spanning role0 rectangle of y→z has rank at least two. Every f-arc therein has input≥a_y≥A and output≤c_z≤C, thus overlaps h and g separately. With the universal third anchors these pairs are counted. The unique inner pairs imply there are at most two eligible f arcs for the fixed g: O0 and F (and the second exists only when g=G). Likewise for h they can only be I0 and F' (the second only when h=H). Since at least two arcs lie in the rectangle, both sets must be those two arcs and equal:
   {O0,F}={I0,F'}.
As O0≠I0 and F≠O0,F'≠I0, this forces F=I0,F'=O0. Moreover both O0 and I0 are in that spanning rectangle, yielding the exact endpoint bounds
   a_y≤in(O0),   c_z≥out(I0).
These conclusions apply to every ordinary1→ordinary2 path, with no minimality assumption beyond the two-exception setup.

## 2. Large outer heights and the endpoint chains

Suppose g1≥3. Then E1 has at least two nonanchors. Since only G can participate in any inner compatibility pair with E0, choose a nonanchor g*≠G. It has no inner neighbor; therefore in(g*) is strictly below every role0 output except possibly O0. For a first root x of any maximum ordinary1 chain, its spanning rectangle contains all g1 arcs, so c_x≤in(g*) and c_x is strictly below all role0 outputs except O0. The only possible role0 arc active at x is O0; a root has rank at least one at its own cut, so O0 is active.

Two distinct such first roots cannot compare ordinarily in role1, since prepending the smaller to a maximum chain starting at the larger would increase its length. They cannot compare ordinarily in role0 because their low-c prefix has critical rank one (only O0). Thus all these first roots form an ordinary2 chain. Height robustness supplies at least two distinct first roots. Their common active arcs O0,P in the other two roles give at least two counted h arcs in their actual crossing rectangle, with last root source and first root target. No non-Q arc with pair (O0,P) belongs to the extreme lines, since the role2-varying line fixes I0 instead. Therefore the unique exception (F',P,H) must have F'=O0.

Dually if g2≥3, some nonanchor h*≠H has output strictly above every role0 input except I0. At any last root y of a maximum ordinary2 chain, a_y≥out(h*), so the only active role0 arc is I0. All such last roots form an ordinary1 chain (they cannot be comparable in role2 by maximality nor in role0 by the high-a rank-one suffix). At least two distinct ones yield at least two counted g arcs at fixed pair (I0,Q), forcing F=I0.

If both g1,g2≥3, both anchor identities hold. Let X be all possible first roots of maximum role1 chains and Y all possible last roots of maximum role2 chains. The strict endpoint bounds just proved, plus activity of O0,I0, give for every x∈X,y∈Y
   a_x≤in(O0)<a_y,    c_x<out(I0)≤c_y.
Hence every X→Y pair is ordinary0 (the sets are disjoint). No x∈X can occur on any maximum role2 chain, since that chain contains a Y root and all its own pairs must be ordinary2. Similarly no y∈Y can occur on any maximum role1 chain.

If a maximum role1 chain and a maximum role2 chain intersect at x, then x is not first in the role1 chain and not last in the role2 chain. Choose z earlier in the former and choose y, the last root in the latter. The preceding path lemma yields a_y≤in(O0), contradicting the strict Y bound. Thus **every** maximum role1 chain is disjoint from **every** maximum role2 chain.

Single-deletion height preservation gives two disjoint maximum ordinary chains in each role (the layered ordinary maximum-chain DAG has no single separating vertex, so integral vertex-capacitated maxflow is at least two). The preceding disjointness means the four chains are mutually disjoint across both roles. Hence n≥2g1+2g2. Because n=g0+g1+g2+1 and g0≤4, this yields g1+g2≤5, contradicting both≥3. We conclude one outer height is exactly two, since all banks have a nonloop.

## 3. The other outer height is at most four

Assume g1=2 (the dual argument exchanges the roles). Pick two vertex-disjoint ordinary2 maximum chains of length g2. Each is an F0-chain: all its pairs are comparable in ordinary2, so in the opposite-coordinate role0 F order they are comparable and not ordinary0. Partition S into these two F0-chains plus the n−2g2 remaining singleton chains. Any ordinary0 chain meets each F0-chain in at most one root. Consequently
   g0 ≤ 2+n−2g2 = g0+5−g2,
since n=g0+g2+3. This gives g2≤5.

If g2=5, the partition contains exactly g0 chains. There is a singleton because the number of remaining roots is n−2g2=g0−2≥1. Delete such a singleton; the same partition restricted to the remaining roots has only g0−1 chains, so the ordinary0 height strictly drops. This contradicts the necessary height robustness. Hence g2≤4. Symmetrically if g2=2 then g1≤4. This argument is simpler and stronger than the earlier tentative directed-path-cover bound and does not need to handle any degree conflicts.

Now g0∈{3,4} and the outer tuple is (2,k) or (k,2) with 2≤k≤4. Thus 8≤n≤11.

## 4. Extra minimum-counter matching condition when an outer height is two

When g1=2, the two distinct fixed-other-pair buckets (O0,Q) and (F,Q) have full varying-role1 height two: the first is the complete extreme line; the second contains both P,G by its unique inner pair, and there are exactly two role1 arcs. If deleting at most two roots were to meet every ordinary1 pair, it would reduce the role1 global height to at most one. Replacing only role1's bank by the smaller stock while holding all other arcs and witnesses fixed drops at least one in **each** of these distinct full-height buckets. By the canonical bucket cumulative-rank monotonicity, no other bucket increases, and later bank and witness restrictions cannot compensate. Hence J would drop at least two. In a smallest counterexample with J=n−1, deleting k≤2 leaves a proper stock of size n−k, so J can drop at most k−1≤1. Contradiction.

Thus a vertex cover of the graph of ordinary1 pairs needs at least three vertices. This graph is bipartite: no root can have both an incoming and outgoing ordinary1 edge, since that would be a chain of length three, contrary to g1=2. Equivalently use the two-layer ordinary-path DAG with unit vertex capacity. By integral bipartite maxflow–mincut, the minimum vertex cover is the maximum number of disjoint ordinary1 pairs. There are therefore at least three mutually vertex-disjoint pairs. The role2 statement is dual. This condition is not needed for the simpler n≤11 bound but is a valid additional prune.

No finite computation is used in this proof. The exact n≤11 finite exclusion is documented separately.
