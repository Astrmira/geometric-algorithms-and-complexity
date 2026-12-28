# Exact submodular gauge for the actual KEEP near objective

On the actual verified row-colored native cap-one/two parity-flow chart and actual integral unconstrained baseline, the previous theorem gives a legal near family: keep all initially FULL/EMPTY material bits, and choose one FULL in each actual C half pair (partner EMPTY). These words all have W=N/3, C rows exact, and actual absolute A/B count defect D_abs=H−2M where M is maximum compatible directed exchange matching size. Here is an exact polynomial optimization case by aggregate cubic curvature and gauge. The general pseudo-Boolean submodularity/mincut machinery is classical and was already used in B4 source work; the actual correlated KEEP objective and strict physical cancellation control are the application. No generic solver or fixedgap classification.

## 1. Actual arity-three aggregate

Use one true Boolean phase per actual C half pair. For every half t, its sender role is one signed phase literal, receiver opposite. Candidate directed exchange graph has at most one outgoing arc per half, and at most TWO incoming candidates at any receiver t because its selected baseline A/B row has only two other actual material slots. For fixed phase assignment the receiver contributes one match iff it is receiver and some actual incoming candidate tail is sender; each sender has only one missing row, so choose one compatible edge per receiver, all disjoint. Thus

    M(z)=Σ_{half t} [receiver_t(z)] · OR_{u→t} sender_u(z)

exactly. Empty predecessor set contributes0. Optimizing D_abs is minimizing F(z)=−M(z), a true degree<=3 multilinear Boolean polynomial after expanding OR and signed literal phases, reducing repeated variables z_i²=z_i. Each actual coefficient is integer; multiplicity and signs aggregate across receivers. Each phase appears in at most FOUR nonzero original receiver factors: its two half vertices may be receiver factors themselves, and each can be predecessor in at most one other factor. This bound uses actual functional outdegree and C pairing, not arbitrary formula occurrence.

The objective is absolute defect, not necessarily exact parity defect minimization; for all these legal words D<=D_abs<=2D. Returning a low verified value gives an actual near word, but a constrained optimum lower cannot establish original fixedgap NO.

## 2. Exact complete gauge test for aggregate cubic submodularity

Write unique multilinear F=c+Σ a_i z_i+Σ_{i<j} a_ij z_i z_j+Σ_{i<j<k} a_ijk z_i z_j z_k. For each distinct actual pair i,j, its Boolean mixed second difference is

    Δ_ij(z_rest)=a_ij+Σ_{k≠i,j} a_ijk z_k.

Its exact min and max over ALL other phase bits are a_ij+Σ min(0,a_ijk), a_ij+Σ max(0,a_ijk). Not a relaxation: the other phase coordinates are independent and this expression affine. Thus any gauge z_i→1−z_i flips the sign of Δ_ij iff it flips exactly one coordinate of the pair; flips of other coordinates merely permute the full evaluation cube. A Boolean function is submodular iff every pair cross difference nonpositive (standard telescoping marginal proof). Therefore:
- if min<0<max, no global coordinate-complement gauge exists;
- if max<=0 with min<0, require pair gauge bits equal;
- if min>=0 with max>0, require opposite;
- identically zero imposes no requirement.

These signed pair constraints are exact binary parity conditions, solved mechanically by union-find or 2SAT. If inconsistent, this method unavailable, not any feasibility NO. If consistent, transform the full polynomial exactly by the chosen gauge. Aggregate cancellation before curvature is essential; checking each receiver factor independently is unnecessarily restrictive.

## 3. Exact polynomial mincut optimization on the gauge-submodular class

For transformed submodular F, each a_ij+Σ_{k:a_ijk>0} a_ijk <=0. Allocate −w of each pair's quadratic coefficient to every positive cubic w xyz containing that pair. The remaining pair coefficients a'_ij=a_ij+Σ positive cubic weights <=0. Represent each negative cubic −w xyz by

    min_{u∈{0,1}} w u(2−x−y−z),

verified by count x+y+z=0,1,2,3. For each positive cubic together with its three allocated pair terms,

    w xyz−w(xy+xz+yz) = min_{u∈{0,1}} w u(1−x−y−z).

Again exact for all Boolean inputs by count. Each auxiliary u distinct to its term; minimization independently realizes the exact F at fixed original phase state. Expanded quadratic terms from auxiliaries and remaining pairs have nonpositive cross coefficients. A term −w xy equals (w/2)|x−y|−(w/2)(x+y), so graph capacities nonnegative; arbitrary unary linear terms become source/sink edges plus constants. Standard s-t mincut minimizes this exact quadratic extended energy in polynomial rational bit time. Recover original phase gauge, actual FULL/EMPTY choice for every half, retained even bits, verify physical legal weight and actual row defect. This is exact minimization of D_abs in the KEEP C-exact family, not necessarily the arbitrary full physical optimum.

