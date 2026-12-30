# Actual parity-syndrome circuit components plus provider matroid intersection: constructive exact/paid source recourse
## Main statement and scope

A new globally acquired source chart and constructive repair algorithm for actual signed proper ternary OR3 formulas (including balanced exact5 physical source stocks). It combines the ACTUAL parity-defect syndrome, decomposition into direct-sum circuit components of its column matroid, and actual literal nonzero readout constraints on the full homogeneous root parity kernel. It is distinct from the previous parity-bank retained-check/dummy theorem (here correction rows in a syndrome basis are chosen and providers act in the TRUE unchanged homogeneous kernel), from local satisfiability menu matching, and from arbitrary kernel shift dominance. No claim that the sufficient provider independence criterion holds on arbitrary source SAT, no arbitrary NP solver/reduction. A strict connected balanced exact5 toroidal high-width positive family and a distinct connected SAT negative control establish scope.

Every original row here is an actual clause OR of three distinct signed root literals, not an abstract free provider. The algorithm always constructs an actual root assignment in deterministic polynomial time (weighted matroid intersection), with a directly verified upper bound via the paid basis. If no paid options are needed it is exact SAT. Even when paid options are needed, only their actual activated even-parity rows remain as genuine nonlinear OR constraints; an exact restricted-coset backfill takes exponential time in that measured number, not in the raw root rank. A failed exact condition is UNKNOWN for arbitrary SAT, never a general NO.

## 1. The true source parity syndrome and its active circuit components

