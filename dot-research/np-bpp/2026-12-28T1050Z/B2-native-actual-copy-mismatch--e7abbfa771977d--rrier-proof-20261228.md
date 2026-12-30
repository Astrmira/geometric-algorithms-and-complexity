# Actual nonlinear zero-implication acquisition beyond both discrepancy affine ranks

2026-12-28 C7. Extends the actual GF2 mismatch affine hull/real face reattachment and owner payment results. Uses exact pair-parity queries on TRUE attainable relaxed face states to acquire zero implications, then reattaches one trigger per unreached source SCC. Strict positive conditional-phase carrier has full real and GF2 ranks but one actual restored incidence suffices. No generic small source count or arbitrary raw acquisition.

## 1. Actual pair-parity queries and target-safe zero implications

Keep previous verified original actual owner factors/class literals, complete exact local menus/private witness, retained factor-incidence graph width w, deleted edge set E', m=|E'|. Let d_e=b_c−local_copy_e, p_e=b_c xor local_copy_e; p_e=0 iff d_e=0, and actual p=0 exactly original exact backfill. Any real supporting face restriction from prior convex origin procedure is assumed verified: mu*·d>=0 on all original relaxed states, exact min0, retain permitted states Z_F with mu*·d=0 (or mu*=0 for whole retained relaxation). True exact targets survive. If no permitted state, exact NO.

For any one or two actual deleted coordinates, query attainment of their specified mismatch bits within Z_F. Extend prior single parity DP to one/two parity flags, each XOR-separable global bit plus local-copy bit. At shared class forget add its selected global parity component(s), at factor forget chosen local-copy component(s); child joins XOR disjoint forgotten contributions. Implicit finite commutative aggregate deleted-copy fold stores minimum local supporting cost and attaining witness per product plus vector of parity bits (four possibilities for two queries). Explicit menu states give copied components directly. At root require queried parity vector and minimize exact mu*·d; attainable on face iff finite optimum0. Positive optimum or empty means that particular pattern not attained on face, never a heuristic absence. Negative impossible. Without real face mu*=0 this is plain exact conditional feasibility. Exact rational cost bits and previous K^O(w+1) polynomial input DP cost remain (constant extra flags). No arbitrary weighted high-rank backend.

Perform exact singleton and pair queries (O(m^2) calls):
* If some e can never attain p_e=0 on permitted face, exact NO. If p_e=1 impossible, mark e as universally forced zero.
* If any distinct pair can never attain (p_e,p_f)=(0,0), exact NO.
* If (p_e,p_f)=(0,1) impossible, record directed edge e→f: every actual permitted state with mismatch e zero must also have f zero. This is a TRUE needed zero implication, including if reverse does not hold. Compare to affine hull: no assumption whole attainable relation bijunctive, pair projection reconstruction, or transitivity beyond logical implication.

All NO conclusions necessary because any original exact target gives the all-zero actual mismatch pattern IN the permitted face. If pair flags/cap/time not fully solved, no absence/NO inferred. Queries can return actual witnesses for attainable patterns if needed. Affine coordinate closure and nonlinear implications may coexist but neither assumed complete description of all feasible mismatch patterns.

## 2. Exact restoration by source SCC triggers

Form directed graph of acquired implications, vertices deleted incidence IDs. Let Z0 be universally forced zero coordinates and everything reachable from them; every such coordinate indeed zero in every permitted actual state. Contract strongly connected components (SCCs). In a component, setting ANY one member mismatch0 forces all others0 by implications, and all downstream components zero. Remove the components reachable from Z0; residual condensation is a finite DAG. Every remaining component is reachable from some residual source (indegree0) component.

Choose one actual incidence coordinate representative from EACH residual source SCC, let J be selected set. Reattach these original consistency edges on retained graph; adding only their distinct Boolean shared class endpoints to every bag gives prior exact state DP with factor vertices per bag unchanged, runtime 2^O(number added shared classes) K^O(w+1) poly(input). Optimize mu*·d on reattached graph (new copied folds omit those edges). If no solution or minimum>0, exact NO: original exact target would survive all reattachments and have support cost0. If minimum0, returned actual state is in Z_F with selected p_J=0. Implications and forced zeros then propagate along entire condensation, so p=0 everywhere. Actual private witnesses backfill a true original exact word, all physical row counts verified, W=N/3. This is not merely existence of locally consistent unary constraints: the final state is an actual globally compatible retained-mask state, and each zero implication certified on that exact state domain. No requirement choose any specific shared bit value; reattachment only equality.

