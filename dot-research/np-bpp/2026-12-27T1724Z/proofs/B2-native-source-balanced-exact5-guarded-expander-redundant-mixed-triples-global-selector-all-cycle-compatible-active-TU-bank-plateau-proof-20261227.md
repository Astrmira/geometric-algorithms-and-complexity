# Genuine balanced exact-five source with a positive-density plateau for EVERY selector-all compatible active TU bank

2026-12-27 NAV. Distinct strengthening of prior guarded expander Hamming-radius plateau: no strict improvement even by arbitrarily large actual ACTIVE SETS satisfying B4's complete selector-all Petrank TU cycle criterion. Uses extra redundant mixed triples to make almost-full core activation algebraically impossible for that bank family. This is NOT a lower for arbitrary coupled TU banks, arbitrary source algorithms, nonmonotone trajectories or generic NP. All words/row signs/degree counts actual. The global exact word is easy (all core1), no SOURCE high-girth claim.

## 1. Actual 2-in/2-out directed core with uniform expansion

Take n→∞ divisible by3. Sample two independent uniform permutations on n core vertices; form one directed arc v->pi_j(v) per permutation j, keeping arc IDs distinct (parallel arcs allowed). Each vertex exactly2 outgoing,2 incoming; later condition on both permutations derangements so no loop. Prove for fixed tiny gamma=2^-20, with probability 1-o(1), every nonempty S size s<=n/2 has >gamma*s outgoing arcs to complement.

For fixed S, each pi_j(S) uniform s-subset. If total outgoing≤gamma s then each matching crosses outward at most gamma s. Per matching probability bounded by
     [Σ_{t<=floor(gamma s)} C(s,t) C(n-s,t)] / C(n,s).
Numerator ≤product of two binomial sums, each ≤exp(k log(eM/k)) for caps≤M/2 (use floor, monotonic, k0 sum1). Bound first by exp(gamma s log(e/gamma)), second by exp(gamma s log(en/(gamma s))). Two matchings independent, union over C(n,s) actual sets, use C(n,s)>=(n/s)^s. Log upper
     -(1-2gamma)s log(n/s)+4gamma s log(e/gamma)
     <= -0.9 s log(n/s)
for gamma=2^-20 and n/s>=2. For s≤sqrt n, sum dominated n^-0.45; for larger s, exponential tail. Thus expansion whp. Each permutation derangement with probability bounded below (at least1/3 for n>=2 apart trivial n small), so intersection with expansion positive for all sufficiently large n; choose any such actual pair. Could sample conditional, not relying on independence after conditioning. Arc endpoints distinct. Expansion also implies connected underlying undirected multigraph H of max degree4. Since each permutation balances in/out across any cut, total outgoing of S equals outgoing of complement; hence >gamma min(|S|,n−|S|) for every nonempty proper S. Same holds for underlying edge boundary after factor2, but use directed outgoing counts.

Fix delta=gamma/100. Choose integer r with gamma(r+1)>=1. Greedy pack core marked vertices with pairwise UNdirected graph distance >2r: maximal such set size at least n/B for B=1+4 Σ_{i=0}^{2r-1}3^i (degree4 ball bound, parallel multiplicity only overcounts). Let alpha=min(1/(2B), gamma*delta/4, 1/4)>0, choose W subset of greedily packed set with |W|=3 floor(alpha n/3), linear for large n. Marks pairwise far constant distance. n-|W| divisible3. All constants independent of n.

## 2. Actual proper balanced exact-five source, guard loss and redundant mixed triples

Each core vertex has actual Boolean truth variable x_v. For each directed arc e=(u,v), introduce FOUR distinct actual private vars z_e,a_e,b_e,w_e (fresh per arc), and actual six proper OR3 rows:

    (NOT x_u, x_v, z_e)
    (NOT z_e, a_e, b_e)
    (NOT z_e, a_e, NOT b_e)
    (NOT z_e, NOT a_e, b_e)
    (NOT a_e, NOT b_e, w_e)
    (NOT a_e, NOT b_e, NOT w_e).

