# Equal-energy real variety: exact rays, rainbow planes, and bipartite tangent/flat-mode geometry (2026-12-27)

Companion to the actual equal-row-energy two-tail threshold theorem. In a connected cubic native inventory the homogeneous real equal-energy zero set consists exactly of a finite union of true exact-one lines and rainbow-partition planes. At a normalized exact ray, the Jacobian's projective nullity is precisely the number of bipartite connected components in the actual unselected pair multigraph. If a nonbipartite component exists, the exact ray is isolated projectively even when the Jacobian is singular, and a local quartic coercivity bound follows from within-owner physical row contrasts. This is a geometric and local conditioning theorem, not a way to acquire the target or a global small-basin algorithm.

## 1. Complete real zero set

Use actual real incidence A on a connected proper 3-uniform 3-regular inventory with N variables/rows, K=ker A, and Pi the orthogonal projection of the row space onto 1^perp. Define the homogeneous quadratic residual map
```
R(a)=Pi A(a²),  a in K,
F(a)=||R(a)||².
```
Here a² is coordinatewise, so F is a homogeneous nonnegative quartic. Equal row energy is precisely R=0. For any nonzero zero a, c=3||a||²/N>0 is the common energy. Two adjacent physical rows with shared value x have identical unordered palettes: their other two values have sum −x and squared sum c−x², determining the same unordered roots. Connectivity propagates this palette to every true row.

If the three palette values have a repetition, they have the form (−2u,u,u) with u≠0. The unique-value class S appears exactly once in each row, giving an exact binary word. The original a lies on the real line spanned by (3 1_S−1). Conversely that whole line has R=0, including both directions and 0. The three-equal case is impossible nonzero.

If all three values are distinct, each color class S_1,S_2,S_3 appears exactly once in every physical row, so each is an actual exact-one word and the three partition all variables. Such a partition is called rainbow. The vector lies on the plane
```
P(S_1,S_2,S_3) = {sum_i q_i 1_{S_i} : q_1+q_2+q_3=0}.
```
Every vector on that plane has actual row sum zero and common squared norm sum q_i², including repeated-value points. Each class nonempty because every row uses it; indeed each has N/3 variables by degree regularity. Thus this is a genuine 2D plane. Conversely every such rainbow plane lies entirely in the zero set.

Therefore the entire real variety is exactly the finite union of the lines and planes above (plus the zero vector when no exact solution exists). No higher-dimensional linear pieces can hide additional nonzero zeros: any linear subspace of dimension ≥3 contained in a finite union of ≤2-dimensional subspaces would contradict the fact that finitely many proper subspaces over R cannot cover a real vector space, e.g. by choosing a line not contained in any or using the product of their defining nonzero linear forms. The enumeration of these planes/lines is not asserted efficient. The result is only the exact geometric structure.

## 2. Actual unselected pair graph and the tangent pencil

Fix one actual exact word S solely for mathematical local analysis; no target oracle is required by the prior threshold decoder. Write U=V\S and s=(3 1_S−1)/sqrt(2), so ||s||²=N and s in K. Each physical row has one selected owner o(r) in S and two unselected variables u,v in U. Build the actual H on U with one edge uv per row, carrying that real owner ID; keep parallel edge IDs. It is a cubic loopless multigraph since rows are proper and every unselected variable has three physical incidences. The total node set of the owner/component adjacency graph obtained by contracting H components and joining them to S owners is connected: it is a quotient of the connected physical incidence graph (row nodes may also be contracted to their pair edges), and contains every owner and pair component.

The projective chart near the nonzero ray s writes a as a scalar times s+h with h in K and <s,h>=0. This is a genuine open neighborhood chart where <s,a>≠0; homogeneity means the zeros are decided by h. For h in this tangent space T, differentiate the quadratic map:
```
J h = 2 Pi A(s h).
```
Within row r the row sum of h is zero, so h_u+h_v=−h_o, and
```
2 sum_{i in r} s_i h_i = 2[s_o h_o + s_u(h_u+h_v)]
                      = (6/sqrt(2)) h_o.
```
Thus J h=0 if and only if h_o is constant over all selected owners. Also sum h=0 by degree regularity, and <s,h>=(3/sqrt(2)) sum_{o in S}h_o. The tangent condition forces that constant to be zero. The remaining equations are
```
h_S=0,       h_u+h_v=0 for each actual H edge.
```
On a connected bipartite H component C these are exactly the one-dimensional alternating sign field h_u=epsilon_C(u)t_C for its two shores, with arbitrary real amplitude t_C. On a nonbipartite component the odd cycle forces t_C=0 and all fields zero. Conversely these fields satisfy every actual row and sum h=0, either by row summation or equality of shore sizes in each cubic bipartite component; they are tangent and killed by J. Hence the projective Jacobian kernel Z has dimension exactly the number of bipartite components. This is full equality, not merely a count of candidate modes.

