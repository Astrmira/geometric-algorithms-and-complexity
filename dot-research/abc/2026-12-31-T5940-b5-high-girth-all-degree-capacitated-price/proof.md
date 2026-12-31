# All-degree exact marked-rim paid price for line graphs of girth-at-least-five original graphs

## Main theorem

Let G be a finite simple graph of girth at least five (forests included), with arbitrary original degrees. Set H=L(G), whose old vertices are the original edges. Fix any marked circular order in the original actual signed disk model, with distinct old roots on the same rim, all matched poles and comparator edges physically planar, and no direct old-old comparison. Assume H is realizable in that order. Equivalently, by the previously proved fixed-order line-graph theorem, demanded chords from different original vertex stars do not properly cross. Define

  c_v = min(2, d_v-1) for d_v=deg_G(v)>0, and c_v=0 when d_v=0;

and let nu_c(G) be the largest cardinality of a subset of DISTINCT original edges F with deg_F(v) <= c_v at every original vertex. Then the exact minimum paid matching-pair budget for this marked order is

  t_min(H) = sum_{v:d_v>0} (d_v-1) - nu_c(G).

There is no original-degree or demand-degree restriction. The degree-capacity at every original vertex of degree >=3 is exactly two in this formula. This generalizes the already proved arbitrary-degree lower m-nu(G) and the exact degree-three and degree-four price theorems, with a new circular quartet-rank lemma for the lower and a two-designated-endpoint physical spine for the upper. The result is only for the indicated NO-DIRECT COMMON-RIM model and girth-at-least-five original incidence. The free-old-placement clique capacity 2t belongs to a different model, and the present theorem does not claim new prices for original graphs with triangles or squares.

## 1. A sharp abstract circular quartet rank

Let n>=4 distinct roots be circularly ordered. We have a finite family of signed partial coordinates; each has disjoint plus and minus root sets, both consecutive intervals of the circular order (possibly empty, possibly not covering all roots). Suppose:

(I) no two coordinates are shattered by four roots forcing all four combinations of their two signs;
(II) for every quartet a,b,c,d in circular order, at least one coordinate has opposite signs on a,c and on b,d (the alternating diagonal pairs).

Then at least n-3 coordinates are required to cover all quartets. More precisely, at least n-3 coordinates for which both sign sets contain at least two roots are required. These are the only ones capable of covering a quartet. This bound is sharp even abstractly: in linear order 0,...,n-1 use each of the n-3 full nested splits [0,i-1] versus [i,n-1] for 2<=i<=n-2. For any a<b<c<d one of these splits lies between b and c, and nested full splits cannot shatter.

**Proof by induction on n.** At n=4 at least one coordinate witnesses the only quartet. For each larger n discard coordinates with a side of size less than two, since they witness no quartet. Let q be the remaining number. The interval and nonshattering properties are inherited by every induced subset and by every subfamily; the circular order on a subset is the order inherited by removing other roots.

If one remaining coordinate has a side of exactly two roots, remove one of those two roots. This coordinate witnesses no quartet on the n-1 remaining roots. All quartets on the remaining roots were already covered, so their witnesses can be taken from the other q-1 coordinates. Applying the induction hypothesis gives q-1 >= (n-1)-3; hence q>=n-3.

Otherwise every remaining coordinate has both sides of size at least three. For each consecutive circular gap, choose the four consecutive distinct roots a,b,c,d with that gap between b and c. A witness for their alternating diagonals must split them either as ab|cd or as ad|bc: a,c have opposite signs and b,d have opposite signs, so these are exactly the two partitions. In the latter case the sign interval containing b,c avoids their immediate outside neighbors a,d and must equal exactly {b,c}; this contradicts both sides having size >=3. Hence at every gap the chosen witness has opposite forced signs at its two consecutive endpoints b,c.

A coordinate consisting of two disjoint circular intervals can be opposite at the endpoints of at most two consecutive gaps. If it does so at two gaps, those intervals meet each other at both of their ends, and consequently partition the entire circular stock into two nonempty opposite sign sets. Thus if there is no full splitting coordinate, each of the q coordinates covers at most one of the n gaps. In that case q>=n, which is stronger than claimed.

