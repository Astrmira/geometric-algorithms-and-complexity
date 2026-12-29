# Uniform cubic source Gibbs loop series, exact branch-boundary cycle resummation, bootstrap-closed active sets and signed matching-polynomial cancellation

## 1. Scope and definitions

This note derives an exact loop-series representation of the **real, nonnegative** mixed-occurrence source soft partition at a uniform belief-propagation point, then two exact global resummations. The loop identity is a self-contained instance of binary loop calculus; the new structural grouping specializes it to ordinary cubic incidence and its mixed-degree objective. The signed terms are not a nonnegative sampling law. The conditions for efficient evaluation are explicit, and no universal small width, small branch bank, zero-free continuation, or fixed-gap solver is asserted.

Let \(H=(R\sqcup V,E)\) be the bipartite incidence graph of an ordinary proper square cubic source: \(N\) row vertices \(R\), \(N\) variable/material vertices \(V\), all degree three, each physical row's three material IDs distinct. Thus \(|E|=3N\). Choose one occurrence in each row, equivalently bits \(x_e\in\{0,1\}\) on incidence edges with each row sum one. At a variable \(v\), let \(k_v=\sum_{e\ni v}x_e\). The mixed count is \(B(x)=|\{v:k_v=1\text{ or }2\}|\). A zero count is exactly a consistent logical exact-one source solution. For \(0\le\tau\le1\), define
\[
 Z(\tau)=\sum_{\text{row modes }x}\tau^{B(x)}
        =\sum_{x\in\{0,1\}^E}\prod_{r\in R} f_r(x_{\partial r})\prod_{v\in V}g_\tau(x_{\partial v}),
 \tag{1}
\]
where \(f_r=1[\sum x=1]\) and \(g_\tau=1\) on sums zero or three, and \(\tau\) on sums one or two. Use \(0^0=1\). This is the soft mixed-source partition under current investigation, not the characteristic-two affine projection determinant of the preceding note.

## 2. Exact uniform local beliefs and loop expansion

Write \(u>0\) for the row-to-variable message odds and \(v>0\) for the variable-to-row odds (the symbol \(v\) here denotes a scalar, not a material vertex). Normalize the message weight at bit zero to one. The symmetric updates are
\[
 u=\frac1{2v},\qquad
 v=\frac{\tau+2\tau u+u^2}{1+2\tau u+\tau u^2}.
\]
Equivalently,
\[
 \boxed{2u^3+3\tau u^2=1,\quad v=1/(2u).}
 \tag{2}
\]
The left side of (2) is strictly increasing in positive \(u\), so the positive root is unique, with \(u\in[1/2,2^{-1/3}]\) for \(\tau\in[0,1]\). This just specifies a uniform solution of the local equations; no iteration/convergence or Gibbs approximation is assumed.

The exact local normalized beliefs are
\[
 b_r(x)=\frac{f_r(x)\prod_{e\ni r}v^{x_e}}{Z_r},\quad Z_r=3v;
 \qquad
 b_m(x)=\frac{g_\tau(x)\prod_{e\ni m}u^{x_e}}{Z_m},\quad
 Z_m=1+3\tau u+3\tau u^2+u^3.
\]
Every row is uniform on the three modes. Equation (2) gives each variable belief's singleton probability \(1/3\), since
\[
 3(\tau u+2\tau u^2+u^3)-Z_m=3\tau u^2+2u^3-1=0.
\]
The common edge belief \(b_e\) has probabilities \(b_e(0)=2/3,\ b_e(1)=1/3\); it equals \((uv)^{x}/Z_e\) with \(uv=1/2,\ Z_e=3/2\). Define the positive explicit normalization
\[
 Z_{\mathrm B}=\frac{\prod_r Z_r\prod_m Z_m}{\prod_e Z_e}
               =\left(\frac{3v Z_m}{(3/2)^3}\right)^N.
 \tag{3}
\]
Substituting the local beliefs into (1) proves, by cancellation of every edge-message weight, the exact identity
\[
 \frac{Z(\tau)}{Z_{\mathrm B}}
   =\sum_{x\in\{0,1\}^E}\frac{\prod_r b_r(x_{\partial r})\prod_m b_m(x_{\partial m})}{\prod_e b_e(x_e)}.
 \tag{4}
\]

