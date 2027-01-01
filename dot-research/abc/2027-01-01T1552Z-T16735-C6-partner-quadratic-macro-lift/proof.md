# C6: Exact arbitrary partner-quadratic macro reduction for actual R⁴ tetrahedral facets

**Theorem.** Choose distinct positive macro coordinates u_1,...,u_m. For each macro group i, prescribe an arbitrary finite list of distinct real local abscissae X_ib and arbitrary independent quadratic functions H_ib(v) of one partner parameter v. For each pair i≠j, let E_i(j) be the set of strict lower-hull pairs of (X_ib,H_ib(u_j)). There is a stock of points in real four-space such that, for every i<j, every combination e∈E_i(j), f∈E_j(i) is an actual strictly supported tetrahedral facet comprising those two labels at i and those two labels at j. This holds simultaneously for arbitrary group-dependent profile coefficients, not merely one common palette or one pair per macro level. Rational input gives rational coordinates. Every participating label is an extreme vertex; if every local label is exposed as a strict pair at some positive partner time (not necessarily an existing u_j), all input labels can be ensured to be actual extreme vertices by the auxiliary-group deletion argument below. This is a general four-polytope statement, not an inscribed or ordinary Delaunay one.

In particular actual facet-independent sets reduce to the following distinct conditional combinatorial model: for every group i choose a subset of its local labels, but for no pair of groups may both subsets contain a respective exposed local edge at the other's partner time. Any upper bound from this condition is valid for true facet independence when all original labels are vertices. No small general bound for this combinatorial model is asserted here.

## 1. The exact macro curve and all bitangent normals

Use the explicit macro curve from the main monograph's first-divergence construction but at one scale and arbitrary positive parameters (no near-one approximation needed). Write
    F(u)=(2u³/3,u⁴/6), V(u)=F'(u)=(2u²,2u³/3),
    [w,Y]=p Y_1−q Y_2 for w=(p,q).
For distinct u,v let D=u²+4uv+v²>0. The exact chord curvature at u is
    C_uv=(F(v)−F(u)−(v−u)V(u))/(v−u)²
         =(2(2u+v)/3,(3u²+2uv+v²)/6).
The simultaneous equations [w,C_uv]=[w,C_vu]=1 have the unique solution
    p=3(u+v)/D, q=6/D.
Indeed the two row vectors are independent since their determinant has nonzero magnitude |u−v|D/9. Define ℓ=2u−[w,V(u)] and c=u²−[w,F(u)]−ℓu. Then the functional
    Z−[w,Y]−ℓ x−c
vanishes and is tangent to the lifted macro curve (x,Y,Z)=(t,F(t),t²) at both u,v. For every third coordinate z the residual is exactly
    (z−u)²(1−[w,C_uz])=(z−u)²(z−v)²/D>0.
Thus all macro pairs have genuine simultaneous strict supporting bitangents. These identities hold for any distinct positive parameters, not only nearby ones.

## 2. Exact partner-quadratic feature conversion

At fixed endpoint u_i, the bitangent profile evaluated on an independent local height feature (C,Y_1,Y_2), multiplied by the positive D, is
    D(C−pY_1+qY_2)
      = C(v²+4u_i v+u_i²)−3(u_i+v)Y_1+6Y_2.
This is an invertible linear map from the three local features to the three quadratic coefficients in partner time v. Specifically, write H_ib(v)=a v²+b v+c (the coefficient symbols here are local, not the macro intercept). Set
    C_ib=a,
    Y1_ib=(4u_i a−b)/3,
    Y2_ib=(c+3u_i²a−u_i b)/6,
    B_ib=(Y1_ib,Y2_ib).
Then the display equals H_ib(v). Thus the actual local profiles at two ends of a macro pair can be prescribed independently, as arbitrary group-dependent quadratic functions of the other's macro coordinate. Multiplication by positive D does not change any lower-hull edge.

## 3. Strict simultaneous four-facet realization

With a common sufficiently small λ>0 define points
    x_ib=u_i+λ X_ib,
    Y_ib=F(u_i)+λ X_ib V(u_i)+λ² B_ib,
    Z_ib=u_i²+2λu_i X_ib+λ² C_ib.
These are actual four-dimensional affine coordinates (one, two, and one coordinate respectively). The constant feature C is free here, unlike the primary Delaunay construction where the fourth coordinate is constrained to be x_ib² plus the small norm correction.

