# A5 — two-anchor complete bipartite relation has a full sharp dimension jump for every n>=4

Use the same actual shared-site unit-radius complete bipartite association as A5-multipartite-unit-margin-dimension-phase.md, with two U vectors and n V vectors, n>=4. Within parts require inner product <=s=1/2−gamma, across parts >=c=1/2+gamma. Let

gamma_o= sqrt(4+1/4)−2=(sqrt(17)−4)/2,
A=s+c/2,
gamma_max(2,n) = 2/[a+b+sqrt((a−b)²+4)]−1/2,
a=1/2, b=1−1/n.

The earlier phase theorem proves dimension 2+ceil(n/2) is the smallest attainable at gamma_o, and gives the optimal all-dimensional margin gamma_max. The later unbalanced full-dimension-jump theorem proves that for sufficiently large n a stronger force holds above gamma_o. Here we remove its unbalance condition COMPLETELY for m=2:

**For every n>=4, any realization at gamma>gamma_o necessarily has ambient dimension d>=n+1.**

Therefore the exact maximum angular margin for every integer dimension

2+ceil(n/2) <= d <= n

is gamma_o. At d>=n+1 it is gamma_max(2,n), strictly larger. All endpoints are attained by the previous simplex/orthoplex and two-simplex real unit coordinate constructions. This is a full sharp intermediate dimension phase for two anchors, not merely a sufficiently unbalanced asymptotic. We make no new claim for dimensions below the low endpoint beyond the earlier bound at gamma_o.

## Proof

Suppose gamma>gamma_o is feasible. Let mu be the mean of the two U sites, e=mu/||mu||, and let G_V be the ordinary Gram of the n V sites. The earlier full jump argument begins with the facts

||mu||²<=A,
t_j=v_j dot e >= a0=c/sqrt(A),
delta=a0²−s>0,

the strict positivity following c²−sA=(gamma²+4gamma−1/4)/2 and the definition of gamma_o. Feasibility implies s>0, since mean Cauchy gives c<=A and gamma<=1/6 (in fact strictly less for n>2). Every t_j<1 because if v_j=e, its dot with every other V site is >=a0>sqrt(s)>s, violating within noncoverage. Thus also a0<1.

The adjusted symmetric Z-matrix M_V=G_V−s J_n is positive definite. Indeed any real coefficient z obeys z^T M_V z >= |z|^T M_V |z| by entry signs, and the latter quadratic is at least (sum |z_j| t_j)^2−s(sum |z_j|)^2>0 for z≠0. Hence G_V too is positive definite, and V spans dimension n.

We refine the projection bound of the previous unbalanced result. Write eta_j=t_j−a0>=0 and eta_max=max eta_j. Normalize residuals w_j=(v_j−t_j e)/sqrt(1−t_j²), all unit in e^perp. For j≠k,

w_j dot w_k <= (s−t_j t_k)/sqrt((1−t_j²)(1−t_k²))
              <= −(delta+a0 eta_j)/(1−a0²).

The second step uses t_k>=a0 and, because the numerator is strictly negative, that the denominator is at most 1−a0². Thus all residual products are nonpositive. For a fixed j, the sum of the other n−1 residuals has length at most sqrt(n−1), so dotting it with w_j and using Cauchy yields

delta+a0 eta_j <= (1−a0²)/sqrt(n−1).

In particular for q=eta_max/a0,

q <= (1−a0²)/(a0² sqrt(n−1)) − delta/a0²
  <= (1−a0²)/(a0² sqrt(n−1)).                       (1)

Let x=t(u_1−u_2) for any nonzero scalar t, the sole U contrast direction, and ell_j=x dot v_j. Each cross dot is >=c, and the sum of their two nonnegative slacks is 2(||mu|| t_j−c)<=2 sqrt(A) eta_j. Their signed difference times t gives

|ell_j| <= 2 |t| sqrt(A) eta_j.                      (2)

For arbitrary coefficient z over V put P=sum |z_j|, Q=sum eta_j |z_j|, with Q<=eta_max P. The same Z-matrix and mean-axis projection give

z^T M_V z >= (a0 P+Q)²−s P²
             =delta P²+2a0 P Q+Q².

And (2) gives (ell dot z)^2<=4 t² A Q². If Q>0, the ratio Q²/(2a0 P Q+Q²)=Q/(2a0 P+Q)<=q/(2+q); if Q=0 the numerator vanishes. It follows, applying to z=M_V^{-1}ell, that

ell^T M_V^{-1}ell <= 4 t² A q/(2+q).

The squared norm of the projection of x onto span(V) is ell^T G_V^{-1}ell, no larger than the preceding quantity because G_V=M_V+s J with s>0. On the other hand the within-U noncoverage gives

||x||²= t²(2−2u_1 dot u_2) >= 2c t².

Thus the ratio of squared projection norm to full squared norm is at most

(2A/c) q/(2+q).                                      (2a)

It remains to give a uniform strictly-below-one rational bound. At gamma_o write s_o=1/2−gamma_o, c_o=1/2+gamma_o. Since A decreases with gamma and c increases, A/c<=A_o/c_o=c_o/s_o, using A_o s_o=c_o². Also a0²=c²/A strictly increases with gamma, and at gamma_o equals s_o; hence from (1)

q <= c_o/(s_o sqrt(n−1)).

Now gamma_o<1/10 exactly (square 4+1/4< (2+1/10)²), so c_o<3/5, s_o>2/5, and c_o/s_o<3/2. As n>=4, sqrt(n−1)>=sqrt(3)>5/3. Therefore q<9/10. Substitute these strict bounds in (2a):

||proj_span(V) x||² / ||x||² < 3*(9/10)/(2+9/10) =27/29<1.

The nonzero U contrast cannot lie in span(V). Together with rank n of G_V, this forces d>=n+1, completing the proof. This argument uses no uniform-latitude assumption, group symmetry, convex hull assumption, or generic position.

## Exact controls

The replay derives exact rational bisection brackets for gamma_o and gamma_max for n=4,5,6,8,12,30,100,1000. It tests c_o/s_o<3/2, sqrt(3)>5/3, an exact rational intermediate slack strictly between both endpoint quadratics, and the squared q upper <=81/100 and ratio conditions. For five actual rational unit-site banks n=4,5,6,12,20 (smallest size n=4 included), it proposes a near-mid-margin pair of simplex residual groups with a small transverse U rotation into the V span, then rational stereographic coordinates. All 386 pair comparisons and exact unit norms/actual margins are checked; algebraic positive-definite elimination of adjusted Gram blocks and exact inverse projection are independently computed. 47 actual V projection cap bounds are checked by squared rational inequalities, and all 10 nonzero contrast projection calculations satisfy the rigorous 27/29 bound. The geometric proposal uses floating-point to choose coordinates only; accepted vectors, comparisons, and inverse/rank projection checks are exact rational. The phase endpoint constructions and exact algebraic dimension tests are retained in the earlier multipartite theorem.

Files A5-two-anchor-full-dimension-jump-replay.js and compact deterministic -data.json. This sharpens the unbalanced full-dimension-jump theorem in the two-anchor case without claiming the corresponding all-n result for m>=3.
