# Stochastic overcomplete transport succeeds for x,y,x+y on the square: renewal slots and near-perfect random hypergraph matching

## Theorem (proved restricted stochastic case)

Let Omega=[0,1]^2, L1(x,y)=x, L2(x,y)=y, L3(x,y)=x+y. Put c_*=(15^(1/5) Gamma(6/5))^(-1) and define the desired scalar renewal rates

    r1(s)=r2(s)=1 on [0,1],
    r3(s)=s on [0,1], 2-s on [1,2].

The third is the triangular marginal density of uniform plane area on the square. For each group i independently take the Poisson process of open intervals of physical start s and length ell>0 with intensity

    (4/3) h^(-5) w_i(s) ell³ ds d ell,
    w_i(s)=(r_i(s)/c_*)^5,

where h->0, and consider only its intervals wholly contained in its scalar projection domain [0,1] or [0,2]. A physical selected point in the square simultaneously serves any interval containing its appropriate index (all intervals unmarked). Let C_h be the exact minimum number of selected points hitting all three families. Then

    h C_h -> 1 in probability,
    E[(h C_h)^u] -> 1 for every fixed u>0.                   (1)

Thus the continuum marginal transport lower is EXACT in this genuinely overcomplete stochastic example, unlike the deterministic phase-lock example B in c4_full_rank_transport_phase_conjecture_final. The transport LP here has optimum 1, achieved by unit uniform area on the square; each coordinate marginal mass itself is 1. The theorem is not a claim for arbitrary k>d projections, arbitrary profiles, marked cells, or physical C4 nonlinear conic shape maps.

Proof mechanism: after independently randomized LOCAL block cuts (not just one global phase), choose true optimal scalar greedy hit slots of positive flexibility. Truncate a negligible slot fraction and endpoint tails. A weighted hypergraph of actual compatible triplets has ALL weighted degrees near one with high probability, by conditional superblock bounded differences, and pair-codegrees O(h). Independent edge sparsification and Pippenger near-regular hypergraph matching give shared points for almost every retained slot. The construction avoids deterministic phase locking explicitly.

## 1. Local greedy interval slots and the exact one-coordinate limit

For one finite family of open intervals in a block, earliest-right-end greedy is optimal ordinary hitting. At a step choose minimum remaining right endpoint b, collect all remaining intervals whose start is <b, and let a be the maximum of their starts. Every remaining interval has end>=b, so every point of the nonempty open slot (a,b) hits every collected interval. Choosing any such point and deleting all collected intervals is the usual optimal greedy step: the interval ending at b requires one point, which can be moved arbitrarily near b on its left to also serve every collected interval without losing future coverage; equivalently greedy gives both a disjoint packing witness and cover of the same size. Subsequent remaining intervals have starts>=b, hence the successive STORED SLOTS (a,b) are disjoint, lie in the scalar block, and any arbitrary choice of one point in each slot covers its assigned intervals. A finite continuous Poisson block has no endpoint coincidences a.s., though the greedy argument uses strict start<b and works generally.

For the homogeneous scaled process intensity (4/3)w ell³ dv d ell on a fixed scalar block of length B, write N_B(w) for this slot count, exactly the ordinary minimum hitting number. The previous renewal theorem and weighted-pressure finite-block bound give

    r(w)-1/B <= E N_B(w)/B <= r(w),
    r(w)=c_* w^(1/5).                                       (2)

Indeed the one-color case has exact limiting pressure r(w), and a cut needs just one point. It holds including w=0. In the present inhomogeneous processes the previously proved one-coordinate weighted marked pressure theorem (just one color, weights 1) yields h times the global minimum of each separate group -> integral r_i=1, with all positive moments. In particular this supplies the lower h C_h>=h tau_1->1. It also gives bounded moments for h C_h via the trivial separate-cover upper, to be used at the end. We prove the simultaneous upper.

We will keep actual flexible slots of length >=delta h, for fixed delta>0 chosen small. For any FIXED scaled block length B and upper intensity w_max, the expected number of greedy slots with scaled length <delta tends to zero uniformly even over varying local intensity bounded by w_max. To prove it use a dominating homogeneous Poisson process of parameter w_max on the contained-block interval region. It has finite number N_max of intervals with finite mean. Any thinned process is one of finitely many subconfigurations of this realization. All their nonempty finite greedy slots have positive lengths; the minimum across every subconfiguration and slot is strictly positive almost surely (when no slots, set minimum infinity). Thus the number of small slots in ANY subconfiguration is bounded by N_max times the indicator that this minimum is <delta; expectation tends to zero by dominated convergence. Denote this uniform expected bound by b_B(delta)->0. This argument does not presume a uniform lower intensity or any lower tail rate for individual slot widths.

