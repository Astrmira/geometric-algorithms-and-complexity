# Planar approximate enclosing Helly number: matching packing scale for every actual orientation palette

Let 0<a<b be fixed. The allowed ellipses are translates of the unit bodies defined by Q_u=aI+(b-a)uu^T, for actual axis lines u in an arbitrary (possibly finite, sparse, or nonclosed) subset S of RP^1. Let H_epsilon(S) denote the least h with the property that if every at-most-h point substock fits some actual allowed unexpanded ellipse by translation, the full finite stock fits some actual allowed ellipse expanded by (1+epsilon). All ellipses here are closed; the proof gives a strict feasibility slack in the small-stock obstruction direction.

For some positive shape-dependent constants c,C and all sufficiently small epsilon, combining the previous orientation packing lower construction with the following upper gives

    P_S(C sqrt(epsilon)) <= H_epsilon(S)
                          <= max(2,6 P_S(c sqrt(epsilon))).

Here P_S(delta) is the maximum cardinality of a delta-separated subset of actual axes. On RP^1, changing the scale by a constant changes packing cardinal by at most a shape-dependent constant (a maximal larger-scale packing covers S by arcs, each containing only a bounded number of smaller-scale separated axes). Hence the scales match in order for every nonempty palette:

    H_epsilon(S) = Theta_{a,b}(P_S(sqrt(epsilon))).

The lower construction is the earlier independently stated projective packing/guard argument; the new contribution is the upper at the same sqrt-epsilon scale even for sparse palettes, improving the generic O(P_S(c epsilon)) upper. It does not assert this matching sparse-palette upper in dimension d>=3.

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

For the packing lower, use the earlier separated anchors plus guards construction: m actual axes spaced at least 6t, guard net of complement of radius-2t balls, stock pairs plus/minus rho0 v on each ray, with (1+epsilon)^2/g(3t/2)<rho0²<1/g(2t) for g(t)=b-Delta sin²t. Every substock of at most m-1 omits an anchor pair and fits strictly at that actual anchor axis; every full-stock enclosing axis meets a nearby stock pair and fails even translation and enlargement. With t proportional sqrt(epsilon), this yields the lower at matching packing scale. No limit-axis or forbidden shape is substituted.

## Independent finite control

The supplied rational replay uses actual Q(s) and L(s), with a=1,b=2,epsilon=1/10000,rho=1/400,eta=1/40000. It computes exact planar minimum enclosing centers from pairs/triples with nonnegative barycentric supports, extracts exact covariance affine forms, and for each finite palette of failing actual slopes selects at most two forms whose supports total at most six. It verifies the actual (not linearized) covariance inequalities exclude every bad slope. A symmetric four-site stock P={+/-(1/2,707/1000),+/-(1/2,-707/1000)} gives both-sided separation in the narrow patch: individual opposite pairs fit the far opposite side, but the selected two supports exclude all chosen slopes away from zero. Additional random rational stocks supply one- and two-form controls. This is an exact finite check of the method; the theorem itself covers arbitrary finite stock and actual orientation palettes.

