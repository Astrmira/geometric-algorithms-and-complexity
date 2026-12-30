# Dynamic quotient read-two necessity: actual incident-plane fibers and a connected Fano-panel boundary

NAV, frozen 2026-12-28. Continuation of the actual rank-cover/read-two weighted matching theorem. The prior sufficient rank-paid cover deliberately counted the fixed original incidence bank and did not merge aliases. Here we prove a different **necessary** bound after arbitrary affine normal-space contractions and global alias deduplication. This is a method boundary for reducing the remaining explicit parity-table scopes to read-two, not a solver lower bound or a restriction on other nonlinear reductions. No new raw inventory.

## 1. Actual row planes, paid owners and quotient scopes

Use a verified target-covering affine odd chart with normal space \(V\) over GF(2). In each original actual rank-two row, the distinct nonzero material-label normals are exactly the three nonzero lines of a two-dimensional subspace \(U\subseteq V\). Group original rows with that plane, retaining every actual original owner ID and weight \(w_U\) equal to its count (or stated grouped physical multiplicity). There may be different offset patterns and thus intersecting exact-one tables, but every original row's forbidden phase is a true condition on that plane. Unary/constant actual rows are handled separately.

Let \(H\subseteq V\) be **any** subspace of rank \(r\) whose evaluations are pinned in an affine phase branch. It may include arbitrary linear queries, not merely actual material lines. After restriction the remaining normal directions are in the actual quotient \(V/H\). Normals with the same quotient image have the corresponding actual affine alias offsets and may be globally deduplicated. No assumption is made that these identifications are graph minors or local incidence contractions.

A plane \(U\) with \(H\cap U\ne0\) has quotient rank at most one, so its exact-one local relation need no longer be ternary. If \(H\cap U=0\), all three original nonzero normals have distinct nonzero images forming an actual rank-two quotient plane. Any original row on this retained plane still has exactly one bad all-selected phase among its four rank-two affine phases. Thus it is not identically exact on the whole restricted affine chart merely from the linear pin. Even if several original rows/planes merge into one scope, each retained rank-two plane contributes its actual quotient ternary scope. Intersect its tables and count the distinct scopes; an empty table may of course refute the branch immediately.

Call an original plane PAID if ALL its original owners are deleted from the retained bank (not just some offsets or copies). An original plane with at least one retained owner, quotient rank two, still contributes that quotient scope. If different original planes merge and their entire grouped factor is paid, every constituent's owners must be accounted for. This is crucial for the lower charge.

Our comparator is a branch in which all remaining distinct nonzero quotient labels occur in at most TWO nontrivial ternary factor scopes after affine pins, alias deduplication and the specified paid owner deletions. Additional unary pins should be included in the final measured total \(H\); the claim does not restrict other nonlinear table simplifications that can make a row automatically exact on a smaller non-affine target set, nor dropping a row known to follow logically from other constraints by a different proof. Such other mechanisms are outside this explicit quotient-scope certificate.

## 2. Exact local fiber count and local rank necessity

Fix an original nonzero normal \(a\notin H\). Let \(U_a\) be the span of all its original incident rank-two planes, including \(a\) itself. Distinct original planes containing \(a\) correspond exactly to distinct nonzero quotient directions in \(U_a/\langle a\rangle\): choose either other label \(b\) from the plane, and record its coset \(b+\langle a\rangle\). The other choice \(a+b\) gives the same coset; conversely a nonzero coset determines the two-dimensional span with \(a\). Over GF(2) these are actual distinct nonzero vectors, not projective scalar classes with extra multiplicity.

Define the projection
\[
U_a/\langle a\rangle \longrightarrow
(U_a+H)/(H+\langle a\rangle).
\]
Its kernel is \((U_a\cap(H+\langle a\rangle))/\langle a\rangle\). Since \(a\in U_a\) and \(a\notin H\), every element of \(U_a\cap(H+\langle a\rangle)\) has a unique expression \(h+\alpha a\) with \(h\in H\cap U_a\). Thus the kernel dimension is precisely
\[
h_a=\dim(H\cap U_a).
\]
This map describes exactly the incident-plane quotient directions through the nonzero image of \(a\).