Let z∈F_2^n be actual Boolean root bits, A∈F_2^{m×n} the actual unsigned source incidence row matrix (three ones in each proper clause), and b∈F_2^m with

    b_i = 1 + (# negative literal occurrences in actual row i) mod2.

Thus the actual literal truth count in row i is odd iff (Az)_i=b_i. Define actual parity-deviation bits e=Az+b: e_i=0 means odd truth count (automatically satisfied OR3), e_i=1 means even truth count (zero or two; the zero case is the only failure). Put K=ker A, d=dim K. Let H be any full row-rank matrix whose row space is the left kernel ker A^T. The necessary and sufficient syndrome relation for a possible deviation word is

    H e = H b = s.                                    (1)

Necessity by H A=0; conversely H(e+b)=0 means e+b∈(ker A^T)^⊥=im A, so solve A z=e+b by ordinary Gaussian elimination. The homogeneous solution space of EVERY such parity profile is the same actual K, independent of e. This is the key nonlinear recourse leverage: every odd row is protected automatically, and each even row becomes satisfied by forcing just ONE actual literal true (then actual truth count exactly two), regardless of which actual solution of its affine parity equations is used.

We find the direct-sum decomposition of the actual column span of H mechanically. Select any column basis B_0 by Gaussian elimination. For each nonbasis nonzero column H_i, express it in B_0; connect its actual row label i to each basis label with coefficient1, obtaining its actual fundamental circuit. Zero columns are loops of rank zero. Use connected components/DSU of this finite incidence relation over actual row labels (basis labels not connected to any nonbasis remain singleton coloops). Every component's columns span exactly the subspace spanned by the basis columns in that component, because all the fundamental circuit support lies there. These subspaces are in direct sum since the basis blocks are disjoint. In fact this is the usual column-matroid circuit component decomposition: any further direct-sum split would have to keep each minimal fundamental relation intact, hence cannot split one DSU component. No need to enumerate arbitrary circuits.

Express the actual target s in the full column basis. Call a nonzero-rank component ACTIVE if at least one of its basis coordinates in s is nonzero, equivalently s has nonzero projection in its direct-sum subspace. Let I be the union of active actual row-label components and U=span{H_i:i∈I}. Then s∈U, and all inactive parity deviations may safely be chosen zero for solving (1). This is a choice of a sufficient source chart, not a claim that every SAT target has e=0 on all inactive components. Write r_act=dim U. If s=0, I empty and solve all odd parity equations directly, giving exact actual SAT; no provider bank needed.

One may instead supply any verified set of actual row labels J whose H-column span contains s, use U=span H_J and restrict the same construction to J. The active circuit selection is the canonical mechanically acquired option. If a target-specific low-rank span is measured, all rank≤k column-generated candidate spans can be enumerated using at most k actual H columns in m^{O(k)} time and checked for containing s, then the same basis algorithm applied. This only supplies stronger conditional acquisition, not a universal small rank result. The main unconditional algorithm uses I automatically.

Note the distinction from trying to span the entire syndrome space: for actual balanced exact5 source m=5n/3, rank H=m−rank A=2n/3+d>d. The full syndrome basis cannot possibly be supported by independent K-readout provider constraints. The active component choice can discard arbitrarily many inactive dependency ranks and is essential in the strict examples below.

## 2. Actual provider options and ordinary two-linear-matroid intersection

Fix a true basis G∈F_2^{n×d} of K. For an actual root v in row i, its readout normal on the homogeneous parity kernel is the row q_v=G_{v,*}∈F_2^d. A negative literal has the same normal and the opposite affine bit offset. For any chosen particular root solution z_0 of A z=e+b, truth of the actual literal in that slot is a scalar affine equation in t∈F_2^d for z=z_0+Gt. Its coefficient is q_v and its required right side is computed from the literal sign and z_0. If a set of such actual chosen literal normals is linearly independent, EVERY prescribed tuple of their truth values can be realized on that coset, by Gaussian elimination. No assumption of pairwise independence or fictitious root variables.

Build a ground set of actual options (i,j) for each i∈I and each of its three actual literal slots j∈{1,2,3}. Define two standard linear matroids on this same ground set:

    M_1 option column = H_i in U,
    M_2 option column = q_{v(i,j)} in F_2^d.

Independence in M_1 ensures selected actual row labels are distinct (option copies of a nonzero column are parallel) and their syndrome columns independent. Independence in M_2 ensures the actual literal provider equations can all be imposed simultaneously on K. A zero normal is a loop and cannot be selected; the criterion is deliberately sufficient and may omit a literal already true with zero normal. The projection of the second independent-option family to row labels is the usual linear independent-transversal/Rado matroid, but no separate representation theorem is needed: perform ordinary two-linear-matroid intersection directly on the actual option columns.

If there is a common independent option set of size r_act, its actual row labels B give a basis of U and a simultaneous independent provider for each. Solve s=H_B e_B uniquely in this basis, set e_i=0 outside B. This is an actual feasible syndrome profile (1). Use Gaussian elimination to find particular z_0. For rows i∈B with e_i=1, impose the selected option literal truth=1 using their independent subset of M_2 normals. Backfill z=z_0+Gt. Every e_i=0 row is odd, hence satisfied. Every e_i=1 row has its selected actual true provider and even parity, hence exactly two true literals and is satisfied. Check all actual source clauses. This proves exact SAT by constructive all-row backfill.

The existence of such a basis is not an equivalence to SAT. It need not hold on an actual satisfying instance, even on a connected balanced exact5 instance (Section 6). In particular nonexistence of an independent common basis does not certify NO.

## 3. Weighted dummy basis: an always-valid paid nonlinear correction

For every actual active row i add ONE dummy option with the same H_i column in M_1 and with a fresh private independent unit direction in M_2, in a direct-sum space F_2^d⊕F_2^{I}. Every genuine provider column uses the original q_v block with zero private components; different dummy units are independent and orthogonal to that block. A selected row cannot use both a real and dummy option due parallel H columns. Assign nonnegative physical source row cost c_i to selecting dummy i, zero to selecting a real option. Unit costs are sufficient for ordinary unweighted defect. A full H basis with all dummies is feasible, so maximum common independent cardinality is exactly r_act.

Use the classical polynomial weighted two-matroid intersection algorithm (for primary reference see E. L. Lawler, *Matroid Intersection Algorithms*, technical report archive https://www2.eecs.berkeley.edu/Pubs/TechRpts/1971/Archive/ERL-m-333.pdf, maximum cardinality and weighted intersection with polynomial independence oracle; see also J. Edmonds, *Matroid Intersection*, Annals Discrete Mathematics 4, 1979, doi:10.1016/S0167-5060(08)70817-3). Both independence tests here are explicit rational/GF2 linear rank. Use cardinality priority by choosing option reward M=1+Σ_{i∈I} c_i, subtracting c_i for each dummy. For any cardinality r feasible set, cost penalty at most Σc_i (distinct row labels); its total reward at least rM−Σc_i>(r−1)M, the maximum possible reward at smaller cardinality. Thus maximizing weight finds a full basis and minimizes dummy cost among all such restricted independent charts. Rational weights can be treated by exact rational arithmetic or common-denominator scaling with polynomial bit length; no pseudo-polynomial enumeration is needed.

Let B be its chosen row labels; solve s=H_B e_B, all other e=0, then A z_0=e+b. For each genuinely selected provider whose row is ACTUALLY even (e_i=1), impose that actual literal true on the full K coset as before. The normals remain independent since the real options form an independent subset in the direct-sum M_2 representation. For dummy selections impose no truth constraint. All odd rows are protected and every real selected even row is protected. The only possible failed clauses are ACTUALLY even rows activated among the dummy options. Thus the directly evaluated actual source word satisfies

    weighted actual OR3 deficit
       ≤ Σ_{i selected dummy, e_i=1} c_i
       ≤ minimum total dummy cost over the chosen full-basis chart.

This is an upper bound on actual physical row failures, with each row label paid at most once. Dummy options are not fictitious physical satisfaction: an activated dummy row may fail, and is counted honestly. Some are satisfied automatically or have e_i=0, so the actual failure can be much lower. Zero dummy optimum constructs an exact word; positive dummy optimum need not imply positive actual deficit or infeasibility.

The restricted basis cost minimized here is distinct from true global source optimum, and even from minimum actual activated dummy cost (which depends on the basis coefficients e). No generic small bound on the paid count or cost.

## 4. Exact nonlinear residual backfill in the chosen affine coset

After solving the chosen syndrome profile and imposing its real even-row truthful providers, we have an explicit nonempty affine root chart z=z_1+K' (Gaussian elimination). Every clause outside the set D_even of selected dummy rows with e_i=1 is already protected in this chart: odd parity means OR satisfied, and real even selected rows have one enforced literal true. Let k=|D_even|, measured on the ACTUAL chosen basis coefficients, not total basis rank.

There is an exact 3^k poly(n,m) algorithm for SAT within this restricted chart: for each actual even dummy row choose one of its three actual literal slots to enforce true; solve these k linear equations simultaneously on K'. If consistent the resulting root assignment satisfies every dummy row too. Conversely any actual exact assignment in this restricted chart has at least one true literal in each of these rows, yielding an enumerated consistent choice. Thus exact residual feasibility here is determined with full physical backfill, not a relaxation.

For minimum weighted residual deficit within this restricted chart, enumerate four options per such row: enforce one chosen true literal (three possibilities), or skip it and pay its actual row cost. For each consistent selected enforcement bank, Gaussian backfill gives a word with true failure cost at most the sum of skipped row costs, since all enforced and outside rows are protected. Keep a minimum skip-cost bank and verify true actual objective; every optimum word in this restricted chart induces a bank by picking an actual true literal in every satisfied residual row and skipping exactly its failed ones, so the minimum skip cost is ≤the optimum actual cost. Conversely every consistent bank backfills an actual word of cost≤its skip cost and optimum≤that word's cost. Hence equality, and exact minimum actual deficit in the restricted coset after real providers. This is a genuine nonlinear OR repair with exponential factor only 4^k, not an arbitrary source solver. If k is large, use the already returned polynomial-time paid word; no universal small k or basis adequacy is claimed.

The construction takes the completely nonlocal parity circuit structure as one certified chart acquisition, followed by exact small nonlinear recourse; it does not need a low source width, local search basin, or short parity circuits. Nor does it assume all source variables are in the readout dictionary of a known target.

## 5. Strict connected actual balanced exact5 high-width positive family

Here is an explicit analytic/source control where the discarded inactive circuit components make the method strictly stronger than the impossible full-syndrome-basis requirement. Every actual source row is a proper ternary clause, all distinct as signed clauses, every root appears in EXACTLY five clauses with two positive and three negative occurrences.

Start one module with twelve actual root labels e_1,...,e_6,u_1,u_2,u_3,v_1,v_2,v_3. Define distinct unordered ternary scopes A_1,...,A_4 (each has two distinct signed actual rows), B_1,...,B_3 (each has three), and C_1,...,C_3 (each has one), as follows; displayed root order fixes each later sign pattern.

    A1=(e1,u1,u2), A2=(e6,u2,u3),
    A3=(e2,e3,u1), A4=(e4,e5,u3).
    B1=(e1,e2,v1), B2=(e3,e4,v2), B3=(e5,e6,v3).
    C1=(u1,v1,v3), C2=(u2,v1,v2), C3=(u3,v2,v3).

Actual signed rows:
- A1: +++ and --- (complement pair, opposite parity RHS).
- A2,A3,A4: -++ and --- (same parity RHS; first listed e is the same-negative slot).
- Each B: +++, -+-, --+ (all even count of negatives, same parity RHS).
- Each C: ---.

Check actual occurrence signs. Each e belongs to one A pair and one B triple. In A, the mixed A1 or nonfirst slots give one positive; first slots e6,e2,e4 of other A give zero positive. In B, first slots e1,e3,e5 give one positive? Here we must match actual counts: B patterns +++, -+-, --+ have first-slot positive count ONE (only +++), other slots TWO. Thus e1,e3,e5 mixed in A give total2, and e2,e4,e6 same-negative in A give total2. Each u belongs to two A mixed slots and one negative C occurrence, giving2 positives and3 negatives. Each v has two positives among its B triple and two negative C occurrences, giving2 positives and3 negatives. All scopes proper distinct and signed patterns within each scope distinct. There are n=12 roots,m=4·2+3·3+3=20 rows.

The e-root incidences among the group supports form the connected path A1—B1—A3—B2—A4—B3—A2. A linear GF2 dependence among the TEN DISTINCT unsigned support rows has equal coefficients at the A/B nodes along this path, by the e root equations. Each u root occurs in two A scopes plus its corresponding C, so the corresponding C coefficient must be zero. Each v root occurs in one B scope and two C scopes, whose coefficients are zero, so the B coefficient is zero and hence every A/B coefficient zero. Thus the ten distinct support rows are linearly independent (rank A=10), d=2.

It follows exactly that the row dependency space of all twenty actual rows is the direct sum of the even-sum dependence subspaces within each repeated support scope: writing a dependence, its group coefficient-sums must each be zero since the distinct support row vectors are independent. In such a group of size q, H columns may be represented as q−1 independent units and their sum; the group itself is a circuit (q=2 gives parallel elements; q=1 gives a zero column). These are the actual direct-sum column components and ranks q−1. The syndrome projection is zero exactly when b is constant within that group. In this signed module only A1 has different parity RHS across its two rows, so only its rank-one syndrome component is active. Full H rank is (20−10)=10, impossible to span with d=2 providers, but active rank r_act=1.

The homogeneous K equations can be solved explicitly with free bits u1=a,u2=b:

    u3=a+b, e1=a+b, e2=0, e3=a, e4=0,
    e5=a+b, e6=a, v1=a+b, v2=a, v3=b.

Direct substitution in every unsigned support row gives parity zero. In particular q_{u1} is nonzero. Choose actual A1--- row as the syndrome basis element and its negative u1 literal as real provider. This solves the active syndrome by toggling precisely this even row (both A1 rows now share root parity RHS1). A true resulting assignment is

    u1=u2=u3=0, v1=v2=v3=0,
    (e1,e2,e3,e4,e5,e6)=(1,0,0,1,1,0).

Check A1+++ has one true literal and A1--- has two true literals. All other actual rows have odd truth count (by the explicit A root parity RHS and signs) and are satisfied. The selected provider negative u1 is true. Thus the actual common basis has no dummy payment and gives exact SAT.

Now take M=k² copies of this entire module, with k≥3 for a genuine torus. Index modules by the k-by-k toroidal grid. KEEP V1_i's B1 occurrence in its own module. Reattach its two negative C occurrences from its own C1,C2 to C1_{σ(i)} and C2_{τ(i)} respectively, where σ is one horizontal cyclic shift and τ one vertical cyclic shift on the torus. Other actual incidences fixed. Since σ,τ permutations, all actual occurrence counts and signs unchanged. Distinct proper scopes persist: the B/A roots identify their own scopes, C scopes contain their own distinct u, and each shifted V1 remains just one root with its own type; no scope repeated across modules except the intended signed duplicates within A/B.

The ten-per-module distinct unsigned support rows remain independent: internal e path equalities fix A/B coefficients to one common phase per module, each local u still kills its own C coefficient, and every v belongs to one B and two (possibly foreign) C scopes now all zero, hence kills its local B. Thus rank A=10M,d=2M, full H rank10M. Exactly the M separate A1 circuit components are active, each rank1. For each module, the homogeneous vector of the unshifted module with a=b=1 has v1=a+b=0 and zero entries outside that module. It still obeys all shifted C rows because the only rewired root coordinates v1 are zero. These M actual independent kernel directions prove the selected q_{u1_i} readouts simultaneously independent (their value on direction j is δ_ij). Therefore choosing each A1--- row and negative u1_i provider gives a common independent basis of the entire active syndrome span (rank M), zero dummy cost. The displayed exact target repeated in every module has all v coordinates zero, preserving all C rows despite rewiring.

The actual source incidence graph is connected and has a k-by-k grid minor (indeed toroidal grid minor): after ignoring the cross-module V1-to-C1/C2 incidences, within each module the A/B path plus u roots connect all C scopes, and each v root has its own B incidence; all actual duplicate rows of those scopes remain connected via their local roots. Thus each module has an actual connected internal subgraph containing all its root and row vertices. The shifted V1 incidences then connect modules according to horizontal and vertical torus shifts, and contracting each connected module produces the grid minor. Treewidth grows at least order k. This is a strict actual balanced exact5 high-width SAT family solved by the new nonlocal component+provider criterion, not a bounded-treewidth shortcut, and full syndrome common-basis rank condition fails on all of it. The construction needs no high SOURCE girth claim: repeated scopes cause actual small incidence cycles. It is a scoped positive structural carrier, not a hard source reduction.

## 6. Negative control: connected syndrome component with rank obstruction even on exact SAT

Take any connected simple cubic bipartite graph G with t vertices in each shore and an actual perfect matching (every such regular bipartite graph admits one by Hall). Create one source root for each of the 3t edges. Each shore vertex defines the proper triple of its three incident edge-root labels.

For each first-shore vertex put two actual signed rows +++ and --- on its scope. For each second-shore vertex put three actual rows +--, -+-, --+ on its scope. Every root occurs in its first endpoint pair with one positive and one negative, and in its second endpoint triple with one positive and two negative. Thus actual degree5 and signs2+/3−. Scopes of different vertices are distinct on a simple cubic graph: two vertices in opposite shores share at most one edge, same-shore scopes disjoint. Actual signed rows proper distinct, source graph connected. The Boolean word selecting exactly the matching edge roots is SAT: first-shore complementary rows have truth counts1 and2; each second-shore row has truth count3 if its unique positive slot is the selected edge and count1 otherwise. All actual rows true.

The DISTINCT unsigned support rows (one per 2t vertices) are the vertex-edge incidence rows of the connected graph over GF2. Their only nonzero dependence is their full sum, because a row-subset boundary consists of graph cut edges and any nonempty proper vertex set of a connected graph has a crossing edge. Rank A=2t−1 and d=3t−(2t−1)=t+1. The actual repeated row matroid has a size-two circuit between parallel copies at every group; choosing one copy of every vertex group gives the full actual group-support dependence circuit. These circuits link all actual row labels.

To see H's column decomposition also has only ONE nonzero connected component without relying on a black-box duality assertion, suppose its column span decomposed as a nontrivial direct sum on two groups of actual row labels. Every row dependency vector (row space of H) is the evaluation of a linear functional on these H columns, and restricting it separately to either column-span summand yields a separate dependency supported on that group. Hence any inclusion-minimal nonzero row dependency (actual circuit) must lie wholly in one of the two groups. The parallel-copy two-circuits and the chosen full-support group circuit just described put every actual row label in the SAME group, contradiction. There are no zero H columns, as every actual row participates in a parallel-copy dependency. Thus H has a single circuit component, and the syndrome s is nonzero because each first-shore complementary pair has opposite b signs. The entire component is active with rank

    r_act = m−rank A = 5t−(2t−1)=3t+1 > d=t+1.

No common real-provider basis can exist. With unit dummy costs at least r_act−d=2t dummy options needed in any full-basis chart, despite the verified actual SAT word. This explicitly shows both exact zero-paid sufficiency and restricted pay can fail/exceed actual OPT badly, even connected balanced exact5 and even high-width by choosing such a cubic bipartite grid-like graph. One may still be able to repair its activated dummy residual exactly or use a different syndrome chart; the criterion failure does not prove NO or a general solver obstacle.

## 7. Fixed exact control and scope

Fixed replay artifact c7-active-syndrome-provider-matroid-balanced-exact5-n12-N108-torus-K33-fixed-source-controls-replay-20261228.js was executed in hosted exact BigInt arithmetic (no raw highgirth stock, no search/tuning). It constructs the displayed actual signed rows; calculates exact GF2 rank A, K basis, H basis, fundamental-component direct sum and active rank; checks each physical source occurrence sign, proper distinct rows, connectedness; and verifies the constructive actual assignment and chosen syndrome/provider option columns. Frozen outcomes:

- Positive single module n=12,m=20: rank A10,d2,H rank10,10 H components, active rank1, chosen H rank1 and actual provider rank1, selected even rows precisely [1] zero-based, true source failures0.
- Positive k=3 torus M=9: n=108,m=180, rank A90,d18,H rank90,90 H components, active rank9, chosen H rank9 and actual provider rank9, actual even rows equal the nine chosen A1--- rows, true source failures0.
- Negative K3,3 t=3: n=9,m=15,rank A5,d4,H rank10,single active component rank10, explicit matching word true failures0. Its parity-even rows are [1,3,5] zero-based, and full active basis independence impossible by rank.

All three exact actual occurrence balance/proper/distinct/connected checks passed. The replay verifies the explicit selected exact basis, not an empirical weighted MI algorithm speed or random performance. The theoretical polynomial weighted construction and residual exact-coset proof are independent of the control.

This gives a genuine constructive source acquisition from actual parity circuit decomposition and nonlinear provider recourse, including an always-valid restricted paid upper and exact residual finishing. It does NOT imply that arbitrary balanced exact5 SAT has small activated ranks or small dummy cost, nor that the actual full native raw source chart is blindly identifiable in every input. That parser is a separate constructive question. No NP inclusion, general solver lower bound, or raw highgirth gap claim on the positive examples. Independent audit is requested.
