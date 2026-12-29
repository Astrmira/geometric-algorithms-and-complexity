# C1/C3: endpoint-only rank localization, mass conservation on four rank paths, and real multilevel depth-share obstructions

## Summary of the advance and remaining gap

This refines the preceding near-rich rank-slab localization. The earlier robust ordered-packing approach removed ambiguous rows pairwise and required a diffuse condition on **all** rank rows and columns. We can remove that requirement: order a weak chain of rank-grid cells by row, then by ordinate rank within that row. Because the original monotone boundary graphs are increasing, their private marks on opposite sides of any boundary crossing are separated in **both** coordinates. This new order gives bounded private alternations without ambiguous-row deletions.

Consequently the only obstruction to a fixed coarse-rank chain grouping is **the query's own partial endpoint slabs**, not heavy interior rows. Either the query's marks are covered by one inexpensive chain group, or substantial mark weight lies in one of its own at most four endpoint slabs. On recursive rank refinement those slabs follow only the four fixed endpoint paths of that query. This substantially tightens the structural problem whose resolution could yield an integrated saving.

The note also quantifies the remaining depth/quality loss. Interior mark mass can be distributed roughly uniformly over a growing number of first-complete levels, even for a literal cylinder ball with disjoint score intervals and true near-cancellation hits. This is demonstrated for one endpoint path and for **two opposite coordinate endpoint paths** by exact rational constructions. Hence one cannot simply choose a single first-complete level with a constant fraction of the heavy depth. A proof must group the marks jointly along their endpoint paths, or find a different contained witness or representation. The controls do not establish that those particular true ball traces have no alternative far-rich witness; they are honest obstructions to a level-selection shortcut on an actual separated witness.

We retain the same scope as the preceding fixed-rank localization: the general C1/C3 near integral problem is not closed.

## 1. A stronger ordered grouping on monotone cell chains

Fix a rank grid with \(q\) consecutive nearly equal rank blocks in either coordinate, using the original strict-inversion-preserving tie conventions, and fix one of the four coordinate reflections. As in the previous theorem, split a separable test into boundedly many monotonicity products. Pay for fully accepted rectangular sections with rectangle nets. On a retained nontrivial component the angular ordinate boundary is a continuous **strictly increasing** bounded-degree algebraic graph \(Y=F(X)\), with membership \(Y<F(X)\) inside its actual coordinate interval product. Here we have reflected axes so the axial summand decreases and the angular one increases. Roots or constant intervals may be separated as before. The argument below also works for nondecreasing branches, with the same weak dominance order and finite tie conventions.

A genuinely near-rich trace \(H\) of depth \(n\in[r,2r)\) has, on any such component of \(m\) labels, at most \(\delta n m\le4\delta r^2\) inversions, by the score-overlap theorem. Suppose this component supplies \(m\ge\gamma_b r\) true hits. Call its grid cell dense if it contains at least \(\theta r\) such marks, \(\theta=\gamma_b/(100q^2)\). The nondense cells contain fewer than \(\gamma_b r/100\) marks. For \(\delta<\theta^2/8\), two dense cells cannot be strictly incomparable: their cross pairs would have at least \(\theta^2r^2\) strict inversions. Hence all dense cells form a fixed weak cell chain \(C_1,\ldots,C_L\), with nondecreasing row and column indices. As already counted, there are at most \(\exp(O(q\ln(2q)))\) possible chains, each of length at most \(2q-1\). Each label may belong to at most that many groups. No assumption within a dense cell about the order of its marks is needed.

Order the labels of a chain group by
\[
              (\text{row rank block},\ \text{ordinate rank}),
              \tag{1}
\]
with the same tie-resolved angular order as in the rank grid. This is a fixed order for the group, independent of any query. In particular its cell order is precisely the weak chain order, even when many chain cells share an axial rank row. It is also a linear extension of coordinatewise dominance: if both coordinates of one label are strictly less than those of another, either its axial rank row is earlier, or those rows agree and its ordinate rank is earlier. For ties use the prescribed complete label ranks.

For a query component, call a grid cell complete if the cell's whole axial rank block and whole angular rank block both lie in the respective coordinate intervals of that component. The complete cells of any fixed chain form a contiguous interval of its cell order; this follows because row indices and column indices are both nondecreasing and the allowed complete row/column blocks each form an index interval. Retain for marking only the labels in the chain's complete cells.

