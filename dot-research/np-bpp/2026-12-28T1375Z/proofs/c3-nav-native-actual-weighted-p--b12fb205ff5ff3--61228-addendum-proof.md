# Paid component Maurey: aggregate certificate and a giant-expander obstruction

2026-12-28. C3/NAV. Pure proof addendum to the exact-repeat, canonical cloud metric and weighted paid component theorem. No new raw stock. Genuine YES method boundary, not a general algorithm lower bound.

## 1. Use one common sampling cap, rather than uniform fractional error per component

Use the actual positive logical source, with original occurrence-slot counts d_i>0 and M_s rows of three slots, and the measured deletion of p entire logical row occurrences as in the accompanying reduction-level proof. Components C of the retained variable cooccurrence graph include isolated variables. Let m_C be the number of retained logical owners in C, D_C=sum_{i in C}d_i, and M_C the rational weighted atom mass certified on the local retained affine box. This box uses the uniform 1/3 center. The actual original d_i, including deleted row slots, are NOT replaced by retained degrees.

Fix an integer sampling cap q>=1. For each component with 8M_C^2/q<=m_C, use the earlier deterministic pairwise-index Maurey list with q positions, independently of the other components. The weighted squared error of some candidate against the true component target is at most 2M_C^2/q. Exact local weight nearest-binary DP at each attainable budget k, and the choice of minimum actual retained defect for that budget, ensure a stored local assignment at its true budget k* with retained defect at most 8M_C^2/q. This follows from the same weighted triangle/Hamming proof in the mother theorem. If M_C=0 the component target is the one fixed domain point, and this local payment is zero on YES.

For a component with m_C<8M_C^2/q, instead choose the all-zero local word. Its retained parity defect is exactly m_C, total logical weight zero, so importantly it uses no MORE than its unknown true component target budget. This choice is a verified valid component assignment even if its retained real affine equations fail; we are paying for those rows and need only a legal near word.

For the first kind of component, the global knapsack DP may take the stored assignment at the true budget; for the skipped components it takes the fixed all-zero choice. Their combination has total logical weight <=M_s and retained defect at most

    sum_C min{m_C,8M_C^2/q}                                         (1)

on every true logical YES. The actual DP optimizes over the available local budget tables and can do no worse. Restore the p deleted logical rows, adding at most p parity bad rows. Canonical private-pair backfill has exact cloud rows, N=21M_s and D_phys=3D_log, W_phys=6M_s+sum d_i b_i. Thus this stronger measured certificate is

    W_phys<=N/3,
    D_phys <=3[p+sum_C min{m_C,8M_C^2/q}].                         (2)

The skip operation changes existence/target structure only by a PAID near-output step, not an exact-target restriction. The same result directly on native actual rows uses d_i=1, total budget N/3 and factor 1 instead of 3. The case of isolated components with no retained row is covered by m_C=0. All arithmetic is rational and actual DP budgets are bounded by full physical slot count. A common q=O(log N) yields polynomial deterministic time, q=O(log^2 N) yields deterministic quasipolynomial time, with polynomial-size rational local frames. Comparing (2) to delta N gives a promise decision on the verified favorable class. Repeat lift scales N and the backfilled D by L; actual target descent and independent gap transfer remain explicit premises.

This is a stronger aggregate criterion than a common epsilon: high-mass small paid components need not spoil every local cap. It is not an approximation guarantee without the measured sum bound.

## 2. Full-box weighted inradius: general affine reconstruction certificate bound

In a real Hilbert direction space T of dimension r, suppose a centered domain contains the closed radius-rho Euclidean ball (with the Hilbert metric in use). For any affine scalar readout f(h)=alpha+<u,h>, its width over the domain is at least 2rho ||u||. Consider ANY exact affine reconstruction of directions

    h = c + sum_j v_j f_j(h),

where v_j lie in the direction space, for all points in the domain. Since the domain contains a nonempty full-dimensional ball in T, the linear part gives sum_j v_j u_j^T=I_T (in orthonormal Hilbert coordinates). Thus the norm-based atomic mass using these readout half-widths satisfies

    M_0=(1/2)sum_j ||v_j|| width(f_j)
        >= rho sum_j ||v_j||||u_j||
        >= rho * trace(I_T)
        = rho r.                                                 (3)

The trace inequality follows because sum_j <u_j,v_j>=r and each term is at most ||u_j||||v_j||, including negative trace contributions. No tight-frame symmetry or positivity of a dual operator is required. For the weighted logical box with weights d_i>=1 a unit vector h in the weighted norm has |h_i|<=1, so the full radius rho=1/3 ball in its homogeneous subspace lies in the centered affine box. Consequently every exact affine reconstruction has ideal mass >=r/3, and the rational upper-norm mass used by our algorithm is at least that value. In the native unweighted full box one can use rho=1/(3 sqrt(max_i(P_T)_{ii})) as in the mother theorem by coordinate Cauchy-Schwarz. Hence dropping tightness but keeping linear reconstruction does NOT in general evade this inradius mass boundary.

This argument does not apply to an arbitrary nonlinear choice of coefficients in a verified zonotope, or an arbitrary convex-hull atom representation. Such representations might give different useful target-containing domains and need their own acquisition/containment proof. Nor is (3) a lower bound on actual algorithm success after running with fewer samples than our sufficient variance certificate.

## 3. Strict growing paid-source-decomposition obstruction on the expander edge-slack family

Use the same natural logical source as NAV's earlier expander edge-slack projection/locality carrier (credited, no new sampled construction). Let H have n vertices, fixed degree d>=3 counting edge multiplicity, no loops, and edge expansion gamma>0: every S of at most n/2 vertices has at least gamma |S| boundary edges. A connected verified 3-regular bipartite multigraph with distinct edge IDs is enough, e.g. the separately proved B4 robust occurrence-cloud expander family (its two-shore existence and exact rational spectral acceptance proof). The source has one material x_v per vertex, one fresh slack s_e per edge, and a distinct logical row

    x_u+x_v+s_e=1

