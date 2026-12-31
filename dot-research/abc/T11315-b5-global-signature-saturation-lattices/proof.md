# Global reach-saturated signature poset and local interval lattices for arbitrary B5

**Status: proved for arbitrary actual fixed-circular B5 signed planar networks.** Starting with any feasible physical witness, finite repeated rooted Hasse normalizations give a feasible witness of no greater paid price whose entire productive hidden-literal transitive closure is determined by its two old-reach sets. Every minimum-price witness can therefore be chosen in this saturated form. Furthermore every old-demand corridor of a saturated witness is a finite planar lattice of join and meet breadth at most two, with its hidden SCC signature order given by set dominance. The results assume an initial feasible physical network; they do not settle the unrestricted feasibility or minimum-price search without one.

This packet builds on the separately proved general rooted interval-Hasse normalization, including the actual positive SCC crossing-port budget. It adds a global invariant obtained by comparing ALL literal reaches, not merely checking the old support after each normalization.

## 1. Signatures and theorem

Let a feasible B5 physical network have n old boundary sites and t paid matching pairs. The old root a has source a+ and terminal a−, no direct old-old comparison or old transit, no old self. For every hidden literal p, define its sink set
$$
A(p)=\{a:\ p\to a^-\}
$$
and its origin set
$$
B(p)=\{a:\ a^+\to p\}=A(p^*).
$$
The equality is exact reversed contraposition. Here and below reach includes the usual length-zero self reach of a literal; the old self prohibition is specifically source to its distinct terminal. Both A(p),B(p) are disjoint, since a in their intersection would yield a+→p→a−. A pair is used/productive if these two sets are nonempty; this condition is symmetric under mates and equivalent to lying on some old-to-old demand carrier. If either set empty, no old demand path can visit either literal of the pair: a visited literal has a true suffix to an old terminal and a true prefix from an old source, giving both sets nonempty. Delete all such unused pairs and incident comparisons; old support is unchanged. Repeating this pruning if needed costs nothing.

**Theorem A (global saturation).** There is a witness of the same exact old support, at no greater paid price, in which all hidden pairs are productive and, for every two hidden literal states p,q,
$$
 p\leadsto q
 \quad\Longleftrightarrow\quad
 A(q)\subseteq A(p)\ \text{ and }\ B(p)\subseteq B(q).
$$
In fact the stronger overlap-conditioned inclusion test also holds:
$$
 B(p)\cap B(q)\ne\varnothing
 \quad\Longrightarrow\quad
 \big(p\leadsto q\ \Longleftrightarrow\ A(q)\subseteq A(p)\big).
$$
Taking mates gives the full dual. This is an equality for hidden productive literal states, NOT for old source/terminal states carrying otherwise coincident signatures; old non-transit still holds. Any minimum-price feasible witness may be replaced by such a saturated witness of equal price.

The transitive SCC poset of productive hidden states is thus isomorphic to a family of ordered disjoint nonempty set pairs (A,B), ordered by reverse A inclusion and ordinary B inclusion. Two states are in one actual SCC iff they have identical ordered signatures (A,B), and taking their mate states swaps A,B and reverses that order.

**Theorem B (minimum/normalization-stable multiplicities).** In ANY minimum-price witness, if two productive positive states reached from a common old x have equal nonempty sink label, they are in the same actual SCC; this stronger equality does not require the global saturation selection. The same holds in any witness on which no rooted normalization can strictly reduce paid price. In particular distinct SCCs with equal A have disjoint origin sets, and conversely with mates. For a hidden signature SCC with ordered sets (A,B), its number h of paid physical pairs satisfies
$$
h\le\min\{|A|,|B|\}.
$$
If h>1, for every old x∈B, h is exactly one plus the number of crossing-port sectors of that label in the actual x-positive core; for every y∈A the analogous equality holds for mate states. Thus a singleton side signature has only one bank per SCC.

