# Native raw cographic chart: cubic links, Moore power bound, loop-deficit extension and genus obstruction

Status: structural theorem on VERIFIED full raw graph representation, not generic graphic/cographic recognition or universal kernel bound. It gives a power improvement for this subclass, plus simple-graph genus obstruction and a narrow measured dense MaxCut gap-solver regime. Actual type-quotient planar/ear forest diagnosed earlier does not contradict this raw result: repeated parallel material readouts and quotient row frequencies matter. No raw generation.

## 1. Every raw material edge has cubic link at each endpoint (loopless case)

Native proper square cubic incidence A has N actual material labels and N actual proper ternary rows, each material occurs in exactly three rows. Berge girth g_B means incidence bipartite graph girth 2g_B (use this convention). Assume compute/receive graph G with SAME actual material edge IDs, parallel edges allowed but initially no loops, such that the entire actual GF2 rowspace C=rowspan A equals Cycle(G), the even-incidence edge-set code. Equivalently K=ker A=Cut(G). This is exact Gaussian check against graph incidence; not assumed for generic native instances. Isolated vertices ignored for counts.

Each actual ternary row is a cycle-code word supported on three distinct actual edges. In a loopless multigraph an even edge subgraph of size3 must consist of genuine triangle on three distinct vertices: degrees sum6 and every nonisolated vertex has positive even degree≤3, hence exactly three degree2 vertices. Parallel edges cannot form that size3 even word. Thus all actual rows are genuine triangles in G, each material edge occurs in exactly three such row triangles, not necessarily every triangle of graph belongs to inventory.

For each vertex v of G, construct link L_v:
* vertices are incident actual edge IDs at v (not the neighbour vertices, important for parallel edges);
* each actual row triangle incident to v gives one link edge joining its two incident edge IDs.

Every link vertex has degree exactly3 because its actual material lies in three row triangles, each at both endpoints. If g_B≥3 no pair of actual rows share two material IDs, so links have no duplicate edges and are simple; even if G has parallel edges, link vertices are distinct IDs. Any length s cycle in link uses distinct material IDs and distinct actual triangles (each triangle contributes one link edge at v). Alternating these gives actual incidence cycle of length2s. Hence girth(L_v)≥g_B. This uses TRUE raw row ownership, not deduplicated normal plane inventory. A projected logical triangle carrier with irregular row degrees would not imply links cubic.

Moore elementary BFS bound on any simple cubic link of girth≥g_B: let R=floor((g_B−1)/2), so 2R<g_B. All nonbacktracking tree paths from a link root of length≤R reach distinct vertices (a collision gives cycle length≤2R). There are 1+3(2^R−1)=3·2^R−2. Therefore every nonisolated primal vertex satisfies

    deg_G(v) ≥ D_R=3·2^R−2.                                  (1)

Disconnected link components also satisfy same bound at any root. Summing primal degrees 2N gives

    v_+(G) ≤ 2N/D_R, 
    d2=dim_GF2 ker A=dim Cut(G)=v_+−c_+ ≤ 2N/D_R
                   =O(N 2^(−g_B/2)).                         (2)

Here c_+ connected components carrying edges; no real/GF2 equivalence assumption. At measured g_B≥c log₂ N for fixed c>0, this is O(N^{1−c/2}) kernel dimension, a power shrink for verified cographic raw chart, versus generic full-rank bound. Still not generally O(log² N), not universal QP. Representation graph can be acquired by graphic/cographic recognition if present, but verify full code equality.

## 2. Robust loop-deficit bound (actual fixed zero readouts)

Allow m_l loop material edges in G. They are free in Cycle(G) and always zero in Cut(G); on odd reference x=1+y they are fixed selected x=1. A three-edge even subgraph can now be: true triangle of three nonloops; one loop (at any vertex) and a pair of parallel nonloop edges; or three loops. Exactly one nonloop cannot be even (loops contribute zero boundary). Thus every actual row not a genuine triangle contains at least one loop, and a mixed row has exactly two nonloop materials.

At each primal vertex incident to at least one nonloop, define link using nonloop edge IDs and only genuine triangle rows. Max degree≤3, link girth≥g_B as before. Deficit at link vertex is 3−link degree, the number of actual nontriangle rows containing that nonloop edge. Summing over all link vertices across primal endpoints, every mixed row contributes4 deficits (two nonloops, each at two endpoints); rows with all loops contribute zero. Number of loop-containing rows≤3m_l by actual incidence. Thus total deficits≤12m_l; number of defective link vertices (degree<3)≤12m_l.

For any R≥1 with 2R<g_B, a link root having no defective vertex within distance R−1 has full cubic BFS to depth R, yielding at least D_R=3·2^R−2 distinct link vertices. In particular if primal nonloop degree< D_R, EVERY link vertex lies within graph distance R−1 of a defective link vertex. In graph max degree3 each such defect ball has size≤O(2^R) (count branching at most3 then2). Across all links, number of incidences at low-nonloop-degree primal vertices≤O(m_l 2^R). Number of those vertices≤same since each has ≥1 nonloop. Number of large-nonloop-degree vertices≤2(N−m_l)/D_R. Ignoring vertices only incident to loops (no cut dimension contribution), gives robust bound

    d2 ≤ O(N 2^(−R) + m_l 2^R).                              (3)

For R=0 trivial O(N) suffices. Choose R=max(0,min(floor((g_B−1)/2),floor(0.5 log₂(N/(m_l+1))))) when m_l>0, then

    d2 ≤ O(N 2^(−g_B/2) + sqrt(N(m_l+1))).                    (4)

