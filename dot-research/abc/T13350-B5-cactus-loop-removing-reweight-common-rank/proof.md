# B5 physical cactus graphs: exact loop-removing reweight, generic common-response rank, and essential pseudoforest rank theorem

Status: PROVED. All results refer to ordinary fixed-circle actual planar signed matched-pole comparisons with productive hidden banks and no-self. The **contracted physical comparison multigraph itself** is a cactus for the main result, not merely each of its literal SCCs. We give an exact positive analytic reweighting of the same graph from unsigned walk response to a sum over simple legal paths, and an exact generic common-weight Jacobian rank criterion on the carried cycle blocks. This solves the rank conjecture on comparison-essential pseudoforests (at all positive convergent weights) and gives a strict comparison-essential cactus counterexample to identifying generic common-weight rank with independent walk-row rank. The counterexample is not minimum price. No general B5 price bound or general noncactus rank theorem follows.

## 1. Model; cactus and no-self

Let O be distinct old vertices on the boundary circle of a disk. A hidden bank consists of two physical poles joined by its actual matching edge. Comparisons are embedded undirected edges distinct from matching edges, no old-old edge. Each comparison {u,v} yields literal arcs u→v* and v→u*; old x is a source x with abstract sink x*, not transit. Require no old self x→x*. Remove unproductive pairs, so every retained hidden state is accessible from an old root and coreachable to an old sink, and every comparison lies on some such old-to-old walk. This follows by contraposition from productivity of a bank. The exact support H consists of unordered pairs ab for which a→b*. Every productive physical connected component has old roots.

Contract only the actual matching edges in their planar neighborhoods, retaining the incidence pole signs and comparison edge labels. Let K be this physical multigraph (old and bank vertices). At an old vertex legal walks can only start or stop; at a hidden bank legal transit goes from one pole to the opposite pole. The two signs are consecutive in the actual embedded rotation. Parallel comparisons between banks remain distinct. C is the number of comparisons, t the paid banks, m=|E(H)|.

A cactus here means every nonbridge maximal biconnected comparison-edge block of K is a simple cycle (a length-two block of two distinct parallel comparisons is allowed). Equivalently any two such cycles meet at at most one bank/old vertex, and the block-cut incidence graph of a connected component is a tree. A pseudoforest is the special case of at most one simple cycle per connected component. Isolated old vertices are harmless. A productive comparison-edge-essential witness is one in which deleting any single comparison changes exact support H.

For an old root a, its literal reach can never contain both mates of a hidden bank. If it did, concatenate one prefix and the reverse contrapositive of the other to obtain a→a*. Therefore any finite old-to-old walk uses at most one of the two states of each bank. Erasing repetitions of a literal state produces a legal literal path whose physical projection visits every bank and old root at most once. In particular whenever a demand is supported it has a simple legal physical path. At a bank the projected route cannot immediately reverse a comparison edge, since its incidence would be the same pole rather than the opposite pole. Every productive directed closed literal walk similarly uses only one state at each bank: it is accessible from some old, so both states on the closed walk would force old self.

Let G=(I−A)^{-1} be the unsigned literal Green matrix where A aggregates comparison weights along the two mate-reversed arcs. In a positive convergent region this represents the sum of all finite literal walks, and formally at zero it is the same rational power series. At old a, G_aa=G_{a*a*}=1. At any hidden bank v the two state-diagonals agree: reverse and contrapose every closed walk to exchange mates preserving its weight. Write g_v for this common diagonal and g_old=1. The boundary response is R_ab=G_{a,b*}, symmetric by the same reversal. All statements about positive weights refer to a region where the walk series converge absolutely; e.g. sufficiently small independent positive comparison weights. There are no negative path probabilities.

## 2. Smooth cycle blocks and first-hit decompositions

A cycle block B is **smooth** if all its vertices are hidden and its two incident B comparisons at each bank use opposite poles. Such a cycle can be traversed as a simple directed literal cycle; choose either its coherent direction or the mate-reversed direction. A nonsmooth cycle has a cusp where the two block incidences use the same pole, or an old internal vertex. Old vertices are treated as cusps because they cannot be traversed.

