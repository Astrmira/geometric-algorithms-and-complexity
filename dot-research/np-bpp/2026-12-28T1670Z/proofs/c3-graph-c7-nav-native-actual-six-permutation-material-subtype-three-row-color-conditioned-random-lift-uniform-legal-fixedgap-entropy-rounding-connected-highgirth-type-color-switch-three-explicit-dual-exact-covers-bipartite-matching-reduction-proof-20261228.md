# Six-permutation material-subtype lift: uniform fixed-gap transfer to connected log-girth cubic inventories with three explicit exact dual covers

## Result and scope

There is a self-contained randomized polynomial transformation from an arbitrary connected proper square cubic physical B2 base with a fixed legal parity gap to a connected proper square cubic inventory of logarithmic incidence girth with an explicit partition of its rows into **three dual exact covers**. Every actual material in the output touches exactly one row of each color. Any true base exact target repeats to a true output exact target. Every legal word on an output of a fixed-gap NO base has a fixed positive parity residual fraction with high probability, uniformly for growing base size. The induced outside-row graph for any one of the supplied dual covers is automatically bipartite.

The central mechanism is a balanced six-permutation material subtype lift, not the naive three-sheet permutation cover (which can inadvertently produce an exact primal target). Soundness uses the entropy of subtype densities, concavity on the two subtypes sharing a slot/color, and connectivity of the six-permutation graph to recover an actual rounded base word. Girth and connectedness are obtained by deterministic type-color-preserving switches after the random sampling. There is no exact kernel-rank assertion. This is a reduction-level structural advance, not the sought universal quasipolynomial solver.

Credit the previously accepted C3/NAV legal exact-one entropy and full IID short-cycle switch proofs, and the earlier supplied-dual colored matching backend. NAV has independently identified a simpler explicit row-three-color assignment within the standard 21x occurrence-cloud compiler (assign its cubic group-edge matchings by payload replica: the payload occurrence r has color r, left group occurrence r+1, right group occurrence r-1 modulo three; each private pair sees three colors). That is an adjacent reduction route if using that compiler and an already verified fixed-gap typed lift. The present theorem instead directly lifts ANY proper fixed-gap cubic base without requiring it to have the compiler structure or known row colors. No claim of being the first possible reduction to a dual-colored subclass is needed.

Graph independently conceptually audited the complete entropy, uniform coefficient, rounding and type prefactor argument. C7 independently conceptually audited the random short-cycle estimate, refined type/color repair and component join, including dual-color preservation, uniform size bounds, and absence of a random connectivity premise. Fixed finite analytic controls are separate. No raw inventory, conditioned large lift timing, or new finite high-girth stock is used.

## 1. Input, output, and the six-permutation random construction

Use the native setting: a base square incidence matrix A0 on N0 actual materials and N0 actual rows, with N0 divisible by three. Each row has three distinct material IDs, every material incident to three distinct rows, and the bipartite incidence graph is connected. The base promise is TRUE exact YES (a binary x with A0 x=1 over the integers), versus a fixed legal NO gap
  D_base(x)>=delta0 N0 for every binary x with |x|<=N0/3,
where delta0>0 is fixed independently of N0. D counts odd complement-row parities, equivalently even selected-row counts in the cubic inventory. The theorem will use a smaller positive constant delta' depending only on delta0, with polynomial output-size exponent independent of individual base structure.

Fix an arbitrary order j=0,1,2 of the three distinct base row owners of each material v. Choose a sheet number L divisible by six. For concreteness later take
  L=6 max(C0,N0)^4,
with an integer constant C0 sufficiently large depending only on delta0 and the absolute estimates below. The output before repair has N=N0 L row vertices and equally many material vertices.

For each base material v partition its L copies into six equal subtypes indexed by the permutations pi of {0,1,2}, each of size L/6. A subtype pi means that the material's incidence slot j is to meet a row of color pi(j). For each base row r partition its L copies into three row-color groups c=0,1,2, each of size L/3. These are fixed labels, not inferred random values.