**Theorem C (local interval lattices).** In a globally saturated witness, if p,q share an old origin and their sink intersection J=A(p)∩A(q) is nonempty, there is a unique least common descendant up to actual SCC, with sink set exactly J. It is a hidden SCC if there is a common hidden descendant of that label; otherwise J is singleton and the corresponding old terminal is that least descendant. Dually, states sharing an old sink and having nonempty origin intersection admit a unique greatest common predecessor, with origin set equal to that intersection. In particular for any demanded old pair b,a, consider the SCCs lying on b+→a− paths, including the source b+ and terminal a−. In actual reach order this finite interval is a bounded planar lattice. Its join and meet operations have breadth at most two: every join (respectively meet) of a finite nonempty set equals the join (respectively meet) of at most two members of that set. Joining/intersecting hidden labels computes the sink intersection; meeting/intersecting mate labels computes the origin intersection. We make no distributivity assertion.

## 2. Rooted normalization lemma used in the global comparison

We use the prior fully physical theorem "General rooted B5 positive-core interval-Hasse normal form without paid-price increase." Recall the parts needed here.

For any old x with T=N(x) nonempty, let P be the set of literals reachable from x+, P* their mates. P forward-closed, P* backward-closed, disjoint; every productive positive hidden state has D=A an interval in the inherited T order. Each distinct label (including old full source and terminal singleton labels) belongs to an intersection-closed family. Every useful neutral comparison subnetwork occupies a positive exterior z-sector between consecutive anchors x,T, and its core contacts occur at negative poles. One-sided ports have labels ending/starting at the corresponding bracketing T roots; if a label crosses a gap, its state reaches BOTH every port in that sector and the positive face source, by the Jordan c-descendant arc closed through the two dummy z darts. A crossing port belongs to the face-source SCC and its label is the inclusion-minimal straddling interval.

The rooted theorem replaces the entire productive positive core by the Hasse diagram of all original distinct labels, with incoming and outgoing comparisons split into actual physical poles and retaining the actual neutral sector subnetworks/old rim. Each label carrying original hidden banks h_I has one hidden representative if no crossing port sector requires more, or q_I+1 copies in a positive directed cycle if it has q_I>0 distinct crossing port sectors. For q_I>0 the original *actual* physical SCC budget proves q_I+1<=h_I (unique incoming at positive pole / unique outgoing at negative pole implies simple SCC exterior contour, distinct source-sector negative corners plus the external positive entry corner). Singletons/full label choice follows existence of original hidden representatives, never introduces old-old comparison. All new banks sharing a label are mutually reachable (single representative or one directed cycle), and for any two labels J⊆I every positive I-state can reach every positive J-state. All original neutral components used by old demand paths are retained, and comparison contacts may be moved among equal-label copies or merged as boundary proxies of equal labels with no neutral transit. Old full x/terminal t sites remain fixed. Total positive cost and total neutral cost separately don't increase.

In the following proof we will keep all original productive labels, and start with every pair used by some old demand, so no productive label or neutral pair is discarded as unused. Some exact duplicate comparisons may be deleted with no effect on reach.

## 3. The new comparison: preservation of the ENTIRE directed reach relation

Fix an actual productive witness and apply the rooted normalization at x. Suppose its paid count has stayed exactly unchanged. Because positive cost per label is nonincreasing, neutral pair count nonincreasing, no new other category is used, equality of total counts forces equality of each label's hidden count and retention of all original neutral pairs. There is a mate-preserving bijection of the literal vertex sets as follows:
- old sources and terminals map to themselves;
- neutral hidden pair literals retain their original identities (or original physical pole names under renaming);
- for each I, arbitrarily biject its original productive P hidden states to the new I representatives, mapping their mates correspondingly. All new copies of I are in one genuine positive SCC, with mate states genuinely mutually reachable as well.

Even if different original I states occupy different old SCCs, the new cycle allows every mapped copy to reach every other. It is important that the mapping need not match the exact new copy to which an original port comparison was reattached.

We show this bijection preserves **every old directed reach between any two literals, including hidden ones**. This is stronger than preservation of old-to-old support.