The three z guard rows with z1 collectively require a=b=1 to satisfy all; if a=b=1 then one of last two danger rows false regardless w. Thus for ANY aux assignment, when x_u=1,x_v=0, this arc gadget incurs≥1 false actual row: z0 makes first false, z1 makes at least one guard/danger false. Different arc gadgets have disjoint owned physical rows/aux, so these boundary losses add. No force premise on z needed; actual arbitrary choices accounted.

Partition W marks into distinct triples; add one all-POSITIVE reward clause on each triple. For every other core vertex in V\W, group into disjoint triples and add one redundant MIXED clause with two positive and one negative literal (fixed deterministic choice of sign positions). Each such mixed row satisfies both all-core-zero and all-core-one. Its same-sign positive pair is a designated actual pair, these pairs disjoint across rows. Each core variable has exactly one spare occurrence used by reward or mixed row, in addition to two negative outgoing-arc occurrences and two positive incoming-arc occurrences: exact5 balanced2/3 signs.

Arc private occurrence checks: z has one positive main +three negative guards, missing one positive; a,b each two positive +one negative among three guard rows, plus two negative danger occurrences, exact2+/3−; w has one positive/one negative danger, missing one positive/two negative. Thus all live variables degree<=5, missing slots per arc4, all can be completed balanced exact5. Live counts n0=n+4(2n)=9n variables, m0=6(2n)+n/3=37n/3 rows; actual slots 3m0=37n, missing Q=5n0−3m0=8n divisible3.

Complete each missing literal occurrence with proper pad clause (desired literal, NOT freshF, NOT freshG) using two distinct fresh filler labels. Partition all 2Q fresh fillers into disjoint triples F,G,H and add four signed rows per triple with positive subsets {F,G},{G,H},{F},{H}, all others negative. Each filler once negative in pad, twice positive/twice negative in group, exact2+/3−. Full actual n_phys=9n+2Q=25n, m_phys=m0+Q+8Q/3=125n/3=5n_phys/3. Proper distinct signed clauses: arc u!=v by derangement, fresh private labels distinguish every arc main; the three guard rows and two danger rows have their listed distinct sign patterns; different gadgets disjoint aux; reward/mixed use disjoint core triples; pad/filler fresh labels distinguish their signed patterns. Repeated UNSIGNED supports in guards/fillers allowed, so no SOURCE highgirth claim. Actual source incidence connected via connected core, each private arc aux attached, every filler attaches through pad; extra group rows preserve connectivity. Every actual variable exactly five and sign2/3.

Reference w0 all Boolean bits zero (core, arc aux, fillers): every arc main true from NOT x_u, all guard true from NOT z, dangers true from NOT a,b, mixed true, all padded/filler rows true from negative fresh bits. ONLY false rows are reward triples; h0=|W|/3, a fixed positive density of full physical rows. Global word all core x=1, arc aux/fillers still0 satisfies every actual row (main x_v true, guards/dangers unchanged, reward true, mixed positive true, padding unaffected), so actual exact YES. This family has easy nonlocal truth solution; not a hardness example.

## 3. No improving word unless almost all core variables flipped, even arbitrary auxiliaries

Let arbitrary actual assignment have S={core vertices set1} relative w0. Repaired reward rows ≤|S∩W| since each needs a marked flipped var, marks disjoint across rewards. All outgoing directed arcs from S to complement contribute at least one false row in their distinct owned arc gadgets by §2. Other actual false rows (mixed/pad etc) only increase loss. Thus
     h_new ≥ h0 - |S∩W| + |out(S)|.                           (1)

Claim for every S with |S|≤(1−delta)n, |out(S)|≥|S∩W|. Decompose induced underlying H[S] into connected components C. No physical arc between two different such comps; their outgoing cuts are all to complement S and count disjoint arcs. For a component |C|≤n/2:
* no mark trivial;
* one mark: C nonempty proper, uniform outgoing expansion positive, integer≥1;
* at least2 marks: each marked vertex has a path in C to another mark, whose length >2r by actual full H distance. Its first r edges give ≥r+1 distinct vertices in C within full distance r of that mark. For different marks these full balls disjoint by pairwise distance>2r. Hence |C|≥(r+1)|W∩C|, so |out(C)|>gamma |C|>=|W∩C|.
If a component is large |C|>n/2, still |C|≤|S|≤(1−delta)n. Expansion gives |out(C)|>gamma(n−|C|)≥gamma delta n≥|W|, sufficient for ALL its marks. Sum proves claim (S empty trivial). Thus by (1) NO strict improvement is possible from w0 by any word flipping at most (1−delta)n core variables, irrespective how MANY aux/filler variables also change. This is a global near-full-core threshold, not only small Hamming radius.

