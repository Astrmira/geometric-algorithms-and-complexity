# All cographic containing charts: high SOURCE girth forces large free supplement and paid saturation budget

2026-12-27 B4. Strict analytic boundary to B4's actual cographic-Gomory-Hu tension gain paid theorem. It applies to ALL verified containing tension graphs, not only a fixed graph or acquisition heuristic. It is a limitation of the particular exact retained saturation/paid certificate, not a lower bound on SAT or actual word acquisition. Crucially this uses the actual signed SOURCE's incidence girth, not girth of its later native exact-one B2 compiler. Includes a genuine connected balanced exact-five YES log-source-girth family by an elementary finite cover existence proof. No rank preservation or fixed-gap reduction claim.

## 1. Left dependency support in actual high-girth proper three-literal source

Let D be actual signed m-by-n incidence: each physical source row has three distinct variables with signs +/-1, variable occurrence bounded (d=5 exact-five). Let the actual bipartite row-variable incidence graph have ordinary graph girth G (Berge girth G/2). Let y in ker_R D^T be nonzero and S its support of actual physical rows. Every actual variable touching S has at least two incidences in S; otherwise its corresponding signed coordinate in D^T y would be +/- one nonzero y entry, impossible. In the induced row-support subgraph consisting of all S rows and all their adjacent variable incidences, every row degree is exactly3, every variable degree >=2.

Choose one row of S as root. Grow a nonbacktracking exploration along actual incidence edges to even graph distance 2t, t=floor((G-1)/4). At root there are 3 variable neighbors, each with at least one other row neighbor. At each reached non-root row, there are at least 2 forward variable edges (its degree exactly3); from each variable at least one forward row edge. Select one forward continuation at a variable if desired. No two distinct paths in this tree of length <=2t reach the same vertex, and no path repeats a vertex: otherwise their union contains a simple cycle of length <=4t<G (or a repeated-vertex nonbacktracking path gives a cycle at most 2t). Thus for t>=1 there are at least 1+3(1+2+...+2^(t-1)) distinct S rows. For t=0 at least one. In particular

    every nonzero real left dependency has |supp(y)| >= ell := 2^floor((G-1)/4).

All counts are actual row IDs, independent of signs or target values. This uses no generic expansion assumption beyond true incidence girth. Exact lower bound can be sharpened but is enough here.

## 2. Every containing tension graph has large graph girth

Suppose any directed multigraph H on the m actual physical row edge IDs has verified containing integer tension lattice C=im_Z B_H^T containing Lambda=D Z^n (B_H its oriented vertex-edge incidence). In particular every actual D column is a real tension. For any oriented simple cycle of the underlying graph H, its signed unit circulation c satisfies B_H c=0 and hence D^T c=0. It is a nonzero actual source left dependency with support exactly the physical edge IDs of that cycle. (Parallel edges give length2, a loop length1). Thus every H cycle length >=ell. For a proper source loops are anyway impossible because all tensions on a graph loop vanish, while its D row has three nonzeros. For ell>2 the graph has no parallel pair. H may have arbitrary isolated vertices, tree limbs, many components, high vertex degree, or alternative graph representation; they do not affect the argument.

We next bound its graph cycle rank beta(H) in terms of the ACTUAL m and girth lower bound ell without relying on a regularity assumption or supplied graph expansion.

## 3. Self-contained irregular graph cycle-rank bound

Remove isolated vertices and repeatedly remove degree-one vertices with their incident edge; this preserves cycle rank beta=e-v+c (tree components vanish with rank zero). The remaining 2-core may be empty, in which case beta=0. Otherwise let it have M<=m edges, V vertices and C0 connected components, all vertices degree >=2. Thus V<=M, and each component contains a simple cycle hence at least ell actual edges, C0<=M/ell. All its cycles still have length >=ell.

