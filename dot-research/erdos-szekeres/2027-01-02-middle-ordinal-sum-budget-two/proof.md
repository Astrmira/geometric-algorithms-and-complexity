# Sharp pinned G2 mass for an ordinal sum of middle antichains, any height and masses

Status: PROVED. This is an all-size one-sided budget-two theorem extending to arbitrary height in a different direction from the middle-height-two no-isolation theorem (at height two the latter allows noncomplete cross comparisons). It permits arbitrary numbers of levels and arbitrary population of every level. The arbitrary one-sided pinned G2 problem remains open.

## 1. Model and result

Anchors a=(0,0), b=(1,0); actual distinct-x general-position stock above ab and between anchors in x. As before U_{ij},C_{ij} are maximum cup/cap edge counts, H=U+C. Let positive integer fees t_i>=1 and pinned budget
  G=max_J [sum_{adjacent a,J,b}(H_{ij}-1)-1-sum_{i in J}t_i],
including empty J. Assume G<=2. The middle strict poset is i<_{M}j iff r_i<r_j and s_i>s_j, where r=x/y,s=(1-x)/y. It is an actual two-order intersection, as in the previous incidence factorization.

Suppose it is an ordinal sum of nonempty antichains X_0,...,X_{k-1}. That is, there is no M comparison inside a level, and *every* pair from levels p<q is M in that direction. In particular all x order of an earlier level precedes all x order of any later level. The result is
    sum_i 2^(-t_i) <= 2.
For k=1 this is the prior compatible-order G2 theorem. For k>=2, the nonempty middle order and G<=2 imply H_ab=4 (all comparable chains are strict cups); hence G=2. The upper bound 2 is sharp in this class.

## 2. Exact potential constraint

From the earlier middle-poset packet, or directly set d_a=0 and d_j=max_{i<j}(d_i+H_ij-1-t_i), t_a=0, and G=d_b-1. The choice A_i=d_i-1, B_i=t_i-A_i+1 gives
  A_i>=alpha_i=H_ai-2, B_i>=beta_i=H_ib-2,
  B_i+A_j>=H_ij for every interior i<j,
  A_i+B_i=t_i+1.
The endpoint inequality at b follows from d_b<=3. All quantities are integers. These are exact necessary conditions; conversely with H_ab<=4 the displayed inequalities suffice for G<=2 by induction over ordered path edges. We only need necessity here.

For a level X_p, define alpha_i^p=H^p_ai-2, beta_i^p=H^p_ib-2, h_i^p=alpha_i^p+beta_i^p in the restricted stock X_p plus anchors. Since no pair in one level is M, this is compatible-order and its product Kraft bound is
  sum_{i in X_p}2^(-h_i^p)<=1.

Let the residual integer potentials be
  a_p=min_{i in X_p}(A_i-alpha_i^p), b_p=min_{i in X_p}(B_i-beta_i^p).
By restriction, they are nonnegative. Moreover
  a_p>=1 for p>0, b_p>=1 for p<k-1.
Indeed every vertex of a nonfirst level has an incoming M edge in the actual full stock, and every vertex of a nonlast level has an outgoing M edge. The earlier one-unit cap extension lemma gives H_ai>=H_ai^p+1 in the former case and H_ib>=H_ib^p+1 in the latter. Recall the proof: within a compatible level every interior edge of a cap a-to-i is R; prepend an actual incoming M before its first interior vertex, after the anchor edge, with slopes strictly decreasing. Dually a cap i-to-b has only L interior edges; append an actual outgoing M and then b. These produce true longer caps, because at a shared endpoint the slope classes satisfy R<q<M<l<L where q is the slope to b and l the slope from a. Cup ranks do not decrease.

## 3. Cross-level gain, retaining all local ranks

Let i in X_p and j in X_q, p<q. We prove the central inequality
  H_ij >= beta_i^p + alpha_j^q + (q-p+1).              (1)

To see it, decompose the four restricted anchor ranks (all nonnegative interior-step maxima):
  d_i=U^p_ib-1, c_i=C^p_ib-1,
  e_j=U^q_aj-1, f_j=C^q_aj-1.
Then beta_i^p=d_i+c_i and alpha_j^q=e_j+f_j. For clarity, in a compatible one-sided stock the interior edges of any cup i-to-b are all R, any cap i-to-b all L, any cup a-to-j all L, and any cap a-to-j all R. For example the cup i-to-b has every interior edge below the mean slope of the remaining endpoint tail, so it lies below q at the head (and tail); the cap i-to-b has every interior edge above that mean, and cannot be M by compatibility, so is L. The two from a use the mean of the preceding anchor part symmetrically. Distinct slopes for shared endpoints follow from general position. Removing the anchor edge from each maximizer gives an actual subchain of the prescribed kind and step length.

