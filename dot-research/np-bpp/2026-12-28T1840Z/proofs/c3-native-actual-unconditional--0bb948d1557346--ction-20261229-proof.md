# A universal worst-input obstruction for unconditional affine parity retractions on connected logarithmic-girth YES instances

**Date:** 2026-12-29. **Scope:** ordinary finite cubic row-material inventories, graph cuts and matching. This is a quantitative limitation of the particular full-domain unconditional affine retraction strategy, not a lower bound on arbitrary algorithms or legal near witnesses. The constructed family is genuine YES with a designated exact target and a supplied exact three-way dual row partition. No fixed-gap NO claim is made.

The preceding high-girth cube-chain theorem shows a specific family where an unconditional gain section maps every L/R matching to an exact physical word. The present theorem answers the converse natural question: there are actual connected logarithmic-Berge-girth YES instances with the same supplied dual structure on which **every** unconditional affine gain section has at least one matching input with linearly many L count-three outputs.

## 1. Exact three-factorization/complement-cut identity for any section

Let \(N=3W\). The proper cubic physical inventory has rows partitioned into the three supplied exact dual row covers \(L,R,U\). Each actual material has exactly one owner in each class. Given an actual binary material target \(T\) with one selected material per row and \(|T|=W\), its selected IDs form an L/R perfect matching. The remaining L/R graph is 2-regular bipartite, hence is a disjoint union of even cycles (parallel digons are also permitted in this elementary identity). Alternating on those cycles gives two complementary L/R perfect matchings \(M_2,M_3\) with

\[
T+M_2+M_3=\boldsymbol1
\]

as binary material vectors; because this is an actual matching partition, it also holds as ordinary integer indicators.

As previously, \(C=\ker A_{LR}\), \(H=A_U(C)\), and \(s(x)=1+A_Ux\) for L/R odd inputs. Let \(J:H\to C\) be **any** binary linear right inverse of the gain map, without restrictions on its basis or overlap. The unconditional affine retraction

\[
\rho(x)=x+J(1+A_Ux)
\]

has every physical row odd and fixes every physically odd word, in particular \(T\) and \(\boldsymbol1\). Put \(y_2=\rho(M_2)\), \(y_3=\rho(M_3)\). Since \(\rho\) is affine over \(\mathbb F_2\), an XOR of three inputs commutes with \(\rho\): the translation appears three times, hence once. Therefore

\[
T+y_2+y_3=\rho(\boldsymbol1)=\boldsymbol1,\qquad
y_2+y_3=\boldsymbol1+T .
\tag{1}
\]

The following proof only uses this affine identity, the fixed target and the full physical odd parity of both outputs. It applies to every unconditional gain section.

The complement graph \(G_T\) has one vertex for each material outside \(T\), and one edge for each actual original row connecting its two nonselected material IDs. It is a cubic graph on \(2W\) vertices with \(N=3W\) edges, and the three dual row covers are its three edge matchings. Its edge IDs remain original rows. Let \(B_T\) denote the minimum number of uncut edges over all two-colorings of its vertices (equivalently its edge bipartization or MaxCut deficit).

By (1), the restriction of \(y_2\) to the nonselected material vertices gives a two-coloring whose complementary coloring is the restriction of \(y_3\). For a target-selected material \(e\in T\), the two output bits agree, since \((1+T)_e=0\). Consider any original row with its target material \(e\) and its other two materials \(f,g\). Its full \(y_2\) parity is odd:

\[
(y_2)_e+(y_2)_f+(y_2)_g=1\pmod2 .
\]

The residual edge \(fg\) is uncut exactly when \((y_2)_f=(y_2)_g\), equivalently \((y_2)_e=1\). Since each target material occurs in precisely three original rows, the residual cut from \(y_2\) has exactly

\[
3\,|\{e\in T:(y_2)_e=1\}|=3|T\cap y_2|
\tag{2}
\]

uncut actual edges. This equality does not assume the outputs are matchings.