## 3. Isolated ray versus actual rainbow planes through it

The exact ray of S lies in a rainbow plane if and only if H is bipartite on every component. Indeed, if the ray lies in a rainbow plane, its unique positive value appears on just one class (all class sizes N/3), that class is S, and every pair in H crosses the other two classes. Conversely if every H component is bipartite, orient its two shores arbitrarily. Each row then has one S variable and one variable from each unselected global color, giving a rainbow partition. In terms of §2 there are 2^(c−1) distinct unordered choices of complementary partition for c bipartite components (the global reversal is equivalent). The corresponding planes through s have tangent line z with all |t_C| equal, choosing the component signs according to this partition. The paired shore sizes are equal, and the actual one-per-row property already ensures the whole classes of size N/3.

If any nonbipartite component exists, no rainbow plane contains this ray. The finite-union classification then implies the ray is projectively isolated in the zero set: the other finitely many closed subspaces not containing s have positive distance from s on the local chart. This remains true if there are some bipartite components and thus nonzero Jacobian nullity. If no bipartite components exist the Jacobian is injective on T and the zero is nondegenerate in this chart. In the fully bipartite case the projective zero set locally is the finite collection of actual lines from the rainbow planes containing s; the Jacobian nullspace may have considerably larger dimension than this union. Distinguish a flat first derivative from a real family of zeros.

## 4. Reduced quartic coercivity at isolated rays despite singular Jacobian

Assume H has at least one nonbipartite component. For each selected owner o, its three physical rows form a distinct set. Let L be the orthogonal row projection that subtracts the average within each such set. Then L annihilates the constant row vector and all vectors that are constant in each selected owner's rows; in particular L J=0 and L Pi=L.

