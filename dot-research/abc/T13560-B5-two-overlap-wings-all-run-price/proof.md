# Full all-run exact-price theorem for two overlapping circular complete bipartite wings

**Status: PROVED.** This packet closes the paid-pair price for every fixed circular order and arbitrary positive group masses in this two-overlapping-wing family, including all low/mixed/high run combinations. It extends the earlier sole-common-edge and both-high-run results. The underlying general B5 pricing problem remains open. No new claim on the rank of all minima is made.

## 1. Model and formula

Let the mutually disjoint nonempty groups of old points be \(A_0,B_0,A_1,B_1,A_2,B_2\). Prescribe precisely the demands
\[
H=M_1\cup M_2,\qquad M_i=(A_0\cup A_i)\times(B_0\cup B_i).
\]
All old points lie in a specified circular order on the disk boundary. The physical witness uses an arbitrary number of hidden matched pairs ("banks"); matching edges and comparison edges are drawn as actual plane edges, with no comparison between two old endpoints. No old transit and no old self are allowed, and the learned unordered pairs must be exactly \(H\). As usual a comparison between poles \(p,q\) represents literal arcs \(p\to q^*,q\to p^*\), and old vertices have their formal unembedded terminal mates. A literal route uses alternating comparison and matching edges physically. Price is the number of paid matching pairs, not comparison count. Sources and sinks mean the two prescribed graph colors; we do not assume a global pure orientation of hidden comparisons.

The earlier feasibility theorem for this family states that, up to cyclic rotation/reversal and exchanging wings, the only feasible order is four consecutive blocks
\[
 A_0,\quad W_1=A_1\cup B_1,\quad B_0,\quad W_2=A_2\cup B_2.
\]
No order within either private block is restricted. Necessity follows by restricting to one selected \(a\in A_0,b\in B_0\) and the sole-common-edge family: the private sets must occupy opposite open a-b arcs for every such choice of a,b, forcing the two common groups into the two gaps between the private blocks. The earlier both-high-run packet includes the all-order feasibility proof; the construction below again proves sufficiency at every run profile.

For a feasible order let \(r_i\) be the number of maximal circular A-color runs (equivalently B-color runs) in the order restricted to wing \(i\) plus both common groups. Let
- \(\alpha_i\) be true iff the A-run containing \(A_0\) contains no private \(A_i\) root;
- \(\beta_i\) be true iff the B-run containing \(B_0\) contains no private \(B_i\) root;
- \(p_A=\mathbf1_{|A_0|>1}\), \(p_B=\mathbf1_{|B_0|>1}\).

For binary \(u_A\ge p_A,u_B\ge p_B\) define
\[
 \ell_i(u_A,u_B)=
 \begin{cases}
 1,&r_i=2\text{ and }\big[
   (u_A=1,\ \alpha_i,\ |B_i|=1)\text{ or }
   (u_B=1,\ \beta_i,\ |A_i|=1)\big],\\
 r_i,&\text{otherwise}.
 \end{cases}
\]
The exact price for this feasible circular order is
\[
\boxed{t_{\min}=\min_{\substack{u_A,u_B\in\{0,1\}\\u_A\ge p_A,\ u_B\ge p_B}}
 \big(u_A+u_B+\ell_1(u_A,u_B)+\ell_2(u_A,u_B)\big).}
\tag{1}
\]
A witness for every minimizing choice of flags is constructed explicitly below. Thus only four candidates need comparing for a known feasible word. This is a formula for this structured geometric demand family, not a general graph optimization algorithm.

For \(r_1,r_2\ge3\), formula (1) is the prior \(r_1+r_2+p_A+p_B\). If both common groups are singletons, one optional flag can pay for itself by saving one wing, and improves price by one exactly if it saves both. This recovers the earlier sole-common-edge rule. With multiple common roots the corresponding flag is already mandatory; a single low-run wing may then genuinely cost only one private bank rather than two. A two-wing saving with opposite connector types is also allowed.

## 2. Trace rectangles and a rigorous reusable outer-face obstruction

