# Exact characteristic-two determinant for local affine occurrence-syndrome filters, a local Pfaffian obstruction, and a universal high-girth projection-near boundary

## 1. Scope and ordinary source model

This proof concerns ordinary finite exact-one source inventories. It gives a new polynomial weighted evaluation for a specific family of relaxed occurrence-consistency filters, plus exact low-order coefficient acquisition and a high-girth limitation of such projections. It does not provide a positive real soft-partition evaluator, a uniform fixed-gap solver, or a general NP containment. In the determinant part, all arithmetic is in an explicitly supplied finite field of characteristic two; square roots mean the unique finite-field square roots, not analytic approximations.

A source has rows of three indexed occurrence slots, each slot belonging to one logical variable. A row mode selects exactly one slot. Repeated logical variables in one source row are permitted in Sections 1–4 and are treated as distinct indexed slots. If variable \(v\) occurs \(d_v\ge1\) times, introduce a private binary syndrome space \(V_v=\mathbb F_2^{d_v-1}\), with indexed occurrence labels
\[
 p_{v,1}=e_1,\ldots,p_{v,d_v-1}=e_{d_v-1},
 \qquad p_{v,d_v}=\sum_{j<d_v}e_j.
\]
For \(d_v=1\) the sole label is zero. The only nonempty dependency for \(d_v\ge2\) is the set of all its occurrence labels, including the indexed equality of the two labels when \(d_v=2\). Let \(V=\bigoplus_v V_v\). For a tuple \(M\) of row modes put \(s_v(M)=\sum p_{v,j}\) over the selected occurrences of variable \(v\). Thus \(s_v(M)=0\) iff either every occurrence of \(v\) is selected or none is. Consequently \(s(M)=0\) is exactly the occurrence-consistent logical exact-one target; it gives the actual logical material bit per variable, and conversely.

Let \(\mathbb K=\mathbb F_{2^a}\). Row mode weights \(w_{ri}\) are arbitrary field scalars, with distinct formal indeterminates for distinct occurrences when a polynomial identity is desired. For any functions \(\ell_v:V_v\to\mathbb K\), define the weighted filter polynomial
\[
 Z_\ell(w)=\sum_M \left(\prod_r w_{r,M(r)}\right)
                \prod_v \ell_v(s_v(M)).
 \tag{1}
\]
The monomials in the row-mode weights are distinct for distinct tuples \(M\). This fact is essential to the later fingerprint extraction.

## 2. The exact affine local filter determinant

Write the characteristic-two commutative group algebra \(\mathbb K[V]\) with basis \(g^p\), multiplication \(g^p g^q=g^{p+q}\), and define \(z_p=1+g^p\). For any list \(p_1,\ldots,p_k\),
\[
 \prod_i z_{p_i}=\sum_{T\subseteq[k]}g^{\sum_{i\in T}p_i}.
 \tag{2}
\]
If the list is dependent, every fiber of the subset-sum map has even cardinality and this product is zero. If independent, the product is the sum over its full binary span. This also covers zero and equal indexed labels.

Apply \(\ell_v\) as a **linear functional** on each local group algebra by \(\ell_v(g^p)=\ell_v(p)\), and tensor these functionals across variables. Then (1) is exactly their evaluation on the product of the row group-algebra factors. Each row factor has the special expansion
\[
 \sum_i w_{ri}g^{p_{ri}}=a_r+\sum_i w_{ri}z_{p_{ri}},
 \qquad a_r=\sum_i w_{ri}.
 \tag{3}
\]
It chooses either no incidence port or exactly one indexed incidence port at row \(r\).

