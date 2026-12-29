# Bounded prescribed prices can force a dimension jump for identity navigation tables
## Scope
For a finite m by m strict improving-incidence table, candidate x_i improves towards target y_j at source 0 iff x_i dot y_j > ||x_i||²/2. Write d0 for minimum unconstrained incidence dimension and d(r,s) for the minimum real realization dimension with both positive candidate norms r_i and target norms s_j prescribed. The negative entries are non-improving; our upper construction makes all negative comparisons strict too. The previous two-sided-price note gave unbounded d(r,s) with very widely separated prices. Here the norms lie in a fixed multiplicative range (both candidates and targets combined); a genuine dimension jump survives even in that regime. We do not claim an unbounded dimension jump with bounded length spread or resolve the optimal dimension.

## Theorem
There are rational prescribed radii for the m by m identity incidence table, m >= 3, with combined length spread less than 2e and d0 = 2, such that d(r,s) >= 4 for all sufficiently large m, yet d(r,s) <= 1040 for every m. The upper realization can have rational coordinates and strict comparisons. The lower threshold is qualitative (no explicit m0 claimed).

Put a_i=(1+1/m)^i, r_i=2a_i, s_i=a_i/(1-epsilon), epsilon=1/(2m^8). All are positive rational. The min and max combined lengths are s_1 and r_m; their ratio 2(1-epsilon)(1+1/m)^(m-1) < 2e. Thus combined SQUARED-price spread is less than 4e².

With free norms, placing unit candidates and proportional targets at distinct circle directions, with threshold chosen strictly between their largest off-diagonal dot and 1, realizes the identity. In one dimension all nonzero candidates on the same side of the origin have nested improving-target sets, so three distinct singleton improving-target sets are impossible. Thus d0=2.

## 1. Price-imposed metric separation
In any realization, write x_i=r_i u_i, y_i=s_i w_i for unit directions. Diagonal positivity yields u_i dot w_i > 1-epsilon, hence ||u_i-w_i|| < m^-4. For i<j the negative entry (j,i) is automatically feasible; the entry (i,j) requires u_i dot w_j <= (1-epsilon)(1+1/m)^-(j-i). Thus, setting h=j-i,
   
  1-u_i dot u_j >= 1-(1+1/m)^-h - m^-4 >= h/(4m).

The last inequality follows from Bernoulli: (1+1/m)^h >= 1+h/m, so 1-(1+1/m)^-h >= (h/m)/(1+h/m) >= h/(2m). Also m^-4 <= h/(4m). Consequently

  ||u_i-u_j||² >= |i-j|/(2m).                    (1)

This is a relation on physical directions forced by the prescribed prices, not by the unconstrained sign rank.

## 2. Critical Hölder lemma
If K is a compact subset of R² and g:K -> R satisfies |g(x)-g(y)| <= C ||x-y||², then g(K) has one-dimensional Lebesgue measure zero.

Proof. The image of any area-zero subset N of K has outer length zero: cover N by countably many small squares with arbitrarily small total area and bound each image diameter by 2C times the square area. It remains to handle density-one points of K using the Lebesgue density theorem.

For 0 < eta < 1/100 and positive integer N define the compact set
  K_(eta,N)={x in K : |B(x,r)\\K| <= eta r² for all 0<r<1/N}.
It is closed since the complement area of each fixed-radius moving ball is continuous. For each eta the union over N contains every density-one point.

Take a planar grid of square side delta < 1/(10N). For any square Q meeting K_(eta,N), select x0 therein. The complement of K in B(x0,4delta) has area <=16 eta delta². Every z in Q has distance at most 8 sqrt(eta) delta to K: otherwise the ball centered z of radius 8 sqrt(eta) delta lies in B(x0,4delta), is disjoint from K, and has area 64 pi eta delta² >16 eta delta².

For x,y in K intersect Q, divide the segment xy into O(eta^-1/2) pieces of length <=8 sqrt(eta) delta. Replace each intermediate mesh point by a nearest point of K, preserving x,y as endpoints. Each adjacent distance is <=24 sqrt(eta) delta, and summing the 2-Hölder bounds along the chain gives
  |g(x)-g(y)| <= C' sqrt(eta) delta²,
with a constant depending only on C. Since a fixed bounded box contains O(delta^-2) grid cells meeting K, g(K_(eta,N)) has outer length <= C'' sqrt(eta), with C'' independent of delta and N. Its compact images are increasing in N, so the whole union has length <= C'' sqrt(eta). The image of the density-one set is contained in that union for every eta; taking eta -> 0 proves the claim. The complementary area-zero subset was already done.

The same conclusion holds for compact subsets of S², by covering S² with finitely many closed patches where a planar projection has a Lipschitz inverse (e.g. six coordinate patches where a specified signed coordinate is >=1/sqrt(3)). Restriction of g to each patch remains 2-Hölder after projection. This avoids any smoothness assumption on the domain or on g.

## 3. Why ambient R³ is eventually impossible
Suppose infinitely many unbounded m have realizations in dimension <=3; pad to R³. The graphs K_m={(u_i,i/m)} are nonempty compact subsets of S² x [0,1]. Extract a Hausdorff-convergent subsequence to a nonempty compact set K' by compactness of the hyperspace of a compact metric space (equivalently a diagonal argument over finite nets).

