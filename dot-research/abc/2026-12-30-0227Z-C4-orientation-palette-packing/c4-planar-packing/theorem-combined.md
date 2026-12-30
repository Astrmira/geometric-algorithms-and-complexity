# Planar approximate enclosing Helly number: matching packing scale for every actual orientation palette

Let 0<a<b be fixed. The allowed ellipses are translates of the unit bodies defined by Q_u=aI+(b-a)uu^T, for actual axis lines u in an arbitrary (possibly finite, sparse, or nonclosed) subset S of RP^1. Let H_epsilon(S) denote the least h with the property that if every at-most-h point substock fits some actual allowed unexpanded ellipse by translation, the full finite stock fits some actual allowed ellipse expanded by (1+epsilon). All ellipses here are closed; the proof gives a strict feasibility slack in the small-stock obstruction direction.

For some positive shape-dependent constants c,C and all sufficiently small epsilon, combining the previous orientation packing lower construction with the following upper gives

    P_S(C sqrt(epsilon)) <= H_epsilon(S)
                          <= max(2,6 P_S(c sqrt(epsilon))).

Here P_S(delta) is the maximum cardinality of a delta-separated subset of actual axes. On RP^1, changing the scale by a constant changes packing cardinal by at most a shape-dependent constant (a maximal larger-scale packing covers S by arcs, each containing only a bounded number of smaller-scale separated axes). Hence the scales match in order for every nonempty palette:

    H_epsilon(S) = Theta_{a,b}(P_S(sqrt(epsilon))).

The self-contained projective packing/guard lower construction and planar upper are both given below; the new contribution is the upper at the same sqrt-epsilon scale even for sparse palettes, improving the generic O(P_S(c epsilon)) upper. It does not assert this matching sparse-palette upper in dimension d>=3.

## Radius as a convex support function of the quadratic form

For any finite P and any SPD matrix Q define R_Q(P)^2 = min_z max_{p in P} (p-z)^T Q (p-z). For a probability distribution lambda on P let Sigma_lambda be its covariance matrix. Then

    R_Q(P)^2 = max_lambda tr(Q Sigma_lambda),

and a maximizing lambda supported on at most three sites exists in the plane. The lower inequality follows by averaging squared distances and completing the square at the mean. At a minimal enclosing center the active sites' convex hull contains the center (otherwise a separating displacement strictly improves all active distances), so Caratheodory supplies at most three active sites whose weighted mean is that center. Their averaged squared distances realize equality. Thus for every SPD Q this is the maximum of affine-in-Q covariance forms of probability distributions supported on at most three sites. That restricted distribution family is compact.

If P has a pair at Euclidean distance >2/sqrt(a), that pair cannot fit any unexpanded allowed ellipse, providing a two-site obstruction. Otherwise diam(P)<=2/sqrt(a). Every covariance is PSD and has trace <= diam(P)^2 <= 4/a (the weighted mean is in the convex hull). This bound is uniform even if P is large.

## One small angular patch requires at most six sites

Fix any projective reference direction, rotate to u0=(1,0), put Delta=b-a, and locally write u(s)=(1,s)/sqrt(1+s²). The exact matrix and its affine linearization are

    Q(s) = aI + Delta/(1+s²) [[1,s],[s,s²]],
    L(s) = [[b,Delta*s],[Delta*s,a]].

Their difference is Delta/(1+s²) [[-s²,-s³],[-s³,s²]], of operator norm Delta*s²/sqrt(1+s²) <=Delta*s². Let rho=sqrt(epsilon*a/(16 Delta)), take epsilon small enough that L(s) is SPD for |s|<=rho, and put eta=epsilon/4. For all distributions supported on P and |s|<=rho,

    |tr((Q(s)-L(s)) Sigma_lambda)| <= 4 Delta rho²/a = eta.

This is uniform for every substock as well.

Suppose the full P fails to fit any actual allowed ellipse at scale 1+epsilon. On the compact slope patch I=[-rho,rho], consider the continuous convex function

    F(s)=max_{lambda: support at most 3} tr(L(s) Sigma_lambda).

It is a maximum of affine functions of the single parameter s and equals the squared enclosing radius in the linearized SPD metric for s in I. At every actual allowed axis in this patch, its value is greater than (1+epsilon)^2-eta, hence separated from T=1+eta by a positive gap at least (1+epsilon)^2-1-2eta.

We claim at most two affine forms ell_lambda(s)=tr(L(s) Sigma_lambda), each from at most three actual sites, suffice such that at every actual s in the patch at least one selected form exceeds T. Let C={s in I:F(s)<=T}, an interval or empty. If C is empty, the closed intervals I intersect {ell_lambda<=T} have empty total intersection. By compactness and one-dimensional Helly, already at most two such intervals have empty intersection. Select the corresponding forms. If C is nonempty, every allowed s in the patch lies strictly to the left or right of C. For the left group if nonempty take its supremum s_L in I. By the uniform value gap and continuity, F(s_L)>T, so s_L lies strictly left of C. A support form maximizing F(s_L) exists by compactness; its slope is negative, because at any s0 in C to its right that same form is at most T. Therefore it exceeds T at every allowed s<=s_L. For the right group use its infimum and a positive-slope maximizing form. This argument does not require S to be closed. Empty groups need no form.

Collect the at most six supporting sites of the two distributions. At any actual axis in this patch one selected covariance form exceeds T=1+eta in L(s); the actual Q(s) form then exceeds 1, by the uniform error bound. The radius dual lower inequality now proves this substock cannot fit the unexpanded ellipse at that axis, under any translation.