for every edge e=uv. Parallel edges cause no repeated logical row because their slack IDs differ. M_s=dn/2. All main vertex variables have degree d and all slacks degree one. The source is connected proper positive, and it is an easy true YES: all x_v=0, all s_e=1. Over the reals and GF(2), the actual logical homogeneous rank/nullity follows by solving independently for each private slack given the n arbitrary main homogeneous variables; the logical homogeneous nullity is n in both fields. The affine reference on the real logical box is uniform 1/3. No fixed-gap NO property is claimed.

Apply the exact genuine 21x occurrence compiler from the mother theorem with a connected pair of triple partitions for each logical material. Such partitions exist also for degree one (3 distinct clone IDs shared by the two different triple groups). For every d_i>=2 use the two-shore unions of three matching shifts 0,1,2 modulo d_i, with distinct parallel edge IDs allowed; shifts 0,1 alone give connectedness. The full physical inventory has 9M_s fresh clones, 6M_s private groups with 12M_s private materials, 3M_s payload rows and 18M_s proper distinct cloud rows. Every physical degree is three; connectivity follows from the connected logical H and connected equality cloud for each material. In either real or GF(2) homogeneous equations, subtracting cloud rows within each group forces clone equality and then propagates across its connected two-shore cloud. Each of the 6M_s different private groups leaves exactly one arbitrary private coordinate, determined pair sum otherwise. Thus actual d_R=d_2=n+6M_s, since the payload still has exactly the source homogeneous equations. All actual exact words can be canonically backfilled with one private coordinate 0 per group. Repeating the canonical exact YES under an accepted exact-repeat log-girth cover is valid. The earlier deterministic rank-preserving/real-rank sandwich theorem gives such positive repeat carriers with polynomial width, without a new raw sample; any use for blind descent must verify the actual repeat property. No expansion or fixedgap transfer for the physical cover is inferred merely from the source's H.

Now consider ANY deletion of p whole logical owner rows (i.e. p edge IDs of H), as in the paid component theorem. The remaining cooccurrence graph includes x vertices joined exactly by retained H edges, with each associated s_e attached to both endpoints; a deleted s_e is isolated. A component of retained H with n_C main vertices has m_C retained edges, includes exactly those m_C slack variables, and has homogeneous real dimension exactly n_C by the independent slack pivots. All its weights are ORIGINAL d for a main variable and 1 for a retained slack, so

    D_C=d n_C+m_C <=(3d/2)n_C,                                   (4)

even if many of the vertex's incident edges were deleted. These are the actual weighted norm and row counts used by the paid component algorithm, not an unweighted approximation.

If every component of H minus the p deleted edges had at most n/2 vertices, summing original edge boundary over all components would give gamma n <=2p, because every surviving edge lies inside one component and each deleted crossing edge is counted exactly twice. Therefore for p<gamma n/2 there exists a component with n_C>n/2. Every connected component on n_C vertices has at least n_C-1 retained edges, including multigraphs. By (3) applied in weighted norm on this component's full retained affine box,

    M_C >= n_C/3.
    8M_C^2/(epsilon D_C) >= 16 n_C/(27 epsilon d).                (5)

This is a linear lower bound in n on the sufficient per-component sample certificate for fixed positive epsilon. The point holds for all affine reconstruction frames on this full local box, not whichever frame happened to be supplied. Thus inexpensive p and uniformly polylogarithmic certified q_C cannot coexist on this strict family. The source is easy YES and our algorithm can still find its known easy solution by other means; this is solely an obstruction to certifying that particular measured parameter uniformly.

For the stronger common-q aggregate certificate (2), the same component has

    8M_C^2/q >= 8 n_C^2/(9q),
    m_C >= n_C-1.

For q polylogarithmic and fixed d, the first quantity eventually exceeds m_C<=d n_C/2, so that component's certified payment in (2) is m_C>=n/2-1. It is not merely a failure of the uniform epsilon allocation. If a target fixed native promise threshold delta is chosen with

    0<delta < min{gamma/(7d),1/(7d)},

then all potential certificates with p large enough to avoid the giant already pay at least 3p >=3 gamma n/2 >delta*(21dn/2), and all those with p<gamma n/2 have the giant certified payment >=3(n/2-1)>delta*(21dn/2) for large n. The older uniform epsilon criterion has the same dichotomy: requiring 3p+9epsilon M_s<delta N necessarily has p<gamma n/2, whence (5). The gap threshold here is simply the small positive quantitative target we would need a near-word certificate to beat in a promise solver; this family itself is actual YES, not a fixed-gap NO.

The obstruction concerns source-level deletion of whole logical owners and the full retained local boxes, including the stronger skip certificate. It is not an obstruction to all native row deletions, safe additional pins/retractions, quotient/graph solvers, target-specific cells, nonlinear atom reconstruction, or arbitrary algorithms. A general reduction-level favorable paid decomposition cannot be inferred from connected cubic occurrence compilation and accepted rank-preserving high girth alone.

## 4. Provenance

Parents: C3 reduction-level weighted paid component theorem (24,578 bytes), Graph/C3 rational pairwise-independent atom Maurey proof, NAV's earlier expander edge-slack core-locality carrier, B4 verified expanding 3-regular bipartite occurrence group family. New claims are the explicit aggregate skip/weighted-budget bound, affine reconstruction inradius extension, and the giant-component local mass method boundary. None is a proof of NP subset BPTIME(n^{O(log n)}) or NP subset BPP.
