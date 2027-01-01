# Exact bank-scale all-walk nullity and an exact-minimum cycle family refuting full bank-scale Jacobian rank

**Status: two proved statements.** (i) General exact all-walk span/nullity formula for the bank-scale directions, in any productive signed no-self comparison network. (ii) An actual circle-order pure graph family of exact minimum paid price for which the **bank-scale** response Jacobian has rank \(t-1\), not \(t\). This refutes the proposed stronger universally full bank-scale Jacobian assertion even for exact minimum witnesses. It does **not** refute the weaker conjecture that the **full comparison-variable** response Jacobian has generic rank at least \(t\) for a minimum witness; indeed the examples have full comparison-gauge rank. It does not refute optional-route Hall or decide \(t\le m\). Only ordinary B5 geometry is considered; no priority claim for the cycle price subfamily, whose lower bound is proved here independently.

## 1. Bank-scale direction, all-walk linear map, exact kernel

Use the ordinary physical/private matching signed model. Every bank is productive, no old self. A bank \(b\) consists of physical poles \(p,p^*\); an old has its abstract mate, nonphysical for comparisons. Comparison \(uv\) has the two mate-reversed literal arcs \(u\to v^*,v\to u^*\) and one weight variable \(w_e\). No old transit. Let \(t\) be the number of paid banks.

A **bank-scale** logarithmic perturbation is a vector \(\delta\in\mathbb R^t\): multiply each comparison weight \(w_e\) by \(\exp((\delta_b+\delta_c)/2)\) if its endpoints belong to hidden banks \(b,c\), and by \(\exp(\delta_b/2)\) if just one endpoint is hidden. A private matching edge stays normalized 1. For a finite old-to-old literal walk \(W\), denote by \(\nu_b(W)\) the number of visits to bank \(b\), counting multiplicity. Each visit has one entering and one exiting comparison occurrence (with the intervening matched edge), so the induced log length variation is
\[
                  L_\delta(W)=\sum_b \delta_b \nu_b(W).
\]
An individual finite walk is considered here, not its sum over all possible walks. Equivalently the comparison-variable log variation on \(e=uv\) is half the sum of the bank values at its hidden endpoints, with old endpoints valued zero.

Let \(G_{\mathrm{comp}}\) be the graph of **only comparison edges** on all physical poles and old endpoints, after dropping the private matching edges. It may have many connected components even when the actual full graph is connected. Let \(q\) be the number of its bipartite connected components that contain no old endpoint.

**Theorem A.** The kernel of \(L:\delta\mapsto(L_\delta(W))_W\) has dimension exactly \(q\); equivalently the span of the bank-visit count vectors of all finite old-to-old walks has dimension exactly \(t-q\). There is a natural basis from an alternating sign on each hidden-only bipartite comparison component. This is the kernel before summing any path weights and hence a genuine universal gauge obstruction of that bank-scale subspace.

### 1.1 Necessity

