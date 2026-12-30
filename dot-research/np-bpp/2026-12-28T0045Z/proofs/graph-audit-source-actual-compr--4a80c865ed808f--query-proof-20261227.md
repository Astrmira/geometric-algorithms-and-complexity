# Star plus low-rank extra even directions: exact parametric blossom projection

This extends exact star-only scaled-even-core queries without enumerating binary-large counts of additional even directions. The key is that moving an extra even-flow divergence changes leaf degree requirements by **even integer** amounts at integer parameters. Thus every relevant blossom parity index is fixed across all integer parameter values, and a single rational parametric polytope admits exact polynomial separation even at fractional parameters. Rank one gives an elementary exact interval algorithm. For any fixed higher image rank, use the classical fixed-dimensional integer programming theorem in its linear-optimization-oracle form. No arbitrary even-core or native B2 claim.

Primary algorithm ingredients:
- Letchford, Reinelt and Theis, *Odd Minimum Cut Sets and b-Matchings Revisited*, SIAM J. Discrete Math. 22 (2008), §2.3 split graph and §3 generalized blossom minimization, https://www.lancaster.ac.uk/staff/letchfoa/articles/2008-bmatching.pdf .
- H. W. Lenstra Jr., *Integer Programming with a Fixed Number of Variables*, Math. Operations Research 8 (1983), §2 Remark (d), p.545 and §5, p.547, https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf . Remark (d) explicitly permits classes of compact convex bodies supplied with polynomial linear optimization, and §5 uses a lifted polytope to optimize on a projection. We use the fixed-dimension polynomial consequence only; no sharper variable-rank/QP running time is asserted.

## 1. Actual star and extra-direction split

Input is the exact original complete-coin bounded integer query Vq=d, including all actual old-menu dependency rows and affine offsets. Require a verified representation in reduced graph integer divergence coordinates, on a connected graph with designated root o:
- for every nonroot vertex i one grouped core star direction equal to twice its root-edge incidence, either orientation, count t_i∈[0,S_i]_Z;
- additional **even** directions twice the actual incidence columns of a supplied extra-edge graph E, with independent count boxes q_e∈[0,C_e]_Z;
- all other ordinary directions are actual once-incidence columns, count f_j∈[0,U_j]_Z.
Actual disjoint complete-coin grouping assumed; signed intervals shift target exactly first. Components with their own stars and all directions within components can be handled separately. We describe one connected root star spanning all vertices. No universal recognition of such decomposition is asserted (if supplied in a verified graph chart, checking it is mechanical).

Write B_E for the unscaled incidence matrix of the extra even directions. Let h=B_E q denote their unscaled net divergence. For fixed integer h, residual target at nonroot i is b_i(h)=d_i−2h_i. The star variable equation with ordinary divergence z_i and sign ε_i=+1 for i→o, −1 for o→i is

    z_i+2 ε_i t_i=b_i(h).

Thus the ordinary token degree D_i=z_i+I_i (I_i incoming ordinary capacities) must be in the parity interval

    G_i(h)=min(d_i,d_i−2 ε_i S_i)+I_i−2h_i,
    F_i(h)=max(d_i,d_i−2 ε_i S_i)+I_i−2h_i,
    D_i≡d_i+I_i (mod2).

Here F_i−G_i=2S_i, a constant independent of h, and the parity index is independent of integer h. We deliberately do NOT clip these nonroot endpoints to [0,actual incidence degree]; actual token degrees are inherently nonnegative and bounded by incident capacities. A negative lower endpoint imposes no extra obstacle; a negative upper endpoint means infeasible and can be rejected by the degree equations. This unclipped formula keeps all parametric degree requirements affine.

Root ordinary token parity is determined by total ordinary token capacities minus the prescribed nonroot parities, exactly as in the star-only theorem. This is constant independent of integer h. Its allowed interval is [0,actual token incidence] clipped to that fixed parity, with no independent root target equation because total divergence restores it. If the root interval is empty reject.

## 2. Parametric compact exact b-matching

Construct the exact compact token/triangle graph as before. Each ordinary arc j has a token vertex of exact degree U_j with edges of capacity U_j to its tail and head; integer multiplicities encode f_j and U_j−f_j. For each nonroot i use exact prescribed degree F_i(h), add its triangle absorber with two fresh vertices each degree S_i and all three edges capacity S_i. The two incidences at i equal an integer l_i∈[0,S_i]; token degree F_i(h)−2l_i then ranges exactly over the required parity interval [G_i(h),F_i(h)]. Root has the fixed clipped degree and its analogous constant absorber. All other vertex degrees and all edge capacities are FIXED integers. For any fixed integral h, this is exactly equivalent to the residual parity-query star/ordinary part, by the prior two-way reconstruction; negative F_i automatically infeasible, no silent clipping.

Let x be the complete matching edge multiplicity vector, M unsigned incidence matrix of this gadget graph, u its fixed integral capacity vector, and b(h) its prescribed exact degree vector. At integer h,

    b(h)=b^0 + 2 A h

