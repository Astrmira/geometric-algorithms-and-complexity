# A true three-cycle collective obstruction in arbitrarily small-slack 3D ANN

## Result and scope
For every real 0<ε≤1/20, set E=ε² and λ=1+E/2. There is an explicit six-neighbor stock in R³, source at origin, whose individually mandatory count is exactly 3 but minimum collectively admissible external λ-sink neighbor count is exactly 5. Three explicit bad queries have acceptable-neighbor sets forming a directed three-cycle on the nonmandatory targets, with no guard accepted. The target/query spherical midpoints for these three rows all have pairwise angular distance strictly smaller than α_λ. Thus arbitrary active/private coverage rows cannot simply be replaced by the strict midpoint packing argument for individually mandatory targets. This is a genuine Euclidean all-query counterexample to a mandatory-only characterization, **not** a counterexample to the higher-dimensional global worst-degree packing conjecture P.

## Explicit rational stock and queries
Let
    x₀=(7/20,0), x₁=(-7/40,303/1000), x₂=(-7/40,-303/1000),
and t_i=(11/7)R x_i with planar rotation R=[[3/5,-4/5],[4/5,3/5]]. Put b=39/100 and a=13/50. The six inverted neighbors are
    w_i=(ε x_i,1),    g_i=(2ε x_i,1−b E),  i=0,1,2.
The actual original sites are the corresponding inversions p=w/||w||². They are distinct nonzero Euclidean points. Source is 0. For any tested target w and horizontal vector t define v=(ε t,1), score S=v·w and
    h=S−a E,   q=v/(2h) .
For our tests h>0. A neighbor z is strictly improving at q precisely when v·z>h. The target is truly bad at q (||q||>λ||q-p||) iff
    δ||v||²||w||² < 4 h a E,
where δ=1−λ⁻². This follows by substituting q,p into δ||q||²−2q·p+||p||²<0 and clearing positive factors. Note δ/E=(1+E/4)/(1+E+E²/4)≤1.

### Three cycle rows, none accepts a guard
For target w_i choose t=t_i. Dot scores relative to w_i are exact E times the affine differences x_i·t_i−x_j·t_i. Their table (columns j=0,1,2) is
    [0, 3993/100000, 30657/100000]
    [2681943/8750000, 0, 696597/17500000]
    [348843/8750000, 5362797/17500000, 0].
Thus exactly the two listed edges {w₀,w₁}, {w₁,w₂}, {w₂,w₀} strictly improve at the corresponding q. Every guard g_j has loss relative to w_i at least b−x_i·t_i because w_i is the largest of the three target projections, and b−x_i·t_i≥.39−.1155=.2745>a=.26. Hence no guard improves at any of the three rows. These are truly bad queries: ||x_i||²≤1/8, ||t_i||²<1/3, so
    ||v||²||w_i||² ≤ (1+E/3)(1+E/8) < 1+E/2.
Meanwhile h≥1−aE gives 4a h≥(26/25)(1−13E/50)>1+E/2 for E≤1/400. Therefore the above open bad-disk condition holds. Any admissible neighbor set must select at least two of the three w targets.

### All three guards are individually mandatory
For target g_i choose t=10x_i. Its score is 1+E(20||x_i||²−b), while w_i's is 1+10E||x_i||². Thus the guard exceeds w_i by E(10||x_i||²−b)>aE; all other dot products x_i·x_j are negative, giving even smaller scores for the other target/guard sites. The only improving neighbor is g_i. This q is also bad: ||v||²≤1+(25/2)E, ||g_i||²=(1−bE)²+4E||x_i||²≤1, while h>1. For E≤1/400, 1+(25/2)E≤1.03125<26/25=4a, so the strict bad-disk criterion holds. Removing any guard therefore fails.

## Every w target is individually dispensable, over all queries
Now omit w_i while retaining the other two targets w_j,w_k and all three guards. Show the full retained sink polyhedron misses the actual open bad disk of p_i. Let n_i²=||w_i||²=1+E||x_i||², L₀=λ²/(λ²−1), and let a_c=L₀ p_i be the disk center with radius² λ²||p_i||²/(λ²−1)². Consider the intersection q* of the three active retained planes
    2q*·w_j=2q*·w_k=2q*·g_i=1.
Existence and uniqueness follow from the noncollinear tangent triangle. Set z=q*_3 and A=ε q*_{tan}·x_i. Since x_i+x_j+x_k=0, the first two equations sum to −A+2z=1 and the third is 2A+(1−bE)z=1/2. Hence
    z=5/[2(5−bE)],    A=bE/(5−bE).
Let v_i solve v_i·x_i=1, v_i·(x_j−x_k)=0; then q*_{tan}=(bε/(5−bE))v_i. Both other guard inequalities are strictly feasible because
    q*·g_j=1−(1+bE)z<1/2,
