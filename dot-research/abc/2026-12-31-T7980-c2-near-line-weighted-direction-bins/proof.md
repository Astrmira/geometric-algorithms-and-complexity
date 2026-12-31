# Near-line degeneration also admits one strict aperture sharpening via direction bins

This supplements c2_projected_component_coherent_chain. That note derived a stronger physical near-perpendicularity bound when the global short-chord alternative was nearly planar. Here the other, nearly collinear short-chord alternative can use the exact same **near-plane** stochastic argument after conditioning columns into narrow azimuth bins. Avoiding a union bound over exponentially many bins is essential. This is still one sharpening step, not an iterated or exact-orthogonality theorem.

## 1. Setup

Keep the full collinear-column prescribed dyadic table, grouped depth K, q=16, m=floor(K/5), T=q^K actual vertical representatives, and bit bound b<c m² on both ends. The preceding sliding-window inverse defined bad horizontal blocks at every height 3,…,K−m: all their short (≤D_I/4) actual chord unit directions e have |d_t·e|<ε=exp(−m/100) on all but β=exp(−γm) fraction of T. At each of those heights, at least 1−β proportion of blocks are bad. All required original sphere incidences remain fixed. Let C0 be the union of the short-chord directions from all those bad blocks.

Assume its nearly line alternative. There is an actual fixed e0∈C0 such that ||e0×e||<θ=ε^(1/3)=exp(−m/300) for every e∈C0; all but β fraction of actual columns have |d_t·e0|<ε. Thus all short chords lie in one narrow unoriented cone about e0, and almost all column directions lie in the thin neighborhood of the great circle of F=e0^⊥.

The complication from the previous anisotropic near-line analysis is two flat coordinates. We will instead use a different **one-flat-coordinate chart per narrow directional bin** while preserving actual stock/ball incidences.

## 2. Direction bins and local near-plane control

For all retained columns satisfying |d_t·e0|<ε, normalize their nonzero projection onto F and consider its unoriented direction on the projective circle of F. Partition this circle into O(θ^−1) angular arcs of width ≤θ. From each nonempty bin choose one actual projected unit direction n_b as representative (choose sign convention arbitrarily on its arc). Thus n_b⊥e0 and each column in its bin has physical tangential direction relative to n_b of magnitude ≤Cθ, accounting both for arc width and original |d_t·e0|<ε. As n_b is obtained from a short actual direction and the common e0 by fixed-degree operations, it is bounded-height algebraic under the both-end bit hypothesis. No external generic frame is needed.

For every short chord e in C0,
                       |n_b·e| ≤ θ,
since e lies within sine angle θ of the line through e0 and n_b is perpendicular to that line. Consequently, in EVERY bad horizontal block at EVERY usable height, its actual short chord graph components are nearly planar relative to H_b=n_b^⊥, with normal thickness O(θ D_I). This relative-plane statement holds independently of which narrow column bin is being tested. The actual column directions within that bin are near the normal n_b with error O(θ). Thus the hypotheses behind the projected component-gap lemma of the preceding note hold verbatim with plane n_b^⊥ and small parameter δ0_b=Cθ. We need not control a second flat coordinate or assume two independent matching flat directions.

Choose common dyadic shape parameter
                    δ=2^(−floor(m/1000)).
For sufficiently large m, log(δ/(Cθ))≥ζ m, for example ζ=1/1000 after absorbing fixed constants. For each bin separately use scaling T_b that magnifies the n_b coordinate by 1/δ. If a bad block has physical n_b span >δ D_I, then among its 4096 actual three-level descendant projection intervals in any column of this bin, at most 728 cross merged component gaps; all others lie in a projected interval of width O(θ D_I), hence W_{desc}/W_I ≤exp(−ζm). The earlier exact component and width argument applies directly. By the same stochastic amortization over disjoint 3-step jumps with the three offsets, b<c m² excludes too many such parent incoherence events along most random root+chain choices for every fixed t in the bin. Thus the two centralized, no-tiny good layers can additionally have both parent anchor clouds coherent under T_b, exactly as in the near-plane step. The constants can be made uniform over bins by their common angular bound, all fixed-degree height bounds, and choosing c sufficiently small.

Ignore empty bins and bins containing less than exp(−m/100) fraction of all actual columns T. The total ignored-column mass is at most
       O(θ^−1 exp(−m/100)) = exp(−Ω(m)),
plus the original β outside the near-orthogonal great circle. Call the remaining bins sizable; exponential directional thinness is allowed. For each sizable bin T_b, at each working bottom height h0∈[3,K−2m], define its bad-aperture exception set E_b(h0) of horizontal blocks I0 for which some short actual chord e has rescaled aperture ≥ε in at least β'=exp(−γ'm) fraction of the bin. Here
          w_{t,b}=(proj_{H_b}d_t/δ,n_b·d_t)