Let \(a_i\) be the number of count-three rows on the L shore of \(y_i\) for \(i=2,3\). If the shared target bit at an L row is zero, each pair of remaining bits must have odd count, and both outputs have exactly one selected material. If the shared target bit is one, each pair of remaining bits must have even count, and by (1) those two pairs are complementary. One output then has both remaining bits one and count three, and the other has both remaining bits zero and count one. Thus exactly one output has count three precisely at each L row with shared selected target bit one. Since every target material has exactly one L owner,

\[
 a_2+a_3=|T\cap y_2| .
\tag{3}
\]

Combining (2) and (3) gives the exact structural identity and bound

\[
\boxed{B_T\ \le\ 3(a_2+a_3),\qquad
       \max(a_2,a_3)\ \ge\ B_T/6 .}
\tag{4}
\]

For every choice of section and every L/R factorization containing \(T\), at least one of its two complementary matching inputs has the stated overload. The same proof shows: if the section maps **every** L/R matching to an exact physical word, then **every** actual exact physical target has bipartite complement graph. Equivalently, every target must extend to three disjoint actual exact targets partitioning the materials. Indeed a bipartition of the complement colors its edge endpoints oppositely, so its two color classes each select exactly one material in each original row; conversely any such target completion bipartitions the complement. A full-domain affine retraction therefore has a substantially stronger necessary property than existence of just one physical target.

This is a worst-input **count-three overload** lower bound, not a lower bound on the defect of every legal word. Since \(T\) itself is exact, any conclusion of that latter form would plainly be incorrect. The previously proved legal trim is an upper bound on the defect obtainable from a specified recourse output, not a lower bound; it is not reversed here.

## 2. A high-girth YES family with a linear complement MaxCut deficit

We construct such a family by a direct elementary configuration model followed by degree-preserving switches. The cut-gap proof is on the residual graph of a fixed designated target, avoiding assumptions about finding an arbitrary true target.

### 2.1 Random configuration with supplied dual partition and target

Take \(W\) target material IDs \(T_1,\ldots,T_W\), and \(2W\) nonselected material IDs \(B_1,\ldots,B_{2W}\). For each color class \(c\in\{L,R,U\}\), create \(W\) rows \((c,j)\), \(1\le j\le W\). Its first material is always \(T_j\). The two remaining slots of each row are filled by an independent uniform permutation of the \(2W\) nonselected material IDs in that color. These three permutations are independent.

Every row has three distinct material IDs. Each target material appears once in each color, and each nonselected material appears once in each color, so the table is square and cubic, with exactly one owner of each color at every material. The row color classes are already the required three exact dual covers, and \(T=\{T_j\}\) is a designated exact physical onehot target.

The residual graph \(G_T\) is the union of three independent uniform perfect matchings of the \(2W\) nonselected vertices: the two nonselected slots of each row form one residual edge. It is a 3-edge-colored cubic multigraph at this preliminary configuration stage. Its cut objective counts all edge IDs, including any parallel ones.

### 2.2 Exact pairing count and fixed-cut tail

Fix any two-coloring of the \(2W\) nonselected vertices, with arbitrary shore sizes, and consider one uniform perfect matching. The total number of perfect pairings is

\[
D_W=(2W-1)!!=\frac{(2W)!}{2^W W!}.
\]

A matching with exactly \(k\) uncut edges has exactly \(2k\) endpoints on those edges. Choose those \(2k\) vertices in at most \(\binom{2W}{2k}\) ways; heretofore ignore their required within-shore pattern and match them in at most \((2k-1)!!\) ways. The other vertices must have all their \(W-k\) matching edges across the coloring. If the two remaining sizes differ this is impossible, and otherwise there are exactly \((W-k)!\) possibilities. Therefore the number of pairings with exactly \(k\) uncut edges is at most

\[
 \binom{2W}{2k}(2k-1)!!(W-k)! .
\tag{5}
\]

This is an upper count valid for every shore size, not an independence approximation between edges.

For \(k\le\epsilon W\) with \(\epsilon<1/3\),

\[
 \frac{(2k-1)!!(W-k)!}{W!}
 \le \left(\frac{2k}{W-k}\right)^k\le1
\]

for \(k\ge1\); at \(k=0\) use the convention that it is one. Also \(W!/D_W=2^W/\binom{2W}{W}\le(2W+1)2^{-W}\), because the central binomial coefficient is the largest of the \(2W+1\) coefficients summing to \(2^{2W}\). Consequently for the fixed coloring,

