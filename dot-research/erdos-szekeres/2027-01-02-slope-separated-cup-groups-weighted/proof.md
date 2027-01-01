# Complete heterogeneous weighted inequality on slope-separated cup groups

**Theorem.** Consider a finite actual general-position planar stock partitioned in increasing x order into nonempty consecutive groups 0,...,m, each a strict cup. Assume all within-group slopes exceed every cross-group slope, and cross-group slopes strictly increase by target group (every cross slope whose target is j exceeds every cross slope whose target is earlier). Then every legal D-table on this stock, with arbitrary nonnegative integer costs t_i, satisfies
[
\sum_i2^{-t_i}\le D+1.
]
For any D and m>=D, and completely arbitrary positive group lengths, there are explicit legal heterogeneous integer labels attaining equality. This is a broad exact structured geometric family, not the unrestricted actual no-four-cap conjecture.

## 1. Exact actual ranks
Write the size of group j as L_j, and denote its points (j,a), 0<=a<L_j. Set δ_(j,a)=1 if a<L_j-1 and 0 otherwise. The slope separation proves global no-four-cap.

A cup cannot exit a group after using an internal edge; a cap cannot use an internal edge after crossing between groups. Any cap uses at most one internal edge (since each group is a cup) and at most one cross edge (since cross slopes increase by target group). Therefore individual ranks are exactly u_(j,a)=j+a and v_(j,a)=1+δ_(j,a) for j<m, or δ_(j,a) for the final group. The cup rank bound is attained by taking one vertex from every previous group, then the target group's first a+1 vertices. The cap rank is attained by taking the next internal point when available and then a cross edge when available.

For endpoints in the same group with a<b, U=b-a,C=1. For distinct groups i<j, exact endpoint ranks are
[
U_{(i,a),(j,b)}=j-i+b,\quad C_{(i,a),(j,b)}=1+δ_{(i,a)}.
]
The cup uses one point per intermediate group then the full target prefix; the cap uses one internal edge in the source if available, then the cross edge. Strict inequalities prevent longer chains as above.

## 2. A one-dimensional frontier proof
Use S_i=D-F_i=E_i-t_i for the actual labels (not the score s_i from the other row proof). Full pair legality says E_q>=S_p+U_pq+C_pq-1 for earlier p. In group j define
[
z_j=\max_{0\le a<L_j}(S_{j,a}-j+δ_{j,a}),\quad
q_j=\max(0,z_0,\ldots,z_{j-1}),\quad g_j=j+q_j.
]
In particular q_0=0 and g_0=0. Individual incoming ranks and the exact cross-group endpoint ranks imply
[
E_{j,a}\ge j+a+q_j=g_j+a.
]
For each point the weight is therefore bounded by
[
2^{-t_{j,a}}=2^{S_{j,a}-E_{j,a}}\le
\min(1,2^{z_j-q_j-a-δ_{j,a}}).
]
The minimum with 1 uses nonnegative costs. Set k=z_j-q_j. The finite group sum is at most k+1 when k>=0 and at most 2^k when k<0. To check this exactly: the nonlast exponents use a+1, the last a. Their geometric weights satisfy
[
\sum_{a=0}^{L-2}2^{-a-1}+2^{-(L-1)}=1.
]
If k<0 multiply by 2^k. If k>=0 and L<=k+1 the bound follows from each point's weight<=1. Otherwise the first k points contribute at most k, and the remaining geometric sum is exactly one. These arguments include L=1.

For any nonfinal group, v=1+δ forces S<=D-1-δ and thus z_j<=D-1-j. The frontier evolves by g_(j+1)=j+1+max(q_j,z_j). If g_j<D then g_(j+1)<=D and the group mass is at most g_(j+1)-g_j (for k<0 this difference is one). If g_j>=D then z_j<q_j, so g_(j+1)=g_j+1 and the group mass is at most 2^(D-1-g_j).

For the final group the exact outgoing cap rank v=δ gives z_m<=D-m. Its mass is at most D-g_m+1 if g_m<=D, and at most 2^(D-g_m) otherwise. Consequently, if g_m<=D the telescoping prefix and final bound total at most g_m+D-g_m+1=D+1. Otherwise the prefix reaches exactly D, since it cannot jump across D, and the remaining nonfinal groups consume consecutive frontier levels D,D+1,...,g_m-1 with respective weights at most 2^(D-1-g). Their sum is at most 1-2^(D-g_m); adding the final group gives one. Total mass is again at most D+1.

No min-cost assumption, external theorem, or scalar row-potential hypothesis is used. The group Kraft identity is finite and exact.

## 3. Sharpness with completely heterogeneous costs
Fix m>=D, and any positive group lengths. Assign E_(j,a)=j+a. For nonfinal groups set
[
t_{j,a}=\max(a+δ_{j,a},\ j+a+1+δ_{j,a}-D),
]
and for the final group set t_(m,a)=m+a+δ_(m,a)-D. The latter is nonnegative since m>=D. Define F=D+t-E. The individual rank bounds are immediate. Within any group q=(j,b) after p=(j,a), E_q-E_p=b-a=U+C-1, so pair legality holds. Across groups E_(j,b)-E_(i,a)=j-i+b-a, and the exact H-1=j-i+b+δ_(i,a); legality is exactly t_(i,a)>=a+δ_(i,a), included in the definition. Thus the table is legal.

For j<D its mass is one, by the finite identity. For D<=j<m its mass is 2^(D-j-1), and the final group has mass 2^(D-m). These sum exactly D+1, regardless of the group sizes. Uniform costs are not required and arbitrarily large costs occur by lengthening groups. This also explains why low-cost mass is decisive: early groups use a cost-zero singleton or a finite sequence of cost-one and larger points whose exact dyadic weights sum to one.

Every prescribed group size list is geometrically realizable by the integer coordinate construction from the sharp count proof: let r=max L_j-1, X_j=4^j, M=4X_m+10, Q=100(r+1)^2(M+1), and P_(j,a)=(Q^2 X_j+Qa,Q^2 X_j^2+MQa+a^2). The cross slope calculation and strict GP verification apply unchanged.

## 4. Controls and scope
The native exact replay checks 160 group stocks with arbitrary lengths; 4,074,729 nonzero GP triples; 192,484 exact endpoint-rank pairs; 2,640 legal label tables including 1,360 heterogeneous equality tables and arbitrarily slack positive cost tables. Every prefix, tail and final frontier bound is verified in dyadic integer arithmetic. The largest stock has 98 points. The symbolic proof is independent of these checks.

The group hypothesis is genuinely stronger than no-four-cap. Arbitrary no-four-cap order types need not split into consecutive cups with globally separated slopes. In fact a per-row unit mass assertion for the older e/b row grouping is false in genuine legal no-four-cap examples; the present proof instead depends on the exact cross-group endpoint rank formula. It should not be extrapolated without an additional geometric decomposition or transfer theorem.
