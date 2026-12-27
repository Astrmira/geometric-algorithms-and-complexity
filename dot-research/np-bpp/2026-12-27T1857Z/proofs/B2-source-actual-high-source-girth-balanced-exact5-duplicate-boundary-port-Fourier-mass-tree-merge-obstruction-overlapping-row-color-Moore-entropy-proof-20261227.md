# True high-source-girth region merging: unavoidable duplicate-port Fourier mass and an entropy-Moore size barrier

2026-12-27. This identifies a concrete limitation of the **absolute Fourier mass/provider Markov** criterion when acquiring regions by merging real local rows of a raw high-source-girth balanced exact-five formula. It does not limit arbitrary source solvers, signed compatibility tests, nonlocal variable transformations, exact correlated laws with efficient large-region backends, or other reduction images. It uses only actual source incidences and literal signs, so changing a local profile distribution cannot evade the stated moment obstruction. The graph size bound below is proved by nonbacktracking path entropy, not a conjectural expansion assumption. Pure mathematics, no raw run.

## 1. Actual duplicate-boundary moments are distribution-independent

Take an ordinary proper signed OR3 source in which every occurring variable has actual degree exactly five and sign counts 2/3. Use actual source incidence girth: if its bipartite variable/clause incidence graph has girth 2g, call g the Berge girth (length measured in clause-factor vertices). Repeated variables within a row absent by properness.

A local region is a set of actual variables with some internal actual whole clauses (all three of their roots in the region), and exposed incidence ports at its remaining occurrences in actual external rows. Each port p belongs to one actual variable v(p) and one actual external row r(p). Unlike the independently exposed nonlinear menus of the preceding positive theorem, a raw region duplicates a single actual variable at all its boundary incidences. Let b_v be its number of boundary ports, 0≤b_v≤5, so its actual internal incidence count is 5−b_v. Every true port law induced by actual region words, even a chosen optimum law or exact conditional law after row merges, has all these copies equal to the same bit. Write s_v for its spin. Thus for every boundary port subset A with an even number of ports of **each** touched variable,

  Π_(p∈A) s_(v(p)) = +1 identically.

Its true Fourier moment therefore equals +1 under every actual law (irrespective of local satisfying state count, arbitrary correlations, conditioning, or affine offsets). Literal signs would change this to a known ±1 but not its absolute value. There is no moment-minimizing LP escape from these actual duplicate-readout identities.

Under uniform independent provider choice from each actual width3 external row, the absolute Fourier Markov mass of this region from the previous theorem is

  M_i = Σ_(nonempty A with pairwise distinct external row IDs)
                  |m_i(A)| (1/3)^|A|.

The requirement of distinct row IDs is essential because two ports in one row cannot both be selected. For a variable with b boundary occurrences, let

  A_b(q)=Σ_(j even) binom(b,j) q^j
        =[(1+q)^b+(1−q)^b]/2.

For any subset of variables whose entire exposed port sets lie in pairwise distinct actual external rows, all independent even-port choices within those variables are permissible distinct-row choices. Hence

  M_i ≥ Π_v A_(b_v)(1/3) −1

for that variable subset (the empty port choice removed). This lower bound is completely independent of the true local law. We analyze both no-overlap and general overlap cases.

## 2. Every sufficiently small connected tree merge fails the absolute mass criterion

Suppose a nonempty connected raw region has c actual internal proper OR3 clauses, with c≤g−2, and includes their incident actual variables (no isolated extra root; c=0 means a single variable). Since any cycle using these internal clauses would have Berge length≤c<g, its actual internal bipartite incidence graph is a tree. If n_v is its number of variables, the tree-edge identity

  3c = n_v + c −1

gives n_v=2c+1, with total boundary ports 5n_v−3c=7c+5.

Moreover no outside actual row can meet two distinct variables of this connected region: their internal tree path traverses at most c clause vertices; adding the outside row through the distinct endpoints would create an actual Berge cycle of length≤c+1<g. Properness also prevents two occurrences of one variable in one actual row. Hence every boundary port across the entire region is in a distinct external row. The product Fourier lower bound of §1 holds on all its variables, no exclusions from shared row choices.

