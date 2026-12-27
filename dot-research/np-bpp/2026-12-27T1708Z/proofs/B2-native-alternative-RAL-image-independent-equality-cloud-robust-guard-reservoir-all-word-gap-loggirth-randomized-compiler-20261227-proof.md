# A distinct randomized cubic log-girth gap image with equality clouds and a robust guard reservoir

**Result and scope.** Starting with any proper cubic ternary exact-one base (YES has an exact word; NO every Boolean word violates at least δk rows for a fixed δ>0), the construction below gives another randomized polynomial-size native cubic high-girth promise image. It is not the original RAL lift; it separates source occurrence consistency from a single global robust guard reservoir. It preserves all repeat-completed YES words and proves an actual all-word NO gap. It is *not a solver* for either the original B2 promise or this image. In particular, decoding uses the construction's typed labels, and it does not imply that the source becomes easy once occurrence fibers are recovered. Credit the parent independently audited arbitrary-word entropy and typed log-girth repair methods, and previous RAL/Petrank base compiler. The new substantive ingredients are the mixed degree-2/3 reservoir entropy and variable-cloud expansion/rounding. No empirical raw experiment is asserted.

## 1. Complete physical inventory

Let k be the number of rows/materials of the input base; each row has three distinct actual material labels and every material appears three times. Let L be a multiple of 3, polynomially large below. Choose a fixed positive integer J, the internal guard reservoir ratio, depending only on constants.

For each actual base material v, form 3L occurrence materials x, one set of L for each of its three base incidences. Form 2L private complement materials y. Each x has two equality incidences and one source incidence; each y has three equality incidences. Make 6L equality rows (x,y,p), choosing independent uniform permutations of the 6L x and y halfedges to the respective slots. Every equality row owns a different external pad p. The external p has one equality incidence and two guard incidences. Make kL actual source rows, L for each base row, joining each actual base incidence by an independent uniform permutation to its corresponding occurrence materials x. Thus every x has exactly one source incidence. The external pad/equality pairing can itself be independently uniformly permuted without changing its one-to-one private nature.

There are P_e=6kL external pads and P_i=J P_e additional internal pads with three guard incidences each. Put P=P_e+P_i, β=P_e/P=1/(J+1), d=3−β and D=2P_e+3P_i=dP. There are R_g=D/2=(6+9J)kL guard rows, each with two pad slots and one owner slot. Uniformly permute all D pad halfedges into the pad slots jointly. There are U=R_g/3=(2+3J)kL owner materials u, each with three incidences, uniformly permuted into the owner slots, independently. All pad/owner permutations are independent of the clouds and source.

The total number of actual physical rows and materials is exactly

  N=(13+9J)kL

on each shore: materials 3kL x +2kL y +6(1+J)kL p +(2+3J)kL u; rows kL source +6kL equality +(6+9J)kL guard. Every incidence degree is exactly 3. Initially there may be parallel incidences in a guard row (or other short cycles); the object is a cubic bipartite incidence multigraph, and the final genuine normalization is proved in §5.

For every exact base word b, assigning x=b_v and y=1−b_v in each cloud and all p=0,u=1 gives exactly one selected occurrence in *every physical row*, regardless of all random permutations. A switch preserving one of the above matching groups preserves every such witness: each group's endpoints have the same semantic repeated value or complement under any b. This is the only repeat-kernel claim made here.

## 2. Robust reservoir lemma (all external activation assignments)

Fix any target external activation proportion η∈(0,1). We prove that a suitable fixed large J and a suitable fixed small τ>0 have the following property with probability 1−o(1) as P→∞: every Boolean assignment of all pads and owners having at least η P_e selected external pads violates more than τ R_g guard rows. The probability quantifies over *all* such assignments for the same sampled reservoir, not a fixed candidate and not only actual exact witnesses. The proof conditions on any owner-slot permutation and uses only the uniform pad matching.