## Cover actual palette and combine with packing lower

A maximum delta-separated set of actual axes is a delta-net in S (compact ambient projective circle ensures finite bounded cardinal, a maximum over actual points exists as an integer). Choose delta=atan(rho), so each patch of angular radius delta around a representative has |s|<=rho in its local chart. For sufficiently small epsilon, delta>=c_{a,b} sqrt(epsilon). Select the preceding at-most-six obstruction sites for each patch, and take their union. It has at most 6 P_S(delta) sites and fails every actual allowed unexpanded ellipse, since every actual axis lies in at least one patch. This proves the contrapositive and the upper.

## Self-contained actual-palette packing lower, in every dimension

The preceding upper is planar. The lower argument works for any d>=2 with the same rank-one form Q_u=aI+Delta uu^T and arbitrary actual S subset RP^(d-1), which we now give in full.

Let t>0 be sufficiently small (in particular 2t<pi/2) and take a largest finite 6t-separated subset of actual allowed axes u_1,...,u_m, where m=P_S(6t). Such an actual maximum exists: compactness bounds all separation-family cardinalities, so their integer supremum is attained by some actual finite family, without requiring S closed. In the whole ambient projective space, take a finite t/2-net of the complement of the union of the open radius-2t balls about these anchors, with all guard directions in that complement (if the complement is empty, no guards are needed). This complement is compact. The anchors together with the guards cover the whole projective space to distance at most 3t/2. Indeed an axis x in an anchor ball at distance at most t uses that anchor; if its distance is in (t,2t), extend the unique short geodesic from the anchor through x to its radius-2t boundary point y. By separation y has distance at least 4t from any other anchor and lies in the complement, so a guard within t/2 of y is within 3t/2 of x. An axis outside the balls uses the guard net directly. Every guard is at distance at least 2t from every anchor.

For each anchor and guard ray select a unit vector v along it, and put the two actual stock sites +rho0 v and -rho0 v. Let g(s)=a+Delta cos²s=b-Delta sin²s. For all small t,

    g(3t/2)/g(2t)
      = 1 + Delta (sin²(2t)-sin²(3t/2))/g(2t)
      >= 1 + (Delta/b)t²,

because the sine-squared difference divided by t² tends to 7/4>1. Put t=2 sqrt(epsilon b/Delta). For small epsilon the ratio is at least 1+4epsilon>(1+epsilon)^2. Choose any positive rho0 with squared value strictly between (1+epsilon)^2/g(3t/2) and 1/g(2t). This interval is nonempty.

Every substock of at most m-1 sites omits the entire pair of at least one anchor ray u_i (to meet every anchor pair would require at least m sites). At that actual allowed axis, all remaining rays are at distance at least 2t from u_i (other anchors at least 6t), so centered actual Q_u squared norms are strictly less than 1. Therefore every such substock strictly fits an actual unexpanded ellipse/ellipsoid. Conversely for every enclosing axis u in the ambient space, some stock ray v is within 3t/2. For its antipodal pair and any translation z, the average of the two squared Q_u distances equals rho0² v^TQ_u v+z^TQ_u z, strictly greater than (1+epsilon)^2. Thus the full stock cannot fit even an enlarged body at ANY axis, in particular any actual S axis. This proves H_epsilon(S)>=P_S(C sqrt(epsilon)) with C=12 sqrt(b/Delta). Guards are merely directions of stock sites, not extra allowed body shapes; every small-stock fit uses an actual anchor. The finite construction and strict uniform margins allow small rational perturbations of the stock points if desired: for a perturbed pair its minimum translated average is one quarter of the Q_u squared difference vector, uniformly continuous in the compact normalized axis space; the finite anchor-deletion inequalities also retain strictness.

## Matching packing scales specifically in RP^1

For positive scales s<=t sufficiently small, a maximal actual t-separated set is a t-net. Each radius-t arc in the projective circle has length 2t, and contains at most floor(2t/s)+1 points of any s-separated family (lift that arc to the real line). Thus P_S(s)<= (floor(2t/s)+1) P_S(t), while the reverse inequality P_S(t)<=P_S(s) holds by monotonicity. This is uniform for every nonempty actual S, finite, sparse, or nonclosed. Therefore changing the scale sqrt(epsilon) by either shape-dependent constant in the two bounds changes packing only by a constant factor. Combined with the six-support patch theorem, it gives the stated planar Theta packing characterization. The generic higher-dimensional packing lower remains valid, and the earlier width-kernel universal upper and actual palette P_S(c epsilon) upper remain separate; no matching sparse-palette upper is asserted beyond RP^1.

## Independent finite control

The supplied rational replay uses actual Q(s) and L(s), with a=1,b=2,epsilon=1/10000,rho=1/400,eta=1/40000. It computes exact planar minimum enclosing centers from pairs/triples with nonnegative barycentric supports, extracts exact covariance affine forms, and for each finite palette of failing actual slopes selects at most two forms whose supports total at most six. It verifies the actual (not linearized) covariance inequalities exclude every bad slope. A symmetric four-site stock P={+/-(1/2,707/1000),+/-(1/2,-707/1000)} gives both-sided separation in the narrow patch: individual opposite pairs fit the far opposite side, but the selected two supports exclude all chosen slopes away from zero. Additional random rational stocks supply one- and two-form controls. This is an exact finite check of the method; the theorem itself covers arbitrary finite stock and actual orientation palettes.