Let \(\psi(x)=(x-1/3)/\sqrt{2/9}\), so \(\psi(0)=-1/\sqrt2,\ \psi(1)=\sqrt2\). The elementary two-state equality kernel is exactly
\[
 \frac{1[x=y]}{b_e(x)}=1+\psi(x)\psi(y).
\]
Introduce two independent local copies of each incidence bit, one under its row belief and one under its material belief. Multiply the equality kernels across all original edges. Taking expectation over the independent local beliefs produces (4): the kernels enforce equality of the two copies and supply the denominator. Expand the products of \(1+\psi\psi\) by selected edge subset \(F\subseteq E\). Each vertex receives the centered moment of the incident chosen coordinates. Its one-coordinate moment is zero, so only subsets of **no degree-one vertices** contribute. In the cubic graph, this means degree zero, two or three at every vertex.

The row moments at degree two and degree three are respectively
\[
 a_2=-1/2,\qquad a_3=1/\sqrt2.
\]
Indeed no two row bits can both be one, and each row mode has standardized three-product \(\sqrt2(-1/\sqrt2)^2\). For material vertices put
\[
 p_2=\frac{\tau u^2+u^3}{Z_m},\qquad p_3=\frac{u^3}{Z_m}.
\]
The material moments are
\[
 b_2=\frac{9p_2-1}{2},\qquad
 b_3=\frac{2-27\tau u^2/Z_m}{2\sqrt2}.
 \tag{5}
\]
For the second use covariance \(p_2-(1/3)^2\); for the third the unnormalized centered moment is \(p_3-p_2+2/27=2/27-\tau u^2/Z_m\), divided by \((2/9)^{3/2}\). Degree-zero moments are one on both shores.

For a subset \(F\) of no degree-one vertices, write \(r_i(F),m_i(F)\) for the numbers of its row and material vertices of degree \(i\). Then
\[
 \boxed{\frac{Z(\tau)}{Z_{\mathrm B}}=
 \sum_{\substack{F\subseteq E\\\deg_F\in\{0,2,3\}}}
 W(F),\qquad
 W(F)=a_2^{r_2(F)}a_3^{r_3(F)}b_2^{m_2(F)}b_3^{m_3(F)}.}
 \tag{6}
\]
This is exact real arithmetic with signs, including \(\tau=0\). The empty term is one. At \(\tau=1\), both material moments vanish, only the empty term remains, and \(Z=Z_{\mathrm B}=3^N\). At \(\tau\to0\), \(b_2\to1,\ b_3\to1/\sqrt2\). For \(0\le\tau<1\) both material moments are strictly positive. To verify this without approximation, substitute \(\tau=(1-2u^3)/(3u^2)\), so \(Z_m=2+u^{-1}-2u^2-u^3\). Then
\[
 2Z_m b_2=1-u^{-1}+2u^2+4u^3,\quad
 2\sqrt2 Z_m b_3=-5+2u^{-1}-4u^2+16u^3.
\]
The first vanishes at \(u=1/2\) and has strictly positive derivative for \(u\ge1/2\). The second and its first derivative vanish there, and its second derivative \(4u^{-3}-8+96u\) is strictly positive on this interval. Equation (2) has \(u>1/2\) for \(\tau<1\). These facts justify the divisions below only in that range.

## 3. Exact branch-set boundary and cycle-space resummation

For a contributing edge subset \(F\) let \(B=\{s:\deg_F(s)=3\}\), called its branch set. Write \(E_B\) for all original edges incident to \(B\), and use the binary boundary map \(\partial\) on the original graph, giving the odd-degree vertex indicator. If a branch set is specified, every edge of \(E_B\) is forced. Write \(F=E_B\cup X\) with \(X\subseteq E\setminus E_B\). The precise remaining constraint is
\[
 \partial X=T_B:=\partial E_B+1_B
 \quad\text{over }\mathbb F_2.
 \tag{7}
\]
At a vertex in \(B\) the forced degree is three and the right side is zero. Outside \(B\), (7) makes the total degree even; since the original degree is three, that is exactly zero or two. This proves both directions of the fixed-branch characterization including infeasible boundary cases (a vertex outside \(B\) with all three forced incidences cannot satisfy it).

Equation (7) is an ordinary prescribed-boundary parity subgraph problem on the residual graph. A solution exists iff each residual connected component has even total prescribed boundary, including isolated vertices. A spanning forest then backfills one solution \(X_0\) exactly. All solutions are \(X_0\triangle C\), \(C\) ranging over the full binary cycle space of the residual graph, by linearity of \(\partial\).

The weighted sum over this entire branch fiber is a familiar even-subgraph weight sum. One form uses square roots \(\rho_r^2=a_2,\ \rho_m^2=b_2\) (allow complex), gives edges weight \(w=\rho_r\rho_m\) and branch factors \(a_3/\rho_r^3,\ b_3/\rho_m^3\). For fixed \(B\) the latter multiply to one common factor, and \(X_0\) turns each residual edge weight \(w\) to \(w^{-1}\) when that edge is in \(X_0\). Thus the remaining exact partition is the standard even-subgraph polynomial over the residual graph.