## 2. Independent LOCAL random phases, discarded slots and cut costs

Choose fixed constants 0<eta<1/4, B>1, 0<delta<1, and T>4B. Later we choose these in a specific order depending on a desired error, and only AFTER fixing them take h->0. The third group will retain only full microblocks wholly in the central index interval Z_eta=[eta,2-eta]. Its omitted tails have local renewal mass integral=eta².

In each scalar domain (length 1,1,2), partition into deterministic superblocks of length T h plus a shorter final remainder. For each full superblock, independently of all other superblocks and all interval processes, draw a uniform U in [0,B h). Starting at its left endpoint+U, partition into full blocks of length B h wholly contained in this superblock, and the at most two partial edge blocks of lengths <B h. In each full B h block, take the exact scalar greedy slots of intervals wholly contained in that block. In groups 1,2 keep every slot of length >=delta h; in group 3 keep these only when their whole full B h block lies in Z_eta. For each removed small slot, and for all slots of a full block discarded due to a third-group tail/contact with the truncation boundary, cover its assigned intervals separately by one scalar hit from this actual slot. Cover partial edge block contained intervals separately (one point per interval suffices); cover all interval demands of the final remainder separately in the same way. Add a scalar hit at EVERY microblock and superblock cut. Every interval not wholly contained in a final partition block crosses some cut strictly in its interior, hence is now covered by such a cut hit. This argument includes both long and short intervals; if ending or starting exactly at a cut and not straddling any other cut, the interval lies inside one block instead. Every individual hit can be physically realized by a point in the square with that one coordinate (true for the whole of all three projection domains).

Important independence: a superblock's retained-slot record depends ONLY on its independent random offset and the Poisson restriction to intervals wholly contained in that superblock. These regions of the interval parameter space are disjoint across superblocks, so all these records are independent across superblocks within one group and across the three independently sampled groups. Intervals crossing superblock boundaries are excluded from the field construction and handled by cut hits. This is why the phase randomness below is local and independent over macroscopic fibers; using only one random global offset per entire scalar line would not suffice.

Let N count retained slots across the three groups. For fixed B,T,delta,eta,

    h N <= 3+o_P(1)                                        (3)

as h->0. To see this, consider even the total greedy slot count before discarding, on all full B h blocks, in each group. Condition on shifts. In scaled coordinates the input intensity on any such block differs from the homogeneous profile w_i(s0) at its left endpoint by at most modulus omega_w(B h), uniformly in its location. Coupling by common Poisson min-intensity plus extra intervals shows the expected differing interval count is O(B⁵ omega_w(B h))=o_h(1) at fixed B, since the contained-block region has fixed scaled intensity volume. Adding/removing one interval changes ordinary minimum hitting count by at most 1. By (2) expected local count is thus <=B r_i(s0)+o_h(1) uniformly. Since the r_i are continuous bounded (indeed piecewise linear), multiply by h and sum conditional expectations: the disjoint full blocks occupy at most the entire scalar domain, and the Riemann approximation gives upper <=integral r_i+o_h(1)=1+o_h(1), even conditional on any shifts. Each superblock's total full-block count is bounded by its count of all Poisson intervals wholly contained in that superblock, with uniformly bounded second moment for fixed T (scaled intensity volume O(T⁵)). Records are independent across superblocks, so normalized total variance O_T(h) tends to zero for the unconditional counts (the shifts are part of the independent record). Thus each group's h-scaled count has upper 1+o_P(1); discarding only decreases it. This proves (3).

The normalized cost E_sep of all separately covered requests and cut points above admits the following bound in probability:

    h E_sep <= 4/B + O(1/T + B⁵/T)
                    + (4/B) b_B(delta) + eta² + o_P(1),     (4)

where fixed constants may depend on the fixed uniform maximum w_i. Details:

* Total scalar domain length is 4. The number of full-block boundaries is at most 4/(B h) plus O(number superblocks); each cut is one scalar hit, so 4/B+O(1/T)+o(1) normalized. Extra superblock cuts are covered by the same O(1/T).
* Each partial edge block has length <=B h and expected interval count O(B⁵); there are two per full superblock, hence normalized expected count O(B⁵/T). The final superblock remainder at most T h costs O_T(1) expected unscaled, negligible. The per-superblock count second moments bounded for fixed T give the same upper in probability up to o_P(1), by independent record sums.
* Discarded small slots in full blocks have uniform expectation <=b_B(delta) from §1; summing and normalizing gives <=4 b_B(delta)/B+o(1). Again per-superblock second-moment bound gives concentration.
* Third-group full B h blocks not wholly inside Z_eta are contained in the slightly enlarged endpoint tails [0,eta+B h] and [2-eta-B h,2]. Their total expected optimal slot count, normalized, is <=the integral of r3 over these tails+o_h(1), by the same fixed-block approximation above (uniform for all s including zero endpoint intensities). This tends to eta², and independent superblocks give the corresponding in-probability bound. Overlaps among the two discard categories only help.

All separately hit points can be chosen without reference to future matching, and counting them separately never understates the required cost. The finite parameters are chosen to make (4) as small as desired, not optimized quantitatively.

## 3. Random slot fields: uniform means off short deterministic boundary layers

Define each retained physical slot vertex V to be its open interval I_V, and define the scalar field

    F_i(s) = sum_(V retained in group i) (h/|I_V|) 1_{s in I_V}.

Because slots are disjoint within each scalar group and their widths are >=delta h,

    0<=F_i<=1/delta.                                        (5)

There are at most total domain length/(delta h)=4/(delta h) retained vertices across all groups, deterministically. Also F3 vanishes outside Z_eta. Each F_i restricted to one superblock is a function of just that superblock's independent record; changing the entire record changes F_i only on that physical superblock, length T h.

Let D_i denote the deterministic short bad set consisting of a B h layer near either boundary of every full superblock and the whole final remainder. For group 3 additionally include the B h neighborhoods of the two truncation endpoints eta,2-eta. For any scalar real interval K within the domain,

    |K intersect D_i| <= C (B/T) |K| + C T h,                (6)

with an absolute constant for this fixed collection of domains. This follows by counting whole superblocks meeting K (at most |K|/(T h)+2), whose boundary layers each have total length <=2B h, plus the final remainder and the finitely many tail-boundary layers. We do not include the whole tails in D3; the group-3 mean estimate is used only on Z_eta. These bad sets are not random phase locations; their measure bound is deterministic.

For s outside D_i in its domain (and in Z_eta for i=3), the full B h block containing s EXISTS for every random offset, and is eligible for keeping slots (for i=3 it lies wholly in Z_eta, since s is at distance >B h from both truncation endpoints). Its relative position within the full block is uniform on [0,B h) as the LOCAL U varies. In scaled coordinates, couple that block's process with the homogeneous parameter w_i(s) as above, uniformly over offsets; probability of any difference is O(B⁵ omega_w(B h))=o_h(1). Because the slot field is bounded by 1/delta, this gives uniform o_h(1) error in its expected value at fixed parameters, for all such s. In the homogeneous coupled block the greedy field, averaged over uniform relative position, has expectation

    (1/B) E N_B^kept(w_i(s)),

where N_B^kept is number of greedy slots with width >=delta in that scaled block: each kept slot's normalized inverse width integrates to 1, and PPP translation invariance ensures its relative-block process has the same law for every block origin. Combining (2) with the uniform discard estimate proves

    r_i(s) - 1/B - b_B(delta)/B - o_h(1)
         <= E F_i(s) <= r_i(s)+o_h(1)                        (7)

uniformly off D_i (in Z_eta for i=3). No periodic global phase remains in this mean formula. On D_i only the bounded field (5) is needed.

Since r1=r2=1, and r3>=eta on Z_eta, we can make the good-region RELATIVE errors in (7) at most any fixed xi>0 by taking B sufficiently large relative to 1/(xi eta), then delta sufficiently small, then h small. Notice that near third-group tails r3 would vanish; we deliberately excluded them to have this uniform relative estimate on all retained group-3 slots.

## 4. A weighted hypergraph of genuine compatible triplets