## 4. EVERY selector-all compatible active set misses a linear core fraction

Use exactly B4 independently audited complete Petrank selector-all active-bank criterion: for actual active truth variable set X (can include arc/private/filler variables), full transfer bank B_X allowing ALL selector directions is TU iff every actual simple alternating incidence cycle in the graph of active truth vars and all actual clause rows has signed incidence product=(-1)^ell where ell is number of clause rows on cycle. Necessity alone suffices below; bad cycle gives genuine determinant2 partial-row minor. Having extra active aux positions does not remove an existing cycle or its wrong sign sum, because actual masked minor can omit those positions.

Suppose X includes all but r0≤delta n core vertices, let A be active core set. Consider underlying arc graph H[A]. If every connected component had size≤n/2, sum its outgoing arcs to removed core vertices would be >gamma(n−r0) by expansion. But each removed vertex has exactly2 incoming arcs, so at most2r0 such arcs. Contradiction for delta=gamma/100. Thus a giant component C>n/2 exists. Other active components of total size s have summed outgoing >gamma s unless s0, all to removed vertices, at most2r0, so s≤2r0/gamma. Therefore
      n−|C| ≤ r0(1+2/gamma) ≤ delta n(1+2/gamma) < 0.04 n.

There are (n−|W|)/3≥n/4 disjoint actual designated same-sign pairs from the redundant mixed triples; if every pair had at least one endpoint outside giant, would require ≥n/4 distinct outside vertices, impossible. Thus one designated same-sign pair x_u,x_v both in giant C. There is a genuine simple path of core vertices and corresponding distinct actual arc clauses joining u,v using only C (choose underlying path, for each adjacency one actual directed arc row). Every such arc row's two core literal signs are opposite, so product along its pair incidences −1 regardless which direction path traversed. Close this alternating path via the actual redundant mixed clause joining same-sign pair u,v (different physical row from any arc row). Result is genuine simple incidence cycle in active graph, with ell=p+1 clause rows for p arc path edges. Actual sign product=(-1)^p times +1 for same-sign redundant pair =(-1)^p ≠(-1)^(p+1). Wrong-sign cycle! Auxiliary third positions/chords irrelevant to actual cycle criterion.

Therefore NO selector-all compatible X contains ≥(1−delta)n core vertices. In particular any candidate actual Boolean word changing only variables in such X flips <(1−delta)n core vertices from w0. Section3 proves it cannot strictly reduce physical h. This holds for ALL compatible active sets simultaneously, no short-region cap; active sets may contain huge numbers of aux/filler vertices or disconnected pieces.

If using exact B4 Petrank integer energy minimization of such a joint bank rather than directly Boolean conditional source optimizer, start canonical onehot selectors at w0 with energy excess e=2h0. Any strict integer energy decrease would by actual clamp theorem yield true source word with h<=e/2<h0, and outside X truth x remains fixed Boolean0 (bank only active x coords), hence still impossible by previous argument. Thus w0 also terminal for every verified selector-all compatible active bank in that exact energy scheme, not just an artifact of choosing Boolean search heuristic.

## 5. Scope

Actual growing connected proper balanced exact-five YES inputs with linear positive residual at a reference; all single-step compatible active-region exact optimizers stall despite arbitrary region size and independent actual aux changes. Unlike prior Hamming small-radius barrier, the obstruction covers whole measured compatible bank family using deliberately redundant true clauses. It does NOT cover arbitrary integer coupled TU subspaces with non-coordinate truth/selector changes, alternative banks dropping selector blocks or using new source reformulations, nonmonotone/equal-energy trajectories, or other algorithms. Global all-core flip solves this explicit family, and prior source provider/closure mechanisms may bypass analogous traps. Not a general solver lower, no NP inclusion, no SOURCE highgirth claim, no numerical run.