For every (u,t),(v,s) in K', approximate both along the SAME subsequence by K_m points. Inequality (1) passes to the limit:
  |t-s| <= 2||u-v||².
Consequently K' is the graph of a function g on its compact first-coordinate projection K contained in S², and g is 2-Hölder. Its image is [0,1], because grids {i/m: 1<=i<=m} are dense in that interval in the Hausdorff limit and the ambient product is compact. This contradicts Section 2. Only finitely many m can admit dimension <=3; no numerical bound on that finite exceptional range is established.

## 4. Uniform finite-dimensional upper bound
For ell=0,...,7 define the two-coordinate functions
  F_ell(t)=sum_(j>=0, j=ell mod 8) 2^(-j/2) (cos(2^j t),sin(2^j t))
and concatenate to F in R^16, t in [0,1]. For Delta in (0,1] choose j>=0 with 2^j Delta in [1,2). In that residue class the norm of the j-th difference is >=2 sin(1/2) 2^(-j/2) >0.9*2^(-j/2). Total smaller and larger scale difference in the same class is <=4/15*2^(-j/2), using geometric ratio 2^-4 and respectively the Lipschitz and uniform amplitude bounds. Thus
  ||F(t)-F(s)||² > (9/50)|t-s|.                 (2)
Indeed the residual is >0.6*2^(-j/2) and 2^-j > Delta/2. Also ||F(t)|| <= sum_j 2^(-j/2)=2+sqrt(2). These properties hold for finite truncations provided the selected j is present. None of the truncation bounds assumes convergence of derivatives.

Partition [0,1) into 1024 half-open blocks of width 1/1024. All b_i=log(a_i)=i log(1+1/m) lie in that interval. Within its block B_i put t_i=1024 b_i-floor(1024 b_i). Use orthogonal block markers e_B in R^1024 and define
  U_i=(F(t_i)/6, sqrt(1-||F(t_i)/6||²) e_(B_i)).
These directions have norm 1 and each shared part has squared norm <=(2+sqrt(2))²/36 < 1/3.

Across different blocks U_i dot U_j <1/3, strictly below every feasible off-diagonal threshold with i<j, since (1-epsilon)(1+1/m)^-(m-1) > (1-epsilon)/e > 1/3. Within a common block, (2) gives, for i<j,
  ||U_i-U_j||² > (1024/200)(b_j-b_i) > 4(b_j-b_i)
  >= 2(1-(1-epsilon)exp(-(b_j-b_i))).
The last comparison uses 1-exp(-d)<=d and epsilon<=d (adjacent log step is at least 1/(2m)). Thus U_i dot U_j < (1-epsilon)exp(-(b_j-b_i)). For the reverse direction i>j, (1-epsilon)(1+1/m)^(i-j)>1; any directions give negativity. Taking u_i=w_i=U_i works on the diagonal as dot=1. Set x_i=r_i U_i and y_i=s_i U_i to realize all candidates and targets.

The number of occupied block coordinates is <=1024 and common feature has dimension 16, hence d<=1040. Use only j<=ceil(log2 m)+8 if desired: any within-block pair has normalized parameter separation at least 512/m, so the selected j is present. The strict real comparisons allow approximation by rational unit vectors via inverse stereographic rational retraction, or directly from the negative block-marker pole; for each finite m the resulting points preserve all signs. The off-diagonal margins are bounded below by a positive constant times 1/m within blocks and a positive absolute constant between blocks. A marker-pole rational approximation with O(log m) bits per shared coordinate therefore suffices; the prescribed radii have O(m log m) bit lengths. Diagonal positivity remains exact since the same rational unit direction is used both ways. Sites of different labels having distinct directions (strict comparisons) and different specified lengths within matched pairs cannot coincide.

## 5. Independent finite rational control
Replay performs finite lacunary truncation and rational unit-vector construction in 17 coordinates per occupied block (16 shared, one private marker), using the analytic integer partition and a floating proposal for stereographic coordinates, but every required norm/dot inequality is checked by exact BigInt rational arithmetic. Across blocks an exact per-vector shared squared-norm <1/3 plus threshold >1/3 establishes all cross-block comparisons without quadratic storage. Within blocks every pair is directly checked. The finite tests are not a proof of the qualitative compactness lower bound, which is analytic.

Tests m=16,256,1024,2048,4096: 7440 shared norm checks, 7168 explicit within-block pairs, 11032056 cross-block comparisons certified by the common strict bound, and 29 rational finite controls of inequality (1). At m=4096 all 1024 blocks are occupied with at most 4 sites per block; smallest checked within-block dot margin is about 0.01364. The large ambient bound is deliberately conservative; this is a bounded-price qualitative separation, not a sharp minimum dimension or a universal upper bound for arbitrary sign inventories/radii.

## Conclusions
The earlier unbounded-price example gave d(r,s)=ceil(m/2) despite d0=2. The present natural identity family shows prescribed-price dimensional obstructions are not confined to enormous radial scale ratios: both sides' radii stay in a fixed factor 2e and eventually d jumps from 2 to at least 4. There is also a universal-in-m finite ambient construction for this specific family. The remaining questions include exact minimum dimension here, a quantitative lower cutoff for dimension 3, whether bounded price spread allows unbounded jumps for other tables/margin patterns, and whether one can express a useful relation among d0, spread, minimum diagonal margin, and d(r,s).
