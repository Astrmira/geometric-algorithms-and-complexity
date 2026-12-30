# Actual AND-owner closure can encode arbitrary graph independent set (restricted chart boundary only)

2026-12-27. This is a sharp limitation of the preceding unique-head actual AND closure / sparse monomial chart, not a hardness statement about the original physical formulas. For ANY simple graph G construct a proper balanced exact-five actual ordinary OR3 formula with a verified saturated-majority sign-token ownership chart and allzero incumbent. Its bad seeds correspond to vertices. For any subset X of seeds the exact least-closure physical defect is

    |V(G)| - |X| + 2 |E(G[X])|.

Consequently exact optimization within this specific closure chart solves maximum independent set, a classical NP-hard problem, although every constructed raw ordinary source itself is trivially satisfiable by flipping private bad-row heads outside this domain. No new general SAT hardness / complexity lower or true source highgirth. This explains why positive nonlinear interactions cannot be assumed rare or harmless for arbitrary verified charts. It complements the preceding all-seed negative-monomial global rescue family.

Credit: prior C3 actual sign-token owner/AND monomial proof and its physical balanced pad gadget; elementary graph independent-set recognition and pseudo-Boolean conflict penalty. The source encoding/backfill and chart-restricted scope are the actual new control.

## 1. Core actual rows and fixed verified ownership

Let G=(V,E) simple undirected, h=|V|>=1, e=|E|. For each graph vertex v make a seed root a_v and two private new roots p_v,q_v. Add actual row

    (a_v, p_v, q_v)      owned by +a_v.

At allzero incumbent it is allfalse, its unique owner is a bad seed. Each seed has no good owed rule into it. Other rows below initially good. Ordinary proper means each physical row has three distinct actual variables and no opposite-sign tautology; all fresh IDs separate except specified connecting variables.

For each vertex with d_v incident graph edges, provide d_v distinct actual use ports:
- d=0: none;
- d=1: use the seed a_v itself as sole port;
- d>=2: form an arbitrary full binary copy tree rooted at a_v with d_v leaves, all its 2d_v-2 other nodes new actual roots. For each nonroot node t with parent b add

      (not b, t, f_t)    owned by +t,

  fresh private f_t. Initially only not b true. Good owed rule therefore requires flipping t whenever b flipped; in least closure these copies equal seed activation. Port assignment to incident edges bijective and any deterministic order allowed.

For each graph edge uv let u',v' be its distinct actual two ports (different vertex trees), add fresh actual c_e and row

    (not u', not v', c_e)     owned by +c_e.

At incumbent owner false, both oldtrue, so the unique AND rule for c_e activates exactly when both seed endpoints chosen. Add two separate penalty roots b_{e,1},b_{e,2}, each with one unary copy row

    (not c_e, b_{e,j}, f_{e,j})     owned by +b_{e,j},

fresh private f. Also for each penalty root add an actual critical row

    (not b_{e,j}, r_{e,j}, s_{e,j})    owned by -b_{e,j},

two fresh private heads r,s distinct. This critical row true at allzero by its unique oldtrue owner. It loses exactly when penalty root flips and private heads stay zero. Thus intended two unit losses per selected graph edge are distinct physical row IDs and distinct owner-token IDs; no fictitious weighting or duplicate signed row.

All core rows other than the h designated seeds true at allzero. All row IDs distinct signed clauses. Binary-copy and AND rows have one positive owner, actual oldtrue negative witnesses. Critical rows owner negative oldtrue, so no owed rule. Each core root owns at most one row per sign.

Let F=sum_v max(0,2d_v-2), taking max0 for d=0/1, the number of fanout copy nodes, also their copy rows. Counts core:
- h seeds + F fanout + e AND roots +2e penalty roots,
- private roots 2h bad heads + F fanout private +2e penalty-copy private +4e critical private =2h+F+6e.
Thus old root number 3h+2F+9e, old row number m0=h+F+5e. Add t in {0,1,2} unconstrained dummy roots so n0=3h+2F+9e+t divisible3; count these dummies among private old variables.

All seeds and fanout, AND, penalty roots choose PLUS majority (target3+/2-). Their core degree counts fit:
- seed +1 bad; d=0 no negatives, d=1 one negative port in edge row, d>=2 two negative left/right child copy rows;
- nonseed copy +1 owner; internal uses two negative child rows, leaf one negative incident edge row;
- AND root +1 owner, exactly two negatives in its two penalty copy rows;
- penalty root +1 owner copy and one negative owner critical.
Their + majority token already owned by stated row. Penalty roots also own their minority negative token. Private old roots choose MINUS majority (target2+/3-); every private old either used once positively or unconstrained; none core-owned.

## 2. Physical proper balanced completion, full ownership and no extra defects

Use actual standard balanced exact-five pad from preceding proof; spell out ownership and exact truth. For each missing signed occurrence ell of every old root, append actual proper row

    (ell, not f, not g)