Suppose now **each \(\ell_v\) is affine linear** as a function of the binary syndrome coordinates with coefficients in \(\mathbb K\):
\[
 \ell_v(p)=A_v+\sum_j b_{vj}p_j.
\]
For a single selected incidence of local label \(p\), its evaluated factor is \(A_v+\ell_v(p)\). For no selected incidence it is \(A_v\). For two or more selected incidence ports, equation (2) either vanishes by dependence or evaluates to the sum of an affine linear function over a binary subspace of dimension at least two. That sum is zero in characteristic two: its constant term occurs \(2^k\) times, and each nonzero linear coordinate occurs \(2^{k-1}\) times. Thus at most one incidence port at each variable contributes.

Equation (1) therefore equals a weighted **monomer-dimer** partition on the ordinary bipartite source incidence graph. Vertices are the source rows and logical variables. The indexed edge corresponding to occurrence \((r,i)\) of \(v\) has weight
\[
 \beta_{ri}=w_{ri}\bigl(A_v+\ell_v(p_{ri})\bigr).
\]
An unmatched row vertex has weight \(a_r\), and an unmatched variable vertex has weight \(A_v\). The partition is the sum over all matchings of the product of selected edge weights and unmatched vertex weights. This is a polynomial identity for the original independent row-mode indeterminates; it is not a heuristic relaxation of the specified filter.

There is a direct determinant evaluator in characteristic two. Form a symmetric matrix \(B\) indexed by all row and variable vertices. Put the monomer weights on the diagonal, and at a row-variable pair put
\[
 B_{rv}=B_{vr}=\sqrt{\sum_{i:\,ri\text{ joins }r,v}\beta_{ri}}.
\]
Other off-diagonal entries are zero. The sum handles parallel indexed occurrences: because a matching can use at most one such edge, their weights add. In \(\mathbb F_{2^a}\) the square root is \(x^{2^{a-1}}\), computed exactly by repeated squaring.

In the permutation expansion of \(\det B\), every permutation having a cycle of length at least three pairs with the permutation obtained by reversing its first such cycle in a fixed canonical vertex order. The permutations are distinct and have equal entry products since \(B\) is symmetric; they cancel in characteristic two. Every remaining permutation consists only of fixed points and transpositions, giving exactly a matching. Its transposition contributes \(B_{rv}^2\), the desired edge-weight sum, and its fixed points contribute the monomer weights. Therefore
\[
 \boxed{Z_\ell(w)=\det B.}
 \tag{4}
\]
This is a deterministic polynomial-time exact evaluation of the affine local filter family, for arbitrary source incidence, not limited to degree three, planar graphs, or a favorable global compatible alternating form.

For degree three variables, an affine function on the four binary syndrome states is precisely a function satisfying
\[
 E_v:=\sum_{p\in V_v}\ell_v(p)=0.
 \tag{5}
\]
The three-dimensional space of affine functions lies in this kernel and the sum functional is nonzero, so dimensions agree. For degree two, every function on its two-state syndrome is affine; degree one is trivial.

More generally, a supplied sum of \(K\) factored affine banks
\[
 P(s)=\sum_{j=1}^K c_j\prod_v \ell_{jv}(s_v)
\]
has weighted polynomial \(\sum_j c_j Z_{\ell_j}(w)\), evaluated by \(K\) such determinants. If a measured filter \(P\) vanishes on every unwanted *attainable* syndrome and is nonzero on an attainable desired class, it is an exact support isolator. This is conditional on the supplied filter and its actual support property, not a generic low-\(K\) theorem.

In particular, for a fixed filter use independent uniformly sampled row-mode weights in a sufficiently large extension field. A nonzero polynomial of total degree the number of rows is detected with the ordinary Schwartz–Zippel probability bound. If a sampled value is nonzero, successively fix row modes by setting weights of all other modes of that row to zero, leaving the chosen weight unchanged. The parent value is the sum of its disjoint mode restrictions, so at least one child has nonzero value at this *same* evaluation point. Continue to one actual tuple, whose syndrome and intended property are literally checked. Distinct row-mode monomials ensure coefficient cancellation between distinct tuples is not being mistaken for support absence. A failed randomized detection is not an exact claim of absence, and an unverified supplied separator does not authorize acceptance of an unwanted tuple.