Make a 3-partite 3-uniform hypergraph with one vertex for each retained slot, the groups defining the parts. For I,J,K respectively slots of groups 1,2,3, put its weight

    W(I,J,K) = h^(-1) integral_0^1 integral_0^1
       1_{x in I, y in J, x+y in K}
       (h/|I|)(h/|J|)(h/|K|) / r3(x+y)  dx dy.             (8)

If the integral is zero omit the edge. Since every K lies within Z_eta, the denominator is >=eta on the integrand support and no zero division occurs (interpret inverse ratio zero outside Z_eta). Every positive-weight edge is a GENUINE simultaneous compatibility: a positive-area set of (x,y) lies in the three strict open slots, so one such physical point hits all intervals assigned to those slots. No near-equality substitute of x+y is used.

### 4a. Conditional expected weighted degrees are uniformly near one

The weighted degree of an I vertex of group 1 is, by summing other slots exactly,

    d_W(I) = (1/|I|) integral_(x in I) integral_0^1
        F_2(y) F_3(x+y) / r3(x+y) dy dx,                    (9)

with inverse ratio zero outside the central interval. The group-2 formula is symmetric. Condition on the entire slot process of group 1, so I is fixed, while the other two independent group processes remain independent. Hence the conditional expected inner integrand in (9) is the product of their mean fields divided by r3.

For any x in [0,1], the set of y in [0,1] with x+y in Z_eta has length at least 1-2eta and at most 1. Inside it remove y in D2 or x+y in D3. By (6) the removed measure is at most C B/T+C T h, uniformly for ALL x, not just most x phases. On the remaining region the product of relative means from (7) lies between (1-xi)^2 and (1+xi)^2. On the removed region the nonnegative product is bounded by 1/(delta² eta). Thus the conditional expected inner integral, and consequently the degree average in (9), lies between

    (1-xi)^2 (1-2eta-C B/T-C T h)
and
    (1+xi)^2 + (C B/T+C T h)/(delta² eta).                   (10)

This is uniform in every possible realized I.

For a group-3 vertex K use the change s=x+y (Jacobian 1). Its degree is exactly

    d_W(K) = (1/|K|) integral_(s in K)
       [1/r3(s)] integral_(max(0,s-1))^min(1,s)
                       F_1(x) F_2(s-x) dx ds.              (11)

Here the fiber integration interval has length EXACTLY r3(s)>=eta for every s in the retained K, by the central truncation. Remove x in D1 or s-x in D2. Bound (6) on this actual fiber interval gives removed length <=C (B/T) r3(s)+C T h, uniformly in s. The conditional expectation after fixing group 3 is again a product of the other two independent mean fields. On the good part both are within 1±xi, and on the bad part their product is between 0 and 1/delta². Thus each normalized mean in the outer integral of (11) lies between

    (1-xi)^2 (1-C B/T-C T h/eta)
and
    (1+xi)^2 + (C B/T+C T h/eta)/delta².                     (12)

This handles ALL possible retained z slots, even those immediately adjacent to tail truncation or phase boundary; no assumption about their own phase is required when conditioning independently on them. Their entire width lies in Z_eta, needed for the uniform positive fiber length. The only bad layers in these estimates are of the OTHER two coordinate fields.

Equations (10)-(12) imply that the conditional expected weighted degree for every potential retained vertex is between 1-tau and 1+tau, for any prescribed small tau>0, by taking eta and xi sufficiently small, B sufficiently large for (7), then delta sufficiently small, T sufficiently large relative to B/(delta² eta), and finally h sufficiently small. The parameter order also allows (4) to be arbitrarily small: eta controls eta², B controls 4/B, delta controls b_B(delta), and T controls partial block cost B⁵/T. All are fixed constants when h->0.

### 4b. Uniform exponential concentration, not merely average regularity

Fix one vertex I after conditioning on its entire own-group record. The random weighted degree (9) is a bounded-differences function of the independent superblock records of groups 2 and 3. Changing one other record changes its F only on a scalar interval of length <=T h, and the magnitude change is <=1/delta. At each fixed outer coordinate x, the affected inner y subset has length at most T h, whether the altered field is y itself or x+y. The other field and inverse r3 are bounded by 1/delta,1/eta. Thus the change in the inner integral is <=T h/(delta² eta); averaging over I has the SAME bound, with no dependence on I's length. The number of independent records over the two other groups is O(1/(T h)+1). Hence the sum of squares of bounded-difference constants is O(h) at fixed T,delta,eta. The group-2 case identical.

