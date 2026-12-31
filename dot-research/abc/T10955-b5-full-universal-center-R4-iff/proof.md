# B5 arbitrary-ground fixed-circle universal-center feasibility: exact compatible interval cover theorem

**Status: proved full general necessary-and-sufficient characterization for this model.** Every ordered ground demand graph with one universal old center is physically representable if and only if it admits the compatible adjacent-interval rectangle cover R4 below. No triangle-free, small-rank, linear-trace, consecutive-module, or bounded-size assumption is made. The construction is uniform, uses only actual matched-pole comparisons, and gives an explicit quadratic paid upper bound (not necessarily minimum).

This theorem closes the unrestricted fixed-order **single-universal-center** feasibility model, and hence characterizes the induced neighborhood stock at any old vertex of any actual B5 realization. It is not a theorem asserting unrestricted feasibility of arbitrary B5 graphs without a universal center, nor a general minimum-paid-price characterization.

## 1. Model and exact criterion

Let x be a distinguished old root adjacent in the demand graph to every one of the d remaining old ground labels. Their order, cut at x, is a_1,...,a_d. The prescribed ground graph G is arbitrary; all demanded and nondemanded old pairs exact, no old self conflicts, no old transit, no direct old-old comparisons. Paid pairs and comparisons lie in a single disk with the prescribed distinct old boundary sites. Physical pair poles carry opposite values as in the original B5 comparison model.

An adjacent-interval rectangle is a complete demanded set

R = [l,k] × [k+1,r],     l ≤ k < r,

of ground pairs, where intervals refer to the fixed root order. It belongs to consecutive gap k.

Condition R4:
1. The exact ground edge set is the union of a set of such complete rectangles, at most one nonempty rectangle for each gap.
2. For every two chosen rectangles [l,k]×[k+1,r] and [p,q]×[q+1,s] with k<q, none of the following forbidden configurations holds:
   - (i) l < p ≤ k;
   - (ii) q+1 ≤ r < s;
   - (iii) p < l and r > s.

These are purely interval/arithmetic conditions on a support-exact cover; they do not involve hidden poles or a choice of geometric curve. All possible nonempty complete adjacent-interval rectangles are eligible, not only graph-maximal rectangles.

**Theorem.** A stock with universal x admits an actual physical B5 realization if and only if R4 holds. For d≥1 it has one such realization with at most

                         d² + 4d − 2

paid matching pairs. For d=0 the lone old x needs no paid pair. The constructed network uses only positive reach arcs and direct negative-pole hinges, as defined below; no separate neutral interior region is needed.

In particular no additional J, exclusive fan F*, or per-edge rectangular cap Q check is required for the abstract sufficiency statement: if an exact R4 cover exists, physical construction below proves feasibility, which then implies all those earlier necessary conditions.

## 2. Necessity: recap of independently proved actual structure

Necessity is supplied by the earlier actual universal-center packets in this research series; their scope includes arbitrary triangles and arbitrary paid network geometry.

- Let P be the actual set of literals reachable from x^+, and P* their mates. No-self x makes them disjoint, P forward-closed and P* backward-closed. Every v∈P has exact descendant ground set D(v)={roots reached at their negative terminal} either empty or a contiguous interval. The latter follows by selecting two actual positive branches from v to extremal descendants and applying the Jordan crossing with an actual x-to-intermediate-root path; both meet in a unique P state at a physical pair, permitting the real literal splice.
- Every ground demand is witnessed by a P* prefix, then strictly neutral interior, then P suffix. Its last P* and first P states yield an actual productive neutral hinge v*→w with D(v),D(w) nonempty disjoint adjacent intervals; their entire product is demanded by contraposition/concatenation. Disjointness follows from no-self and adjacency from the same actual carrier/Jordan meeting argument with intervening x-to-root paths. This holds for all productive hinges, not just selected witness paths.
- For a given gap k, two anti-nested productive hinge rectangles can be fused in the SAME physical network. Their alternating four-root carriers must meet at identical strictly neutral literal states: prefix/prefix, suffix/suffix or opposite-region meetings would force one selected extreme root into the smaller wrong descendant interval; opposite neutral meeting would make a shared gap root self. The same neutral meeting concatenates the larger left hinge's prefix to the larger right hinge's suffix. Thus one actual simultaneously maximal hinge rectangle per productive gap covers all ground demands exactly.
- For distinct gaps k<q, the prior rectangle-level crossing theorem shows every alternating quadruple chosen from two actual hinge rectangles satisfies at least one of four set-membership cases PP,SS,PS,SP. A same-neutral meeting across different gaps would merge descendant intervals with a gap between them, contradicting actual adjacency; an opposite-neutral meeting would force the middle intervals equal, so SP holds anyway. The four membership conditions for all alternating root pairs are exactly the absence of (i),(ii),(iii) above (the two alternating index orders were checked in the prior proof).

