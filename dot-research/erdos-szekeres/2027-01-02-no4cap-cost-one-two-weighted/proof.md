# Complete weighted theorem for actual no-four-cap stocks with costs in {1,2}

Let P be finite actual general-position, x-ordered, with no four-cap. Use any legal labels E,F,t,D with each t_i in {1,2}, full pair E_j+F_i>=D+U_ij+C_ij−1, and individual E_i>=u_i, F_i>=v_i. We prove W=Σ2^(−t_i)<=D+1 for every nonnegative integer D. This is a genuine heterogeneous minimum-cost-one subclass theorem, not just uniform cardinal count.

Use the maximal backward actual edge-state model: A_(h,i)=min(E_i,min_(j>i)[A_(i,j)−1+t_i*1(s_hi>s_ij)]), λ_i singleton value min(E_i,min_j(A_(i,j)−1)); e_i max over singleton and incoming states. The established pure-cup identity λ_i=min(E_i,min_(j>i)(E_j−U_ij))>=S_i=E_i−t_i gives row y_i=λ_i. We use exact extension constraints: a type-two edge i->j (starts cap2) exceeds all incoming slopes at i, so e_j>=e_i+1; a type-one edge has λ_j>=λ_i+1, by prepending to all future cups.

## 1. Three-cell rows and the propagation pattern

Every equal-λ row y is an x-ordered strict cup, all internal edges type two, and e values strictly increase. Since y=λ<=e<=E<=λ+t<=y+2, each row has at most three points. If its mass exceeds one it has exactly three members p_0<p_1<q, e=(y,y+1,y+2), costs (1,1,2) (the two cost-one members must have e offsets 0,1). In particular S_(p_1)=y, and e_(p_1)=y+1. Its excess is exactly 1/4.

Call a row **propagating** if it has three members p_0<p_1<q, e=(y,y+1,y+2), and S_(p_1)=y, without imposing t_(p_1)=1. An overfull row is propagating. In particular the three rank slots are exact even if the second point has E=e+1 and cost two.

## 2. Next-row compensation, including actual interleaving

For a propagating row y, the established actual bottleneck-cup witness theorem gives a point r in row y+1 with p,q,r a cap for every earlier member p of row y. Choose r as the first point of row y+1 **after q**, not the first point globally: this is possible because any earlier member of the same next row after q forms a cup q,z,r (its edge to r is type two), hence its q-outgoing slope is even smaller and preserves all the caps. The witness exists because e_q>λ_q.

Any member z of row y+1 earlier than q has type-two edge z->q (a type-one edge would force λ_q>=λ_z+1). Hence e_z+1<=e_q=y+2, and e_z>=y+1. All e in that next row are distinct, so there is at most one such earlier z. Also no member of row y+1 precedes p=p_1, for the analogous edge to p would force e_p>=y+2. Consequently r is either first or second in row y+1, and p precedes all members of that next row.

Write B for row y+1. Every z in B after r has t_z>=2. To prove this, if t_z=1 then E_z<=λ_z+1=y+2. The same-row edge r->z is type two and exceeds all incoming slopes at r, so p,r,z and q,r,z are cups. Also p,q,r is a cap. If p,q,z is a cap, then U_pz>=2 via r, C_pz=2 via q, and the valid pair inequality with S_p=y gives E_z>=y+3, contradiction. If p,q,z is a cup, the same-row type-two edge p->q permits extension from the maximal actual state e_p=y+1, and then q->z extends again without descent. Therefore e_z>=y+3, contradiction. This proof uses S_p=y and e_p=y+1, not t_p=1 or E_p=e_p.

If r is second in B, let z_0 be its earlier member. Since p precedes all of B and z_0->r is type two, p,z_0,r is a cup, so U_pr>=2; the shared cap via q gives C_pr=2. Pair legality with S_p=y implies E_r>=y+3. Hence t_r>=2 as its row is y+1. If r is first in B, it alone may have cost one. Thus B has at most one cost-one member, and if present, that member is first. Every row has at most three points, so mass(B)<=1.

If mass(B)<1, the weights are multiples of 1/4, hence mass(B)<=3/4. If mass(B)=1, it must have exactly three members, costs (1,2,2); the alternative two cost-one members has been excluded, and four cost-two members are impossible. Their e values necessarily are (y+1,y+2,y+3). Show the second member z_1 satisfies S_(z_1)=y+1: when r is second, the preceding rank bound E_r>=y+3 proves it since t_r=2 and E_r<=λ_r+2. When r is first, z_1 lies after r and the same two cases above give E_z1>=y+3 (the argument actually proved this rank bound, not merely exclusion of cost one). Again t_z1=2 forces equality. Thus B itself is propagating.

## 3. Global amortization and tail

An overfull regular row y<D cannot be top regular row y=D−1: its nonlast p_1 has v>=2 as it starts a type-two within-row edge, so S_(p_1)<=D−2<y. More generally no propagating row can be the top regular row, regardless of its mass.

Start at the smallest unassigned overfull regular row, contributing at most 1+1/4. Its following row exists and is either mass<=3/4, or mass=1 and propagating, in which case repeat the exact same argument. Propagation must terminate by the top regular row, because that row cannot be propagating. All intermediate rows cost <=1, and the last spare >=1/4 pays the initial excess. Thus this contiguous interval of regular rows costs at most its integer length. Restart after its terminal row. These intervals are disjoint; any regular row outside them has mass<=1, and empty rows cost zero. Total regular mass <=D.

For completeness tail y>=D has mass<=1 by the established no-four-cap tail comb: within a same row, e scores are distinct integers >=y; nonfinal group members have v>=2 so their weight is <=2^(D−2−e), the last group member if not the actual final point has v>=1 so weight <=2^(D−1−e). The finite geometric comb bounds this nonfinal group's mass by 2^(D−1−y). The actual final point has λ=e=E and is the unique largest row Y (every incoming edge is type one), with weight <=2^(D−Y). Summing over D<=y<Y and adding final gives <=1. For D=0 the regular part is empty; the same tail argument or ordinary rank Kraft suffices.

Hence W<=D+1. No assumptions of slope-separated groups, canonical minimal or maximal E, first-global witness, or a fixed two-row compensation bound are needed. The proof explicitly handles an arbitrary-length chain of mass-one intermediate rows before the terminal spare. Its special hypothesis max cost two is essential to the three-cell argument; the min-one theorem with arbitrary larger costs remains open.

Sharpness: the uniform cost-one slope-separated stock with 2D+2 points (already known) has W=D+1 simultaneously for all D. The new statement is that **any mixture of actual costs one and two** satisfies the same sharp weighted bound, not merely uniform cost-one stock or minimum-cost-two stocks.