Every simple directed literal cycle projects to a simple physical cycle block: it cannot repeat a bank or use both mates, and there are no old transit vertices. It is smooth by the legal sign transition. Any closed literal walk is a concatenation/decomposition of simple directed literal cycles (erase repetitions of directed states); hence no closed literal walk can use a bridge or a comparison edge of a nonsmooth cycle block. Conversely every smooth cycle belongs to a literal SCC and all its directed cycle comparisons are recurrently usable. This argument is valid even when several smooth cycle blocks meet at an articulation in one SCC. The argument does not assert that every component of the comparison graph is a globally directed circuit. A productive closed walk cannot return to the opposite literal state of an intermediate bank: a prefix from an old reaching the start would yield both states and self.

Fix a demand ab. The unique block-cut route between a and b gives an ordered sequence of blocks and articulation vertices, starting and ending at the old roots. Every actual walk for this demand passes the separating articulation vertices (may revisit them) and must pass a unique literal state at each, since a cannot reach both states. No separating old articulation can occur internally since old transit is forbidden. The first-hit identity, whenever all walks u→v must hit a particular intermediate state s, is
\[
 G_{uv}=\frac{G_{us}}{G_{ss}}G_{sv}.
\]
Indeed G_us equals the generating function of walks from u that stop at their first arrival at s, times the generating function G_ss of all closed suffixes at s; the same first-prefix factor multiplies G_sv. For the relevant states this is a unique concatenation, and all denominators are positive. Thus
\[
 R_{ab}(w)=\prod_{\text{blocks }B\text{ on the cut route}} T_B(i_B,j_B),
\qquad
 T_B(i,j)=G_{i,j}/g_j ,
\]
where i,j are the prescribed literal states at block entry and exit (the exit at old b is b*). The formula follows inductively by cutting at first arrival at the next separating vertex; the final old diagonal is 1. The local transfer T_B(i,j) counts all walks from i that stop at their first hit of j. Within this transfer a visit to the opposite state of j is impossible: take an old prefix to i and the successful demand path reaching j, then combine the alternative with no-self. So first hit of j is also first hit of its physical bank.

A walk in T_B may leave B at a vertex v into some connected attachment of the rest of the cactus and later return to B. Because the block graph is a tree, the attachment meets B only at v, so it has to return at the same physical bank, and by no-self at the same state. A walk that leaves into an attachment not containing its designated exit must return; any attachment route that reaches the designated exit would require a distinct common vertex of that attachment with B, impossible. These off-block subwalks are closed excursions, never old-to-old transit. This proves the required actual separation; it is not based on ignoring off-route paths.

If B is a bridge or nonsmooth cycle, no closed walk at a state may use a comparison in B (previous paragraph on simple-cycle decomposition). Thus at each visited bank v before the exit, arbitrary closed excursions in that attachment have total generating factor exactly g_v. The B comparison-edge projection of the first-hit walk is a simple legal arc: any repeat would contain a legal directed cycle in this block, impossible for a nonsmooth cycle, and reversing a comparison immediately (even after an off-block excursion, which returned in the same state) is forbidden. For a bridge there is one arc. For a nonsmooth cycle there are at most the two underlying simple cycle arcs joining the entry and exit; keep only those whose transitions and prescribed endpoint states are legal and which do not transit old roots. There is a unique decomposition of each first-hit walk into this simple arc and the off-block closed subwalks at its successive vertices, before the next comparison of the block:
\[
 T_B(i,j)=\sum_{P\ {\rm legal\,arc}\ i\to j}\prod_{e=(u\to v)\in P} w_e\,g_u
 \qquad (B\text{ nonsmooth or bridge}).
\]
Here u is the physical departure vertex, and for an old source g_u=1.

For a smooth block B, let \(L^B_v\) denote the diagonal Green factor at either state of v after deleting all B comparison edges (equivalently, closed excursions entirely off this block). It is the same for mates by reversal. In the direction of i's state, the only legal first-hit B arc is the forward cycle arc from i to j: a full tour would hit j before completing. At each vertex before departure insert any closed off-block excursion, giving
\[
 T_B(i,j)=\prod_{e=(u\to v)\in P(i,j)}w_e L^B_u .
\]
At i=j the first-hit transfer is 1 (empty arc), with all closed loops separated into the diagonal. For a closed walk at v in the full network, decompose into a sequence of off-block closed subwalks at v and whole forward tours of B (with arbitrary off-block closed subwalks at the other vertices before each next comparison). In the direction of the given state, any use of B comparisons on a closed walk must be a full tour, because changing orientation, returning via another attachment, or traversing a third old root is forbidden. Cut the walk whenever it returns to v after a tour. Therefore for
\[
 \rho_B=\left(\prod_{e\in B}w_e\right)\prod_{u\in V(B)}L^B_u
\]
the geometric-series identity is exact at every v∈B:
\[
 \boxed{g_v=\frac{L^B_v}{1-\rho_B}.}
\]
Positive convergence forces \(\rho_B<1\) (one can concatenate arbitrary tours with those independent off-block excursions). The identity is also formal. Multiple adjacent smooth cycles merely affect L values through their own closed excursions; they need not form isolated SCCs.