Taking the maximal actual hinge at each gap therefore gives an exact R4 cover. These arguments are arbitrary plane matched-pole arguments, not restrictions to straight chords. The new contribution below proves R4 sufficient by a uniform construction.

## 3. Combinatorial clean-split lemma

Every nonempty R4 cover has a gap k whose entire ground cross-cut edge support is exactly its chosen rectangle R_k=[l_k,k]×[k+1,r_k]. Choose a rectangle whose outer span [l_k,r_k] is maximal by containment among all chosen rectangles (a longest span is suitable).

For an earlier chosen gap q<k, its rectangle contributes edges crossing cut k only if r_q≥k+1. Compatibility (ii) between q and k then gives r_q≥r_k. If strictly greater, compatibility (iii) forbids l_k<l_q, hence l_q≤l_k. This would make [l_q,r_q] strictly contain [l_k,r_k], impossible by maximality. Thus r_q=r_k. If l_q<l_k, the earlier span would again strictly contain the chosen span. Hence l_q≥l_k. Every edge of this earlier rectangle crossing cut k is therefore covered by R_k.

For a later gap q>k, its rectangle crosses cut k only if l_q≤k. Compatibility (i) between k and q gives l_q≤l_k. If strictly smaller, compatibility (iii) forbids r_k>r_q, hence r_q≥r_k. This again strictly contains the chosen span, impossible. Therefore l_q=l_k, and maximality gives r_q≤r_k. Every such later cross-cut edge is again contained in R_k.

All cross edges come from some chosen rectangle. We have proved exactly the stated cut support. Call k a clean split with A=[l_k,k] the left suffix and B=[k+1,r_k] the right prefix.

Restricting the cover to either contiguous side of this split, deleting empty rectangles, yields an R4 cover of that side's induced graph. Retained gaps are distinct (only internal gaps of that side survive). Any alternating endpoint quadruple in retained rectangles was already such a quadruple originally, and the four membership conditions are preserved on retained roots; equivalently the three-inequality condition remains true. Thus the restricted cover is compatible. This also follows from the earlier general hereditary theorem, but no noncontiguous-deletion issue arises here.

If the cover is empty, the graph is edgeless and any gap is a clean split with no cross demands. We will use a convenient fake left singleton suffix and right singleton prefix at that gap, but no actual hinge comparison there.

The lemma provides a recursive decomposition into left/right contiguous root segments without assuming the two sides are uniform external modules. It is stronger in this sense than ordinary consecutive-module reduction.

## 4. Strengthened constructible invariant: admissible exposed interval banks

A simple physical assembly of two universal-center children using universal old dummies as mates would be WRONG: it could create a self conflict at the center. Instead we build a positive directed circuit with exposed positive interval banks, and add its external old center only at the end.

### 4.1. Input requests

For any contiguous nonempty segment I=[L,R] carrying an R4 cover of its induced ground graph, allow two additional lists of boundary gate requests:
- prefix requests [L,b];
- suffix requests [a,R].

Include the full segment in both lists. A prefix request [L,b] is **admissible** if no chosen right-side interval [k+1,r] of the cover crosses its outer end b, i.e. no k+1≤b<r. A suffix request [a,R] is admissible if no chosen left-side interval [l,k] crosses its outer start a, i.e. no l<a≤k. These conditions are relative to the supplied compatible cover. Full-interval requests are always admissible.

The initial theorem needs only the two full requests. The stronger induction handles every arbitrary collection of admissible prefix/suffix requests.