There is also a purely quadratic-extension formulation with no per-vertex square-root convention. Put \(q=a_2b_2\ne0\), and \(F_0=E_B\cup X_0\). For fixed branches the two degree sums imply
\[
 2r_2(F)+3|B\cap R|=|F|=2m_2(F)+3|B\cap V|,
\]
hence the change in either degree-two count from \(F_0\) is \((|F|-|F_0|)/2\). This is an integer. Consequently the fixed-branch contribution is exactly
\[
 W(F_0)\sum_{\substack{C\subseteq E\setminus E_B\\\partial C=0}}
 z^{\,|C\setminus X_0|-|C\cap X_0|},\qquad z^2=q.
 \tag{8}
\]
Every binary even subgraph in the bipartite residual graph has an even number of edges, so the exponent in (8) is even. Thus the result does not depend on the choice of root \(z\) and stays in the original coefficient field generated by the known moments. For rational message parameters all these quantities are exact algebraic numbers; the replay uses a centered-moment rational equivalent below.

For any weights \(z_e\) the residual even-subgraph sum itself has the standard exact zero-field Ising identity
\[
 \sum_{\partial C=0}\prod_{e\in C}z_e
 =2^{-|V_{\rm residual}|}\sum_{\sigma\in\{-1,1\}^{V_{\rm residual}}}
                         \prod_{ij\in E_{\rm residual}}(1+z_{ij}\sigma_i\sigma_j).
 \tag{9}
\]
Expand the right side and use cancellation of an odd spin power. In our case the weights are \(z,z^{-1}\) as appropriate, generally complex. Equation (9) neither invokes a nonnegative approximation nor a universal polynomial evaluation. It provides exact resummation for a measured branch bank using any applicable even-subgraph evaluator (for example small cycle rank or verified appropriate graph width). The planar/Pfaffian and surface Ising methods remain conditional on their own hypotheses. No universal small branch bank or small residual width is claimed.

## 4. Global complement resummation over bootstrap-closed sets and ordinary matching polynomials

A second exact grouping sums many branch choices in a different way. For a valid loop \(F\), let \(J=E\setminus F\) be its missing-edge subgraph. Cubicity and the allowed loop degrees imply
\[
 \deg_J(s)\in\{0,1,3\}\quad\text{for every vertex }s.
\]
Let \(D=\{s:\deg_J(s)=3\}=\{s:\deg_F(s)=0\}\). All edges incident to \(D\) are forced missing. Every vertex outside \(D\) must have at most one neighbor in \(D\), because two forced missing edges would require degree two (forbidden) or three (membership in \(D\)). Hence \(D\) is **closed under the two-neighbor bootstrap rule**
\[
 \forall s\notin D,\quad |N_H(s)\cap D|\le1.
 \tag{10}
\]
The graph is simple as a bipartite occurrence incidence graph under the properness assumption.

For any such closed \(D\), put \(L=N_H(D)\setminus D\) and \(I=V(H)\setminus(D\cup L)\). Vertices of \(L\) have exactly one forced missing neighbor and may have no other missing edges. Vertices of \(I\) have no forced missing edge, and are allowed degree zero or one in \(J\). Therefore **all** remaining missing edges form an ordinary matching of the induced graph \(H[I]\). Conversely, adding any such matching to the forced edges incident to \(D\) gives missing degrees three on \(D\), one on \(L\), zero or one on \(I\), and exactly this set \(D\). These statements give a disjoint, complete parametrization of all loop terms by a closed set and a matching.

