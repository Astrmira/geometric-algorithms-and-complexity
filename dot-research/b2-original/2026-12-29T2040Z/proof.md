# B2 original inventory: exact conditional trade structure and local defect versus distance

## Scope and relation to existing work
This is a combinatorial theorem ONLY about a given legal exact-one set X in a simple connected 3-uniform 3-regular incidence stock. Equal-weight comparisons Y are considered mathematically relative to that specified X. We do not try to find X or Y in an unknown instance, enumerate candidate solutions for a solver, decide a promise, improve any running time, or infer any general complexity-class containment. The theorem concerns local geometry of already-given legal configurations and explicit finite checks.

Let H consist of N variables and N 3-element rows, each variable in exactly three rows; 3 divides N; Berge girth is g>=3. Let X have size N/3 and meet each row in exactly one variable. For any Y of the SAME size N/3, put R=X\Y, S=Y\X, |R|=|S|=s, so Hamming distance is 2s. The original B2 residual at this weight is
  D(Y)=number of rows on which the complement V\Y has odd parity.
Because each row has size 3, this is equivalently the number of rows with even |row intersect Y|.

Main 20-connected.tex already gives the relation residual D => at most 3D/2 exceptions to the exactly-one rule under the fixed-weight threshold. We do not claim that relation as new. Main notes/22_strict_biregular_wl_blind_hardness.md Proposition 22.3 also gives an ordinary Moore lower bound for the dual parity-even support (and by transpose for variable even support in the regular setting). Our refinements are the two-color trade structure for actual exactly-one witnesses, its stronger odd-girth rounding, exact support cycle-rank identity, sharp conditional local distance-defect profile, and irregular-degree trade bound for the unequal-row defect classes. These statements were not found in the inspected main B2 results or trade/Moore-specific archived notes. No literature-wide priority claim is made.

## 1. Six local row types and exact identities
Every row starts with its one X-variable and two outside-X variables. Let r be 1 if the X-variable is removed (in R), otherwise 0. Let k be the number of the two outside-X variables added from S (0,1,2). Thus |row intersect Y|=1-r+k. Define counts
  A: (r,k)=(1,0)
  B: (1,2)
  C: (0,1)
  F: (0,2)
  E: (1,1)
  I: (0,0).
Rows A,B,C are the odd complement-parity residual; F has three Y-variables but even complement parity; E and I are exactly-one.

Each removed variable has three incidences, and each added variable has three incidences. Counting them separately gives
  3s=E+A+B
  3s=E+2B+C+2F.
Hence A=B+C+2F and
  D=A+B+C=2(B+C+F),                                  (1)
  E=3s-D+C.                                           (2)
In particular D is even.

Let U=R union S. Its support incidence graph is the bipartite graph on the 2s changed variables and all q rows meeting U, using precisely those incidences touching U. For s>0 let kappa be its number of components and beta its cyclomatic number, edges-vertices+components. This graph has 6s edges and q=E+A+B+C+F=3s+C+F touched row vertices, so beta=4s-q+kappa. Since B counts exactly the row vertices of degree three, an equivalent exact identity is
  D = 2(s+kappa-beta+B).                              (3)
This is an equality of finite structural invariants for every balanced change, not an approximation.

## 2. Sharp local distance-defect profile at all distances below girth
If 0<2s<g, the full changed-support incidence graph cannot contain a cycle, as each Berge cycle uses distinct changed variables and hence has length at most 2s. Thus beta=0. With kappa>=1 and B>=0, (3) gives
  D >= 2s+2.
This bound is EXACT for EVERY such s and EVERY stock satisfying the given legal-X assumptions.

Construction/proof of attainability (not a search for unknown solutions): begin at any X vertex. Traverse a row other than the immediately preceding row, then move to a vertex of the opposite color (X versus outside X) in that row. Such a row exists because all variable degrees are three, and each row has exactly one X-variable and two outside-X variables. At an outside vertex use its row's unique X-variable. Continue until the alternating Berge path visits 2s variables. No row or variable may repeat before that length, because a nonbacktracking repeat would contain a Berge cycle of length at most 2s<g. Remove the s X vertices on this path and add its s outside vertices, yielding a specified balanced change.