### 4.2. Positive contracted circuit and boundary invariant

First construct a topological plane circuit in which each hidden matching pair is represented by one contracted positive bank vertex, with directed positive arcs, undirected hinges, and, only when needed for description, decorative boundary scaffold edges. Every positive bank v has an assigned interval I_v of ground labels and its **actual** descendant set through positive arcs is exactly I_v. Ground leaves are sinks of the directed positive graph. All banks and ground leaves are reachable from one distinguished full-segment root bank r. Every directed positive arc between banks goes from a bank to a bank with a contained descendant set; every such arc to an old ground leaf is within the parent's descendant set. The positive directed graph is acyclic by construction.

A hinge is an undirected edge between two positive banks whose two descendant sets are disjoint intervals. These are eventually comparisons at the two negative poles, not positive arcs. The union of their complete descendant rectangles is exactly the induced ground graph. This is a combinatorial circuit invariant; actual literal and continuous physical projection are verified in Section 9.

The circuit is drawn in a topological disk with a simple boundary cycle, using decorative boundary arcs if necessary. It has two exposed directed boundary paths:
- the left path from root r to the first old ground leaf;
- the right path from r to the last old ground leaf.

Each path visits all requested gates of its type in order of decreasing interval inclusion. The left path exposes the prefix gates, the right exposes the suffix gates. The paths are disjoint except for r (and the single shared ground leaf in the base d=1 case). Ground old roots occur in their prescribed order on the remaining boundary arc between first and last. Hidden vertices are allowed on these working disk boundaries during recursive construction; after the final boundary collar they are actual interior paid poles.

Importantly the root r, the full-prefix gate, and the full-suffix gate are **three distinct bank vertices** with the same whole-segment descendant interval. The two requested full gates are on the proper respective boundary paths after r. This duplication avoids a degenerate point-only attachment of a child disk even if its selected hinge side is the whole child interval.

At each contracted bank the cyclic incidence order has all incoming positive arcs and hinge incidences together in one consecutive block, and all outgoing positive arcs in the other consecutive block (ignore any decorative boundary scaffold edges). We call this bimodality. An exposed proper gate on a directed boundary path has an actual incoming and an actual outgoing boundary edge. Its exterior corner occupies the interval between them and has no graph edges inside it; new incoming positive wires or hinge contacts inserted there meet the former incoming group contiguously. The root has no incoming positive edges in its own piece. This geometric incidence invariant permits every contracted bank to be split afterward into one actual negative/positive matched pair.

This is the strengthened inductive target. We do not presume that arbitrary non-admissible interval requests can be exposed; their compatibility is the essential reason the recursive construction works.

## 5. Base segment of one root

When I consists of one ground root a, take three bank vertices r,p,s, each with descendant set {a}. Use directed arcs r→p→a and r→s→a. Draw them as the two sides of a four-vertex disk boundary cycle r,p,a,s, with no hinge. The left exposed full-prefix gate is p, the right full-suffix gate s, and r is the distinct full root. Bimodality is immediate at r,p,s; the old leaf is a sink. Every request is the full singleton. The induced ground graph has no pair demand, exactly as the empty hinge set requires.

The duplication is intentional: a singleton child has two distinct exposed boundary chains, allowing an ordinary nondegenerate disk attachment later.

## 6. Inductive clean split and admissibility of all child gates

Suppose |I|≥2. Choose a maximal-span clean split k by Section 3. Let the child segments be I_L=[L,k] and I_R=[k+1,R]. If the selected cover is nonempty, write its cross rectangle as A=[l_k,k], B=[k+1,r_k]. If the cover is empty choose any k, take fake A={k}, B={k+1}, and mark that no cross hinge is to be inserted. Give each child the restricted compatible cover of its induced graph.

Propagate parent gate requests as follows.
- A requested prefix [L,b] with b≤k is a left-child prefix request [L,b]. If b≥k+1, request right-child prefix [k+1,b] (the full left child is already available at its root).
- A requested suffix [a,R] with a≥k+1 is a right-child suffix request [a,R]. If a≤k, request left-child suffix [a,k] (the full right child is available).
- Additionally request the left-child suffix A and right-child prefix B, which will be used as the two direct hinge gate endpoints. Include each child's full prefix and suffix requests.