Let x_e,x_i∈[0,1] be selected fractions of pad labels of each type; their selected pad halfedge fraction is

  α=(2β x_e+3(1−β)x_i)/d.

Let q be the fraction of unselected owners, k_u=qU. For any fixed choice of the pad labels, the selected pad slots are a uniformly random s=αD element subset of the D slots, because the halfedge permutation is uniform. Every good guard row at an unselected owner has exactly one selected pad slot, and every good row at a selected owner has none. If at most τ R_g rows fail, the actual selected-slot count differs from 3k_u=q R_g by at most 2τ R_g. Hence |2α−q|≤2τ, including α≤1/2+τ. This argument counts incidences exactly even before parallel incidences have been repaired.

For each owner assignment with k_u unselected, the number of selected-slot strings having at most τR_g bad rows is bounded by

  2^(3k_u) Σ_{0≤b≤τR_g} binom(R_g,b) 4^b.

Indeed choose the bad rows, allow any of their four slot strings, allow two per good inactive-owner row and one per good active-owner row; using 2^(3k_u) only increases the bound. The probability for any fixed pad/owner assignment is at most this divided by binom(D,αD). Multiply by the numbers of pad and owner choices. With natural-log binary entropy h(t), the usual binomial upper/lower bounds e^(m h(t))/(m+1)≤binom(m,mt)≤e^(m h(t)) give, relative to P, the exponent

  E(x_e,x_i,q,τ)
   = βh(x_e)+(1−β)h(x_i)+(d/6)h(q)
     +(d/2)q ln 2−d h(α)+(d/2)[h(τ)+τ ln 4],

up to polynomial factors. Here τ≤1/2, so Σ binomial terms is bounded by (R_g+1)e^[R_g(h(τ)+τ ln4)]. There are polynomially many possible integer triples of selected counts. These bounds include fractions 0 or 1 by h(0)=h(1)=0.

We first prove strict negativity at τ=0, i.e. q=2α with α∈(0,1/2]. Let α0=2^−12. Weighted Jensen gives

  βh(x_e)+(1−β)h(x_i)
  ≤ (2β h(x_e)+3(1−β)h(x_i))/2 ≤ (d/2)h(α).

For 0<α≤α0, the exponent at exact guards is therefore at most

  d(−h(α)/2 + h(2α)/6 + α ln2)
  ≤ d α[−(ln(1/α))/6 + 1/3 + (2/3)ln2] < 0.

The middle inequality follows h(α)≥α ln(1/α), h(2α)≤2α ln(e/(2α)); at α0 the bracket is strictly negative and decreases as α decreases. This bound is uniform over β.

For α∈[α0,1/2], weighted Jensen instead yields

  βh(x_e)+(1−β)h(x_i) ≤ (d/3)h(α)+(β/3)ln2.

The exact exponent is at most (d/3) e3(α)+(β/3)ln2 with

  e3(α)=−2h(α)+(1/2)h(2α)+3α ln2.

Here e3(0)=0 and on (0,1/2)

  e3'(α)=ln[4α(1−2α)/(1−α)²] ≤ 0,

because (1−α)²−4α(1−2α)=(1−3α)². The derivative is strictly negative except at the isolated point α=1/3. Therefore e3(α)<0 for every α>0. Choose J sufficiently large that β ln2<−e3(α0) (d≥2); this makes the bound uniformly negative on this interval. This J is a fixed absolute constant, independent of η and k.

For the contemplated activation x_e≥η, α≥2βη/d>0, so the compact feasible exact parameter set has exponent bounded above by a strictly negative constant. Continuity of h and compactness give fixed τ∈(0,1/2) and κ>0 such that E≤−κ throughout x_e≥η, |q−2α|≤2τ. Otherwise a sequence τ→0 and convergent parameter subsequence would contradict exact negativity. Thus the probability of *any* offending assignment is at most a polynomial in P times e^(−κP), which tends to zero. This proves the robust lemma.

