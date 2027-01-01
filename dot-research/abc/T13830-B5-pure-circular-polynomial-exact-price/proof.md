# Pure circular bipartite B5 polynomial exact price: reciprocal-run forest, physical 2-outerplanar factor graph, and constant-width min-sum DP

**Status: PROVED.** This closes the exact minimum paid-pair computation for every bipartite demand graph in the ordinary fixed-circular actual planar signed B5 model, by a deterministic polynomial-time algorithm on the specified finite geometric input. Infeasible instances are recognized by the already-proved pure-bipartite Jordan crossing condition; feasible ones admit the exact price and an optimal physical signature/rotation witness. The result does **not** extend to general nonbipartite signed B5, unfixed old positions, or any unrelated universal complexity problem. The polynomial algorithm is an application of the earlier all-binary-assignment price theorem to a new physical bounded-treewidth factorization, not a naive enumeration of all assignments.

The central facts proved here:
1. A whole nonsingleton run × opposite-side fragment of a thick two-run maximal rectangle has at most two maximal completions. All strict primitive fragment dominance has depth one.
2. Reciprocal shared-run closures between distinct two-run maxima form a forest of maximum degree four, with explicit geometric interval nesting.
3. Any old edge that can ever be residual belongs to at most two relevant two-run maxima, represented by the one or two quadrilateral faces adjacent to its uncrossed demand chord.
4. The incidence graph of all binary cost interactions and residual constraints has a **genuine physical plane embedding**, after which deleting old roots leaves a forest. Thus its treewidth is ≤5. The associated binary factor objective solves by a fixed-width tree decomposition (primal width ≤23).
5. The objective is generally neither submodular nor supermodular as a function of binary full flags, so a naive global min-cut premise is invalid. Bounded treewidth is the actual algorithmic reason.

## 1. Input, previous exact price, and theorem

Old roots are fixed on a circular boundary, with exact simple bipartite learned graph H colored A,B. Hidden paid pairs are actual matching edges and comparison edges in a plane disk; old-old comparisons, self, and old transit are forbidden. The two physical poles represent opposite literals, each comparison p--q gives p→q*,q→p*. The old circle order is prescribed. Use the earlier pure-bipartite feasibility theorem (T7770): H is feasible iff any two demanded chords with distinct alternating old endpoints force both color-respecting switched pairs, condition J. This can be tested by checking all chord pairs.

For feasible H, let \(\mathcal T\) be its thick maximal complete rectangles \(M=X\times Y\subseteq H\) (inclusion maximal on both sides, X⊆A,Y⊆B, both sides ≥2). Their induced circle run count of either color is \(r(M)\). Let \(K=\{M\in\mathcal T:r(M)=2\}\). The earlier exact all-assignment theorem proved that the minimum paid price is obtained by minimizing over binary full/split flags on K, **every assignment actually canonically realizable**, with primitives as follows:
- every thick maximum outside K and every chosen-full element of K contributes its entire rectangle;
- every split two-run maximum contributes each of its nonsingleton color runs × its entire opposite side (a run fragment; there are at most four and each has r=1);
- nonstar signatures are exactly the inclusion-maximal primitives, each with physical run price; residual edges not covered by them cost a minimum ordinary residual old-root vertex cover, realized by actual full star connectors.

This prior theorem was proved with the independent flag-preserving rooted saturation and pure root-price-stable run multiplicity equality. We use the already proved all-assignment version, not infer feasibility purely from a proposed factor graph.

The **new theorem** provides a polynomial procedure to optimize over these flags without enumerating them. Define a nonstar primitive interaction graph and residual constraints as follows; their construction, exact price equivalence and geometric width proof occupy the rest of the packet. Standard fixed-width tree algorithms give a polynomial method to compute optimal flags and cover. The previous exact canonical signature rotation expansion then returns an actual optimal B5 witness. No geometric variable search or brute-force signatures/assignments remains necessary.

## 2. Two-run fragment closures and exact quadratic nonstar objective

We first give the purely combinatorial/geometric simplification of the nonstar sum.

### 2.1. Outside-root gap lemma and two-completion property

For any maximal rectangle R=X×Y of H satisfying J, the earlier maximal interval theorem says Y is an interval in N(a) in the circular order cut at every a∈X, and X is an interval in every N(b) cut at b∈Y. Briefly, if a neighbor b lies between two Y roots in the cut at a, then for each other a'∈X one of its chords to those extreme Y roots crosses a--b, so J forces a'--b. Maximality makes b∈Y. Dual for X.

