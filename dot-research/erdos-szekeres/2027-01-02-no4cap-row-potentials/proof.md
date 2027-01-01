# No-four-cap heterogeneous weighted inequality, minimum cost two

**Theorem.** In the actual planar general-position weighted stretch table, suppose every actual outgoing cap rank is at most two edges, and every nonnegative integer cost t_i=E_i+F_i-D is at least 2. Then the heterogeneous weighted inequality sum_i 2^(-t_i) <= D+1 holds for all integers D>=0. This is an exact weighted special family, not the complete ES or coefficient conjecture.

Order points by increasing distinct x. Write u_i and v_i for actual maximum cup ending and cap starting edge lengths; write U_ij, C_ij for corresponding endpoint ranks, H_ij=U_ij+C_ij. Legal tables satisfy E_i>=u_i, F_i>=v_i, F_i+E_j>=D+H_ij-1 for i<j. Consequently E_j>=E_i+H_ij-1-t_i. The singleton case is permitted throughout.

## Edge scores
For an increasing vertex sequence ending at i let its score be the number of edges minus the sum of t_p at internal descent vertices (the incoming slope is larger than the outgoing slope). Define e_i as the maximum score, including singleton score zero. Label an edge p->q type 2 if it begins a two-edge cap p,q,r for some r>q; otherwise label it type 1. Define b_i as the maximum score over sequences ending in a type 1 edge or the singleton i.

Then 0<=b_i<=e_i<=E_i. For the final inequality, split any sequence at its strict descent vertices d_1,...,d_k. The initial cup segment contributes at most u_(d_1); for each subsequent cup segment from d_j to d_(j+1) (or final i), its number of edges is at most U<=H-1, since every distinct pair has C>=1. Applying the legal recurrence at each d_j pays exactly t_(d_j). If no descent exists, the score is bounded by u_i. All singleton scores are bounded by E_i. Put s_i=e_i-t_i; then s_i<=D-F_i<=D-v_i.

Type 2 edge i->j: by definition there is k>j with slope(i,j)>slope(j,k). Every h<i has slope(h,i)<slope(i,j), because the reverse strict inequality would give a forbidden 4-cap (equality excluded by general position). Thus any maximal-score sequence ending at i extends without descent, and e_j>=e_i+1. Moreover v_i=2.
Type 1 edge i->j: every sequence ending at i with last edge type 1 extends without descent, by the edge definition. Every e_i sequence extends paying at most t_i. Both extended sequences end in a type 1 edge. Thus b_j>=max(b_i,s_i)+1. A singleton likewise extends with no descent.

For the actual last point L every incoming edge is type 1, so b_L=e_L and b_L>b_i for every i<L. For each nonlast point i, v_i>=1, hence s_i<=D-1. A point with an outgoing type 2 edge has s_i<=D-2.

## Regular points
Define y_i=max(b_i,s_i), an integer between 0 and e_i. Call a point regular if y_i<D. For each row y=0,...,D-1 keep the running maximum M_y over e_p from previous points p with y_p>=y, using -infinity for the empty maximum. For a regular point i and chosen row y=y_i, every previous point p contributing to M_y must have edge p->i type 2: a type 1 edge would force b_i>=y_p+1>=y+1, contrary to b_i<=y. Hence M_y<e_i (including the empty case).

Define the row potential pi_y(M)=0 if M<y, 1/4 if M=y, 1/2 if M=y+1, and 1-2^(y-M) if M>=y+2. It is nondecreasing and bounded above by 1. When the point updates its chosen row to e_i, the increase is at least 1/4 for e_i=y or y+1, covering 2^(-t_i)<=1/4. For e_i>=y+2 the increase is at least 2^(y-e_i)>=2^(s_i-e_i)=2^(-t_i). Update every eligible row y<=y_i at every point, even tail points. All increments are nonnegative; charging just one row per regular point gives regular mass <=D. If D=0 there are no regular points and no rows.

## Tail points
Every tail point (y_i>=D) has b_i>=D. Indeed a nonlast point has s_i<=D-1; for the last point s_L=e_L-t_L<=b_L. Group tail points by their common b_i=h>=D. Inside each group, any forward edge must be type 2 (type 1 would strictly increase b). Thus successive e values are increasing integers and the j-th point's e is >=h+j-1. Every point of a group except its own last has an outgoing type 2 edge, hence s<=D-2. If the group does not contain the actual last point L, its last member has s<=D-1. A group of size k therefore has total mass <= the sum over j=0,...,k-2 of 2^(D-2-h-j), plus 2^(D-1-h-(k-1)), exactly 2^(D-1-h), including k=1.

The actual last point L has b_L=e_L strictly larger than every earlier b. If b_L<D no tail exists. Otherwise L is the unique member of its highest group, and has mass 2^(s_L-b_L)<=2^(D-b_L), since s_L<=D (v_L=0). Summing the bounds of groups h=D,...,b_L-1 (including empty groups at zero cost) gives <=1-2^(D-b_L). Adding L yields tail mass <=1, even for D=0 or b_L=D. Combined mass is <=D+1.

All arguments use actual geometric cap exclusion, integer costs, and exact legal pair inequalities. No external ES theorem, spectral price, or finite computational evidence is needed. Controls separately check exact DP scores, edge implications, each charged dyadic row increment and tail group bound on genuine GP samples; they are not used as proof.