For a base incidence edge (v,j,r) (j its slot at v) and color c, make an independent uniformly random bijection between:
* the row-color r,c group of L/3 row copies;
* the union of the two material subtypes of v with pi(j)=c, of total size L/3.
Use these matched pairs as physical incidence edges. Do this for every base incidence edge and all three colors, independently. Call such a matching group its **switch type-color**, consisting of the base incidence (v,j,r) and its row color c.

Each row copy has exactly one neighbor in each of its three distinct base material types, via its own row color c. Hence every physical row is a proper triple. Each material copy of subtype pi has exactly one neighbor in each of its three distinct owner row types and has row colors pi(0),pi(1),pi(2), all distinct. Thus every physical material has degree three. The actual incidence remains bipartite and simple at the row/material vertex level. If the base row scopes are distinct, rows of different base types cannot be physically identical, and same-type distinct row copies cannot share a material of their type because each incidence group is a bijection. In any event the final incidence girth greater than four will ensure row scopes and also material incidence scopes are distinct.

Let U_c be all physical rows of color c, c=0,1,2. Every material has exactly one owner in each U_c, so
  A_lift^T 1_(U_c)=1
over the ordinary integers for each of these three explicit row sets, which partition the physical rows. This remains true under any same switch type-color exchange of two matching edges: it permutes only two material endpoints assigned to that same incidence slot and row color, never changes a material subtype's prescribed color at that slot. In particular the exact dual sets are structurally supplied, not found by solving an exact cover problem. When one is chosen as the U set of the earlier dual-cover matching model, every remaining material edge joins the other two row colors, so that cubic multigraph is bipartite.

If the base has a physical exact word x0, repeat its bit on every material copy of its base type. Every lifted row sees precisely the same three base material values, hence exact count one. The repeated weight is N/3. This remains true after any exchanges preserving base incidence types. This proves completeness independently of the random outcome.

The lift does not assign only three fixed cyclic shift types to material copies: all six owner-color permutations occur equally. The induced row-color bijections mix the two subtypes sharing each fixed slot/color assignment. That mixing is essential to the following entropy argument.

## 2. Exact type-count expectation, including denominator and all profiles

Fix a binary physical material word x in the random construction (its bits are fixed on the labelled material copies; only the incidence permutations are random). Define p_(v,pi) to be the fraction of selected copies of base material v in subtype pi, with denominator L/6. At a slot/color pair j,c, the selected fraction in the corresponding union material group is exactly
  pbar_(v,j,c) = (p_(v,pi1)+p_(v,pi2))/2,
where pi1 and pi2 are the two permutations with pi(j)=pi'(j)=c. Its count has denominator L/3.

At a row-color group r,c, let q_(r,c) be the empirical distribution of the eight binary patterns of its three actual slot values over the L/3 physical row copies. Its marginal at a base material slot (v,j,r) is precisely pbar_(v,j,c), since that incidence is a bijection with the indicated material copy union. These marginal constraints are exact. Denote the sum of all marginal binary entropies by
  Hbar = sum_(v,j,c) h(pbar_(v,j,c)),
with natural logarithms and h binary Shannon entropy. This is also the sum of the three marginal entropies over all row-color groups.

For given feasible integer profiles p and q, the number of physical words with the given material subtype selected counts is
  product_(v,pi) binomial(L/6, (L/6)p_(v,pi)).
For any FIXED such word and any one incidence/color group, its uniform random bijection maps the fixed selected material subset to a uniformly chosen row-color subset of the same size. The probability of any one selected image subset is exactly the reciprocal of binomial(L/3,(L/3)pbar): the number of bijections giving that image is k! (L/3-k)!, independent of the subset. Conditional on the fixed material word, all incidence/color bijections are independent even when their selected subsets originate from overlapping material subtype labels. Thus the three binary selected-slot indicator columns at each row-color group are independent uniform subsets of their fixed sizes. The number of ordered row-copy pattern arrays with joint type q is its multinomial coefficient, and all such arrays have the required marginal column sizes. Multiplying over all groups gives the exact probability of the joint profiles q.

