# Actual feasible fractional-region zero-owner activation: target-free legal parity near word, exact cut expression, boundary bound, and half-component mixed backend

Frozen 2026-12-28. C3 with root. Pure theorem plus root's independently run fixed prior half-point diagnostic (reported separately; C3 does no raw rerun). The method starts from any actual feasible affine BOX point, not a known exact target or a Hamming-near seed. Boundary-dependent upper bounds only, with explicit strict negative raw diagnostic.

## 1. Actual feasible fractional spectrum and degree identities

Let A be the actual square cubic incidence matrix, x in [0,1]^N a real feasible affine point Ax=1, and N divisible by three. Define actual material sets

    I1={i:x_i=1}, I0={i:x_i=0}, F={i:0<x_i<1}.

Every original physical row has one of these forms:
* An integer row contains one I1 material and two I0 materials.
* A row R2 touching exactly two F materials contains those two fractional entries summing to one, and exactly one I0 material.
* A row R3 touches three fractional materials whose sum is one.

No row can touch exactly one fractional coordinate, since the other entries are integer and the row sum is integer; no row can contain a selected integral-one and a positive fractional entry. Let r2,r3 be the actual numbers of the last two row types. Row counts and material degree give

    W_F=sum_{i in F} x_i = N/3-|I1| = (r2+r3)/3,

a nonnegative integer. The last equality holds because every row touching F has total fractional value exactly one, and each actual fractional material appears in precisely three rows.

Call the single zero material in an R2 row its zero owner. For each actual i in I0 let d_i be its number of R2 incidences, 0<=d_i<=3. The other 3-d_i incidences of i are integer rows (R3 contains no zero). Let Z_F={i in I0:d_i>0}; then sum_{i in Z_F} d_i=r2. The mixed-boundary incidence count is

    b=sum_{i in Z_F}(3-d_i) =3|Z_F|-r2.

It counts precisely all actual integer-row incidences of zero owners that also touch a fractional row. No target labels or hidden source variables are needed to compute any of these data.

## 2. Whole-region activation and exact native parity formula

Set every F material to zero and keep all original I1 bits one. Choose a set S of I0 zero materials to activate to one, leaving all others zero. Require |S|<=W_F; this is exactly the necessary and sufficient weight legality for this candidate since its actual weight becomes |I1|+|S|<=N/3.

Each R2 row then has count one precisely when its zero owner is in S, and count zero otherwise. Every R3 row has count zero. Thus their actual parity-bad row count is

    m(S)=r2+r3-sum_{i in S} d_i.

The integer rows, before activation, have one selected I1 owner and two distinct zero endpoints. Form the actual zero-pair multigraph G_Z on I0 by putting one edge for EACH such integer row between its two zero endpoints. Multiple rows giving the same pair are counted with their actual multiplicity. The actual degree of zero vertex i in G_Z is 3-d_i. With the I1 owner kept selected, this original row has final count one plus the number of its activated zero endpoints. Its parity is bad exactly when that number is one, i.e. when its G_Z edge crosses S. An edge with BOTH zero endpoints activated gives count three, not a native parity-bad row. Consequently the EXACT native parity-residual objective of this activation chart is

    D(S)=m(S)+cut_{G_Z}(S).                                 (1)

This is not asserted to equal the number of rows having count other than one: count-three integer rows differ between that other objective and parity. All conclusions below concern the actual native legal weight and parity defect. The cut size is at most the sum of degrees of activated vertices, so

    cut_{G_Z}(S)<=sum_{i in S}(3-d_i)
                =3|S|-sum_{i in S} d_i <= m(S).

Therefore any legal activation has the verified upper bound D(S)<=2m(S). In the exact-weight case |S|=W_F, equality holds in the degree-sum versus m expression, and the more precise identity is

    D(S)=2m(S)-2 |E(G_Z[S])|,                              (2)

where internal edges count actual multiplicity. Indeed cut = sum selected degrees minus twice internal edges. This gives an exact polynomial-evaluable objective of any activation subset, and can exploit an internal-edge bonus if available.