If a full splitting coordinate exists, let its sides be A,B, both of size >=3. The active inventories (coordinates that force both signs) within A and within B are disjoint: a coordinate active in both would form all four sign combinations with the chosen splitter, contrary to (I). Fix any b in B and consider the induced circular stock A union {b}. Every quartet in it has at least three A roots. A coordinate witnessing both alternating diagonals therefore forces opposite signs on at least two A roots. In particular the splitting coordinate is not such a witness. Thus the subfamily active within A covers every quartet on A union {b}, whose size is |A|+1<n. Induction gives at least |A|-2 distinct such coordinates. Similarly fix a in A: at least |B|-2 distinct coordinates active within B cover its anchored quartets. Neither subfamily includes the splitter and they are disjoint. Hence

  q >= 1 + (|A|-2) + (|B|-2) = n-3.

This closes the induction. No tree completion of partial splits, Boolean assignment search, or assumption of fully specified roots is needed. Both hypotheses genuinely matter: without (I) the full circular interval splits of size four with plus masks 60,30,15,120 (and complementary minus masks on eight roots) cover all 70 quartets with only four coordinates, strictly below n-3=5. Independent finite controls are included, but they are not needed for the inductive proof.

## 2. Exact global lower from exclusive quartet rank

Use the previously proved actual forced-sign interval and nonshattering theorem and its anchored physical conflict-route lemma. In a circular old clique K, its forced plus and minus sets at an active coordinate are two disjoint intervals, and no two coordinates shatter K. Every old incompatible pair has an actual simple signed conflict route; at each visited hidden matching coordinate its two endpoint old words force opposite signs. Two routes for alternating diagonals of a four-root clique must physically meet by disk Jordan separation. Their four distinct endpoints are old rim roots and neither route traverses an old root internally; any meeting therefore yields a matching coordinate at which the two pairs both force opposite signs.

Recall the earlier high-girth line-graph charge argument. For an original vertex v, its star clique S_v consists of its d_v incident original edge labels. A coordinate is active at S_v if it forces both signs somewhere in S_v. Under original girth >=5, a coordinate active at two original stars v,w can only have their shared old root e=vw as the one root of its sign in both stars. Indeed disjoint opposite-forced pairs in two stars would supply a full cross-star matching of demand pairs, requiring an original triangle or square. Once their common root e is necessary in every opposite pair, e is the only root of its sign in either star. No coordinate is active at three stars: fixing opposite pairs {e,a} and {e,b} in the first two, a third-star opposite pair must meet both but cannot contain e and would have to be {a,b}; those force the same sign. These statements allow any number of auxiliary coordinates and arbitrary actual old word closures.

Let F be the set of original edges e to which at least one two-star shared coordinate is associated, and k_v=deg_F(v). There are at least |F| shared coordinates. A coordinate active at v and no other star is exclusive at v. Exclusive sets at different v are disjoint. Remove from S_v its k_v incident-F old labels. No shared coordinate at v is active in this remaining clique; the earlier actual circular active-clique rank >= clique size-1 therefore requires at least max(0,d_v-1-k_v) exclusive coordinates at v.

At every star S_v of size d_v>=4, all its circular alternating-diagonal quartets must have a witness coordinate active for both disjoint endpoint pairs, as proved above. A coordinate shared with another star cannot witness both pairs, because every opposite pair in S_v contains its single associated common root e. Thus EXCLUSIVE coordinates at v supply a complete quartet cover. Their restricted force sets satisfy the interval and nonshattering axioms, so Section 1 gives at least d_v-3 exclusive coordinates. This is a requirement on the actual full force closures and arbitrary physical routes, not a restriction on direct inputs or on a particular constructive network.

Consequently for the actual paid budget t,

  t >= |F| + sum_{v:d_v>0} max(0,d_v-1-k_v,d_v-3).

For d_v<=3 the last term d_v-3 is redundant; for d_v>=4 it changes the saturation capacity from d_v-1 to two. Write c_v=min(2,d_v-1) on nonisolated vertices. If F exceeds c_v at some vertex, remove an incident edge. The |F| term decreases by one, the overcapacity vertex's maximum term cannot increase (it was already saturated), and the other endpoint's term increases by at most one. The displayed expression cannot increase. Repeat to a subset F' obeying all capacities. Its expression is exactly

  sum_{v:d_v>0}(d_v-1) - |F'| >= sum_{v:d_v>0}(d_v-1) - nu_c(G).

This lower is valid for the original F and total t. Charging an associated edge only once never underestimates what is needed for its own shared-coordinate lower; unused or nonexclusive extra pairs cannot reduce the bound.

## 3. Exact local construction at any original degree