Its full support graph contains the connected path through all changed variables; every touched row attaches to at least one of those variables. By the girth condition it is still a forest, so kappa=1 and beta=0. Every path row has at most its two path vertices changed; an additional changed vertex in it, or two changed vertices in a non-path row, would link already-connected path variable vertices and form a cycle. Thus no row has degree three in the support, B=0. Equation (3) yields D=2s+2 exactly.

In particular, at the first nontrivial balanced displacement of Hamming distance two (g>=3), the exact minimum conditional residual is four. More broadly the pointwise minimum residual among balanced perturbations at every even Hamming distance h with 0<h<g is h+2. This does not assert that faraway changes have positive linear residual, nor a fixed-gap lower bound on a stock without a legal X.

## 3. Good-row trade graph and exact configuration interval
Make graph J on R and S by adding an edge for each E-row: it joins its one removed and one added variable. Because g>=3, no pair of changed variables appears together in two rows, so J is simple; its two sides are R,S, and every degree is <=3. Every cycle in J translates to a Berge cycle in H (distinct row edges), so J has graph girth at least g, and, being bipartite, at least 2 ceil(g/2).

If D=0, (1) forces A=B=C=F=0. Every incidence of every changed variable lies in a good E-row, so J is 3-regular bipartite. Conversely, if J on the changed variables has full degree three everywhere, all touched rows are good (no incidence remains for any other type), and Y is legal.

Given two distinct known legal X,Y, J's connected components have equally many vertices on the R and S sides by regularity. Moreover, among configurations Z that agree with X and Y on all variables where X and Y agree, Z is legal IF AND ONLY IF its changed-variable toggle set relative to X is a union of ENTIRE connected components of J. Indeed each touched row has exactly one R and one S variable changed between X,Y; on an intermediate configuration its row count is 1-indicator(removed R)+indicator(added S). Legality says those indicators are equal for each J edge, hence constant on its component. Conversely any union of components obeys all row counts and automatically preserves weight. This describes only the finite interval between two already specified witnesses, not all solutions to an unknown stock.

Every component of J in this perfect case is a simple 3-regular bipartite graph of girth at least 2 ceil(g/2). The edge-rooted Moore bound then implies at least 2(2^ceil(g/2)-1) vertices, i.e. at least 2^ceil(g/2)-1 on each side. Thus any distinct legal X,Y obey
  s >= 2^ceil(g/2)-1,
and their number of trade components is at most s/(2^ceil(g/2)-1).
At odd g the bipartite trade requirement improves the ordinary even-support Moore bound in main (e.g. g=3 gives Hamming distance >=6 instead of 4; g=5 gives >=14 instead of 10). A cyclic 3-partite 9-variable inventory (Latin rows X_i,Y_(i+k),Z_(i+2k), k,i mod3) has Berge girth3 and trade graph K_3,3 between the X and Y groups, meeting the strengthened odd-girth bound exactly. We do not claim Moore-bound equality in all girths.

## 4. Irregular near-trade Moore inequality, with self-contained proof
Write w=D-C. By (2) the good trade graph J has 2s vertices and average degree exactly
  d_bar = 2E/(2s) = 3-w/s.
If w<s, then d_bar>2. Let t=ceil(g/2), so J has girth at least 2t. We prove the quantitative inequality
  s >= sum_{i=0}^{t-1} (2-w/s)^i.                     (4)
In particular it also holds in the weaker form with D replacing w if D<s. This retains the contribution of the row class C and does not assume irregular degrees are all three.

For completeness, start with any finite simple graph of average degree d>2, girth >=2t. Repeatedly delete vertices of degree zero or one, if present; this cannot decrease average degree while it is >2, and cannot empty the graph because edges-vertices stays positive. The resulting graph K has n' no greater than original n, minimum degree 2 and average d'>=d.