and similarly k, while the three specified retained planes are active.

### Exact KKT positivity on a uniform small-parameter interval
Write v_i=A_i x_i+B_i(x_j−x_k). Solving the two-dimensional rational linear equations gives A₀=400/49, B₀=0; A₁=A₂=4082600/499849, B₁=−2200/1499547, B₂=+2200/1499547 (cyclic j=i+1,k=i+2). Thus 0<A_i<9 and |B_i|<1.
Let L=E L₀/n_i², C=bE/(5−bE), and scale the desired KKT multipliers by μ=2Eℓ, so that E(a_c−q*)=μ_j w_j+μ_k w_k+μ_g g_i. Divide its horizontal equations by ε. The horizontal right-hand side becomes (L−C A_i)x_i−C B_i(x_j−x_k); the vertical coordinate is L−Ez. Writing s=μ_j+μ_k and d=μ_j−μ_k, solve
    μ_g=(3L−Ez−2C A_i)/(5−bE),
    s=L−Ez−(1−bE)μ_g,
    d=−2C B_i.
For E≤1/16 (more than our claimed range), 99/100≤L≤21/20: E L₀=(1+E+E²/4)/(1+E/4) lies between 1 and 1+3E/4+E²/16, and n_i²≤1+E/8. Also z≤51/100, C≤1/200. Therefore μ_g>0 (numerator ≥2.97−.032−.09>0), μ_g<.64 (upper numerator 3.15 divided by 5−.39/16), s≥.99−.032−.64>.3 and |d|≤.01. Thus both μ_j,μ_k=(s±d)/2 are strictly positive. Since the point is feasible and all active multipliers are positive, it is the exact Euclidean projection of a_c onto the retained polyhedron.

The squared projection distance minus bad-disk radius² simplifies exactly:
    ||a_c−q*||²−radius² = ||q*||²+L₀(1−2q*·w_i)/n_i²
                          = ||q*||²−3b L/(5−bE).
Since z>1/2, this is at least 1/4−(117/100)(21/20)/(5−39/1600)>0 (39312<39805 after clearing denominators). Thus the open bad disk is disjoint from the retained sink polyhedron. Every retained target is covered by its own constraint, so removing w_i alone is admissible across every query, not just the three designated ones. This proves the exact minimum 5 (three mandatory guards plus at least two target members; a size-five set is obtained by removing any one target individually).

## Midpoint cluster lies strictly inside one packing separation
Let r_i=w_i/||w_i|| and u_i=(εt_i,1)/||(εt_i,1)|| at the cycle rows, and M_i=(r_i+u_i)/||r_i+u_i||. The local arithmetic midpoint m_i=(x_i+t_i)/2 has exact pair squared distances 7532397/15312500 (pairs 0–1,0–2) and 3764169/7656250 (pair 1–2), all <.492. We verify the transferred spherical distances strictly less than α_λ throughout E≤1/400.
Write normalization factors a_i=1/√(1+E||x_i||²), b_i=1/√(1+E||t_i||²), S_i=(a_i x_i+b_i t_i)/2 and L_i=||(r_i+u_i)/2||≥(a_i+b_i)/2≥1−E/6. Since ||x_i||<3/8, ||t_i||<3/5, and 1−(1+s)⁻¹/²≤s/2 for s≥0, ||S_i−m_i||≤E/12. Also ||m_i||<1/2 and L_i≤1. Thus horizontal coordinate H_i of M_i satisfies
    ||H_i/ε−m_i|| ≤ E/[6(1−E/6)] < E/5.
Consequently any pair has ||H_i−H_j||/ε<.702+2E/5≤.703, and ||H_i||≤.501ε. Its positive vertical component is Z_i=√(1−||H_i||²)>.999. Using the difference-of-squares identity,
    |Z_i−Z_j| ≤ ((||H_i||+||H_j||)/(Z_i+Z_j)) ||H_i−H_j|| ≤ ε||H_i−H_j|| .
Therefore ||M_i−M_j||²/E < .703²(1+E) < .496 for E≤1/400. The squared chord threshold at α_λ is
    2(1−cos α_λ)=1−λ⁻¹=E/[2(1+E/2)] > .499 E .
Thus all three cycle midpoints have angular distance strictly less than α_λ, as claimed.

## Interpretation
This stock exhibits a genuinely directed cycle in the query-coverage incidence and a collective requirement even though none of its three cycle targets is independently indispensable. The affine tangent model is an explanation, but every inequality above concerns the real three-dimensional inverted stock or its actual Apollonius disks. The uniform ε range is explicit; exact small-parameter numerical controls are supplementary. The construction neither proves nor refutes the full worst-case collective degree versus spherical packing P, whose packing scale diverges as λ↓1 in d=3. It does refute the inference from maximum individually mandatory count to a bound on arbitrary collective certificates and supplies a concrete motif for higher-dimensional investigations.