The number of residual source SCCs is the minimum number of coordinate seeds to cover every residual coordinate by THIS acquired unary zero-implication reachability alone. Necessity: a residual source SCC has no incoming from other residual components, and no incoming from reached/forced zeros (else reached), so must contain a seed. Sufficiency as above. Other nonlinear or affine reasoning could need fewer, and this is not a lower bound on exact restoration generally.

Optional endpoint optimization: each shared class c incident to some deleted edges covers the residual source SCCs containing those edge IDs. To minimize the number of extra Boolean vertices, choose shared classes covering all sources, then reattach one edge in each source from a chosen class (or all edges of chosen classes). This is ordinary set cover; greedy harmonic H_s approximation to minimum such classes for s residual sources, no general optimum restoration claim. Actual selected endpoints measured before final DP.

If s or distinct endpoint count O(log N), old w fixed and state/menu/witness representation polynomial in N, deterministic polynomial exact solver. No generic small s, no cap failure exact NO. If s=0 already all mismatches zero on permitted face; choose any attainable face witness.

## 3. Partial paid closure with earlier real/binary linear implications

For arbitrary selected smaller J (not enough to hit all sources), compute implied zero set via forced zeros plus graph reachability from J. If earlier actual real and GF2 affine face hulls acquired, alternate reachability with their exact coordinate span closures until fixed point. Each step sound because actual p_e=0 iff actual d_e=0, and only implications on permitted actual states with previous zero coordinates used. At most m strict additions. These inferred zeros are virtual deductions, not extra physically reattached incidences.

Then optimize lexicographic (mu*·d, Delta), previous exact signed selected-incidence legality objective 3W_actual−N (hard local exact owner rows, true fractional owner copy accounting if overlap). Empty or positive first optimum, or positive second at first zero, sound exact NO (original exact survives with both costs0). Otherwise actual legal word, all implied zero edges agree, so actual D<=Q<=total original owner payment outside implied zero set. If residual paid bound <epsilon N and measured small endpoint count, previous exact-YES vs legal fixedgap promise solver, even large SCC count or affine ranks. Outside promise only legal near output unless all original rows exact. No NO because cap/paid bound fails.

## 4. Strict positive conditional-phase module

Build actual positive exact-one templates with one common forced-zero F from standard force gadget rows (F,G,P),(F,H,P),(G,H,P), forcing F=G=H=0,P=1.

Primary XOR module on external a,b,c, all labels distinct. Fresh selectors h00,h01,h10,h11 and v, five rows

    (h00,h01,a),
    (h10,h11,v),
    (a,v,F),
    (h00,h10,b),
    (h00,h11,c).

With F=0, v=1−a and first two rows force selector sum1. Its selected two index bits give a,b; final row c=a xor b. Every valid parity pattern chooses exactly its unique selector, all rows proper and distinct. Complete 4-pattern boundary menu. Same 5 payload rows as earlier XOR gate (force gadget now common across modules).

Secondary module on distinct external a,b,y,x, exact desired relation

    x = (a xor b) AND y.