Assume ell>=6; small ell only gives a trivial bound. Set L=floor((ell-1)/2)>=2, so 2L<ell. Consider a random directed nonbacktracking walk of L edges on the 2-core. Choose its first directed edge uniformly among the 2M possibilities; at every later step, at current end vertex v, choose one of its deg(v)-1 outgoing directed edges other than immediate reversal, uniformly. The uniform distribution on directed edges is stationary: each edge v->w receives contributions from exactly deg(v)-1 incoming directed edges u->v (excluding w->v), each transition probability 1/(deg(v)-1). This holds across disconnected components as they are weighted by their directed edge counts. No mixing assertion needed.

The natural-log Shannon entropy of this walk's directed edge sequence is exactly

    log(2M) + (L-1) sum_v deg(v)/(2M) log(deg(v)-1),

by the chain rule and stationary transition distribution. Since 2L<ell, each such path is simple and is uniquely determined by its ordered pair of endpoints: two distinct length-L simple paths between the same ordered endpoints would yield a simple cycle of length <=2L. Hence the number of possible walks is <= V^2, even with disconnected components. Its entropy is therefore <=2 log V. For degree delta>=2,

    log(delta-1) >= (delta-2)/(delta-1) >= (delta-2)/delta

by log(1+x)>=x/(1+x). Consequently the per-step transition entropy is at least

    sum_v (deg(v)-2)/(2M) = (M-V)/M.

Dropping the nonnegative log(2M) term gives

    M-V <= 2 M log V/(L-1) <= 2m log(max(2,m))/(L-1).
    beta(H)=M-V+C0 <= 2m log(max(2,m))/(L-1) + m/ell.

In particular beta(H) <= O(m log(m+2)/ell) as ell grows, with explicit constants above. For pure cycle components M=V and only the C0 term needed. This elementary entropy counting is valid even with unbounded degree, disconnected graph or large tree attachments. We already excluded loops and parallel pairs for ell>2; in smaller-girth cases use the trivial beta<=m rather than this asymptotic function.

## 4. Uniform free-rank and paid-certificate obstruction

For ANY such containing graph, rank C=m-beta(H) (ordinary dimension of tension space equals v-c, including isolated vertices). Its actual supplementary free gain rank after incorporating D is

    k = rank C - rank_R D >= m - beta(H) - n.

On balanced exact-five source, m=5n/3, so k>=2m/5-beta(H). Suppose actual source girth satisfies G>=a log m for a fixed a>0 along a growing family. Then ell=2^floor((G-1)/4) is polynomially growing in m, and beta(H)=o(m), UNIFORMLY for all verified containing H. Thus k >= (2/5-o(1))m. In particular the earlier rank/index paid theorem cannot infer a small free supplement from high source girth; it gives the opposite on every chart.

Stronger than merely failure of its upper bound: any actual physical paid set S whose supported tensions generate all missing integral gain labels g(C_S)=Gamma must have |S|>=k. The free gain image rank of Gamma is k, whereas the supported tension subspace C_S has real dimension <=|S| (all coordinates outside S zero), and its free label image cannot have greater rank. Therefore a saturated-retained-deletion certificate of the particular kind used in the cographic paid theorem necessarily pays at least (2/5-o(1))m physical source rows. Even the complement two-phase sufficient OR bound |S|/2 from that method cannot certify arbitrarily tiny fixed relative loss. This statement is not that the returned actual word must incur half those losses, nor that some other deletion/rechart cannot solve it. It is a limitation of obtaining exact retained full tension saturation by complete supported gain generation on such a chart.

The >d GH contraction theorem still holds and keeps an actual containing chart on the SAME physical rows, so the same support/girth/rank argument applies AFTER that contraction as well. No way to evade this bound merely by choosing different graph labels or a different GH tree. This specifically addresses actual source incidence of D; the high Berge girth of the later native cubic B2 instance alone does not imply this property on recovered source clauses.

## 5. Genuine balanced exact-five YES log-source-girth family, elementary existence (no rank-safe claim)

For clarity the preceding limitation is not vacuous among YES sources. Start with three variables (a,b,c) and five distinct signed clauses, with sign patterns

    ++-, +-+, -+-, --+, ---.

