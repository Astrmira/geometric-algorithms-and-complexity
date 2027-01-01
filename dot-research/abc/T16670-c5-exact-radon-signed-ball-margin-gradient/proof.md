# Exact signed ball-trace margin and its multi-site differential

## Theorem
For a finite distinct stock P=(p_i) in R^d spanning R^d, and a nonempty proper label set T, define its signed ordinary-ball squared-distance gap
    G_T(P)= inf_c [max_{i in T} ||p_i-c||^2 - min_{j not in T} ||p_j-c||^2].
Its value is either real or -infinity. T is a strict exact ordinary ball trace iff G_T<0; the closed trace equivalence follows from increasing the radius slightly past all selected points while still avoiding the finitely many outsiders.

Let A_T consist of pairs of nonnegative weights (alpha_i)_{i in T}, (beta_j)_{j outside T} with each mass 1 and the same spatial barycenter. If A_T is empty, G_T=-infinity. Otherwise
    G_T = max_{(alpha,beta) in A_T} [sum alpha_i ||p_i||^2 - sum beta_j ||p_j||^2].
If every d+1 sites is affinely independent, the maximizing set contains an extreme point with support exactly d+2 labels, giving a unique affine Radon circuit of those labels. Thus the finite margin is exactly the maximum of the normalized norm-square differences over all conformal signed Radon circuits. If every d+2 sites is also noncospherical, no finite G_T is zero. In particular the sign criterion is complete, even though no single computed Delaunay triangulation contains all higher-order traces.

For each finite G_T, any optimal conformal circuit determines the optimal center uniquely in affine GP. With normalized signed circuit lambda, positive on T, negative on the complement, positive mass 1 and negative mass -1, this center c satisfies
    ||p_i-c||^2 = U on support in T,
    ||p_j-c||^2 = L on support outside T,
    U-L=G_T,
and all selected/excluded sites satisfy the corresponding upper/lower bounds. This gives a direct finite exact primal-dual equality certificate for any target trace, even if its signed gap is positive and the trace is impossible.

On an open neighborhood with a unique maximizing affine circuit, G_T is differentiable with
    dG_T = 2 sum_i lambda_i (p_i-c)·dp_i.
Where multiple circuits maximize and conformal circuit signs remain fixed (e.g. the stock remains in the same affine orientation chamber), G_T is locally a maximum of finitely many smooth rational functions. Its directional derivative is the maximum of these circuit derivatives over the active maximizers. The optimal center is still unique because each individual active circuit determines it. This gradient is exactly a multi-site physical sphere power differential, not a proxy distance to an abstract hypergraph.

## Proof of LP and circuit formula
Write h_i(c)=||p_i||^2-2c·p_i, since the common term ||c||^2 cancels. The margin LP minimizes g over (c,g) subject to h_i(c)-h_j(c)<=g for every selected i and excluded j. It is feasible (take c=0, large g). Its dual maximizes
    sum_{i,j} w_ij (||p_i||^2-||p_j||^2)
over w_ij>=0, sum w_ij=1, sum w_ij(p_i-p_j)=0.
The two marginals of w are precisely alpha,beta in A_T, and conversely the product alpha_i beta_j supplies a feasible w for every such pair. If A_T is empty, spatial convex hulls of the selected and excluded sets are disjoint; a strict affine separator yields a direction to send c to infinity driving every comparison to -infinity. If nonempty the LP has a real attained optimum by finite-dimensional linear programming duality, and its compact feasible dual polytope attains the stated maximum.

At an extreme dual-marginal point there can be at most d+2 positive coordinates, because there are d vector barycenter equations and two mass equations. If its support had at most d+1, the weighted equality with disjoint nonempty sides would contradict affine GP. Hence support exactly d+2, the signed weights form the unique affine dependence up to scale, and all signs strictly agree with membership. Normalize the selected-side sum to 1. Conversely any such conformal circuit gives a feasible dual marginal. A finite nonzero normalized circuit gap is guaranteed by spherical GP, since vanishing of sum lambda_i ||p_i||^2 would put the d+2 lifted points in the corresponding common sphere hyperplane. Therefore the sign of the finite maximum is nonzero.

Complementary slackness holds for the product dual w of a maximizing circuit. Every cross-support comparison has positive dual coefficient, and hence all such comparisons attain g. This establishes the two equal score layers. Solve h_i(c)=t+G_T 1[i in T] on the d+2 circuit labels; its affine coefficient matrix in (c,t) has rank d+1, so at most one solution. Existence follows from primal optimum and complementary slackness. This also proves uniqueness of the optimal center even if the maximum circuit is tied. Checking every original score against its side's layer gives a direct certificate without any optimization solver.

The differential follows from smoothness of a fixed nondegenerate circuit normalized by its positive mass. Differentiate sum lambda_i p_i=0, sum lambda_i=0 and sum_{i in T}lambda_i=1. On the maximizing circuit, ||p_i||^2=2c·p_i+t+G_T 1[i in T]. Thus
    d(sum lambda_i ||p_i||^2)
      = sum d lambda_i ||p_i||^2 + 2 sum lambda_i p_i·dp_i
      = -2 sum lambda_i c·dp_i + 2 sum lambda_i p_i·dp_i.
This is the claimed formula. Within a fixed affine-orientation chamber the conformal circuit list is fixed, so the standard finite smooth maximum directional derivative applies. No assertion is made at affine degeneracies or while the optimum becomes unbounded.

## Exact application and controls in R^3
For each five-site circuit, use the alternating determinants of its four-site omissions as signed coefficients. Compute L=sum lambda_i ||p_i||^2, and S=sum positive lambda_i. Every triple containing the positive side and excluding the negative side receives candidate L/S, and the reversed side receives -L/S. Padding a side of size 1 or 2 uses labels outside the circuit. Keep the maximum rational candidate per triple by exact cross multiplication. For a finite maximizing candidate v/S, choose the first circuit label p_a as base and r_i=p_i-p_a for the next three. Let C_i be the row cofactors as in the ordinary-ball four-contact proof. Solve
    w·r_i=||r_i||^2-(v/S)(s_i-s_a),  w=2(c-p_a),
where s_i is the membership indicator. Cramer's numerator is N=sign(det(r)) sum_i [S||r_i||^2-v(s_i-s_a)] C_i, denominator D=|det(r)|S. Compute all integer layer powers R_q=D||q-p_a||^2-N·(q-p_a) and confirm
    (max_{selected}R_q-min_{excluded}R_q) S = v D,
as well as every circuit label at its appropriate layer. This is exact for either sign of v. The independent four-contact Voronoi census in the same verifier checks every sign-derived trace and safe-five count independently.

Eight real GP sixteen-point stocks are included. Together they yield 4,480 triple classifications, 4,063 finite exact primal-dual layer equalities and corresponding circuit-maximizer reconstructions, 14,560 nonzero quadruple determinants and 34,944 nonzero five-site lifted circuit signs. In the historical rounded actual 13-safe-five stock, 353 triples have positive margin, 175 finite negative margin, and 32 have no common spatial barycenter (margin -infinity), giving 207 true ordinary three-traces. Each of the thirteen remaining five-sets needs at least two conformal positive-gap circuit obstructions removed for any particular triple therein to become feasible while other circuit orientations stay fixed. This last statement concerns the fixed original arrangement of blockers only, not a lower bound on unrestricted moving-stock sign flips or global H16. No new best H16 stock follows from the margin identity.