for an explicit integer A (only nonroot original vertices shift). In particular every vertex's required degree parity is fixed by b^0, including cases where a baseline constant b_i^0 happens to be negative (still a well-defined parity). Reject if the total parity of b^0 is odd, since actual integral matching degree total must be even.

For any fixed integer h with nonnegative degrees, the standard capacitated b-matching convex hull is described by x within its bounds, degree equations Mx=b(h), and blossom inequalities indexed by vertex subset W and F⊆δ(W) with b(h)(W)+u(F) odd. Their form is

    2[x(E(W))+x(F)] ≤ b(h)(W)+u(F)−1.

Because of fixed degree parity, the set of indices is exactly those with b^0(W)+u(F) odd, independent of h. Under the exact degree equations these inequalities are equivalent to

    Σ_{e∈δ(W)\F} x_e + Σ_{e∈F}(u_e−x_e) ≥ 1.          (1)

Indeed b(h)(W)=2x(E(W))+x(δ(W)). For FRACTIONAL h define the rational parametric polytope by the same fixed index family (1), exact real degree equations, actual edge bounds, and the extra-edge real flow constraints B_E q=h with its actual count bounds. We do not assert fractional h slices are integral or a general b-matching polytope with nonintegral degrees. The claim is that at every INTEGRAL h the slice has precisely the true integral-matching convex hull for its x coordinates, independent of its extra flow coordinates except for that fixed h.

## 3. Exact separation at all real parameter points

First test explicit edge/flow bounds, real degree equations and extra-flow equations (and b_i(h)≥0 if desired). At a rational candidate satisfying those, (1) admits a direct polynomial separator using the classical split graph, with parity set computed from the FIXED b^0, not by pretending b(h) is integral.

Remove capacity-zero matching edges (their x always0; they contribute neither weight nor capacity parity to cuts). For each remaining edge e={u,v} with positive integral capacity u_e and actual candidate value x_e, insert fresh middle vertex m_e and two undirected halves. Choose arbitrary designation: normal half has weight x_e and parity label0; complemented half has weight u_e−x_e and parity label u_e mod2. Let T' consist of the original vertices with odd b_i^0, XOR the set of endpoints of odd-labeled half edges (including inserted vertices). It is an even-cardinality vertex set because total b^0 parity even and each odd half contributes two endpoints.

For any cut W' of this split graph, let W be its original-vertex part. Its T'-odd condition is exactly b^0(W)+number of odd-labeled crossing halves odd. If its weight is less than one, it cannot cross both halves of any original edge: their summed weight is the positive integer u_e≥1. Hence every original crossing edge contributes exactly one half; noncrossing original edges contribute none. Let F be the original crossing edges whose complemented halves cross. Then the split cut's weight equals the left-hand side of (1) and its odd parity is b^0(W)+u(F) odd. Conversely a violation of (1) assigns each middle vertex on the side that makes its chosen half cross, or on the common side for noncrossing originals, obtaining a T'-odd split cut with weight<1. This establishes exact equivalence of violations even when candidate b(h) is real fractional. The special positive-integer capacity bound used here is essential for excluding both-half crossings in a violating cut.

A minimum T'-odd cut with nonnegative rational weights is polynomially solvable by the Padberg–Rao cut-tree algorithm (primary source above, §2.2–2.3). If T' empty, none exists. If minimum weight<1, recover actual W,F by the displayed construction and return genuine violated linear inequality (1). Otherwise all blossoms pass. This is a strong rational separator independent of the numerical magnitude of capacities, and requires no noninteger-degree b-matching theorem.

## 4. Exact low-rank net-divergence projection

Let r=rank of the actual extra-edge incidence B_E, which may be much smaller than the number of extra edge directions. Its column lattice is the direct componentwise integer divergence lattice of the extra graph: choose a spanning forest of that graph; its r independent incidence columns K form an integral basis of the image lattice (each extra arc is its signed path sum). Hence h achievable by integral extra counts has representation h=K z with z∈Z^r. Conversely if z integral, any real feasible solution B_E q=Kz in integer count boxes has an integral solution by ordinary network-flow TU. This uses the actual extra-edge lattice basis, not arbitrary rational coordinates.

Insert h=Kz into the parametric polytope above, with B_E q=Kz, q in its real boxes. It is a bounded rational polyhedron in (z,q,x): x,q bounded by explicit binary capacities, z uniquely determined from bounded h by the independent forest basis (z may signed), giving polynomial bit bounds. All explicit rows and fixed-index blossom inequalities have polynomial bit coefficient size. Exact LP optimization is therefore polynomial in the explicit graph and binary data by the rational separation-to-optimization theorem and Section 3. Linear optimization on the projection P_z is done by optimizing only z coordinates on the lifted polytope. Projection is a compact rational polytope; its vertex bit bounds are polynomial since a projected vertex is a projection of some vertex of the bounded lifted polytope, with standard determinant bounds from its finite polynomial-bit inequalities.