Each variable has exactly two positive and three negative occurrences. Allzero satisfies every clause because each has at least one negative literal. The underlying incidence is the connected bipartite K3,5. Its graph covers inherit signs on local incidences and maintain the proper three-literal rows, balanced exact-five actual variables, and a genuine allzero satisfying word. We give a self-contained construction of connected covers with incidence girth at least a fixed positive times log size. It is only a combinatorial cover existence argument, not full kernel repetition or a gap-preserving general reduction.

Choose a spanning tree of K3,5; its non-tree edges form a free loop generator set of size r=15-8+1=8. Orient each non-tree edge for its voltage. The following integer matrices lie in SL(2,Z):

    A = [[1,2],[0,1]],     B = [[1,0],[2,1]].

They generate a free subgroup on these generators. Indeed fractional linear action on the extended real line has the two ping-pong sets X={|z|>1} including infinity and Y={|z|<1}. Every nonzero power A^j sends Y inside X, and every nonzero B^j sends X inside Y since |z/(2jz+1)|<1 for |z|>1 (similarly from infinity). Any alternating reduced word starting and ending in the same generator's syllables maps the opposite set into its own, hence not identity. A reduced word starting and ending in different generator syllables can be conjugated by a power of its first generator so that its first syllable remains nonzero and one new opposite-side conjugating syllable gives the same generator at both ends; thus also nonidentity. Single nonzero generator powers are plainly nonidentity. This proves the needed free group assertion directly.

For i=1,...,r take C_i=A^i B A^(-i). They freely generate a rank-r subgroup: after collecting consecutive equal-generator powers, any nonempty reduced word expands into B nonzero powers interspersed with nonzero A powers from the difference of distinct indices, hence a reduced nonidentity A,B word (initial/final A powers may also be present). Fix an integer K>=2 bounding the maximum absolute row-sum norm of all C_i and inverses. Assign identity voltage to every spanning tree edge and C_i to the ith oriented non-tree edge (use inverse on reverse traversal).

Any closed nonbacktracking walk of length <=g in the base graph yields a nonidentity integer matrix word in these voltages. Indeed the sequence of non-tree oriented edges is a nonempty reduced word: if it were empty the walk would be closed in a tree, impossible nonbacktracking; if two successive non-tree letters are inverses, the intervening tree-edge walk would be a closed nonbacktracking tree walk or empty (then immediate reversal), also impossible. Thus a genuine free nonidentity word of length <=g. Its matrix entries have absolute values <=K^g, by submultiplicativity. At least one entry differs from identity by a nonzero integer of magnitude <=K^g+1.

Choose a prime p>K^g+1 with p<=2(K^g+1)+2 (Bertrand's classical bound suffices). Every such nonidentity word stays nonidentity after reduction modulo p, simultaneously. Let G_p be the actual finite subgroup of SL(2,GF(p)) generated by the reduced C_i. Make the standard graph cover with vertices (base vertex, h) for h in G_p; lift each oriented base edge with voltage M to the edge from its tail fiber h to head fiber hM, inverse on reverse. It is locally bijective, and connected because the tree edges have identity voltage and the non-tree fundamental loops generate all G_p. A simple cycle in the cover projects to a closed nonbacktracking base walk, by local bijectivity; if length <=g, its word cannot be identity modulo p, contradicting closure of the fiber h. Thus incidence girth >g.

The size is at most a constant times |G_p|<=p^4=exp(O(g)) for this fixed base, so g>=a log size for a fixed positive a along unbounded g (sizes must grow; bounded degree graphs of bounded size cannot have arbitrarily large girth when containing cycles). Each lifted row still has exactly three distinct base-variable types, each variable degree5 with inherited 2+/3- signs, and connectedness as above. For g>4 all lifted rows have pair-linearity and cannot repeat the same unsigned support. The allzero Boolean word satisfies every actual lifted clause. Thus these are genuine growing connected proper balanced exact-five YES sources with logarithmic actual source incidence girth.

Applying §§1–4 to these YES sources gives the stated uniform rank/pay obstruction for every verified containing tension graph, even though an actual exact word is trivial. It is an obstruction to the structural solver certification route, not to finding the word by different methods. No conclusion about universal NP/QP/BPP follows.
