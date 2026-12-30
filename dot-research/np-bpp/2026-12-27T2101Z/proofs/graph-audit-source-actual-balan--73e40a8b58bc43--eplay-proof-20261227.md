# Actual multi-signal run-flow lower bound and independent Markov physical rounding

## 1. Exact physical scope

There are disjoint ordered equality paths of signal occurrence copies and actual guarded odd-cycle pods. Each pod has an odd private cycle of ell vertices and 2ell proper ternary rows, two opposite inequality clauses per cycle edge, with a signal literal as guard. Different guard occurrences of one pod may now belong to different signal paths. Fresh private cycle roots, private alias chains and all equality-guard packets are disjoint by their actual physical row ownership. Each guard occurrence has one actual port, with a specified demanded bit for satisfying its guard. Demand signs may vary by occurrence in the general theorem.

For fixed physical signal bits the exact minimum pod defect is zero if any own guard is true, otherwise one. For the lower, all false guards plus zero physical defect in its semantic rows and private alias chains would imply a true odd cycle of inequalities. For the upper, choose any enabled guard and alternate along the remaining cycle path, with phase chosen so just that one inequality clause on the omitted edge would fail; the guard makes it true. If no guard is enabled, one failed inequality clause remains. Every private root can be uniform in the upper witness. A signal path equality link independently costs one if its two actual copied bits differ and zero otherwise. The earlier guarded implication packets and balanced exact-five fillers realize these local minima, with no requirement of semantic copy consistency; all physical clauses are counted once. Thus

D(x)=sum of signal switches + sum of indicators that a pod has no true guard port

is exactly the minimum actual physical defect for the specified signal words. The construction allows weighted nonnegative rational owner costs when the local factors have the corresponding verified weighted table. The control below uses unit actual physical row costs. The scope is an ordinary source completion, not native B2 girth.

## 2. Run-flow LP with factor-specific expanded laws

For path i of n_i ports, construct an acyclic graph with source, terminal, and vertices (r,b), where r is the ending position and b in {0,1} is the last run bit. For every nonempty interval [l,r] and bit b, insert an arc from (l-1,1-b) (source if l=1) to (r,b), of cost 1 if l>1, else 0. Add terminal arcs from (n_i,b) of cost 0. Its source-terminal paths biject with complete Boolean words via maximal monochromatic runs; adjacent runs alternate. Let f_i be a nonnegative unit source-terminal flow on this DAG. The linear switch cost is sum_e c_e f_i(e).

For each actual incident pod p on path i, call an arc a hit if that actual run contains at least one of p's physical ports demanding its bit. Build a two-state expanded copy of the DAG with a hit flag h. Before the source the flag is zero. Along each arc the new flag is h OR hit. Let g_ip be a separate unit flow on that expanded DAG, and require for every base arc e that the sum of its expanded arc flows equals f_i(e). Let H_ip be the terminal flow mass in state one, in [0,1]. Include nonnegative u_p with u_p >= 1 - sum_i H_ip, summing only incident paths. Minimize

L = sum_i,e c_e f_i(e) + sum_p u_p.

This is a rational LP of polynomial size: O(n_i^2) base arcs and two copies per actual factor/path incidence. Ordinary absent factor coordinates are ignored. The optimum is attained since every bounded unit acyclic flow has finite coordinates, and each u_p can be decreased to its minimum, at most one.

Every actual word lifts to integral base and expanded flows. Its local H_ip flags are exact hit indicators, so u_p can be set to the actual pod defect, proving L<=OPT_phys. Crucially the g_ip are separate factor-specific laws with common arc marginals only. They need not extend to a single joint law on complete words, even on the same path. Nor is the LP purported to encode common dependence across paths. These relaxations are deliberate, and there is no reverse LP-integrality theorem.

## 3. Independent Markov reconstruction and deterministic conditional expectation

From any optimum rational base flow f_i, at vertex v of positive passing mass t_v choose outgoing e with conditional probability f_i(e)/t_v. Absorb at the terminal. Acyclic conservation and induction in topological order prove that each arc has precisely marginal f_i(e), so the expected switch cost equals its LP contribution. Regardless of separately chosen expanded laws, this is one genuine distribution on complete words. Use these path laws independently.

For every factor p and path i, compute no-hit probability Q_ip exactly by killed-DAG dynamic programming: terminal survival is one; at internal v sum transition probability times downstream survival over arcs that are not actual hits. For a path not incident to the factor use Q_ip=1. Hence the actual expected physical defect after optimal private completion is

E = sum_i,e c_e f_i(e) + sum_p product_i Q_ip.

No substitution of expanded marginal 1-H_ip for Q_ip is justified or used. This is measured independently from the common Markov law.