Consider now two such marked queries in the same group. Outside the common interval of their complete cells, only the earlier-domain or later-domain query has marks, in at most the prefix and suffix segments of the group order (if the intervals are disjoint they are separated). Within the common interval both actual component domains contain all the marks being compared. A private mark of query 1 requires
\[
                             F_2(X)\le Y<F_1(X),
              \tag{2}
\]
whereas a private mark of query 2 requires the reverse inequality. We compare to the other's full original query, so a mark missing only from its marking set is not private. In the common component domains (2) is a necessary condition for private status regardless.

The two continuous bounded-degree algebraic boundary branches can change their order only a bounded number of times on their common axial interval. The new observation is that the associated private-mark blocks are separated in **both coordinate orders**. Let \(x_0\) be a crossing at which the type of private mark can change, and write \(y_0=F_1(x_0)=F_2(x_0)\). By strict increase:
\[
 \begin{array}{ll}
 X<x_0 &\Longrightarrow F_1(X),F_2(X)<y_0,\\
 X>x_0 &\Longrightarrow F_1(X),F_2(X)>y_0 .
 \end{array}
\]
By (2), any common-domain private mark before the crossing has \(Y<y_0\), and any after it has \(Y>y_0\). Thus every private mark before is lower in *both* coordinates than every private mark after (in particular the claim applies across two different query marks). The order (1), being dominance-respecting, cannot interleave these private blocks. Multiple crossings have monotonically ordered crossing heights. If branches coincide on an interval there are no private marks on it; endpoints of coincidence where types can change obey the same comparison. At an exact crossing there is no private mark between equal thresholds. The standard bounded algebraic crossing estimate, after separating common factors, gives a format-dependent bound on the number of these transitions.

Therefore the ordinary ordered alternation hypothesis holds on (1) **without any pair-dependent deletion**, including chain cells within the same rank row. The prefix and suffix outside the common complete-cell interval add only a bounded number of private type changes. If the graph directions are made increasing by reflecting both coordinates first, the rank grid and order (1) are defined in those reflected coordinates. Repeated coordinate values and label multiplicities are covered by the complete ranks and by the strict inequalities in (2).

The earlier global-\(X\)-ordered proof required deletion of rows straddling the common cell-domain boundary. Order (1) makes that deletion unnecessary. An exact replay of the earlier affine chain controls below directly checks this gain.

## 2. Endpoint-only localization

For a coordinate interval of one query, at most two rank blocks partly intersect it: the blocks containing its two endpoints in complete label ranks. This remains true when a tied coordinate is split across multiple rank blocks, because membership in a coordinate interval is contiguous in either complete label rank order. The other rank blocks are wholly inside or outside it. Thus a mark in the component but in an incomplete product-grid cell belongs to at most four **own endpoint slabs** (two axial, two angular). These are query-selected members of the fixed row/column slab family, not arbitrary internally heavy rows.

If the total marked weight in these partial slabs is at least \(\gamma_b r/4\), one of the four actual endpoint slabs contains at least \(\gamma_b r/16\) true marks, and we classify this query as endpoint-localized. Otherwise discard those partial-slab marks, as well as the earlier light-cell marks. There remain at least \(\gamma_b r/2\) true marks in one fixed chain group, all in complete cells, to which Section 1 applies. No hypothesis is needed on the number of marks in any *interior* rank row or column. In particular the whole interior mark weight may be heavily concentrated inside a row, and the private comparison still holds.

Take maximal representative original traces with intersection \(<c_b r\) in each chain group and reflection. The ordinary ordered packing lemma from `11-precision.tex`, with the constant crossing/alternation count just proved, bounds their number by
\[
                    O_b((W/r)(\ln(2N))^{O_b(1)})
\]
for group occurrence mass \(W\). Summing over chain groups yields \(O_b(R\exp(O(q\ln q))(\ln N)^{O_b(1)})\) representatives. The same global random-round and constant-size repair argument gives a net of size \(O_b(R[1+\ln\ln(3N)+q\ln(2q)])\) for all these interior-heavy queries. It covers any heavy query with a bounded-format monotonicity component to which this case applies. Full/empty sections already separated into elementary rectangles are covered by the usual cheap rectangle bound.