Minimizing (1) under an exact cardinality constraint is a cut plus linear cost (ordinary submodular function with a cardinality constraint). The unconstrained cut problem has the usual mincut backend; a generic exact-cardinality cut optimizer is NOT assumed. One may use measured width, exhaustive, or other verified restricted optimizers if available. The following top-degree selector is unconditional polynomial and requires no such solver.

Choose S as the min(W_F,|Z_F|) zero owners with largest d_i (arbitrary deterministic tie rule). If enough positive-degree owners exist this uses exact weight; otherwise it is underweight and still legal. It maximizes fractional-row coverage at that allowed owner count among all zero subsets; the cut term may be improved separately by physical verification.

## 3. Explicit general boundary bound and special half point

Since |Z_F|=(r2+b)/3 and W_F=(r2+r3)/3 are integers, their difference

    e=|Z_F|-W_F=(b-r3)/3

is an integer, possibly negative.

Case b>=r3: e>=0, enough positive-degree owners exist. The top-degree selection omits the e smallest degrees among Z_F. Every pure fractional owner with d_i=3 has deficit zero; every mixed owner in Z_F has d_i=1 or2 and deficit 2 or1. If h is the number of mixed owners, b<=2h, so e<=b/3<=2h/3<=h. Thus the e omitted owners can all be chosen mixed, with degree at most 2. The selected word has exactly W=N/3, misses at most

    m(S)=r3+sum_{omitted i} d_i <= r3+2e
        = (2b+r3)/3

fractional rows, and by (1) its verified legal parity defect satisfies

    D <= (4b+2r3)/3.                                      (3)

This is an upper bound, not an assertion that every omitted owner has degree2 or that the cut term always equals m.

Case b<r3: fewer positive-degree owners exist than available weight slots, so activate all of Z_F and leave the word underweight by (r3-b)/3. This is permitted by native legality. All R2 rows are satisfied, so m=r3. Integer-row bad cut at most b, hence

    D <= r3+b.                                           (4)

If an exact weight N/3 were required instead of the native inequality, arbitrary extra activations of zero-degree owners could fill if enough exist, but the sharper (4) is explicitly for the legal underweight convention. We make no such extra claim.

In the special half-integral affine case, F bits all equal1/2 and no R3 row can sum1, so r3=0. Let H be the true fractional multigraph with vertex set F and one edge per actual R2 row between its two distinct half materials, labeled by its zero owner. Every half material has degree three in H. Consequently

    r=r2=3|F|/2,  W_F=|F|/2 integer.

Here b is divisible by3 automatically, because |Z_F|-|F|/2=b/3. The selector activates exactly |F|/2 highest-degree zero owners, omits e=b/3 smallest (all mixed if e>0), and achieves

    m<=2e=2b/3,
    D<=2m<=4b/3,  W=N/3.                                  (5)

If b=0, all fractional-owner zero materials have d_i=3 and no integer-row incidences; activating all of them exactly satisfies every fractional row while preserving all integer rows, so this target-free word is genuinely exact. More generally a small mixed boundary b gives a useful near word even when the fractional graph H is nonbipartite and its direct opposite-half-coloring problem has no exact solution. The result is measured from the supplied affine point only; no hypothesis of a global nearby target.

## 4. Half regions and mixed choice of balanced cut versus activation

For a half-integral point, divide H into its connected components. Because H is cubic as an actual multigraph with no loops (row endpoints distinct), each component has an even number of vertices by degree sum. Couple these components if they share a zero owner (one actual z may own edges in different H components), taking transitive closure. Call the resulting unions of half components activation regions. Each zero owner with d_F>0 has all its fractional edges in a single region, and the region's half-material count is even. Shared owner coupling is essential to prevent assigning contradictory bits to the same actual zero material.

For each region R let F_R be its actual half coordinates, r_R=3|F_R|/2 its actual half rows, and Z_R all their zero owners. Two choices can be evaluated independently to give conservative additive near bounds:

(A) Keep all the region's zero owners zero, and assign exactly |F_R|/2 of its half materials one. Each of its half rows is parity bad exactly when its two now-binary endpoints coincide, so the exact regional cost d_cut is the number of uncut actual H_R edges. One can find a simple deterministic balanced-cut upper bound without a hard MaxCut oracle: pair the even half vertices arbitrarily, assign opposite bits within each pair by independent fair choices, so any graph edge within a pair is cut and every edge between distinct pairs has uncut probability one-half. Conditional expectation derandomizes at the same exact balance. Choosing an actual graph matching for some of the pairs improves this baseline by cutting those actual matched edges certainly; any stronger measured balanced cut can also be used.

(B) Set all F_R coordinates zero and activate the |F_R|/2 zero owners in Z_R having highest degree within the region (the actual whole d_F degree, since their owner has no half edges outside). This is the local exact-weight version of Section 3, with missed half rows m_R. Its own physical half rows contribute m_R and its activated zero owners have exactly

    sum_{selected region z}(3-d_F(z))=m_R

integer-row incidences in total. Thus its contribution to a safe global integer-row cut upper bound is at most m_R, giving regional upper cost 2m_R.

Choose, per region, option A or B with the better measured upper bound d_cut versus 2m_R. The activated zero-owner sets of different regions are disjoint by construction, and every chosen option has exactly the original half-weight of its region. All original I1 remain one and original other I0 zero. The final assembled physical word therefore has weight exactly N/3. Its fractional-row parity counts add over the regions. Integer-row parity cut events can couple distinct regions via their zero endpoints, but any parity-bad integer row has exactly one activated zero incidence; charging all activated integer incidences across the chosen regions is an upper bound regardless of such coupling. Consequently

    D_native <= sum_regions min(d_cut(R), 2m_R),

using these actual independently verified regional bounds. Direct true physical evaluation may be lower by the cut cancellation (2). This is a polynomial target-free activation/partition rule with measured boundary advantages; it is not a generic approximation of arbitrary balanced MaxCut or cardinality-constrained cut, and no small-boundary assumption is automatic.

For a general fractional point with R3 rows, whole activation (3)-(4) is valid; independent per-region exact weight may be non-integer because individual fractional component sums are row count/3, so the above independently balanced decomposition is ASSERTED ONLY in the half-integral case where every cubic H component has even size. No unjustified regional rounding of general fractional totals.

## 5. Actual negative diagnostic and method limit

Root independently reran the 16 fixed quotient half-point Gaussian LP probes on the archived actual N40320 stock, with exact physical expansion/backfill and original verification, and measured this particular whole-half top-degree selector. Reported mixed boundary incidences b ranged 372-528 in quotient counts; omitted/missed m equalled b/3 on each (124-176), and no selected internal zero-graph edges occurred, so native parity formula D=2m on the quotient was exact. At physical width24 this gives legal W13440 and raw D5952-8448. Best reported seed1301 D5952, considerably WORSE than the half-graph balanced MaxCut diagnostic best D1680 and the preexisting D72 true near stock result. This is an honest negative control: no new near record, no assertion of small mixed boundary or superior generic activation. The raw stock is an exact-NO example, not certified fixed-gap NO, and these near defect values are not fixed-gap decisions. Root's exact code/result is archived separately; this note uses only root's reported verified diagnostics, no additional raw run by C3.

This method may be useful when a fractional affine solution has large half regions but small mixed zero-owner boundary, including nonbipartite H where direct opposite-bit coloring cannot work. It can be much worse when the boundary is large, as the actual probe shows. The previous deterministic energy-to-legal rounding and measured Gaussian/frame acquisition backends provide independent comparison; one may simply physically verify all candidate words and take the least actual D obtained. No assumption that an exact target exists is needed for the upper bound, but no claim of a globally good seed or generic small boundary or NP/QP/BPP promise decision is made.