Classify all actual original literals into P, P*, and strictly neutral N. A neutral literal cannot reach P*: if n→v* with v∈P, contraposition v→n* would make its mate positive, contradiction. No P literal exits P (forward closure). No path can enter P* from outside (backward closure). Thus any directed path has an initial P* region (possibly empty), then a neutral region (possibly empty), then a P region (possibly empty). A path may also lie wholly in just one region. A strictly neutral interior path cannot transit a positive port proxy: in the retained neutral subnetwork its negative pole is a source-only literal and its positive mate a terminal-only literal; these are distinct. All old sources/terminals fall in their appropriate regions around x.

Within P, if p→q originally, A(q)⊆A(p). The new Hasse inclusion reach and local same-label cycles preserve the mapped p→q. This includes old x as source and old ground terminals as sinks: if the full label is hidden there is x→full, and if a singleton label has a hidden representative its matching bank reaches the actual old terminal. P* reach is preserved by the exact reversed mate argument.

Within the strictly neutral region all original retained pair literals and comparison arcs are unchanged except for identical comparison deletion, and port interconnections are at its ends only; hence every interior neutral path is preserved. A path cannot go through a removed neutral component if it was a productive retained-region path. For the equal-count case all productive original neutral pairs are retained anyway.

At a P*→neutral contact the original negative port literal may be mapped to a different copy of the same new label than the actual comparison contact. The new negative cycle copies are mutually reachable, so the mapped state can go to the contact copy and then follow the original neutral arc. At a neutral→P contact the analogous positive mutual reach connects the contact to the chosen mapped representative. A direct negative-to-positive hinge in a sector obeys the same rule at both ends. If an original old singleton port was physically at the old source/terminal and its contact is now at a retained hidden singleton, the actual positive bank→old-terminal leaf edge and its contrapositive old-source→negative-bank supply the needed extra segment. Old x has no neutral negative port. Moving/merging equal-label port occurrences never requires a proxy terminal to transmit; each crossing is handled at its correct source or sink edge.

Concatenate these preserved path pieces. Thus every original directed reach relation is present under the bijection in the new graph. It is not necessary that every new directed path have existed originally: Hasse subset arcs can genuinely ADD new internal reaches. This comparison includes arbitrary crossings of the three regions, paths starting/ending at hidden poles, and all old vertices.

For future application note that when paid price strictly decreases, one can use a surjective mapping of each old label's states onto its retained copies instead; all productive old-origin and old-sink reaches to/from the retained representatives still persist by the same path argument. All new positive banks have a productive preimage, and retained neutral states keep their old-to-state and state-to-old reaches. If an unused pair were introduced it could in any case be pruned as in Section 1. At fixed price the literal bijection is what supplies the exact monotone potential.

## 4. Finite lexicographic normalization and signature saturation

Let R(W) be the cardinality of the entire directed reach relation on the 2(n+t) literal vertices of a witness W (ordered pairs, including reflexive). This is an integer bounded by 4(n+t)^2. Compare witnesses lexicographically by smaller paid t first, and at equal t by larger R. Starting from any feasible witness, first remove unused pairs. Then:
- apply a rooted positive normalization at any old x with N(x) nonempty if it strictly decreases t;
- if it leaves t equal, use the literal bijection of Section 3. Accept the normalization if it strictly increases R, ignoring mere permutations/rotation changes with identical R.
Repeat until no such improvement exists. Paid t never increases and can strictly decrease only finitely often. During any stretch with the same t, R strictly increases on accepted steps and has the finite bound above. Thus this process terminates, independently of choices of improving roots. An explicit bound on the number of accepted steps starting with t_0 is at most the sum over 0<=t<=t_0 of \(4(n+t)^2+1\); no claim of solving the feasibility or price-minimization problem from scratch is intended. If all old roots are isolated, pruning leaves no paid banks, and the result is trivial.