For a directed edge e=(u,v), let N_i(e) be the number of nonbacktracking extensions by i further edges from v, with N_0=1. At a fixed undirected root edge take both directed branches and all extensions through depth t-1. The girth condition ensures that these paths have distinct endpoint vertices (within and across branches), as a repeat would create a cycle of length at most 2t-1. Thus for each root edge,
  n' >= sum_{i=0}^{t-1} [N_i(e)+N_i(reverse e)].

Choose a uniformly random directed edge and extend by a uniformly random allowed successor at each step. Uniform directed edge measure is stationary: each directed successor edge has deg(v)-1 possible predecessors through v, all giving it probability 1/(2|E(K)|(deg(v)-1)). Conditional on its root, the entropy of i successive extensions is at most log N_i(e) (entropy on k possible strings is at most log k), and by the chain rule its expected entropy is
  i/(2|E(K)|) sum_v deg(v) log(deg(v)-1).
Convexity of x log(x-1) on x>=2 (second derivative (x-2)/(x-1)^2>=0) and Jensen give this at least i log(d'-1). A second Jensen inequality yields
  E N_i(e) >= exp(E log N_i(e)) >= (d'-1)^i.
Average the root-edge ball count to obtain n'>=2 sum_{i=0}^{t-1}(d'-1)^i>=2 sum_{i=0}^{t-1}(d-1)^i. Apply this with n=2s and d=3-w/s to prove (4).

For Berge girth g>=gamma log_2 N and any fixed eta<1, a balanced change with D<=eta s and s>0 must have
  s >= (2-eta)^{ceil(g/2)-1} >= (2-eta)^(-1) N^{(gamma/2) log_2(2-eta)}.
This is a conditional local separation restriction given X, not a statement on arbitrary near solutions of a NO stock or a constructive decision method. The fixed positive gap in the original promise is a separate global condition.

## 5. Independent exact small controls
Companion -replay.js/-data.json constructs seven literal simple connected three-partite regular stocks with predefined legal X and two predefined alternate witnesses. Each row is [X_i,Y_(i+a_k),Z_(i+b_k)] modulo a fixed displayed m, k=0,1,2. Verify both degrees three, distinct rows and connectedness. All six base translation orbits are checked for exact incidence girth (the simultaneous sheet translation maps every vertex in an orbit). Inventory examples N=9,33,93,129,303,1509,3057, Berge girths 3,3,4,5,6,6,6. They are finite named controls, not asserted an asymptotic logarithmic-girth family.

The tests START with the explicit group X legal witness. They check only predetermined local paths, predefined alternate group witnesses, and randomly preselected balanced changes thereof/from X. No unknown legal assignment is searched, no reduction/source formula or general algorithm executed.
- 194 named alternating paths for 2s<g, all achieving exact D=2s+2.
- 14 predefined legal alternates, 420 named near-alternate balanced disturbances, 768 random predetermined balanced changes. All inspect literal row counts, compute support components/cycle rank, and check every exact identity in (1)-(3). Among these, 370 tests in the local forest window (including the 194 paths) check its strict lower bound; 378 cases satisfy w<s and check the exact rational Moore sum (4). Good trade graphs test bipartition, simplicity, degree<=3 and inherited girth, with 283,810 rooted local girth checks.
- An additional connected 279-variable fixture of Berge girth4 joins three of the 93-variable stocks through third-group incidences only, leaving the X/Y trade graph with three named 62-vertex components. Check all eight explicitly known component-toggle endpoints, equal weights and 2,232 literal exactly-one row checks. These are known toggles in a supplied trade, not an enumeration of unknown solution candidates.

All finite arithmetic for residual and graph identities is integer exact, Moore comparisons use BigInt rational numerator/denominator, and girth uses exact unweighted BFS. These controls intentionally avoid any B2 solver or complexity experiment.