## 3. A positive reweighting that eliminates every closed walk

For a comparison between physical bank/old vertices u,v, set
\[
 \widehat w_e=
 \begin{cases}
 w_e(1-\rho_B)\sqrt{g_ug_v},& e\text{ in the smooth cycle block }B,\\
 w_e\sqrt{g_ug_v},& e\text{ a bridge or in a nonsmooth cycle block}.
 \end{cases}
\]
All factors are strictly positive in the convergent region. This is a symmetric physical comparison weight, not a separate weight on the two literal arcs. For the formal/analytic use at zero, square root is the branch with value 1 when g=1. For every local transfer term in Section 2 we have
\[
 w_e g_u=\widehat w_e\sqrt{g_u/g_v}\quad (e\text{ nonsmooth/bridge}),
\qquad
 w_e L^B_u=\widehat w_e\sqrt{g_u/g_v}\quad(e\in B\text{ smooth}).
\]
The second equality uses L^B_u=(1−ρ_B)g_u, with the same ρ for all vertices of that cycle.

Multiply local transfer factors along the unique block-cut route. Choosing one legal arc at each block amounts exactly to choosing one simple legal physical old-to-old path for ab: the block-cut route cannot repeat an articulation, internal vertices of distinct blocks do not overlap except at their prescribed separators, and all legal choices use the fixed literal state at each common separator. Conversely every simple demand path decomposes into those block arcs. At each physical vertex the square-root factors telescope between consecutive comparisons; old endpoints have g=1. We obtain

\[
 \boxed{\quad R_{ab}(w)=
 \sum_{P:\ \text{simple legal actual }a\to b^*\text{ path}}
   \prod_{e\in P}\widehat w_e .\quad}
\]

The right side is a finite simple-path polynomial on the SAME signed planar physical graph. This equality removes all repeated-state walks by a positive local algebraic reparameterization; it is not the earlier positive dimer reweight (which represented a normalized matching partition) and not a claim that each walk contribution is individually simple.

At w=0 all g,L are 1 and all ρ vanish. They are analytic functions near 0 as rational Green entries and products; the positive branch square roots are analytic there. Thus \(\widehat w_e=w_e(1+O(\|w\|))\), with derivative the identity at zero. The inverse function theorem gives an analytic diffeomorphism on a neighborhood of zero, in particular an open positive parameter image for sufficiently small positive w. This is enough for generic algebraic Jacobian ranks: R is rational, simple-path response polynomial in \(\widehat w\), and equality under analytic local invertibility on a nonempty open set equates their generic ranks. No global invertibility of this reweight across the entire convergence domain is asserted. All-positive rank below is independently proved in the pseudoforest case, not inferred from a global invertibility claim.

Native verification uses the exact directed departure factors \(w_e g_u\), with extra multiplicative \(1-\rho_B\) on smooth blocks, instead of taking square roots in finite fields. Their products are the same symmetric weights on full old-to-old paths by telescoping. Each diagonal renewal identity is tested separately by inverting the literal matrix with its block edges deleted.

## 4. Cycle-block coordinates and exact generic shared-weight rank

Use the previous general demand-carried face/physical quadratic lattice theorem for the same actual B5 graph. Recall its notation in brief. The integer hidden switch kernel L has rank C−t. For every demand h let p_h be any actual finite walk edge-count vector. Let L_0 be the lattice of same-demand walk differences and directed cycles, equivalently the span of primitive boundaries of the individually carried ambient faces. For bank reached-root sets A_s,B_s on its opposite states (disjoint by no-self), \(Q_{\rm phys}\) is generated by all actual rectangle relation vectors
\(\epsilon_{ac}+\epsilon_{bd}-\epsilon_{ad}-\epsilon_{bc}\) with a,b∈A_s, c,d∈B_s and all four distinct. There is an exact primitive integral quotient \(\mathbb Z^{E(H)}/Q_{\rm phys}\simeq L/L_0\). In particular \(C-t=m-\operatorname{rank}Q_{\rm phys}+\operatorname{rank}L_0\). Work over \(\mathbb R\) for generic rank; the lattice also gives the corresponding linear spaces over any field.