Since \(a_3,b_3\ne0\) for \(\tau<1\), start from the full-edge loop, of weight \(a_3^N b_3^N\). A missing-degree-three vertex changes its original moment to one, a ratio \(1/a_3\) or \(1/b_3\); a missing-degree-one vertex changes it to the degree-two moment, ratio \(a_2/a_3\) or \(b_2/b_3\). Every selected missing matching edge in \(H[I]\) contributes one endpoint on each shore, hence the common signed edge activity
\[
 \lambda=\frac{a_2 b_2}{a_3 b_3}.
\]
Writing \(\mathcal M_G(\lambda)=\sum_{\text{matchings }M\text{ of }G}\lambda^{|M|}\), the exact global resummation is
\[
 \boxed{
 \frac{Z(\tau)}{Z_{\mathrm B}}
 =a_3^N b_3^N
 \sum_{D\ {\rm closed}}
 (a_3^{-1})^{|D\cap R|}(b_3^{-1})^{|D\cap V|}
 (a_2/a_3)^{|L\cap R|}(b_2/b_3)^{|L\cap V|}
 \mathcal M_{H[I]}(\lambda).}
 \tag{11}
\]
In particular \(\lambda<0\) and \(\lambda\to-1\) as \(\tau\to0\). At \(\tau=0\), use equality of the missing degree sums on the two shores:
\[
 3|D\cap R|+|L\cap R|=3|D\cap V|+|L\cap V|.
\]
The matching endpoint counts cancel from this equality. Simplifying (11) gives the entirely rational signed expression
\[
 \frac{Z(0)}{Z_{\mathrm B}}=
 2^{-N}\sum_{D\ {\rm closed}}
 (-1)^{|L\cap R|}4^{|D\cap R|}2^{-|D\cap V|}
 \mathcal M_{H[I]}(-1).
 \tag{12}
\]
This is an exact global matching-polynomial/closure identity rather than a branch-by-branch approximation. It does not convert the problem to one ordinary matching instance.

The equivalent active-set formulation takes \(S=V(H)\setminus D\). Condition (10) says that the induced graph \(H[S]\) has minimum degree at least two, allowing \(S=\varnothing\). Its degree-two vertices are \(L\), and its degree-three vertices are \(I\); the loop within \(S\) is all induced edges except a matching among the latter vertices. The minimal nonempty feasible active vertex sets (under inclusion) are precisely chordless cycle vertex sets: any finite minimum-degree-two graph contains a cycle, and the shortest such cycle is chordless; its induced vertex set is already feasible. Conversely a chordless cycle has no nonempty proper induced subset with minimum degree two. A general feasible active set need not be the union of its cycle vertex sets, because a bridge path between cyclic parts can have degree two at internal vertices; no representation by only disjoint chordless cycles is justified.

For a supplied or otherwise efficiently enumerable family of useful closed sets, (11) reduces each term to an ordinary signed matching polynomial. Its exact deletion recurrence is
\[
 \mathcal M_G(\lambda)=\mathcal M_{G-s}(\lambda)
       +\lambda\sum_{j\in N_G(s)}\mathcal M_{G-\{s,j\}}(\lambda),
 \quad \mathcal M_{\varnothing}=1.
\]
This distinguishes leaving \(s\) unmatched or matching it to its unique chosen neighbor. In particular paths, cycles, trees, or supplied small graph separators admit the usual efficient exact matching DPs. More generally one may sum exactly a measured family whose two-subproblem representations both fit a quasipolynomial bound. Neither the closure condition nor this recurrence is a generic counting algorithm; the signed activity near \(-1\) also lies outside a generic positive matching partition argument. Even a single-edge residual graph has \(\mathcal M(\lambda)=1+\lambda\), vanishing exactly at the zero-temperature limit.

## 5. Exponential exact support and explicit signed cancellation

Neither the branch family of (8) nor the closed sets of (11) become small merely by imposing high girth. This section gives uniform graph-theoretic counts, not algorithm lower bounds.

First find an induced matching \(J_0\) in the cubic incidence graph greedily. After choosing an edge, delete from eligibility all edges with endpoints in the closed neighborhoods of its two endpoints. The union has at most six vertices, each incident to at most three edges, so at most 18 edges are excluded. There are \(3N\) edges; an induced matching of size at least \(N/6\) results. Its disjoint chosen endpoints also have no edges between different pairs.

For each subset \(M\subseteq J_0\), the loop \(F=E\setminus M\) has degree two at the endpoints of \(M\) and degree three everywhere else. Its branch set is \(B=V(H)\setminus V(M)\); distinct subsets give distinct branch sets. For this fixed branch set, all edges incident to \(B\) are forced. Each endpoint of \(M\) has two such forced edges, and the residual graph consists exactly of the edges of \(M\), by inducedness. Their degree must be even at those endpoints, so the only residual selection is the empty one. Thus this branch fiber contains exactly one loop, with a nonzero weight for every \(\tau<1\). Even after exact branch-fiber resummation an exponential number, at least \(2^{N/6}\), of its coefficients are individually nonzero.

There is, however, strong structured cancellation across these particular branch fibers. The full loop has weight \(a_3^N b_3^N\), and deletion of each independent chosen edge changes its two endpoint moments by exactly the factor \(\lambda\). Consequently this whole independent family sums to
\[
 \sum_{M\subseteq J_0}W(E\setminus M)
       =a_3^N b_3^N (1+\lambda)^{|J_0|}.
 \tag{13}
\]
At \(\tau=0\) this is zero for nonempty \(J_0\), despite every summand being nonzero. This identity is one explicit exact cancellation mechanism, not a claim that all terms partition into equally tractable independent cubes.