Derandomize by conditional expectation, revealing path walks one at a time and an arc at a time. Retain the current vertex of each walk, the actual prefix switch count, and a hit bit for every factor on that path. The conditional expected future switch count at each vertex is another scalar DAG recursion. For any affected factor, its conditional no-hit probability equals zero if already hit, else killed-DAG survival from its current vertex. Remaining path suffixes retain independent Markov laws under this history. Thus conditional expected total defect is exactly computable by the same product formula, with paid past switches added. Among all outgoing arcs with positive conditional probability choose one whose resulting expectation is no larger than the current one: its existence follows from averaging, and all candidates can be inspected. Continue to all terminal vertices. At termination every term equals the actual binary pod defect or actual switch charge. Fill the private rows by the local witnesses.

Therefore the algorithm has a deterministic verified bracket

L <= OPT_phys <= D_returned <= E.

The LP is solved by polynomial-time rational linear programming; the rounding uses exact arithmetic. Bit complexity is polynomial: transitions are ratios of polynomial-bit rational flow values, and the products and sums of DAG probabilities have a common denominator dividing a product of all transition denominators on a path network (acyclic paths use each arc at most once). Further cross-path products multiply these denominators across a polynomial-size family. Exact LP dual feasibility gives an independent checkable lower bound. An integer realized physical word gives an independent upper. If E-L<=epsilon times the physical row count, this certifies additive-near optimality. If D_returned=L, it certifies exact optimization, even if intermediate marginals are genuinely fractional. No generic small gap, universal approximation or NP inclusion is proved.

In a weighted version retain the exact nonnegative physical weight per switch and per pod in all formulas; fractional weights must be part of the verified local response table, not invented from the source.

## 4. Fixed actual unplanted layout and independent control

Before running, fix seed 20261231, three paths of length sixteen, eight guarded odd-cycle pods of length three (six actual ports each), with demand signs (0,1,0,1,0,1,0,1). Path i has six ports from pod 2i, six from pod 2i+1, two from pod 6, and two from pod 7. Shuffle each path using the fixed random seed, without choosing a target assignment. This makes six genuine opposed local pods and two globally crossing pods. The layout deliberately has a nonzero structural lower bound: each disjoint path and its two private local pods must incur at least one switch or one defect. There is no planted solution. It is one small analytic/computational control, not a hard-stock benchmark.

Companion replay: graph_multisignal_run_flow_replay.py (11,294 bytes, SHA256 f1fda1ce4b7641ab02614f575ba7fdc915c7bcd93c06266aeb583fdf767254c9). Primary result: graph_multisignal_run_flow_result.json (2,830 bytes, SHA256 0262b56a6a17bc06e8e2afd1e92d3eac95ebf3bba1098e6e91e3f52401162494). The script constructs actual run arcs and state flows, calls SciPy HiGHS, then reconstructs rational primal and dual values and checks every equality, inequality, dual reduced cost and equality of objectives exactly. It does not infer an exact bound from floating-point status alone.

The LP has 274 arcs per path, 7,022 variables, 4,155 equalities and eight inequalities. Exact LP value is 3. The common-flow Markov expected defect is exactly 3. Conditional expectation returns cost 3, with one switch and two actual unsatisfied pods. Independently enumerate all 65,536 Boolean words of each path (196,608 total) and record minimum switches for each exact eight-factor hit mask; sixteen masks occur in each path. Combine masks by exhaustive OR-DP, retaining the cheapest switch cost. This gives exact global optimum 3, with an independent witness. For each actual pod the script checks all eight private root assignments and its six original signed rows under the returned occurrence bits.

The actual completed balanced exact-five source has 3,168 variables and 5,280 rows, directly constructed by occurrence copies, each prescribed signal ordering, independent five-row forcing packets for padded implications, and the standard satisfiable fillers. All 5,280 physical rows are evaluated; exactly three fail. All row scopes are proper, signed rows distinct, all variables have sign degree pattern two and three, and the full incidence is connected. Physical normalized row SHA256 1671ce636d6e6d05d4f919ec0c4732d2db0aa60caf337bbd88592afa765cb1ef. The analytic ownership lower is valid even with arbitrary private clone cheating.

### Separately declared secondary fractional diagnostic

The primary solver happened to return an integral optimal flow, so that run did not exercise a fractional Markov branch. After observing this, without changing seed, layout, primary objective or selecting a favorable reordered benchmark, fix the secondary diagnostic: minimize and maximize first-path initial-one arc mass over the optimal LP face, then average the two exact certified extremizers. This is explicitly a separate diagnostic, not the primary run.

Invoke the same replay with --fractional. Both secondary extrema have fully checked exact rational primal and dual certificates; their masses are 0 and 1, and averaging gives three genuinely fractional common arc coordinates. The average retains primary optimum 3 exactly. Markov expectation is still exactly 3, and every outgoing-arc conditional expectation identity is checked exactly, including the positive-probability branching. Deterministic rounding returns actual cost 3, and full physical completion again verifies 3. Independent enumeration remains 3. Secondary result graph_multisignal_run_flow_fractional_result.json (3,017 bytes, SHA256 51a121b446c9925c1eccd841dc8f281bbf932d4185764225df79901d0ae52ac6).

These controls exercise the actual bound, physical recourse and fractional rounding kernel. They do not measure broad source-case performance, establish a fixed-gap classifier, or remove the exact Set Cover boundary for arbitrary ordered layouts.