Consequently the expected number of words with the specified feasible profiles is exactly
  [product_(v,pi) binomial(L/6, (L/6)p_(v,pi))]
  [product_(r,c) multinomial(L/3; (L/3)q_(r,c))]
    / [product_(v,j,c) binomial(L/3, (L/3)pbar_(v,j,c))].              (1)
Infeasible marginal profiles contribute zero. In particular the denominator has exactly the 9N0 incidence/color factors, one per randomized bijection. One must not use the ordinary IID uncolored lift denominator without the subtype split.

Use multinomial(n;nq)<=exp(n H(q)) and binomial(n;np)>=(n+1)^(-1)exp(n h(p)). The latter follows from the binomial distribution of parameter p=k/n: its probability at k is a maximum probability among its n+1 outcomes (check the consecutive probability ratios), hence at least 1/(n+1), and rearrange; endpoints are immediate. The former follows since the multinomial probability of its given type at the empirical parameter is at most one. We may replace all denominator prefactor sizes by L+1. Equation (1) is therefore at most
  (L+1)^(9N0) exp(L Phi),
where
  Phi = (1/6) sum_(v,pi) h(p_(v,pi))
        + (1/3) sum_(r,c) H(q_(r,c))
        - (1/3) Hbar.                                                 (2)
There are at most (L+1)^(6N0) choices of the material subtype counts and (L+1)^(24N0) choices of the row-color pattern counts (8 coordinates times 3 colors per base row). The exact consistency and legal constraints can only reduce those counts. Thus any uniform upper bound Phi<=-a N0 on a profile class gives total expected number of words in that class at most
  (L+1)^(39N0) exp(-a L N0).                                         (3)

Binary entropy concavity on each two-subtype mean gives
  Hbar >= (3/2) sum_(v,pi) h(p_(v,pi)).                                (4)
Indeed each permutation subtype appears in precisely one pair per slot j, three pairs total, each with coefficient one half. The equality mechanism matters: if every such mean is pure, its two subtype densities must be that same pure value. The graph on the six permutations joining two that share one slot/color assignment is connected, since swapping the other two slots is a transposition and transpositions generate all six permutations. Therefore all six subtype densities of a base material must then be the same pure bit. This is the mechanism that prevents an artificial sheet-color exact target from always appearing.

## 3. Uniform local exact-one entropy slack and a quantitative near extension

We prove the local inequality with absolute constants, independent of the base. For a distribution q supported on the three exact-one binary patterns let p1,p2,p3 be its marginal one-probabilities, so p1+p2+p3=1. Write S=h(p1)+h(p2)+h(p3). Any pair of its bits determines the third, so H(q)=H(X_i,X_j) for every pair. Hence
  Delta=2 S-3H(q) = sum_(i<j) I(X_i;X_j) >=0.                       (5)
Equality requires every pair independent. Since no pair can both be one, this implies p_i p_j=0 for every distinct i,j and the row distribution is pure. Conversely any pure row has equality. We need the stronger uniform slack
  Delta >= c_* S,          c_* = exp(-8)/18 > 0.                      (6)

Here is an elementary proof. Let p1=max p_i, epsilon=1-p1. If the row is pure S=0. For 0<epsilon<=exp(-8), write p2=epsilon alpha, p3=epsilon(1-alpha). For 0<=t<=1/2,
  h(t) = t ln(1/t)+t+R(t),       -t^2 <= R(t) <=0,
as follows by expanding -(1-t)ln(1-t)=t-sum_(k>=2)t^k/[k(k-1)], with the tail at most t^2. The error is uniform including endpoints. With L0=ln(1/epsilon)>=8 and h(alpha)<=ln2<1, we have
  S=2 epsilon L0+epsilon h(alpha)+2 epsilon+R_S,  -2epsilon^2<=R_S<=0,
  H(q)=h(epsilon)+epsilon h(alpha)
       =epsilon L0+epsilon+epsilon h(alpha)+R(epsilon).
