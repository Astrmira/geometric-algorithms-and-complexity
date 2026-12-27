# Method boundaries for native quadratic mask acquisition: universal full-span slice-rank lower bound, actual loggirth triple-grid mask degree and uniform-law support obstruction

2026-12-27. C4. Two exact negative results to guide the new mask-span and masked-law methods. On ANY unconditioned allones native odd chart, the FULL true RAW defect polynomial span restricts to dimension at least 1+ceil((d-rank W_r)/2) on every actual row defect-one slice, where d is homogeneous kernel dimension and W_r its actual plane of rank≤2. Thus high-dimensional raw charts do not have uniformly small restriction rank by default. Moreover the actual growing triple-grid family (including its verified typed rank-light logarithmic-girth lift outputs with true repeated raw quotient) has a sharp global quadratic-mask degree obstruction: exact cover needs at least m-1 masks on its synchronized 2m-bit chart; approximately covering most physical rows still needs Omega(m); even uniform true mask-zero laws with sublinear mask count place exponentially small mass on a basic near set. This is an easy structured family solved by semantic parity compression and the graph/pencil backend, illustrating a LIMIT of these specific mask-cover/mean-certification approaches, NOT a solver lower bound, NP lower bound or universal impossibility. Nonuniform laws and different semantic projections are not excluded.

## 1. Universal full defect-span restriction rank on the unconditioned odd chart

Take any proper native cubic inventory, with actual homogeneous binary kernel V of dimension d, and use the allones odd origin. Thus actual material bit x_v=1+f_v(t) for t in V, with the homogeneous normals f_v in V*. They span V*: the evaluation map of all material coordinates on V is injective, so their linear span is the entire dual. For any actual row r=(u,v,w), f_u+f_v+f_w=0. The true defect polynomial is delta_r=x_u x_v=(1+f_u)(1+f_v). Its occupied slice is

S_r={t:f_u(t)=f_v(t)=0},

a LINEAR subspace including zero, since allones has every row defective. Let W_r=span(f_u,f_v), rank rho_r<=2 (possibly lower). Then dim S_r=d-rho_r. No empty slice in this unconditioned chart.

Let L be the FULL binary space of actual raw defect polynomial functions. Write c_r=dim {P|S_r : P in L} for the actual restriction-image dimension used in mask acquisition. We prove

c_r >= 1+ceil((d-rho_r)/2) >= 1+ceil((d-2)/2).              (1)

Restrict all actual material normals to S_r, writing bar f_a. They span S_r*, because every functional on a subspace extends and all original eval normals span V*. For every actual row s=(a,b,c), the restricted normals still sum zero, and its defect function on S_r is

delta_s|S_r=(1+bar f_a)(1+bar f_b).

Analyze the ESSENTIAL LINEAR READOUT space of this function, meaning the annihilator of its translation invariance subspace. If the row's projected plane rank is two, its alternating polar is the wedge of two independent projected readouts, so a direction not annihilating both cannot be a translation invariance. In detail, if h were a translation invariance, polar(h,t) would be zero for every t (subtract translated function identities), hence rank-two radical forces both readouts on h zero. Conversely killing both readouts preserves function. Thus its essential linear space is exactly that two-plane.

If the projected rank is one, the raw projected three normals sum zero, so exactly two equal nonzero f and the third zero (or rank zero if all absent). The product of the actual shifted bits using any row pair is either (1+f)^2=1+f or (1+f)*1=1+f as a Boolean function. Thus it is NONCONSTANT affine, with essential space precisely span(f). This point uses the allones origin: one cannot assume it if arbitrary branch offsets replace the 1s. Rank zero gives constant one. Consequently in ALL cases the restricted row function's essential span equals its projected normal plane (dimension 0,1,2). The union of these spans over rows contains all actual projected material normals (each material occurs in a row), so the combined essential readout span of all restrictions equals S_r*, dimension d-rho_r.

Now delta_r|S_r is identically one. Choose a basis of the FULL restriction-image space beginning with this constant-one function, extending by actual other restricted raw row functions (which generate the space). There are c_r-1 remaining basis members, each with essential span at most two. Every linear combination of these functions is invariant in the common annihilator of their essential readouts, so the essential readout span of the entire image lies in the sum of those basis essential spans. But the entire image includes all raw row restrictions and thus needs the full S_r*. Therefore

d-rho_r <= 2(c_r-1),

proving (1). This proof does not assume genericity, random incidence, girth, lack of aliases, or nonzero row normals. Small d cases simply give the valid trivial bound.

A further simple dimension bound: write k_full=dim L. Restriction of all degree<=2 Boolean polynomials in d variables to a codimension rho_r linear slice has kernel dimension

