# Actual real-kernel multiplier algebra and absolute-projector Laplacian: spectral near acquisition (2026-12-27)

New target-free mechanical acquisition from the exact row-energy palette theorem. Given only actual cubic incidence A, one rational projector produces a finite weighted graph; its least Rayleigh quotient on the actual zero-sum kernel yields a legal physical near certificate with explicit constants. Zero quotient is equivalent to a nonconstant multiplier-algebra component and gives an actual exact-one word. A connected high-nullity dipole carrier has exact zero quotient; a connected true NO family with three attached Fano leaves has strictly positive quotient tending to zero and its minimizing eigenvector, not a supplied vector, mechanically produces an actual O(1)-defect legal word. This is a measured spectral criterion, not a universal small quotient or fixed-gap solver.

## 1. Exact multiplicative invariant acquired by projector graph

Let A be the physical N-by-N incidence matrix of a proper triple inventory with degree three, N divisible by 3. Set K=ker_R A and U=span(1,K). Since A1=3*1 and all column sums are 3, K⊂1^perp, and U is exactly the vectors f with A f constant. Orthogonally project onto U by P. The rational matrix P is computed by actual Gaussian elimination: for any rational basis B of U, P=B(B^T B)^−1 B^T. All matrix dimensions and rational bit lengths are polynomial in the actual input.

The multiplier algebra is
```
M(U) = {f∈R^N : D_f U ⊂ U},   D_f=diag(f).
```
It contains the constant 1, lies in U because D_f 1=f, and is a real vector subspace closed under coordinatewise products. More explicitly, D_f is symmetric, so preserving U is equivalent to preserving both U and U^perp, hence to commuting with P. The (i,j) commutator entry is (f_i−f_j)P_ij. Thus compute the actual undirected graph with edge ij precisely when i≠j and P_ij≠0. M(U) is exactly the functions constant on its connected components; no abstract algebra recognition is needed and no numerical tolerance decides a zero entry. This also provides an exact proof that it is a coordinate-partition subalgebra.

For any one such component C, its indicator is in U. Therefore every actual physical row hits C in the same integer q_C. Since C nonempty and each variable degree three, that integer is positive. Summing over components gives sum q_C=3. If there are at least two components, their number is at most three, and some component has q_C=1. Select this actual component; every physical row then has exactly one selected variable, and regularity ensures legal weight N/3. This is an exact polynomial-time target-free acquisition whenever the multiplier algebra is nonconstant. If K=0, no exact word exists (every exact word has a nonzero centered kernel vector).

For context linking the local geometry to this global algebra, if x=1_S is an actual exact word, the linear multiplication obstruction B(x):U→U^perp, B(x)g=(I−P)D_x g, has kernel consisting exactly of g in U whose S-coordinates are constant. Indeed A(xg) is the physical value at each row's selected owner. On the K summand the owner-constant subspace is the planted radial line plus the alternating modes on bipartite components of the unselected pair graph H, proven in the separate Jacobian note; the constant vector adds one dimension. Thus if d=dim K and c is that bipartite component count,
```
rank B(x)=d−1−c.
```
In particular zero obstruction is exactly such an x being a multiplier. The rank of the actual S-coordinate evaluation functionals on U is rank B(x)+1, since row differences have rank rank B(x) and the constant direction adds one. A generic support-rank chart can enumerate k=rank B(x)+1 actual coordinates, impose their value 1, and propagate every coordinate evaluation in their linear span; if chosen from a basis of S, this sets every true S bit correctly, and leaving remaining bits zero gives the target. This is only a conditional n^{O(k)} acquisition, related to earlier support-rank methods. The new linear multiplier and near Rayleigh tests do not require guessing such a basis when their own measured conditions hold.

## 2. Exact absolute-projector quadratic bound and polynomial Rayleigh acquisition

Define a nonnegative symmetric weighted graph on actual variable IDs with weight w_ij=|P_ij| for i≠j, omitting zeros. Let L be its ordinary weighted Laplacian, so f^T L f=sum_{i<j}w_ij(f_i−f_j)². This absolute value is essential for a rigorous upper bound; it discards possible signed cancellation and is not claimed necessary.