## 3. Exact local obstruction to a straightforward Pfaffian soft evaluator

For a degree three variable write its three labels as \(p,q,p+q\). The four values of a local filter are \(A=\ell(0)\), \(B=\ell(p)\), \(C=\ell(q)\), \(D=\ell(p+q)\), and \(E=A+B+C+D\). Equation (2) gives its complete selected-port signature:
- empty selection: \(A\);
- individual ports: \(A+B,A+C,A+D\);
- each of the three two-port selections: \(E\), since any two labels span the four states;
- all three selected: zero, by the dependency.

One direct way to try a local Pfaffian gadget is adding a fourth terminal, whose selected bit is the parity of the original three ports. This produces an even four-terminal signature \(F\). Any signature realized by a single alternating matrix with a fixed interior vertex set and selected terminal subsets must obey the four-terminal Pfaffian identity
\[
 F_{\varnothing}F_{1234}=F_{12}F_{34}+F_{13}F_{24}+F_{14}F_{23}.
 \tag{6}
\]
Here signs have disappeared in characteristic two. To see this identity even with singular interior block, first perturb that block by an indeterminate times a block-diagonal unit alternating matrix. With an even interior size its Pfaffian is a nonzero polynomial with monic top term, so over the rational function field it is invertible. Alternating elimination of the interior gives every terminal Pfaffian as the same interior Pfaffian times the corresponding principal Pfaffian of the Schur complement. The four-by-four Pfaffian formula gives (6). This is a polynomial identity, so specialize the perturbation back to zero. An odd interior gives only zero even-terminal signatures. Using complementary terminal-subset conventions exchanges both sides of the same identity.

In our signature \(F_{1234}=0\); the three pairings on the right of (6) give
\[
 E\big((A+B)+(A+C)+(A+D)\big)=E^2.
\]
Thus a necessary condition is \(E=0\) over the field. It is also sufficient for this local even signature: then only the empty signature \(A\) and pairs involving terminal four with values \(A+B,A+C,A+D\) remain. One may directly realize these pair monomials by a weighted star with that center and a monomer weight, or use the complete global monomer-dimer determinant already proved. The necessary obstruction itself does not depend on this sufficiency convention about a local monomer; in particular when \(A\ne0\), a two-interior-vertex gadget or the normalized Schur complement realizes the full Pfaffian signature.

A genuine local consistency pin \(\delta_0(p)=1[p=0]\) has \(E=1\), so fails (6) strictly. A scalar soft weight taking value \(1\) at zero and \(t\) at all three nonzero states has \(E=1+t\); it fails for every \(t\ne1\). Thus the positive evaluator (4) is not already an evaluator of the genuine source soft violation partition. This is only a local direct even-terminal Pfaffian obstacle; it does not rule out an arbitrary holographic basis change, nonlocal determinant representation, other field, other encoding, or general solver.

For completeness, the case \(E=0,A=0\) can itself be realized in the single-alternating-matrix convention as follows. Use two interior vertices \(u,v\), put their mutual entry zero, set the only terminal adjacent to \(u\) to be terminal four with weight one, and connect \(v\) to terminals one through three with weights \(A+B,A+C,A+D\), with no terminal-terminal edges. Then empty and all-four Pfaffians are zero, and exactly the permitted terminal pairs have their specified values. If \(A\ne0\), use an interior pair with mutual entry \(A\), terminal-star entries divided by \(A\), and no other couplings. This gives the correct signature, including zero all-four Pfaffian.

## 4. Exact acquisition of low-order nonlinear local coefficients

For degree three, every filter uniquely decomposes as
\[
 \ell_v=\ell_v^{\mathrm{aff}}+E_v\delta_0.
\]
The affine part is obtained by adding \(E_v\delta_0\), whose sum is \(E_v\) in characteristic two. Introduce a marker \(t_v\) on the nonlinear term. The coefficient of \(\prod_{v\in S} t_v\) in the resulting expansion of (1) is \(\prod_{v\in S}E_v\) times the weighted evaluation with the *exact* consistency pin \(\delta_0\) on \(S\) and the affine filters elsewhere.