For a K vertex formula (11), changing a record in either of groups 1,2 changes x integrand only on length <=T h, with product magnitude difference <=1/delta² and normalized fiber factor <=1/eta. The SAME bound and number of records apply. Again the averaging over K does not worsen it, and the conditional own-group fixation does not affect other two groups' independent record distribution.

McDiarmid's bounded differences inequality now gives, uniformly over any such fixed vertex after own-group conditioning,

    Pr(|d_W(V)-E(d_W(V)|own group)| > tau | own group)
         <= 2 exp(-c/h),

with c>0 depending on fixed parameters and tau. Union bound over the deterministically at most 4/(delta h) possible retained vertices (condition group by group, then integrate) shows with probability tending to one, ALL weighted degrees simultaneously lie in 1±2tau. This is a rigorous local concentration result: it explicitly uses independence of different LOCAL superblock records including their random phase offsets, not independence of individual hit slots inside a block or independence conditional on a global common phase.

### 4c. Weighted pair-codegree bound

Within a part pair-codegree is zero. For fixed I,J of groups 1,2, sum (8) over all K, replacing the third normalized slot factors by F3/r3 bounded by 1/(delta eta). The remaining rectangle area <=|I||J| cancels those denominators, giving

    sum_K W(I,J,K) <= h/(delta eta).

For I,K of groups 1,3, change variables (x,y)->(x,s=x+y), determinant absolute 1. Sum over all J, replacing its normalized factors by F2<=1/delta. The physical integration area in x,s coordinates is <=|I||K| (intersecting the square condition only decreases it); inverse r3<=1/eta. The same h/(delta eta) bound follows. Likewise for J,K. In particular every individual edge weight is at most h/(delta eta). This is deterministic and uses actual intersecting strip areas, not a probabilistic count estimate. Pairwise transversality of these three maps is transparent in the determinant-1 changes of variables.

## 5. Random edge sparsification and Pippenger near-perfect matching

We use the classical Pippenger near-regular hypergraph matching theorem: for fixed uniformity 3 and any eps_match>0, some mu>0 ensures that a finite 3-uniform hypergraph with minimum degree >=(1-mu) times its maximum degree, and maximum pair-codegree <mu times its maximum degree, has a matching covering at least (1-eps_match) of all vertices. This is the theorem stated as Theorem 1.1 in Noga Alon and Raphael Yuster, *On a hypergraph matching problem*, primary paper https://web.math.princeton.edu/~nalon/PDFS/ayhyper2.pdf (it attributes the result to Pippenger, strengthening Frankl--Rödl). We rely only on this stated near-regular form with EVERY vertex degree controlled, not an unverified almost-all-degree variant.

Choose tau above sufficiently small relative to this mu, and fix the slot construction parameters as in §4. On its high-probability event of all weighted degrees in 1±2tau, sparsify the weighted hypergraph by including each positive-weight edge independently with probability

    p_e = D W_e,   D=h^(-1/2).

By §4c this is at most h^(1/2)/(delta eta)<1 for sufficiently small h, so valid probabilities. Conditional on the entire realized slot hypergraph, the unweighted degree of vertex V is a sum of independent Bernoulli variables with mean D d_W(V) in (1±2tau)D. Ordinary Chernoff gives probability <=2 exp(-c_tau D) of degree outside (1±3tau)D (or 1±4tau with harmless slack). A union bound over at most 4/(delta h) vertices shows all these degrees simultaneously hold with conditional probability tending to one, uniformly on the weighted regularity event.

For any pair of distinct vertices the unweighted codegree is likewise a sum of independent Bernoulli variables, mean <=D h/(delta eta)=h^(1/2)/(delta eta). For t=ceil(log(1/h)), Chernoff's upper bound (e mean/t)^t shows probability of codegree >=t is at most exp(-c (log(1/h))²) for all sufficiently small h at fixed delta,eta. Union bound over at most (4/(delta h))² ordered pairs proves maximum codegree <=t=o(D) with conditional probability tending to one. Pairs from the same part have zero codegree identically. Thus for sufficiently small tau, h, every degree between (1±4tau)D gives degree ratio >=1-mu (choose tau<mu/20 for example), and max codegree o(D)<mu*(max degree). The theorem applies to the sampled 3-uniform hypergraph, which is simple (one edge per slot triple). If its vertex set is empty there is nothing to match; otherwise the degree event has positive large degrees. This proves existence with overall probability tending to one of a matching hitting at least (1-eps_match) fraction of ALL retained slots. Auxiliary random shifts and edge randomization establish a probability of existence in the original stock law: when their successful outcome exists it is a physical cover for that same realized interval family, so probability of achievable cost over the interval law is at least probability over the joint auxiliary law.