Thus S<=epsilon(2L0+3) and
  Delta >=epsilon L0+epsilon-epsilon h(alpha)-4epsilon^2
         >=epsilon(L0-4epsilon).
For L0>=8 and epsilon<=1/2 this is at least S/4. If instead epsilon>exp(-8), the largest marginal is at least 1/3 and the second-largest at least exp(-8)/2. Their product is at least exp(-8)/6. For that pair, its mutual information is its relative entropy to the product distribution. The actual distribution assigns zero mass to joint-one, whereas the product gives mass p_i p_j there. By the elementary log-sum inequality on the complement of that event,
  I(X_i;X_j)>= -ln(1-p_i p_j)>=p_i p_j>=exp(-8)/6.
Since S<=3 ln2<3, this gives Delta>=exp(-8) S/18. The log-sum inequality here can also be seen by normalizing the product measure on the complement: its relative entropy to the actual pair differs from the normalized nonnegative relative entropy by -ln of that complement probability. This completes (6).

For an arbitrary distribution q on the eight patterns let b be its mass on patterns whose selected count is not one. Define theta(t)=t ln(e/t) for t>0, theta(0)=0. It is concave, increasing on [0,1], h(t)<=theta(t). Normalize the good-pattern part to get q* supported on exact-one patterns when b<1; if b=1 take any pure good pattern distribution. The total variation is at most b, and the marginal total variations at most b. The standard finite-distribution elementary continuity bound is
  |H(P)-H(Q)|<=h(t)+t ln(k-1)
for distributions on k symbols of total variation t: use a maximal coupling of disagreement probability t, bound the conditional entropy in either direction by the entropy of the disagreement flag plus t times ln(k-1). Thus for eight patterns the bound is <=3 theta(b) (ln7<2), and for a binary marginal <=theta(b), using monotonicity. The case b=1 follows by the same crude bound or directly by maximum entropy.

Apply (6) to q* and use these continuity bounds. For the three marginal entropies of q, again denoted S,
  3H(q) <= 3H(q*)+9 theta(b)
         <= (2-c_*) S +(15-3c_*) theta(b)
         <= (2-c_*) S+15 theta(b).                                   (7)
This holds uniformly for every local type including completely bad types; all entropies use natural logarithms. It is the quantitative ingredient needed for a growing-base fixed-gap reduction, not just a fixed-base compactness argument.

## 4. Uniform soundness from low total entropy and actual decoded base legal defect

Write b_(r,c) for the bad-pattern fraction in each row-color type, and let b_avg=(sum b_(r,c))/(3N0). Applying (7) to (2) and then (4) gives
  Phi <= (1/6) sum h(p) -(1+c_*)Hbar/9
           +(15/9)sum_(r,c) theta(b_(r,c))
       <= -c_* Hbar/9 + 5 N0 theta(b_avg).                            (8)
The last step uses concavity of theta and the number 3N0 of row-color groups. This estimate is uniform in base size.

Now suppose x is a LEGAL physical word on the random inventory before repair, weight <=N/3, and D(x)<=delta N, for a small fixed delta to be chosen. Let P_bad be its ordinary number of rows with selected count different from one. If n_j counts rows of selected count j then 3|x|-N=-n_0+n_2+2n_3<=0. Consequently n_3<= n_0/2 and
  P_bad=n_0+n_2+n_3 <= (3/2)(n_0+n_2)=(3/2)D.
Since each of the 3N0 physical row-color groups has L/3 rows,
  b_avg=P_bad/(N0 L)<= (3/2) delta,
  sum_(r,c) b_(r,c) <= (9/2)delta N0.                                (9)
Legal weight is essential for this implication about ordinary bad rows; we do not assert it for arbitrary overweight words.

