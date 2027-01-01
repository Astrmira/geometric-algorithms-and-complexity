# General B5: exact existence of same-graph positive dimer reweighting and generic response-rank equivalence

**Status: PROVED for any productive actual planar no-self signed matched-pole witness, arbitrary SCC structures.** This is an existence and algebraic-image theorem. It generalizes the explicit cactus numerical dimer transformation, but does not assert a canonical, analytic, or coefficientwise-positive reweighting in the general case. It establishes generic Jacobian rank equality for the original unsigned response and ordinary dimer pair map on the **same physical graph**; it does not yet prove that this rank equals the gauge count \(C-t\) for a minimum-price witness, or the price bound \(t\le m\). Only ordinary B5 fixed-circle geometry is considered.

## 1. Definitions and two statements

Use the original actual disk graph with physical paired hidden poles, all old terminals on the prescribed boundary, comparison edges with independent weights, and no-self. Write \(w\) for a strictly positive assignment to the comparison weights for which the hidden literal adjacency has spectral radius below one. Let \(U_{ij}(w)\) be the sum of all finite literal walks from \(i\) to \(j^*\) (symmetric by mate reversal). The even Pfaffian \(F_S(w)\) is computed in circular above-diagonal order. Remove nonproductive hidden vertices and comparisons; they cannot affect the boundary walk map or its paid linkage geometry. We assume productivity in the remaining graph.

On the **same actual physical graph**, give all fixed private matching edges weight 1 and comparisons arbitrary strictly positive weights \(z\). Let \(Z_S(z)\) be the ordinary perfect matching partition on all hidden poles plus exactly marked old terminals \(S\), and \(D_{ij}(z)=Z_{\{i,j\}}(z)/Z_\emptyset(z)\). For this ordinary plane matching partition, the elementary boundary superposition identity gives \(\operatorname{Pf}(D_S)=Z_S/Z_\emptyset\). We use the two rational pair maps \(U(w)\) and \(D(z)\); the other even coordinates are polynomial Pfaffians of the pairs.

**Theorem A.** For every positive convergent assignment \(w\), there exists a positive comparison assignment \(\widetilde w\) on the same physical graph, keeping all private matching weights equal to 1, such that
\[
 U_{ij}(w)=D_{ij}(\widetilde w)\quad\text{for all distinct old }i,j,
 \qquad
 F_S(w)=Z_S(\widetilde w)/Z_\emptyset(\widetilde w)
 \quad\text{for all even }S.
\]
No graph retopologization, old-order change, or new paid pairs are involved. The assignment exists; no uniqueness, rational positive formal lift, or equality of the two maps at their original same numeric weights is claimed.

**Theorem B.** View the rational maps \(U,D\) as maps of the independent comparison variables over \(\mathbb C\), with moments also evaluated on their positive open domains. They have the same irreducible Zariski closure in the affine space of all old-pair responses. In particular their generic Jacobian ranks over characteristic zero are equal. One obtains the same dimension whether taking all even normalized responses or only pairs, because the extra coordinates are Pfaffian polynomials and include the pairs. The Jacobian rank statement is generic, not a claim of rank equality at every positive or modular point.

The geometric and algebraic ingredients already proved in preceding packets are:

1. arbitrary actual productive no-self graph has exact outer port SCC orbits and a finite multi-affine tensor formula for every even unsigned Pfaffian;
2. each pure local SCC unsigned boundary matrix at positive convergent weights is in the totally nonnegative Grassmannian, and its exchange chart has precisely the same positroid as the ordinary matching chart on the same actual local physical graph, proved by separated Fomin determinants, annular positivity, condensation, and cyclic interval rank equality via Oh;
3. the actual ordinary plane matching Pfaffian identity and the ordinary local-vs-global matching tensor decomposition.

These are distinct from the unproved independent multivariate coefficient positivity conjecture. We derive the new same-graph existence via published plabic surjectivity, then derive local algebraic sign equivalence and global closure equality.

## 2. Pure local graph: ordinary matching map onto its whole positroid cell