For a productive hidden bank, let its two literal states be \(s,s^*\). The sets of old roots reaching them are disjoint; otherwise some old \(x\) reaches both, and contraposing one prefix gives \(x\to x^*\). Their cross-product is in \(H\), since any two such prefixes may be joined by reversing and mating the second one. Each is nonempty for a productive bank. Because \(H\) is bipartite, all roots on a trace side have the same prescribed color: a root in the nonempty opposite trace must be adjacent to all of them. Orient the labels so its A-trace is sources and its B-trace is sinks. This is a local trace orientation, not an assumption that all hidden comparisons are coherent. Each bank on a route for \(c\in A,d\in B\) contains \(c,d\) in these respective traces, by taking the prefix and contraposing the suffix. Every demand route uses at least one bank, because direct old-old comparison is forbidden. Delete unproductive banks if necessary.

A private demand of wing i is a pair of \(M_i\setminus(A_0\times B_0)\). A bank serves wing i if its trace rectangle contains any such private pair. We partition all productive paid banks into:
- exclusive i: serves wing i and not the other (count \(e_i\));
- shared A: serves both wings, A-trace contained in \(A_0\) and B-trace meeting \(B_1\) and \(B_2\) (count \(k_A\));
- shared B: serves both wings, B-trace contained in \(B_0\) and A-trace meeting \(A_1,A_2\) (count \(k_B\));
- common-only: serves neither private wing (count \(k_0\)).

This classification is exhaustive and disjoint. An A-trace containing an \(A_i\) root and a B-trace containing a \(B_i\) root forbids any private root from the other wing on either side. Thus every bank serving a private-private pair is exclusive. A rectangle serving both wings cannot contain any such own-wing private-private pair. If the two served private pairs are source-common spokes they force both private sink groups and all A-trace roots into \(A_0\); if both sink-common spokes, the dual holds. One private sink and one other private source would force a forbidden cross-wing pair, so there is no mixed shared type.

We use the following graph-minor form of the disk theta obstruction throughout.

**Outer-three-branch lemma.** In a graph embedded in the closed disk let \(P,Q,Z_1,Z_2,Z_3\) be mutually vertex-disjoint nonempty connected physical subgraphs. Each \(Z_j\) is adjacent to both \(P\) and \(Q\), and contains some old boundary point. This configuration is impossible. To prove it, add a new outer vertex \(w\) in the complementary disk on the sphere, joined to the three distinct boundary points by a noncrossing outer fan. Contract each of the five connected branch sets, preserving \(w\). The resulting graph has a \(K_{3,3}\) minor with sides \(\{P,Q,w\}\) and \(\{Z_1,Z_2,Z_3\}\), which is impossible for a plane graph. Extra edges and unmarked old vertices in any other branch set are immaterial. A shared old vertex or a path to an old vertex may be INCLUDED in a middle branch set; we never assume that a physical contraction preserves the original positions of contracted old vertices or that a marked boundary point lies literally on the central theta path. Matching edges are actual physical edges and can be used in these *undirected topological branch sets*. This is not permission to treat them as arbitrary literal transitions.

All subsequent exclusions of a forbidden bank on a demand path use its trace rectangle, hence apply also to arbitrary nonpure witnesses. Crossing or coinciding interiors of comparison edges cannot bypass this argument: the graph is physically plane; sharing an edge implies sharing its endpoints. A simplified literal route from an old root cannot visit both states of one bank by no-self and cannot revisit a state after loop erasure; its physical bank traversal therefore uses both poles exactly once. Unmatched old points are endpoints only.

## 3. Mandatory common banks, irrespective of runs

We prove
\[
 k_A\ge p_A,\qquad k_B\ge p_B. \tag{2}
\]

### 3.1. If at least three common roots, there is a shared bank

Choose actual carriers of all private demands of each wing. For wing i let \(P_i\) be their union with all common old vertices removed. This physical subgraph is connected: first the carriers of all \(A_i\times B_i\) connect every private root, since this complete bipartite graph is connected and no internal old vertex was used. Every remaining private spoke has a private endpoint in this core, and after deleting its common endpoint its carrier is still attached to the core. Each common A root has a comparison to \(P_i\) along a demand with some private \(B_i\) endpoint, and each common B root similarly via \(A_i\).