Consequently the previous near-rich local recurrence is sharpened:
\[
 \tau_{\rm near,band}(P)
 \le O_b(R[1+\ln\ln(3N)+q\ln(2q)])
   +\sum_{S\in\mathcal S_q}\tau_{\lceil\gamma_b r/16\rceil}(P|S),
                                                               \tag{3}
\]
where every witness not in the first inexpensive class is localized in one of its **own** product-domain endpoint slabs, which happen to be members of the same at most \(8q\) fixed rank slab list. The earlier arbitrary heavy-interior-row residual is not necessary. There is still no global near-boundary integrated inference from (3) alone. The same far-integral plus harmonic-mass localization consequence of the preceding theorem applies, now with the stronger endpoint interpretation.

## 3. Four endpoint paths instead of arbitrary branching

Fix a balanced \(q\)-ary rank hierarchy on each coordinate order. Refine the product-grid decomposition of one fixed query component domain \(I\times J\); a label is resolved once both of its containing rank blocks are wholly inside the corresponding intervals. The unresolved labels of a fixed query after refinement level \(j\) lie among at most four blocks: the blocks containing the two axial and the two angular rank endpoints, if partial. Each endpoint follows one nested rank-tree path as \(j\) increases. No new arbitrary branches of unresolved labels are created away from these paths.

If the query has \(m\) marked labels, write \(m_j\) for the number first becoming interior at level \(j\), and \(u_j\) for the number still unresolved after level \(j\). Then
\[
       \boxed{\displaystyle \sum_j m_j=m,\qquad
         u_j=\sum_{k>j}m_k\le4\lceil N/q^j\rceil.}       \tag{4}
\]
All complete membership ranks include entire tied coordinate blocks; at singleton depth the remaining labels are resolved. Thus after about \(\log_q(N/(\epsilon r))\) levels at most \(O(\epsilon r)\) original marks remain unresolved. For a fixed stock and a fixed reflection, each label is in only one row block and one column block per level, so storing the endpoint-block hierarchy has total occurrence \(O(ND)\) over \(D\) levels, not an inevitable \(N\,8^D\). The hard issue is how to **group marks resolved at different levels in one query** while retaining their full depth and bounded private alternation. Simply applying one isolated grouping at each level and selecting a heavy level loses a factor equal to the number of such levels.

A useful algebraic description of the quality loss in the naive local recurrence is the following. If
\[
       F(P,r)=r\tau_r(P)/N,\qquad
       \mu_S=|P|S|/N,
\]
the local term in (3) scales as
\[
                  \frac1{\epsilon}\sum_S
                    \mu_S F(P|S,\epsilon r)
\]
up to ceilings, where the slab mass sum can be as large as eight. Iterating it naively incurs both a depth-share factor \(\epsilon^{-j}\) and a copied mass factor at as many levels. Even when the local inverse fraction decreases as \(R/(q\epsilon)^j\), this inequality by itself remains compatible with \(F=\Theta(\ln R)\); it cannot prove a strict integrated saving. Knowing the true endpoint-path mass accounting (4) avoids describing the geometry as arbitrary branching, but does not fix the lost-depth issue.

One can also express the cost of independently allocating threshold shares \(r_j\) to fixed level groups of total masses \(N_j\): minimizing \(\sum_j N_j/r_j\) subject to \(\sum_j r_j\le c r\) gives \((\sum_j\sqrt{N_j})^2/(cr)\). If every one of \(D\) levels has stock occurrence mass of order \(N\), this generic allocation costs \(O(RD^2)\) instead of a sublogarithmic multiple of \(R\). Joint ordered packing across the levels, not merely the occurrence count or the numerical bound (4), is required. The next section proves that an attempted constant-fraction single-level assignment is false for real geometry, even with extremely small score overlap.

## 4. Physical one-endpoint and two-endpoint distributions over many levels

### One endpoint: a true ball trace with uniformly distributed first-complete depths