Take a maximum degree-capacitated selected edge subset F. For each selected original edge e allocate a single GLOBAL pair p_e,q_e with old root e contacting only p_e. When a local star uses a selected terminal e, it operates physically on its q_e proxy. A local wire from that terminal to a hidden literal h becomes comparator q_e OR h, imposing p_e implies h. A wire to another selected terminal f becomes q_e OR q_f, and a wire to an unselected old root u becomes a direct literal contact of u to q_e. Thus no extra direct contact must remain stationary at the selected old root. The two star wire bundles at e will share exactly this q_e pole.

We show a local clique of d old roots of arbitrary marked circular order, k selected with k<=min(2,d-1), can be built using precisely d-1-k additional private pairs. The local diagram is drawn initially with all d terminal positions on its own rim; selected terminals are physical q_e proxies rather than ordinary old vertices.

For d=1 there is nothing. For d=2,k=1 link the selected proxy directly to its unselected mate, using no private pair. For d=3,k=2 use a physical triangle of both selected proxies and the remaining unselected root, with q_e OR q_f on their edge and both q contacts on the unselected root. Again no private pair. Cases d=2 or 3 with k=0, and d=3,k=1, are included in the general construction below.

### 3a. Choose adjacent groups and a two-endpoint marked threshold spine

If k=1 and d>=3, pair the selected root with either unselected circular neighbor. If k=2 and d>=4, their adjacent partner pairs can be chosen disjoint, with one selected in each: for adjacent selected roots choose their two outside neighbors; if nonadjacent, each has two unselected neighbors and distinct ones can be chosen. There are no changes to the order of any old root. Collapse each chosen adjacent pair to its selected representative; all other roots are singleton groups. There are g=d-k groups, and in these cases g>=2.

Make an ordinary threshold clique of g groups using g-1 private matching pairs a_i,b_i (i=1,...,g-1). Their spine consists of the alternating match/comparator path

  root_1 -- a_1 -- b_1 -- a_2 -- b_2 -- ... -- a_{g-1} -- b_{g-1} -- root_g,

where a_i,b_i are mates, and each b_i--a_{i+1} is the comparator b_i OR a_{i+1}, imposing a_i implies a_{i+1}. Endpoint word 1 requires only a_1, endpoint word g only b_{g-1}. Interior word i+1 requires b_i and a_{i+1}, physically giving a triangle on the existing comparator edge b_i--a_{i+1}. These are exactly the g legal distinct monotone threshold positions: each word individually feasible and any two words incompatible.

Crucially we may prescribe the TWO distinct endpoint groups at any marked circular positions, in particular the two selected representatives if k=2. If k=1 prescribe its selected representative as one endpoint and any other group as the other. The clockwise circular arc from first endpoint s to last endpoint t determines a list A of interior groups, and the complementary arc from t to s determines a list B. Assign the spine's interior words in the sequence A followed by reverse(B). Place every triangle for an A-word on one side of the spine, and every B-word triangle on the other. The rim then reads s,A,t,B in the stipulated order. An actual construction is a simple strip: draw the spine between the prescribed boundary endpoints; on each side disjoint narrow triangle fans approach its respective rim arcs, in compatible order. Equivalently build the spine by one path in the disk, then insert each pair of triangle edges in its corresponding interior face. Because triangles on separate spine edges are ordered consistently on each side, this never crosses a previous triangle. No comparison is imposed between old roots. This works even if the two designated endpoint positions are not circular neighbors; it is not a claim that two arbitrary interior threshold words are one-port.

### 3b. Expand each selected endpoint group

Each chosen adjacent pair of original roots consists of selected e and its unselected neighbor f. Its collapsed endpoint word is a single private literal h (a_1 or b_{g-1}). Restore f next to e in its original place on the rim. Both e and f require h: via comparator q_e OR h for e, and direct literal contact h for f. In addition f requires q_e; hence e and f are mutually incompatible. The local q_e proxy, f, and h form a little triangular pocket attached at the endpoint of the spine, occupying the side of the spine corresponding to the original gap from e to f. There is no other restored root in that gap. The original e--h wire is retained; the two added edges can approach that wire inside its incident face and meet f on the boundary. This expansion at two endpoints uses disjoint pockets. It costs no private pair beyond the g-1 spine pairs.

This gives a true local physical star diagram with d-1-k private pairs for every case, including arbitrary selected spacing. Distinct groups remain incompatible by their differing threshold words, and an expanded pair is incompatible by its shared p_e/q_e coordinate. All remaining local words are individually satisfiable. In the triangle d=3,k=2, the two selected p activations are incompatible by their comparator, and the unselected word requires both corresponding q signs. In the d=2 case it requires just the selected q.