Every child request just inherited from a parent is admissible with respect to its restricted cover: a forbidden crossing of the same requested start/end in a child rectangle would be a forbidden crossing in its original rectangle, since the request boundary lies inside the contiguous child segment.

The two new hinge requests are also admissible. For left child suffix A, any earlier rectangle at gap q<k with left interval starting l_q<l_k≤q would violate pair condition (i) between q and k. Thus no such left interval can cross the start of A. For right child prefix B, a later gap q>k with q+1≤r_k<r_q would violate pair condition (ii). In the empty-cover case both are trivially admissible.

Now check a critical ordering property. Every projected parent suffix spanning the split is [a,k] with a≤k. Parent admissibility applied to the chosen split rectangle's own left interval prohibits l_k<a≤k. Thus a≤l_k, so every such requested left suffix CONTAINS A. Similarly every projected parent spanning prefix [k+1,b] has b≥r_k because otherwise the selected right interval crosses b; it CONTAINS B. For the empty-cover split the fake A,B are singletons, so the same containments hold trivially.

The inner boundary of the left child therefore needs only suffixes containing A (and full); the inner boundary of the right child needs only prefixes containing B (and full). There are no inherited parent suffix requests entirely inside the left child or prefix requests entirely inside the right child: the parent suffix always ends R, and prefix always starts L. The opposite exterior boundary requests are simply the parent prefixes entirely left and parent suffixes entirely right.

By induction construct the two child circuits with exactly these admissible requested gates.

## 7. The positive rectangular merge grid

List the left child's exposed suffix bank vertices in decreasing inclusion order along its right boundary, with the distinct left full root prepended:

L_0 = left root,
L_1 = left full-suffix gate,
...,
L_s = gate for A.

List the right child's exposed prefix bank vertices similarly along its left boundary:

R_0 = right root,
R_1 = right full-prefix gate,
...,
R_t = gate for B.

All vertices in these two sequences are distinct within each chain, and s,t≥1, even if A or B is the full child (because the full requested boundary gate is distinct from the root). Consecutive listed gates may have additional directed boundary path vertices between them. Their order and actual connecting paths come from induction. The descendant sets in each list are nested in decreasing order, with the first two equal to the whole corresponding child; the last is the hinge side.

Introduce a rectangular grid of new positive banks U_ij, 0≤i≤s, 0≤j≤t, with assigned interval

I(U_ij) = D(L_i) ∪ D(R_j).

These child sets are respectively suffixes ending at k and prefixes starting at k+1, so their union is a contiguous interval.

Use actual directed positive arcs:
- U_ij → U_(i+1,j) if i<s, and U_sj → R_j if i=s;
- U_ij → U_(i,j+1) if j<t, and U_it → L_i if j=t.

These are ordinary directed grid edges to the right and down, with the bottom boundary attached to the exposed L chain and the right boundary to the exposed R chain.

For each U_ij the exact descendant set is the assigned union. Indeed following the j-direction to the last row reaches L_i, and following the i-direction to the last column reaches R_j, so all intended descendants are reached. Every possible downstream grid descendant has larger i and/or j and hence smaller child suffix/prefix sets; entry into either child uses only a listed gate with a subset of the assigned union, then follows the exact child positive arcs. Thus no other ground root is reached. Equivalently prove the same by reverse grid induction, using U_st→L_s,R_t as the corner base. The new root U_00 reaches all grid vertices and both child full roots, hence all segment banks and old leaves. All newly added child contacts are incoming positive arcs, so no old child descendant set is enlarged.

Add one hinge edge between L_s and R_t (only when the split has an actual rectangle). This is the unique new ground cross-cut demand mechanism. Its descendant sides are exactly A and B by induction. In an empty-cover split, put no true hinge comparator; a decorative edge along this corner may be used to describe the disk boundary and removed at the end.

The union of old demand rectangles from the two entire child circuits and this one hinge is precisely the parent ground graph: all internal pairs by induction, all cross-cut demands exactly A×B by Section 3, no others.