If an original direction maps to zero, its rank-two plane is hit by \(H\) and becomes rank at most one (since \(a\) is not pinned). Otherwise the image is a nonzero direction modulo the image of \(a\), and determines the distinct residual rank-two plane through that label's quotient class. Several original planes can have that same image, including via global aliases; this map accounts for all such fusions.

Let \(d_a\) count all original distinct incident planes, and \(p_a\) count those completely paid. Among the \(d_a-p_a\) retained plane directions, at most two NONZERO images may remain if the final quotient label class has read-two incidence. This remains necessary if other original labels merge with \(a\) and add more scopes: we are already counting only a subset of the scopes incident with that quotient class. Thus the retained directions lie in the union of the zero kernel coset and at most two nonzero cosets. Each fiber has at most \(2^{h_a}\) elements, while the zero fiber contains the zero vector not present among original plane directions. Consequently
\[
d_a-p_a\le 3\cdot 2^{h_a}-1. \tag{1}
\]
Moreover their linear span in \(U_a/\langle a\rangle\) has rank at most
\[
h_a+2, \tag{2}
\]
because choose at most two representatives of their nonzero cosets, and all retained directions lie in their span plus the \(h_a\)-dimensional kernel.

These are necessary bounds after arbitrary global normal alias deduplication, not merely the earlier fixed pre-substitution incidence cap. No factor merging assumption beyond the exact quotient map is needed. For bounds independent of the actual chosen subspace one may use \(h_a\le r\); for a proposed actual \(H\) the local intersection ranks are computable exactly.

Let \(\rho_a\) denote the rank of the span of all original incident directions in \(U_a/\langle a\rangle\). Deleting \(p_a\) distinct direction vectors reduces rank by at most \(p_a\); therefore (1)-(2) imply the simultaneous necessary plane deletion count
\[
p_a\ge \max\{0,\ d_a-(3\cdot2^{h_a}-1),\ \rho_a-(h_a+2)\}.
\]
In particular with only rank cap \(r\) known, compute the necessary lower count
\[
m_a(r)=\max\{0,\ d_a-(3\cdot2^r-1),\ \rho_a-(r+2)\}.
\]
This can be evaluated by exact rank/count arithmetic (there is no need to construct a huge power if it already exceeds the measured degree). If \(a\) is pinned, this bound need not apply; pinning the label itself collapses every incident plane.

## 3. Actual weighted rank/paid lower certificate

For a given rank cap \(r\), give each original normal label \(a\) a nonnegative charge \(c_a(r)\) equal to the sum of the \(m_a(r)\) cheapest ORIGINAL incident plane weights \(w_U\), with zero if \(m_a(r)=0\). These are exact actual owner weights, including multiplicities; completely paying one such plane costs all its owners. This is a necessary lower charge for each unpinned label in the stipulated comparator, using the most favorable possible choice of planes to remove.

If any rank-\(\le r\) affine pin space \(H\) and paid row set of total weight \(P\) achieve the quotient read-two condition described above, every label outside \(H\) must pay at least its charge through its incident completely paid planes. Summing over outside labels yields
\[
C(H):=\sum_{a:a\notin H}c_a(r)\le3P, \tag{3}
\]
because every original completely paid rank-two plane has exactly three original nonzero labels, so its actual owner weight is charged at most three times. Partial owner deletions cannot help remove that plane's scope while one owner remains. Extra paid unary rows only increase \(P\). This is a necessary lower bound for the quotient comparator, not the earlier sufficient read-two cover construction.

Several mechanical certificates follow. For example if a label's charge exceeds a specified total paid budget \(P_0\), that label MUST lie in \(H\) (its own incident paid weight would otherwise exceed the total). If the rank of such mandatory actual normals exceeds \(r\), the favorable quotient certificate is impossible.