## 4. Exact global assembly and feasibility

Place the local diagrams inside thin neighborhoods of their circular clique hull sectors in the given marked order. The high-girth feasibility criterion guarantees that star chord families of different original vertices do not cross; their hull sectors are disjoint except for possible common old-edge terminals. At such a terminal e selected in F, move the two local wire bundles from the local rim copies of e to a single global q_e just inside its tiny original old-root disk, preserving the cyclic order of both sector bundles. Both bundles lie in the inward sector; their complementary outward wedge contains the p_e mate, and its own short contact from the original old root e. Since ALL former selected-terminal local wires are now incident to q_e, no mixed stationary old-wire bundle needs to cross either displaced fan. Distinct terminal neighborhoods are disjoint. At an unselected e simply join its two local contact bundles at that old root. This is the same actual physical gluing validated in the earlier degree-four theorem, now with arbitrary-degree local two-endpoint spines.

For exact Boolean compatibility, choose p_e true only for the requested selected old roots, all other p false (all their q true). For one old root, or a compatible pair of old roots (original edges not incident), each original star receives at most one of those requested roots. In that star choose the single requested root's threshold position if it has one; otherwise choose any threshold position. Every p-activated comparison of a requested selected root is then satisfied; all nonrequested selected q comparisons are automatically satisfied. Any requested unselected old group's additional q_e requirement is true, because its incident selected mate is not requested in the same star. The selected triangle cases similarly have at most one p activated. Thus all private local rows extend to one global model. There is also a legal empty-request model by taking all selected p false. Conversely any two old roots incident at an original vertex conflict within its local clique construction, so no demand is lost and no extra nonedge is forbidden.

There are |F| global selected matching pairs and exactly d_v-1-k_v private pairs at each nonisolated original vertex, so the total price is

  |F| + sum_v (d_v-1-k_v) = sum_v(d_v-1) - |F| = sum_v(d_v-1) - nu_c(G).

This matches Section 2 and completes the all-degree theorem.

## 5. Independent exact controls and examples

The first standalone native replay independently searches the finite relaxation from Section 1, enumerating every disjoint pair of cyclic intervals with sides >=2, computing the precise quartet bitset cover, and rejecting any two coordinates with four nonempty sign intersections. At n=4,...,11 it finds minima n-3, with no cap needed for these runs; an explicit n=8 full-split control omitting nonshattering has exact minimum four, not five. This is an independent finite check of the abstract rank proof, not a computational assumption of the theorem. The simple branch search takes a currently uncovered quartet with the fewest available witnesses, and tries each witness in sequence, excluding previously tried alternatives in later branches to remove duplicate covers. It deletes unavailable, incompatible, or now useless witnesses and uses only the upper bound remaining depth times maximal current coverage. All these are necessary prunings. 
The second standalone native replay checks full actual rotations. It first covers all selected masks of size at most two at every original degree 2 through 16 (with the degree-two cap one) by constructing and expanding the local spine, adding the selected terminal's outward matching mate, and independently checking its full actual disk faces and circular old order plus every exact pair incompatibility. It then constructs 268 global original cacti with up to 123 old edges and arbitrary degree (including subdivided stars through original degree 24 and random block trees). It checks fixed-order noncrossing, derives selected subsets by independent block-tree b-matching dynamic programming, brute checks 73 small matching banks, constructs actual whole rotations, and checks every old pair from literal closure, with explicit legal row controls for smaller paid banks.

Counts: 829 local masks, 61,267 exact local pair relations, 6,445 paid pairs across 268 global actual networks, 4,247 selected shared edges, 93,928 actual darts, 262,192 exact global pair relations, 65,986 legal Boolean rows, and 10,118 explicit Boolean pair checks. 177 stocks have a strict price larger than m-nu(G). The max observed additive gap is 21 on this stock family. Digest 73214ff437d947ae8a77e94902f774c655a47dff2f97c624b463f5808bc64e7b.

In particular, take G to be a star with d>=4 arms each subdivided once. It has m=2d, nu(G)=d, and nu_c(G)=2. Its proved exact price is (d-1)+d-2=2d-3 at every feasible marked order, whereas the ordinary vertex-cover lower is only d. Thus the gap d-3 can be arbitrarily large, on true geometric tree-derived demand stocks, and the ratio tends to 2. This inequality is not inferred from numerical fitting.

This result does not claim an exact minimum-price formula for line graphs of original girth three or four, arbitrary demand graphs, or placements without a common old rim.