An actual hidden SCC orbit consists of a literal SCC \(C\) and its mate \(C^*\) on matched physical banks. Choose \(C\) as the reference outgoing state at each bank. Its physical internal comparison goes from a pole in \(C\) to a pole in \(C^*\), and the fixed matching goes from the latter back to the chosen outgoing state. Its exterior ports, one per external comparison incidence, are distinct boundary stubs in real cyclic order. Color \(C\) white, \(C^*\) black, and each boundary port the opposite color of its attachment. The local graph is therefore bipartite. Orient its comparisons from the white physical pole towards the black one, and its private matching edges black to white. At each black hidden vertex precisely its matching edge leaves; at each white hidden vertex precisely its matching edge enters. (If degree two, both properties can hold, which is allowed.) Each boundary port has degree one, and is input when attached to a black vertex and output when attached to a white. Thus this is an actual **perfect orientation** of a plane plabic graph, including singleton SCCs, with input set \(I\). Boundary source set of the perfect orientation is exactly the local input set, no transit.

For positive directed edge weights \(x_e\) in this perfect orientation, convert to ordinary physical matching edge weights by the rule
\[
 z_e=x_e\ \text{on comparisons (including local port stubs)},\qquad
 z_e=1/x_e\ \text{on private matching edges}.
 \tag{2.1}
\]
Let \(M\) be the fixed private matching (all hidden poles, no ports). A physical ordinary matching \(P\) on all hidden poles plus marked ports \(T\) differs from \(M\) by disjoint alternating cycles and disjoint alternating paths between opposite roles of \(T\). The whole symmetric difference is a vertex-disjoint directed flow in the displayed perfect orientation, including the cycles and paths; source in \(I\cap J\) can be regarded as a trivial zero-edge path when \(J=I\triangle T\). Conversely any such flow gives one physical matching by toggling its edge set with \(M\), retaining \(M\) on unused banks. The weight ratio
\[
 \frac{\operatorname{wt}_z(P)}{\operatorname{wt}_z(M)}
 =\operatorname{wt}_x(P\triangle M)
\]
is exactly the product of the directed edge weights: each added comparison contributes \(x_e\); each removed matching edge contributes \(1/z_e=x_e\); unchanged edges cancel.