For m_l=0 use stronger (2). True actual loop count measured; if m_l linear, bound may be trivial. No assumption exact YES makes loops absent (if exact YES, at least each loop selected, so m_l≤N/3 only). Loops in rows all-loops would directly forbid exact cover, separate actual check. We do not falsely apply cubic link bound to a pinned/projected chart with altered incidence.

## 3. Simple raw primal graph forces genus large; parallel-repeat caveat

If additionally loopless G is SIMPLE (all actual homogeneous material normals nonzero and distinct in a cographic cut graph, since parallel edge IDs have equal cut eval forms), then any orientable embedding has simple graph Euler bound N≤3v_+ +6g_s (genus g_s of surface; can sum component genera after thickening/capping disjoint embeddings, drop negative constants). For g_B→∞, Moore bound (2) yields

    g_s ≥ N/6−v_+/2 ≥ N/6−N/D_R = (1/6−o(1))N.             (5)

Thus a whole SIMPLE raw loopless graph representation of this type cannot have small genus at growing Berge girth, let alone bounded/logarithmic genus. This is a structural explanation for using signature quotient or matroid-piece topology, not arbitrary solver lower.

Parallel edges invalidate the simple graph Euler edge bound (2-gons). They do NOT invalidate link Moore bound, since links use incident edge IDs. Prior actual positive 21-times grid triangle-ear carrier illustrates why caveat essential: high logical cut chart is planar graph, independent private pairs are new triangle paths on actual high anchors, high clone aliases are parallel edges, exact-repeat rank-safe lift repeats actual signatures as parallel edge IDs. The whole raw normal matroid may thus retain planar multigraph representation while repeated high girth grows; Moore links consistent with large degree due parallel copies. No new raw example run here. Also the actual rank296 reduced N40320 chart had planar components after certified pins and label aggregation; that is not a statement about a raw simple graph.

## 4. Narrow solver-facing consequence: dense additive MaxCut under measured parameters

For verified C=Cycle(G), K=Cut(G), every odd physical word x=1+y is complement of an actual cut indicator. Minimizing W=|x| is maximizing cut edge count, with parallel edges counted by multiplicity and loops never cut. Every odd row count1/3 gives W≥N/3 (N divisible3 in exact YES promise), exact YES iff MaxCut=2N/3. For an odd word W=N/3+s (integer excess), trim s selected materials to legal W=N/3; only those at most3s touched rows can become even, so legal parity defect ≤3s. Thus an additive MaxCut error ≤ηN with η<ε/3 yields a valid near word below fixedgap εN on YES, impossible on promised NO. This is an exact native conversion, not a generic MaxCut gap beyond this code class.

Credit C7 prior measured weighted quadratic Frobenius-density sampling/LP/conditional expectation approach. The elementary specialization here makes runtime/constant premise explicit independently. Let v=v_+, weighted adjacency J_{ij}=number of actual nonloop edges between i,j, symmetric with zero diagonal, row degree d_i, total nonloop m≤N. Let F=||J||_F. For optimum vertex bit vector x*, sample s vertices iid uniformly with replacement, guess their true bits by enumerating all 2^s patterns (true guess included for every sample). Put ρ_i=(v/s) sum_sample J_{ij} x*_j. Unbiased for (J x*)_i, variance ≤(v/s)sum_j J_{ij}². By Cauchy,

    E sum_i |ρ_i−(Jx*)_i| ≤ v F / sqrt(s).

Take s≥16 v²F²/(η²N²), Markov probability≥3/4 that sum error≤ηN (constant slack). For each guessed profile's rational ρ, solve LP

    maximize sum_i x_i(d_i−ρ_i),
    0≤x_i≤1, sum_i |(Jx)_i−ρ_i|≤ηN.

Absolute values standard auxiliaries. At correct guess and successful sample, x* feasible; its linear objective differs from true optimum cut value by at most ηN, so LP optimum≥OPT−ηN. For LP solution x, independent Bernoulli rounding expected cut is sum_i x_i(d_i−(Jx)_i) (zero diagonal; each crossing edge counted once by selected endpoint), differs from LP objective by≤ηN. Thus expected cut≥OPT−2ηN. Exact conditional expectation of quadratic cut count deterministically rounds to at least that. Choose best verified cut over all feasible sample guesses. Success constant probability, repeat independent samples for amplification. Actual candidate checked for legal trim D; if desired choose η<ε/6 so 3·2ηN<εN on YES. This is ordinary weighted dense CSP specialization, credit prior C7, not a new generic approximation theorem.

Runtime 2^{O(v²F²/(ε²N²))} poly(N), random sampling, exact LP/CE as above. Multiplicity parallel edges included exactly in F. For SIMPLE loopless G, F²=2N and Moore (2) gives v²/N=O(N 2^(−g_B)). Thus on particularly strong measured girth g_B≥log₂ N−2log₂log N−O(1) (near Moore threshold), v²/N≤O(log² N), fixed gap yields randomized QP BPTIME(N^{O(log N)}) for this verified cographic subclass. At arbitrary g_B=c log₂N with c<1, bound exponent O(N^{1−c}) not generally QP. For multigraph use measured F and v, cannot replace F² by2N; no generic. We do not claim arbitrary native reductions attain near-Moore girth, or all codes cographic, or any general NP inclusion. Weighted graph δ scope may give conditional solver on measured high-degree graph; this is the relation between link geometry and earlier density tool.

All results exact or conditional as scoped. No new raw inventory or tuning. NP⊆BPP and NP⊆BPTIME(n^{O(log n)}) remain unresolved.