More generally use the prior exact rank-density submodular minimization oracle. For rational \(\lambda\ge0\), compute
\[
L_\lambda=\min_X\left(\lambda\operatorname{rank}X+
\sum_{a:a\notin \operatorname{span}X}c_a(r)\right)
\]
by minimizing the equivalent submodular function \(\lambda\operatorname{rank}X-\sum_{a\in X}c_a(r)\) and closing the optimum under actual span (add the fixed sum of all charges). It is enough to take actual labels as ground elements: for an arbitrary \(H\), the span of the actual ground labels it contains covers that same charged subset and has rank at most \(\dim H\). Thus \(L_\lambda\le C(H)+\lambda\dim H\) for every comparator. By (3) and the rank cap,
\[
P\ge\tfrac13\max\{0,L_\lambda-\lambda r\}.
\]
Any tested rational multiplier gives a mechanically verifiable lower certificate on the paid parameter of this stipulated dynamic quotient read-two route. No claim of exact optimal constrained rank-cover acquisition is made; this is a Lagrange lower as opposed to the preceding constructive SFM upper on the conservative fixed incidence bank. It may be weak or zero.

## 4. Full rank-three planes give a stronger simple panel hitting lower

Suppose a rank-three actual normal panel \(W\) has all seven nonzero labels and every one of its seven internal rank-two planes appearing as actual row factors. If \(H\cap W=0\), the quotient map is injective on \(W\). All seven labels remain distinct nonzero and all seven internal rank-two planes remain distinct and rank two. Every one of its labels lies on exactly three of those internal planes. Even if arbitrary OTHER labels or planes from outside \(W\) merge with its quotient labels/scopes, the three different plane scopes inside \(W\) cannot merge with each other: injectivity on \(W\) forbids that. Thus to obtain a read-two quotient bank, a panel with \(H\cap W=0\) must have at least ONE of its original internal planes completely paid. This is a necessary condition irrespective of which exterior aliases appear.

In fact if all internal planes remain, the entire quotient panel requires dimension at most two for read-two: a full rank-three quotient panel already contains those seven scopes. For a rank-three original panel the simpler necessary condition that \(H\) hit it in at least one nonzero direction is sufficient for our lower. No generic converse is asserted in the presence of exterior plane overlaps.

## 5. Strict connected actual edge-panel family, robust to quotient fusion

Take any growing simple connected bounded-degree graph \(G=(V_G,E_G)\), with \(n=|V_G|\), \(e=|E_G|\), maximum degree at most a fixed \(\Delta\). One may use an earlier verified simple bounded-degree expander family for a stronger source geometry, but the argument needs only these degree and connectedness properties and generates no new graph sample. Use one independent state-axis coordinate \(a_v\) at each graph vertex and one independent private axis \(c_e\) for each graph edge. For \(e=uv\) let the intended three-dimensional binary normal span be
\[
W_e=\langle a_u,a_v,c_e\rangle.
\]
Have actual Boolean state labels for every nonzero normal of \(W_e\): the two endpoint axes shared across incident edges, the fresh private \(c_e\), and the four additional sum labels. All private labels and their combinations are distinct across different edges; the only possibly shared sum with no private \(c_e\), \(a_u+a_v\), is distinct across edges because \(G\) is simple. Thus the total actual state labels are \(n+5e\). This description specifies a logical source which will enforce these normal relations, not a presumed raw chart.

For each unique actual state label introduce its actual complement using the common forcezero \(f\). Add the three prior proper positive force rows \((f,u,v),(u,v,w),(f,w,z)\). For each of the seven distinct XOR triple scopes of each panel \(W_e\), insert one actual positive logical owner row using its three state bits with exactly one chosen complement (e.g. choose by the prescribed index order). Every row is proper, and all these scope triples are distinct across panels: two panels can share at most one pure endpoint axis. The source is connected through the common force label and complement rows and through its shared endpoint bits. Its logical owner count is
\[
R=3+(n+5e)+7e=n+12e+3.
\]
Every state label and complement occurs. Exact logical feasibility forces \(f=0\); choose a canonical private force state, preserving existence and all phase coordinate choices of true targets. At all state bits zero, every triple row has exactly one selected complement and all complement/force rows have exact witnesses. Thus the source is genuine easy YES.

