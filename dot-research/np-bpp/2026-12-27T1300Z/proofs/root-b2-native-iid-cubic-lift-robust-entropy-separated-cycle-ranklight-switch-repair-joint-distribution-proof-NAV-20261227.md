# Typed iid cubic lift: robust entropy, separated short cycles, and rank-controlled girth repair

Frozen 2026-12-27. Pure randomized-reduction geometry/linear algebra. This is the post-repair theorem complementing
 root-b2-native-iid-cubic-lift-GF2-ranklight-exact-profile-entropy-Gaussian-parity-lattice-hopeful-pre-repair-proof-NAV-20261227.md
The pre-repair expected nullity proof is separate and independently auditable. Here we arrange rank control during genuine same-type incidence repair, without using a hidden exact target or assuming arbitrary rank-safe switches. The output retains low extra GF2 dimension, not necessarily exact rank-safe equality. Combined with a separately proved all-word gap event of the parent compiler at this polynomial lift size, it is a joint high-girth/gap/rank-light distribution. It still leaves the recovered arbitrary Feige source solver unresolved; no NP inclusion.

## Theorem and explicit size parameters

Let a connected proper square cubic bipartite base incidence graph have n0 material vertices and n0 row vertices, each degree three, with GF2 homogeneous kernel dimension d0. Every base row incidence receives an independent uniform permutation on L sheets (row copies to material copies). Choose L=n0^C with a fixed sufficiently large integer C>=64 (or larger fixed polynomial exponent required independently by the parent's gap theorem). Let N=n0L be the material and row count. Set
       eta = L^(-1/8),     K = floor(L^(1/4)),
       G = 2 floor(log_2 N / 2000),    D = 20G.
Here G is an **incidence-graph** cycle length threshold; the final source/native Berge girth is at least G/2. All asymptotic claims are for sufficiently large n0, with C fixed; G tends to infinity. The base may have short Berge cycles; no base girth assumption.

There is a target-independent polynomial procedure on the typed random lift, which with probability 1-o(1) completes at most K same-type 2switches, producing a connected cubic graph of incidence girth >=G with extra GF2 nullity
       r_final <= max(r_initial,1).
Here r_initial and r_final are relative to the persistent repeated base kernel d0. By the pre-repair theorem, r_initial=O(log N) with high probability and r_initial<=1 with probability at least 1/2-o(1). In particular a single randomized trial has constant probability of verified extra rank <=1; rejecting measured larger rank and retrying a logarithmic number of times gives high-probability acceptance with extra rank <=1. The algorithm stores typed lift edges (known from reduction sampling), computes actual homogeneous kernels, and chooses safe reserve edges; it does not need any satisfying source target. Later raw quotient solver need not be given deck labels.

Each switch changes only two physical row scopes. Hence any all-word fixed positive defect lower bound of the parent gap experiment on the initial lift is reduced by at most 2K=o(N). Repeated exact base words remain exact throughout because switching permutes only same-type copies. We do not prove the parent's separate soundness gap event anew; if that event holds with probability 1-o(1) for this same independent lift at this chosen polynomial L, its intersection with the events below is also high probability. No independence assumption between gap and rank events is needed.

## 1. Robust entropy profile dichotomy for EVERY near-homogeneous word

Let A be the initial random typed lift adjacency over GF2. For any actual binary word x, its syndrome t=|Ax| counts odd homogeneous rows (RHS zero). This section concerns all words with t<=2K, not just kernel words. Write k_v count of selected copies in base material fiber v, p_v=k_v/L; row empirical distribution q_r now on all eight triples. Its parity error fraction delta_r is total mass of odd patterns. Let mu_i=1-2p_i for its three marginals. All physical fibers and rows here are the actual initial lift counts, not source semantic values.

For fixed compatible marginal counts and prescribed row triple-pattern counts q_r, the same independent pool counting as in the pre-repair proof gives exact expected number of words for this type data:
       prod_r multinomial(L;Lq_r) / prod_v binom(L,k_v)^2.
This holds for odd as well as even row patterns, because each row sees its independent random subsets of prescribed sizes. Type bounds give log expectation <= -L sum_r D'_r + 2n0 ln(L+1), with
       D'_r = (2/3)sum_i h(p_i) - H(q_r).
There are at most (L+1)^n0 fiber profiles and at most (L+1)^(8n0) row-pattern type lists; a universal count, ignoring consistency, suffices for the union bound.

For one row let E=X1 xor X2 xor X3 be its parity-error bit. For any pair (i,j), H(q)=H(X_i,X_j,E)=H(X_i,X_j)+H(E|X_i,X_j). Hence
       D'_r >= (1/3)sum_{pairs} I(X_i;X_j) - h(delta_r).
The sign variables Y_i=(-1)^X_i satisfy Y_iY_j=Y_k(-1)^E, so
       |E[Y_iY_j]-mu_k| <= 2delta_r.
Also |E[Y_iY_j]-mu_i mu_j|<=sqrt(2 I(X_i;X_j)) by Pinsker and a bounded test function. Suppose at any row at least one defect |mu_k-mu_i mu_j|>eta. Since delta_r<=2K/L=o(eta), eventually delta_r<=eta/4, implying I(X_i;X_j)>=eta^2/8 for the corresponding pair. Summing all row deficits yields
       sum D'_r >= eta^2/24 - sum h(delta_r).
By concavity of binary entropy and total t<=2K,
       L sum_r h(delta_r) <= t ln(e n0 L/t) <= 2K ln(eN),
using 0 for t=0 and the standard h(p)<=p ln(e/p). Thus the union bound over the above types gives expected number of any such middle-profile low-syndrome words at most
       exp(11n0 ln(L+1) - L eta^2/24 + 2K ln(eN)) = o(1).
Here L eta^2=L^(3/4) and K<=L^(1/4), with n0=L^(1/C), so the negative term dominates. These estimates sum over all possible actual syndrome positions through q types; no fixed syndrome is assumed.

Therefore with probability 1-o(1), EVERY actual word with |Ax|<=2K has pair defects <=eta at every base row. The elementary deterministic dichotomy from the preceding pre-repair proof applies:
       max_i |mu_i|<=M^2+eta with M=max |mu_i|,
so for each row either all |mu_i|<=2eta, or all |mu_i|>=1-3eta and their signs have product +1. For eta small these bands are disjoint. Since the base incidence graph is connected, all rows and all fibers belong to one band. In the uniform band every p_v is within eta of 1/2. In the deterministic band the nearest-bit pattern b is an actual base homogeneous codeword (row sign products +1), and adding its repeated base word makes every fiber weight <=2eta L. This dichotomy is robust to ALL low syndromes in the original typed random lift. It does not require the repaired graph to have these independent permutations.

## 2. Robust no-small-fiber-weight/low-relative-syndrome words in initial lift

With probability 1-o(1), the original A has **no nonzero actual word y** with every fiber weight k_v<=2eta L and
       |Ay|<=W/16,     W=sum_v k_v>0.
This is stronger than excluding sparse homogeneous modes, and the expectation below explicitly sums over all allowed error syndromes.

Fix a nonzero profile k of this kind. In each base row let S_r=sum of its three incidence counts, and l_r number of nonzero triple-pattern positions among its L actual row copies. Necessarily
       max_i k_i <= l_r <= S_r.
If t_r positions have odd parity, then 2l_r-S_r = (#odd weight-one positions)-(#odd weight-three positions), since each even nonzero position has weight2. Therefore
       (2l_r-S_r)_+ <= t_r.
If total syndrome t<=W/16, every permitted l-list obeys sum_r (2l_r-S_r)_+ <= W/16.

Given l_r, count arbitrary possible nonzero triple-pattern sequences in that row by binom(L,l_r) 7^l_r <= (7eL/l_r)^l_r, ignoring exact marginals and parity to upper bound (term1 at l_r=0). There are at most prod_r (S_r+1) <= 2^(sum S_r)=2^(3W) possible l-lists, including invalid ones. As before divide by prod_v binom(L,k_v)^2 in the expectation for a fixed profile, because we counted each compatible row sequence and every base variable degree3. The lower binomial bound is (L/k)^k for nonzero k.

For a row with l_r>0, use max k_i<=l_r and write
       l_r ln(L/l_r)
       = (S_r/2)ln(L/l_r) + (l_r-S_r/2)ln(L/l_r)
       <= (1/2)sum_i k_i ln(L/k_i)
                         + (1/2)(2l_r-S_r)_+ ln L.
Terms for k_i=0 omitted. All l_r<=L, so negative second term can be dropped. Sum over rows: first part is (3/2)sum_v k_v ln(L/k_v), second part <=(W/32)ln L under the allowed syndrome bound. The numerator factors 7e and number of l-lists contribute only O(W) to the log because sum l_r<=sum S_r=3W. Subtract denominator log >=2sum k_v ln(L/k_v). Thus
       ln expected # such words of this k profile
          <= -(1/2)sum_v k_v ln(L/k_v) + (W/32)ln L + O(W)
          <= -(W/32)ln L + O(W),
since nonzero k_v<=2eta L=2L^(7/8) gives ln(L/k_v)>=(1/8)ln L-ln2.

Sum over ALL sparse-fiber profiles with W>0: this is at most
       (1-C_2 L^(-1/32))^(-n0) - 1 = o(1)
for an absolute C_2, because L>=n0^64. We used a product of finite geometric sums, upper-bounded by the infinite geometric sum. Thus probability of any such nonzero word is o(1). Importantly the estimate was over all actual row pattern sequences with total odd count<=W/16, not over one preselected syndrome or one chosen repair.

This condition is compatible with all repeated base kernel words because a nonzero repeated word has a full active fiber of size L, outside the sparse hypothesis.

## 3. Initial short cycle count, separation, and connectedness

Use actual incidence graph vertex degree three, with each physical port labelled by its base incidence type. A port sequence from a physical start vertex determines a walk as the random permutations are revealed. Every first query of an unexposed pool pairing is uniformly distributed over the pool's remaining unused partners; at most the number of prior queries in that pool have been exposed.

**Short cycle expectation.** A simple incidence cycle of length r<G can be oriented and started so closure at its last traversed edge is a new pool query. All its edges are distinct and it does not use the same port twice at a vertex. Traversing its first r-1 steps, conditional on a valid simple prefix, the final queried pairing is unexposed at those endpoints (if exposed through a previous traversal, that actual edge was already used; if incident at start was used first, it would be the same port and not a simple cycle). Thus probability of returning to the specified start on the last step is at most 1/(L-r). Invalid prefixes count zero. There are 2N starts and at most 3^r port sequences; counting cycles multiple times harmless. Therefore
       E[# initial simple cycles of length <G]
          <= sum_{r<G} 2N 3^r/(L-r) = O(n0 3^G).
Under chosen G and L this is o(K), since 3^G<=N^(log_2 3 /1000) and K≈L^(1/4). Markov proves at most K such cycles with probability 1-o(1).

**Pairwise separation.** With probability 1-o(1) every two distinct initial simple cycles of length <G have vertex-set distance strictly greater than D=20G in the original incidence graph. If not, their union plus a shortest connecting path of length <=D provides a connected witness with at most 2G+D=22G edges and cycle rank at least two: the two distinct simple cycles have independent binary edge indicator vectors. (If they intersect, connecting path may be empty.) Doubling all witness edges gives an Euler walk of length <=44G traversing every witness edge. In exploration of this walk, at least two first-time traversed edges must return to an already visited vertex, because the number of such new-edge collisions in a connected explored subgraph is E-V+1>=2. At most 44G prior port queries occur. On a genuinely new queried edge, its partner is still uniform among at least L-44G unused partners in the relevant fiber. The conditional probability of reaching ANY previously visited vertex is at most (44G+1)/(L-44G). If the edge was already revealed from either endpoint, it was traversed before and cannot be counted as a first-time collision. Thus by union bound over at most (44G)^2 pairs of collision times and conditional probability multiplication, for a specified starting actual vertex and port sequence of length<=44G the probability of >=2 new collisions is O(G^4/L^2). There are 2N starts and O(3^(44G)) such port sequences. The total upper bound is
       O(N 3^(44G) G^4/L^2)
       = O((n0/L) N^(44 log_2 3 /1000) polylog(N))
       = o(1).
This covers overlapping cycles and close disjoint cycles, not just distinct far ones. All cycle/edge notions are actual physical incidence ones.

**Initial connectedness.** Choose a spanning tree of the connected base graph and relabel fiber coordinates along its edges so their permutations become identity. Conditional on the original tree pools, the remaining base-edge permutations are still mutually independent uniform (each multiplied by fixed relabelings). There are beta=3n0-(2n0-1)=n0+1 such pools. The lift is connected iff their generated sheet permutations act transitively: tree edges connect all types at a fixed sheet and other edges enact these permutations along base closed walks. If not transitive, there is a nonempty invariant sheet subset of size s<=L/2. For each fixed subset, every independent permutation preserves it with probability 1/binom(L,s), so
       Pr[disconnected] <= sum_{s=1}^{floor(L/2)} binom(L,s)^(1-beta)=o(1).
For example beta>=3 and binom(L,s)>=L on this range give <=L*L^-2=o(1). Actual high-girth repair below preserves this connectedness; no uncontrolled final component merge required.

All these high-probability events can be intersected with the robust entropy/sparse events and pre-repair rank-light event. No mutual independence needed.

## 4. Actual same-type repair clusters and preservation of separation

Choose an initial graph in the above good events. List all its short cycles (<G). Their vertex sets are pairwise separated by >D in the ORIGINAL graph. While one remains, choose an actual edge e=a-b on it, a row vertex and b material vertex. Choose a remote partner edge f=c-d in the SAME base-incidence pool, with both endpoints at ORIGINAL graph distance >D from every vertex of every initial short cycle and all partner endpoints used in previous switches. (An additional kernel-bit condition will be imposed in Section 6.) There are L disjoint matching edges in this pool. A degree-three graph radius-D ball has O(2^D) vertices. The forbidden vertex count is
       O((K G + 2K) 2^D) = o(L)
because K=L^(1/4) and 2^D<=N^(20/1000); even at C=64 the exponent relative to L is far below one. Thus all but o(L) actual pool edges are available by distance. A previously switched edge has its endpoints in an earlier cluster, so any selectable remote edge is an unchanged original edge. It is on no initial short cycle.

Define the cluster of this repair as the full vertex set of its chosen initial short cycle together with the two partner endpoints. Distinct clusters, including not-yet-repaired initial cycle sets, are at distance >D in the original graph. The partner for a future repair is chosen to maintain this property. A 2switch deletes a-b,c-d and adds a-d,c-b, connecting endpoints only inside this one cluster. Type pool bijections and degree three are preserved.

**Distance preservation.** At any later stage, distinct clusters still have distance >D in the current actual graph. Any new edge has both endpoints within its own cluster. A path from one cluster to a different cluster must have an old-edge subpath from some cluster to a different one: consider the first change of cluster among cluster visits along that path, taking the last visit to the preceding cluster before this change. Between these visits any internal vertices belong to no cluster, so no new edges occur. That subpath is an original path and therefore length>D. The same argument applies temporarily before a given switch when treating its yet-unjoined short cycle and its candidate partner edge as two separate groups; earlier new edges are internal only to other clusters. Thus the selected cycle endpoints and partner endpoints are remote in the CURRENT graph as well. This is why we used original pairwise cluster separation rather than just serial far tests.

**No new short cycles.** Replace the two old edges by cross edges. A cycle containing only one new edge would require a remote old path and have length >G. A cycle using both new edges splits after removing them into old paths either joining a,c and b,d (both remote) or joining a,b and c,d. In the latter case the old c-d path after deletion of c-d has length at least G-1, since f lies on no current short cycle (all current short cycles initial by induction, and f remote from every initial cycle). Hence no new cycle shorter than G. This also excludes new parallel edges. The chosen initial short cycle is destroyed; every other still-unrepaired cycle has unchanged edges because clusters separated. Each step removes at least one short cycle, so at most K switches. Every remaining short cycle at any stage is an original not-yet-repaired one in a different cluster from every already executed repair.

**Connectedness.** The current graph is connected cubic bipartite by induction. It has no bridge: for any vertex subset with R row and H material vertices, the difference in numbers of boundary edges leaving its row and material shores is 3(R-H); a one-edge cut would give ±1, impossible. Removing both e,f can disconnect it only if they form a two-edge cut. Every simple cycle through e would then have to use f to return across that cut. But e lies on the selected short cycle and f on no current short cycle, contradiction. Thus deletion of e,f stays connected; adding the new edges cannot disconnect. Initial connectedness established above. No separate rank-unverified component merge.

## 5. Exclude sparse new kernel modes throughout repair

Let A' be any current repaired graph after at most K of these separated switches, before or after final completion. Each switch modifies only two actual rows. Therefore for any homogeneous word z of A',
       |Az| <= 2K.
The robust dichotomy of Section 1 applies to z relative to original A. Suppose z is a nonbase kernel word (not fiberconstant) in the deterministic band. The repeated nearest-bit base codeword b is in the kernel of EVERY typed lift including A', since same-type switches do not change repeated words' row sums. Hence y=z+repeat(b) is a nonzero homogeneous word of A', every fiber weight <=2eta L.

Build its actual support graph: selected material labels (y=1) as vertices, each current physical row with two selected labels becomes an edge between those distinct labels. Since y is homogeneous and rows ternary, every row has either zero or two selected labels. Every selected material belongs to exactly three physical rows, so support graph is cubic (parallel edges allowed, loops absent). For each connected component C of this support graph, its indicator word y_C is independently homogeneous for A': every two-selected row has both endpoints in one component; no row contributes only one selected endpoint in y_C. Its fiber weights still sparse. Physical edges here correspond one-to-one to distinct actual row IDs; a simple support-graph cycle of length ell gives an actual incidence cycle of length 2ell. Every nonempty cubic support component contains a cycle of length at most its number of vertices (parallel-edge two-cycle allowed).

Write W_C=|C|. The GF2 change of one executed 2switch j is rank-one
       (e_{row1}+e_{row2})(e_{mat1}+e_{mat2})^T.
Thus original syndrome Ay_C (since A'y_C=0) is a sum of contributions of executed switches. Only switches having at least one of their two swapped material endpoints in C can contribute, and each contribution changes at most two rows. Let q be the number of executed repair clusters with at least one such selected swapped label in C. We intentionally count all such clusters, even if both endpoints selected and their contribution cancels. Then
       |Ay_C| <= 2q.
If q=0, the nonzero sparse y_C contradicts Section 2 directly.

If q>=2, choose one selected swapped material representative in C from each such cluster. Their mutual distances in the CURRENT actual incidence graph are >D by Section 4. A support path of k edges gives an incidence walk of length 2k, so their distance in the support graph is >D/2. Within connected C the radius-floor(D/8) balls around these q representatives are disjoint. Each contains at least floor(D/8)+1 selected vertices along a shortest path toward any other representative in C (whose distance is much larger). Hence
       W_C >= q (floor(D/8)+1) > q D/8.
For sufficiently large G so D>=256, |Ay_C|<=2q<=W_C/16. This contradicts the robust sparse property.

If q=1, choose a selected swapped material in its unique executed cluster. If W_C<G/2, the cubic support component contains a cycle corresponding to a current actual incidence cycle of length <G. Since no new short cycles are created, this is an ORIGINAL short cycle that has not yet been repaired. The unique touched cluster is already executed, whose own short cycle was destroyed; any unremoved original short cycle is in a different cluster separated by >D. However C contains a selected label on that short cycle and the selected swapped representative in the executed cluster, with an actual incidence connecting walk of length <=2(W_C-1)<G<D coming from a simple support path. Contradiction. Thus W_C>=G/2. For sufficiently large n0, G>=64, so |Ay_C|<=2<=W_C/16, again contradicting Section 2.

This proves that at EVERY stage, after any sequence of these actual separated repairs, every nonbase homogeneous kernel word belongs to the uniform band: its one-count in each material fiber is between (1/2-eta)L and (1/2+eta)L. Sparse nonbase words cannot be created by these separated repairs, even when an intermediate matrix loses one rank. The exact row syndrome count uses physical swapped columns, not arbitrary support distance. No assumption of a uniform post-repair distribution.

## 6. Rank-controlled partner selection, polynomial acquisition

Before repairing a short cycle, compute the actual GF2 kernel by ordinary elimination. Its repeated base subspace d0 is known from the constructed base; equality of within-fiber readouts can be tested using the typed lift information known to the reduction algorithm (not supplied to a later raw solver).

If current extra nullity r>0, choose ANY actual non-fiberconstant homogeneous word z, e.g. scan a kernel basis (at least one such basis word exists, otherwise whole kernel fiberconstant). Section 5 ensures it is uniform in every material fiber. For the chosen cycle edge a-b, demand that its same-pool remote partner c-d has z_d different from z_b. In this material fiber at least (1/2-eta)L opposite-bit labels exist. Each is an endpoint of exactly one current actual edge of the required permutation pool. At most o(L) candidate edges are excluded by the original-distance conditions of Section 4. Hence such a partner always exists on the good event. This is a robust **opposite** kernel-bit criterion, not a same-right-signature assertion or hidden-target preservation. Only repeated base targets are needed throughout.

Over GF2 the actual switch changes A' to A''=A'+u v^T with
       u=e_a+e_c (row vector basis interpreted as column),
       v=e_b+e_d (material basis column).
Since v^T z=1 for some z in ker A', the restricted linear functional v^T on old kernel is nonzero. On the new kernel apply the linear map x->v^T x. Its kernel is exactly ker A' intersect ker v^T: if v^T x=0, A''x=A'x, and converse. This has dimension dim ker A'-1. Its image has dimension at most one, hence dim ker A''<=dim ker A'. Thus extra nullity cannot increase. This proof is valid whether or not u lies in the old column space; no condition on a left signature is needed. The selected nonbase mode itself may cease to be homogeneous, which is allowed; every repeated base word is still repeated and remains in the kernel.

If current r=0, simply choose any far partner as in Section 4. A rank-one update increases nullity by at most one; because the repeated base kernel persists, new r is at most one. In later steps with extra modes, the opposite-bit rule prevents increase. Induction gives r_final<=max(r_initial,1).

All operations are polynomial at the specified polynomial L: enumerate current or initial short cycles by actual port walks of length <G (3^G polynomial in N), verify separation by graph distances, pick remote partners scanning pool edges, compute GF2 kernel, and check actual resulting rank/girth/connectivity. The probabilistic robust events need not themselves be recognized: a practical implementation aborts this trial if the required partner or structural check is unavailable; on the good event proved above this never happens. No external source target is used.

## 7. Joint output distribution, verified rejection, and exact limits

By the pre-repair iid theorem, with high probability r_initial=O(log N), and with probability at least 1/2-o(1) r_initial<=1. Intersect the latter event with all high-probability robust/shortcycle/connectedness events of this proof. On that intersection the algorithm completes, output is connected cubic with incidence girth >=G, and measured r_final<=1. One can require these mechanical output properties and r_final<=1, discarding and resampling otherwise. Acceptance probability is bounded below by a fixed positive constant (for large n0); a logarithmic number of independent trials makes no accepted output unlikely. Rank-light <=1 is a verified property of the accepted actual matrix, not probabilistically asserted on a failed trial.

On a NO base in the parent's separate gap-transfer theorem, suppose its all-word lower defect event of the iid lift holds with probability 1-o(1) for the same chosen polynomial L. Each repair changes at most two actual row scopes, so every actual word's failure count decreases by at most 2K=o(N). A fixed positive gap is therefore retained with a smaller fixed positive constant. For a base exact YES, repeated exact word remains exact under every typed switch, independent of rank. The combination uses union/intersection probability bounds: conditioning on constant-probability acceptance can increase probability of the original gap-bad event by at most a constant factor, still o(1). Bounded independent retries can be analyzed with that same conditional accepted distribution (or sum bound). There is no need to force source high girth; the native output itself has actual incidence girth >=G.

This proves a single **rank-light, high-girth, connected** typed lift distribution compatible with the separately established initial all-word gap event, with explicit polynomial blowup. It does not prove an independent initial gap theorem here, exact r=0, or a favorable general solver family: the rank-light Feige compiler chart recovers the original arbitrary source constraints and the cohomology rank obstruction remains. Thus NP inclusion is still unresolved. No exponential blowup, no hidden target read, no raw fixture run, no generic claim that every arbitrary far 2switch preserves rank. Independent audit requested before aggregation.
