# Linear-autarky lean cores: conditional backdoor and paid-row acquisition

Date 2026-12-29. Uses known Kullmann linear autarky machinery (primary DOI 10.1016/S0166-218X(02)00406-7); previous coarse soft-partition note gives full proof of safe energy retraction. This is a conditional structural acquisition, not a claim that arbitrary SAT admits small backdoors or cores.

## 1. Lean cores survive all unrelated autarkies

For actual signed CNF F, call a nonempty clause subformula C linearly lean if its signed incidence A_C has cone {x:A_C x>=0}={0} on its own used variables. If F has C as a subformula, any linear-autarky direction x of F restricts to a feasible direction on C, so all its C variables are zero. Thus no C clause is touched or deleted. Repeating linear-autarky peeling outside C cannot touch it. The same holds under pins on variables outside C: these affect no C clause. A successful pin-then-linear-autarky-full-peel workflow must therefore pin at least one actual variable of every such core, unless it explicitly deletes/pays a core row. This is not a requirement on arbitrary satisfying assignments.

Linear satisfiability (full repeated linear-autarky peel) is hereditary under clause deletion: given a successful sequence of autarkies on the larger formula, replay the restriction of each LP direction on the retained residual clauses. It stays feasible; any surviving variables unused by the remaining formula are irrelevant. Each retained clause is eventually removed exactly as in the original sequence. Also, arbitrary first linear-autarky peel is compatible with any successful comparator: it only removes entire rows and their assigned variables, retained rows touch none of those bits. A hidden later pin assignment can restrict to the remaining variables; its post-pin residual is a subformula of the original comparator's post-pin residual, thus still linearly satisfiable. Pin operations themselves are actual CNF simplification: remove clauses made true, erase false fixed literals from others, immediately reject any empty clause for exact SAT. Recompute signed matrices and all core/LP checks after shortening.

## 2. Mechanical core acquisition and branching

At each search state peel all available LP autarkies (polynomial coordinate feasibility tests, no guessed signs). If empty, reconstruct every removed bit and verify original clauses. If nonempty, residual is linearly lean on its used variables (no feasible nonzero direction). Acquire any actual lean core C of size <=b rows, if available. For proper triples and shortened clauses, <=3b variables. Branch each of its actual variables and both truth values, followed by fresh LP peel. Given hidden pin set of size k and an assignment leading to full peel, at least one branch pins a still-unused member of that set to its comparator value, by section1. The same property persists through arbitrary peels by heredity; induction reaches empty residual within k levels. At cap or absent favorable structure return UNKNOWN, no false YES. Runtime (6b)^k times core acquisition and polynomial LP overhead.

Core acquisition can enumerate all <=b actual row subsets and LP-test their cones, N^{O(b)}; for b,k polylog this is QP. But merely branching all residual variables is already N^k if k polylog. The improvement is small acquired branching fanout. A stronger acquisition needs no exhaustive subset search: test the monotone failure property 'not linearly satisfiable' by full LP peel. Greedily delete any one row retaining failure, repeat until inclusion-minimal failure. Heredity implies that checking all single deletions suffices for inclusion-minimality. Such a minimal failure subformula is itself linearly lean: otherwise a nonempty autarky removes rows yet a smaller failure remains, contradiction. This algorithm is polynomial. If every inclusion-minimal failure subformula has <=b rows, the extracted core meets cap and (6b)^k poly(N) is FPT in b,k. If some cores are large, greedy minimality does not guarantee a minimum-size core; the size cap remains measured. No universal bound on k,b.

## 3. Exact paid-row comparator and weighted hitting set

For a hidden comparator that deletes some actual row set P, then fully LP peels, each actual lean core must intersect P. Enumerate all lean cores <=b rows in the current formula. Weighted covering LP: x_r>=0, sum_{r in C} x_r>=1 for every enumerated C, minimize sum w_r x_r with nonnegative weights. Delete every row x_r>=1/b. Each enumerated core hit, total weight at most b times comparator pay. Equivalent unweighted coarser certificate: maximal collection of row-disjoint small lean cores, every core must meet one packed core; delete union, <=b per core. Any successful comparator must pay at least one row per packed core. These are comparator bounds, not lower bounds on ordinary exact SAT or min unsat.

After deletion, actually LP-peel all remaining rows. If empty, reconstruct retained-clause satisfying assignment and count actual original violated rows (at most deletion pay). If not empty, UNKNOWN for the reduction. Completeness conditional on the hereditary small-core property: every nonempty linearly lean row-subformula has some lean core of <=b rows. Indeed any residual lean formula consists only of original retained rows (no pins in this paid-only theorem, and autarkies delete whole touched rows), so a small core would be one of the enumerated original cores, impossible after hitting all. For weighted pay and t in (0,1], if retained F' obtained by deleting weight P, pointwise U_F'<=U_F<=U_F'+P and therefore log Z changes by at most |ln t| P. Subsequent autarky peel adds <=n ln2 to log error. At t inverse-polylog, P=O(n/loglog n) gives O(n) error, if measured. No generic small pay.

Combined structural comparator with at most k actual variable pins and P unit-paid rows: any initial row-disjoint core must meet a pin variable or a paid row. In original bounded occurrence-five source, each variable touches <=5 row-disjoint cores, so collection size >P+5k disproves this restricted workflow. It does not disprove SAT and no bound on the number of false clauses of arbitrary assignments follows. After actual pins shorten scopes, recompute rather than reuse old core bank unchanged.

## 4. Strict actual proper connected exact5 SAT control, no linear autarky

Use variables 0..5, ten signed rows, matrix
    [ 1, 1,-1, 0, 0, 0]
    [ 0, 0, 0,-1, 1,-1]
    [ 1, 1, 0, 1, 0, 0]
    [ 0, 0, 1, 0,-1, 1]
    [-1,-1, 0, 0,-1, 0]
    [ 0, 0, 1,-1, 0, 1]
    [-1, 0,-1, 0,-1, 0]
    [ 0,-1, 0, 1, 0, 1]
    [ 1, 0, 0,-1, 0, 1]
    [ 0, 1, 1, 0, 1, 0].
Each row has three distinct slots, all row scopes distinct, each variable exactly5 incidences and both signs, connected via actual overlaps. Full rational rank6 certified by rows 0,1,2,3,4,6 determinant2. The strictly positive integer row equilibrium y=(3,19,15,3,13,3,8,10,3,5) satisfies A^T y=0, so cone zero exactly. This is linearly lean but satisfiable: exhaustive actual 64 truth words yields 15 SAT. Pin x0=false; two rows become true, delete them; shorten remaining eight. On remaining variables 1..5, rational autarky direction (1,1,-1,3,2) has all nonzero coordinates, actual signed margins (0,2,0,0,4,0,3,5). Thus one actual pin unlocks full linear peel and recovers a satisfying original word. Independently checked scipy LP acquisition and exact SymPy rank/equilibrium; all 64 literal truth words enumerated. This strict control separates no-pin linear cone acquisition from actual one-pin workflow. It is easy SAT, not a solver lower bound or fixed-gap NO.

Conclusion: one can acquire real structural backdoors and near deletion certificates for a restricted actual workflow by lean-core obstruction, polynomial minimal-failure acquisition, and weighted hitting. Uniform existence of the favorable comparator/core-size condition remains open; no general NP inclusion follows.