Take any nonzero f in K and normalize ||f||²=N. Since P f=f and P1=1, direct coordinate algebra gives
```
[(I−P) f²]_i = − sum_j P_ij (f_i−f_j)².
```
Indeed expand the square using sum P_ij=1 and sum_j P_ij f_j=f_i. Thus
```
|| (I−P) f² ||_1 <= sum_{ij}|P_ij|(f_i−f_j)² = 2 f^T L f.
```
The vector P(f²) lies in U and has sum N because P is symmetric and P1=1. Its row image is a constant, necessarily 3 by degree regularity. Hence the actual physical row energy defect satisfies
```
A(f²)−3*1 = A(I−P)(f²),
sum_r | (A f²)_r−3 | <= 3 ||(I−P) f²||_1 <= 6 f^T L f.
```
The factor 3 is the actual column sum, not a probabilistic estimate. Applying the audited two-tail threshold theorem (scalar constant <6) produces an actual binary word with
```
B/N <= min(1,36 lambda(f)),   lambda(f)=f^T L f/||f||².
```
Trim its weight to N/3 by deleting surplus or adding missing selected variables as in that theorem. Each changed coordinate touches three actual rows and the total absolute count discrepancy is at most 2B; the resulting actual GF2 parity residual is at most 3B. Therefore the computed legal word satisfies
```
D/N <= min(1,108 lambda(f)).
```
No known-target information, connectivity/expansion of the physical graph, rank bound, or approximate row independence is used.

The best bound from this criterion is mechanically acquired by minimizing the Rayleigh quotient on K. This is one rational symmetric generalized eigenproblem in a rational basis C of K, with pair (C^T L C,C^T C). Numerical eigenvectors need not be trusted. For any prescribed rational tolerance ξ>0, rational bisection on λ determines the greatest lower bound to error ξ by exact PSD testing of C^T L C−λ C^T C. The initial interval [0,2N+1] is safe: each projector entry has magnitude at most 1, so all weighted degrees are at most N−1 and the Laplacian spectral norm is at most 2N by the rowwise quadratic form bound. For each trial matrix, exact symmetric rational congruence elimination either certifies PSD or supplies a rational negative direction (negative diagonal, a nonzero offdiagonal on a zero-diagonal pivot, or recurse by Schur complement after a positive pivot). Retain an upper bracket with a negative-direction witness, ensuring a final nonzero actual f in K with lambda(f)<lambda_min+ξ. Congruence and bisection involve polynomial-bit rational arithmetic and O(log(N/ξ)) iterations. Normalize f by a single real square root, perform the exact algebraic threshold breakpoint scan, trim, and verify all actual physical rows. This establishes a true polynomial-time approximate-Rayleigh near decoder. A zero quotient is equivalent to a nonconstant multiplier component, since L kernel is the component-constant space and K=U∩1^perp; use the exact component algorithm for that case.

Small quotient is a sufficient spectral certificate only. Signed cancellation in f² may be far stronger than this absolute upper bound; existence of a true exact target does not imply this Rayleigh quotient small. We do not replace the true objective by a fictitious equality.

## 3. Strict exact high-dimensional connected dipole family

Take any connected simple cubic bipartite graph G with t owner vertices o_i and t dipole IDs j. Replace each dipole ID by two actual variables p_j,q_j. For each actual skeleton edge o_i−j make one physical row (o_i,p_j,q_j). There are N=3t physical variables and 3t proper distinct rows; each variable has degree three. Actual incidence connected since G is connected. The all-owner word is exact.

For every zero-sum real kernel vector, rows at a shared dipole force all its adjacent owner values equal; connectedness of G propagates a common owner value c, and every pair satisfies p_j+q_j=−c. Conversely these conditions exactly describe K. Thus dim K=t+1. A convenient kernel basis is the vector a0 with value 1 on owners, −1/2 on each pair vertex, and the t independent antisymmetric pair modes (p_j=1,q_j=−1, others zero). They are mutually orthogonal, each pair mode has norm²2, ||a0||²=3t/2. Consequently
```
P_U = 11^T/(3t) + a0 a0^T/(3t/2)
       + sum_j (e_{p_j}−e_{q_j})(e_{p_j}−e_{q_j})^T/2 .
```
Owner/unselected cross entries are exactly zero; all owner entries equal 1/t, and between distinct dipoles entries equal 1/(2t). For t≥2 the weighted support graph has exactly the two components S and U\S, where S is the owner set (within-pair p,q offdiagonal 1/(2t)−1/2 is also nonzero). Thus M(U) has dimension two and the component procedure acquires the true exact owner set from actual raw A, despite linear real kernel dimension.

There are natural high-width versions: choose t=k², owners and dipoles on Z_k² and edges from (i,j) to (i,j),(i+1,j),(i,j+1), k≥3. The skeleton is cubic and connected. Contract the identity matching to obtain a toroidal grid; the actual physical incidence graph contains the skeleton as a minor by deleting the q variables and contracting row subdivisions. Hence the family has unbounded width. This is not a high-source-girth construction (repeated pairs create short incidence cycles) and is an easy exact family.

## 4. Strict actual near spectral acquisition with trivial multiplier algebra