Fix i<j and strict local lower pairs e at i, f at j. Impose the four contact equations
    Z_ib−[w_λ,Y_ib]−ℓ_λ x_ib−c_λ=0.
For each group use its first value equation and the within-group difference divided by λ times the difference of the two local abscissae (nonzero). At λ=0 the limiting system is exactly the two macro value equations and the two macro tangent equations. Eliminating ℓ,c gives the two independent curvature equations of Section 1, so the four contact equations form an invertible linear system for small λ and their solution tends to the specified macro support. The four contacts are affine independent, because the original unscaled four equations have an invertible coefficient matrix with rows derived from (1,x,Y), so the four projected points (x,Y) are already affinely independent in three-space.

Every label in a third group is strictly above by the exact positive limiting macro residual. Inside either endpoint group, subtract the affine interpolation in X through that group's two contacts and divide by λ². This removes all constant and linear-in-X terms for the actual coefficients at every λ, leaving exactly
    C_ib−[w_λ,B_ib]
minus its interpolation at the contacted local pair. At λ=0 the remaining profile is H_ib(u_j)/D (or the other endpoint's profile), and the chosen lower edge residual is strictly positive at all other local labels. Hence all outsiders are strictly excluded for small positive λ. Finiteness gives one λ simultaneously for every macro pair and for EVERY combination of their local strict edges. All desired facets are thus genuine, not an abstract incidence family. The stock has full dimension whenever there is at least one marked tetrahedron with an outsider. All rational input can use a sufficiently small rational λ. Distinct labels in one group have distinct x coordinates; between groups their x coordinates tend to distinct u_i, so the stock is distinct.

## 4. True vertex count and auxiliary deletion

Each label appearing in a marked tetrahedral facet is necessarily an extreme vertex. For other labels the theorem alone need not give vertexhood, and we do not silently count raw points as vertices of its hull.

A useful sufficient assumption on the prescribed local profiles is that each local label is part of at least one strict lower pair at some positive partner time. This is true of the full crossed-quadratic trajectory palette constructed separately (both its activation bands are positive). For each local label lacking a mutual pair witness among the prescribed macro groups, introduce an auxiliary group at a positive time where a strict lower pair containing the label exists. Strict inequalities allow the time to be perturbed slightly to avoid every existing macro coordinate and all other helper coordinates. Give that helper just two labels with distinct local abscissae and arbitrary quadratic profiles, so its pair is strict at every partner time (there are no other labels in it). Apply the simultaneous construction to the entire enlarged finite bank. Every original label now belongs to a genuine tetrahedral facet, and hence is extreme.

Delete the auxiliary labels. A vertex of the larger hull remains extreme in any subset containing it; every marked original-pair tetrahedron stays a strict tetrahedral face. If the original stock has a marked original tetrahedron and an outsider it is still full-dimensional. More generally sufficiently small independent rational perturbations can ensure affine GP in dimension four for at least five distinct labels while preserving individual strict vertexhood and all marked tetrahedra (rank-three contact differences permit continuous supporting normals). This completes the optional actual-N-vertex version. It does not use helper vertices in the final independence count.

## 5. Exact finite controls and known limitations

The checker chooses rational macro coordinates, arbitrary different small integer quadratic profiles at each group and determines EVERY strict lower edge at every partner time by exact rational chord comparison. It then constructs actual rational four-dimensional points using the conversion formulas and a common λ and verifies all selected combinations of edges by nonzero supporting cofactors and strict outsider signs. Five independent deterministic banks, N=16,25,36,32,48 raw labels, give 24,57,111,126,152 marked tetrahedra respectively, all exact. Some raw labels may not participate, so this finite control does not assert all raw labels as vertices, nor a bound for actual full-facet alpha. The theorem's separate auxiliary-deletion argument handles any admissible positive-time-exposure bank.

Replay: node check.js > actual.json ; cmp actual.json control.json

The source main monograph construction uses a hierarchical first divergence and specifically C_b=b² to retain an ordinary Delaunay/sphere interpretation. This generalization preserves actual affine four-polytope support but does not claim a constrained sphere lift. The central C6 goal of polynomially suppressing full facet independence remains open. The new exact reduction isolates a geometric and combinatorial direction: design independent quadratic partner-time palettes with enough mutual activation across an arbitrary positive macro coordinate stock. Both exposure bands of the new crossed local construction qualify, but a local small pair independence number by itself does not guarantee mutual activation for all large global subsets.