Take a binary rank tree with \(N=2^L\) distinct axial ranks and query prefix length \(M\) with alternating one and zero binary digits, starting at the largest bit. Its canonical decomposition into maximal complete dyadic blocks contains blocks of sizes \(2^{L-1},2^{L-3},\ldots\). Choose any integer \(B\ge1\) and select exactly \(B\) labels spread inside each such block of size at least \(B\). If \(B\asymp N^\alpha/L\) for fixed \(0<\alpha<1\), their number is \(r=B D=\Theta(N^\alpha)\), where \(D=\Theta((1-\alpha)L)\) is the number of used complete depths. Each of these \(D\) distinct depths receives exactly \(B\) marks. Indeed the smallest level of the dyadic tree at which a selected label's block is entirely inside the query prefix is exactly that block's canonical depth. Thus
\[
              \max_j m_j/r=1/D=\Theta(1/\ln N).            \tag{5}
\]
This already refutes a combinatorial selection rule asserting that one level of (4) must carry a constant fraction of the original depth.

The configuration can be made an actual near-boundary trace on a unit circular cylinder. Put \(x_i=(i+1)/(N+1)\) for all axial ranks \(0\le i<N\), and set \(A=(M+1/2)/(N+1)\), so \(x_i<A\) exactly on the chosen prefix. Use
\[
             f(x)=x^2-2Ax,\qquad
             g(Y)=4Y/(1+Y^2).
\]
The actual center \((A,0,-1)\) and squared radius \(2+A^2\), for points \((x,V(Y))\) on the cylinder, give power exactly \(f(x)+g(Y)\). On axial prefix \(f\) is strictly decreasing and on \(0\le Y<1\), \(g\) is strictly increasing. At every selected label choose a rational \(Y>0\) with \(g(Y)\) arbitrarily close to, and below, \(-f(x)\), with residual length comparable to \(\mu=(N+1)^{-5}\); rational bisection in \([0,1/2]\) suffices by the strictly monotone angular score. At every unselected label choose \(Y=3/4\), which always misses the ball: \(g(3/4)>1\) and \(-f(x)\le A^2<1\). Thus the selected labels are exactly the true hits, all lie on the prefix monotonicity product, and their designated depth distribution is realized by the physical query. The angular monotonicity domain is fixed in this witness, so it has no second endpoint refinement in this example.

The axial scores \(-f(x_i)\) on the prefix strictly increase, with successive separation at least \(2/(N+1)^2\) near its last ranks. The residual score intervals of the selected labels, even expanded by the fixed small constant factor of the score-overlap lemma, are therefore strictly disjoint. Their overlap depth is one. Their original representation is genuinely close to the boundary: with angular factor \(4Y/(1+Y^2)\), the actual axial magnitude and \(4Y\) are within a fixed constant factor at every hit. They are not the far interior marks of the known interval-switch lower example.

The near mark mass loss at each level is precisely \(B\); if one follows the endpoint path, unresolved mark mass decreases by \(B\) at these levels and stays constant between them. Hence this is a genuine **mass conservation example** when following the endpoint, but a logarithmic depth-share loss when one insists on a single interior level. It specifically shows why (4) must be used with a joint path grouping, not merely a one-level pigeonhole argument.

### Two opposite endpoint paths: a true trace spread along anti-diagonal depth pairs

A related construction shows that both coordinate endpoints can impose coupled depth spreads on the same physical witness. Let \(N=2^L\) with \(L\) even. Let \(M\) be the prefix length with alternating binary digits starting at bit \(L-2\) (so \(M\) is about \(N/3\)), and let \(S\) be the suffix length with alternating bits starting at bit \(L-1\) (so \(S\) is about \(2N/3\)). The prefix of axial ranks \([0,M)\) has canonical complete blocks of sizes decreasing with rank; the suffix of angular ranks \([N-S,N)\) has those sizes increasing with rank, with its largest final block of size \(N/2\).

Choose \(B\) hits in each of \(D\) qualifying axial prefix blocks in their rank order and \(B\) positions in each of \(D\) qualifying angular suffix blocks in their rank order, omitting the largest final angular block. Pair the chosen axial ranks with their chosen angular ranks in increasing order. Here \(D\) is the minimum of the available counts; for \(B\asymp N^\alpha/L\) it is again \(\Theta((1-\alpha)L)\). As the selected paired blocks progress, the axial first-complete depths strictly increase, and the angular first-complete depths strictly decrease. Each depth pair occurs \(B\) times. Each joint level defined by the maximum of the two first-complete depths occurs at most \(2B\) times: both depth lists are strictly monotone in opposite directions. Thus both the single-pair share and the joint-level share tend to zero as \(\Theta(1/L)\). This is the opposite-direction depth staircase that an eventual product-endpoint grouping must be able to combine.