with two new fresh roots unique to row. Number q=5n0-3m0 =12h+7F+30e+5t divisible3. Fresh roots2q each negative once initially. Each private old root (count P=2h+F+6e+t) has at least one missing negative, designate exactly its first negative padding row owned by that old negative token, thereby saturating its majority. Every other pad row owned by -f (one of pair fresh). No old owner collisions, all pad owners oldtrue at allzero. Number marked fresh negative tokens already owned q-P >=0. Unmarked q+P. Group all 2q fresh roots into triples with at most two marks, marked first within triple: greedily two marks plus one unmarked, if leftover single mark use two unmarked, then group remaining unmarked triples. Enough unmarked since q+P>=q and marks<=q, and divisibility2q multiple3. For each (u,v,w) add four filler rows

    (u,v,not w), (not u,v,w), (u,not v,not w), (not u,not v,w),

distinct signed proper rows. Each fresh root now exactly2+/3-; all filler satisfied at fresh0. In row order assign owners depending number of marked u,v:
- zero marks: -w,-u,-v,+w;
- one mark u: -w,+v,-v,+w;
- two marks u,v: -w,+v,+u,+w.
All are incident distinct sign tokens; no negative marked reused; every fresh negative majority token now owned on pad or filler. Thus every actual row assigned a unique sign token, every majority token saturated, physical source proper balanced exact five, actual variables N=n0+2q, rows M=m0+q+8q/3=5N/3. Signed row identity distinct: pad rows each unique fresh pair, filler triples disjoint, four signings different, core rows no repeats and no fresh pad IDs. Output size O(h+e) since F<=2 sum degrees=4e and t<=2. No geometric true highgirth or connectivity premise; filler introduces small cycles. No claim about how arbitrary mincost owner matching chooses this chart, but this one is explicitly available and verifiable.

For every seed subset X, prove private old and all fresh remain zero in its least AND closure. Each private old has only its negative owned pad row true at incumbent, no good owed owner-false rule. Each fresh with negative-owned rows has those true; any good owed positive-owned filler has actual negative witness(es) all fresh. There can be no first activated fresh root in forward closure because its rule requires at least one already activated fresh. Pad rows all ownertrue, never generate AND rule. No core seed receives good owed rule; all core nonseed rule dependencies exactly copy and edge AND of §1. Thus actual closure predicted by:
- seeds active iff member X,
- every port/copy exactly old seed state,
- each edge AND and its two penalty copies active iff both endpoints in X,
- all private old and fresh0.

For physical evaluation, every pad row remains true due fresh negative heads, every filler true at fresh0 regardless of core seed choices. No extra defect contribution. All core copy/AND rows satisfied because if all their oldtrue witnesses flip the owner also flips; otherwise one oldtrue literal remains. Each old bad seed row true iff its seed flipped (two private heads fixed0). Each critical penalty row false iff its penalty root flipped (two private heads0). Both penalty rows per selected graph edge are separate actual losses, and no others. Hence exact physical defect of C(X) is

    D(C(X))=h-|X|+2|E(G[X])|.

By unique Boolean multilinear polynomial representation, the actual sparse monomial chart from preceding proof has aggregated polynomial exactly

    h - sum_(v in V) y_v + 2 sum_(uv in E) y_u y_v.

So its positive pair interactions can be an ARBITRARY graph, despite all physical source roots exact sign-balanced five and the exact unique-head support chart.

## 3. Exact restricted optimum and strict distinction from original formula

If X contains an edge, choose v in X incident to d_X(v)>=1 selected edges. Removing this seed changes objective by

    D(C(X-{v})) - D(C(X)) = 1-2d_X(v) <= -1.

Thus every restricted-chart minimizer X is independent; for independent X objective h-|X|. Consequently minimum over actual AND-closure words equals h-alpha(G), where alpha is maximum independent set size. Exact chart optimization on all such explicit balanced sources with supplied verified ownership therefore at least as hard as classical maximum independent set, under polynomial many-one transformation. This is a restricted objective, not complexity claim for ordinary source SAT or original native promise. No unconditional runtime lower and no NP inclusion result. For arbitrary graph choices x, all nonlinear interactions positive; e.g. a triangle prevents any gauge making all pair derivatives nonpositive, as these constant positive derivatives demand opposite gauges on each edge. Some graphs such as bipartite do become submodular under opposite shore gauge; no blanket gauge impossibility.

Indeed unrestricted original source is TRIVIALLY SAT for EVERY G: leave all seeds, copy/AND/penalty roots at0 and all fresh0; set exactly one private bad-row positive head p_v to1 per vertex (other private old roots0). All designated bad rows now true; every core copy/AND row retains oldtrue negative antecedent since all those structural roots0; every critical row retains negative penalty owner; padding and filler still true due fresh0. Full actual satisfying word explicit with no independent-set computation, outside AND closure (private old roots not reachable from seeds). Thus no reduction from independent set to physical source defect. For graph disjoint triangles, restricted min defect 2h/3 while true physical optimum0; number of actual rows O(h) gives fixed restricted fraction, method-specific only. More generally if G has no edges, chart exact solves all seeds, consistent with preceding mincut theorem.

No raw trial required, counts and exact truth analytic. Preceding h=5 control independently checks shared padding/owner procedure, but not this graph construction separately; do not present it as a new executed graph stock. This result guides searching low-positive-interaction chart acquisition instead of assuming all AND support objectives globally cut-solvable.