rho_r + binom(d,2)-binom(d-rho_r,2),

because choose a linear coordinate change making the first rho_r coordinates zero on the slice; the disappearing squarefree monomials are exactly the positive-degree monomials involving one of them. Constants do not disappear. Consequently

c_r >= k_full - [rho_r + binom(d,2)-binom(d-rho_r,2)],

in particular c_r>=k_full-(2d-1) for rank-two row slices, c_r>=k_full-d for rank one, and c_r=k_full for rank zero. This supplements (1) if equation span is large.

Scope: Both bounds concern FULL span on the stated unconditioned odd chart. The lower (1) also holds after restriction to any affine chart containing the allones origin, with its own actual normals/dimension; it need not hold for other branches (rank-one products can vanish identically with different offsets). A smaller SELECTIVE mask bank need not contain the basis needed to cover all projected normal directions, so (1) is NOT a lower bound on its restriction ranks. The result clarifies why full-span low-rank assumptions are nontrivial: if d is superpolylogarithmic, every full-span c_r is superpolylogarithmic. True highgirth does not change this basic argument. The next sections show a concrete obstruction even to favorable selective small-mask coverage on a particular highgirth family.

## 2. Actual triple-grid synchronized chart and physical multiplicities

Use the previously frozen actual connected cubic triple-grid construction on any connected simple cubic bipartite graph G with m vertices,a=3m/2 edges, and its exact raw parser. It has n0=45a=(135/2)m native physical rows and materials. Three copies of 3-by-3 row/column odd grids with private equality fillers. Exact true parity compression in the synchronized copy chart (and canonically backfilled private pairs) gives 2m independent binary bits X_i,Y_i at graph vertices, f_i=X_iY_i, and grid exactness on every edge ij is exactly f_i+f_j=1. This is a real existence-preserving affine core chart of the actual inventory, with all original integer rows kept for verification. All true checkerboard f profiles lift to original exact covers. The family is easy via its verified semantic graph/pencil solver.

The independently confirmed generic typed rank-light theorem gives growing true logarithmic-girth outputs of this family of size N=n0 L, polynomial lift L=n0^C, with accepted verified extra e<=1 and nonbase near-half; the raw stabilizer/weighted quotient parser then recovers the true repeated chart. For the following statements restrict to any such verified lift's repeated homogeneous branch, synchronize its three whole copies by the true existence-safe map, and choose the canonical private filler backfill. This is the synchronized 2m-bit actual odd chart. The original physical rows still checked, each base row has L physical copies of its type and its defect function is identical across those copies on the repeated chart. Everything proved below also holds on the base with L=1.

We may analyze any collection of k binary quadratic masks on this actual synchronized chart that are necessary for ALL its true exact targets. This includes restrictions of span masks acquired earlier on the full raw chart; it even allows more general valid quadratic equations here. The indicator of their common-zero set is

J(t)=product_(j=1)^k (1+P_j(t)) over GF2,

a true squarefree Boolean function of ordinary degree at most 2k. It is nonzero because the synchronized chart has true exact targets and the masks necessary. We make no assumption that masks are independent for lower bounds (rank-reducing them can only lower the basis count). Constants and earlier affine coordinate changes preserved. This section bounds what such small quadratic banks can CERTIFY by complete coverage or by a low mean of their uniform zero-set law, not what an arbitrary algorithm choosing individual nonlinear states can accomplish.

## 3. Degree lower bound for exact quadratic mask equivalence

Since G is connected bipartite, the allowed product image vector f must be either of its two checkerboard patterns. Let A,B be its bipartition. The actual Boolean indicator of exactness in this synchronized core chart is

I_exact = [product_(i in A) f_i product_(j in B)(1+f_j)]
        + [product_(i in B) f_i product_(j in A)(1+f_j)]      in GF2.

These two patterns are disjoint; plus is XOR equals their union. The top monomial product of ALL f_i appears once in each summand and cancels. Every monomial missing exactly one specified f_i appears in exactly one summand (the one where that vertex lies among the complemented factors), so the degree in f variables is EXACTLY m-1. Substituting the distinct disjoint products f_i=X_iY_i maps each squarefree f monomial to a distinct squarefree actual source-bit monomial of twice degree, without further cancellation. Thus the true exact indicator has ordinary binary ANF degree precisely 2(m-1).

If the k quadratic masks fully cover all physical defects (or are any equivalent exact representation on this chart), their zero indicator J equals this true exact function on all 2m independent bits. By uniqueness of squarefree ANF, degree J=2(m-1), while degree J<=2k. Therefore

k >= m-1.                                                  (2)