### 7.1. Parent exposed gates

The new root is U_00. The new distinct full-prefix gate is U_01, with the same full descendant interval because R_1 and R_0 are both full child. The full-suffix gate is U_10, similarly. These exist and are distinct since s,t≥1.

A parent prefix [L,b] spanning the split, b≥k+1, corresponds to a requested right-child prefix gate R_j (j≥1); use U_0j, with exact descendant interval full left plus this right prefix. A parent prefix entirely in the left child uses the previously exposed left-child prefix gate itself. These are distinct and appear in the required decreasing-inclusion order on the parent left path

U_00 → U_01 → ... → U_0t → L_0 → ... → first ground root,

where the final portion is the left child's original exposed left path. If a requested spanning prefix is full, its R_j is specifically the child's distinct full-prefix gate R_1, not R_0, recovering the specified parent full-prefix U_01. Prefixes entirely in the left child occur after L_0 and use the child's own distinct full gate where appropriate.

Symmetrically spanning parent suffixes are U_i0 with the requested left-child suffix L_i, suffixes inside the right child use its exposed suffix gates, and the parent right path is

U_00 → U_10 → ... → U_s0 → R_0 → ... → last ground root.

This preserves the entire strengthened gate request invariant and not just the two gates of the current cut.

## 8. Full plane embedding, boundary and incidence audit

The grid construction is not an abstract nonplanar reach circuit. Here are its explicit topological cells and gluing.

Place U_ij on a rectangular grid, i increasing rightward and j downward. Place the ordered L_i terminals on a parallel bottom line and R_j terminals on a parallel right line. Connect U_it to L_i down the corresponding grid column, and U_sj to R_j rightward. The bottom chain from L_0 to L_s and right chain from R_0 to R_t are the actual directed exposed boundary paths of the children (including any extra path vertices between listed requested gates). Close the bottom-right corner by the edge L_s−R_t, the physical hinge or decorative noncomparison boundary edge in an empty split.

The grid disk has these interior faces:
- ordinary rectangular cells U_ij,U_(i+1,j),U_(i+1,j+1),U_(i,j+1) for i<s,j<t;
- bottom cells U_it,U_(i+1,t),L_(i+1), then the reverse child-boundary subpath to L_i, closing back to U_it;
- right cells U_sj,R_j, then the forward child-boundary subpath to R_(j+1), then U_s(j+1), closing;
- corner triangle U_st,R_t,L_s.

These are elementary disjoint cells of a rectangular grid with its corner truncated between the two terminal sides. Intermediate child chain vertices merely subdivide the corresponding terminal side paths. The bottom and right attachment arcs are disjoint and nonempty (the last requested gates are distinct from their roots, even when full).

Glue the left child's disk along its exposed RIGHT boundary subpath from L_0 to L_s on the bottom side of the grid. Its interior lies below that side. Glue the right child's disk along its exposed LEFT boundary subpath from R_0 to R_t on the right side; its interior lies to the right. These two child embeddings can be transported by boundary-preserving disk homeomorphisms onto disjoint regions along those sides. Each shared directed path is a single actual copy of the child's graph edges (not two parallel added wires). The opposite directions of the adjacent face walks on each shared edge are exactly those specified above. Gluing disks along these two disjoint simple boundary arcs again gives a disk.

The new outer boundary consists, in order, of:
- grid outer prefix path U_00→...→L_0;
- left child exterior left path and its ground boundary arc;
- left child right boundary reversed from its last ground root up to L_s;
- corner boundary edge L_s−R_t;
- right child left boundary from R_t to its first ground root, its ground boundary arc, and the reverse of its exterior right path back to R_0;
- reverse grid outer suffix path R_0→...→U_00.

Each piece is a simple path in its own disk. The only identifications are along the two shared grid attachment paths, whose internal portions have been removed from this exterior trace. The three vertex sets are otherwise disjoint. The outside cycle is thus simple, with the left old ground roots followed by the right old ground roots, in their prescribed order. The parent left/right exposed paths from Section 7.1 lie on their respective outside boundary arcs and meet only at U_00. The base uses its two distinct paths and their shared singleton old endpoint, so the induction handles singleton children.

