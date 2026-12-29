# A2: exact original integer and fractional navigation prices on the same distinct-distance point count

## Theorem (geometric price preservation)

Consider an original **unexpanded** lattice stock P defined by the T/A/B/C/H templates, ordinary stretch/port conventions and parity adjustment of main \`paper/geometric-transversals/chapters/19-hardness.tex\`. Enlarge the absolute grid scale as in A2-global-same-count-fractional before constructing P, so all core and stretch patches have sufficiently long separating corridors. Let G be its underlying cubic drawing graph, n its vertex count, and B0 the original price constant in the monograph. Then there exists a single point set P' with the same labels as P, arbitrarily close to it, with all unordered pair distances distinct, for which

    OPT_undir(P') = OPT_undir(P) = B0 - alpha(G),
    LP(P')        = LP(P)        = B0 - n/2.             (T)

Both prices hold on the SAME physical perturbed stock, without replacing a site by ports or adding or deleting sites. This is a statement about preservation of the two known prices of the original geometric construction. As before, the chosen original stock belongs to the sufficiently separated constant-scale family; this is not a claim that every particular drawing instantiated at main's specific scale 60000 has such a perturbation. The proof admits the logarithmic-bit rational/integer-coordinate refinement of the preceding global fractional theorem. There is no assertion about forbidding crossing edges, different costs, or an additional complexity consequence.

## 1. The new actual local certificates

The original same-count fractional theorem used one fixed fractional marking. It did not imply the integer price. We now have stronger, marking-conditional local row supports on common physical fields:

- \`A2-extreme-marking-straight-interface\`: endpoint p=0 and p=1 banks in either compression axis and shear sign; every sign-reversal interface of four periods has the full objective 36 for either marking, using the same local physical field with the positive-y fourth displacement. The exterior banks are balanced and physically exact reflections.
- \`A2-same-count-integer-core-atlas\`: original A,B,C cores in either primary axis and BOTH complementary extreme arm markings p=(0,1),(1,0), on one marking-independent coordinate field for that type/axis. H in either primary axis on one marking-independent coordinate field with thirteen explicitly certified port-capacity states. These 38 actual local cases have exact historical source-allocation objectives and every actual undirected column load is independently verified.

The H states need description. For a wire choose w in {0,1}, where w=1 means select its first alternating marking and w=0 its complement. At a vertex H let w_i denote the mark at the external ordinary endpoint of its i-th vertex port. In main arm order the lower-wall bank parameters are p=(1-w_0,w_1,w_2), because the respective port cuts are 800,750,750 and the next ordinary site is a tooth at 850 or a lower-wall site at 800. Let h be a unit 0/1 vector selecting one H port. Its local certificate has whole old source-allocation objective (mandatory price plus residual base 23 plus the marked ordinary positions in H's enlarged source region), with capacities:

    load on any non-port column <=1,
    load on vertex port i <=h_i+w_i.                     (H)

Both endpoints of each actual H port are included in this enlarged local source region. The complete contribution of this region to that port has therefore been checked, not merely one endpoint.

The thirteen required states are every pair (w,h) with nonzero w and h_i=1 at any i with w_i=1, plus w=(0,0,0) and h_0=1. All are certified for each primary axis. This rather than all 24 arbitrary port-capacity combinations suffices below.

These are exact rational row weights and actual weak candidate sets, not abstract Boolean gadget incidence substitutions. The companion no-optimizer core replay checks 38 case objectives, 19,101 weighted rows, 60,243 candidate occurrences, 45,783 undirected columns, 11,001 boundary columns and 43,143 exterior row membership checks, including the H capacities (H). Every additional marking choice in the global proof is obtained from this finite verified family.

## 2. One common physical perturbation independent of marking choices

Use the geometric physical interpolation theorem of A2-global-same-count-fractional with the same large constant separation. We recall the details needed to guarantee that every case of the new local family is available on one and the same P'.

Fix global primary horizontal compression. At every C center add to its primary displacement the explicit 74-site local primary field of A2-same-count-integer-core-atlas, selected by its actual primary axis (h or the reflected v field), not by its marking. This one field supports both markings. The local primary displacement otherwise contains just the global compression, in particular no new primary site offsets at A/B/H.

A and B use positive local shear; C uses positive local shear, with the h representative (q_y,0) and the reflected v representative (0,q_x); H uses **negative local shear** in both axes. On a core neighborhood of maxnorm 5000 assign that core's chosen affine second field transformed by its actual square symmetry. Both H and C use the single fourth correction from the atlas on their smaller maxnorm-3000 neighborhoods: H's local vector is (0,||q||²), C's h vector is (0,||q||²) and its reflected v vector is (-||q||²,0). A/B need no fourth correction. The other marking-independent physical fields are exactly those described in the respective certificates.

Along a straight arm with longitudinal/transverse coordinates (x,y) measured from its core, the core second field is (b y,c x), where b+c=sigma is its local shear sign and one of b,c is zero. On a long transition from x=a0=5000 to x=a0+T0, T0=10^15, use

    U(x,y)=((sigma-C'(x)) y, C(x)),

where C(x)=cx to the left, C(x)=0 to the right, and inside the transition, t=(x-a0)/T0,

    C(x)=c a0(1-10t³+15t⁴-6t⁵)
          +T0 c (t-6t³+8t⁴-3t⁵).

This is the already verified physical interpolation lemma. Its Jacobian quadratic form on a displacement d is a diagonal term in dx² plus sigma dx dy; ties in the first two keys have the same dx² and dy². The conservative Taylor pair-error bound for norm<=1000 on the full tube |y|<=2000 is 4800(1000)^3/T0=3/625<1/2, whereas any nonzero nominal third-key difference is an integer of magnitude at least one. Thus every strict periodic third key is retained across the transition, and all still-equal keys were already granted as potential improvement. This lemma is equally valid for endpoint p banks: the independent extreme-bank replay checks their target/candidate radii are within the same support bounds. No marking appears anywhere in U.

In the common tooth-side frame of the middle stretch, choose the two affine longitudinal shear signs induced by its endpoint cores. If they disagree, place one four-period interface at a longitudinal lattice-period boundary, with enough space on both sides that all exterior row comparisons tested by the interface certificate see its exact two piecewise-constant affine representatives. The interface field includes its positive-y quadratic fourth correction for either extreme marking and either direction of sign reversal. Otherwise propagate the common sign. Because the balanced endpoint banks are exact reflections, reversing the longitudinal frame merely reflects the bank and its shear sign without changing the lower-wall marking.

The original drawing's grid scale may be chosen S0=60T0 and A/B locations S0/3,2S0/3 as in the preceding theorem. Distinct core neighborhoods, nonincident tubes and the interface neighborhoods then have enormous constant separation. All selected support candidate comparisons remain within these assigned local fields; regular exterior sources outside the affected neighborhoods use the primary directional disjointness property independent of lower-order fields. Define the fields arbitrarily at unused positions in the far background.

For a sufficiently small positive rational epsilon, move every original label p once to

    p + epsilon³ W1(p) + epsilon⁴ W2(p) + epsilon⁵ W3(p).

The first key is the original squared distance, the next three are the linear dot corrections at the respective scales, and all quadratic interactions start at epsilon^6. This realizes every required weak comparison: all strict key signs hold, and all still-tied candidates were already granted to the dual rows. A final sufficiently tiny generic rational perturbation then makes every unordered pair distance distinct without enlarging any of the checked candidate supersets. All originally strict distance comparisons hold too. The construction depends only on the nominal drawing and type/axis fields, not on w,h or any proposed feasible graph.

The preceding global fractional proof gives the detailed separation argument for every ordinary/core/patch/exterior column. It applies here unchanged except for the three allowed port capacities (H) inside H. The new core replay verifies all boundary contributions under the actual W1/W2/W3 fields; all loaded edge coordinate spans are <=850, core supports stay within maxnorm 1300, and the exterior regular neighbor proofs are checked in those local neighborhoods. Different patches cannot share a local column across their separated supports. In a middle stretch, uniform-bank and interpolation comparisons use the verified endpoint banks; a sign-interface neighborhood uses its explicit endpoint interface check. Exterior regular sources contribute at most 1/2 per incident edge, with the other half reserved by the band rows. Thus on this common P' every global choice of the required w,h states admits the summed row family with caps at most one except exactly (H) at vertex ports.

As in the preceding theorem all fields at nominal sampled coordinates are rational with absolute-constant denominators and polynomial magnitude in the stock size. One may choose epsilon inverse polynomial and the final generic perturbation on a sufficiently fine polynomial rational grid, then clear the common denominators. This gives the asserted logarithmic-bit integer-coordinate version. The constants can be enormous; the assertion is a finite geometric existence result, not an optimized drawing-size construction.

## 3. Objective of the conditional global row family

Let w_e in {0,1} be a choice for every wire, and let every vertex select a unit state h_v from its thirteen allowed states relative to its three incident w_e values. The marking pattern along each wire is thereby fixed. Intermediate blocks have even formal length 2c_X, so either alternating marking allocates exactly c_X total there. Their two exterior ordinary marks are opposite, because their first and last formal positions have opposite parity. This is precisely why the intermediate A/B/C extreme certificates require p=(0,1) or (1,0). Every ordinary straight stretch has constant p in its common physical tooth-side frame.

Use the usual original mandatory source allocations: half at each end of a reciprocal nearest edge, all on the source which was nearest to the other label otherwise; their sum is M. The new local supports reproduce these *allocations as row objective*; no assumption is made that old mandatory edges remain mandatory or bought in P'. For an unchanged regular source, the axial rows contribute exactly its old mandatory allocation. The T banks allocate (2,3/2+p,2,3/2,2-p), matching old mandatory base (2,3/2,2,3/2,1) plus the two ordinary marks. A four-complete-period interface has the same total 36. Every new local core objective equals its original mandatory plus base plus ordinary marks within its enlarged source set. The source partition is exactly as in A2-global-same-count-fractional and avoids double counting any half-period at a reflected core cut.

A wire of odd formal length 2k_e+1 contributes k_e+w_e selected formal positions. Every vertex core contributes base 23. Hence the sum of all conditional row weights is

    Omega(w,h)=M+23n+sum_e (k_e+w_e).                  (7)

By the original definition B0=M+23n+sum_e(k_e+1). No row objective changes with the choice of h within a fixed w state. By the geometric verification just given, every non-port column obeys cap 1, and each vertex port (v,e) has cap h_(v,e)+w_e.

## 4. The integer lower bound by port correction

Take any feasible undirected integral navigation graph on the new distinct-distance stock, with selected-edge indicators x_l in {0,1}. For each original vertex port let d_(v,e) be the selected-edge bit of that actual labelled pair, irrespective of whether it is still mandatory. Choose arbitrary allowed w,h for now and sum the weighted row inequalities from Section 3. Since every actual row is met, if L_l denotes the actual weighted load of its selected-support row family on column l,

    sum_l L_l x_l >= Omega(w,h).

For a nonport L_l<=1; for a vertex port use (H). With nonnegative edge indicators this proves

    sum_l x_l >= Omega(w,h)
               + sum_(v,e) (1-h_(v,e)-w_e) d_(v,e).    (8)

In particular the potentially overloaded port contributes its negative correction only if that actual edge is paid. A spare port capacity contributes a positive correction when its actual bit is one. This is why the new geometry need not preserve old nearest-neighbor mandatory edges individually.

For a wire e=uv write a=d_(u,e), b=d_(v,e). Choose w_e=1 when a+b<=1 and w_e=0 when a+b=2. Then

    w_e+(1-w_e)(a+b)=max(1,a+b)
                   =1+(a+b-1)_+.

At a vertex with any unselected port, choose h at such a port. That wire has w=1, so this is one of the twelve certified nonzero-w states. At a vertex whose three ports are all selected, choose any h with a w=1 port if one exists, and otherwise the certified h_0 for w=(0,0,0). In every case this gives the actual minimum port bit as sum_e h_(v,e) d_(v,e), using only the thirteen allowed H states.

Let U be the vertices all three of whose actual port bits are one. In (8) these choices yield

    sum_l x_l >= B0-|U|+sum_e (a+b-1)_+
               >= B0-|U|+|E(G[U])|
               >= B0-alpha(G).                         (9)

The middle inequality uses that both endpoint ports are selected on every drawing edge internal to U. For the last inequality, delete one endpoint per edge in G[U], obtaining an independent set of size at least |U|-|E(G[U])|. All choices of the row family here depend on the bits of the *given* feasible graph solely to prove its lower bound; this does not alter the fixed P' or assert a method to find such a graph.

The old optimum integral graph from main stays feasible on the perturbed stock because all originally strict improvements persist. Its price is B0-alpha(G). Together with (9) this proves the integer equality in (T).

## 5. Fractional equality on the same physical field via exact averaging

One must not apply the integer bit-dependent correction directly to a fractional optimum. Instead average the conditional row families so that even the vertex-port capacities average to one.

Choose each w_e independently with probability 2/3 of being one. At a vertex its three incident wires are distinct, so the w vector distribution assigns probability 2^|w|/27 to each 0/1 vector. In a nonzero w state initially choose h uniformly among its ones. For the all-zero w state choose h_0. Now make exactly two conditional probability adjustments:

- in w=(1,1,0), transfer probability 1/12 of h from index 0 to index 1 (so those probabilities are 5/12,7/12);
- in w=(1,0,1), transfer probability 1/12 from index 0 to index 2.

All selected states are among the thirteen physically certified ones. By symmetry, using a uniform h on the all-zero state would have given each index marginal 1/3. Replacing it by h_0 gives index 0 extra 2/81 and each other index shortage 1/81. Each specified two-one state has probability 4/27, and its transfer multiplies to (4/27)/12=1/81, correcting the marginals exactly. Consequently

    E[h_(v,e)]=1/3,     E[w_e]=2/3,
    E[h_(v,e)+w_e]=1.

This is a finite convex-average argument on already verified row supports, not a random search. Averaging column loads gives at most one even on the vertex ports, and (7) has expected objective

    M+23n+sum_e(k_e+2/3)=B0-|E|/3=B0-n/2.

The averaged nonnegative row family is therefore a valid fractional lower certificate on the same P'. The old optimum fractional cover is still feasible by preservation of all original strict comparisons, at price B0-n/2. This proves the second equality in (T).

## 6. Proof ledger and independent accounting control

- Main source model, old feasible covers and original prices: \`paper/geometric-transversals/chapters/19-hardness.tex\`, sections "An integer construction and its local inequalities" and original integer/fractional theorem.
- Same-count physical interpolation and finite locality: A2-global-same-count-fractional, with its 24 interpolation checks across both affine representatives and its analytic uniform error bound.
- Extreme ordinary period and all same-marking sign reversals: A2-extreme-marking-straight-interface, eight endpoint banks and eight actual interface cases, all objective 36.
- Marking-independent physical core atlas: A2-same-count-integer-core-atlas, sixteen named data files and an independent exact replay of all 38 cases (including the precise H port capacity exceptions).
- The companion pure BigInt accounting replay checks all eight conditional probability rows, the exact h and w marginals, and the 64 possible pairs of local three-port-bit shore patterns for the integer choice rule. Every min-port selection uses one of the thirteen available H states, and every wire correction is exactly max(1,a+b).

The local evidence and the single simultaneous geometric field thus preserve both original prices at the same site count. This closes the previously separate original same-count integer-price question for the sufficiently spaced stock family as well as the fractional-price question. The proof neither adds port sites nor relies on a new nominal mandatory-edge structure after tie-breaking.