On a cactus it is convenient to replace the ambient face basis of L_0 by its simple **cycle-block basis**. Call a cycle block carried if some demand carrier contains every one of its comparisons. In any connected subgraph of a cactus, its cycle lattice is generated by exactly the complete simple cycle blocks contained in it, since cycles supported on a proper edge-subset of a cycle block cannot close, and any simple graph cycle lies wholly within one block. The carrier's orientation gives the corresponding signed incidence vector. Each carried block has a primitive signed cycle vector supported on its own comparisons only, and different cycle blocks are comparison-edge-disjoint. These vectors generate L_0 integrally by the demand-carrier cycle-lattice theorem. They are independent with distinct unit pivots even when one smooth cycle is nested inside another in the actual embedding, so the ambient carried-face number equals the number \(f\) of carried blocks. No claim is made that arbitrary physical ambient face boundaries each equal one cycle block if blocks are nested.

Every smooth cycle block is carried by some demand: choose an old prefix to one of its states and a coreachable suffix, and insert a full cycle tour. A nonsmooth block has no directed closed cycle, so it is carried by a demand iff that demand has both legal simple arcs through the block. To carry the entire cycle by two such arcs, their entry and exit vertices must be two distinct cusps (if a bank, both cycle incidences use the same pole, allowing the fixed entry/exit state to use either; if old it can only be endpoint); all other vertices must be smooth and hidden. Thus only a nonsmooth block with exactly two cusps can be carried. Its two cusps and two alternate physical arcs are fixed globally, irrespective of demand orientation, and all its carrying demands have this same pair of alternate routes. Conversely if these two legal arcs are available for a demand it carries the complete block. This also covers old roots at one or both cusps, and parallel two-edge blocks if present.

For each carried nonsmooth block B choose one arc as the default P_B^0 and the other P_B^1 and let z_B=χ(P_B^1)−χ(P_B^0) be its signed comparison cycle vector, with entries ±1 on B. For a carried smooth block let z_B be its all-positive directed-cycle count vector (its reverse mate uses the same comparisons). Choose a base simple path p_h for each demand h using the default arc in every flexible nonsmooth block it traverses. This is simultaneously possible because the block-cut route is a tree sequence and each alternative uses the same two endpoint states. Other simple arc choices are unique. Write F_h for the subset of carried cycle blocks wholly contained in h's carrier; it includes smooth off-path recurrent cycles if accessible in a visited SCC, and precisely the flexible nonsmooth blocks on the simple block-route. Define
\[
 Z_B=\widehat w^{z_B},\qquad B\text{ a carried nonsmooth block}.
\]
The simple-path reweight yields the exact response factorization
\[
 \boxed{R_h(w)=\widehat w^{p_h}
    \prod_{B\in F_h,\ B\ {\rm nonsmooth}}(1+Z_B).}
\]
This follows from the independent two-route choices in each block of the cut route. Closed smooth cycles have disappeared; they contribute through reweighted edge variables but not extra simple alternatives. All Z_B of the displayed nonsmooth blocks are algebraically independent Laurent monomials because their nonempty comparison supports are mutually disjoint; their logarithms are independent linear forms in the logarithms of effective weights. In particular \(u_B=Z_B/(1+Z_B)\) range independently over local open real intervals when positive effective weights vary in any open subset.

Now log-differentiate with respect to the effective weight variables:
\[
 J_h=p_h+\sum_{B\in F_h,\ B\ {\rm nonsmooth}}u_B z_B .
\]
Let \(Q=Q_{\rm phys}\otimes\mathbb R\subseteq\mathbb R^m\), with \(\lambda_h(q)=q_h\) the coordinate functional. For each carried block B define the exact offset functional \(\ell_B^0(q)\) as the z_B coordinate of the unique expression of \(\sum_h q_h p_h\) in the carried-block basis. This expression exists for q∈Q by the primitive quotient. Define
\[
 \mu_B=\begin{cases}
 \sum_{h:\,B\in F_h}\lambda_h,&B\text{ nonsmooth},\\
 0,&B\text{ smooth}.
 \end{cases}
 \qquad U_B=\operatorname{span}\{\ell_B^0,\mu_B\}\subseteq Q^* .
\]
The offset depends on chosen default branch conventions but U_B does not: reversing default in a flexible B shifts \(\ell_B^0\) by a multiple of its \(\mu_B\) and reverses basis sign. Changing the fixed smooth orientation changes only sign conventions. These are genuine common-weight offsets and sums: in the general independent walk-choice criterion one could choose face coefficients separately per demand, while here every demand carrying nonsmooth B has precisely the SAME factor \(1+Z_B\), and smooth cycles contribute no independent simple-path factor.