Let W be a terminating witness (or start with a minimum-price witness and maximize R, bounded at that price). For hidden p,q with common old origin x, both are productive P states in the x-rooted core. If A(q)⊆A(p), the normalized Hasse graph gives the mapped p→q by interval inclusion, including equal-label cycles. At termination the normalization cannot decrease paid price. Its cost-equal bijection preserves every original directed reach and cannot strictly increase R. Therefore if p→q had been absent in W, the newly realized reach would strictly increase R, contradiction. Hence p→q already holds in W. Conversely any directed p→q implies A(q)⊆A(p) trivially. This is the overlap-conditioned equivalence in Theorem A.

Also any p→q implies B(p)⊆B(q) by rooted-origin concatenation (or contraposition q*→p*). If both inclusions A(q)⊆A(p), B(p)⊆B(q) hold, B(p) is nonempty so there is a common old origin x; the just-proved equivalence implies p→q. Thus the two-set dominance law holds globally for all productive hidden states. Swapping mates reverses it. Two mutually reachable states necessarily have identical A and B, and identical signatures give both reach directions. This proves the signature SCC poset isomorphism. In particular if A labels coincide and B origin sets overlap, either direction is available, so the two B labels actually coincide and the states share one SCC.

Notice that repeatedly replacing arbitrary Hasse positive cores could change labels relative to other roots; the proof does not assume simultaneous literal Hasse embeddings for every root. What makes the global conclusion valid is the monotone invariant on the full transitive relation, with cost-equal literal bijections and all paths preserved. For a minimum-price start the process never reduces price (otherwise the start was not minimum), so it provides the claimed saturated optimal representative.

## 5. Multiplicity exactness even before global reach saturation

Consider an arbitrary minimum-price witness, or any witness with no rooted price reduction possible. Fix a nonisolated root x and a nonempty label I with h_I>0 positive hidden banks. Let their original productive SCCs be grouped by that label. The rooted normalization retains one bank if q_I=0, or q_I+1 if crossing ports occur. Since total paid price cannot strictly decrease, every per-label cost comparison must be equality. Thus h_I=1+q_I, including the q_I=0 case.

Suppose h_I>1, so q_I>0. Each crossing-port sector is attached to its **actual** positive source SCC of that label, as proved by the Jordan face-source reach. Write q_S for the number of required crossing sectors of a particular original SCC S and h_S for its number of positive banks. For each q_S>0 the physical simple-SCC-exterior count gives q_S<=h_S−1. Hence
$$
q_I=\sum_{q_S>0}q_S
   \le \sum_{q_S>0}(h_S-1)
   \le h_I-1.
$$
The outer inequality is forced to be equality since h_I=1+q_I. Consequently exactly one SCC contributes q_S>0, it contains all h_I original positive banks of that label, and q_S=h_S−1. If h_I=1 the equal-label mutual-reach assertion is trivial. Thus all positive states of one label around any old x actually belong to a single SCC, even for a minimum-price witness chosen without the global full-reach maximum. All original same-label bank states in that P region then have exactly the same origins too.

Globally two hidden states of the same sink A label with overlapping origins choose such a common x, proving equality of their origin sets and SCC. Thus separate SCCs of one sink label have disjoint origin sets. Signature SCCs are distinct (A,B) pairs in any such price-stable witness, not just the saturated one.

For a signature SCC with h physical pairs, choose any x∈B. Its h positive states form the entire I=A label class of x (the preceding uniqueness applies), and h=1+q_I. Each crossing-port sector of that label is one of the |A|−1 internal gaps within the contiguous A interval in N(x). Hence h<=|A|. Choose any y∈A and apply the same argument to the mate states of the SCC in the y-rooted core to obtain h<=|B|. Mate SCCs use the same physical pairs, so h<=min{|A|,|B|}. This proves Theorem B, including the singleton case and the exact source-sector multiplicities if h>1.

## 6. Local lattice structure of the saturated productive signature order

Work now in a globally saturated witness from Theorem A. Order actual SCCs by directed reach, with p<=q if p→q. Old source/terminal vertices are included as separate extremal SCCs if needed.