Every matched edge has positive original strip-overlap weight and hence a real square point simultaneously inside its three slots. Choose one such point for each edge; the slot flexibility covers all demands assigned to each. All unmatched vertices can be covered one by one by an actual square point realizing any coordinate in their slot. If N total retained vertices and m matched edges, this uses

    m+(N-3m)=N-2m <= (1/3+2 eps_match/3) N

actual selected points for the retained-slot demands. By (3), normalized h times this count is at most 1+2 eps_match+o_P(1).

## 6. Conclusion, parameter order, and moments

Given any target upper error eps_total>0, first choose eps_match small compared to eps_total. Take mu from the precise Pippenger theorem, tau small compared to mu, eta small enough for both the mean bounds 2eta and the separate tail cost eta², xi small for the remaining degree mean accuracy, B large for the required good-region relative estimate (2)-(7) and 4/B desired separate cut cost. Then delta small enough for b_B(delta)/B to meet (7) and separate discard cost. Then T sufficiently large to suppress BOTH all boundary-layer terms B/(T delta² eta) in degrees and the partial-block cost B⁵/T in (4). These parameters are fixed before making h small. Thus the mean-degree and weighted concentration proofs, independent edge sparsification, and all count concentration statements apply simultaneously with that fixed parameter hierarchy. In particular the right side of (4) can be made <eps_total/2 (apart from o_P(1)), and 2eps_match<eps_total/2. With high probability the constructed physical cover of all intervals, including tail/short slots, partial blocks and all crossing intervals, costs at most (1+eps_total+o_P(1))/h. No discarded set is assumed free: every one has its own separate scalar points or cuts included in (4).

The one-coordinate renewal lower tends to 1, so h C_h->1 in probability. Separate uncolored optimal covers for the whole three coordinate domains give a feasible physical cover of count <=sum_i tau_i (each individual coordinate point can be realized on the square). Their normalized positive moments of all orders are uniformly bounded by the previously proved one-coordinate inhomogeneous pressure theorem. Therefore h C_h has uniformly bounded all higher moments and its convergence in probability implies convergence of every fixed positive moment power as claimed in (1).

This is a rigorous positive result in the first overcomplete rank-two example with independent true Poisson interval processes and the natural uniform-plan triangular third marginal. It uses neither deterministic phase equidistribution nor a lower-dimensional diagonal transport. It does not yet prove the broad stochastic conjecture for arbitrary affine maps/marginal profiles, and in particular does not automatically transfer to correlated real conic shape-index families. The local random block construction and weighted matching mechanism suggest that extension, but several new regularity/availability constraints would need proof.

## Native controls

The standard-library Fraction checker constructs independent finite disjoint rational slot families in x,y,z coordinates, computes each actual triple-overlap area by TWO independent exact methods (inclusion-exclusion of clipped quadrant area and actual polygon clipping), and sums exact codegree proxy weights (remove the r3 inverse factor, whose bound 1/eta is already explicit analytically). It verifies the deterministic transverse pair-codegree bound h/delta for these proxies across all three potential pairs. The stochastic near-regularity, independent edge sampling and hypergraph theorem are proven above, not based on native finite sampling. Replay python check.py -> MATCH 120 192161 11047 25699 (120 banks, 192,161 exact triple-overlap comparisons, 11,047 positive-area edges, 25,699 exact pair-codegree proxy bounds).

Dependencies: c4_full_rank_transport_phase_conjecture_final/proof.md (main conjecture and deterministic phase obstruction); c4_line_conic_renewal_single_atom_constant_final/proof.md (one-color exact renewal); c4_weighted_mark_pressure_capacity_final/proof.md (inhomogeneous one-coordinate pressure and finite-block error). External primary theorem: Noga Alon and Raphael Yuster, *On a hypergraph matching problem*, Theorem 1.1 (Pippenger), https://web.math.princeton.edu/~nalon/PDFS/ayhyper2.pdf.