For z in Z from §2, set t_C=0 on nonbipartite H components. In each row the pair lies in one actual H component C, and its sum of z² values is exactly 2t_C². Thus L A(z²) measures the contrasts of these numbers among the three physical rows of each owner. It vanishes if and only if any two components incident to a common owner have equal t_C². The connected owner/component quotient graph forces all t_C² equal; the presence of a nonbipartite component fixes the common value 0. This proves
```
z≠0 in Z   =>   L A(z²)≠0.
```
The following quantitative version is useful and does not assume an expanding graph. For nonzero z in Z, its maximum squared amplitude is at least ||z||²/N (each true coordinate contributes its component's t_C²). Travel in the component graph (join pair components that share an actual owner) from a maximum to a zero nonbipartite component. A shortest simple path has length ≤N, so some consecutive squared amplitudes differ by at least ||z||²/N². In their shared owner's row set the two values differ by at least 2||z||²/N². For any two coordinates of a mean-centered triple a difference has absolute value at most sqrt(2) times its Euclidean norm. Hence, conservatively,
```
|| L A(z²) || >= κ ||z||²,     κ=1/N².
```
This uses only true row contrast geometry; parallel H edges are counted by row ID.

Let h=z+w in T, with z in Z=ker(J|_T) and w its orthogonal complement. If this complement nonempty, let γ>0 be the least singular value of J restricted to it (a measured actual finite matrix quantity). If empty take γ=1 and w=0. The scalar quadratic residual satisfies the exact expansion
```
R(s+h)=Jw+Pi A(h²).
```
The operator norm ||A||₂≤3 (actual row/column degree bound), so ||Pi A(h²)||≤3||h||². Write r=||h||. If ||w||≥6r²/γ then ||R(s+h)||≥γ||w||−3r²≥3r². Otherwise ||w||≤6r²/γ, and for r≤γ/12 this gives ||w||≤r/2 and ||z||²≥3r²/4. Use L J=0:
```
||R(s+h)|| >= ||L R(s+h)||
 >= ||L A(z²)||−3(2||z|| ||w||+||w||²)
 >= (3κ/4)r²−45 r³/γ.
```
For r≤min(γ/12,κγ/180) the last error is ≤κr²/4. Both cases therefore give
```
F(s+h)=||R(s+h)||² >= (κ²/4) ||h||⁴.
```
This is an explicit local quartic coercivity result even in the singular-Jacobian case. When Z=0 the derivative bound alone gives the sharper quadratic F(s+h)≥(γ²/4)||h||² for ||h||≤γ/6. Empty tangent (dimension-one real kernel) is trivial. If Z nonzero, any fixed z in its unit sphere is actual tangent and F(s+εz)=ε⁴||Pi A(z²)||², so fourth order is sharp in direction; in the isolated-ray case the coefficient is positive by the owner contrast. The lower bound is for the true residual on the projective slice before radial normalization; homogeneity transfers local estimates up to factors bounded above and below on a small neighborhood. No global radius or polynomial lower bound on γ is presumed.

In the fully bipartite case the same contrast calculation identifies precisely the equal-amplitude cone in Z where second-order within-owner contrasts vanish. Those fields lie in the actual rainbow planes and hence the full R(s+z)=0. Outside that cone the contrast magnitude controls the differences of squared amplitudes, but the isolated-ray coercivity assertion is not made (there are genuine neighboring zeros).

## 5. Scope and actual local algorithm boundary

The equal-row-energy norm is a genuine target-free objective computable on any kernel vector; the preceding classification and conditioning describe its true zero structure rather than a heuristic quartic surrogate with other zeros. The existence of an exact real zero is still equivalent to the original binary satisfiability problem. The local Hessian/Jacobian analysis uses a particular exact target only to characterize its neighborhood. It does not prove that an arbitrary projected Gaussian, semidefinite relaxation, or local descent acquires that neighborhood. The separate global two-tail threshold theorem converts a supplied small total row-energy residual directly to an actual near/legal word without invoking this local analysis. Algorithms based on Newton or center-gradient dynamics need an independently established actual basin/global error theorem; none is asserted here.

## 6. Exact sphere normalization and strict actual singular isolated line carrier

If h⊥s in the projective chart, the corresponding normalized sphere point is `a_sph=α(s+h)` with α=sqrt(N/(N+||h||²)). For r=||h||≤sqrt(N), α²≥1/2 and homogeneity gives F(a_sph)=α⁴ F(s+h)≥F(s+h)/4. Its true sphere chord distance d=||a_sph−s|| satisfies d²=2N(1−α)≤r² (use 1−(1+x)^−1/2≤x/2), while d≥αr≥r/sqrt(2) by tangent projection. Thus the established local lower bounds become F(a_sph)≥κ² d⁴/16 in the isolated singular case and F(a_sph)≥γ² d²/16 for injective J. More precisely these apply when the represented projective r satisfies the displayed bounds in §4; since r≤sqrt(2)d in this neighborhood, reducing the sphere radius by sqrt(2) suffices. A projective sphere perturbation along fixed null mode still has fourth order because α→1. No singular-value lower bound uniform over growing inventories is claimed.

A strict proper connected N=15 control has unselected pair components K4 and K3,3. Label K4 vertices u0,u1,u2,u3, its edges e_ij for i<j. Label K3,3 vertices v0,v1,v2 and w0,w1,w2, its edges f_ij=v_iw_j. Let five distinct selected owners a,b,c,d,e carry edge groups
```
a: e01, e02, f00
b: e03, e12, e13
c: e23, f01, f02
d: f10, f11, f12
e: f20, f21, f22
```
Each physical row is one named owner plus its named pair endpoints. This gives 15 proper distinct rows and 15 variables, all degree three. Both pair components are connected and linked via owners a and c, so the native stock is connected. The word selecting all five owners is actual exact. Its H has precisely one bipartite component and one nonbipartite component, so J has exactly one tangent null mode and its ray is projectively isolated. Let z have values +1 on the v shore, −1 on the w shore, zero on K4 and all owners. It has norm squared 6, is in K and tangent to s, and Jz=0. Its square row energies are zero on the six K4 rows and 2 on the nine K3,3 rows; their mean is 6/5. Exactly
```
F(s+eps z) = eps^4 [6*(6/5)^2+9*(4/5)^2]
            = (72/5) eps^4.
```
The within-owner contrast squared norm is 16/3 on z²: mixed groups a and c each contribute 8/3, others zero. This verifies strict quartic growth in a genuinely singular isolated exact ray, not just nondegenerate N9 or a rainbow family. The inventory may have other isolated exact words; no uniqueness or large-girth/fixed-gap promise is claimed.