The entropy proof is deliberately modular: x_e activation can be selected in arbitrary dependence on the original source, the equality clouds, or the reservoir itself. The simultaneous all-assignment bound handles that dependence.

## 3. Equality-cloud expansion (self-contained small + large set bounds)

Within one cloud, ignore the external p incidence and contract each degree-2 x to an edge between its two y-neighbors. The independent uniform x/y slot permutations induce exactly the cubic configuration multigraph (uniform pairing of the 3n halfedges of n=2L y-vertices). The source incidence of x is not contracted in the actual physical system; this is only an auxiliary graph for analyzing consistency. We show that for sufficiently small fixed γ>0 the random contracted graph satisfies |∂T|>γ|T| for all 0<|T|≤n/2 with probability 1−o(1).

For a set T of size s, crossing≤γs requires u=ceil((3−γ)s/2) disjoint internal pairs among its 3s halfedges. If 2u>3s the event is impossible. Otherwise choose endpoints in at most 2^(3s) ways, pair them in at most (3s)^u ways. Any prescribed disjoint u pairs occur with probability

  [(3n−1)(3n−3)...(3n−2u+1)]^−1 ≤ (1.5n)^−u

for s≤n/2. Include binom(n,s)≤(en/s)^s. For any 0<γ≤1/2 and sufficiently small s/n, the resulting bound is at most [C(s/n)^((1−γ)/2)]^s for one fixed constant C. Indeed absorb 8e and 2^u≤2^(1.5s), and use u≥(3−γ)s/2 with s/n≤1. Choose ε>0 so C ε^(1/4)<1/2 for all these γ. For s≤sqrt(n) the bound is at most [C n^(−1/8)]^s, summing to o(1); for sqrt(n)<s≤εn it is at most 2^−s, also o(1).

For εn≤s≤n/2, the exact probability of k_c crossing edges is

  binom(3s,k_c) binom(3(n−s),k_c) k_c!
  (3s−k_c−1)!! (3(n−s)−k_c−1)!! / (3n−1)!!,

when the pairing parities permit (otherwise zero), with (−1)!!=1. Multiply by binom(n,s). Factorial/Stirling estimates with uniform O(log(n+1)) errors (including zero counts via 0 log 0=0) give a continuous entropy exponent in (s/n,k_c/n); the n log n contributions cancel because all configurations pair 3n halfedges. At k_c=0 the exponent per n is −h(s/n)/2: the binom(n,s) term contributes h, the two internal pairings versus the total contribute −(3/2)h. This is bounded away from zero negatively on [ε,1/2]. Uniform continuity therefore allows decrease of the fixed γ>0, still ≤1/2, so every feasible k_c≤γs has a uniformly negative exponent. Sum at most O(n²) such size/crossing pairs times e^−Ω(n). Together the two ranges prove the claimed expansion, without a random graph theorem assumption.

Call a physical cloud good if its auxiliary contracted graph satisfies this property. Since its failure probability tends to zero as L→∞, the expected fraction of bad clouds tends to zero, and for any desired fixed ζ>0 Markov's inequality gives w.h.p at most ζk bad clouds. No simultaneous zero-failure assumption across k is necessary.

For an arbitrary actual Boolean word, replace each y by its complement y'=1−y. An equality incidence between x and y' whose bits differ necessarily either belongs to a bad equality row or has its unique external pad selected. Let C_bad be the total number of such unequal halfedges over all clouds; then

  C_bad ≤ B_eq + P_e^1,

where B_eq counts bad equality rows and P_e^1 selected external pads. In a good cloud, choose b_v as a majority bit among its y' (tie arbitrary). An auxiliary edge spanning opposite y'-bits has at least one unequal halfedge relative to its x. Therefore the number of minority y' is at most C_bad,v/γ. The x bits differing from b_v are either incident to a minority y' (at most 3 times that minority count) or have both y'-neighbors equal to b_v and contribute an unequal halfedge. Thus

  #{x≠b_v} ≤ C* C_bad,v,     C*=1+3/γ.