For closed sets, greedily pack vertices of mutual distance at least three. Removing each radius-two ball deletes at most \(1+3+6=10\) vertices, so a packing of size at least \(2N/10=N/5\) exists. Every subset of these vertices satisfies (10), since no outside vertex can have two chosen neighbors. Thus there are at least \(2^{N/5}\) closed sets. Furthermore any subset is itself a fixed point of the two-neighbor closure, so generating the whole chosen packed set by closure from seeds necessarily uses every vertex of that set (the seed set must be contained in the result). A universal small generating-seed bound for all closed sets is false. This says nothing about a different algebraic resummation or a compressed implicit enumeration.

## 6. Fixed-gap soft partition consequence and limitations

For a fixed-gap source in the mixed objective, \(B(x)\ge\delta N\) for every row-mode tuple with some \(\delta>0\). At \(\tau=(\log N)^{-A}\) for fixed \(A>0\), equation (1) gives
\[
 Z(\tau)\le 3^N\tau^{\delta N}
        =\exp(-A\delta N\log\log N+O(N)).
\]
The explicit base in (3) is between two positive absolute constants uniformly for \(0\le\tau\le1\). Therefore \(Z/Z_{\mathrm B}=\exp(-\Omega(N\log\log N))\) on this NO side. In contrast the empty loop term in (6) is one. The absolute loop sum is at least one, and its cancellation ratio relative to the positive true loop sum is at least \(\exp(\Omega(N\log\log N))\). On the YES side \(Z(\tau)\ge1\); at the low temperature limit the base in (3) tends to \((4/3)2^{-2/3}<1\). Thus the normalized ratio on YES is at least exponentially large there.

This shows exactly why an absolute-weight/positive sampling approximation of the signed loop series without a way to control cancellation is not by itself a coarse-log partition algorithm. High girth removes short nonempty loops, but not this normalized cancellation. It does not imply impossibility of an analytic resummation, a different algorithm, or NP contained in quasipolynomial randomized time. Neither (8) nor (11) provides a uniform bound on the weighted importance of a mechanically enumerable subfamily at low temperature. The signed matching recurrence and the explicit cancellation cube (13) are intended as exact algebraic handles for pursuing that missing control.

## 7. Independent exact controls

For rational arithmetic in the replay, replace \(\psi(x)\) by the unnormalized centered value \(3x-1=\sqrt2\,\psi(x)\). Each selected-edge factor contributes \(1/2\), so a loop weight is exactly \(2^{-|F|}\) times the product of these integer/rational local moments. The row moments become \(1,-1,2\) for degrees zero,two,three; material moments become \(1,9p_2-1,2-27\tau u^2/Z_m\). The activity in (11) is exactly minus the ratio of the latter two nonzero-degree moments. At \(\tau=0\) both equal two. The replay uses literal integer common denominators and rational simplification, not floating evaluation.

Three fixed short-girth cubic incidence banks are used: the \(3+3\) complete bipartite graph (three row scopes equal as indexed rows, only an aggregate control), six cyclic triples \((i,i+1,i+2)\) modulo six (YES), and six cyclic triples \((i,i+1,i+3)\) (NO). For each use \(\tau=0,5/54,11/36,1\); the positive rational cavity roots for the latter three are \(3/4,2/3,1/2\). At zero, its normalization is rational for these \(N\) divisible by three. Direct enumeration of all row modes gives the exact polynomial partition; exhaustive edge subsets give the loop series; independent exact binary elimination checks all branch boundaries and enumerates their full affine cycle fibers; and independent enumeration of closed sets and ordinary residual matchings checks the other resummation. Every weight sum agrees exactly. The three graph banks have 50, 2,250 and 2,250 valid loop subsets respectively; across four parameters there are 18,200 exact loop/backfill checks in each resummation. Their numbers of feasible branch sets are 26, 966 and 999, and closed sets 17, 157 and 148. Fixed induced-cube controls have one, two and three disjoint induced edges respectively; the exact factor formula is checked and gives zero at zero temperature. The last six-row bank has \(Z(0)=0\) while all its 2,250 loop terms at that temperature are nonzero, an explicit signed cancellation.

These are finite analytic controls, not sampled raw stock or high-girth instances. The graph closure/induced packing bounds, loop derivation, and fixed-gap cancellation inequality are proved independently at arbitrary allowed size.