The grid cells and gluing also preserve the required bimodality:
- At a grid vertex, incoming positive edges from above/left and outgoing positive edges to below/right are each consecutively grouped.
- The only new edges at a child boundary bank are incoming positive edges from the grid, and possibly the one hinge incidence at the final gate L_s or R_t. Before gluing, its two real directed boundary-path edges determine an empty exterior corner between its incoming and outgoing sides. All these new incidences belong to the incoming/hinge group and are inserted in that corner adjacent to the existing incoming side; no outgoing incidence is inserted. Therefore the cyclic consecutive grouping persists. At a child's root there are no old incoming edges in that piece and all former outgoing edges are a single block; the new grid incoming incidence is in the exterior corner. No other child vertex receives a new wire.
- Ignored decorative corner arcs introduce no comparison and can be placed along the boundary; deleting them does not disturb the consecutive grouping of the true incidences.

All parent exposed gates retain their real incoming and outgoing boundary path edges, with the exterior corner available for the next gluing. The root U_00 is a new full positive source with its two boundary outgoing paths. Thus the entire embedding invariant is preserved recursively.

The induction is complete. This is a constructive plane positive circuit with true supported hinges for the entire ground graph, carrying all requested admissible exposed banks.

## 9. Convert the constructed plane circuit into an actual physical B5 network

Each contracted positive bank vertex v becomes one actual paid matched pair with two physical poles v^+,v^- (opposite values). In a small disk replace the vertex by the matched pair, attach all actual outgoing positive arcs to the positive physical pole, and attach all incoming arcs and hinge comparison incidences to its negative physical pole. The consecutive cyclic grouping from Section 8 makes this a planar split: the two blocks attach on their respective sides of the physical matching edge, with no crossing. Distinct vertices have disjoint local splitting disks.

A positive arc u→v between banks is the actual comparison u^+ versus v^-; a positive arc u→old ground a is the actual comparison u^+ versus the physical old root a (whose negative literal is only the target state, not a separate physical root). A hinge between v,w is a single actual comparison of their two physical negative poles v^-,w^-. Its two literal directions are v^-→w^+ and w^-→v^+. The actual matching edge is not treated as an implication.

Place the final old universal center x in the exterior return arc near the full root r and compare x to r^-. This adds the actual x^+→r^+ implication and its reverse mate. A slight outer boundary collar around the hidden vertices and true hinge edges moves all hidden matching pairs into the interior while leaving the old sites on its boundary in their inherited cyclic order. Formal decorative boundary arcs/scaffolds are not comparisons; they may now be removed. Alternatively add only an auxiliary old-boundary identification ring in the exterior face for auditing, ignored by all literal relations.

### 9.1. Exact literal projection

The resulting literal graph has only:
- positive→positive arcs of the constructed circuit, including x^+ at its start and old ground negatives as sinks;
- their contrapositive negative→negative reverse arcs (ground old positive labels as sources);
- the hinge implications negative→positive.

There is no positive→negative implication. Every old ground-to-ground demand path from a^+ to b^- therefore crosses exactly one hinge implication: it starts negative; after taking such a hinge it is positive and cannot return to the negative side. The negative prefix contraposes to an actual positive descendant path from one hinge endpoint bank to a^-; the positive suffix reaches b^- from the other. Conversely any pair from the two true descendant sets has just such an actual path. Thus the exact ground demand support is the union of the hinge's complete descendant rectangles. Those rectangles were proved to recover exactly G by induction. Each hinge's two descendant intervals are disjoint, so no ground self is possible. x is adjacent to every ground root because r reaches all and x reaches r. No x self occurs because x^+ is positive with no path into x^- on the negative side. No old terminal can be transited: all old positives have no incoming arcs, old negatives have no outgoing arcs. The actual graph contains no direct old-old comparison.

This verifies the full signed demand semantics by construction, not by merely checking the abstract cover.

### 9.2. Exact original continuous comparison projection

The same construction verifies the original value-inequality formulation directly. Let y_a be the admissible old ground values and y_x the center value in the common symmetric old/hidden interval. For a bank v set

z_v = max_{a∈D(v)} y_a,