In bad clouds choose any b_v and pay at most 3L wrong x. Hence the total x mismatch to the actual base-majority repeated bits is at most C*(B_eq+P_e^1)+3ζ kL. This is a true physical error count: each occurrence x participates in exactly one source row.

## 4. Actual all-word gap, with explicit dependence of constants

Let δ∈(0,1] be the positive base NO gap; every Boolean base word violates at least δk base rows. Fix γ, C* as above, ζ=δ/12 and η=δ/(24C*). Choose the fixed J and τ from §2. On the two high-probability events from §§2–3, consider *any* Boolean physical word and write B for its total bad physical rows.

The repeated x assignment b_v from §3 violates at least δkL actual source rows, because all original incidence matchings join the same types. Since each x feeds only one source row, the number of violated rows of this repeated word is at most B_source + the actual x mismatch. Consequently

  δkL ≤ B_source + C*(B_eq+P_e^1)+3ζ kL.

If B>τR_g already, there is a constant physical gap. Otherwise §2 implies P_e^1<η P_e=6η kL. Since 6C*η=δ/4 and 3ζ=δ/4, the displayed inequality yields B≥δ kL/[2(1+C*)] (a slightly weaker coefficient allowing B_source+B_eq separately). In either case

  B ≥ ε_B N,
  ε_B = min{ τ(6+9J)/(13+9J), δ/[2(1+C*)(13+9J)] } >0.

This is an arbitrary-word gap, not merely a packing or odd-word bound. Completeness is exact from §1. All constants depend only on the fixed source gap, not on k.

## 5. Genuine cubic proper connected logarithmic-girth repair

Every random incidence choice in §1 is an independent uniform bijection between typed halfedge-slot lists; all matching lists have size at least L. Use the standard lazy-exposure short-cycle count, included here to check this nonuniform typed image. Start at either shore's physical vertex, choose one of at most three departures then at most two non-backtracking continuations. A simple closed incidence walk of length j, including length-2 parallel-edge cycles, reveals its last matching endpoint not yet exposed and must hit one of at most three stubs at the starting vertex. Conditional on the earlier simple prefix, this probability is at most 3/(L−j), by uniform residual permutation. Counting all possible non-backtracking choices gives expected number of cycles of length <g at most O(N 2^g/L), for g=o(L). This overcounts orientations/starts but is an upper bound. The same argument applies if the independent external equality/pad matching is explicitly randomized. These are actual incidence cycles, not source or auxiliary graph cycles.

Fix 0<c<c'<1/2. Take L=3 k^a with an integer a>(1+2c')/(1−2c'), and g=2 ceil(c' log_2 N). All constants J,a are fixed, so N is polynomial in k. Then N2^g/L=O(k2^g). Markov yields with probability 1−o(1) at most C0=O(k2^g log N) short cycles. Our power choice gives g C0+2^g=o(L): indeed k N^(2c') polylog(N)=O(k^(1+2c'(a+1))polylog k)=o(k^a).

Process any remaining short cycle. Pick an actual incidence edge e=(m,r) of the cycle. In its own matching list, choose a donor edge f=(m',r') whose two endpoints are both graph distance at least g from both endpoints of e, and which is on no current cycle of length <g. At degree 3 the first restriction excludes O(2^g) edges, and the second O(g C0) edges, so a donor exists. Delete e,f and insert (m,r'),(m',r): this is a permutation switch within the same typed matching group. No new cycle of length <g is possible. Indeed a purported cycle with one new edge only supplies an old path of length <g between distant ends. A cycle with both new edges either uses an old path between the two formerly distant endpoint pairs, again impossible, or uses an alternate old path from m' to r' inside the donor endpoint pair; such a path has length ≥g−1, as otherwise f lay on a short cycle. This includes the multigraph length-2 case. Deleted e destroys at least the chosen short cycle. Thus at most C0 switches suffice. Each switch changes only two actual row incidence lists, so for every unchanged word of material bits its bad-row cost changes by at most 2. Every semantic repeated exact YES word remains exact because the matching list's semantic repeated bit is the same. These statements are pointwise and do not require the repair to preserve reservoir random independence.

