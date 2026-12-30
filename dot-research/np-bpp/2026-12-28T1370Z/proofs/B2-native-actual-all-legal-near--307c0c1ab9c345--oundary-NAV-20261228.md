# Actual fixed-gap near projections: unavoidable explicit cover size and separate mean-density boundary

NAV, frozen 2026-12-28. Analytic limitation of complete projected *all-near* menu acquisition, motivated by the preceding weighted bounded-loss shattering-count solver. This is not a lower bound for finding one solution, exact-target support acquisition, implicit covers, or arbitrary BPP/QP algorithms. No new raw inventory.

## 1. Every small actual material subset is shattered by legal near words of a YES instance

Take any actual proper square cubic inventory on \(N\) material positions, and assume it has an actual exact-one Boolean word \(x\). Thus every actual row has count 1, and cubicity gives \(\sum x=N/3\); in particular \(3\mid N\). Let \(B\) be any collection of \(k\) distinct actual material positions (such as a set of actual representative bits used in a raw chart). No linear independence, real nullity, girth, or source structure is needed below. The claim concerns actual material bits, not an inferred scalar coordinate which might cease to have a Boolean interpretation outside the exact chart.

Fix a nonnegative integer true residual budget \(D_0\). For any subset \(S\subseteq B\) of size
\[
s\le \min\{k,\lfloor N/6\rfloor,\lfloor D_0/6\rfloor\},
\]
and ANY desired Boolean pattern on these same material indices, construct a physical legal near word as follows.

Starting at \(x\), flip exactly the positions of \(S\) where its actual values disagree with the desired pattern; at most \(s\) material flips. If the resulting total selected weight exceeds \(N/3\), let the excess be \(e\), an integer with \(1\le e\le s\). Remove \(e\) selected materials outside \(S\). They exist: \(x\) originally had at least \(N/3-s\ge s\) selected materials outside \(S\), and the first flips altered none of them. These removals do not alter the chosen pattern. When there is no excess no further changes are made.

The resulting physical word is legal (selected weight at most \(N/3\)), has the prescribed restriction on \(S\), and differs from the exact word in at most \(2s\) material positions. Each material is incident with exactly three actual rows. Therefore at most \(3(2s)\) actual rows have changed counts; every untouched row is still exact-one. In particular the true complement-parity residual \(D\), the number of actual selected counts 0 or 2, satisfies
\[
D\le 6s\le D_0.
\]
This is a direct construction of a legal word with the real physical defect budget, not an affine-chart backfill or a hypothetical local relaxation.

It follows that the projection onto \(B\) of ALL legal words of residual \(D\le D_0\) shatters every such subset \(S\). Any outer projected cover containing all of these projections must have at least \(2^s\) distinct states, since all \(2^s\) restrictions are attained on the same actual \(S\).

For a fixed normalized threshold \(D_0=\lfloor\epsilon N\rfloor\), \(0<\epsilon\le1\), take \(s=\min\{k,\lfloor D_0/6\rfloor,\lfloor N/6\rfloor\}\). Since \(k\le N\), \(s\ge\epsilon k/6-O(1)\). Thus on a true YES instance this explicit all-near projected menu has output size \(2^{\Omega(\epsilon k)}\) at fixed positive \(\epsilon\). In particular, if \(k=\omega(\log^2 N)\), explicitly listing it cannot have time \(N^{O(\log N)}\). If one performs exact prefix acquisition of this complete outer menu, its final list is already this large, irrespective of how sharp the prefix bound is.

The exact-target menu (\(D=0\)) is different: this construction uses actual flips and generally leaves the exact affine chart, so it gives no comparable lower bound for exact-target support. A method that only needs one witness may terminate before enumerating the cover. Implicit descriptions, nonlocal moves, target-safe restrictions, certified retractions and other unrelated algorithms are not ruled out. This is solely an explicit all-near projection output-size boundary.

## 2. Separate obstruction for the weighted mean-density count certificate

The preceding bounded-local-loss theorem uses an outer downward-closed family of subsets to bound the number of retained prefixes. We show why its simple mean-density cap also cannot generally certify a small explicit all-near menu at fixed positive threshold, even apart from Section 1.