If there is no shared bank, the two hidden cores are bank-disjoint, since any bank on both selected private carriers would serve both wings. Their private old endpoints are distinct. Thus \(P_1,P_2\) are disjoint connected hubs, each adjacent to every common old point. Any three common old singletons are three middle branch sets in the outer-three-branch lemma. Contradiction.

### 3.2. A shared fork cannot substitute for a mandatory merge

Suppose \(|B_0|\ge2\), \(k_A>0\), but \(k_B=0\). We derive a contradiction without assuming any limit on \(k_A\) or the exclusive counts.

For each wing i choose actual carriers of all demands with private source \(c\in A_i\) and sink \(d\in B_i\cup B_0\). Let \(P_i\) be their union after removing the common old sinks. Again \(P_i\) is connected via the private-private carrier union; all remaining spokes attach to a private source, and every common sink is adjacent to each core. These cores are disjoint: if any bank belongs to both, it serves private-source demands from both wings, so must be shared B, excluded. The old private endpoints are disjoint, and no path uses common sources at all.

Choose a shared A bank \(F\), some root \(a\in A_0\) reaching its source-progress state, and private sinks \(d_i\in B_i\) reached from that state. Take an actual prefix \(a\to F\) and actual suffixes \(F\to d_i\). The prefix including F cannot meet a hidden bank of either \(P_i\): a bank on this prefix is on both \(a\to d_1\) and \(a\to d_2\), hence serving both is shared A; its source trace excludes every private source, contrary to being on a \(P_i\) carrier. The suffix to \(d_i\) cannot meet \(P_j,\ j\ne i\). Indeed a bank there is on \(a\to d_i\) as well as a route with a private source from \(A_j\), so its rectangle would include a forbidden \(A_j\times B_i\) pair. This reasoning uses the source trace sides fixed by the bipartition, even if literal relative orientations differ in the original graph. Old endpoints cannot be traversed.

Truncate each suffix just before its first physical entrance in its own \(P_i\), which exists since \(d_i\in P_i\), and keep the edge of contact as adjacency. More precisely, for a carrier entering a bank of \(P_i\), stop at the previous physical vertex, including the edge up to its endpoint in \(P_i\) only as the connecting edge; if it meets an old private endpoint, use that final comparison as connecting edge. The prefix plus these two truncated suffixes is a connected physical subgraph \(Z_3\) disjoint from the hubs, containing old a and adjacent to both. The union is connected through F even if suffixes share additional initial physical pieces. It contains no common sink, as old points are not transit. Two distinct \(b_1,b_2\in B_0\) are singleton middle branch sets \(Z_1,Z_2\). Outer-three-branch contradiction.

Thus if \(|B_0|\ge2\), the existence of any shared A bank forces a shared B bank. Reversing colors gives the symmetric assertion. Together with 3.1 this proves (2): e.g. when \(|B_0|\ge2\), at least three common roots guarantee some shared bank; if none shared B, then shared A exists and is impossible. The argument with A and B reversed gives the other mandatory flag. This is why common groups of mass 2 or more cost actual paid connectors regardless of private run profile.

## 4. Exclusive bank count and the low-run exception

Every wing has a private-private demand and hence \(e_i\ge1\). For \(r_i\ge3\) the prior full-trace SCC theorem and run multiplicity imply \(e_i\ge r_i\). The dependency is exact: in an arbitrary actual two-color complete-bipartite circular witness with at least three alternating source/sink runs (not only a saturated or minimum witness), some bank has the full opposed root traces; its SCC orbit has at least the number of runs physical banks. The first assertion is the full-entry/equal-label reach-tree theorem in T11425 (also independently derived in the prior two-wing packet); the second is the actual alternating run count lower bound of T11450. Restrict to wing i by deleting the other private old roots and their incident comparisons. There is no old transit, so this does not change the retained old demands; retain the hidden route subgraph. The resulting full-trace SCC gives at least \(r_i\) banks containing all private-private pairs of wing i. Its original trace cannot add any private roots from the other wing, because that gives a forbidden pair. Thus all these banks are exclusive i. This invocation is for arbitrary allowed original witnesses.