On the target-safe canonical odd chart, each complemented triple enforces even parity among its three state-label bits. The complete seven triple equations within a panel are exactly the linear character relations on its three independent axis bits. This follows by viewing its seven values as an additive function on the nonzero binary triples, extended by zero at the zero vector. Conversely every assignment to the three independent axes gives those character values and satisfies all its parity rows. Different panels share only their prescribed endpoint state coordinates. Thus the entire canonical logical odd chart has exactly the freely independent \(n+e\) axis phase coordinates and precisely the distinct normal dictionary described above, with no further global parity equations. The logical normal matroid is connected across panels along \(G\): the seven normals of each panel are joined by their actual triple circuits, and neighboring edge panels share the one endpoint axis. It is not merely a bank of disjoint independent normal factors.

Take any maximal matching \(\mathcal M\) in this source graph. Its size satisfies \(|\mathcal M|\ge e/(2\Delta-1)\): every graph edge is incident with an endpoint of a maximal matching edge, and each matching edge has at most \(2\Delta-1\) such incident edges including itself. Since \(G\) is connected, \(e\ge n-1\), so \(|\mathcal M|=\Omega(n)\). The actual subspaces \(W_e\) of the matching edges form a direct sum, because their two endpoint axes are disjoint and their private axes distinct.

For ANY arbitrary rank-\(r\) affine pin subspace \(H\) (not necessarily generated by actual material labels), at most \(r\) of these matching-edge panels can have a nonzero intersection with \(H\). Indeed choose one nonzero vector in each such intersection; they are independent because their panel spans form a direct sum, and all these vectors lie in \(H\). Each of the remaining at least \((|\mathcal M|-r)_+\) panels is injective under the quotient projection. By Section 4, if the final explicit quotient scope bank is read-two, each such panel must have at least one of its original seven triple-plane owners completely paid. These plane scopes belong to distinct panels, so one paid plane cannot discharge two of them.

Apply the prior proper connected 21-fold positive occurrence-cloud compiler. Its physical base size is \(N_0=21R\). Each logical owner has precisely three actual payload row copies; clone equality/private split chart and target-preserving canonical completion are as in the prior verified compiler. On the canonical logical odd chart the cloud/complement/force rows are auto exact, and the actual nontrivial plane scopes and owner counts are exactly the displayed seven planes per panel, each with its three actual payload owners. All normal labels correspond to the actual logical readout normal dictionary with offsets; no hidden generator or source labels are needed for the necessary quotient argument once that chart is verified.

Hence the actual paid physical count of ANY such dynamic affine quotient read-two certificate satisfies
\[
P\ge3(|\mathcal M|-r)_+.
\]
For \(r=o(n)\), this is \(\Omega(n)\). Since \(R=n+12e+3=O(n)\) at fixed degree, it is a fixed positive fraction of actual physical size. Thus even global alias merging after arbitrary low-rank affine pins does not give a universally favorable small-paid read-two scope certificate. This is stronger than the conservative pre-substitution incidence obstruction of the earlier shared-axis-panel example, where a common pin could bypass the fixed-incidence count.

The inherited deterministic exact-GF(2)-rank-preserving proper cubic log-girth lift can be used on this base. Under a verified exact repeated odd chart and canonical type reconstruction of width \(L\), every actual plane owner weight scales by \(L\), and the physical size by \(L\). The same normalized quotient lower holds. No equality of real and GF(2) ranks is needed for this odd-chart argument. No new raw lift, automatic raw parser, or generic rank-preserving claim beyond the previously proved accepted construction is made.

The family can be solved by other actual structural routes (in particular its local panel/edge language and allzero feasible state); its normal-matroid connectedness does not imply algorithmic hardness. The conclusion concerns ONLY the displayed rank-pin/read-two residual factor-scope certificate with actual paid plane owners. It gives no lower bound against nonlinear implication elimination, local panel backends, BPP/QP, or arbitrary matching algorithms using other representations.

## 6. Consequence for the paired actual factor-chart research

The previous read-two weighted matching backend remains a useful sufficient exact/near branch solver when its measured scope/rank cover passes. Equations (1)-(3) and the panel control clarify which quotient low-degree structure can and cannot be expected merely from small-rank affine pins plus normal alias deduplication. The actual paired N40320 factor-elimination success at measured width three is not a proof of any universal favorable read-two or small-rank paid cover; no new raw stock or empirical test was made here. Other target-safe pin banks and genuinely different nonlocal factorization mechanisms remain open research directions.