## 4. Paid receiver-factor removal and verified approximate objective

If a supplied set P of actual receiver factors is removed, and the remaining aggregate objective is gauge submodular by the exact test, minimize remaining F by the above. Because every removed matched indicator is in {0,1}, for resulting assignment z0 and true best z* in the restricted family,

    M(z*)−M(z0)<=|P|,

by comparing retained M and missing contribution bounds. Hence D_abs(z0)<=min D_abs+2|P|. Output still legal; no physical row removed from evaluation, this is only objective selection certificate. If no useful P, no guarantee.

Mechanical conditional acquisition of P: at a mixed-sign curvature pair, any successful factor deletion bank must delete at least one remaining actual factor involving that pair, otherwise its Δ unchanged. There are at most4 such factors due true phase occurrence bound. At an inconsistent signed gauge cycle, any successful deletion bank must delete at least one factor touching any pair constraint of that cycle, because otherwise all those actual aggregate pair requirements unchanged. Branch on their union, recompute entire aggregate upon deletion (cancellation may change other pairs), reject exhausted budget. This is complete for obtaining gauge-submodular residual objectives within a measured paid factor budget, with branching bank size possibly linear; no universal small bank. Dropping at most r actual phase variables' incident factors pays at most4r factors, but one must recheck gauge after their removal rather than assume it inherited (cancellation can disappear). These are sufficient near optimization mechanisms, not general original exact or fixedgap solvers.

## 5. Strict actual row-colored physical cancellation control

Take the actual 12 materials x0,x1,y0,y1,z0,z1,w0,w1,e0,e1,e2,e3 and 12 proper distinct rows, grouped:

A: (x0,y0,z0), (x1,y1,z1), (w0,e0,e1), (w1,e2,e3).
B: (y0,w0,w1), (y1,x0,e0), (z0,x1,e1), (z1,e2,e3).
C: (x0,x1,e0), (y0,y1,e1), (z0,z1,e2), (w0,w1,e3).

Every material has exactly one incidence per A/B/C, actual full proper square cubic, connected by its displayed rows. Baseline selects x0,x1,w0,w1 at A rows, y0,y1,z0,z1 at B rows, each in its own row; all eight non-e materials HALF, four e EMPTY. Doubled counts sum2 per C. No FULL. Actual C phase sender bits x0=x,x1=1−x, y0=y,y1=1−y, z0=z,z1=1−z, w0=w,w1=1−w.

The two A receiver factors with incoming halves give negative matching objectives

    −(1−x)(y+z−yz),  and  −x[(1−y)+(1−z)−(1−y)(1−z)].

Each individually is a frustrated cubic on three distinct phase coordinates: one pair mixed discrete derivatives not required, but on its active orientation the receiver/predecessor pairs require equal gauge and the predecessor/predecessor pair opposite, impossible. Their aggregate simplifies to −x−y−z+xy+xz+yz. Remaining nonzero B receiver factors are −(1−y) (because w0,w1 are opposite sender bits so OR=1), −xy, and −(1−x)(1−z). All other receivers lack predecessors. Total F=−2+yz. Flipping one of y,z gives a submodular pair, x,w free. Therefore actual aggregate succeeds though individual frustrated factors fail.

Legal KEEP absolute defect is 8−2M=4+2yz, min4. This is NOT original exact NO: independent exhaustive check finds one actual exact physical word selecting x0,z1,w1,e1, toggling just one initially even empty e1. Exact 16 C-opposite role states verify full original row counts, legal weight4 and D_abs in {4,6}; actual parity D in {2,4,6}. Lowgirth/repeated material pair scope only, not a growing highgirth or fixedgap control. It witnesses genuine actual aggregate algebraic cancellation, not a general complexity separation.

Portable independent finite check graph_keep_submod_strict_fixed_20261228.py and graph_keep_submod_strict_fixed_20261228_result.json; SHA-256 result 50ff885ce39a273f896e85334770ccabdf8bbec13ba0458f136e3714a46ee87a. All16 phase assignments and all4096 original Boolean words exact enumerated.

Mother: graph-audit-actual-row-colored-native-B2-paid-even-material-release-functional-exchange-pseudoforest-2SAT-exact-budget-conflict-hitting-legal-KEEP-defect-objective-proof-20261227.md