We now establish a precise condition when \(r_i=2\) but \(e_i=1\). Write \(P\) for the sole exclusive i bank.

### 4.1. Direct private incidences and exclusion of a whole common trace

Every bank on any \(c\in A_i,d\in B_i\) demanded route is exclusive i. With only P available, a simplified route therefore goes directly through P: the two comparisons from \(c,d\) to opposite poles of P are actual edges. This holds for every private source and sink in the wing. In particular P's trace contains all \(A_i\) and all \(B_i\).

If P's trace also contains even one common \(a\in A_0\) and one common \(b\in B_0\), its restriction to these two common roots and the entire private wing preserves both color runs (a common block consists of one color only). It therefore contains an alternating four-root restriction. A bank with an alternating four-root trace cannot be a singleton literal SCC orbit. Here is a self-contained argument. Choose simplified actual prefixes of both opposed trace groups to their reached states of P and stop *before* the final matching edge, so the two connected path unions end at the two distinct poles of P. For any shared physical bank away from P, if the reached states agree, the two suffixes from that state give both states of P, causing self at a prefix root. If the reached states are opposite, the first suffix to P and the mate reversal of the other suffix show that this other bank is in the SCC orbit of P. If the orbit consisted only of P, this is impossible. The two unions cannot share an old root, since traces are disjoint and old roots are not transit; they are disjoint at P because they stop at distinct poles and already were simplified. Distinct connected unions joining alternating old ends violate the Jordan separation theorem. So the orbit must contain another bank. Every bank in the orbit has the same reached-root trace pair and thus is exclusive i, contradicting \(e_i=1\).

Consequently P is missing *all* common A roots from its A trace or *all* common B roots from its B trace (possibly both); merely dropping some common copies does not evade the alternating trace argument. Also any restriction of P's actual trace has at most one circular run per color, since the same proof otherwise forces a second exclusive bank.

### 4.2. Capacity one for each shared connector

Suppose P is missing all common A roots. For every private sink \(d\in B_i\), a route \(a\to d\) from any common A root avoids P. All banks on it serve that private spoke. Since P is the only exclusive i bank, every bank on the route is shared A, by the exhaustive classification. A shared B bank has sink trace in \(B_0\) and cannot serve this demand. Therefore some shared A bank has a direct physical comparison to d (the final comparison in the route).

We show that each particular shared A bank F can be directly compared to at most one \(B_i\) root. Suppose two distinct \(d_1,d_2\in B_i\) have such comparisons to F. They both have direct comparisons to P from 4.1. Regard the two entire matched pairs F and P (including their matching edges) as the disjoint connected physical hubs, and the two old \(d_1,d_2\) as two singleton branches.

We construct a third connected middle set, disjoint from these four. Fix common \(a\in A_0\) reaching the source-progress state of F, common sink \(b\in B_0\), and private source \(c\in A_i\). An actual prefix \(a\to F\) and actual route \(a\to b\) connect F physically to b, via a. Neither can encounter P: every bank on these carriers contains a in its A trace (for the prefix, append a suffix to any sink reached from F), while P contains no common source. The union avoids \(d_1,d_2\) since those old points cannot be transit. In that union choose a simple physical path from the first hub F to b, trimmed after its last physical vertex of F, so its remainder has no F or P vertex. Similarly the actual direct comparison from c to P's input pole, together with any actual carrier \(c\to b\), connects P physically to b; it avoids F because no private source can reach the shared A bank's source-progress state (equivalently, any bank on the demand \(c\to b\) must include c in its A trace). It avoids \(d_1,d_2\) by old nontransit. Choose a simple physical path to b trimmed after its last P vertex. These two remainders together are a connected physical set containing b, since both end at b; they exclude the hubs, \(d_1,d_2\), and are adjacent to both hubs by their previous edges. There is no need for the two selected paths to be mutually disjoint. This is the third middle branch, impossible by the outer-three-branch lemma.

