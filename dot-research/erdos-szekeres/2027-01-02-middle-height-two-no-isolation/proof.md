# Exact pinned budget-two mass for middle height two, without isolated vertices

Status: PROVED. Ordinary one-sided anchored GP ES pinned geometry; arbitrary size, arbitrary interleaving of R/L events, arbitrary positive integer feasible costs. The full pinned G2 conjecture with isolated middle vertices or longer chains remains open.

Use previous exact one-sided middle-poset and compatible-order product Kraft packets (the definitions and needed proof are recalled below).

## 1. Statement

Normalize anchors a=(0,0), b=(1,0), with all interior points strictly above the chord, 0<x<1 and full general position. Write H_ij=U_ij+C_ij, where U,C are maximum cup/cap step lengths in the point interval. Let t_i>=1 be integers. Define G=max over any increasing interior sequence J (including empty) of sum_{adjacent a,J,b}(H_ij-1)-1-sum_{i in J}t_i. Its empty baseline is H_ab-2, singleton score 1+alpha_i+beta_i-t_i, with alpha_i=H_ai-2, beta_i=H_ib-2.

For each point write r=x/y,s=(1-x)/y. Define the middle strict poset i<_{M}j iff r_i<r_j and s_i>s_j. This implies i<j in original x order. Assume it has at least one edge, no three-element chain, and no isolated element. Then
   G<=2 implies sum_i 2^(-t_i)<=2.
As the poset is nonempty and no three-element chain, the anchor baseline is exactly two, so G=2 whenever the hypothesis holds. The constant 2 is sharp even for four interior points.

## 2. Proof

Every point is either a minimal vertex S with an outgoing middle comparison or a maximal vertex T with an incoming middle comparison, never both, by the hypothesis. Both S and T are antichains. In each induced stock plus a,b, all anchored triangles are nested (every pair is componentwise comparable in r,s), so the compatible-order Kraft bound from the earlier packet applies independently to S and T:
   sum_{i in S} 2^(-h_i^S)<=1,    sum_{i in T} 2^(-h_i^T)<=1,
where h_i^X=H_ai^X+H_ib^X-4 and the superscript denotes ranks in stock X plus anchors. In particular these are restricted ranks, not ranks in the full stock. The earlier proof uses the shared horizontal order of A=(y/x,(1-x)/x), B=(y/(1-x),x/(1-x)), reversing triple orientation and opposite pair slope signs, two prefix scans and disjoint rectangles of area 2^(-h_i^X).

We show one unit of extra full anchored rank at every vertex. Write l_i=y_i/x_i>0, q_i=-y_i/(1-x_i)<0. For i<j interior, let m be the slope of ij. There are exactly three kinds: R (m<q_i,q_j), M (q_i,q_j<m<l_i,l_j), L (m>l_i,l_j). Weighted averages of anchor slopes prove the partition; M is exactly the middle order.

For i in S, choose a longest restricted cap from i to b. Every interior edge must be L. Indeed it is not M (S is an antichain). If the cap used an R edge pq (slope below q_q), the later strictly decreasing cap edges ending at b would have weighted mean q_q strictly smaller than the R edge, a contradiction. Any interior edge above q at its head and not M is L. This also handles a one-edge cap i,b with no interior edge. Let j in S be the last interior point of this restricted cap. By no isolation and the height condition j has an outgoing M edge j,k with k in T. Replace the final edge j,b by j,k,b. The new edges have strictly decreasing slopes: m_jk>q_k=m_kb. If there is a preceding edge, it is L and hence has slope >l_j>m_jk. All vertices strictly increase in x. The result is an actual cap in the full stock, one edge longer. Consequently C_ib >= C_ib^S+1, and U_ib >= U_ib^S (restriction), H_ib >= H_ib^S+1. Of course H_ai>=H_ai^S. Thus alpha_i+beta_i >= h_i^S+1.

For i in T, choose a longest restricted cap a-to-i. Every interior edge is R: it is not M, and any L edge pq has slope greater than l_p, contradicting the strictly decreasing cap's preceding a-to-p weighted average l_p (strictly greater than that edge). Let j in T be the first interior point. Choose any incoming M edge k,j from k in S. Replace a,j by a,k,j. The slopes obey l_k>m_kj, and, if a following edge exists, its R slope is <q_j<m_kj. Again this is a true increasing-x cap one edge longer. It follows H_ai>=H_ai^T+1 and H_ib>=H_ib^T, hence alpha_i+beta_i>=h_i^T+1.

Finally G<=2 and the singleton score give t_i>=alpha_i+beta_i-1. Therefore t_i>=h_i^S for i in S and t_i>=h_i^T for i in T. The two restricted Kraft inequalities give the desired mass <=1+1=2.

The empty sequence has H_ab-2=2: a cup directly from a to b has only one edge since all points are above ab, and a cap can have two M interior endpoints but no three because all its interior edges must be M (same weighted-average argument at both anchors). There is at least one M pair. Thus the premise implies G=2.

## 3. Sharpness and wider usable lemma

The construction from the earlier incidence-algebra packet with first ranks 1,2,3,4 and second ranks 2,1,4,3 has middle poset K_2,2, no isolation and no three-chain. Explicit homogeneous rational points are
 a=[0,0,1], p1=[1,1,186481], p2=[2,1,186614], p3=[3,1,165891], p4=[4,1,184900], b=[1,0,1].
The coordinates are the first two entries divided by the third. With all costs 1 the exact pinned DP gives G=2 and mass 2; the replay also checks general position. This confirms sharpness.

The cap extension argument did not require that the entire middle poset have height two. More generally for any compatible subset X (a middle antichain), let epsilon_out=1 if every vertex of X has an outgoing M edge in the full stock, otherwise 0, and epsilon_in similarly for incoming M edges. The relevant external witnesses are necessarily outside X. The same two cap extensions (independent families of maximizers) yield
 alpha_i+beta_i >= h_i^X + epsilon_in+epsilon_out
 for each i in X. So for an arbitrary feasible budget G<=2,
 sum_{i in X}2^(-t_i) <= 2^(1-epsilon_in-epsilon_out).
This supplies a weighted antichain-cover upper bound when antichains are partitioned by their true incident M directions: an antichain all of whose elements are neither minimal nor maximal costs at most 1/2 mass, one with a uniform one-side incidence costs at most 1, and general compatible one at most 2.

Isolated middle elements have neither extension available. The proof does not permit them to be inserted silently into S or T; a restricted maximizing cap may end at an isolated vertex. In particular this does not close the remaining arbitrary one-sided pinned budget-two problem.

## 4. Exact controls

The independent replay generates all second-order permutations through n<=7 using the earlier rational incidence-poset construction, filters no-isolation/height-two, and additionally samples independent integer GP physical stocks above the anchor chord to obtain the requested number satisfying the same hypotheses. It computes all full ranks via slope DP on exact homogeneous rational slopes and each group's restricted ranks independently, tests every strict one-unit cap increase, Kraft sums, and three/four independently greedily lowered feasible cost vectors per stock (cost feasibility checked by exact pinned DP). It counts stocks with both outer phases R and L, and realizes the sharp equality. This is finite supporting control, not the proof of the all-size result.

No change to the ES conjecture status outside the stated subclass.