Once all cycles <g are removed, for g≥6 every row has three different material labels (no length-2 cycle), and any two rows share at most one material (no length-4 cycle), hence all rows distinct. Actual incidence remains exactly cubic. If the graph is not connected, every component contains at least one incidence from the global pad-to-guard matching list: original x connects to an equality row, y to equality, that row to its external p, and every p has a guard incidence; each owner is in a guard row which has pad incidences. This remains true under all typed switches. A finite connected cubic bipartite component has no bridge: one shore-sum balance on either side of a putative bridge would give 3(|M|−|R|)=±1. Thus two edges from the global pad/guard list in distinct components can be switched to merge those components, retaining connectivity of each old component after its one edge deletion and creating no short cycle (any new cycle must use both new cross edges and the two alternate paths of length ≥g−1). A cubic girth-g component contains Ω(2^(g/2)) physical vertices by a collision-free radius floor((g−2)/2) ball. Therefore at most O(N/2^(g/2))=o(N) component-merging switches are needed. Completeness is still preserved, as every p is zero in every semantic repeated YES word.

Total changed rows counted with multiplicity are at most 2[C0+o(N)]=o(N); this quantity is independent of any assignment. For every material word the final actual B_new≥B_old−o(N). Hence the NO gap of §4 remains at least (ε_B/2)N for sufficiently large k. The final incidence girth is ≥g, in particular its Berge girth is at least c log_2 N for large k. This is a genuine connected linear cubic ternary physical inventory; no missing degree or hidden repeated incidence.

Sampling uniform permutations, listing/enumerating cycles of length <g by degree-3 walks, choosing donors, and merging components require polynomial time at the stated fixed constants, since g=O(log N). One can cap exact permutation sampling rejection steps at a sufficiently large polynomial number, declaring an accept/abort on failure; probability o(1) under any fixed input. Likewise cap short-cycle count by the above deterministic asymptotic bound and accept/abort if it exceeds the cap; otherwise the explicit donor search succeeds. Small fixed base sizes can be handled separately by brute force or fixed repetition before construction. Thus the construction gives the usual randomized gap reduction with perfect YES completeness in the accept/abort wrapper and NO gap w.h.p for each fixed NO source (not simultaneously for all sources). It can compose any independently verified fixed-gap source→cubic base reduction, including the audited RAL/Petrank base. No complexity-class inclusion follows without a solver.

## 6. What extra structure has actually been purchased?

For typed labels before repair, a near word with total bad rows B<τR_g has fewer than η P_e activated external pads and x-fiber mismatch bounded by C*(B+6ηkL)+3ζkL. These measurements provide a direct actual occurrence-consistency decoder: infer majority of private y' per cloud; count changed source incidences; test source rows. After repair the same analysis can be applied to the recorded old matching with cost ≤B_new+o(N). This gives robust extraction from *given* near words, not generation of them and not blind recovery of the labels.

The equality cloud contraction uses ordinary cubic graph expansion, not a uniform real inverse singular gap of the final incidence (the latter necessarily fails on growing-sheet high-girth typed covers, separately proved). The robust guard is globally coupled, not independently paid per equation. In particular an arbitrary exact solution of the repaired system is not yet proved to have every pad zero or all x in a cloud unanimous. One cannot assume a small auxiliary rank or delete their constraints. Even if those pins are acquired, the surviving repeated source constraints can encode the original fixed-gap source. The point of this alternative image is to isolate two true structural tasks (guard and occurrence consistency); whether that helps a target-blind solver remains open.