Round a tentative base binary word as follows. Fix epsilon_r=1/12 and h_eps=h(epsilon_r)>0. Call a base material good for the rounding if all its nine two-subtype means have binary entropy at most h_eps. Otherwise mark it bad; there are at most Hbar/h_eps bad base materials. For a good material, every mean is within epsilon_r of 0 or 1 by symmetry and monotonicity of h on [0,1/2]. Since the mean is an average of two actual subtype densities, both are within 2epsilon_r of the same bit. The graph on the six permutation subtypes joining shared-slot/color pairs is connected by transpositions as described in Section 2. Because the low and high intervals of radius 2epsilon_r are disjoint, these bit choices agree on every transposition path. Thus all six densities of that material lie within 2epsilon_r of one common bit, and every incidence/color mean does as well (indeed its original radius is epsilon_r). Set the rounded base bit to this common bit. Round the other materials arbitrarily; the argument charges their incident base rows.

At most three base rows per bad base material touch a bad material. For a base row whose three materials are good, their three rounded base bits form some ordinary triple. If this is not an exact-one triple, then in each color c the observed pattern distribution q_(r,c) puts probability at least 1-6epsilon_r=1/2 on that rounded triple: each marginal differs from its rounded bit with probability at most 2epsilon_r, and the union bound needs no independence. Thus every one of its three color groups has bad-pattern mass at least 1/2. Denoting the number of ordinarily non-exact base rows of the rounded binary word by Q_base,
  Q_base <= 3 Hbar/h_eps + (2/3) sum_(r,c) b_(r,c)
         <= 3 Hbar/h_eps + 3 delta N0.                                (10)

The rounded base word need not be legal, so a physical legal trim is essential. For any binary word on the original cubic base with Q non-exact rows and selected-count histogram n_j, if its weight already <=N0/3 then D<=Q. Otherwise delete exactly e=weight-N0/3=(-n_0+n_2+2n_3)/3 selected actual material IDs. Each deletion toggles the three actual row parities, so the resulting legal word has
  D_legal <= n_0+n_2+3e=2(n_2+n_3)<=2Q.                           (11)
This is the native parity residual. No assumption about which overweight materials to trim is needed. Since the base is fixed-gap NO, (11) applied to the rounded base word shows Q_base>=delta0 N0/2.

Choose delta>0 depending only on delta0 and the absolute constants, with
  delta <= delta0/12,
  5 theta(1.5 delta) <= c_* delta0 h_eps/216.
Such a fixed positive delta exists since theta(t) tends to zero at zero; also take delta small enough that 1.5delta<=1. Combining (10) with the NO lower bound gives
  Hbar >= delta0 h_eps N0/12.
Equation (8), monotonicity of theta, and (9) now yield
  Phi <= -c_* delta0 h_eps N0/108 + 5N0 theta(1.5 delta)
       <= -a N0,       a=c_* delta0 h_eps/216>0.                      (12)
Thus every profile of a legal lift word with D<=delta N on a promised NO base has this uniformly negative exponent. This proves soundness without assuming any low entropy, rank, phase, or concentration of the words to be excluded; the density agreement is a consequence if one attempted to avoid the entropy loss.

By (3), the expected number of such legal low-defect words is at most (L+1)^(39N0) exp(-a L N0). For all sufficiently large L depending only on a (hence only on delta0), this is <=exp(-a L N0/2), since 39 ln(L+1)<=a L/2 eventually. Markov's inequality gives the same upper bound on the probability that any such word exists. This is uniform for growing connected proper base size N0. In particular, before girth repair the NO case has every legal word D>delta N with high probability. The YES case already has the repeated exact word for EVERY outcome.

## 5. Short simple cycles in the conditioned random model

It remains to produce logarithmic incidence girth and connectedness while preserving the row colors and quantitative gap. We do not assume random connectivity. Let g=floor((1/20)log_2 L). Count simple physical incidence cycles of length less than g in the random pre-repair graph. A simple lifted cycle projects to a nonbacktracking base incidence walk: immediate reversal of the same base incidence at a physical vertex would traverse its unique edge of that type backwards, contradicting simplicity. The number of projected nonbacktracking walks of length ell started at base vertices is at most 2N0*3*2^(ell-1), bounding also the number that can close in the base. There are L physical starting copies of any base type.