\[
 \Pr(\text{one matching has at most }\epsilon W
              \text{ uncut edges})
 \le (2W+1)^2\,2^{-W+2W h_2(\epsilon)} ,
\tag{6}
\]

where \(h_2\) is binary entropy. To see the entropy factor, sum \(\binom{2W}{2k}\) over \(2k\le2\epsilon W\) and use the standard elementary bound \(\binom nz\le2^{n h_2(z/n)}\), which follows from the probability of the \(z\)-success event under Bernoulli parameter \(z/n\) being at most one. The extra factor \(2W+1\) handles the sum.

If the total number of uncut residual edges over all three color matchings is at most \(\epsilon W\), then in particular each matching has at most that many. For a fixed coloring the three permutations induce independent uniform pairings, so (6) can be multiplied for these three events. Union bounding over at most \(2^{2W}\) vertex two-colorings gives

\[
 \Pr(B_T\le\epsilon W)
 \le (2W+1)^6\, 2^{-W+6W h_2(\epsilon)} .
\]

Choose the absolute fixed \(\epsilon=1/1000\). For example \(\epsilon\log_2(1/\epsilon)<0.01\) and \(-(1-\epsilon)\log_2(1-\epsilon)<0.002\), using \(-\log(1-p)\le p/(1-p)\) and \(\log 2>1/2\). Thus \(h_2(\epsilon)<1/12\) and the bound is at most a polynomial times \(2^{-W/2}\). With probability tending to one, the initial residual MaxCut deficit is **strictly greater than \(\epsilon W\)**.

### 2.3 Few short simple incidence cycles

It remains to produce actual proper connected inventories of logarithmic Berge girth without sacrificing the fixed target or the residual cut gap. Work in the bipartite incidence graph of the above configuration (one shore rows, next shore materials, total \(6W\) vertices). Its fixed incidences are the disjoint stars from each \(T_j\) to its three color rows. They form a forest. Every other incidence belongs to one of the three independent uniform permutations between \(2W\) nonselected material stubs of that color and the \(2W\) random row slots of that color.

Let \(g=\lfloor (\log_2 W)/20\rfloor\), an incidence-girth threshold tending to infinity. Every simple incidence cycle of length \(\ell<g\) contains at least one random incidence edge, so orient and start that cycle so that its closing incidence is random. Count possible oriented nonbacktracking port explorations with that closing incidence. There are at most \(6W\cdot3\cdot2^{\ell-1}\) such exploration instructions (one root, at most three first ports, then at most two nonbacktracking choices at each step). Reveal only the random matching assignments actually traversed along the simple-prefix exploration. If this prefix visits a vertex twice before the final return, it is not one of the required simple cycles. Otherwise the closing random stub/slot at the final source is fresh: that source was not visited earlier except by its preceding edge, which uses a distinct port. The target root has at most two eligible closing slots of that color not used in the first incidence of the prefix (or one eligible material stub), so the conditional probability of returning to it at the closing incidence is at most \(2/(2W-\ell)\), by uniformity of the unmatched colored permutation. This bound remains valid if the proposed root port is already unavailable, in which case closure has probability zero. At most \(\ell\) assignments in a color have been exposed.

Each short simple cycle has at least one such counted closing-random exploration. Thus the expected number of short simple cycles is at most

\[
 \sum_{\ell<g}
       6W\cdot3\cdot2^{\ell-1}\frac{2}{2W-\ell}
 =O(2^g)=O(W^{1/20}).
\]

No independence of different cycles is assumed. By Markov's inequality the number \(C\) of short simple incidence cycles is at most \(W^{1/10}\) with probability tending to one. This property and the preceding residual cut-gap property therefore hold simultaneously with probability tending to one.

### 2.4 Short-cycle repair preserving target, dual colors, and cut gap