The quotient row map modulo L_0 is fixed of rank m−rank Q=C−t−f. Its residual restriction to Q has in the z_B coordinate the actual row functional
\(\ell_B=\ell_B^0+u_B\mu_B\) (constant for smooth B). Thus the problem of generic rank on the f carried block-coordinates is exact independent selection of one vector from each of these one-dimensional affine sets. Multilinearity of minors shows maximal rank equals maximal rank choosing independently from their linear spans U_B: any nonzero minor in spanning representatives gives a nonzero term in its multilinear expansion in the affine-set members, and the independence of u_B over an open set permits the same rank for generic positive parameters. For smooth blocks the affine set is a single fixed vector, and its span allows harmless scalar multiplication; if that vector is zero the span is zero. This is not a false assertion that every response row's coefficients can vary independently.

By the linear matroid representative theorem (the usual dimension Hall condition, proved by tight-subset induction in the previous packet), maximum number of independent representatives from spaces U_B equals f minus the maximum subfamily deficiency. Thus:

**Theorem (exact generic shared-weight rank for arbitrary productive no-self cactus):**
\[
 \boxed{\displaystyle \operatorname{rank}_{\rm gen}D\log R
  = C-t-\delta_{\rm cactus},\qquad
 \delta_{\rm cactus}
  = \max_{S\subseteq{\rm carried\ blocks}}
      \left(|S|-\dim\sum_{B\in S} U_B\right).}
\]
The empty subset gives zero. Dependencies/offsets can be computed integrally from q's actual bank quadrics and base simple paths, by taking one pivot comparison from each disjoint cycle block. This is an exact rank identity for the shared common physical weight response, not just a lower bound from independent paths. The earlier independent finite-walk max replaces each U_B by \(\operatorname{span}(\ell_B^0,\{\lambda_h:B\in F_h\})\), which can be strictly bigger. The two may coincide in many stocks but need not. Over characteristic zero this is generic rank; finite-field modular controls below are independent checks and not a proof that ranks over arbitrary fields coincide for restricted sets.

## 5. Full common rank for comparison-essential physical pseudoforests

We now resolve the rank question on the natural one-cycle-per-component class, and strengthen from generic to every positive convergent assignment on comparison-essential witnesses.

Work one connected productive component at a time, because old demands, comparisons, and their log-Jacobian rows are separate across physical components. If there is no carried cycle (f=0), every demand's walk exponent affine span is a point by the general carrier-cycle theorem; all log-Jacobian rows equal these fixed vectors. Their span has rank C−t because the quotient L/L_0=L is generated by the chosen paths. Thus there is full rank regardless of weights or edge-essentiality.

Suppose a pseudoforest component has one carried cycle B. It is either smooth or a nonsmooth two-cusp block as proved above. All remaining edges are attached trees, so legal old-to-block paths in these trees, when they exist, are unique, with no closed walks in the trees. A root attaches to at most one vertex of B by the unique underlying tree route; if the route transits a third old root it is not used. At a hidden anchor, a root reaches only one state (no-self); its input/output type relative to the oriented block is unambiguous.

### 5.1 Smooth cycle

All source-type roots entering the chosen forward state of B, and all sink-type roots entering the opposite state (then reversing), form a complete bipartite set of demands via B. Each cross pair has unique entry/exit tree tails and one simple clockwise cycle arc. Even if their anchors coincide, the input and output tails approach opposite poles, so they cannot share the last comparison of the same tree branch; in a tree they meet only at that anchor and have no bypass. Thus its exact original unsigned response is
\[
 R_{ab}(w)=
    \text{(input-tail monomial)}\ \text{(forward arc monomial)}
    \ \text{(output-tail monomial)}/(1-Y),
 \qquad Y=\prod_{e\in B}w_e .
\]
The empty arc is used for equal anchors. No other simple routes exist, and repeated clockwise full tours give the denominator. Every demand path traversing B is one of these pairs up to reversal. Every input-output anchor pair is legal by SCC reachability.