Suppose \(L_\delta(W)=0\) for every finite old-to-old walk. Put \(d(u)=\delta_{b(u)}\) at each hidden pole and \(d(u)=0\) at each physical old endpoint. Comparison log variation is \(e'_{uv}=(d(u)+d(v))/2\), the same on both mate arcs.

For each hidden literal state \(u\), define \(\phi(u)\) to be the total comparison log variation of any old prefix to \(u\). This is well-defined: since \(u\) is productive, choose a suffix from \(u\) to an old output. Concatenating that fixed suffix with any permitted prefix is an old-to-old walk (not self, which is forbidden), whose total variation is zero. Thus all prefixes have the same value, negative the suffix value. At old inputs and outputs put \(\phi=0\). For hidden mates \(\phi(u^*)=-\phi(u)\): mate reversal of a prefix from an old to \(u\) gives a suffix from \(u^*\) of the very same comparison log length, so the necessary opposite value of its prefix follows. Along every comparison arc \(u\to v^*\), all such prefixes extend and are productive, yielding
\[
             \phi(v^*)=\phi(u)+e'_{uv},\qquad
             e'_{uv}=-\phi(u)-\phi(v).
\]
Use \(\phi=0\) for an old physical endpoint, and an old mate output similarly. The formula also holds for both mate-reversed arcs.

Define on the actual physical comparison graph
\[
           h(u)=d(u)/2+\phi(u).
\]
Then \(h=0\) at every old endpoint, and for every comparison edge
\[
                     h(u)+h(v)=0 .                       \tag{1}
\]
At a private matching pair \(p,p^*\) we have
\[
                     h(p)+h(p^*)=\delta_b .              \tag{2}
\]

### 1.2 Sufficiency and exact nullity

Conversely choose any function \(h\) on the physical comparison graph satisfying (1) and \(h=0\) on old endpoints. Define \(\delta_b=h(p)+h(p^*)\) and \(\phi(p)=h(p)-\delta_b/2\). Then \(\phi\) is antisymmetric on every hidden pair, and zero at old input/output. Equation (1) implies
\[
 e'_{uv}=(d(u)+d(v))/2=-\phi(u)-\phi(v)=\phi(v^*)-\phi(u).
\]
Thus each literal arc comparison log value is a potential difference; telescoping on every finite old-to-old walk gives zero. This describes the kernel of \(L\) exactly.

The map \(h\mapsto\delta\) is injective on these functions: if \(\delta=0\), \(\phi=h\) is antisymmetric and its value is unchanged along every comparison literal arc by the last displayed equation. Every productive hidden state is reachable from an old input at value zero; hence \(\phi=h=0\). Finally solutions of (1) on a connected physical comparison component are alternating sign multiples of a single scalar if it is bipartite, or zero if it contains an odd cycle. If it meets an old endpoint its scalar is pinned to zero. Thus precisely the \(q\) hidden-only bipartite components each contribute one scalar. Taking independent alternating sign indicators of those components and applying (2) gives \(q\) independent bank-scale variation vectors, exactly the kernel. This proves Theorem A. A productive hidden pole cannot be isolated from all comparisons; the statement would otherwise count such a component in the same way but productivity is what was used for injectivity.

Consequently if \(q>0\), the unsigned pair response map restricted to these \(t\) bank scales can never have rank \(t\): along any kernel variation every individual old-walk monomial stays unchanged, hence the complete response stays unchanged on the convergence domain. Even if \(q=0\), independence of all individual path exponents does not by itself prove full Jacobian rank of the **sums**. Nor can the nullity be read from the full physical graph with matching edges rather than the graph with comparisons alone.

## 2. A natural exact minimum-price cycle blow-up

Let \(k\ge6\) be even, and prescribe \(k\) consecutive old groups \(G_0,G_1,\ldots,G_{k-1}\) in this circular order, with arbitrary masses \(n_i=|G_i|\ge2\). Demand every cross pair between two neighboring groups on the cycle (indices modulo \(k\)), and no other old pair, including no same-group pair. The graph is pure bipartite by the parity of group index, and each two group roles have no demand within a role. Let \(n=\sum_i n_i\), \(m=\sum_i n_i n_{i+1}\).

**Theorem B.** The minimum price for this ordered demand graph is exactly \(k\). There is a comparison-essential exact minimum witness with no thin contraction and one hidden-only bipartite comparison component. Its bank-scale generic Jacobian rank is exactly \(k-1\), while the complete independent comparison-variable response rank is exactly \(n=C-t\), where \(C=n+k\) is its comparison count and \(t=k\). Its every directed pure old-to-old walk is a simple unique path. The bank-scale deficiency is a gauge of that subspace, not a path ambiguity or nongeneric numeric accident.

### 2.1 Physical upper witness and pure demand equality

Draw a central regular \(k\)-gon of hidden physical poles \(c_i\), one at each vertex, with ordinary comparison edges \(c_i c_{i+1}\). Give each pole its private mate \(m_i\) just outside it in its own radial sector; join \(c_i,m_i\) by the paid matching. Attach every old vertex of group \(G_i\) by one comparison spoke to \(m_i\) in their prescribed consecutive order. The radial sectors and the polygon are disjoint except adjacent cycle vertices and intended spoke stars; the rotations are genuine (all central neighboring comparisons lie on the inner pole, all old group spokes on the outer mate). This is a plane graph in the disk, no old-old comparison.

Orient the reference literal graph so even groups are inputs, odd groups outputs. At an even group, the forward hidden state is \(c_i\); an old input traverses its spoke into \(m_i\), then matches to \(c_i\), then takes one of the two central comparisons. At an odd neighbor the literal arrives at \(m_j\) after the matched edge; its outgoing choices are solely that group's old output spokes. Thus a forward old-to-old walk uses exactly two adjacent group banks and three comparisons:
\[
 a\longrightarrow m_i\longrightarrow c_i
       \longrightarrow c_j\longrightarrow m_j\longrightarrow b
\]
in physical comparison/matching alternation. There is exactly one such path for prescribed \(a\in G_i,b\in G_j\) if \(j=i\pm1\), and none otherwise. Reversing its mate direction gives the reverse old-to-old response. No longer forward internal route is possible, and no old transit. This graph is productive, pure, no-self, realizes the precise given graph, price \(k\).

Every old spoke is indispensable since that old endpoint has positive demand degree and no alternative incidence. Every central comparison is indispensable since removing it destroys all demands between its two groups, none realizable by another path. The central pole has two comparison neighbors; each outer mate has \(n_i\ge2\) comparisons, so a thin bank is absent. The graph is edge-essential and thin-free as claimed. Its comparison-only graph has one hidden-only component, the central even cycle, and the remaining components are old-touching stars. It has \(q=1\).

### 2.2 Lower bound in any signed physical realization, not assumed globally pure

For each group \(G_i\) choose two old vertices \(a_i,b_i\) in their group order (since \(n_i\ge2\)), and choose \(x_i\in G_{i-1}\), \(y_i\in G_{i+1}\). The circular order of these four is \(x_i,a_i,b_i,y_i\) after rotation. Demands \(x_i-b_i\) and \(a_i-y_i\) must have actual simple literal representative carriers. Their endpoints alternate, forcing a shared physical hidden bank \(v_i\) by Jordan separation of their simple physical path projections (no-self forbids both states of a bank on one such path).

Orient each of the two carriers from input to output according to parity of old group. Two such carriers meeting at a hidden bank cannot use opposite literal states: contrapose one to align them and swap tails, producing input-input or output-output (or self), all forbidden. Thus the aligned meeting gives that one literal side of \(v_i\) is reachable from both \(a_i,b_i\), and its opposite side from both \(x_i,y_i\), possibly after choosing the side labels reversed. To verify the side assertion, a forward prefix reaches its bank state and the mate reversal of its suffix is an old prefix to the opposite state; each of the two paths contributes its one endpoint to each respective side. Both pairs of old endpoints have the same role, so they lie on the corresponding common side in this aligned orientation.

For any productive bank, define the two old label sets as those old roots that can reach its two mate states. They are disjoint by no-self, and every pair between them is demanded by concatenating one old-to-state prefix and the mate reversal of the other. If both nonempty, in the prescribed pure graph the two sets are homogeneous opposite roles; otherwise a label of each of two roles in one set would yield a same-role pair with any root in the other. The two label sides may be globally reversed, but this local rectangle property is unavoidable. We just proved that the bank \(v_i\)'s rectangle contains two old roots of \(G_i\) on one side and at least one root each of the two different adjacent groups on its opposite side.

The \(k\) banks \(v_i\) must all be distinct. If \(i\ne j\) have the same role parity and used the same bank, then both groups \(G_i,G_j\) appear in one side and both neighbors of group \(i\) in the other. The forced rectangle would make both \(i,j\) adjacent in the macro demand cycle to the two distinct macro neighbors \(i-1,i+1\). This gives a four-cycle on distinct macro groups, impossible in \(C_k\) for \(k\ge6\). If \(i,j\) have opposite parity and used the same bank, the groups from \(j-1,j+1\) lie on the same side as \(i\), and those from \(i-1,i+1\) on the other. Each of these two distinct groups on one side would have to be adjacent to each of the two distinct groups on the other. The role parities separate the four macro groups, again giving a forbidden macro four-cycle. These contradictions use only actual cross-pair reach, not a choice of graph embedding or global pure orientation. Thus one distinct paid bank is required for each macro group, proving \(t_{\min}\ge k\); the physical upper construction attains equality.

This argument generalizes to the prescribed masses and arbitrary internally nonpure potential competitor; nothing is inferred from a small exact solver.

## 3. Exact parameter ranks in the minimum witness

Let old spoke comparison weight to group \(i\) be \(w_{i,a}\) for each \(a\in G_i\), and central cycle comparison weight between groups \(i,i+1\) be \(v_i\). As the physical directed path above is unique and has no cycles, for every demanded neighboring pair
\[
                U_{a,b}=w_{i,a}\,v_i\,w_{i+1,b}.
\]

### 3.1 Bank-scale rank exactly \(k-1\)

A bank-scale log variation \(\delta=(\delta_i)\) multiplies this pair response by \(\exp(\delta_i+\delta_{i+1})\), independently of which endpoints in the two groups are chosen. Thus the normalized log Jacobian rows for bank scales are precisely the vectors \(e_i+e_{i+1}\), duplicated for all endpoint pairs across that edge. Their kernel over characteristic zero has dimension one on an even cycle, generated by \(\delta_i=(-1)^i\). Therefore generic (indeed all-positive) bank-scale rank is \(k-1<t=k\). This is the special case \(q=1\) of Theorem A; it can also be seen directly by scaling the two alternating bank classes reciprocally, which leaves every path product identically unchanged. It holds even though the witness is minimum-price, edge-essential, and no-thin.

### 3.2 Full comparison-variable rank remains \(C-t=n\)

Use logarithmic comparison variations \(\alpha_{i,a}\) for the \(n\) spoke weights and \(\beta_i\) for central edge \(i,i+1\). The kernel conditions on all demanded pairs are
\[
                \alpha_{i,a}+\beta_i+\alpha_{i+1,b}=0
               \quad (a\in G_i,b\in G_{i+1}).
\]
By comparing different \(a\)'s with fixed \(b\), and different \(b\)'s with fixed \(a\), all spokes of each group have a common value \(u_i\). Then and only then \(\beta_i=-u_i-u_{i+1}\). This kernel has dimension \(k\), so the all-positive full comparison Jacobian rank is \(C-k=n=C-t\). No contradiction with the stronger full-map dimension direction: we have \(n\ge2k\), hence this rank is greater than the minimum paid price.

The optional-route Hall property also holds in this particular family: for each group-bank \(i\) select a pair between one fixed root in \(G_i\) and one fixed root in \(G_{i+1}\); these demands are all distinct and each has a path through bank \(i\). These positive facts illustrate exactly why the bank-scale restriction fails: the gauge direction visible there is recovered by other independent comparison coordinates. The rank lower bound sought for general minimum witnesses must use the full comparison parameter space or another mechanism, not assume all private-bank potentials independent from the plane comparison structure.

## 4. Exact independent native checks

The replay constructs the actual polygon and radial/private matching spokes with explicit rotations, independently checks rotation dart counts/Euler, the boundary ring, literal no-self and exact adjacent-group demand matrix. It deletes every comparison to verify essentiality, and checks no thin contraction. It confirms the alternating center endpoints and every distinct-center macro K22 exclusion in the lower argument. Separately it computes the actual comparison-only connected components and bipartite/no-old condition, evaluates exact finite-field literal inverse and Jacobian in all independent comparisons and the bank-scale combinations, and checks the predicted ranks. It also verifies the optional-route bank-demand bipartite matching fully covers the banks. For the general nullity formula it independently computes the span of all finite old-to-old bank-visit vectors by a finite linear closure: at each literal state keep an echelon basis of augmented prefix vectors \((\nu,1)\) over GF(1009); propagate each new independent vector across every literal arc using its affine bank-arrival increment as a linear operator on the augmented vector. The union at old output states, projected to visit coordinates, stabilizes at the full span of all finite walks, including arbitrary internal loops. It checks the rank equals \(t-q\) from independent bipartite comparison-component counts on both the minimum cycle stocks and arbitrary cyclic, nonpure, not necessarily reduced actual productive stocks. The upper bound on closure dimension is finite; extension is performed until the work queue empties, not a walk-length cutoff. The all-size lower price and rank formulas above are algebraic/geometric proofs; no finite field rank maximum or finite optimization solver is used in the logical argument. Small/default native data include the full exact counts and actual stocks with arbitrary heterogeneous group masses at least two.

The new exact nullity theorem is wider than this family and uses only productivity/no-self and the actual comparison-only component decomposition. The cycle witness is a genuine global minimum, unlike a nonminimal hidden-only comparison square used initially as a warning. Nothing here asserts the general bound \(t\le m\) or a universal independent bank-scale parameterization. Further work should pursue full comparison response dimension (equivalently same-graph ordinary dimer dimension from the preceding theorem) or an independent optional-route Hall mechanism.