Consequently if an outside A root x∉X is adjacent to any y∈Y, it must lie in the boundary gap between consecutive X roots containing y (it is outside the X-interval in the list cut at y). In particular outside x can never be adjacent to roots in two distinct Y-runs of the induced X/Y circle. The dual statement for an outside B root applies with X-runs. This was also the key to the earlier empty-cell theorem.

Now fix R∈K with its four nonempty runs \(X_1,Y_1,X_2,Y_2\). Let C be one nonsingleton X-run (the Y-side case is dual), and \(L=C\times Y\) its run fragment. Any maximal rectangle S containing L has source side \(X'\) with \(C\subseteq X'\subseteq X\), since all Y must be neighbors of each member of X' and R is closed. Its sink side Y' contains Y. If Y'=Y, maximality forces S=R. If Y' contains an additional old sink b outside Y, X' cannot meet both X-runs of R, since b would be adjacent to both, contrary to the outside-root gap lemma. It contains the whole run C, so necessarily \(X'=C\). Maximality then forces \(Y'=N_H(C)\), the entire common-neighbor set of C. Conversely if this common-neighbor set strictly contains Y, the rectangle \(C\times N_H(C)\) is maximal: further sources would need to be in X by adjacency to all Y, and adding a source from the other X-run would violate the gap lemma for the extra sink. Thus L has precisely R as its only possible maximal completion if \(N_H(C)=Y\), and otherwise exactly one further completion
\[
 \boxed{S=C\times N_H(C).} \tag{2}
\]
It is thick because C and Y are nonsingleton. This proof covers every possible completion, not merely locally realizable ones. Similarly for a Y-run D the only possible further completion is \(N_H(D)\times D\) if the origin common-neighbor set grows.

### 2.2. All possible primitive dominators of a fragment

If fragment L's other completion S exists, its source set in the above A-run case is the entire C, which occupies one closed run arc \(I_C\) of R (from C first to C last along its run). All original Y roots lie on its complementary arc. If S itself has r=2, its two X-runs are both subruns of this C arc, so all original Y lie in **one** contiguous Y-run D_S of the inherited circle of S; the other Y-run is strictly within I_C between those two X-runs. This assertion concerns the restricted word of S: no source in S occurs outside I_C, so every sink of Y on the complement is in the same run. In particular \(D_S\supseteq Y\), hence nonsingleton.

Within one split maximal rectangle, distinct primitive run fragments are incomparable: same-color distinct runs disjoint on that side; opposite-side fragments shrink opposite proper run sides, so neither contains the other. If any other primitive contains L, its generating maximal rectangle is a maximal completion of L. By (2) this can only be the other S, since other fragments of R cannot dominate it. If S is chosen full or has r≠2, that entire S contains L. If S∈K is split, the only possible containing primitive is \(C\times D_S\): no source-run fragment of S can contain C (it is a proper run of S), and no other sink run contains all Y. Thus it is either equal to L or a strict dominator T.

If strict, T has **only its own maximal completion S**: any other maximal completion of T would contain L and thus be R by (2), impossible since T has B roots outside Y and is not contained in R. Therefore T is never strictly dominated by another run fragment, and when S is split T is always present as an inclusion-maximal active primitive. In particular there is no strict fragment domination chain of length two, and every fragment has at most one other-fragment strict dominator. A fragment with no other maximal completion is private to its generating maximum and cannot be dominated by another primitive at all (unless that same maximum is chosen full, in which case it does not activate).

If equality \(D_S=Y\) holds, L is precisely a fragment of **both** R and S (each one run on its shrunk side). We call that a reciprocal run closure edge R--S. There are at most two generators for any fragment because there are at most two maximal completions. Its shared signature is \(C\times Y=X_S\times Y_R\) with \(X_S=C\subsetneq X_R\), \(Y_R\subsetneq Y_S\). It survives as an inclusion-maximal primitive exactly if both R and S are assigned split. If either is full, its full signature dominates the fragment. This equality case is the only possible shared fragment between distinct maxima: any such shared fragment has the two maximal completions above, so must be the opposite-color run equality for the second. In particular a maximal pair has at most one reciprocal edge (the unique possible inclusion-comparable closure, whose shared signature is determined by the two larger/smaller sides). Reciprocal edges occur only among K, with no self-loop.

All possibilities for an individual unique run fragment have now been exhausted:
- **private:** exactly one maximal completion R; contributes one nonstar bank iff R split;
- second maximal completion outside K: forced full, thus never survives;
- second maximal completion S∈K with strict fragment dominator: either S full dominates it or S split activates its private strict superset, so never survives;
- **reciprocal:** shared identical fragment of R,S∈K, contributes one iff both split.

Some primitive copies from different maxima can be equal, but the reciprocal case counts the shared rectangle exactly once. No hidden trace is counted in both full and split costs.

Let \(p_R\) be the number of distinct private nonsingleton run fragments of R∈K (only maximal completion R), and \(\mathcal G\) the graph on K of reciprocal closure edges. Write \(x_R=1\) for split and \(x_R=0\) for full. Every surviving primitive run fragment has r=1, and a full chosen two-run maximum has r=2. Forced thick maxima have their given r. The entire exact nonstar cost is therefore
\[
 \boxed{ C_{\rm ns}(x)
 = C_0+\sum_{R\in K}\big(2(1-x_R)+p_R x_R\big)
       +\sum_{RS\in E(\mathcal G)}x_Rx_S,\qquad
 C_0=\sum_{M\in\mathcal T\setminus K}r(M). } \tag{3}
\]
This formula is an exact evaluation of the inclusion-maximal primitive rectangle run price, for every assignment. In particular only unary terms and one weight-one pair term per reciprocal edge remain. It is not an approximation to the original geometry.

## 3. Reciprocal closure graph is a forest of maximum degree four

For a run C of R its further completion is unique by (2), and its reciprocal neighbor, if present, is that single completion. Therefore each vertex of \(\mathcal G\) has at most one incident reciprocal edge associated to each of its four runs, hence degree≤4.

We prove stronger acyclicity by geometric nesting of the full circular boundary arcs. Let R--S be a reciprocal edge associated with the X-run C of R, so \(X_S=C\) and the opposite Y-run D of S equals \(Y_R\). In the original circular boundary, the closed arc \(I_C\) from C's first to last root along its run contains all X_S points and no Y_R roots. The complementary arc contains all D. Because S has two X-runs, the other Y-run \(Y_S\setminus D\) occurs within \(I_C\), separating the two X-runs. Each of these three S-runs distinct from D (the two X-runs and the other Y-run) has its entire closed run arc **strictly contained in \(I_C\)**: both X-runs are nonempty proper pieces of C separated by that other nonempty Y-run, their arcs cannot go outside \(I_C\) because D occupies the exterior separation; the separating Y-run lies inside. Singleton run arcs cause no difficulty, being a point. All statements concern the original boundary arcs, not a linear coordinate approximation.

This orientation/nesting statement is symmetric when the role of X,Y is reversed or the edge is followed from S back to R. At any vertex of a simple nonbacktracking path in \(\mathcal G\), the next edge cannot use the run associated with the previous edge, because that run has only the single reciprocal neighbor just traversed. Thus its outgoing associated run is a different one of the other three, whose closed arc is strictly inside the preceding run arc. On any simple cycle, proceeding around the cycle would give strict arc containment at every successive edge, including the transition from the last edge back to the first (those associated runs at the start vertex are distinct). This would force the initial nonempty arc to be a strict subset of itself, impossible. Hence
\[
 \boxed{\mathcal G\ \text{is a forest with maximum degree at most four}.} \tag{4}
\]
A nonstar cost-minimization on this forest alone can be solved by a simple tree DP, but the residual old cover can couple different flags, so (4) alone does not finish exact optimization.

## 4. Potential residual edges have at most two incident maxima and cannot cross

Call e=(a,b)∈H a *potential residual edge* if no forced/full-independent primitive guarantees its coverage under all assignments. Precisely define \(\mathcal E_0\) as those e for which **every** thick maximal rectangle M containing e is in K and both endpoints of e belong to singleton runs of M. The condition is vacuous if e belongs to no thick rectangle. For e∈\(\mathcal E_0\), define
\[
 I_e=\{M\in K:e\in M\}.
\]
For any assignment x the actual residual graph is exactly
\[
 R(x)=\{e\in\mathcal E_0:x_M=1\ \forall\,M\in I_e\}. \tag{5}
\]
Indeed if a thick maximum containing e has r≠2 it is forced full. If it has r2 and one of e's roots belongs to a nonsingleton run, e is covered whichever flag is chosen (full rectangle or that run fragment; if the fragment is dominated, its larger inclusion-maximal primitive still covers e). Such edges never residual. Otherwise all containing thick maxima are r2 with both singleton endpoints, and none of their split fragments covers e; exactly a chosen-full such maximum covers e. If no thick maximum contains e it is always residual. This proves (5).

An edge of \(\mathcal E_0\) cannot properly cross any demand edge f with four distinct endpoints. If they crossed, J makes the four endpoints lie in a K2,2, and hence in some thick maximal rectangle M. Either M is forced/has a nonsingleton run containing e's endpoint (then e not potential residual), or M is in K with e's two endpoint runs singleton. The distinct other A and B endpoints of f must then lie in the other two runs of M. The four endpoints occur in alternating A,B,A,B order, so the two A--B chords are sides, not crossing diagonals, contradiction. Thus the entire chord e has no proper crossing in the generic arrangement of demands. Different potential residual chords are therefore noncrossing (they may share old endpoints).

For e∈\(\mathcal E_0\) and M∈I_e, the two singleton endpoint runs of e are adjacent in M's four-run circle, and their required maximum-span side chord is precisely e itself. The empty quadrilateral theorem supplies a distinct actual Q_M arrangement face bounded by four such sides. Its side along e is the entire uncrossed demand chord from a to b (occasionally subdivided by the thin B5 baseline bank). Any proper chord in a disk has at most one adjacent open arrangement face on each side along an uncrossed segment. Distinct maxima have distinct central faces, hence
\[
 \boxed{|I_e|\le2,\qquad\text{if two, their cells lie on opposite sides of the chord }e.} \tag{6}
\]
This expresses all potential residual factors in terms of at most two flags; it includes edges in no thickness with I_e empty.

Introduce old vertex-cover decision bits \(z_a\in\{0,1\}\) for all old roots a, whether or not residual in a given assignment. The total exact paid-price objective of (1) in the previous all-assignment theorem becomes minimizing (3) plus \(\sum_a z_a\), subject to the local conditions
\[
 z_a+z_b+\sum_{M\in I_e}(1-x_M)\ge1,\qquad e=(a,b)\in\mathcal E_0. \tag{7}
\]
For a fixed x, precisely the active residual edges \(e\in R(x)\) force z_a or z_b, while all other constraints are already satisfied by a chosen-full flag. Thus minimizing \(\sum z\) for that x is exactly the residual cover \(\tau(R(x))\). By (6) a condition (7) has at most four variables. Equations (3),(7) are an exact finite binary min-sum formulation, with all constants and unary costs explicit in H. The goal now is to expose its genuine low-width structure.

## 5. Physical factor graph of treewidth at most five

Define a simple incidence graph \(\mathcal I\) for the objective:
- one outer variable vertex for each old root a (the bit z_a);
- an internal variable vertex \(v_M\) for each M∈K (the bit x_M);
- an edge \(v_R-v_S\) for each reciprocal edge RS of \(\mathcal G\) (pair cost in (3));
- for each \(e=(a,b)\in\mathcal E_0\) a factor vertex \(f_e\) adjacent to old a,b and the \(v_M\) for M∈I_e. This degree is ≤4 by (6). It represents precisely condition (7).
Constants and unary costs require no additional edges/vertices.

The critical topological statement is:

**Theorem.** \(\mathcal I\) has a genuine plane embedding with all old vertices on its outer boundary; on deleting the old vertices, the remaining graph is a forest. In particular \(\mathcal I\) is 2-outerplanar, so its ordinary undirected treewidth is at most 5.

We now prove the embedding, including routing the reciprocal edges among the actual empty cells without crossing factor spokes. This is not inferred from an abstract sketch of the rectangles.

### 5.1. Same-label physical paths for reciprocal edges in the chord-switch baseline

Use the actual directed straight-chord baseline and central empty quadrilateral cells Q_M from the previous theorem. The baseline has no full bank of any thick r2 M. All corner progress traces were established there: a nonsingleton A-run corner has exact global origin set that run and sink set containing the whole M-opposite side; the dual for nonsingleton B-run corner. For singleton corners the respective actual old origin/terminal is available. Each actual cell interior is a face of the physical rotation, with the appropriate input/output pole at a nonsingleton corner and an actual old root at a singleton corner.

Consider a reciprocal edge R,S of \(\mathcal G\), and choose its orientation so \(X_S=C\) is one X-run of R and \(Y_R=D\) is one Y-run of S. Their shared primitive is the thick rectangle \(L=C\times D\).

The actual baseline A-corner of R corresponding to C has exact global origin C and its sink set contains \(D=Y_R\). Any sink of this corner belongs to \(N_H(C)=Y_S\), because its origins include all C. If it contained an additional sink in \(Y_S\setminus D\) (the other S-run), this same bank in the restriction to S would meet both A-runs (all X_S=C) and both B-runs, hence be full S, forbidden by baseline no-full. Thus that A-corner's exact global trace is L. The dual argument shows S's B-corner for D also has exact trace L: its origins include \(X_S=C\), any extra origin lies in \(N_H(D)=X_R\), and one from the other R A-run together with full D=Y_R would force full R in the restriction. So no such extra origin exists. These are nonsingleton-run corners and both are actual paid banks.

Orient both corner banks in A-progress and denote their progress states u,v (the physical S B-corner face contact is the **input pole** of v, not its progress output, but the two poles are connected by their actual matching edge). They share every old origin of C and have identical sink label D. The earlier actual positive intersection lemma produces a true common descendant w of u,v with sink label exactly D. Its origins contain C and must lie within \(N_H(D)=X_R\); an extra origin from the other A-run of R would again yield a full R bank by cross-cross (with D=Y_R), contradiction. Thus w also has exact trace L. On any directed path u→w, all intermediate states must have origin sets between C and C (monotone) and sink sets between D and D (reverse monotone); hence every physical bank used by the path has exact trace L. Likewise v→w. These paths together form a connected actual physical subgraph entirely of L banks, including the necessary matching edge through the physical B-corner input pole. There is therefore a simple undirected physical path between the two actual corner contact poles using only such banks (if the same bank/corner is encountered the path may consist just of that actual matched edge or point).

Crucially the chosen physical paths for distinct reciprocal edges are vertex-disjoint in the baseline hidden poles: their exact rectangle labels L are distinct because a shared primitive has precisely its two maximal completions R,S and cannot define two different edges. Paths are drawn along actual matching/comparison edges, not free crossing curves. Old points cannot be internal or endpoints of these hidden-to-hidden paths. They do not use any bank on a potential residual chord below, which is a singleton thin bank with a distinct trace. This is the necessary actual connectivity and mutual disjointness for routing all reciprocal edges.

### 5.2. Insert disjoint artificial fans inside the actual empty cells

For each empty face Q_M, place the artificial variable node \(v_M\) in its interior. For each incident reciprocal edge, draw one spoke from \(v_M\) to the actual designated corner pole of its associated nonsingleton run. There is at most one such spoke per run by the unique closure property. For each potential residual edge e incident to its face by (6), draw one more spoke from \(v_M\) to a point on the relevant side chord e. More concretely in the actual physical baseline use one of the two poles of the thin matched pair subdividing e, in its side-segment face wedge. Potential residual e is uncrossed by every original demand, so in the straight-switch baseline it is just its one thin matching subdivision and its two old endpoint comparisons. Its two trace sides are actual old singletons. If two Q cells touch opposite sides of e, their spokes can approach that same thin pair from the two different face-side wedges; on contraction the contacts remain distinct.

All these designated contacts in any one Q face are distinct: reciprocal contacts are nonsingleton-run crossing corners, residual contacts are on sides joining two singleton runs, and different sides have different thin banks. A Q face is an actual simple topological polygon after local pole splits (extra thin side subdivision points allowed). A star from an interior point to its finite ordered distinct boundary contacts lies in its interior with no crossings. Thus all spokes for all Q cells can be added simultaneously, because their interiors are disjoint. They avoid the existing baseline edges (which lie on the boundary or outside the empty faces), except at their designated endpoints. At a shared boundary vertex, different faces use different wedges.

This is an artificial incidence graph construction, not an instruction to add literal comparison arcs to the B5 witness. The artificial stars do not model reach; they are used only to certify planar topology of the optimization interaction graph.

### 5.3. Retain paths, contract, and check exact incidence

Retain the reciprocal hidden paths from 5.1 plus their two face spokes. They are mutually vertex-disjoint in the baseline hidden graph and do not pass through any old root or potential residual thin bank. They may at most pass an unused boundary corner of some other Q cell having a smaller restricted primitive, but they cannot coincide with any **designated reciprocal corner of another edge**, whose exact label would be distinct, nor with a singleton-side factor contact. Thus in the selected artificial subgraph each such path has exactly its two incident face spokes and no unintended junction with another selected reciprocal path or factor path. At its own two endpoints it uses only the specified two face-node attachments. Suppress the internal degree-two path vertices after deleting all irrelevant baseline edges; the result is exactly one edge between its two \(v_M\)'s. If the two endpoints originally coincide in a bank, its two spokes still give a valid suppressible undirected path. No artificial crossings are introduced.

For every potential residual chord e retain its actual path from old a to its thin matching pair to old b, and any one/two face spokes just added to that thin pair. Contract this matching edge to a single factor vertex \(f_e\). Its incident edges are precisely the two old endpoints and the \(v_M\)'s of I_e. Different residual chord paths share only old endpoints because they were distinct uncrossed chords; their thin matching pairs are distinct. Old endpoints retain their circular boundary positions. No reciprocal path goes through these thin pairs (their signatures are thick vs singleton), and no artificial interior fan crosses another one. Removing all remaining irrelevant baseline edges and internal vertices, and retaining old isolated vertices as needed, yields exactly the defined incidence graph \(\mathcal I\), with a plane embedding and all old labels on the outer boundary. This is a genuine physical rotation minor argument; in particular it does not assume a plane embedding of an abstract closure graph with arbitrary boundary attachments.

### 5.4. Removing old roots leaves a forest

Cut the disk by all straight potential residual chords e∈\(\mathcal E_0\). They have pairwise disjoint interiors and no proper crossings (distinct old endpoints may be shared). Because the endpoints are on the circle, each newly inserted distinct chord separates one of the prior regions into two; the regions are intersections of previously chosen convex half-disks, so each is a simply connected convex region and the chord's open interior lies in exactly one before its insertion. The resulting region adjacency graph across these chords is therefore a tree: start with one region, and every cut splits one region in two and adds the one new adjacency across that cut; each other old adjacency is inherited on the appropriate side. Equivalently each chord is a disk crosscut, and distinct crosscuts are not intersecting except possibly at boundary ends. In a convex polygon representation a decorative surrounding old rim can be kept just outside so a chord between consecutive old roots is still an interior crosscut, with the same topological argument. For theoretical placement on the circle it already is one.

Every Q_M lies within one open region, since it is an empty demand face and no potential residual chord enters its interior. Each reciprocal path connecting Q_R,Q_S avoids all potential residual chords and all old endpoints in the actual baseline: their only banks are the distinct singleton thin pairs, disjoint from that thick same-label path; the plane baseline has no other intersections along these uncrossed chords. Its endpoints are true proper crossing corners not on any uncrossed potential residual chord. Including its two artificial spokes gives a continuous connection avoiding the crosscuts and boundary endpoints. Therefore Q_R and Q_S are in the **same** region. It follows all reciprocal edges connect vertices located in the same region; within each region their subgraph is a forest by (4).

If a factor vertex f_e has two adjacent cells, they lie on opposite sides of the same chord e, hence in the two regions adjacent across that crosscut (the open cell near that side of e lies in the associated region; the chord has no crossing and no intervening cut on that segment, so the whole face belongs to that one region). There is exactly one factor vertex for this separating chord, not one per side. Thus after deleting all old endpoints, a factor with two cell neighbors supplies just one inter-region connection across the corresponding dual tree edge. A factor with one neighbor is a leaf and with zero neighbors isolated. Each inter-region connection is a bridge in the remaining graph: delete its dual tree edge and partition all regions into two components; no other reciprocal or factor connection crosses that partition. All cycles would therefore have to be internal to a single region's reciprocal forest, which is impossible. This proves deletion of all old vertices leaves a forest.

We have now exhibited a plane graph with the old vertices on the outer face and, after deleting them, a forest (possibly disconnected). Deleting *all* outer-face vertices, if a few additional variables/factors were also on that face, leaves a subforest. A forest is outerplanar in every plane embedding, since it has no bounded face cycles. Hence this is an actual 2-outerplanar embedding of \(\mathcal I\).

The classical theorem of H. L. Bodlaender bounds treewidth of every k-outerplanar graph by \(3k-1\) (A partial k-arboretum of graphs with bounded treewidth, Theoretical Computer Science 209 (1998), pp. 1–45, primary author survey/full proof, https://cgi.di.uoa.gr/~sgk/teaching/GT/Bodlaender98-bt.pdf , section on outerplanarity). Apply at k=2:
\[
 \boxed{\operatorname{tw}(\mathcal I)\le5.} \tag{8}
\]
The bound is on the actual optimization incidence graph, not the complete original demand graph or the physical comparison graph before contraction; those may have arbitrarily many intersections/hidden paths. This distinction is essential.

## 6. Fixed-width min-sum DP and deterministic polynomial procedure

We can compute the abstract \(\mathcal I\) directly from H's maxima/run fragments and potential residual edges (Sections 1–4), without geometrically constructing the embedding for the algorithmic correctness. The embedding was proved to certify width. A deterministic algorithm producing a tree decomposition of promised width ≤5 on an input graph is available from Bodlaender, A Linear-Time Algorithm for Finding Tree-Decompositions of Small Treewidth, SIAM J. Comput. 25 (1996), 1305–1317, primary DOI https://doi.org/10.1137/S0097539793251219 . Alternatively the explicitly constructible k-outerplanar decomposition algorithm of I. Katsikarelis, https://arxiv.org/abs/1301.5896 , gives width \(3k-1\) with suitable planar embedding. We use the first (fixed k=5) to avoid requiring any randomized coordinate placement during the polynomial algorithm. Only the bound and known constructive fixed-width algorithm are invoked; their general theory is not claimed as new here.

Let \((T,\{B_t\})\) be a tree decomposition of the incidence graph of width at most 5. To get bags containing all variables of a residual factor, simply replace each occurrence of any factor vertex f_e in a bag by all of its adjacent binary-variable vertices. Keep the original variable vertices. Each factor has degree≤4, and an original bag has at most 6 vertices. Thus a replacement bag has at most \(4\cdot6=24\) variable vertices, i.e. width ≤23. This is a valid decomposition of the graph with all variable scopes made cliques:
- each variable's original bag subtree is connected; for each adjacent factor f, its bag subtree is connected and intersects the variable's original subtree (some bag contains the incidence edge). Adding the entire factor subtree to that variable's occurrences keeps them connected, even with multiple factors;
- any pair-cost edge's two variables already appeared together originally;
- all variables of each residual condition now appear together wherever its factor vertex used to appear.
There is no dependence on the degree of an old root, which can be arbitrarily large. This avoids a hidden unbounded-width step when converting incidence constraints to primal scopes.

Assign every unary or pair cost term of (3) and every variable z cost to some bag containing its scope. Assign each hard residual condition (7) to some bag containing all its ≤4 variables; it contributes 0 if satisfied, +infinity otherwise. Add C_0 separately. Root the decomposition tree. For each bag t and each of its binary assignments α, compute
\[
 D_t(\alpha)=\text{local cost}_t(\alpha)
   +\sum_{\text{children }u}\min_{\substack{\beta\\
         \beta|_{B_t\cap B_u}=\alpha|_{B_t\cap B_u}}}D_u(\beta).
\]
This is the exact minimum of assigned subtree terms conditional on the bag's variable bits: the running-intersection property ensures no variable can occur in two child subtrees without occurring in the parent bag, and every term has all variables in its allotted bag. This proves the recurrence inductively, including empty separators and disconnected components. Minimize over the root bag, add C_0, and backtrack the minimizing child choices to obtain all binary x,z. There are at most \(2^{24}\) assignments per bag and a constant-size separator; the per-child projection minimum can be tabulated once by looping over the child assignments. Thus total DP work is polynomial in the explicit factor graph and decomposition size (indeed a fixed constant times the number of bags and assigned terms). No external optimization oracle over arbitrary instances is required. Conditional hard factors are always satisfiable e.g. select all old vertices. Cost integers have polynomial bit length. For a fixed returned x, the chosen z must have minimum cardinality covering its actual residual graph, because otherwise lowering z with x fixed would improve (7) and the total minimum.

The whole algorithm:
1. Color the specified bipartite H (or take given colors), check J by all demanded chord pairs. If J fails, infeasible in the pure circular model; if empty, price0. J sufficiency was established earlier for this model.
2. Enumerate all maximal rectangles in polynomial time via rooted-neighbor interval candidates (previous theorem and maximal interval closure). Determine their thickness/runs, the run fragment completions (2), private counts p_R and reciprocal edges, and the potential residual constraints of (5)--(7), all by polynomial set tests and run counting. The lists are polynomial in old root count; at most four fragments per thick r2 maximum.
3. Construct the finite abstract incidence graph \(\mathcal I\) combinatorially, obtain promised-width decomposition, and run the fixed-width DP above. Its optimal value is exactly the paid price of (1)--(7) by the all-assignment physical theorem.
4. If an actual optimal witness is desired, backtrack x and z, form the selected primitive-maximal nonstar family plus the chosen minimum residual-cover full stars, and run the earlier deterministic canonical signed-Hasse rotation/physical run-cycle expansion. The preceding all-assignment theorem guarantees it passes and gives the exact actual matched-pair network on the prescribed circle, with output size polynomial in the candidate signature data and run values. A directly topological rotation-system output suffices; no exhaustive geometric layout search remains.

This is a deterministic polynomial exact computation for this specific feasible fixed-circular bipartite B5 price, including recovery of a geometric minimum network, not a claim of a general-purpose optimization method.

## 7. Two real non-submodular/non-supermodular price examples

Although (3) is a simple nonnegative pair objective (supermodular in split bits for the nonstar part), the complete minimum price after residual cover is in general **neither submodular nor supermodular** as a function of the flags. Thus a generic unconstrained binary min-cut proof would be unjustified. We give two explicit feasible stocks with all four canonical assignments physically accepted, and count prices also from the formula. For listing bit costs below use bit=1 full, bit=0 split; flipping all bits together preserves the relevant two-variable inequality.

First the six-root alternating order A,B,A,B,A,B indexed 0..5, with edges
\[
 \{01,03,05,12,23,34,45\}.
\]
The only thick maxima are the two alternating K2,2 squares \(X=\{0,2\},Y=\{1,3\}\) and \(X=\{0,4\},Y=\{3,5\}\). They have no nonsingleton run and hence no nonstar split fragments. If both split, all seven edges residual have cover size3 (three disjoint edges and the three A roots); if exactly one full it costs2 and leaves a three-edge path cover2; if both full cost4 and no residual. Thus the costs are \(f(00),f(10),f(01),f(11)=3,4,4,4\). The inequality for supermodularity would require \(4+4\le3+4\), false.

Second eight old roots 0..7 with colors B,B,A,B,A,A,B,A, edges
\[
 \{02,04,05,07,12,14,15,17,23,34,35,37,46,56,67\}.
\]
Its only thick maximal rectangles are \(R=(\{2,4,5,7\},\{0,1,3\})\) and \(S=(\{4,5,7\},\{0,1,3,6\})\), each r2; direct common-neighbor closure verifies maximality and exhaustion (the native candidate enumeration independently does so). R's A-run \(\{4,5,7\}\) and S's B-run \(\{0,1,3\}\) are reciprocal shared fragment; each has exactly one private nonsingleton run fragment (R's B-run \(\{0,1\}\), S's A-run \(\{4,5\}\)). Thus in both-split case the nonstar count is three, with residual two disjoint edges 23 and 67, cover2. In a one-full case nonstar count3 and only the other residual edge remains, cover1. Both full cost4, none residual. The costs are \(5,4,4,4\). The inequality for submodularity would require \(4+4\ge5+4\), false. All four choices are feasible by the earlier all-assignment theorem; the replay also constructs their actual canonical rotations individually. Both graphs obey J (direct check), so these are actual B5 candidate objective counterexamples, not abstract Boolean cost tables unsupported by geometry. No claim on minimal size of such counterexample is made.

## 8. Independent native controls, provenance, and scope

The standalone replay:
- computes all maximal rectangles and fragments, tests the one/two-completion and domination assertions, reciprocal uniqueness and forest, and the actual potential residual constraints/at-most-two associated cells;
- builds generic exact chord-switch baseline rotations, locates each real empty r2 cell's corners/face wedges, and independently verifies same-trace reciprocal path connectivity by physical adjacency search restricted to the exact shared bank label;
- adds artificial fans at actual face wedges, checks the entire augmented rotation with actual rim and Euler, keeps the designated disjoint hidden paths and thin residual factors, suppresses the reciprocal path's degree-two interiors, contracts each actual thin matching edge into its factor vertex, checks the **exact intended factor-incidence adjacency**, and recomputes the resulting plane Euler/rim; then deletes old vertices and explicitly checks the actual remaining forest by component and edge counts. This is independent real rotation/facial verification of the crucial planar construction, not merely calling a planar-graph recognizer on the desired abstract graph;
- computes a verified bag decomposition by a practical elimination heuristic (the universal width bound and deterministic algorithm are the proved/primary-source results, **not** a heuristic guarantee); checks original bag edge coverage, running intersection, all replacement scope coverage, runs actual binary min-sum tree DP, and compares exact value with exhaustive full/split choices plus independent matching-residual cover and actual canonical signature costs on its finite cases;
- includes the two price counterexamples, a strict fragment-dominance example, branching reciprocal stars and nested reciprocal refinements, and a circular fan of many adjacent singleton C4 cells to exercise nontrivial flag count and shared residual edges.

The primary external contributions used are the classical bounded-treewidth result and constructive fixed-width tree decomposition algorithm, not any new unrestricted complexity theorem. The new research contribution is the reduction from actual circular B5 geometry to the forced/split signature arithmetic, discovery that reciprocal interactions form a forest and share exact physical routes, and the 2-outerplanar incidence embedding with explicit degree-four residual clauses. No broader universal complexity, nonbipartite B5, B2/NP, or handbook result is asserted.