This coefficient is mechanically calculable: enumerate the \(2^{|S|}\) assignments to all logical material bits in \(S\). For such an assignment, enforce every occurrence of those variables to have the designated selected/not-selected status. A row with two or more forced selected ports is rejected. A row with exactly one forced selected port has only that mode, contributing its weight as a constant to (3); all its other ports are unselected. A row with no forced selected port drops the forbidden modes indexed by \(S\). Remove the variables in \(S\) from the bank. The remaining row factors still have the form (3), now possibly constant or zero, and all remaining local functions are affine. Apply (4) and sum over the assignments. This uses the literal original occurrence slots, including any repetitions. Every original mode tuple satisfying the pins belongs to exactly one assignment in this decomposition.

All coefficients with \(|S|\le k\) are thus obtainable in \(N^{O(k+1)}\) field operations. This also evaluates banks with only \(k\) nonlinear consistency pins and otherwise arbitrary affine filters. There is no bound here on the number of nonlinear terms contributing at the desired low-temperature value. A scalar soft evaluation at \(t\) near zero cannot generally be inferred from these low-order coefficients around the trivial affine point \(t=1\), and field-characteristic-two evaluations are not positive real partition values or their logarithms. No zero-free continuation or global coarse free-energy theorem is being asserted.

## 5. High-girth cubic one-bit projections: a universal near-feasibility boundary

For this section take a proper cubic source incidence with \(N\) rows, \(N\) materials, three distinct materials per row and three distinct row occurrences per material. Let its bipartite incidence graph girth be \(g\ge6\). This includes ordinary high-girth physical exact-one instances; their original exactness and legal gap are not relaxed without spelling out the changed requirement.

For each material choose independently and uniformly one of its three occurrences to be *singled*. Instead of full consistency of its three occurrence-selection bits, require only that the pair of other occurrences agree; the singled occurrence is independent. In the two-bit syndrome plane this is a single linear equation whose kernel is the line of the singled label, and its indicator is an affine local filter in (4).

Construct a graph \(G\) with the original rows as vertices and one edge for each material joining its two non-singled rows. The graph has maximum degree three; row \(r\) has degree three minus its number of singled occurrences. Let \(Q\) be the degree-three vertices, which have no singled occurrence and are mandatory to be matched if the relaxed row must select one occurrence. All other vertices are optional: an unmatched optional row can select any of its own singled occurrences. A matched row selects the corresponding paired material occurrence. Thus any matching covering \(Q\) gives an exact relaxed occurrence tuple, and conversely any exact relaxed tuple gives such a matching by taking its selected pairs. This is ordinary matching feasibility; neither implication asserts that the singled occurrence also agrees.