Fix an initial configuration with both properties. While any simple incidence cycle of length less than \(g\) exists, choose one and a random incidence edge \(e\) on it (one must exist because the fixed T-star edges form a forest). Choose a donor random incidence edge \(f\) of the same color, with both its endpoints at distance at least \(g\) from both endpoints of \(e\), and with \(f\) on no current short simple cycle. Such a donor always exists for large \(W\): there are \(2W\) random incidences of that color. The union of distance-\((g-1)\) balls around the two endpoints of \(e\) has \(O(2^g)\) vertices, and only \(O(2^g)\) edges have an endpoint there. At most \(gC\) edge incidences belong to current short cycles. These exclusions are \(o(W)\), since the current short-cycle count will only decrease.

Switch the two random assignments by swapping their nonselected material endpoints, keeping their row slots fixed. This preserves each colored permutation, every material degree, every row degree, the distinct material IDs in each row, and all the designated target incidences. In particular every material still has exactly one incidence of each color, and \(T\) remains an exact target. It changes only two residual edges (one for each affected original row), so for *every* two-coloring its uncut-edge number changes downward by at most two, and the minimum residual cut deficit also decreases by at most two.

No new simple cycle of length less than \(g\) is created. A cycle using just one new switched edge would require an old-graph path crossing between the two old endpoint neighborhoods, whose length is at least \(g\) by separation. A cycle using both new edges splits into two old paths; either those paths connect the two original endpoint pairs of \(e,f\), or they connect the separated old neighborhoods. In the latter case their required lengths are too long. In the former case the path avoiding \(f\) between its original endpoints has length at least \(g-1\), since together with \(f\) a shorter path would have given a short simple cycle containing \(f\). This case is also too long after adding the two new edges. Original cycles using no switched edge are unchanged. The chosen short cycle through \(e\) was destroyed, so each iteration strictly decreases the short-cycle count.

At most \(C\le W^{1/10}=o(W)\) such switches therefore give an incidence graph of girth at least \(g\), with residual cut deficit still \(>\epsilon W-2C\). The donor availability argument remains valid throughout. Since all row-material incidences are between distinct material IDs, and a repeated pair of materials in two rows would give a 4-cycle, the final growing girth also ensures physical properness.

### 2.5 Connectedness repair

If the repaired incidence graph is disconnected, there are random incidences of the **same** color in different components. Otherwise all random incidences of each color would lie in just one component \(K_c\). Every nonselected material has one incidence of each color, forcing all the \(K_c\) equal. Every original row has two random incidences of its color, and every target material is joined to its three color rows, so everything would then already lie in that common component.

Choose two same-color random incidences in different components, and swap their nonselected material endpoints, as before. In a finite cubic bipartite graph, an edge cannot be a bridge: summing the degrees on the two shores of a bridge-separated part would give \(3(|L'|-|R'|)=\pm1\), impossible. Removing the two edges leaves their component interiors connected, and the two switched cross edges join the components. Any new simple cycle crossing between the formerly distinct components must use both new edges and an old detour of length at least \(g-1\) in each old component, so girth does not decrease.

The number of components after short-cycle repair is \(o(W)\). Indeed a minimum-degree-three graph of girth at least \(g\) has tree balls of radius \(\lfloor(g-2)/2\rfloor\) in each component, so each component contains at least \(2^{\lfloor(g-2)/2\rfloor}\) vertices. There are only \(6W\) vertices total. Thus at most \(o(W)\) more same-color switches are needed to connect the graph, each again reducing residual cut deficit by at most two and preserving all physical structure and the exact target.

The final connected actual inventory has \(N=3W\), incidence girth at least \(g=\Omega(\log W)\) and hence Berge girth \(\Omega(\log N)\). For all sufficiently large \(W\) its final complement MaxCut deficit satisfies

\[
B_T\ge\epsilon W/2.
\]

This is an ordinary randomized existence/construction argument: sampling three uniform permutations, enumerating short cycles by bounded cubic branching, separated donor search and component repair can all be performed in polynomial time for the chosen logarithmic \(g\). No binary rank preservation is needed or claimed; unlike exact-rank lifts, this construction preserves the designated target and a specifically verified cut-gap property.

## 3. Quantitative high-girth YES obstruction

Apply (4) to the constructed actual YES family and **any** unconditional affine gain section \(J\) of the full original U syndrome image. An arbitrary complementary L/R matching factorization containing the known target \(T\) has at least one other matching input whose retracted raw odd word has