Follow one such base walk from a fixed starting physical vertex, revealing the matching entries in the encountered switch type-color groups. Consider the event that its prefix vertices are distinct and its last edge closes to the starting vertex, as needed for a simple physical cycle. The source slot of the final matching is fresh: the current physical vertex is new in the prefix except for its incoming incidence; the outgoing incidence type differs from that incoming type by nonbacktracking. A previously revealed mapping of the current slot in that outgoing matching would have already visited this vertex via that type. The destination starting slot, if already occupied by a different revealed pair in that same matching, cannot be used; otherwise the fresh match is uniform over the remaining eligible endpoints in the matching group of size L/3 (the row-color group or its corresponding union of material subtypes). If the starting type/color is incompatible, the probability is zero as well. Thus conditional on any simple prefix with possible closure, the final closure probability is at most 1/(L/3-ell). This applies even though the walk may repeat base types and encounter different colors; each matching group is initially independent uniform, and revealing its pairs gives the usual uniform remaining bijection conditional law.

For L large enough that g<=L/12, the ratio L/(L/3-g) is at most 4. Summing the expected number of these oriented starting-walk witnesses over ell<g overcounts the simple cycles, and gives
  E C <= 24 N0 2^g <=24 N0 L^(.05),
where C is the actual number of physical simple cycles of length less than g. By Markov,
  Pr[C> N0 L^(.10)] <=24 L^(-.05).                                   (13)
This bound is uniform for growing N0. It does not rely on independent occurrences of different cycles. We will cap the repair at this threshold; rare failures of this event or the soundness event are counted as randomized reduction failures.

## 6. Deterministic type-color-preserving short-cycle elimination

On the event C<=N0 L^(.10), repeatedly choose an edge e=(r,m) of a current simple incidence cycle of length less than g. Select a donor e'=(r',m') of the SAME switch type-color (same original base incidence (v,j,r_base) and same row color c), satisfying:
* both donor endpoints have current graph distance greater than g from both endpoints of e (vertices in different components have infinite distance);
* the donor edge lies on no current simple cycle of length less than g.

There are exactly L/3 edges in this switch type-color group, even after prior repair switches. In a graph of maximum degree three, balls of radius g about the two endpoints of e contain O(2^g) vertices, with O(2^g) incident edges; avoiding them suffices for the distance condition. If no new short cycles are created, the number of edges lying on any current short cycle is at most g C. Thus at most O(2^g)+g C donors are excluded globally. With L=6 max(C0,N0)^4, N0<=L^(1/4), and C<=N0 L^(.10), this is O(L^.05)+ O(L^.35 log L)=o(L), uniformly. Choose the constant C0 large enough that fewer than L/3 are excluded for every intended input size.

Delete e and e' and insert (r,m'),(r',m). This is a switch within one actual matching group, so preserves all base incidences, subtype assignment at the material's owner slot (the donor subtype may differ, but both have the prescribed same color c there), and every row color. It preserves all degrees and proper base material slots.

No new simple cycle of length less than g is created:
* If a new simple cycle uses one new edge, its remaining path was present in the graph with e and e' removed, hence in the old graph, and connects a far pair (one endpoint of e and one of e'). Its length exceeds g.
* If it uses both new edges, removing them leaves two paths in the old graph with the removed edges absent. Their endpoints either form cross pairs between the old e and e' endpoint sets (then a cross path is long), or connect the old endpoints of e separately and of e' separately. In the latter case the e' detour has length at least g-1: otherwise adding the old donor edge to that simple path would give a short simple old cycle containing the donor. Adding the two new edges and the other path gives length at least g, in fact greater. These exhaust the two possible ways to pair endpoints in a single simple cycle.
Cycles using no new edge already existed. The chosen old short cycle is broken, so the count of current short cycles strictly decreases.