If there are two source anchors and two sink anchors with the property that the two possible pairings have different total wrap count around a fixed cut of the cycle, their cross ratio
\(R_{ab}R_{cd}/(R_{ad}R_{cb})\) is \(Y\) or \(Y^{-1}\). All four root-tail factors cancel, as do the identical loop denominators; the difference of clockwise arc edge-count vectors is ±one full cycle. In particular the log derivative of this invariant in the sole carried-cycle direction is nonzero at every positive convergent weight. The four distinct root labels form a physical q generator: every bank in the smooth SCC is reachable from all roots of its corresponding side, so its rectangle includes this quartet.

Such anchors must exist in a comparison-edge-essential witness. Number cycle vertices cyclically from a chosen cut. For a source anchor s and sink t let w(s,t)=1_{t<s}; the clockwise arc is the difference between prefix edge vectors plus w times the full cycle vector. For s<s', the difference w(s,t)−w(s',t) is −1 precisely when t∈[s,s') and zero otherwise. Hence if no quartet has differing wrap count, for every two distinct source anchors all sink anchors are either inside that half-open cyclic interval or all outside. If at least two distinct source anchors exist, the half-open gaps between consecutive source anchors partition all cycle vertices; the property forces every sink anchor into just one such gap. If only one source anchor exists, use the whole cycle as its sole gap. In either situation take the next source anchor immediately clockwise after the occupied gap (in the one-source case the same source). The comparison entering that source anchor from its previous cycle vertex is unused by every simple source-to-sink clockwise arc: any source outside the gap reaches a sink in the gap before traversing this last edge; a source at the start of the gap also stops before it; and a source at the next anchor begins after that edge. Equal source/sink anchors use the empty arc. With all legal demand paths through B characterized above, no simple old-to-old path uses the edge. Any finite walk using it can erase its repeated-state cycle tour to a simple demand path avoiding it. Deleting this comparison therefore preserves exact H, contradicting edge-essentiality. This also rules out the case of only one sink anchor by the same argument/no differing quartet. Thus a detecting physical quartet always exists.

Since there is one carried direction, the fixed quotient rank C−t−1 plus this nonzero derivative attains full C−t at all positive convergent weights.

### 5.2 Nonsmooth two-cusp block

Because B is carried, its two cusp endpoints x,y have two forward legal simple arcs oriented from an actual a entering x to an actual b leaving y (x or y may itself be old). No other directed closed walk can exist in this unicyclic component, since its only cycle is nonsmooth. Any path crossing part of a given branch P can be oriented along the branch from earlier to later anchor. It cannot pass at x or y between the two branch incidence comparisons: those use the same pole at a hidden cusp, or x/y is old and cannot transit. Tree attachments meet at one anchor. Thus any demand whose route uses an edge of P either passes from x all the way to y (and can substitute the other branch with the same endpoint states), or has a private source/sink anchor strictly inside P. Substituting the whole other branch gives a legal path with the same endpoint roots; attachments before/after are unchanged and cannot create old transit.

Examine the first comparison of P out of x. If every demand path using it went all the way to y, each has the other branch alternative and deleting that comparison preserves H. Edge-essentiality thus supplies an interior **sink anchor** of some root reachable from x along P. Likewise the last comparison into y forces an interior **source anchor** of a root that can enter P and reach y. Let i be the first interior source anchor and j the last interior sink anchor, along P from x to y, among all such roots. If i>j, choose an edge in the segment from j to i. No interior source can enter before it and go forward across it, and no interior sink can be reached beyond it. Hence only reroutable x→y full-branch demands use it, again an edge-essential contradiction. Therefore i≤j. Choose a private source c anchored at i and sink d anchored at j (they are distinct: if the same old root reached both opposite roles it would violate no-self). The roots a,b of the original carrying demand attach at x,y and are distinct from these interior-attached roots.

Then ab,ad,cb,cd are all exact demands, and form an actual rectangle at any bank of P between the c and d anchors (if the anchors coincide, at that bank itself). The three demands ad,cb,cd have unique legal simple routes. Any alternative underlying cycle route between their anchors would need to turn from one branch comparison into the other at x or y, which is forbidden at a cusp (or old), so cannot occur. Their attachment paths are trees entering/exiting the correct opposite poles, as in the smooth case. For ab, both whole branches are legal. Calling their respective edge count vectors p_P,p_Q with common a/b tails, the route-sum identity is \(p_{ad}+p_{cb}-p_{cd}=p_P\): on the common oriented branch the overlapping segments cancel, and each private tail cancels exactly. Therefore
\[
 \frac{R_{ab}R_{cd}}{R_{ad}R_{cb}}
    =1+w^{\,p_Q-p_P}.
\]
The exponent p_Q−p_P is the nonzero sole signed cycle direction (with no closed-loop factor here). Its log derivative is nonzero for every positive weight, so the physical q combination detects that remaining direction, attaining full C−t. The same reasoning includes a branch with just one interior bank, provided that bank has both required private types; if a branch had no interior bank, its direct cusp-to-cusp edge would be nonessential under the two-route hypothesis, so a comparison-essential carried block cannot have such an unused bare branch.

Together these cases prove:

\[
 \boxed{\text{Productive, comparison-edge-essential, no-self physical pseudoforest}
 \implies \operatorname{rank}D\log R=C-t
 \quad\text{for every positive convergent assignment}.}
\]

One useful geometric price corollary: if a feasible fixed-circle H admits a physical pseudoforest witness, then it admits a witness with paid price at most m. Repeatedly remove unproductive/redundant comparisons and apply the established **actual thin-pole contraction** whenever a degree-one pole's sole comparison can be contracted with its neighbor without creating an old-old comparison. This preserves H, disk rotation, and pseudoforest topology: after matching contraction it is an ordinary edge contraction of the true comparison graph followed by deletion of duplicates, so cycle rank per component cannot increase beyond one. At the resulting state every pole has at least one comparison (productivity). A remaining hidden pole of comparison-degree one is attached to an old root; otherwise the thin contraction to an adjacent hidden pole is legal by that earlier lemma. If s is the number of degree-one hidden poles, hidden incidence count is at least 4t−s and old incidence count at least s, since their old comparisons are distinct. Thus 2C≥4t, so C−t≥t. The full rank theorem gives m≥C−t≥t. This is an existential restricted-subclass bound, not all B5. The thin-pole lemma is only used for this price corollary; the response-rank theorem itself does not require it. In the original pure bipartite class the separate general t≤m result remains stronger in scope.

## 6. Strict actual counterexample to substituting independent face-Hall rank

Use a bidirected-tree SCC in the shape of two length-two smooth cycle blocks sharing a central bank v. Outer banks u,w each make one directed comparison in each direction with v:
\[
 v^+-u^-,\ u^+-v^-,\ v^+-w^-,\ w^+-v^- .
\]
Attach \(\alpha\ge1\) source and \(\beta\ge1\) sink old roots to the two opposite poles of u, and \(\gamma\ge1\) source and \(\eta\ge1\) sink roots to w. Let n=\(\alpha+\beta+\gamma+\eta\). Draw \(v^-=(0,-.2),v^+=(0,.2)\), \(u^-=(-.5,.15),u^+=(-.5,-.15)\), \(w^-=(.5,.15),w^+=(.5,-.15)\). The matching segments and indicated comparisons form two disjoint lenses on either side of the central matching, touching only that matching/poles. Place the u-source roots on unit-circle angles 115°–160°, u-sinks on 200°–245°, w-sinks on 295°–340°, w-sources on 380°–425° (angles modulo 360; within each arc distinct increasing angles). Join roots to their corresponding pole by straight fan segments. These lie in the respective exterior sectors; the certified rotation/outer-rim audit is attached and gives actual physical planar graphs. All comparisons enter the fixed pure SCC orientation or leave it to a terminal, with mate reversal, so no self. The exact H is complete bipartite between all \(\alpha+\gamma\) sources and \(\beta+\eta\) sinks. Each comparison is essential: an old-incident one is needed for that root to reach any opposite root; each comparison of the two smooth blocks is needed by a cross-lobe source/sink route in the appropriate direction (the unique simple path through v uses it), and cyclic detours cannot rescue a deleted comparison. There is no legal thin contraction internal to the graph: each outer pole has one internal comparison plus at least one old neighbor; each central pole has two internal comparisons. There are t=3 hidden pairs, C=n+4 comparisons, and two carried blocks, both traversable by insertion into any demand's walk.

In effective simple-path weights, write s_i/t_j for the single source/sink stub weights. Simple paths within the same outer bank have no internal comparison. Cross-lobe source→sink paths use the unique two-comparison arc via the central bank, of monomial A for u→w and B for w→u. Thus the exact polynomial response is
\[
 R_{ij} =
 s_i t_j\,\begin{cases}
 1,&i,j\text{ attached to the same outer bank},\\ A,&i\text{ at u},j\text{ at w},\\ B,&i\text{ at w},j\text{ at u}.
 \end{cases}
\]
The rank of this log-monomial map is n: the ordinary full bipartite stub scaling has rank n−1 (only common opposite scaling gauge), and one additional visible invariant is the product AB via a cross ratio of one root of each role in each lobe. There is no second independent cycle invariant: A and B enter modulo source/sink scales only through their product, since one can absorb A by rescaling the u-sources and u-sinks inversely, changing the other block multiplier to AB. Equivalently every crossing quartet's residual smooth-cycle exponent has equal coefficients on both cycle blocks (with compatible signs). Thus \(\delta_{\rm cactus}=1\) and generic common rank n, while full C−t=n+1.

For independently chosen old-to-old finite walk rows, all demands carry both smooth cycle blocks (the SCC is entirely reachable), and every possible bank rectangle is available. For complete bipartite H with s,t_0 roles, the rectangle lattice has rank \((s-1)(t_0-1)=m-(n-1)\) (fix one reference source and sink; the rectangles with that row/column form an independent basis by eliminating remaining entries). Both carried face coordinate spaces in the independent criterion are all of Q*, so independent path-choice rank is \(\min(n+1,m)\). For any mass choice with n≥5 and m≥n+1 (in particular masses 1,1,1,2), it equals n+1 and is strictly larger than the common response rank n. This difference persists in perfectly ordinary, exact physical, positive, comparison-essential and internally thin-free witness. It does not contradict the minimum-rank conjecture: this complete bipartite circular order has sign groups contiguous after cyclic merge (the two source arcs adjoin across the cut and the sink arcs adjoin), so a single physical bank suffices for the same H. The three-bank bouquet is not minimum.

This is a different obstruction than the earlier mandatory Hall counterexample and the independent affine-offset family. It proves that even a correct full independent finite-walk path-rank certificate cannot be promoted to a full common-weight Jacobian statement without a separate analysis of shared weights. The cactus block formula captures that distinction exactly.

## 7. Native replay and scope

The native source keeps actual physical matched-pole rotations and literal BFS. It contracts only matching edges, runs an edge-block decomposition with parallel edges, and verifies cactus status rather than assuming it from a generator's name. It computes the demand carrier of every requested pair from both forward and backwards literal reach, marks actual ambient carrier faces, checks equality with the number of carried cycle blocks, independently enumerates vertex-simple literal old-to-old paths, and verifies all simple route edge-count vectors equal exactly the independent legal arc choice products in flexible blocks. It inverts the literal Green matrix exactly modulo 1009, separately deletes each smooth cycle block to compute its L factors, audits g_v(1−ρ_B)=L_v and symmetric mate diagonals, and compares each full Green response with the sum of its effective simple-route weights. It derives the carried cycle offsets for every actual bank quad by exact integer linear elimination on disjoint cycle-block supports, checks all finite carried-block subfamilies in both the common and independent Hall conditions, and compares the predicted generic common rank with several independent finite-field log-Jacobian trials. The pseudoforest edge-essentiality check really deletes each comparison and recomputes support; every eligible stock is tested for full rank. For the bouquet family the coordinates generate the actual physical rotation, no-self support is verified, and all mass variations 1 through 3 are tested.

General default: 870 actual productive cactus stocks (365 nonpure), 1713 cycle blocks of which 880 smooth, 343 flexible nonsmooth, 490 unfilled, 1223 carried. 15001 pair responses, 15609 actual simple path monomials, 2654 exact smooth-block renewal diagonal checks, 110143 walk/reweight assertions (includes DFS traversal counts and response comparisons), 4345 modular rank trials; all 870 happened to be comparison-essential and satisfy full common rank in that general sampled family. 279 actual comparison-essential pseudoforest stocks all full rank. Separately 81 actual bouquet masses 1..3, 80 strict one-dimensional independent/common rank gaps, all comparison-essential and no-self; the single all-mass-one example has m=4 and independent rank4=common rank. The proof of general cactus exact rank and pseudoforest full rank is independent of these stocks.

This packet invokes ordinary block-cut-tree separation and first-hit Green factorization, the prior integral carrier/physical-quad theorem, and linear matroid representatives. These are the specified ingredients; no novelty is claimed for the individual classical identities. The new scope is the exact same-graph positive loop-removing reweight for actual physical comparison cacti, exact common-weight rank criterion, full essential pseudoforest result, and explicit strict independent/common rank separation. No assertion concerns B2 or any universal complexity-class claim.