First construct a cup i-to-j:
* use the entire d_i-step local R cup from i to some terminal vertex u in X_p;
* take one arbitrary point in each of the q-p-1 intermediate levels, then the first vertex v of a local e_j-step L cup ending j in X_q. The segment u,...,v is a q-p-edge M chain because all cross pairs are comparable. The full-stock H_ab<=4 implies every M chain has strictly increasing slopes; otherwise two consecutive descending M edges would extend with a,b to a four-edge cap and give H_ab>=5;
* concatenate the e_j-step local L cup from v to j.
At u, the preceding R edge (if any) is below q_u and the next M edge is above q_u. At v the preceding M edge is below l_v and the following L edge (if any) above l_v. Thus all concatenations strictly increase slope. All vertices increase in x, including zero local legs and zero intermediate levels. We obtain U_ij>=d_i+e_j+q-p.

Next construct a cap i-to-j:
* the entire c_i-step local L cap from i to u' in X_p;
* the direct M edge u' to v' in X_q, where v' is the first vertex of a local f_j-step R cap ending j;
* the entire f_j-step local R cap.
At u' an incoming L edge (if any) is above l_u', while M below l_u'. At v' the M edge is above q_v' and the outgoing R edge (if any) below q_v'. Each local chain is decreasing, so the concatenation is an actual cap, of c_i+f_j+1 edges. Therefore C_ij>=c_i+f_j+1. Adding proves (1). The cup and cap maximizers are independent; we do not require a simultaneous choice of their local endpoints.

Combine (1) with B_i+A_j>=H_ij. Subtract the two local anchor ranks and minimize independently over i in X_p and j in X_q (all these pairs exist as written):
    b_p+a_q>=q-p+1      for every p<q.               (2)
This is where complete inter-level comparability is used essentially. It is not enough that one M edge between the levels exists.

## 4. One-dimensional residual Kraft, including zero endpoint fees

For every i in X_p,
  t_i=A_i+B_i-1>=h_i^p+a_p+b_p-1.
The compatible-level Kraft inequality consequently yields
  sum_{i in X_p}2^(-t_i) <= 2^(1-a_p-b_p).           (3)
To sum the residuals, the following elementary sharp lattice bound includes the endpoint degeneracies that a direct positive-fee reduction to the convex-interior theorem would miss.

Let k>=2, nonnegative integers a_p,b_p, 0<=p<=k-1, satisfy (2), a_p>=1 for p>0 and b_p>=1 for p<k-1. Define a'_p=a_p-1 if p>0, else a_p; and b'_p=b_p-1 if p<k-1, else b_p. They are nonnegative and (2) implies b'_p+a'_q>=q-p-1 for p<q. Hence the closed intervals
   I_p=[p-a'_p-1/2, p+b'_p+1/2]
intersect pairwise: for p<q the left endpoint of I_q is no larger than the right endpoint of I_p, and the reverse overlap follows since each contains its own center. Their total intersection is nonempty (finite intervals), and we can clamp a point z of it to [0,k-1], because all intervals contain their own integer center. From z in I_p,
  a'_p+b'_p >= E(p)=max(0,ceil(|p-z|-1/2)).
For an interior level a_p+b_p-1=a'_p+b'_p+1, and at either endpoint it is a'_p+b'_p. The two endpoint fees may be zero, which is allowed in this auxiliary bound, not in the original input.

Define W(p)=2^(-1-E(p)) for all integer p. The infinite lattice sum is at most 2: if z is half-integral but not integral, there are two central terms 1/2 and geometric tails of total 1/2 on each side; otherwise there is one central 1/2 and geometric tails of total 1/2 on each side, sum 3/2. (At integer z this latter case also applies.) Because z>=0, for j>=1, E(-j)=E(0)+j, so sum_{p<0} W(p)=W(0). Likewise z<=k-1 gives sum_{p>=k} W(p)=W(k-1). Thus we may double the two endpoint terms without exceeding the infinite sum: outside tails are *exactly* the respective extra terms. Therefore
  sum_{p=0}^{k-1}2^(1-a_p-b_p)
  <= 2W(0)+sum_{0<p<k-1}W(p)+2W(k-1)
  = sum_{p in Z}W(p) <= 2.                          (4)
This also covers k=2 when the interior sum is empty; no positivity of a_p+b_p-1 at the endpoints is assumed. Combining (3),(4) proves the result.

The sharp equality construction from the middle-height-two packet (two levels of two vertices each, all four cross M, each original fee 1) gives mass 2 and G=2. Total middle chains with four or more points can also achieve the lattice equality by the convex-interior construction; the present theorem does not require the input itself in convex position.

## 5. Verification scope

The native replay uses two independent families of genuine homogeneous-rational stocks. Ordinal layers are generated in r,s coordinates with disjoint increasing r bands and decreasing s bands between levels and strictly jointly increasing r,s within a level. It enforces the true H_ab=4 and full general position; widely different r step sizes inside levels give either original x ordering and hence genuine R or L comparisons within levels. The other family filters arbitrary actual one-sided integer stocks by their exact middle relation. It checks every cross-level cup-cap lower bound against full original slope ranks and independently computed restricted stock ranks, then computes feasible costs with exact pinned DP, verifies the residual inequalities and lattice mass, and records both-phase examples and equality. The proofs above are all-size; finite controls do not resolve stocks whose middle poset is not an ordinal sum of antichains.