Let \(B\) consist of the vertices in connected components of the induced graph \(G[Q]\) containing a cycle. We will pay these particular original rows, allowing them to select no occurrence if unmatched. The remaining mandatory set \(Q'=Q\setminus B\) induces a forest.

**Claim: a matching covering all of \(Q'\) exists.** Add one private dummy \(d_v\) for every optional vertex \(v\notin Q'\), adjacent to \(v\). Add at most one extra dummy to make the total augmented number of vertices even, and join all dummy vertices into a clique. Perfect matchings in the augmented graph project to matchings covering \(Q'\): mandatory vertices have no dummy neighbor. Conversely any matching covering \(Q'\) extends by matching each unmatched optional vertex to its private dummy, and matching the even number of unoccupied dummies in the clique.

To prove an augmented perfect matching exists, use Tutte's one-factor criterion. For any deleted vertex set \(S\), write \(S_o\) and \(S_d\) for its original and dummy vertices. There is at most one component of the remaining graph containing any surviving dummy. Consider the other odd components:
- If such a component contains an optional original vertex, its private dummy must have been deleted. Distinct components can charge distinct deleted private dummies, so there are at most \(|S_d|\) of these.
- Otherwise the component consists entirely of mandatory original vertices. It is a connected subgraph of the forest \(G[Q']\), hence a tree. All its vertices have degree three in the original graph, so if it has \(c\) vertices, its original edge boundary has \(3c-2(c-1)=c+2\ge3\) edges. Every such edge goes to \(S_o\); the original vertices of \(S_o\) have total degree at most \(3|S_o|\). There are at most \(|S_o|\) such odd components.

The counted odd components are at most \(|S|\). The possible one additional component containing the surviving dummy clique cannot increase the total above \(|S|\), because the augmented graph has even order and the number of odd components after deleting \(S\) has parity \(|S|\). In particular a value \(|S|+1\) is impossible. This establishes Tutte's criterion.

Project a computed perfect matching back to the original graph. At each matched row select its matched paired occurrence; at each unmatched originally optional row select any singled occurrence; at each unmatched paid row of \(B\) select no occurrence. Every paired-occurrence equality is preserved, and all but at most \(|B|\) original rows select exactly one slot. This latter profile is a **near-relaxed occurrence tuple**, not a single globally consistent physical material word. All three occurrences may still disagree.

It remains to bound \(|B|\) for an independently randomized choice of singled occurrences, uniformly over the actual high-girth source. Any cycle of \(G\) of length \(k\) gives an original bipartite incidence cycle of length \(2k\) (distinct row vertices and distinct edge-materials), so its length is at least \(g/2\). The high-girth assumption removes parallel two-edge cycles as well. Put
\[
 R=\left\lfloor\frac{g-3}{2}\right\rfloor\ge1.
\]
Every vertex of \(B\) begins a simple path of length \(R\) in \(G[Q]\). Indeed, if on a cycle take consecutive edges along it without returning to the starting vertex. Otherwise take a shortest path to a cycle and then travel along that cycle, without revisiting its earlier off-cycle vertices. The available length is at least \(g/2-1\ge R\).

For one original starting row, there are at most \(6\cdot4^{R-1}\) candidate simple incidence row paths of length \(R\) (through \(R\) indexed materials). The first step has three material choices and two other rows; later steps have at most two materials other than the incoming material and two other rows. Every path contributing to \(G[Q]\) has distinct edge-materials and distinct rows. Since \(2R+2<g\), all its other material incidences are distinct from each other and from those path materials: a repeat off the chosen path would give a shortcut through a material between two of its rows, forming a closed path with an incidence cycle of length at most \(2R+2\). More explicitly, if the repeated material is not on the path, use its two incidences and the unique segment of the simple path; if a path material has an additional incidence at another path row, use that incidence and the segment back to its path position. Properness excludes a duplicate within a single row. Consequently the number of additional distinct material labels at the \(R+1\) rows is exactly \(3(R+1)-2R=R+3\).

For this candidate path to appear with all its vertices in \(Q\), each path material must single its third row (not either endpoint of its edge), probability \(1/3\). Each of the other \(R+3\) materials must avoid singling the particular path row incident to it, probability \(2/3\). By the distinctness just proved, these are independent choices. Hence the path probability is
\[
 3^{-R}(2/3)^{R+3}.
\]
Let \(Y\) count all rooted candidate paths that actually appear with all vertices mandatory. The preceding simple-path existence gives \(|B|\le Y\). Linearity of expectation yields the uniform estimate
\[
 \boxed{\mathbb E\,|B|\le \mathbb E Y
      \le \frac49 N(8/9)^R.}
 \tag{7}
\]
For logarithmic girth this is \(o(N)\). In particular a random projection has an \(o(N)\)-paid near-relaxed occurrence tuple with probability tending to one, using for example Markov's inequality at the square root of the right-hand side's normalized value.

There is also deterministic acquisition of one such projection. The cubic Moore tree-ball bound gives \(g=O(\log N)\), since a radius less than \(g/2\) incidence ball has the binary-branching tree count and at most \(2N\) vertices. Enumerate all the candidate rooted paths of length \(R\); their bound \(N6\cdot4^{R-1}\) is polynomial in \(N\). For each path record the permitted singled occurrence subset at each of the distinct materials just described. Its conditional expectation under a partially fixed projection is either zero if incompatible or the product of these remaining independent probabilities. Sum these values over paths exactly as rationals with powers of three denominators. At each material choose the singled occurrence minimizing this conditional sum. An average over its three possibilities equals the previous conditional sum, so the final \(Y\) is at most (7). Compute \(Q,B\) by the graph construction and perform the polynomial ordinary perfect matching above. This deterministic construction does not need the source to be satisfiable, approximately satisfiable, or random.

Thus even an actual fixed-gap NO source of the stated high-girth cubic kind has a projection with asymptotically vanishing *relaxed* row deficit, and a random such projection enjoys the same near-deficit conclusion. This rules out relying on that projected row deficit alone to diagnose the true physical fixed gap. Exact feasibility of every random projection is not asserted. Neither this relaxation bound nor its deterministic construction is a bound on the original legal defect, the frequency of globally inconsistent material classes, or the running time of a general solver.

## 6. Fixed independent controls and limitations

The supplement uses ordinary explicitly generated source rows only. It includes seven banks with degrees three or mixed degrees, including repeated logical slots. Over \(\mathbb F_{16}\), using \(X^4+X+1\), 84 independently weighted affine filter evaluations match direct summation over row modes, of which 78 are nonzero. A further 84 exact nonlinear-coefficient tests, with 159 total pinned-variable instances and 83 nonzero results, match direct summation and the branch-plus-determinant implementation. These controls total 1,195,560 directly enumerated mode tuples. Ordinary literal binary source solutions were also enumerated, including positive and negative examples. All 65,536 quadruples of field values in the local four-terminal relation were checked for its exact square obstruction.

For a separate projection control, the cyclic seven-point Fano incidence has girth six; the generalized quadrangle formed by the 15 unordered pairs of six points and their 15 partitions into three disjoint pairs has incidence girth eight. These are graph constructions, not claimed legal fixed-gap carriers. At their respective radii 1 and 2 all 42 and 360 candidate paths were constructed and checked for the distinct-material condition. Exact conditional expectation decreases the path count to zero for each bank. On the Fano graph all 2,187 projections were also enumerated and a literal mandatory covering matching found after the specified payment; on the quadrangle, 128 fixed projections were checked. For every one, the constructed original occurrence row modes obey all paired equalities, every unmatched row is a paid row, and paid vertices are bounded by the rooted path count. The finite exact-CE witnesses have zero relaxed deficit but four and six globally inconsistent material classes, respectively, demonstrating the essential distinction.

A separate strict actual six-row source consists of the cyclic triples \((i,i+1,i+3)\) modulo six. Exact enumeration of its 64 global binary words gives no exact target. Singling the first slot of each row (one per material) nevertheless yields an exact relaxed row tuple, with all six material consistency checks violated in the displayed control. This example has short girth; the uniform high-girth near-projection statement is proved independently, not inferred from that finite example.

The central constructive result is (4): exact determinant access to arbitrary weighted projected local affine syndrome filters, including support fingerprints and measured factorized isolators. Exact genuine source consistency requires nonlinear local functions on degree-three variables, and the simplest direct local even-Pfaffian attempt fails by (6). Low-order nonlinear coefficients can be acquired, but no universal degree cutoff, positive real logarithm evaluator, or near-witness basin follows. The randomized projection estimate (7) confirms that one important determinant-computable relaxation is too weak by itself for the fixed-gap physical task.