For a single variable c=0, b=5 and

  M_i ≥ A_5(1/3)−1 = 10/9+5/81 = 95/81 >1.

For c≥1, each internal tree variable has degree at least1 within the region. Total internal variable-degree is3c. Number with internal degree≥2 is at most3c−(2c+1)=c−1 (each costs one excess degree). Thus at least (2c+1)−(c−1)=c+2 actual variables have internal degree1, and these each have b=4 boundary ports. Since all factors A_b≥1,

  M_i ≥ [A_4(1/3)]^(c+2)−1 = (136/81)^(c+2)−1 >1.

This gives a strong increasing lower bound with merge size, including the smallest one-row merge. For c=1 the three actual leaves each have four exposed copies, lower mass (136/81)^3−1>3.7. No assumption of uniform local law or independent local port bits; the obstruction is their mandatory equality. Thus **any partition of the raw high-girth source into such sufficiently small connected variable/clause tree regions cannot satisfy even the individual M_i<1 requirement** of the absolute-Fourier Markov/local-lemma criterion, regardless of law synthesis inside each. Any condition requiring M_i much smaller, as the actual LLL usually does, is even more impossible. This does not rule out the exact signed-event criterion instead of absolute mass.

## 3. Overlapping boundary rows: the mass obstruction persists by a color argument

For an arbitrary actual region (not necessarily small, connected, or tree), define a conflict graph on its variables: join two distinct variables if some actual external row contains a boundary port of each. There are at most 2 b_v ≤10 neighbor IDs of v under proper width3 and degree5. Greedy color it with at most 11 colors. Put weight log A_(b_v)(1/3)≥0 on each actual variable. Choose a color class with at least 1/11 of total weight. Two chosen variables never share an external row; different ports of one variable are always distinct rows by properness. Hence their product lower bound is valid despite arbitrary overlap among the unchosen variables.

It follows for every actual region and every true local law that

  log(1+M_i) ≥ (1/11) Σ_v log A_(b_v)(1/3).                            (1)

No graph degree bound on the number of regions needed. If M_i≤1, then every variable with b_v≥2 contributes at least log(1+1/9)=log(10/9) (one pair even subset already). Consequently the number b2 of variables exposing at least two ports satisfies

  b2 ≤ C0 = floor(11 log 2 / log(10/9)).

This is a fixed finite absolute constant (about 72). Thus a favorable region for *this specific absolute uniform-provider mass criterion* must have at most O(1) multiply exposed actual variables, even when many boundary rows overlap. In particular almost all of its variables (if large) must have internal incidence degree at least four.

This lower bound uses only actual uniform provider probabilities 1/3. One may generalize by replacing each variable's A_b with the exact even-subset product-weight expression using the actual q of its ports, but tiny q can suppress conflicts; no source-independent lower bound for arbitrary biased provider choice is claimed here.

## 4. High-girth forces large actual regions for that favorable interface (entropy-Moore bound)

Assume the actual source incidence girth 2g tends to infinity. Any nonempty region satisfying M_i≤1 must contain many actual variable vertices; we give a self-contained graph-size proof.

Let n_v be its variable count and c its actual internal clause count. By (1), at most C0 variables have internal degree less than four; thus

  3c ≥ 4(n_v−C0).

If n_v≥4C0 this implies c≥n_v. The actual internal bipartite incidence graph has n_v+c vertices and 3c edges, so average degree ̄d=6c/(n_v+c)≥3. Delete degree-0 and degree-1 vertices iteratively, which never decreases average degree when it was at least3; a nonempty min-degree≥2 subgraph remains, with average degree still≥3 and girth≥2g. (If the original internal graph disconnected, the whole remaining subgraph or a component of at least its average degree works.) Its vertex count is at most n_v+c≤(8/3)n_v by degree5.