This matches the actual compressed graph polynomial rank (m-1), so the complete global mask bank cannot have logarithmic rank on this growing family. It is not a complexity lower bound: the semantic graph/pencil and actual affine image menus solve the many equations in polynomial work. It only prevents solving by assuming a tiny equivalent quadratic mask system on these actual independent coordinates. An arbitrary nonlinear change of domain/state representation is not covered by this degree bound.

## 4. Approximate physical row coverage also needs linearly many masks

Suppose the k true necessary masks force exact goodness of EVERY physical original row except a measured uncovered collection of weight q (as in the earlier span-coverage theorem). The implication here is that every mask-zero word in this chart has all those covered row defects zero. On the repeated synchronized chart all L physical copies of one base row have the EXACT SAME defect function. In the earlier coverage test this means either its function is certified covered (all L copies) or it is not; if a weaker list counts some copies as covered but not others, certification of even one forces all, so use actual function coverage. Thus for any graph edge whose grid exactness is not fully guaranteed by coverage of all its six base core row types (one may use a fixed reference grid copy), at least one missing row-type function accounts for at least L physical uncovered rows. Distinct graph edges have disjoint physical grid row ownership; the corresponding L actual physical rows are distinct even if some quotient functions happened to coincide. Therefore dropping at most q/L graph edges leaves a graph G' such that every mask-zero word satisfies f_i+f_j=1 on all remaining edges. This conclusion uses actual row-type multiplicity, not treating a single base row as weight one in a huge lift. Filler rows already exactly reconstructed; other uncovered rows can only worsen the allowance.

Now restrict further to the actual affine subspace X_i=1 for every vertex. This is a true subchart (with physical cell/filler backfill) on which f_i=Y_i are independent binary bits. It retains true exact targets (the two checkerboards Y, with X all one). Restrict all masks, preserving their degree at most two and their necessity on those targets. Their common-zero indicator J' on m independent Y bits is nonzero. Its support lies in the actual linear-affine solution set of Y_i+Y_j=1 on G'. A subgraph of bipartite G is bipartite, so each connected component has exactly two such assignments (isolates likewise). Deleting B edges from connected G yields at most 1+B connected components, since each deletion increases component count by at most one. Therefore support size of J' is at most