in the bin's actual orthogonal decomposition, and aperture is
          |w_{t,b}·T_b e|/(||w_{t,b}|| ||T_b e||).
Use fixed sufficiently small γ'>0, uniform in bins, from the intersection of the stochastic good-chain events.

We claim every E_b occupies <β' fraction of the horizontal bottom blocks at its height. The preceding near-plane proof applies with the probability over columns now conditioned on T_b: for every fixed t in that bin the probability a random root+chain lacks needed good centralized/coherent layers is exp(−Ω(m)), uniformly. If E_b had ≥β' fraction, select one favorable chain whose bad-column fraction in the bin is less than β'/2. Intersect its actual chord's rescaled aperture set with the good columns, pigeonhole i,j and five curvature W dyadic bins. Compared with the original T population, a fraction at least exp(−(1/100+γ')m)/poly(m) remains, because the bin was sizable. Picking the depth-h0 vertical prefix with many retained leaves and one representative per occupied relative-j prefix now gives ≥q^j exp(−(1/100+γ')m)/poly(m) representatives. This additional small exponential loss is strictly less than the earlier final ancestor capacity gap (the leading term 2q^i loses at least exp(−ln(q)m/8−O(1)), and the other terms lose more). Choose γ' smaller still if necessary.

Both parents satisfy the actual T_b scaled-diameter condition by their coherent spans, and each matching direction in this bin has a nonzero flat coefficient along n_b. The exact near-plane anisotropic common-secant proof then restores r_physical versus rescaled transverse vector, keeps the actual sphere power G_δ, and yields the same impossible final ancestor capacity. This proves the claim for each sizable bin. No statement about widths of real query radii or independence of their orientations is used.

## 3. Weighted exception aggregation across all bins

Do NOT sum the exception fractions over the exp(Θ(m)) bins; that may be larger than one. For a fixed height h0 give each sizable bin b its original column mass q_b=|T_b|/|T|. For every bottom block I define
                      E(I)=Σ_{b: I∈E_b(h0)} q_b.
The average over uniformly chosen horizontal blocks at this height satisfies
                        average_I E(I) ≤ Σ_b q_b β' ≤ β'.
By Markov, apart from at most sqrt(β') fraction of bottom blocks, E(I)≤sqrt(β'). Remove those blocks and the original ≤β fraction of not-bad blocks. For a remaining I, consider ANY of its short physical chord directions e. In every sizable bin where I is not exceptional, a fraction <β' of that bin's columns can have rescaled aperture ≥ε for this e; this holds uniformly for all possible chords of I because E_b defined a maximum over chords. In bins where I is exceptional, their total column mass is bounded by E(I)≤sqrt(β'). Other ignored columns have total mass exp(−Ω(m)). Therefore only exp(−Ω(m)) fraction of actual original t can fail the rescaled small-aperture condition for this given e, without multiplying by the number of bins or the number of chords.

For all other actual t in their respective bins we know |n_b·e|≤θ; δ≫θ implies ||T_b e||≤2. Also ||w_{t,b}||≤2 by directional cone width. The exact dual pairing gives w_{t,b}·T_b e=d_t·e/δ. So failure of rescaled aperture (i.e. rescaled normalized dot <ε) gives the improved **physical original** inequality
                    |d_t·e| < 4 δ ε
                           = O(exp(−(1/100+ln2/1000)m)).
For every height h0 in [3,K−2m], all but exp(−Ω(m)) fraction of horizontal bottom blocks have this property for each short chord and all but exp(−Ω(m)) fraction of actual columns. The exception sets for columns may depend on the chord; the set of retained bottom blocks is shared by all their chords.

Together with the earlier global-plane branch (which even permits δ=2^(−floor(m/400))), this yields a strict quantitative aperture sharpening in BOTH branches of the prior global short-chord dichotomy. It is a one-step necessary condition on collinear-column prescribed tables with small b. It does not convert a nearly parallel directional bin into an exact direction class, and it does not remove the height-window depth consumed when deriving stronger ancestors. No general C2 closure or short-bit existence is asserted.

## 4. Replay

Run node check.js. Exact physical near-line anchors and nonparallel actual center-line directions grouped into 19 near-normal cones give 105 true short chord directions, 1,995 physical chord-to-bin-plane checks, 209 direction-to-bin checks, and 21,945 exact anisotropic dual dot identities together with their bounded rescaled norm and strengthened actual-dot inequalities. A separate weighted finite oracle generates strongly nonuniform bin weights and correlated block exception sets in 23 banks (3,473 bins, 5,888 block entries). All averaging, Markov and per-chord weighted success bounds pass, including nonempty removed-block families. Independently, 78,353 exact layer-pair capacity computations include both a bin-mass exponential loss and a polynomial/second exponential aperture filtering loss and remain strictly contradictory. These are tests of the new bin/weight/geometry interfaces, not actual low-bit full sphere-table realizations.