Let hidden productive states p,q share an old origin x, with nonempty J=A(p)∩A(q). All their A labels are intervals in N(x). If nested, the smaller label state is reached from the larger by saturation. If partially overlapping with at least two common roots, the original actual alternating-descendant-arc meet theorem gives a true hidden common descendant w with A(w)=J: the extreme-root arcs meet at an internal same-P literal, on the appropriate two branches, forcing the exact intersection. If J is singleton, the corresponding old terminal is certainly a common descendant. If there exists a hidden common descendant of this singleton label choose one; otherwise choose that terminal. Thus a common descendant w of exact label J exists, chosen hidden whenever such a hidden one exists.

Any other hidden productive common descendant r has A(r)⊆J and is reached from the same origin x. If w is hidden, saturation gives w→r by inclusion. If w is an old terminal, J is singleton and there could be no such hidden r (its nonempty label would have to be that singleton, contradicting the choice rule). Every common descendant which is an old terminal has root in J and is reached from w (or equals w in the singleton case). Old sources cannot be new common descendants of two distinct hidden state paths because no comparison enters an old source. Thus w reaches EVERY common descendant, the least such element in the SCC reach order. It is unique up to SCC. Its A is exactly the intersection J, as claimed. If J is empty there can be no productive common descendant. The mate involution reverses reach and exchanges A/B; applying the same reasoning to p*,q* gives the greatest common predecessor when p,q share an old sink and B(p)∩B(q) is nonempty. This proves the first part of Theorem C.

### 6.1. Each old-demand corridor is a planar bounded lattice

For every demanded pair b,a fix its directed carrier order b+→a−. The **corridor** contains exactly the literal SCCs reached from b+ that reach a−, including those two endpoints. Any path between corridor SCCs stays inside the corridor, by concatenating the endpoint paths to b and a. All its hidden elements share the same old origin b and sink a. Thus for any two such elements their common descendant and predecessor exist by the previous result, lie in the corridor, and are the join and meet in the directed order. Joins/meets involving either old endpoint are trivial. The finite order is a bounded lattice with distinct bottom b+ and top a−.

Its Hasse diagram is plane: consider the b-positive physical core, contract matching edges and actual SCCs, then restrict to vertices on b-a directed paths. All corridor elements are such actual positive vertices; no pair identifies two different P literals. Its transitive reduction uses only existing positive DAG edges (a path of length>1 through distinct corridor SCCs would provide an intermediate order element, so a cover relation has a direct quotient edge). Take those edges. This gives an oriented planar embedding of the lattice Hasse diagram, with b and a on the exterior, unique source/sink, and all vertices on directed b-a paths. We do not assume an embedding of the entire unrestricted two-literal directed relation; the corridor lies inside a single positive region, making this topological conclusion legitimate.

### 6.2. Join and meet breadth at most two

For any nonempty family of hidden corridor elements their sink labels are intervals in N(b), all containing a. Repeated use of the join result gives the exact intersection of their sink labels. This intersection is determined by at most two members: one greatest left endpoint and one smallest right endpoint. The join of those two members consequently has the same A as the join of the whole family. If the pairwise join is hidden, its A label is contained in every other member's A, and every other member shares old origin b; saturation implies all of them reach this pairwise join. Hence it is a common descendant of the whole family and the least one, since it was already the least of the chosen pair. If the pairwise join is old terminal a− instead, no hidden common descendant can lie between it and the two chosen members (or else their least common descendant would precede a−); the join of the larger family is necessarily the same terminal. If a− itself belongs to the given family it already determines the join, and b+ as an operand changes nothing. Thus every finite nonempty join is attained by at most two of its operands. Reflection through mates and interval origin sets in N(a) gives the same breadth-two property for meets. This conclusion includes endpoint signatures that coincide with a hidden singleton/full interval, since the proof relies on actual order rather than identifying old sites with hidden SCCs by signature.