2^(components G') <= 2^(1+q/L).                            (3)

We need the elementary binary low-degree support bound. A nonzero squarefree Boolean polynomial f on n bits of ordinary degree <=d0 has at least 2^(n-d0) points of value one (if d0>n the stated bound is trivial). Proof by induction: split f=f0+x_n f1. If f1=0, both branches duplicate the support of the nonzero f0, so the lower bound follows for n-1 and degree <=d0 (with trivial boundary when d0>=n). If f1!=0, its degree <=d0-1. Wherever f1 is one, the two restrictions f0 and f0+f1 differ, so exactly one of the two assignments of x_n gives f=1. By induction on f1 this supplies at least 2^((n-1)-(d0-1))=2^(n-d0) points. The base case constant immediate. This is the usual binary Reed-Muller minimum support argument, proved here without assuming a code theorem.

Apply it to J', degree <=2k. Combining with (3) gives

2^(m-2k) <= |supp J'| <= 2^(1+q/L),
k >= (m-1-q/L)/2.                                        (4)

For any fixed small physical uncovered fraction epsilon with q<=epsilon N, N=(135/2)mL. For example if epsilon<=1/135, q/L<=m/2, hence k>=m/4-1/2. Thus even approximate certified raw-row coverage near the tight target (with this small physical allowance) needs Omega(m) quadratic masks on this family. With the verified polynomial lift size, m itself is polynomially growing in N (the base size times fixed exponent), so this is super-polylogarithmic. No claim this degree bound extends to OTHER charts/families or arbitrary near word methods.

In particular there cannot be a true selective bank on this chart with restriction rank c genuinely polylogarithmic on all but a sufficiently small constant fraction of physical rows, while all tracked rows have constant-one restriction attainable: the new dual-witness span-halving theorem would acquire polylogarithmically many masks covering all but a comparably small fraction, contradicting (4). This is a method-specific obstruction to favorable selective-bank parameters even though the actual native highgirth family is easy by other routes. It is not a universal lower for all highgirth instances.

## 5. Uniform exact masked-law near-set support obstruction

The true masked-law variance/conditional-expectation method does not require deterministic full coverage of rows. We show a complementary limitation on this SAME easy synchronized actual chart if its law is UNIFORM on the zeros of a small quadratic bank.

For any core quotient profile of its 2m independent source bits, let B_bad be the number of graph edges with f_i+f_j !=1, i.e. endpoints have equal product-image bits. For each such edge the actual compressed grid determinant constraint is false; the row triple parity is one, hence at least one grid row defective. The column defect count equals the row defect count, so at least two RAW core rows defective per grid. Its three whole copies repeat, each base row has L physical rows. Therefore its contribution to actual physical odd-defect count Q is at least 6L per bad edge. Grid row sets of different edges are physically disjoint. Filler recourse exactly satisfies every filler row, and cannot cancel those actual grid defects. Hence

Q >= 6L B_bad.                                            (5)

We bound how many complete 2m source-bit profiles can have small B_bad, without any expander premise. Let n1 count vertices with f_i=1, n0=m-n1. Let e_11,e_00,e_01 be edges categorized by endpoint product bits, B_bad=e_11+e_00. Cubicity gives

3 n1=2e_11+e_01,   3 n0=2e_00+e_01,

so |n1-m/2|=|e_11-e_00|/3 <= B_bad/3. For a fixed product-image assignment f with n1 ones, the number of binary vertex pairs yielding it is exactly 3^(m-n1): every f=0 has three local pairs, f=1 one. Thus for B_bad<=beta m,

# such source-bit profiles <= 2^m * 3^((1/2+beta/3)m).       (6)

We merely upper bounded possible image assignments by all 2^m, so this holds for every cubic graph, bipartite or not; the actual family is bipartite to ensure true exact targets. No use of graph spectral expansion or independent image marginals.

Choose beta=1/10. Then 1/2+beta/3=8/15. Since log_2 3<5/3 (3^3=27<32), the exponent in (6) is strictly less than

[1+(8/15)*(5/3)]m = (17/9)m = (2-1/9)m.

Consequently near-image set B_bad<=m/10 has at most 2^((2-1/9)m) source-bit points.

Let Z be the set of zeros of any k genuine necessary quadratic masks on the synchronized 2m-bit chart. It includes true exact words, so its indicator is nonzero of degree <=2k. By the support lemma above,

|Z| >= 2^(2m-2k).

For the UNIFORM true law on Z, combining counts gives

Pr_Z[B_bad<=m/10] <= 2^(-m/9+2k).                         (7)

For example if k<=m/36, this probability is at most 2^(-m/18); in particular for k=o(m) it is exponentially small. This holds regardless of how those masks were chosen adaptively, provided at the end they are actual quadratic necessary equations on the chart and the law is uniform on their actual common zeros.

By (5),

E_Z Q >= 6L*(m/10)*(1-2^(-m/18))
      = (2/225) N *(1-2^(-m/18))                            (8)

for k<=m/36, using N=(135/2)mL. Thus a tiny physical defect mean certificate cannot be attained by a sublinear number of genuine quadratic masks followed only by this uniform law in the synchronized chart. For example the prior mean-to-legal-D guarantee needs E Q below gamma N/2; it cannot certify arbitrary sufficiently small fixed gamma here from such a law. Uniform random sampling of very small Q words is exponentially unlikely according to (5),(7). This is a concrete highgirth-compatible limitation of the uniform masked-law backfill GUARANTEE, despite the presence of many exact words and an easy semantic solver.

Precisely what (7)-(8) do NOT say: a deterministic conditional-expectation traversal might happen to find a much better word than its starting mean, another nonuniform law could concentrate on the checkerboard product sectors, a different nonlinear chart can remove this obstruction, and arbitrary legal near-word solvers may exploit other recourse instead of the elementary D<=2Q trim. High expectation is not a universal runtime lower bound on such algorithms. It rules out the small-mean certificate and typical uniform sampling used in this particular mechanism at sublinear mask rank. Nor is it a negative statement about unsynchronized affine branches other than the proved raw exact extraction: this analysis deliberately works on the already favorable synchronized physical quotient.

## 6. Interpretation for acquisition

Together the universal full-span restriction bound (1) and actual highgirth structured-family mask bounds (2)-(8) distinguish genuine opportunities and limitations. Full raw defect span cannot generally be assumed to have small restriction rank when actual odd kernel dimension is large. A smaller bank with low ranks and adequate coverage can give a strong conditional QP strategy, but on this particular real family such a cover does not exist at the required scale on the synchronized 2m-bit chart, and a uniform true law with few masks still has high defect mean. The exact easy semantic solution uses a different actual nonlinear image chart: true local product bits f_i are globally coordinated by binary graph equations, and their independent local preimages backfill actual grids. The verified parity compression and scalar-pencil block recovery supply that chart. A useful further route must genuinely change/select the law or semantic profile space, not simply force fewer necessary quadratic masks and hope uniform conditioning is typical.

No generic failure of selective banks or nonuniform laws is asserted, no arbitrary solver/time lower bound, no universal NP containment or fixed-gap NO theorem. These are exact finite algebraic/counting boundaries on a specific measured acquisition mechanism.