Thus by induction the donor bound stays valid and at most the initial C switches eliminate every short cycle. This procedure does not assume or require the random inventory was connected. It need not use a separate rank-preserving repair: the row-color dual property is the exact invariant we preserve here, and quantitative soundness will be protected by the small number of changed rows. Even if a switch connects components or changes their decomposition, the next step works on the current graph; connectedness is repaired after girth.

## 7. Connect the refined lift without sacrificing girth or row colors

Define the static refined type graph with nodes (v,pi) for material subtypes and (r,c) for row-color types. For every material v, permutation pi, and original owner slot j at row r, join (v,pi) to (r,pi(j)). This type graph is connected. For fixed v two permutations agreeing on one slot/color are connected via the associated row-color node; transposing the other two assignments generates the connected permutation graph on all six. Thus all six subtypes of each v belong together. For any base incidence at v, every one of the three colors occurs there among its six permutations, connecting all three corresponding row-color nodes to this subtype network. Connectivity of the original base incidence graph then implies connectivity of the whole refined type graph.

Suppose the repaired physical graph has more than one connected component. There must be some switch type-color with actual edges in two different physical components. To prove this, suppose all L/3 edges of each switch type-color instead lie in one component. Every row copy in a fixed row-color group has an incident edge of each of its three base-incidence/color matching types. Hence all vertices of that row-color group lie in the single component of any one of those types, and the components of all three types agree. Similarly every material copy of a fixed subtype has an edge to each of its three prescribed row-color groups, so the entire subtype group lies in the same component as all those adjacent row-color groups. Every vertex subtype is nonempty. The connected static refined type graph now forces all material subtypes and row-color groups into a single physical component, a contradiction. This explicitly uses the actual matching-group incidence property, not just connectivity of a coarse graph after contracting unnamed fibers.

Choose two edges of the same switch type-color in different current components, and exchange endpoints in the same way as Section 6. Every current component is cubic bipartite, hence no edge is a bridge: by Hall it decomposes into three perfect matchings, and the union of the matching containing a given edge with another forms an even cycle through that edge. Removing one edge from each of the two components therefore leaves both connected. The new two edges cross between them and merge exactly these two components. The row colors, subtype assignments, and base slot types remain preserved.

No short cycle is created by this join. A new cycle visiting both old components must use both new crossing edges (they are the only connections between those two prior components). Its within-component paths are alternate paths between the endpoints of the respective removed edges, each of length at least g-1 by the current girth >=g. Together with the two new edges the new cycle has length at least 2g. Other cycles are unchanged or removed. Thus every join preserves girth at least g.

After the first repair stage, each cubic physical component of girth at least g has at least
  m_g=3*2^R-2,       R=max(0,floor((g-2)/2)),
vertices, by the ordinary rooted cubic tree ball (2R+1<g for the nontrivial case). The incidence vertex total is 2N, so there are at most 2N/m_g components. Joining them as above needs fewer than that many switches. One can find a type-color shared between components by scanning actual group edges with their connected-component labels and updating after each merge. No assumption of random transitivity or expansion of the initial conditioned lift is needed. The result is connected, proper, square and cubic, of incidence girth at least g, with all three explicit dual exact row covers intact. For g>4 the physical row scopes (and the transpose scopes) are distinct even without using the corresponding base-type distinctness.

## 8. Gap damage, uniform logarithmic girth, and randomized reduction time

Every switch in either stage changes neighbor material slots in exactly two actual physical rows. Thus for any fixed binary material word its native complement parity residual changes by at most two. Its weight is unchanged. The same bound therefore holds simultaneously for all legal words, irrespective of how the switches are selected. Total switches are at most
  C + 2N/m_g.
Their worst-case normalized parity damage is at most
  2C/N + 4/m_g <= 2 L^(-.90) + 4/m_g.
Because g=floor(.05 log_2 L), the component Moore bound grows as a positive power of L, so this tends uniformly to zero. Choose the constant C0 (depending on delta0 and the absolute entropy constants) large enough that g>=6, all donor and probability bounds above hold, and this normalized damage is less than delta/2. The YES case preserves the exact repeated base word throughout. On the NO case's soundness and cycle-count events, every legal word initially had D>delta N by Section 4 and (3), and after repair has
  D >= (delta/2) N.