and assign physical negative pole v^- the value z_v and positive pole v^+ the opposite value −z_v. Every bank has nonempty D(v). The chosen max and its mate remain in the allowed symmetric value interval.

For a true positive arc u→v, D(v)⊆D(u), so z_v≤z_u. Its actual comparison −z_u+z_v≤0 holds. The same inequality for an arc u→a is −z_u+y_a≤0. Each hinge comparison has value z_v+z_w≤0, because all pairs between its two exact descendant sets are demanded old inequalities. Finally the center comparison is y_x+z_r≤0, because x is universal and D(r) is the whole ground. Therefore every admissible old vector extends to an actual assignment satisfying all physical comparisons and mates.

Conversely in any physical extension, the inequalities along positive arcs give y_a≤z_v for every a∈D(v), independent of how the hidden values were chosen. A hinge comparison z_v+z_w≤0 then implies all demanded pair inequalities across its descendant sets. The center comparison and full-root reach imply all center demands. This is exactly the prescribed old inequality system. Thus the projected continuous region is equal to the desired original old region in both directions. No unproved route-only identification is needed.

This establishes physical sufficiency from R4, proving the stated iff.

## 10. Quadratic actual paid upper bound

There are three paid bank pairs in each singleton base segment. In an internal recursion combining child sizes m,n≥1, there are at most m distinct suffix request starts in the left child, plus its distinct root, so the L sequence has at most m+1 nodes. Likewise the R sequence has at most n+1. The new grid introduces at most (m+1)(n+1) paid pairs. There are no new pairs required for direct hinges.

For the binary recursive tree on d singleton leaves, sum_{`internal splits`} mn = binom(d,2), because each unordered pair of ground leaves is separated at exactly its unique least common ancestor. Also sum_{`internal splits`} (m+n)≤d(d+1)/2−1: the maximum total internal subtree sizes is attained by the fully skewed binary split tree with sizes 2,...,d. This can be proved inductively from the bound for m,n and mn≥m+n−1. There are exactly d−1 internal splits. Thus total paid pairs are at most

3d + binom(d,2) + [d(d+1)/2−1] + (d−1) = d²+4d−2.

This is a uniform constructive upper. It is not asserted to be the optimal paid budget for arbitrary single-center graphs. The network can be produced from a supplied compatible cover by the recursive interval and grid operations; no claim about an optimal or efficient cover finder is required for the feasibility theorem.

## 11. Independent actual native construction and controls

Run `node replay.js` to reproduce `native-summary.json`.

Unlike the previous straight-chord feasibility experiments, this executable implements the exact clean-cut / exposed-gate / rectangular-grid proof above. For every recursion it retains the actual contracted directed edges, hinge edges and decorative corner edges, assigned descendant interval of every bank, explicit left/right boundary paths, simple outside boundary order, exposed requested gate lists, and the actual face cells. Gluing identifies the two complete child boundary chains along the bottom/right grid sides; no artificial duplicate shared comparison is inserted.

The full contracted graph is independently audited by its directed face-dart inventory, Euler characteristic and single cyclic rotation per vertex. It adds the universal old x in the outside corner and a boundary ring through all old roots in their required order. After decorative edges are removed from the rotation, it checks every actual hidden vertex indeed has exactly two consecutive incidence polarity blocks, splits into true matching poles, and builds the literal implication graph only from actual comparison and matching endpoints. The resulting physical full rotation and literal BFS are audited independently. All hidden positive descendant sets are also recomputed from actual positive directed arcs, verifying every assigned interval exactly; every exposed gate order and boundary placement is checked.

### 11.1. Random compatible-cover construction bank

Generate arbitrary compatible sets of complete interval rectangles by independent candidate interval choices across gaps, keeping pairwise arithmetic compatibility, and define the ground support as their exact union. This DOES NOT prefilter by the earlier J/F tests or by straight-chord feasibility. It supplies the actual compatible cover to the constructive algorithm.

2,000 accepted distinct-cover stocks, d up to 19, of which 1,939 nonbipartite and nine ordered-prime. Exact physical results:
- 26,208 old labels including centers; 189,830 paid pairs; 1,179,508 audited physical darts;
- 14,264 direct negative-pole hinges;
- 676,888 exact descendant-root incidence checks;
- maximum paid 192, largest individual merge grid 18 banks.
All old supports exactly correct, zero old self or rotation failures. Three detailed examples retained.