Use distinct actual physical basis material bits \(z_{v_j}\), \(j\in[k]\). Suppose each verified nonnegative local penalty \(\phi_e(z_{S_e})\), on its actual scope, has an all-physical-Boolean-word proof-load bound
\[
\phi_e(z_{S_e})\le\sum_r L_{er}|n_r-1|,\qquad L_{er}\ge0.
\]
Weights may already be included in \(\phi_e,L_{er}\). Let \(\Lambda_r=\sum_e L_{er}\), \(\Lambda=\max_r\Lambda_r\). We consider no extra hard restrictions in this direct arbitrary-legal-word cover and no positive empty-scope penalties; the latter can otherwise be accounted for separately. Exact-target-only hard pins would not be justified for this all-near cover by the displayed proof load alone.

Write \(\mu_e\) for the uniform mean of the local penalty over its Boolean scope. Now choose every actual physical material bit independently uniformly (this auxiliary probability law need not be legal). The distinct basis bits and every scoped restriction are uniform as stipulated. Each proper physical row has three distinct materials, so its count has the Binomial(3,1/2) distribution and
\[
\mathbb E|n_r-1|=\tfrac18\cdot1+\tfrac38\cdot0+\tfrac38\cdot1+\tfrac18\cdot2=\tfrac34.
\]
Taking expectations in the all-word proof-load inequality yields the exact bound
\[
\sum_e\mu_e=\mathbb E\sum_e\phi_e(z_{S_e})
\le\tfrac34\sum_r\Lambda_r\le\tfrac34\Lambda N. \tag{1}
\]
Using lower bounds on the true means, as allowed in the prefix theorem, only decreases this sum.

The true legal weighted budget for residual at most \(D_0\) was \(B_0=2\Lambda D_0\), because legality implies \(\sum_r |n_r-1|\le2D\). Use any fixed \(\epsilon>0\) with \(D_0=\epsilon N\) (or replace \(\epsilon\) by \(D_0/N\) exactly). If every nonempty support has size at least \(a\ge1\), the uniform choice of an \(s\)-subset \(T\) of the \(k\) basis indices satisfies
\[
\Pr(S_e\subseteq T)=\frac{(s)_{|S_e|}}{(k)_{|S_e|}}\le(s/k)^{|S_e|}\le(s/k)^a
\]
(with zero if the support is larger than \(s\)). By (1),
\[
\mathbb E\sum_{e:S_e\subseteq T}\mu_e
\le(s/k)^a\,\tfrac34\Lambda N.
\]
Choose \(s=\lfloor k\min\{1,(8\epsilon/3)^{1/a}\}\rfloor\) (or use any smaller integer satisfying the same exact power inequality). The expected mass is at most \(2\Lambda\epsilon N=B_0\). Therefore at least one actual subset \(T\) of this size has mass at most \(B_0\). Every one of its subsets also has mass at most \(B_0\), by nonnegativity. Thus the mean-density outer family
\[
\mathcal I_{B_0}=\{U\subseteq[k]:\sum_{e:S_e\subseteq U}\mu_e\le B_0\}
\]
has at least \(2^s\) members. For \(\Lambda=0\) all local penalties vanish identically (every actual scoped bit pattern occurs under the uniform physical law); the same conclusion holds with the entire subset family.

In particular for a dense actual pair-penalty bank (\(a=2\)) at fixed normalized positive gap, this general proof-loaded mean cap can still contain subsets of size a constant fraction of \(k\). It cannot uniformly give a quasipolynomial explicit support-count bound when \(k\gg\log^2 N\), independently of the actual signs or density of the clauses. This is a separate limitation of the cheap mean certificate; it does not by itself imply the true bounded-loss menu is that large on a NO instance. On YES inputs the physical all-legal-near cover lower of Section 1 gives the stronger true output-size limitation.

## 3. Interpretation

The prior bounded-loss local acquisition remains valid and useful for exact-target restrictions, small measured budgets, local factor menus, or other verified support structure. The present result explains why one cannot generally replace target acquisition by explicit enumeration of a projection containing every fixed-gap near physical perturbation of even an easy YES. Such a projection necessarily contains ordinary local noise. A useful global method must avoid listing all of that noise, for instance by acquiring a target-relevant chart or verifying a genuine retraction, rather than interpreting large all-near menu size as hard computation.

No universal algorithm lower bound and no NP inclusion is claimed.