Set delta'=delta/2>0, independent of base size.

The final physical size is N=N0 L with L=6 max(C0,N0)^4, polynomial in N0. Since L>=N0^4, log_2 N <= (5/4) log_2 L, and hence g>= (1/25) log_2 N -1, a uniform logarithmic-girth lower bound (with C0 sufficiently large the additive constant can be absorbed). This is the incidence-graph girth; the Berge half-incidence convention gives its corresponding half. The construction, sampling and repair are polynomial in N0 for the fixed initial gap: enumerating independent bijections is polynomial; finding/enumerating short cycles via nonbacktracking walks of length less than g takes O(N 2^g) times polynomial overhead; there are polynomially many repair switches, donor choices can be found by scans and distance searches, and component joins use ordinary component computations. Uniform integer random choices can use a bounded rejection sampler with failure probability made negligible by a polynomial/log confidence budget. Cap the short-cycle-repair work at the stated polynomial threshold; if a rare sampling or excessive-cycle event fails, report reduction failure (or use any fixed fallback string) and count it in the randomized error. On the success event output the proved promise instance. This provides a randomized polynomial reduction with error bounded away from one half and tending to zero with the chosen size threshold: (3),(12) bound the NO soundness failure by exp(-a L N0/2) for C0 large, (13) bounds excessive short cycles by 24 L^(-.05). Completeness is exact whenever the structural construction succeeds. No claim of deterministic rank preservation, random spectral expansion, or generic raw input solver is made.

In particular, composing with an accepted fixed-gap NP-to-B2 reduction gives a fixed-gap B2 subclass whose dual seed is always explicitly available in THREE colors and whose derived colored matching graph for any chosen color is bipartite. A quasipolynomial randomized solver for that subclass would be a substantive route to the original target implication. Such a solver has not been established: nothing in this construction bounds the actual color-syndrome rank, cost-free matching support complexity, or local target feature degree at polylogarithmic scale. This theorem removes the need to discover a dual seed in this reduction design, not the general matching syndrome difficulty.

## 9. Fixed finite analytic controls (separate from asymptotic soundness)

The companion replay uses two predeclared proper connected N0=9 analytic bases with graph K_(3,3) and a triple color row partition: the earlier primal-NO colored base [[0,1,0],[2,0,2],[1,2,1]] (dual exact), and the Latin true-YES base color i+j modulo three. It constructs only the following fixed SMALL conditioned examples by the stated subtype group bijections, using fixed seeds and no selected/tuned search. It verifies every physical degree, proper distinct row scope, base incidence and permutation subtype-color assignment, and all three exact dual covers. It also verifies the marginal identities and the charging inequality in (10) on fixed legal words. A small exact-one branch search checks the finite primal status, not a fixed-gap lower bound.

* NO base, L=6, N=54, fixed seed: connected incidence graph, finite girth four, exact primal NO closed by ten search nodes.
* NO base, L=12, N=108, fixed seed: connected incidence graph, finite girth four, exact primal NO closed by fourteen nodes.
* YES Latin base, L=6, N=54: connected, finite girth six, exact repeated base target verified, finite YES search three nodes.
* YES Latin base, L=12,N=108 with two explicitly block-diagonal subtype matching batches: initial two components and girth six, one same-type-color cross-component join makes it connected and preserves girth six, all three dual covers and the repeated primal exact target.

These controls illustrate local group mechanics, finite status and deterministic component joining only. They are not certified outputs of the asymptotic logarithmic-girth procedure, not a new actual high-girth lift test, and not evidence replacing the uniform entropy probability proof. All 64 binary pure subtype patterns were also explicitly checked: the nine shared-slot/color means can all be pure only for the two constant six-bit patterns. The finite controls retain every actual row and material ID; no external raw stock is used. The theorem is established by the preceding exact probability and repair arguments independently of their finite outcomes.