Apply Talaska, *A formula for Plücker coordinates associated with a planar network*, arXiv:0801.4822 [https://arxiv.org/pdf/0801.4822], Theorem 1.1 and Theorem 3.2 of the preprint (perfectly oriented case). It expresses the normalized Plücker coordinate of the winding-signed Postnikov boundary measurement at \(J\) as the ratio of the directed \(I\)-to-\(J\) flow partition and the conservative cycle-flow partition. By the actual matching bijection above those are \(Z_T(z)/\operatorname{wt}_z(M)\) and \(Z_\emptyset(z)/\operatorname{wt}_z(M)\), hence
\[
 \Delta_J(A(x))=Z_{I\triangle J}(z)/Z_\emptyset(z).
 \tag{2.2}
\]
This is the ordinary **matching** chart, not its unsigned Green walk chart. We use Talaska's formula only with the original perfect orientation and positive edge weights, so the cancellation of winding signs is in that theorem and is not assumed for the original \(U\). The signed exchange entry of a basis-normalized chart has exactly the standard boundary sign expression previously proved from pair crossing parity.

We also use Postnikov, *Total positivity, Grassmannians, and networks*, arXiv:math/0609764; primary version [https://math.mit.edu/~apost/papers/tpgrass.pdf], Corollary 16.5 explicitly for **any perfectly orientable plabic graph, not necessarily reduced**: the image of its positive face-weight measurement map is the entire corresponding totally nonnegative Grassmann cell. Theorem 12.7 is the reduced-network parametrization, and the Corollary follows by the listed moves/reductions preserving image. The face-weight description is equivalent to positive directed edge weights modulo the standard internal gauge by Postnikov's **Lemma 11.2**, and the fixed perfect orientation is interchangeable with the face description by **Theorem 10.1**; in particular the surjectivity is for some positive edge weights on the same graph. No use of a theorem limited only to reduced graphs or a new realizing graph is made.

For this specific pure physical graph, (2.2) identifies the image with its ordinary positive matching chart, and the earlier numeric positivity/support theorem puts the unsigned boundary chart at the prescribed convergent internal weights and original unit port stubs in exactly that same positroid cell. Therefore there exist positive directed edge weights \(x\) on this very graph whose normalized chart equals the prescribed unsigned chart. Convert them by (2.1). Equality of Grassmannian points implies equality of all coordinates in the basis-\(I\) normalized chart (the \(I\) minor is nonzero and normalized to 1 on both). In particular local normalized ordinary matching pair entries equal the given unsigned port-pair responses, and every even local Pfaffian agrees with the corresponding normalized matching partition. This handles all input/output orders, arbitrary cyclic SCC, and singleton SCC.

The auxiliary ordinary weights in (2.1) might not yet have private matching weights 1. Normalize them without changing any normalized boundary partition: multiply all ordinary edge weights incident at every hidden physical vertex \(v\) by a scalar \(\lambda_v>0\), choosing \(\lambda_p\lambda_{p^*}z_{pp^*}=1\) for each hidden matched pair (e.g. set one factor to 1 and the other to \(1/z_{pp^*}\)). Each ordinary matching of any allowed marked boundary subset covers every hidden vertex exactly once, so every \(Z_T\) is multiplied by the same factor \(\prod_v\lambda_v\). All ratios unchanged. The new private weights are1, other ordinary physical edge weights positive. Denote the resulting local internal comparisons by \(z^C\), and each resulting local port stub weight by \(b_{C,p}>0\). This is a same-graph reweighting but not a claim that these weights are simple functions of the old variables.

## 3. Actual global gluing of the same-graph reweighting

Recall arbitrary actual no-self SCC orbit tensor gluing. For any selected subset \(K\) of the actual comparison edges external to SCC orbits, let \(S(K)\) be its marked old endpoint set when exactly one selected comparison is incident to each marked old and none to all others (otherwise discard it). Let \(T_C(K)\) be its set of selected local ports at \(C\). The unsigned response obeys
\[
 F_S(w)=
 \sum_{\substack{K\subseteq E_{\rm ext}\\ S(K)=S}}
    \left(\prod_{e\in K} w_e\right)\prod_C \Phi_C(T_C(K)),
 \tag{3.1}
\]
where \(\Phi_C\) is the given local unsigned Pfaffian with original external comparison factors stripped. This earlier theorem includes exact cancellation of repeated external comparison occurrences, and is valid for arbitrary global nonbipartite sign patterns.

For a local port subset \(T\), the local ordinary matching partition of Section 2 contains the product of all its marked port stub weights: each selected dummy port has degree one and must be used. Write \(Z_C^{z^C}(T)\) for the local matching partition with its new internal weights and port stubs weight 1. The preceding equality of charts gives
\[
 \Phi_C(T)=
   \left(\prod_{p\in T}b_{C,p}\right)
   \frac{Z_C^{z^C}(T)}{Z_C^{z^C}(\emptyset)} .
 \tag{3.2}
\]
Absorb the two endpoint stub factors (or one at the old end) into the weight of each original external comparison:
\[
 \widetilde w_e=w_e\prod_{\text{orbit endpoint }(C,p)\text{ of }e} b_{C,p}.
 \tag{3.3}
\]
Set each original internal comparison weight to its actual \(z^C\). Every comparison weight now positive, on precisely the same graph, all private weights 1.

The ordinary global matching partition decomposes by the external comparison subset \(K\), in exactly the same manner as the earlier Boolean tensor: cut each selected external edge to dummy local stubs of weight1, and conversely join matched stubs to recreate the original comparisons. Thus
\[
 Z_S(\widetilde w)
   =\sum_{K:S(K)=S}\prod_{e\in K}\widetilde w_e
            \prod_C Z_C^{z^C}(T_C(K)).
 \tag{3.4}
\]
For \(S=\emptyset\) only empty external selection is possible in any matching, hence
\[
 Z_\emptyset(\widetilde w)=\prod_C Z_C^{z^C}(\emptyset).
 \tag{3.5}
\]
Indeed the symmetric difference of an ordinary matching on all hidden vertices with the fixed private matching consists of actual alternating cycles. Orient each; it is a directed literal cycle wholly within one literal SCC. It cannot traverse an inter-SCC comparison (nor both mate components, forbidden by no-self/productivity). Every selected comparison in such a partition must be on one of those alternating cycles. No old port is marked in this case. This proves (3.5) exactly, rather than assuming independence from the external weights. Plugging (3.2),(3.3) into (3.1) and comparing (3.4),(3.5) proves Theorem A.

## 4. Pure local algebraic sign equivalence and rank

We now establish a different, algebraic fact about each local pure graph. The general rank statement will rely on it and on Theorem A. It is useful because the sign equivalence is explicit on the same graph and does not use the existence reweight as a locally invertible analytic map.

### 4.1 Elementary plane bipartite Kasteleyn signing

Take the connected actual local physical graph with all its dummy port stubs and private matching edges. Its vertices have the bipartition just described. Choose signs \(s_e\in\{+1,-1\}\) on every physical edge (matching and comparisons) such that for every bounded face of boundary-walk length \(2\ell\), the product of its edge signs with multiplicity is
\[
       \prod_{e\in\partial f}s_e=(-1)^{\ell+1}.
 \tag{4.1}
\]
Such signs exist: linearize over GF(2); the bounded-face edge cycle vectors are a linearly independent basis of the finite connected plane graph's cycle space (bridges contribute twice and cancel; equivalently use a dual spanning tree), so the prescribed right-hand sides are consistent. The possible repeated edge traversals in a face boundary have been counted in \(\ell\), as required. Normalize the signing by flipping all incident edge signs at one endpoint of each private matching edge if necessary to make its sign +1. Each face equation unchanged, since any face uses the incident signs of a vertex an even number of times. Different private matched pairs share no vertex, so these flips do not undo each other.

For any two ordinary perfect matchings on all private vertices and the same marked boundary subset, their symmetric difference comprises disjoint even alternating Jordan cycles. Consider such a cycle of length \(2\ell\). All vertices strictly inside it are hidden: boundary ports lie on the outer disk circle. They are matched in pairs inside that cycle in each of the two matchings, because all vertices of the cycle already have their cycle matching incidence and no edge crosses the cycle. Thus the strictly interior vertex count \(v\) is even. The graph inside the cycle together with its boundary is connected (any component inside must attach to the cycle to connect to the rest of the connected full local graph). Let \(e\) count edges off the cycle inside that subgraph, and \(f\) its bounded faces. Euler gives \(v-e+f=1\). Multiply (4.1) over those faces, cancelling repeated internal edge signs; the sum of their half-lengths is \(e+\ell\). Their product yields
\[
 \prod_{e'\in\text{cycle}} s_{e'}
       =(-1)^{e+\ell+f}=(-1)^{\ell+1+v}=(-1)^{\ell-1}.
\]
In the determinant of the signed bipartite matrix (white rows, black columns), switching this alternating cycle changes the matching permutation sign by \((-1)^{\ell-1}\), and the product of physical edge signs by the same factor. Hence the determinant sign of matching terms does not change. This proves that the determinant of every actual bipartite induced graph of all hidden vertices plus a fixed balanced set of marked boundary ports equals the ordinary positive matching sum up to a fixed overall sign for the subset. For the baseline hidden graph the overall sign is \(+1\) by ordering the white/black rows/columns of the private matching as corresponding diagonal entries and the matched signs as \(+1\). This is the standard bipartite Kasteleyn signing argument with the boundary-deletion issue explicitly verified; no theorem restricted to one full matching graph is applied silently.

### 4.2 Exact pair identity under variable and entry sign changes

Index hidden white vertices by their banks, hidden black by the same matching order. Give every comparison and port stub its independent algebraic weight variable \(z_e\), private matching weights1. Define \(\sigma_e=-s_e\) for every comparison including port stubs, and substitute the signs in the corresponding boundary walk variables. The hidden signed bipartite matrix is
\[
 K_0=I-A_{\mathrm{ref}}(\sigma z),
\]
where the reference directed adjacency has one arc from bank \(i\) to bank \(j\) for a comparison from its white outgoing pole to the black incoming pole of the latter bank. Multiple comparison entries are summed. This formula is literal because traversing the comparison then the matched edge is exactly one transition and its matching edge weight1. By Section 4.1, \(\det K_0=Z_\emptyset(z)\).

For an input port \(a\) (white boundary stub) and output port \(b\) (black boundary stub), append the signed row \(k_a^\top\) and column \(k_b\) to the hidden matrix (no direct old-old edge):
\[
 K_{ab}=\begin{pmatrix} K_0&k_b\\ k_a^\top&0\end{pmatrix}.
\]
Its determinant is
\[
 \det K_{ab}= -\,\det K_0\, k_a^\top K_0^{-1}k_b.
\]
The signed incident stub entries \(k_a,k_b\) contain \(s_a z_a,s_b z_b\) at their appropriate hidden bank labels. Their product has the same two signs as \(\sigma_a z_a,\sigma_b z_b\) because there are two minus factors. Hence the scalar \(k_a^\top K_0^{-1}k_b\) is precisely the pure local unsigned walk response \(U^C_{ab}(\sigma z)\) evaluated after the independent comparison variable signs, including port stubs. Bounds/convergence of a physical positive walk series are unnecessary for this identity of rational functions (one may expand at zero as a formal inverse).

By the preceding matching sign argument \(\det K_{ab}\) equals a fixed sign \(\varepsilon'_{ab}\) times \(Z_{\{a,b\}}(z)\) (or both zero if absent). Therefore
\[
 D^C_{ab}(z)=\varepsilon_{ab}\,U^C_{ab}(\sigma z)
 \qquad (\varepsilon_{ab}\in\{\pm1\}).
 \tag{4.2}
\]
Same-role pair entries on both sides zero, and signs on nonzero opposite-role entries can be read from any one alternating simple path's product of the signed comparison factors, since augmenting matching determinants have same sign. The port graph of an SCC has all opposite-role pairs reachable; the formula also works for a general pure graph with zeros. This sign conversion is applied to the local rational map, not a claim that original positive unsigned weights equal the dimer weights. It is in general a **sign** change of variables and entry coordinates, not a positive change (the latter existence was separately proved through the cell theorem). It does not infer coefficient signs from Kasteleyn determinant positivity.

The transformations \(z\mapsto \sigma z\) on the full list of independent comparison variables and entrywise sign changes on the pair response coordinates are invertible algebraic transformations. Hence the local rational response maps \(U^C,D^C\) have equal generic Jacobian rank and equal dimensions of irreducible Zariski image closures. This statement includes the independent port stub variables, which are convenient in the next step.

Moreover by Section 2, the image of every positive convergent local unsigned input lies in the positive ordinary dimer image on the same graph, now allowing arbitrary positive port stub weights. The positive convergent set is a nonempty real open domain of independent variables, hence Zariski dense, so the Zariski closure \(V_U^C\) of the local rational map is contained in the closure \(V_D^C\) of the local dimer map. These closures are irreducible as closures of rational images of irreducible affine spaces. They have equal dimension by (4.2); an irreducible proper closed subset would have smaller dimension. Thus
\[
                      V_U^C=V_D^C .
 \tag{4.3}
\]
This is stronger than equality of ranks alone; it does **not** imply equality of positive parameter domains, or that the local unsigned image is all of the positive cell (only its containment and Zariski density are proved).

## 5. Global algebraic image/rank equality from tensor composition

Temporarily give every local port stub its own independent variable, in addition to the internal comparison variables of each SCC orbit, and give every connecting external comparison edge an independent variable at the global level. In the unsigned walk map the local stub variables simply multiply the local pair response by one factor at each of its two selected ports. In the ordinary matching map each selected port has degree one, so the same statement holds for normalized pair and all marked-subset Pfaffian responses. The local stub variables are auxiliary and create no new global response image: any choice of such variables can be absorbed multiplicatively into the corresponding external comparison's actual weight, one factor per hidden incidence, exactly as in (3.3). In the unsigned graph this preserves the value of every literal walk: that comparison is traversed with the two hidden incidence factors (or one for old endpoint), and any local internal traversal contributes only the corresponding two selected stubs. In the tensor polynomial all local selected port factors likewise occur once, and in the ordinary graph the same matching weight absorption is immediate. Conversely all original graph parameters are obtained by setting auxiliary stubs to 1. Thus using these auxiliary independent variables does not change either global map's attainable image or its image closure.

For each local orbit, keep the finite list of pair response coordinates. Ordinary local even responses are Pfaffian polynomials of those pairs; unsigned ones by definition too. Formula (3.1) for unsigned and the normalized (3.4),(3.5) for ordinary therefore give the **same polynomial map** \(T\) from the product of local pair-coordinate spaces and one coordinate for each actual external comparison to the entire global pair responses (or all even responses if desired). This polynomial depends only on the actual external port incidence and their circle order, not on how the local values were obtained.

The Zariski closure of the product of the independent local parameter images is the product of their closures, and adjoining freely varying external variables gives the full corresponding affine factor. By (4.3), these two domain image closures (one for unsigned locals, one for ordinary locals) are identical. Polynomial image followed by Zariski closure preserves equality of these dense-subset closures: if a polynomial relation vanishes on the image of a dense subset under \(T\), its composition with \(T\) vanishes on the dense subset, hence on the entire closure. Thus the full global rational images have exactly the same vanishing ideal and the same irreducible Zariski closure. Removing the auxiliary stubs as above yields the asserted equality for the original actual comparison parameter maps. By the standard characteristic-zero dimension/Jacobian-rank identity for rational maps, their generic Jacobian ranks are equal. This proves Theorem B.

This proof does not posit a global comparison sign assignment relating unsigned and dimer maps entrywise in the nonpure case. Independent local sign parameter transformations need not be combinable as one fixed global path sign, since different macro routes can use different relative port signs. Instead the common polynomial tensor and equality of local image closures make that unnecessary. Nor does a positive same-graph reweighting from Theorem A by itself establish generic rank equality: a noncanonical lift could hide dimension. The separate algebraic argument supplies the missing reverse dimension equality.

## 6. Consequences and limitations for the original geometric price

The earlier conjecture that a comparison-saturated minimum-price B5 witness has full pair-response parameter rank \(C-t\) can now be studied purely through the ordinary matching/dimer boundary map on that same physical graph, with the same generic rank. In particular proving ordinary matching rank at least \(t\) for such a minimum witness would directly yield \(t\le |E(H)|\). But these desired lower bounds remain open. Arbitrary nonminimum actual witnesses can have comparison-gauge redundancy; numerical checks below include rank deficiency on such stocks. A general nonbipartite planar matchgate reduction preserving ordinary matchings alone is not automatically a valid **no-self** B5 reduction (ordinary boundary matching signature may fail to distinguish self walks). No new price closure is claimed here.

The pointwise existence and algebraic equivalence likewise do not settle independent-coefficient Pfaffian positivity for arbitrary complex SCCs: sign substitutions in (4.2) involve negative weights, and the positive existence lift in Section 2 is not known to have coefficientwise-nonnegative Taylor series. The cactus block-two formal theorem remains the proved narrower formal class.

## 7. Native independent exact controls

The replay extracts actual SCC port disks and local cyclic rotations by literal reachability and face walks, and computes the local bipartite signing from its **actual bounded faces** by GF(2) elimination, then flips hidden pole signs and directly verifies every face equation and all private matching signs. For independent exact numerical assignments over GF(1009), it compares the full local unsigned literal inverse evaluated at these signed comparison variables (entry signs chosen independently from a literal path) against the actual ordinary normalized matching response found by subset perfect matching recursion on the physical hidden/port vertices. It uses exact inverse/Jacobian derivative of the literal matrix and independently obtains matching derivative columns by accumulating sums of weights of selected ordinary matchings containing each comparison. It compares local generic-max modular ranks and global independent generic-max modular ranks for the unsigned and ordinary maps on many actual pure and nonpure, simple and complex cyclic witnesses. Singular samples are skipped and multiple weight samples used; the exact all-size generic rank equality is the algebraic proof above, not a finite-field empirical maximum.

These controls verify the explicit signing and rank bridge, including nonreduced arbitrary stocks. The positive real reweighting existence is obtained analytically from the actual Postnikov and Talaska published theorems and the already exact numeric/support theorem. This is not a numerical nonlinear solver producing the claimed lift for each sample, and no assertion of such a native lift is made.

Primary dependencies precisely used: Postnikov arXiv:math/0609764, Corollary 16.5 (image of any perfectly orientable plabic graph, not necessarily reduced, is the whole cell) and Lemma 11.2 / Theorem 10.1 (positive edge/face gauge and fixed perfect orientation); Talaska arXiv:0801.4822, Theorems 1.1 and 3.2 (matching-equivalent directed flow ratio). The plane bipartite Kasteleyn determinant signing used for the algebraic bridge is proved directly in Section 4, including the boundary marked-subset sign. We do not cite these as previously proving equality of the actual unsigned B5 response with the ordinary dimer map; that is the new combination with the previous annulus/positroid and SCC tensor results.