Use t≥27. For a simple fixed recipe take owners and dipoles indexed mod t with edges o_i−j_i, o_i−j_(i+1), o_i−j_(i+2). The identity/offset-one edges alone form a connected cycle. Replace edges by physical dipole rows as in §3. Add three disjoint Fano-plane modules, each on seven actual variables labeled by the nonzero vectors 1,...,7 of GF(2)^3, with its seven lines the unordered triples with XOR zero. For each j=0,1,2, exchange the q_j slot of the actual row of the offset-two skeleton edge from owner o_(j−2) to dipole j with the variable-1 slot of line {1,2,3} in a distinct Fano module. There are no other changes. Every physical row is proper and distinct (the two remaining dipole/owner IDs and Fano IDs are actual and distinct); all variables retain three occurrences. The intact identity/offset-one rows connect the core, and the Fano interiors remain connected after losing one edge, e.g. by the alternate length-five path through the unique Fano lines as in the prior equal-energy note. Thus the inventory is connected and N=3t+21 is divisible by 3.

This stock is NO even with arbitrary external phases. In each Fano module all seven rows if exact would require 3W_f+z_out−z_removed=7, hence W_f=2 with a +1 slot change. The two selected local variables originally share exactly one line of count2; increasing one slot cannot fix it. At least one bad row per Fano leaf is unavoidable, irrespective of other variables. In particular the exact multiplier algebra on this connected actual NO stock must be trivial by §1. No positive fixed gap is claimed because the decoding below has O(1) defect.

The entire actual kernel is explicit, not just a proposed witness. Intact offset-zero/one rows still force all owners equal c and each p_j+q_j=−c. The switched core row therefore gives z_f=q_j, where z_f is the exchanged Fano variable. The switched Fano row then has the same zero-sum equation as its original row, so all seven Fano equations hold on the actual Fano coordinates. Its real incidence matrix is invertible: A_F^T A_F=2I+11^T because each point lies in three lines and each distinct pair in exactly one. Hence all Fano entries are zero, q_j=0 and p_j=−c on j=0,1,2. Conversely these actual conditions satisfy every switched and intact row. The kernel basis consists of a common field a0 (value 1 on all owners, −1/2 on each unaffected pair, −1 on the three affected p variables, zero on affected q and all 21 Fano variables) and the t−3 independent antisymmetric modes of unaffected pairs. Its real dimension is t−2, ||a0||²=M=3(t+1)/2, and a0 has sum zero. Therefore the mechanically computed projector is exactly
```
P=11^T/N + a0 a0^T/M
  + sum_unaffected_j (e_{p_j}−e_{q_j})(e_{p_j}−e_{q_j})^T/2 .
```
The exact candidate Rayleigh on f=√(N/M)a0 equals a0^T L a0/M. Only cross-value categories contribute, enumerated below. O=t owners of value 1; R=2(t−3) regular pair vertices of value −1/2; E=3 affected p of value −1; Z=24 zero variables (three affected q and 21 Fano). For cross categories the antisymmetric summands are zero, so P_ij=1/N+a0_i a0_j/M. The following explicit upper bounds on the unnormalized category contributions use t≥4:
```
O,R : |P|=2/[(t+7)(t+1)], count 2t(t−3), diff²=9/4, energy <=9
O,E : |P|=|1/N−1/M|<=2/[3(t+1)], count 3t, diff²=4, energy <=8
O,Z : |P|=1/N<=1/(3t), count 24t, diff²=1, energy <=8
R,E : |P|=1/N+1/(2M)<=2/(3t), count 6(t−3), diff²=1/4, energy <=1
R,Z : |P|=1/N<=1/(3t), count 48(t−3), diff²=1/4, energy <=4
E,Z : |P|=1/N<=1/(3t), count 72, diff²=1, energy <=6
```
Their sum is at most 36. Thus the least actual Rayleigh is at most 36/M=24/(t+1), independently of being supplied a0. It is strictly positive because the multiplier algebra is trivial and hence the absolute-projector graph has only one component. This genuinely separates nonzero near acquisition from exact multiplier detection.

One can prove the minimizing direction exactly on this same family. Within each unaffected dipole, interchanging p_j,q_j preserves the actual projector (and the absolute weights). The vector a0 is invariant under every such swap, while each antisymmetric mode changes sign under its own swap and is fixed by all other swaps. Thus all compressed L cross bilinear terms between these one-dimensional modes vanish by symmetry. On each antisymmetric mode, its pair edge alone contributes Rayleigh at least
```
2 |P_{p_j q_j}| = 2|1/N+1/(4M)−1/2|
 >= 1−2(1/33+1/30)=48/55.
```
For t≥27 the a0 quotient bound 24/(t+1)≤6/7<48/55. So the exact least compressed eigenline is ±a0, uniquely, rather than only having an abstract low-energy witness. A rational approximate minimizer as in §2 also satisfies the rigorous spectral near bound whether or not it is exactly this line.