### 11.2. Exhaust every admissible exposed-prefix and suffix request together

A separate random bank generates 700 compatible-cover stocks of d up to 45. At the top-level, request not merely the two full gates but EVERY prefix and suffix admissible with respect to the supplied cover, simultaneously. The recursive construction must expose all of these along the actual outer directed boundary paths. It verifies each such request's exact actual bank descendant interval and outer position; the inherited projected child requests and clean split hinge requests are recursively checked as well.

- 16,631 old labels; 133,526 paid pairs; 825,870 physical darts; 10,257 direct hinges;
- 6,650 simultaneous top-level requested exposed banks (not including the many inherited recursive ones);
- 715,692 exact descendant-root incidence checks;
- maximum paid 459, largest individual merge grid 32.
Zero failures.

Explicit extreme compatible covers: completely empty and complete ground support for every d in 1,2,3,5,10,20,40,70. The empty 70-ground stock permits all 140 prefix/suffix gates simultaneously; its true circuit has 3,126 paid pairs, 18,762 physical darts, and a largest 1,296-bank grid. The complete 70-ground stock with its ordinary complete compatible rectangle cover has 486 paid pairs and 3,060 audited darts. All sixteen extremes exact, including the one-root base and highly rectangular empty cases.

### 11.3. Exhaustive constructive replay of every R4 seven-ground stock

Independently enumerate all 96,428 naturally labeled poset orders at d=7, obtain full J=19,938, J+F*=12,215, R4=11,631 as before, and construct every one of the 11,631 survivors using THIS new general grid theorem (not the earlier straight-chord solver or module substitution). Request simultaneously all admissible top-level prefix/suffix gates for each chosen cover.

This gives actual direct positive-circuit witnesses for every survivor (including all 481 ordered-prime stocks):
- 93,048 old labels, 639,488 paid pairs, 4,001,514 physical darts;
- 47,400 actual hinges, 1,766,908 exact descendant-root incidence checks;
- 99,931 admissible top-level gate requests;
- maximum paid 75, largest merge grid 20.
Every physical support and incidence check passed. These finite tests are independent of the earlier complete d≤7 physical classification and confirm the new construction on that full range.

### 11.4. Previously difficult stocks

The replay also directly constructs all five former difficult fixed-order examples from the d6/d8 straight-chord search (the two six-ground nonchord multipartite stocks and the three eight-ground prime retry stocks), and the earlier real seven-ground nonpermutation neighborhood stock. Their actual compatible covers and new direct grid-constructed network audits are retained; one difficult eight-ground prime example includes full explicit physical comparison/matching/rotation plus contracted cells. All physical projections are exact.

The construction budgets are illustrative and not minimal. The actual theorem for arbitrary rank is the mathematical induction in Sections 3-10, including its physical disk gluing and exact continuous comparison semantics. The native controls implement and verify those cells and invariants; they are not used to extrapolate from finite size.

## 12. Scope, consequences, and remaining original B5 problem

This settles **all-size fixed-order single-universal-center physical feasibility** by a purely ordered interval-cover criterion. It subsumes the earlier single-center triangle-free adjacent-run special case and the earlier finite d≤8 arbitrary-ground results. The earlier R4 necessity now has a general converse, including triangles. The actual constructive normal form no longer needs neutral interior hinges at all: a positive rooted circuit plus direct negative-pole comparisons suffices in this single-center scope.

For an arbitrary actual B5 old vertex x, remove other old labels outside its demanded neighborhood and retain the inherited order; the induced stock now has x universal. Thus its induced neighborhood is exactly of this R4-feasible type. This is necessary local structure in general B5.

However an arbitrary ordered old graph with no universal center is NOT classified by this theorem. In particular compatibility among different center neighborhoods and global signed topology remain separate questions; we do not claim that testing each neighborhood alone suffices. Nor is the unbounded minimum paid price settled, even for a single center. The stated upper is constructive and quadratic, not an optimal-price theorem.