For **rank r=1** the projection is an interval [a,b] or empty. Compute its two endpoints by exact rational LP optimization. It contains an integer iff ceil(a)≤floor(b). Choose such z and rerun exact slice feasibility. At integral z the extra flow subproblem has integral h=Kz and hence an integral solution q; the capacitated matching subproblem has integral prescribed degrees and all actual blossoms, hence an integral x solution. These subproblems are independent after fixing h, so both integral solutions can be chosen simultaneously. Extract ordinary flows and star counts from x, combine extra counts q and verify original Vq=d and interval bounds, then exact old-menu coin backfill. If projection empty or contains no integer, exact original query NO follows. This is a self-contained polynomial rank-one algorithm even for binary-large capacities.

For any FIXED r, apply Lenstra's fixed-dimensional integer feasibility theorem in its polynomial linear-optimization-oracle form (primary §2 Remark (d), §5): the compact rational P_z has an exact polynomial optimization oracle with polynomial bit representation bounds just established. Optimization on an affine lattice slice during the algorithm is likewise a lifted LP with additional explicit rational equality rows, so the required reductions remain in the same oracle class. The theorem returns an integer z in P_z or proves none. The same integral slice reconstruction gives exact query decision. This is polynomial for fixed r, not a claim of a uniform QP bound when r grows. The rank-zero case is the exact star-only solver.

It is not necessary to fix every extra edge count individually: only the extra-net image coordinate must be integral. This is a genuine rank parameter, although in an ordinary simple graph rank bounds the nonisolated extra vertex count. The known parity-flow depth-two hardness has no guaranteed constant extra-net rank in a star-plus-extra representation.

## 5. Strict binary-large rank-one control with fractional parametric degree slice

Use root o, nonroot leaves u,v,w, ordinary star directions o→u,o→v,o→w all doubled, each count capacity one. Add a single extra doubled arc u→v with count interval [0,K], K=2^40. Ordinary unit-direction path u→w→v has two arc count intervals [0,3]. All unoriented pairs distinct between star, extra, and ordinary paths. Target divergence b_u=2K+1, b_v=−2K−1, b_w=b_o=0. This is an actual supplied simplex-type query by complete-coin expansion of each count direction; the extra binary-large capacity needs O(log K) bits and the zero-offset request excludes the zeroth barycentric bit.

Root has only outgoing core star arcs, no other root-incident directions; prescribed root divergence zero forces all star counts zero in any real solution. Ordinary path flow f is equal on both edges by w balance. The remaining equation is 2q_extra+f=2K+1 with q_extra∈[0,K], f∈[0,3]. Integral q requires odd f, so feasible integer cases q_extra=K−1,f=3 and q_extra=K,f=1. No star-only solution with the extra edge set zero (K large), and it is distinct from any ordinary direction, hence cannot be merged into an existing parallel ordinary group to evade the extra parameter.

The real projected feasible interval is [K−1,K]: no original real solution lies outside it by the displayed equation, and both endpoints have actual integral matchings, so convexity of the fixed-blossom parametric polytope includes the entire interval. In particular q_extra=K−1/2 and ordinary flow2 is the average of these two genuine endpoint matching witnesses, with the correct fractional parametric degree equations and every fixed blossom inequality. This demonstrates why degree parity must be indexed by its integer-parameter base constant, not by rounding the actual fractional b(h). The exact interval algorithm chooses either integer endpoint and backfills all actual counts. The example is an easy supplied query, not a runtime separation or a physical native family.

## 6. Scope

The star, actual extra-net rank, and normalized graph representation are verified structural hypotheses, not universally acquired from source/native geometry. The fixed-blossom polytope can contain fractional parameter points; exactness is asserted only at integer extra image coordinates, recovered by the stated interval/Lenstra methods. No general parity-flow tractability, arbitrary integer-rank bound, physical fixed gap or NP inclusion follows. The method is a positive complement to the sharp depth-two classical hardness boundary: a low-rank deviation from the star remains tractable, even though arbitrary depth-two deviations need not be.

Fixed exact Fraction control: graph_star_extra_rank1_parametric_blossom_fixed_control_20261227.py and graph_star_extra_rank1_parametric_blossom_fixed_control_20261227_result.json. Uses K=2^40 and actual 12-vertex,13-edge compact token/absorber graph. For q=K−1,K and fractional q=K−1/2, constructs the endpoint and averaged multiplicities, verifies every exact degree and edge capacity, enumerates every vertex cut W and minimizes its actual blossom expression over parity-admissible F by choosing cheaper half per crossing and correcting parity with the least costly eligible capacity-odd edge. There are 4,092 cuts with admissible parity choice at each parameter; minimum actual blossom cut value exactly1 in all three cases. This is exact arithmetic and independent finite validation of the displayed parametric slices, not a numerical benchmark of the separator or Lenstra algorithm.