One can therefore regard an old-demand corridor as a plane, interval-labeled, breadth-two lattice, with joins computed by intersections on the sink side and meets by intersections on the origin side. No claim that it is distributive, modular, or that the entire global signature order is a lattice: pairs without shared origin/sink need not fit the same interval order. The old-order/no-self realization constraints remain genuine. A full graph-level characterization of which such globally saturated signature systems have a plane physical realization is a further research problem.

## 7. Independent native controls of full-literal monotonicity and saturation

The replay includes the prior actual root-normalization builder and a new independent literal-reach calculator. Its normalization outputs are reconstructed into actual comparison/matching/rotation stocks (removing the decorative old rim and reattaching it in the correct old outer slot). For each tested root:
- compute every original and normalized literal's true transitive reach and sink set;
- map original positive bank states by label onto the new states, preserve mate signs; neutral pair literals map to their retained pair identities;
- at equal paid count verify this is a bijection of ALL literal vertices, verify same-label original classes with >1 bank are genuine mutually reachable SCCs, and check every ordered original reach remains in the normalized relation;
- count actual additional reaches; at equal paid count independently verify the size increase is exactly this count.

Run `node replay.js` to reproduce the native summary, or small mode for a quicker sample.

**A. Independent arbitrary actual witness comparison.** 1,000 distinct real signed-plane learned-support stocks, 5,391 nonisolated rooted cases. 4,365 cases have equal paid count and hence full-literal bijections; across all roots 128,928 literal mappings and 402,840 ordered preserved reach relations, with 53,280 actual additional mapped reaches (32,364 of those in equal-price cases; 2,975 equal-price roots strictly increased reach). No violation of full retained reach preservation was found. Root-wise original paid count sum 26,786 and normalized sum 24,978. These controls exercise genuine neutral paths, positive/arbitrary sign mixtures and repeated labels, not selected old-pair-only paths.

**B. Finite lexicographic saturation in arbitrary old graphs.** 500 independently generated feasible actual stocks, of which 433 have no universal old root. Repeatedly apply rooted normalization whenever it lowers cost or, at unchanged cost, adds any literal reach under the verified bijection. Stop when no such root exists. The run visits 6,805 normalization attempts, accepting 1,407 transformations: 634 strict cost reductions and 773 equal-cost reach expansions. Total paid count drops from 2,170 to 1,452, at most 8 accepted transformations for any individual stock, 439 stocks improved. The terminal actual networks are tested on 21,776 ordered hidden-state signature equivalences, 12,484 common-origin inclusion cases, 2,904 equal-label SCC checks, and 3,140 least-common-descendant operations (mates give the dual). Every case passes. This is stable under the rooted normalization sequence, NOT a claim those arbitrary stocks have known globally minimum price.

**C. Independently known minimum-price universal-center controls.** Enumerate all strong covers and select true minimum prices using the prior exact universal-center theorem. Construct 531 optimal witnesses, covering all feasible graphs on d<=5 ground roots and explicit deterministic samples plus every extrema on d=6,7. Their total price 2,095, 3,548 old vertices. Test normalization around every one of the 3,548 old roots and verify equal price and no reach expansion in these particular Hasse optimal witnesses: they are already globally saturated. Independently verify 36,716 global hidden signature equivalences, 23,428 origin-inclusion cases, 4,190 equal-label SCC checks and 6,188 least-common-descendant controls. This observed immediate saturation is not assumed as a theorem for every choice of optimal witness, nor needed for the finite process proof.

**D. Explicit physical cases.** The earlier real productive SCC with dead branch, real interior neutral diamond, one- and two-crossing-port SCC controls and ordinary same-gap SCC hinge are saturated with actual old support preserved. Their before/after paid prices are 6→2, 7→3, 5→2, 3→3, 5→3 respectively. The full fixed controls, original/native stable rotations on representative random improved stocks, and finite sample summaries are retained.

The proofs of signature saturation, multiplicity equality, and local lattice structure do not rely on these finite observations.