\[
 a\ \ge\ B_T/6\ \ge\epsilon W/12
  \ =\ N/36000
\]

count-three L rows, with the last equality using \(\epsilon=1/1000\). Thus no unconditional affine section can control the worst-input L overload to \(o(N)\) on every supplied-dual logarithmic-girth YES instance. In particular the favorable full-domain exactness property of the lifted cube-chain theorem is not universal, even in the same high-girth promise subclass, and even if the exact target were supplied.

The target is nevertheless an actual exact legal word, and the obstruction concerns some **other** original matching input. It gives no lower bound on all recourse inputs, all sections' target density, the best legal trim, or general algorithms. Activation-gated nonlinear responses, restricted matching faces, or other search methods are not constrained by the affine identity beyond cases where they satisfy it. No NP inclusion or impossibility claim follows.

## 4. Independent finite exact controls

The companion fixed replay uses only explicit mathematical configurations and the above three-slot model. The pseudorandom finite samples are chosen by one fixed deterministic seed for reproducibility, not tuned to the theoretical first-moment threshold.

First, on all 56 proper U partitions of the cube \(K_{4,4}\) minus a factor, enumerate every exact physical target, all of its complementary L/R factorizations, and every binary linear gain right inverse. To enumerate the latter, add an arbitrary vector of the full physical kernel to each column of a fixed gain section; these are exactly all linear sections in the basis. For the resulting 48 actual targets (24 with nonbipartite residual complement), 120 target-containing ordered factorizations and **6,528** section/factorization combinations, verify literally that

* the target and all-one affine relation gives the claimed XOR of the two corrected words;
* both corrected words are physically odd on every original row;
* the actual residual cut uncut count is exactly \(3|T\cap y_2|=3(a_2+a_3)\);
* the exact minimum residual cut deficit (all two-colorings enumerated on each small residual graph) obeys the stated universal bound.

All checks passed. The replay also enumerates all perfect pairings on \(2W\) labeled vertices for each \(W=1,2,3,4\) and every two-coloring and uncut count, checking the exact upper count (5). There are **124** enumerated pairings across the four sizes and **1,592** cut/count comparisons. This is independent finite verification of the elementary counting inequality, not an estimate substituted into the asymptotic proof.

Second, a new fixed analytic random-slot configuration with \(W=1024\), \(N=3072\) and repair threshold incidence girth \(g=8\) starts with 16 short simple incidence cycles and one connected component. The literal separated same-color repair uses exactly 16 switches, with minimum 1,828 eligible donor edges at any step. Direct independent final short-cycle DFS finds no cycle below 8; all actual rows retain three distinct materials, the designated target is exact and the three color matchings are verified. Its final residual graph has **101 explicit edge-disjoint odd cycles** (each literal cycle checked connected and degree two on its support). Hence its actual residual cut deficit is at least 101: every cut must leave at least one edge uncut in each of those edge-disjoint odd cycles. This certifies without estimating a MaxCut optimum that every affine section on this concrete generated YES control has some original matching input with at least \(\lceil101/6\rceil=17\) L count-three rows. The full actual material-slot list (losslessly encoded as consecutive three-digit hexadecimal IDs) and all odd-cycle witnesses are retained in the replay result.

Finally, a separate disconnected-copy control takes two disjoint copies of that repaired actual inventory (\(N=6144\)) and runs the same-color component-join step. It starts with two components and no short cycles, needs exactly one joining swap, and retains incidence girth at least 8, the literal exact target, all color matchings, and 199 independently found edge-disjoint residual odd cycles. This exercises the connectivity repair rather than inferring it from the initially connected random sample.

The finite girth and cut certificates are illustrative actual generated mathematical controls, not the proof that asymptotic logarithmic girth or the uniform cut gap holds. Those properties follow from the above exact counting, Markov, switching and Moore arguments. No raw input was used.

**Credit and related scope:** earlier C7 complement-graph exact extension characterization, earlier C3/NAV three-dual matching factorization and U gain-section recourse, earlier fixed-base/type-preserving short-cycle repair arguments. The new parts are identity (4) for *every affine parity section and every target-containing LR factorization*, and its application to a direct logarithmic-girth YES family with a uniformly nonbipartite designated-target complement.