For the exact eigenline, scale by √(N/M)=sqrt[2(t+7)/(t+1)]. On the entire central two-tail threshold interval [π/12,π/4], the regular absolute pair value is half this scale (<1 for t≥27), and the owner/affected-p absolute value is ≥sqrt(2). Both tail thresholds have magnitudes in [1,sqrt(2)cos(π/12)], strictly below sqrt(2). Thus either sign of the eigenline selects exactly all t owners and the three affected p variables, no others. Every unaffected core row is exact, the nine affected-dipole rows have count2 (including their exchanged slot rows), all 21 Fano rows are allzero. Actual W=t+3, B=30. To legalize add four absent variables, obtaining true W=t+7 and B≤42, GF2 D≤42. This is an actual O(1) physical near construction identified by the raw spectral procedure, not an oracle target or only an upper bound evaluated at a hidden a. It is a vanishing-gap NO family, never a fixed-gap hard family.

A high-width variant uses the toroidal skeleton of §3 with k≥6 and t=k². Carry out the three swaps at the north edges ending at dipoles (0,0),(1,0),(2,0), using their q slots. The retained identity/east/north skeleton minus these three edges is connected (after contracting identities, every horizontal cycle remains and every pair of neighboring horizontal rows still has vertical links). Thus the kernel proof is unchanged. Deleting q vertices and contracting intact row subdivisions gives the toroidal grid with three vertical edges removed as a minor; an ordinary growing rectangular grid away from those rows remains a minor. All spectral formulas depend only on t and the three affected dipoles and hence hold unchanged. Low physical girth persists; width alone is not what causes failure.

## 5. Exact rational N9 spectral control: contrast with the cubic optimum

Use the nine-variable strict raw control of the BP center-gradient note, rows (a,d,e),(a,e,f),(a,f,d),(b,g,h),(b,h,i),(b,i,g),(c,d,g),(c,e,h),(c,f,i); unique exact selected owners {a,b,c}. Write vectors r=(2,2,2,−1,−1,−1,−1,−1,−1) and h=(2,−2,0,−1,−1,−1,1,1,1). They are orthogonal to each other and to 1, span the actual kernel, and have squared norms 18 and 14. The exact projector entries are
```
P_ij=(14+7 r_i r_j+9 h_i h_j)/126.
```
Compute the actual weighted Laplacian from these rational entries. Summing over the 36 unordered coordinate pairs gives
```
sum_{i<j} |14+7 r_i r_j+9 h_i h_j| (r_i−r_j)^2 =1944
sum_{i<j} |14+7 r_i r_j+9 h_i h_j| (h_i−h_j)^2 =1944
sum_{i<j} |14+7 r_i r_j+9 h_i h_j| (r_i−r_j)(h_i−h_j)=0 .
```
Hence the least-kernel Rayleigh eigenvalues are 1944/(126*18)=6/7 on r and 1944/(126*14)=54/49 on h. The minimum eigenline is the true exact target's centered ray, unlike the projected cubic gradient objective whose global maxima are nonexact. The scalar bound 36λ is vacuous here, so the success is an exact finite spectral decoding control, not a claimed guarantee from a large Rayleigh. The actual threshold returns the unique exact owner set on ±r normalized.

## 6. Scope

The mechanical projector graph, exact algebra components, and Rayleigh optimization require no hidden target, no guessed chart, and no width/rank hypothesis. The performance guarantee requires the measured actual least Rayleigh small; the strict near and exact families establish this is a nonempty high-dimensional structure. The absolute projector weights can discard large signed cancellations, and arbitrary true exact sources may have a large least quotient. No argument here guarantees small quotient on the hard reduction image, no generic fixed-gap dichotomy, and no NP inclusion.

## 7. Fixed real t=100 audit record

Root independently generated the physical offset-cycle stock at t=100, N=321, checked proper/distinct cubic incidence and connectivity, verified the kernel/projector structure and every final row. Common norm² M=303/2. Exact rational evaluation of the six category energies in §4 in that order is 87300/10807, 45200/10807, 800/107, 10088/10807, 388/107, 24/107. Their sum is 265000/10807, and the common compressed Rayleigh is 530000/3274521 ≈0.1618557340. All regular pair antisymmetric Rayleigh values equal 21808/10807 ≈2.0179513278 (obtain from the within-pair edge twice its weight plus all outside weights incident to one of the pair vertices). Thus the exact eigenline comparison is strict. Root's independent finite numerical calculation matched these values and actual threshold W=103, B=30. Its deterministic chosen four added coordinates gave legal W=107 and actual B=30, better than the analytic safe B≤42. Control is a genuine raw near output from this spectral line, not a tuned parameter sweep or fixed-gap claim.