For completeness derive the requisite average-degree Moore bound using path entropy. In a finite graph of min degree≥2, start a uniform directed edge and run the nonbacktracking random walk, choosing each next edge uniformly among those not immediately reversing. The uniform directed-edge law is stationary: for target directed edge u→v, the deg(u)−1 possible predecessor edges into u each have probability 1/(2E) and transition probability 1/(deg(u)−1). Thus the per-step conditional entropy averaged under stationarity is

  Σ_v [deg(v)/(2E)] log(deg(v)−1) ≥ log(̄d−1).

The inequality follows Jensen for x↦x log(x−1), convex on x≥2 (second derivative (x−2)/(x−1)²≥0), and normalization Σ deg=2E. For t continuation steps, the chain rule gives average over starting directed edges of the path-sequence conditional entropy at least t log(̄d−1). Some starting edge has at least that conditional entropy, hence at least (̄d−1)^t distinct possible continuations. If t=g−2 and girth≥2g, every such short nonbacktracking path is simple and their endpoints distinct for a fixed starting edge: two distinct continuations reaching the same endpoint would contain a diverge/rejoin cycle of length≤2t (or at most2(t+1)), strictly less than2g. Therefore the vertex count is at least (̄d−1)^t≥2^(g−2). This proves directly the needed average-degree version, no external high-girth regularity assumption.

Consequently n_v≥(3/8)2^(g−2) whenever n_v≥4C0 and M_i≤1. The bounded-size alternative n_v<4C0 is also impossible for all sufficiently large g: its internal row count ≤5n_v/3 is bounded, so every connected component is a tree, and an internal connected component alone gives the §2 mass lower bound (>1) using just its ports. For a singleton component the b5 bound applies, and outside connections to other components don't invalidate using only its distinct-row ports. Thus for sufficiently large g every favorable nonempty region has
 
  n_v ≥ (3/8) 2^(g−2).

If the source's true Berge girth is Ω(log n), this is n^{Ω(1)} actual variables. Explicit enumeration of all raw local truth profiles is then super-quasipolynomial (2^{Ω(n^c)} for some c>0) even though a cleverly structured exact local oracle on a large region remains possible. This is an actual obstruction to **small-region explicit-menu acquisition under the absolute Fourier mass criterion**, not proof that large-region analytic contraction, signed consistency, or other algorithms are impossible.

## 5. Even the exact signed uniform-provider event worsens on small raw tree regions

One may instead test whether the actual selected literal polarities are jointly compatible, not the stronger condition of every selected pin pattern. Uniform choices still face a concrete obstacle on these raw tree neighborhoods.

At a single original variable with its actual 2/3 sign counts, all five occurrence rows are distinct. Under independent uniform provider choice in each row, the event of at least one selected positive occurrence and at least one selected negative occurrence has probability (1−(2/3)^2)(1−(2/3)^3)=95/243. Such a pair of pins is inherently inconsistent on the same variable, regardless of any internal law.

For a connected tree region with c≥1 and c≤g−2 as in §2, its at least c+2 internal-degree-one variables each retain four boundary ports. Their actual sign counts are either 1/3 or2/2 (remove one literal from original2/3). Under uniform row choices the conflict probability per such variable is at least

  (1−2/3)(1−(2/3)^3)=19/81,

or 25/81 in the balanced 2/2 boundary case. All their boundary row IDs are pairwise distinct across the region by the true girth argument. Therefore these individual variable conflict events are independent. Any one makes the selected actual signed literals incompatible, regardless of internal constraints and region-law choice. Thus the actual bad compatibility probability π_i satisfies

  π_i ≥ 1−(62/81)^(c+2).

For the smallest single-clause merge c=1 this is already >1/2 and increases with c. This is a lower bound on the **true** signed-provider infeasibility event, not just a loose Markov bound of absolute moments. It does not apply to carefully biased row provider laws or to other affine/nonaffine phase contractions that change the actual variable readout structure. It identifies why simply conditioning uniform raw variable laws on larger short tree neighborhoods does not solve the original high-girth source.

The obstruction says where acquisition must change: use actual signed compatibility and true nonuniform provider laws, or genuinely nonlocal correlated/quotient regions. Arbitrary balanced high-source-girth theorem, generic lack of such acquisition, or source complexity lower bound not claimed.