For an actual cylinder-ball witness, put \(A=1/2,\ s=1/4\) and
\[
                    f(x)=x^2-x,\qquad
                    g(Y)=4(Y-s)/(1+Y^2).
\]
For the first \(M\) axial ranks choose \(x_i=(i+1)/(2(M+1))\); the remaining labels have distinct \(x_i\ge10\), so they miss the ball irrespective of any \(Y\in[0,1]\). The center \((A,1/4,-1)\) with squared radius \(1+A^2+(1/4)^2+1+1/2\) gives this exact separated power on the circle cylinder. On the first \(M\) ranks \(f\) decreases; on the angular suffix \(Y>s\), \(g\) increases. For the designated hits choose rational ordinates by monotone bisection so \(g(Y)\) is just below \(-f(x)\), with tiny residual \(\mu=(M+1)^{-5}\). They increase strictly in the selected axial order and can be placed at their prescribed angular rank positions.

All prefix dummies are assigned to the highest \(M-r\) angular ranks of the unused largest final angular block, with ordinates \(Y\ge3/4\), so they miss. All other angular ranks, including the ranks \(<N-S\) with \(Y<s\) and unused ranks between the selected hits, are filled by the outside axial dummies \(x\ge10\); they are always strict misses. Fill those angular ordinate gaps by strict rational interpolation between the hit ordinates and a root anchor at \(s\) between the intended prefix and suffix ranks. Thus the **actual** query component has axial prefix \(X<A\) and angular suffix \(Y>s\) at exactly the prescribed rank cutoffs, the selected labels are exactly its hits, and their canonical depth pairs follow the anti-diagonal staircase above. The hit score intervals are again disjoint, even after constant expansion, since the smallest separation of their increasing axial scores is quadratic in the axial grid spacing while the chosen residual is much smaller.

These are actual polynomial-sum ball witnesses to the failure of a single-level constant-depth rule, not counterexamples to the final integrated conjecture. In particular we have not proved that these displayed traces have no different far-rich witness, so a method using witness re-optimization could still bypass these particular representations. The examples certify the precise mass-spread difficulty of the natural rank refinement, even when one displayed witness has the strongest conceivable score-interval disjointness.

## 5. Independent exact replay and limits

* `dominance_order_replay.js` is the previous rank-cell fixture with the stronger order (1). All 2,850 actual clipped-query pairs satisfy the private-alternation bound **without any pair-dependent deletion**. The maximum before deletion is now three switches, matching the affine crossing plus possible domain-end segments; in the old global-\(X\) order it reached thirteen. There are 2,926 tie-order pair checks, 31,090 true common-cell domain/private comparisons, and the prior artificial deletion experiment is retained only for comparison (the untrimmed order already passes). This is a direct nonvacuous check of the ordering improvement.

* `one_endpoint_replay.js` constructs the exact prefix examples at \(N=128,512,2048,8192\). It verifies 10,880 literal three-coordinate Euclidean powers and exact labels, 134 actual near marks and their first-complete depths, and 130 consecutive expanded score-interval disjointness checks. The selected levels per stock are 3,4,4,5, with maximal single-level shares \(1/3,1/4,1/4,1/5\); the asymptotic distribution (5) is from the formula, not an empirical trend estimate. The full original marks remain along one endpoint path and their remaining-mass profiles are printed.

* `two_endpoint_replay.js` tests opposite endpoint paths at \(N=256,1024,4096\). It checks 5,376 literal three-coordinate powers, exact trace membership and strict angular ranks, 50 near marks with precisely prescribed axial, angular and joint canonical depths, 47 consecutive expanded interval disjointness checks, and 3,585 outside-prefix labels verified to miss. Typical depth pairs in the largest fixture are \((2,9),(4,7),(6,5),(8,3)\), eight marks each; joint levels \(6,7,8,9\) each receive eight. This is a genuine physical anti-diagonal endpoint-depth staircase.

All controls run on integer or normalized rational BigInt arithmetic and select actual label sets; no floating estimates are used. The improved chain-group ordering and endpoint mass account are proven above. The recurrence challenge is now sharper: one needs a grouping for simultaneously resolved interior marks across the four endpoint paths (in particular two opposite axis paths), or another safe witness representation, rather than applying (3) independently at many scales. There is no near-integral or free C1/C3 closure claimed here.