There are eight allowed patterns indexed by arbitrary a,b,y. Fresh selector h_sigma for each. Make complements a',b',y',x' with four rows (r,r',F). To enforce unique selector and the first three external values, use four groups of four allowed patterns: a=0 output a', a=1 output a, b=1 output b, y=1 output y. For each split its four selectors into two pairs, fresh pair-sum u,v and complements u',v'; add five rows

    (h_sigma1,h_sigma2,u'), (u,u',F),
    (h_sigma3,h_sigma4,v'), (v,v',F),
    (u,v,r'),

where r the group's specified output and r' its complement (for r=a', complement=a). These force group sum to its exact external output. Two a-groups together force exactly one selector. The two allowed patterns with x=1 are precisely y=1 and a≠b; add single row (h_sigma,h_tau,x') for those two, forcing x equal the sum of their selectors. Thus all external bits match the selected allowed pattern. Conversely any allowed external pattern sets that selector1 and every complement/pair sum appropriately, giving exact unique logical private witness. Rows count 4+4*5+1=25; all proper and distinct, each pair-sum/complement label fresh per group, all selector labels used (one a-group each), all other labels used. This is a complete positive exact-one 8-pattern module, not a necessary parity-only projection.

## 5. Actual carrier, exact full affine ranks and one-trigger escape

For m>=1 use four shared global phase labels a0,a1,b0,b1. Primary central C0 XOR module on (a0,a1,x0), primary leaf L0 on (b0,b1,x0). For each i=1,...,m, secondary central C_i on (a0,a1,y_i,x_i) and leaf L_i on (b0,b1,y_i,x_i). All actual private labels fresh within their own module, common forced F constant. Each shared y_i,x_i belongs to corresponding pair; x0 primary pair. All logical rows proper distinct and incidence connected via F. Logical row count M=50m+13 (m pairs of 25, primary pair of 5, force3). Established literal positive occurrence-cloud compiler yields N=21M proper connected square cubic physical stock. Choose verified cloud-copy aliases and forced F. Physical payload owners of each logical row assigned to its module or force factor; shared logical label cloud internal rows allotted once to incident factor, private clouds assigned own module, private split labels fresh local, each allowed cloud phase extends. All actual original row owners disjoint, no private cross-factor class, true complete factor response menus same as exact logical modules above. No new raw sample.

Outer incidence graph constant width: analogous earlier phase carrier, use bags with all four global phase vertices + C_i,L_i,y_i,x_i for each secondary pair, and same four phases + C0,L0,x0 for primary; join bags into tree. All actual incidence edges covered, phase vertices connected, others local. Isolated force factor if F considered constant. Width<=7. Delete only leaf incidences (L_i,x_i), i=0,...,m. All corresponding central phases actual global, all y and phase labels retained; complete explicit domain size<=8.

Let A=a0 xor a1, B=b0 xor b1. For any actual relaxed state,

    d0 = A−B,
    d_i = (A−B) y_i       (i>=1).

Conversely every phase combination and each independent y assignment extends the modules, by exact menu witnesses. Thus TRUE attained real discrepancy set

    D = {0} union { +(1,y), −(1,y) : y∈{0,1}^m }.

It is symmetric and spans R^(m+1) (vectors (1,0) and (1,e_i) generate full span). Hence conv(D) is full-dimensional with 0 interior (contains convex hull of plus/minus a basis, which has origin interior); minimal origin face is entire hull, real affine rank m+1. Its actual GF2 mismatch set is

    P = {0} union { (1,y) : y∈{0,1}^m },

affine rank m+1 over GF2 by same independent differences. Both previous affine reattachment rank criteria full. None of these actual coordinates always zero; all-zero and each nonzero pattern attained. But p0=0 implies EVERY p_i=0, while for any i>0, p_i=0 and p0=1 attainable by y_i=0. Among distinct i,j>0, no implication i→j since choose p0=1,y_i=0,y_j=1. Thus acquired zero graph has exactly one source SCC {0}, with edges to all secondary coordinates. Reattach single primary edge (L0,x0) and actual exact feasibility immediately restored; no other deleted edges needed. True target A=B, choose arbitrary allowed phase and y. Strict actual nonlinear improvement over both real face and binary affine ranks, not generic improvement or algorithm lower bound.

Alias caveat: true exact shared phase assignment parameterized by independent a0,a1,b0,y_i, with b1=a0 xor a1 xor b0, x0=a0 xor a1, x_i=x0 AND y_i. Distinct shared bits have no forced value or signed pair aliases (their Boolean polynomial functions on this full independent cube are distinct even up to complement; x_i has its distinct nontrivial bilinear terms). Also real shared coordinates affinely independent with constant: phase singles and x0,b1 are distinct sign characters, and x_i=(1−chi_(a0+a1))(1−chi_yi)/4 has unique product character chi_(a0+a1+yi) occurring in no other shared coordinate, so all x_i coefficients forced zero in any affine relation, then remaining character orthogonality. We choose only verified cloud aliases/forced F bank as stated. No claim strongest auxiliary/full real-GF2 saturation gives identical factorization. This actual easy YES carrier is calibration, not hardness.

No general implication completeness over higher arity, no generic small sources, no arbitrary raw solution. Independent audit requested.