Hence the number of distinct private sinks is at most the total number of shared A banks:
\[
 \text{P misses }A_0 \quad\Longrightarrow\quad |B_i|\le k_A.
 \tag{3A}
\]
Reversing colors proves
\[
 \text{P misses }B_0 \quad\Longrightarrow\quad |A_i|\le k_B.
 \tag{3B}
\]
This counts distinct actual banks, not a schematic capacity or the number of chosen paths. It applies even if two shared banks have the same trace or the global witness has additional non-private banks.

### 4.3. The run conditions

Orient the circular wing word from its common A block to its common B block along the private arc. Since \(r_i=2\), the word has the form
\[
 A_0,\ A'_i,\ B'_i,\ A''_i,\ B''_i,\ B_0
\]
where \(B'_i,A''_i\) are nonempty; \(A'_i,B''_i\) may be empty. Here the displayed symbols denote contiguous group segments in the private order, not new label groups. \(\alpha_i\) holds iff \(A'_i\) is empty, and \(\beta_i\) iff \(B''_i\) is empty. For the second wing we read the opposite circular direction from A to B; the definition is invariant.

If P misses all common A but contains even one common B, its restricted word includes both private source segments and all private sinks plus one common B. Unless \(A'_i\) is empty, the restriction still has an alternating four-root trace (take a private source from each segment, a sink in \(B'_i\) and the retained common sink). Thus \(\alpha_i\) must hold. Symmetrically if P misses B but contains common A, \(\beta_i\) must hold. If P misses both common groups, private-only order contains an alternating four-root restriction exactly when both \(A'_i,B''_i\) are nonempty; at least one of \(\alpha_i,\beta_i\) therefore holds, and both capacities (3A),(3B) apply. We have proved the useful implication
\[
 r_i=2,\ e_i=1\quad\Longrightarrow\quad
 (\alpha_i\ \&\ |B_i|\le k_A)\quad\text{or}\quad
 (\beta_i\ \&\ |A_i|\le k_B).
 \tag{4}
\]
More specifically the option in (4) comes from the trace P actually misses; this is used below.

## 5. Why paying for a second shared fork cannot save two wings at once

For any witness let \(u_A=\mathbf1_{k_A>0},u_B=\mathbf1_{k_B>0}\), admissible by (2), and
\[
 E=(k_A-u_A)+(k_B-u_B)+k_0\ge0.
\]
It suffices to prove \(e_1+e_2+E\ge\ell_1(u)+\ell_2(u)\). A wing can save at most one bank relative to its \(\ell_i\), and only when \(r_i=\ell_i=2,e_i=1\). If \(E=0\), (4) and \(k_A=u_A,k_B=u_B\) rule out these savings. If \(E\ge2\), both possible savings are offset by E. If \(E=1\) and at most one wing saves, again the inequality follows.

The sole dangerous case is \(E=1\) with savings in both wings, so \(r_1=r_2=\ell_1=\ell_2=2\) and \(e_1=e_2=1\). It cannot be an extra common-only bank, because (4) depends only on shared counts. The extra must be the second shared A bank or the second shared B bank. By symmetry suppose there are exactly two shared A banks \(F_1,F_2\), and at most one shared B bank. For each wing let \(P_i\) be its only exclusive bank. Because no B-saving was already allowed by the binary flags, the B option in (4) cannot hold. Therefore \(\alpha_i\) holds, \(|B_i|=2\) (not 1, or its binary A flag already saved the wing), and \(P_i\) misses all common A. Indeed if it missed B but contained A, the B option would necessarily hold; if it missed both, a non-A option would also be B and impossible. This justifies the P_i exclusions even for partially represented common groups.

By 4.2 each of the two private sink roots in each wing is directly compared to a shared A bank, and one shared A bank cannot touch both. Thus for each j=1,2 and each i there is **exactly one distinct** \(d_{ij}\in B_i\) directly compared to \(F_j\); distinct d's in a wing belong to different F's. By 4.1 they also directly compare to \(P_i\). We form connected middle sets \(Z_j\) from entire \(F_j\) matching pairs plus their two chosen private sinks \(d_{1j},d_{2j}\) and their direct comparison edges, j=1,2. They are disjoint from each other and from the hubs (entire distinct paid pairs \(P_1,P_2\)). Each contains old points and is adjacent to both hubs.

Choose any common sink b and one private source \(c_i\in A_i\) in each wing. For each i the direct comparison \(c_i\)–\(P_i\) and a carrier \(c_i\to b\) connect \(P_i\) physically to b without encountering either shared A bank (their source trace excludes \(c_i\)). They do not encounter \(P_j\), j≠i, because \(P_j\)'s trace contains all \(B_j\) and encountering it on \(c_i\to b\) would force a forbidden private cross demand. They cannot use any \(d_{ij}\), since all are old sinks other than endpoint b. Hence choose simple physical paths from each hub to b in these unions, trimmed after that hub as in 4.2. Their remainders are joined at b; together they form a third connected middle set adjacent to both hubs, disjoint from both and from \(Z_1,Z_2\), containing old b. The outer-three-branch lemma is contradicted. The symmetric argument excludes two shared B banks subsidizing both wings. This eliminates the sole dangerous E case.

We conclude for every arbitrary actual witness
\[
 t=e_1+e_2+k_A+k_B+k_0
 \ \ge\ u_A+u_B+\ell_1(u)+\ell_2(u)
 \ \ge\ \text{right hand side of (1)}.
\]
If unproductive pairs had initially been present, first deleting them only decreases the price, so the same original lower bound holds. This is a physical all-witness lower bound. No conclusion was inferred simply from a rectangle cover or a failure of a prescribed straight-line drawing.

## 6. Matching actual upper construction for any admissible flags

Fix flags \(u_A,u_B\). Compress each common group temporarily to one virtual root a or b in its associated boundary block. If the respective flag is 0, the group is necessarily a singleton and the virtual root is that actual old point. If it is 1, plan to replace that virtual root by a physical paid matched pair: the pole facing the old group has direct comparisons to all its common old roots, and the other pole carries every comparison incidence previously at the virtual root. In a tiny disk at the corresponding boundary cut, lay out its matched edge and disjoint ordered fan; the old group is a consecutive boundary block, so all comparisons of both subdisks meet the inner pole in their existing cyclic order. This is an actual local expansion. The virtual A root is used only as a source; after expansion it is the A-progress pole fed from every actual common old source, not a bidirectional old-transit vertex. The virtual B root is only a sink, and the dual expansion gives every actual common old sink. In particular every formerly direct old-old comparison in the intermediate sketch must touch a virtual root whose flag is 1; such comparisons become legal actual paid-pole edges only in the final drawing.

Split the disk into two subdisks by an a–b seam (common virtual endpoints). Each subdisk contains the corresponding private block. Construct local comparison networks as follows.

- For a wing with \(\ell_i=r_i\), use the standard circular two-color run cycle, of exactly \(r_i\) paid pairs. In its alternating old order, group each A-run and the subsequent B-run. One paid pair per such group has the A-run comparisons on its input pole and B-run comparisons on its output pole. For \(r_i\ge2\) compare each output pole to the next input pole around a small directed cycle. This physical cycle (including the matched pair edges) lies near the interior rim with all old spokes on its exterior, respecting their ordered groups. For \(r_i=1\) the single pair has the two ordered fans and no cycle. The literal A-progress graph reaches every local sink from every local source; its mate reversal gives the opposite orientation. No other old demands occur. The local whole wing provides the virtual a→b relation.
- If \(\ell_i=1<r_i=2\) by the A criterion, \(u_A=1,\alpha_i\) and there is exactly one private sink d. The private arc from a to b is precisely a,d,all private sources \(A_i\),b: \(A'_i\) is absent and \(B''_i\) must be empty because \(B'_i\) is nonempty and \(|B_i|=1\). Place one paid pair with all private sources on the input and d plus virtual b on the output. The reduced word after removing a has a single A-run, so this is an ordinary planar two-fan drawing. Add a virtual comparison a–d in the boundary gap between these consecutive roots, outside the interior of the fans. Its a endpoint will be the paid group's inner pole. All required private edges of this wing are present; virtual a→b may be absent. No illegal final old-old edge survives.
- If saving by the B criterion do the dual construction (one private source adjacent on the arc to b, single pair for the remaining one-run rectangle, and virtual comparison from that private source to b). If both criteria hold choose either one. As before the appropriate flag is 1 and the added comparison is legal after expansion.

When at least one wing uses the full run construction, the common virtual a→b relation already exists. If both are saved, add a single virtual comparison along the separating seam from a to b. At least one of these endpoints has flag 1 (because saving requires a flag); the comparison therefore becomes legal after expansion. If the savings have opposite types both endpoints have their flags 1, so this seam is an ordinary comparison between the two paid connector poles. In all cases, take the two subdisk networks on their respective sides of the seam and order the incidence groups at a,b separately, with the optional seam edge between them. Their interior drawings are disjoint. Carry out the local flagged-group expansions just described, each replacing the virtual root strictly inside its neighborhood, with the old fan on the disk boundary side and the two subdisk incidence sectors and optional seam on the inner pole side.

To verify the final support directly, orient each drawn comparison from source or hidden output pole to a hidden input or sink pole. Every physical matched pair has its input and output as distinct actual poles; its forward literal state is reached by comparisons at the input and leaves along comparisons at the output. Thus the A-progress literals form a coherent directed graph, and the opposite literal arcs are just its mate-reversed graph. An actual old A-root has only outgoing progress arcs, an actual B-root only incoming, and they cannot serve as internal vertices. The common A connector, if present, likewise has no entering progress comparison except those from actual A_0 roots; the common B connector has no exiting progress comparison except those to actual B_0 roots. A path starting in a private source of wing i cannot enter the common source-flank connector, cannot move into the other subdisk via the common sink connector, and has no other inter-wing edge. The seam comparison is from the common source to common sink side only. Consequently the reached old sinks of all \(A_i\) are exactly \(B_i\cup B_0\); those of \(A_0\) are exactly \(B_0\cup B_1\cup B_2\). There are no same-color demands or self; reversed arcs give no additional unordered pairs. All direct comparisons in the sketch that had two virtual/old ends were precisely the flagged adjacent spoke or flagged seam cases, so none are old-old in the final witness.

Exactly \(u_A+u_B+\ell_1+\ell_2\) actual physical matching pairs were used. Choosing a minimum over flags proves (1). The lower bound even for nonpure witnesses and this upper coherent rotation match exactly.

## 7. Native controls and provenance

The standalone replay constructs the actual comparison/matching graph and its final rotation for **every minimizing flag choice**, including optional singleton connectors, partially saving one low-run wing, same-connector double savings, opposite-connector double savings, and all seam cases. It calculates the exact old reach support using both mate-reversed arcs for each comparison, checks every old self forbidden, no old-old comparison, twin darts, the actual fixed rim face, and plane Euler. Its finite ranges are explicitly given in the replay; these controls do not prove the arbitrary masses lower bound.

A separate independent small-stock enumeration invokes the earlier exact B5 normal form: candidate opposed trace rectangles whose root intervals are compatible (T11450 and subsequent signature normal form), their run-weighted distinct SCC orbit sets, and the deterministic canonical plane rotation construction for product order covers. For each price below and through the candidate, it enumerates all feasible candidate families and constructs an actual expanded rotation of the first feasible family with BFS/signature checks. It recovers the formula on all chosen independent small common-group candidates up to the displayed n bound. The proof above does not rely on this enumeration, and the enumeration is not a census of all demand graphs.

This packet references the previously proved B5 actual full trace and exact run bounds, the earlier sole-common-edge two-wing exact price, and the earlier both-high-run common-group theorem. The new all-run statement removes that last theorem's high-run assumption, supplies the two-connector mandatory threshold in arbitrary witnesses, and identifies the exact savings and the global two-fork spacing obstruction. The graph-minor formulation of the disk obstruction is elementary planarity, not a claim of novelty about K3,3. No priority claim is made for the full formula until literature comparison. The unrelated full common-Jacobian conjecture, B2, universal complexity routes, and handbook Q2/Q7 are not treated here.
