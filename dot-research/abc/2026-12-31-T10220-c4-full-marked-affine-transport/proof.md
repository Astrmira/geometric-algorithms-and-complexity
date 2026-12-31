# Exact marked stochastic affine transport with finite joint convex shape-color cells

## Main theorem (strong marked affine version)

Fix finitely many labeled compact convex bodies Omega_alpha in R^d with nonempty interiors, d>=2. One selected physical object is a point x of one chosen label alpha with x in Omega_alpha (labels may share geometric boundary or even overlap; choosing a label is part of the object). Fix finitely many affine scalar maps L_1,...,L_k on this ambient space, with pairwise nonparallel nonzero linear parts; their joint rank may be much smaller than k. For each group i there is a finite color set C_i, and each joint label alpha prescribes one color c_i(alpha) in that group. Let J_i be the closed interval hull of the union of L_i(Omega_alpha); gaps are allowed.

For each group i and each nonempty allowed-color mark S subset of C_i independently sample a Poisson process of open intervals with physical start s and length ell and intensity

    (4/3) h^(-5) w_(i,S)(s) ell³ ds d ell,

where each w_(i,S) is fixed continuous nonnegative on J_i. Demand all intervals wholly contained in J_i. A selected labeled point (alpha,x) serves a group-i request of mark S iff L_i(x) is strictly inside it AND c_i(alpha) belongs to S. Each labeled physical object costs one. Let C_h be the minimum number of these actual objects to cover all intervals.

Let P_w(a) be the exact single-scalar weighted marked interval pressure established in c4_weighted_mark_pressure_capacity_final, with local intensity vector w and nonnegative vector of color costs a. For a tuple of finite nonnegative measures nu_alpha on the labeled bodies, write its colored projection measures

    mu_(i,c) = sum_(alpha:c_i(alpha)=c) (L_i)#nu_alpha.

Form the continuum weighted local-capacity transport LP:

    T = inf sum_alpha nu_alpha(Omega_alpha)
    subject to, for every i and continuous nonnegative vector a(s) on J_i,

       sum_c integral a_c(s) d mu_(i,c)(s)
                  >= integral_J_i P_(w_i(s))(a(s)) ds.      (1)

Assume this LP is feasible with finite mass. Then its infimum is attained, C_h is finite almost surely, and

    h C_h -> T in probability,
    E[(h C_h)^u] -> T^u for every fixed u>0.                 (2)

This resolves the earlier stronger marked affine stochastic conjecture for finite joint convex full-dimensional label cells, without requiring the original minimizing transport to have a regular density or positive capacity slack. The exact COMPLETE local marked pressure is essential: its replacement by uncolored subset-packing pressure is false even for the real three-conic-atom oval previously constructed. The theorem is an affine independent-Poisson result, not an automatic nonlinear conic transfer (real shape pencils and cross-index correlations need separate control).

Proof uses local expected capacity polytopes to choose finite-block color covers, exact removal of unavailable colors via infinite weights, labelwise smoothing of the global candidate measure's marginal AC components, per-color thinning and dummy slots, actual correct-color cut hits, and the weighted transverse hypergraph plus dummy-vertex regularization of the previous unmarked theorem.

## 1. Necessity, closure, and the AC density formulation

The disjoint labeled union of finitely many compact bodies is compact. For every i and continuous nonnegative cost vector a(s), the left side of (1) is continuous in a finite measure tuple under weak convergence. Thus the feasible set intersected with any mass cap is compact, and the finite feasible infimum T is attained. For an actual cover of labeled points, form nu_(alpha,h) by assigning mass h to each selected point of label alpha. Its corresponding colored marginal cost integral for group i is h times the cost of that cover viewed only in the i-th scalar coordinate and with the assigned physical point colors. This is a valid scalar marked cover, so at least the unconstrained scalar weighted optimum (the latter does not impose joint physical shape constraints). The previously proved inhomogeneous weighted pressure theorem gives its normalized limit equal to the right side of (1), in probability. Thus every finite collection of such constraints holds for every actual cover up to arbitrary small additive lower relaxations with probability tending to one. On bounded-mass compact space, as in the unmarked theorem, if a mass cap c<T is impossible then already finitely many exact constraints incompatible there, and remain so under sufficiently small lower relaxations. Hence Pr(h C_h<c)->0. This is the needed lower; no stochastic coupling assumption beyond the single-group limits enters it.

For use in the upper, decompose each colored marginal by Lebesgue measure

    mu_(i,c)=x_(i,c)(s) ds + singular part,

where x_(i,c) nonnegative integrable. The constraints (1) are equivalent to

    x_i(s) belongs to the exact local upper color-rate region K(w_i(s))
                         for Lebesgue-a.e. s in J_i.       (3)

To prove necessity, fix any nonnegative rational constant cost vector a, and use continuous nonnegative scalar test phi(s) times that vector in (1). Since pressure is positively homogeneous in a, this gives positivity of the signed measure

    sum_c a_c mu_(i,c) - P_(w_i(s))(a) ds.

Positivity follows because all continuous nonnegative test integrals are nonnegative; its AC part has nonnegative density a dot x_i(s)-P_(w_i(s))(a) a.e. Intersect these full-measure sets over countably many rational nonnegative a, and use continuity of pressure in a to obtain every a>=0. The previous exact capacity theorem (all weights) is precisely (3). Conversely (3) gives the integrand inequalities for all continuous nonnegative a(s) pointwise a.e., and singular parts contribute only nonnegative masses, so implies (1). This equivalence keeps the original measure's singular surplus intact but shows its required colors at almost every index are described by its AC density vector.

If T=0 then the law has no active demands: for any positive total mark intensity, take all-ones costs; weighted pressure at least ordinary uncolored renewal rate of all interval union, positive. Equation (1) at zero mass therefore forces all w_(i,S)=0 identically by continuity. Then C_h=0. Henceforth T>0.

## 2. Physical availability sets, removing unavailable colors, and crossing-cut safety

For each i and color c its physically available scalar set is

    J_(i,c) = union_(alpha:c_i(alpha)=c) L_i(Omega_alpha),

a finite union of closed nondegenerate intervals (possibly empty). These intervals are genuine: convexity and continuity of an affine scalar map imply every value of the interval is realized by some actual point of the specified cell.

Partition each J_i into finitely many macro bins, placing cuts at EVERY endpoint of every L_i(Omega_alpha) interval and later refining further. On the interior of each bin A (positive length), the set C_A of available colors is constant: each cell projection interval either contains that whole open bin or misses it, because all its endpoints were cuts. In fact if a color is available in the bin interior, some cell of that color contains the entire CLOSED bin in its projection by interval closedness. Thus every value inside or at either endpoint of a bin admits a genuine labeled point of any color in C_A. The AC marginal x_(i,c) is zero a.e. on that bin for c outside C_A, since each corresponding projection measure has support in J_(i,c).

We need two facts to ensure unavailable scalar colors are never silently used.

**A. Every positive local mark has an available permissible color.** Fix a bin and a nonempty S disjoint from C_A. If w_(i,S)(s)>0 on a positive-measure subset of its interior, at a typical such s (3) holds and all unavailable x_c=0. Take cost vector a Forbidden=1 on unavailable colors and 0 on C_A. Every single interval of mark S must contain a forbidden-color point, so its cost in any cover is at least the ordinary hitting count of just this homogeneous S process. Passing to the weighted pressure gives P_w(a Forbidden)>=c_* w_S^(1/5)>0 there. But a Forbidden dot x_i(s)=0, contradiction to (3). Thus for each S disjoint from C_A its continuous profile w_(i,S) is zero throughout the open bin (a.e. zero plus continuity). This is a measure-theoretic as well as geometric availability statement. A Poisson start inside that bin with such a mark has probability zero, since its intensity there is identically zero; starts at the finitely many macro endpoints likewise form a null region in the start-coordinate intensity. Therefore a.s. every actual interval start is in some open bin with an allowed available color. If C_A is empty then all mark starts there have zero intensity; skip this bin entirely in the local policy and slot construction. No interval starts in it almost surely. An interval crossing it from a different bin is already hit at its first crossed cut in the closure of its own start bin. If an interval is wholly inside a subblock of the bin, any point in it of any allowed color from C_A is physically realizable.

**B. Local rate capacities with zero unavailable colors can be restricted exactly to available colors.** At an s where no positive-intensity mark lacks a color in C_A, replace every mark S by its nonempty S intersect C_A (combine equal resulting marks by independent Poisson superposition). Denote this reduced profile bar w. For any nonnegative available-color weight vector a, let a^(M) be its extension by weight M on unavailable colors. Then

    P_w(a^(M)) increases to P_barw(a) as M->infinity.        (4)

Upper bound by a cover using only available colors. For the reverse bound, in each FIXED scaled block length B, the finite interval configuration admits an available-only cover, and every cover's count vector may be chosen from its finite elementary endpoint-cell candidate bank with <=N points. Thus its weighted optimum as forbidden weight M->infinity increases to the available-only optimum (for each finite configuration, sufficiently large M forbids any positive number of forbidden points unless already zero). Fatou, or monotone convergence dominated by the finite available-only cost, shows convergence of expectations. The global pressure is at least its fixed-block normalized expectation, so taking liminf_M and then B->infinity yields the opposite inequality by the previous finite-block pressure theorem. Hence (4). For a.e. s in the bin, x_unavailable(s)=0 and (3); test it with a^(M) and let M->infinity to conclude

    x_(i,C_A)(s) belongs to K(bar w_i(s)) a.e. in the bin.  (5)

This argument is needed: a merely vanishing asymptotic count of forbidden colors in an arbitrary local covering policy does not automatically give a cover that never uses one.

Finally crossing intervals will be handled by real cut points: partition within the macro bin by any further cuts. If an interval starts in that bin and is not wholly contained in its start subblock, the FIRST crossed cut to its right (up to and including the bin's right endpoint) is strictly in the interval unless the interval ends there and thus is contained in the start subblock. At least one of its allowed colors belongs to C_A by A above, and every such color is physically available at that cut because it is in the CLOSED macro bin. Put one selected actual labeled point for each color available in the preceding bin at every cut (both neighboring available sets may be used redundantly). This covers all crossing intervals, including those spanning many other bins, even on a domain with projection gaps. The number of colors is fixed finite, so this is a controlled cut cost. No cut hit of an unavailable color will be counted.

## 3. Regularize the labeled transport, controlling colored marginal AC deficits

Take an optimizing measure tuple nu_alpha of mass T. For each cell separately, contract its measure slightly toward an interior point (cell convex and full-dimensional, so positive interior margin), then convolve with a small smooth compact support mollifier contained in that margin. This gives a nonnegative smooth bounded density p_alpha supported compactly inside Omega_alpha and with the same mass as nu_alpha. Choose all scales small. Its colored projected marginals are smooth nonnegative bounded densities rho_(i,c)(s), obtained by summing the pushforwards of corresponding labeled densities. For each i their total mass summed over colors is T.

Write x_(i,alpha)(s) for the AC density of (L_i)#nu_alpha. The original colored AC density x_(i,c) is the sum of x_(i,alpha) over matching labels, since a finite sum of singular remainders is singular. Labelwise contraction pushes the AC components affinely in each coordinate; mollification convolves by the pushforward mollifier probability. Thus each label's new projected density dominates its contracted-smoothed original AC density, which tends in L¹ to the old one by ordinary dilation, translation, and approximate identity continuity. Summing finitely many labels we may achieve

    sum_(i,c) integral_J_i (x_(i,c)(s)-rho_(i,c)(s))_+ ds
                         < zeta                            (6)

for any prescribed small zeta>0. This is a DEFICIT bound, not a claim that singular marginals converge in total variation. The optimal original transport may live entirely on lower-dimensional facets; regularizing labelwise into the actual cell interiors handles that without any extra regular-plan assumption. Note that rho_(i,c) vanishes outside its color's genuine availability projection.

Fix these p_alpha, rho and x for the remainder of the construction. All bounded-density and compact-support constants for the p and rho are fixed before the micro scale h->0. The x densities need not be continuous or bounded, only integrable and satisfy (3). We will use macro bin averages of x, not pointwise approximation of these potentially rough densities.

## 4. Choosing finite-block colored policies with the required expected count caps

Refine the availability-aligned macro bins enough so that w and rho vary by arbitrarily little in each; later specify the precision after fixed microparameters. Skip bins with C_A empty as in §2. For any remaining bin A of group i with available colors C_A, let bar x_c be the average of x_(i,c) over A and choose a representative s_b in its interior. Work with the reduced profiles bar w(s) from §2. By (5), for every nonnegative available-color cost a,

    a dot bar x >= average_(s in A) P_(bar w(s))(a).

The joint continuity of finite-color pressure in w,a was established earlier, and by homogeneity its continuity is uniform for w in a bounded set and a in the compact nonnegative unit-simplex. Finitely many possible available-color subsets cause no difficulty. Thus by choosing bins sufficiently fine, for every such a,

    a dot (bar x + theta 1) >= P_(bar w(s_b))(a)

with any fixed small theta>0 chosen beforehand for this continuity approximation (scale by sum a when not normalized). In other words the vector bar x+theta 1 belongs to the exact local capacity for the homogeneous representative reduced process.

Fix a large scaled block length B. By the previous exact weighted capacity theorem, its expected finite-B randomized-count feasible region K_B contains the limiting capacity (K=intersection K_B). Consequently there EXISTS a finite-block randomized minimum/general cover policy, using only available colors and choosing feasible elementary-cell colored positions, with expected count rate vector y satisfying

    y_c <= bar x_c + theta  for every c in C_A.             (7)

For clarity this does not require one actual block cover realize its mean vector. The finite count-vector states of a block give compact convex expected randomized policies (proved earlier via countable state decomposition). The exact support of that expected polytope is the minimum weighted block cost; the upper block polytope is characterized by every weight inequality. Since bar x+theta 1 satisfies those inequalities, choose a corresponding expected cover vector y componentwise no larger. Implement its conditional finite-state mixtures with independent auxiliary coins per block, and pick actual feasible endpoint-cell covers realizing each chosen count vector. Each is a cover with at most that block's number of intervals worth of points (a redundant point could always be deleted). If a rare zero-probability state of the homogeneous representative occurs in a nearby variable-intensity block, choose any feasible such elementary-cell cover using available colors; this extends the policy measurably and preserves the same count bound. All profiles impossible for these colors have zero intensity throughout the original bin by §2.

### Flexibility slots for colored covers

In a finite block, every chosen useful point of a color can be taken at the midpoint of an elementary open cell between consecutive distinct endpoints, by the exact finite-cell argument of the previous capacity theorem. Every point of that whole cell retains all its original interval memberships. Store that cell as the open flexibility slot of this chosen color vertex. No duplicate point of the same color in the same cell is necessary, so slots are disjoint WITHIN each color; different colors may share a cell, which is allowed and exactly means separate labeled slots. Assign each demanded interval to one of its serving colored vertices; any position in that vertex's slot still serves it, even if other selected positions change. Thus independent movement of all these slot positions is safe. Each block has no more than N total chosen real slots, N its interval count.

For fixed B we again have a uniform narrow-slot estimate b_B(delta)->0 as delta->0: dominate all marked block processes by a Poisson input with bounded total mark intensities on that finite scaled contained-block region. Its finitely many distinct endpoints (and fixed block boundaries if needed) give positive minimum nonzero spacing almost surely. Every elementary cell of every retained subconfiguration's feasible candidate bank has length at least this positive minimum spacing. Thus the number of selected slots of scaled width<delta, for ANY of our randomized policies and any subconfiguration, is bounded by N_max times indicator of that minimum being smaller than delta; expectation tends to zero. This bound is uniform over all local profiles, available subsets and policies. It handles all colors simultaneously rather than needing continuity of a particular optimizer.

## 5. Locally randomized superblocks, per-color slot thinning and dummies, actual discarded costs

Adopt the independent local superblock construction of the unmarked general theorem, now within EACH macro bin. Full superblocks length T0 h plus final remainder, independent uniform offset U in [0,B h) per full superblock, full blocks B h with two partial edge blocks. Only full blocks whose closures lie inside the superblock with both B h boundary layers removed are CENTRAL. The independent record includes the interval configuration wholly contained in that superblock, its random shift and all its block policy/thinning randomness. Records are independent across disjoint superblocks (Poisson contained regions disjoint) and across the independently sampled groups. Intervals crossing cuts are left out of these records and covered by actual colored cut hits as in §2.

In each group, macro bin and available color c, declare it ACTIVE there only if inf_(s in bin) rho_(i,c)(s)>=eta>0. All unavailable colors have rho=0 throughout open bin, so cannot be active. Let R_c=rho_(i,c)(s_b). On every central full block take the previously chosen homogeneous representative randomized colored cover policy on its actual scaled marked input (with available colors), and its real flexibility slots. Let

    q_c = expected number per scaled length B of its slots of color c
            of width>=delta under homogeneous representative input.

Then q_c<=y_c, and sum_c (y_c-q_c)<=b_B(delta)/B. For each ACTIVE color keep every sufficiently wide real slot independently with probability min(1,R_c/q_c) when q_c>0 (none if q_c=0), and add a deterministic number floor(B (R_c-q_c)_+) of DUMMY slots of that color, each scaled length delta placed inside the block (can all share its center interval, but distinct vertices). In inactive colors retain no slots and no dummy; cover all real slots individually. Removed real slots of active colors (narrow or thinned) are also individually hit at some point in their original colored slot. Their colors belong to C_A, so a genuine physical labeled point of that color and any scalar slot position exists within this bin by §2. Dummies require no coverage. This explicitly accommodates color c whose original target x is zero but smoothed marginal rho positive surplus, and conversely a color with substantial raw real pressure but small available transport density; the latter real-slot discards will be paid.

On such a homogeneous representative block, expected total active slot count rate for color c is in [R_c-1/B,R_c]. Discarded real count rate of an active color is

    y_c - min(q_c,R_c)
      <= (y_c-q_c) + (y_c-R_c)_+
      <= (y_c-q_c) + (bar x_c-R_c)_+ + theta.              (8)

For inactive c the whole y_c is paid, bounded by bar x_c+theta. Since inactive on this bin implies inf rho_c<eta, if variations <=theta then rho_c(s)<=eta+theta throughout bin; hence its expected separate rate is bounded by average (x_c-rho_c)_+ +eta+2theta. Similarly Jensen for the positive part shows (bar x_c-R_c)_+ <=average (x_c-rho_c)_+ +theta on active bins. Thus summing (8) over active colors and the inactive-color costs over disjoint macro bins costs just the overall colored AC deficit (6), plus small cutoff and parameter errors. The potentially unbounded x density enters only through its finite macro averages and these L¹ deficit integrals.

For variable intensities inside each physical scaled block couple its true marked process (reduced to available marks) to the homogeneous representative profile at s_b by common Poisson minima; expected #differing intervals is O(B⁵ sum_S modulus_w(bin length)), uniformly. Use the same policy coins on identical configurations, and the same thinning coins. All real counts are bounded by the number of intervals of a dominating Poisson block (fixed B second moment), so expected count errors on the event of differing configurations tend uniformly to zero as bins refine (Cauchy-Schwarz). The bound is independent of which randomized finite-state policy is chosen. Dummy counts are fixed per representative. The inverse-width fields below have a deterministic bound, so their mean errors are likewise at most that bound times the coupling failure probability. Choose the macro refinement after all micro parameters so count-density errors and field errors are as small as needed uniformly. Macro bins remain finitely many as h->0. This choice simultaneously meets the pressure-continuity condition for (7) and the rho variation condition; all x averaging is exact and needs no continuity.

Cover noncentral full blocks, partial edge blocks and final remainders separately, by one available allowed-color point per interval contained there. Such color is available throughout its start macro bin by §2. For every crossing interval use actual colored cut hits, one point per available color of its preceding bin at the cut as explained there. Thus every original demand not represented by the retained real slot inventory is truly covered.

Let N be total retained REAL plus DUMMY vertices across all groups and colors. Each group's total target colored marginal masses sum to T. Expected slot rate per active color at most R_c+small coupling error, only a subset of central blocks used; hence normalized expectation sum <=k T+small macro error. Per superblock real counts bounded by contained Poisson count with bounded second moment for fixed T0; dummy counts deterministic bounded by fixed parameters. Independence across local records gives normalized variance O(h). Therefore

    h N <= k T + small macro error + o_P(1).                (9)

There is also deterministic N=O(1/h): for each color real slots length>=delta h and disjoint, and dummy count at most B rho_max per full block per color, finitely many groups/colors.

Let E_sep be the number of separate actual points for discarded real slots and cut/partial/noncentral demand coverage. Using (6),(8) and the coupling estimates above, its normalized expected rate from central discarded slots is bounded by zeta+O(eta+theta+b_B(delta)/B) (finite colors/domain constants). Noncentral full blocks and partial edges number O(1/(T0 h)), bounded number per superblock and expected interval count O(B⁵) each, giving O(B⁵/T0). Each final remainder length<=T0 h has O_T0(1) expected count, negligible across fixed macro bins. Cut points at most |C_i| per group cut plus neighboring-bin endpoint duplications (finite), giving O(1/B+1/T0)+o. All random separate count sums concentrate in scaled rate by independent superblocks and uniformly bounded fixed-parameter second moments; cut count deterministic bounded. Consequently

    h E_sep <= zeta+O(eta+theta+b_B(delta)/B+1/B+B⁵/T0)
                         +o_P(1).                          (10)

This bound pays unavailable target color demand only through real-available fallback, because unavailable colors never enter the policy. No missing slot responsibility is concealed in the matching step.

If k=1, the theorem's upper already follows here: individually realize every retained real slot as a point of the correct available color, ignore dummy slots, and add the separate cover. Its cost is at most N+E_sep, so (9),(10) give normalized cost at most T plus arbitrarily small slack. Combine the lower and single-coordinate moment argument of §8 below. Thus only k>=2 remains for the transverse matching argument in §§6–8, where Pippenger's uniformity hypothesis applies.

## 6. Colored inverse-width fields: correct upper expectation everywhere, lower off small phase layers

For each group i and color c put

    F_(i,c)(s)=sum_(retained slots V of that group/color)
                     (h/|I_V|) 1_(s in I_V).

Real slots disjoint within a color and width>=delta h; dummy number in a block <=B rho_max, each width delta h, so F has a fixed deterministic bound K0=(1+B rho_max)/delta per colored field. Different colors may overlap, but the bound is per color. It is identically zero for inactive colors in a bin and in the B h edge layers of all full superblocks and their final remainders. It depends only on its local group superblock record at a coordinate point, and changing that record changes all its colored fields only on that block interval, length T0 h.

At a point s of an active bin outside the B h boundary layers of a full superblock, for EVERY uniform local offset a full B h block contains s, and its relative scaled position is uniform on [0,B). As in the unmarked proof, compare the hypothetical field with central-only restriction removed to the representative homogeneous marked block policy plus thinning/dummies. The homogeneous field integrates over its B-block to the number of its corresponding color slots, so uniform phase averaging gives expected value in [R_c-1/B,R_c]. Inhomogeneous coupling error in field mean can be made uniformly sufficiently small via macro refinement, using the deterministic bound K0 and coupling probability, with policy differences on equal configs eliminated by sharing their coins. The central-only restriction just decreases this upper. If s is at least 2B h from the superblock edges, EVERY phase's containing block is central, so equality to the hypothetical field and the lower estimate as well. On the B h edge layers actual field zero by construction. This is precisely the local phase upper control required to avoid exceptional fibers with excess degree.

By choosing B large, macro field errors and rho variations small relative to eta times any desired xi, we obtain uniformly for all s

    0<=E F_(i,c)(s)/rho_(i,c)(s)<=1+xi,                     (11)
and >=1-xi whenever s is in the good interior active set G_(i,c) (active bin and >=2B h from all superblock edges, not final remainder). Interpret ratios as zero when rho=0; field then identically zero. Every realized retained vertex lies in an active bin with rho>=eta throughout its slot.

The omitted rho mass obeys

    sum_(i,c) integral_(J_iG_(i,c)) rho_(i,c)
        <= O(eta+theta+B/T0)+o_h(1).                        (12)

Indeed inactive bin rho densities bounded by eta+theta; deterministic edge layers of width 2B h per side of each T0 h superblock occupy fraction O(B/T0) plus O(number macro bins * T0 h) remainders; rho bounded. All finite parameters fixed. Independence is across local superblock records and groups, not across different colors within one group. In the matching proof each label uses exactly one color factor from each group, which is why no within-group color independence is needed.

## 7. Global true-strip weighted hypergraph with simultaneous joint labels

Create a k-partite k-uniform hypergraph of all retained real and dummy slot vertices, each with its group i and color c. For any tuple I_1,...,I_k of slots, with their prescribed colors c_1,...,c_k, give edge weight

    W(I_1,...,I_k) = h^(-1) sum_(alpha: c_i(alpha)=c_i ALL i)
         integral_(Omega_alpha) p_alpha(x) product_i
            [ h 1_{L_i(x) in I_i} /
                         (|I_i| rho_(i,c_i)(L_i(x))) ] dx.  (13)

Omit zero-weight tuples; a positive edge is a true compatible labeled physical object in some matching cell alpha satisfying actual strict index memberships in every slot. All denominators on slot supports are >=eta by activation; interpret zero outside support in the same way. Distinct labels with the same color tuple simply add integral weights; a chosen edge eventually uses one witness actual label/point, not all of them. The shapes may have arbitrary overcomplete coordinate dependences, since (13) is integrated over actual physical cells.

All analytic matching estimates of the full unmarked theorem extend, and we give the exact substitutions to ensure colors and label geometry do not introduce gaps.

*Uniform conditional upper degree.* For a vertex I of group i/color c, summing edge weights over other slots gives

    d_W(I) = (1/|I|) sum_(alpha:c_i(alpha)=c)
       integral_(Omega_alpha:L_i(x) in I)
          p_alpha(x)/rho_(i,c)(L_i(x))
          product_(j!=i) F_(j,c_j(alpha))(L_j(x)) /
                            rho_(j,c_j(alpha))(L_j(x)) dx.  (14)

Condition on the entire own-group record; the other groups remain independent. Each label integral contains only ONE color field from each other group, so conditional expectation of its product factors across the groups even if the same group's colors are dependent. By (11) it is bounded above by (1+xi)^(k-1). The sum of the remaining normalized factors' integrals before the /|I| is exactly |I|, because rho_(i,c) is the true pushforward density of that SUM of p_alpha measures for labels with color c, and throughout I it is positive. Thus conditional expected degree <=(1+xi)^(k-1) for every possible retained slot.

A uniform bounded-differences upper concentration again holds. Pairwise nonparallel affine maps give for every cell alpha and distinct i,j the same determinant-based strip-volume bound

    vol {x in Omega_alpha : L_i(x) in I, L_j(x) in B}
                         <= C_alpha,i,j |I| |B|.

This follows by the two-rank coordinate transformation of the unmarked proof, and all constants finite since cells compact and maps fixed. Changing one other group's superblock record alters all its color fields only on its scalar block of length <=T0 h; in (14) the affected volumes intersect the I strip and that block strip. With bounded p_alpha, field bounds K0, active rho>=eta, finite labels, this changes the integral average by <=C T0 h, uniformly in I and its color. O(1/h) independent records give conditional tail exp(-c/h) by McDiarmid. The deterministic O(1/h) vertex bound from §5 allows conditional union bounds over every vertex of a group, then across finitely many groups, as in the unmarked proof. Thus whp ALL weighted degrees <=(1+xi)^(k-1)+xi = D_xi.

*Large total weight.* Summing every edge yields

    h W_total=sum_alpha integral_(Omega_alpha) p_alpha(x)
          product_i F_(i,c_i(alpha))(L_i(x))/
                     rho_(i,c_i(alpha))(L_i(x)) dx.

Independence across groups makes expected integrand product the corresponding normalized means. On points whose labeled coordinate/color s belongs to its good set G_(i,c_i(alpha)) for all i, each factor >=1-xi by §6. Total p_alpha mass of omitted points is at most sum_(i,c) integral outside G_(i,c) rho_(i,c), small by (12) (union bound on marginal masses). Thus E[h W_total]>=(1-xi)^k(T-small). Changing one group record alters only a strip of length T0 h; summed p_alpha mass of that strip is bounded by T0 h times the sum of that group's bounded colored marginal densities. The ratios are bounded. Hence changing each record alters h W_total by O(T0 h); McDiarmid concentrates it within any fixed error with probability tending to one. Consequently total normalized weight is >=T-small for appropriately chosen parameters.

*Pair-codegree.* For any two vertices of distinct groups, only matching labels can contribute. Summing other slots and using the bounded inverse-width fields and colored denominator lower >=eta, each label integral is bounded by a constant times the two-strip volume. Their two explicit h/length factors cancel the strip widths; the initial h^-1 leaves O(h). Sum finitely many compatible labels to get uniform max weighted pair-codegree O(h); same-part pairs zero and any individual edge weight <=this bound. There is no joint-rank assumption and simultaneous joint-label compatibility is tested by the actual integrals, not marginal support alone.

Scale all edge weights by D_xi from the upper-degree event to get a genuine fractional matching t. By the total-weight result h sum t_e>=T-small and by (9) h N<=kT+small whp; its maximal pair-codegree is O(h).

## 8. Integral matching and exact full cost

Apply the EXPLICIT dummy-vertex weighted regularization of §5 of c4_stochastic_affine_foliation_unmarked_full_final, with this realized hypergraph and fractional matching. Its old deficit mass D=N-k sum_e t_e has normalized h D arbitrarily small; N>=k sum t_e is of order >=1/h since T>0, and N=O(1/h). Add

    m=max{k+1, ceil(2(k-1)D), ceil(sqrt N)}

NEW dummy regularization vertices. For each old vertex spread its weight deficit b_v over all edges containing it and k-1 new dummies, uniformly; each new dummy receives common weight a=(k-1)D/m<=1/2. Fill each new dummy's remaining weight uniformly using all-dummy k-edges. All augmented weighted degrees exactly1, pair-codegrees O(h+1/m)=O(sqrt h), and m normalized arbitrary small by deficit bound. Independently sample augmented edges with probability h^(-1/4) times their weights (valid <1). Chernoff and deterministic O(1/h) vertex bound give all unweighted degrees near h^(-1/4), max pair-codegree <=O(log1/h) whp. Therefore classical Pippenger near-regular matching theorem (primary Alon--Yuster Theorem 1.1 as previously verified) yields matching on augmented graph covering all but arbitrarily small fixed fraction of vertices. Remove at most m edges using any NEW dummy vertex. The remaining matching of ORIGINAL genuine geometric edges has normalized cardinality at least T-small, by the exact same finite degree-deficit calculation of that lemma. No primary theorem about almost-all regular degrees or vague fractional rounding is invoked. NEW dummy vertices never represent physical objects and are deleted from final matching; original DUMMY SLOT vertices are simply demand-free padding.

Each real matched edge corresponds to an actual selected labeled object as defined by its positive (13) support, and hits every demand assigned to its real slots. Every still-unmatched real slot can be hit individually by a genuinely available shape of its own color in its macro bin (availability proved in §2). Count even unmatched dummy slots for a conservative upper. If N slots and M_real matched edges, inventory cover cost <=N-(k-1) M_real. Add E_sep for all discarded/crossing demands. Normalize by h and use (9), (10), the matching lower: cost <= kT-(k-1)T+arbitrarily small error=T+small with probability tending to one.

Parameter quantifiers are as in the unmarked theorem: choose desired error, fix labeled smoothing for zeta in (6), positivity threshold eta for low rho omitted mass, relative field tolerance xi, then B large, delta small, T0 huge, THEN availability-aligned macro bin refinement for pressure continuity, rho variations and coupling errors (all arbitrarily small fixed theta), and finally h->0; local random records and all large constants fixed before this limit. The matching regularization and matching-loss parameters can be chosen with arbitrarily small normalized costs. All inactive rates and discarded pressure paid in (10) can thus be made small. This proves the exact upper in probability against the marginal lower of §1.

For finiteness and all moments, a simpler separate physical cover works: on each group split its availability-aligned macro bins into scaled unit-length (or shorter) h blocks, use one available allowed-color actual point for each interval wholly inside a block, and colored cut hits for every crossing interval from its start bin. By §2 a.s. every actual start has an allowed available color, all these hits genuinely exist, and the number of contained intervals per length<=h block has uniformly bounded Poisson moments. Total number of blocks O(1/h), cut color count likewise, so the normalized count of this feasible separate cover has bounded moments of all fixed orders (Minkowski bound suffices). The same holds for h C_h, giving uniform integrability and all moment limits in (2).

## 9. Scope and significance

This theorem resolves the exact stochastic transport principle for independent affine foliation interval families with arbitrary finite joint convex full-dimensional color cells, using the FULL local weighted pressure capacity, not the false subset-packing LP. It covers arbitrary finite k, ambient d>=2, pairwise transverse affine directions, arbitrary larger-subset linear dependence, arbitrary continuous nonnegative intensity profiles, projection gaps and zero color availability. The minimizing original transport can be singular; AC density deficits after labeled smoothing are controlled and paid, not assumed away. True colors are enforced in every matching edge and every separately hit or cut request.

The model remains affine and independent Poisson across scalar groups. Actual C4 physical shape pencils are nonlinear ratios and their full-outside compatibility for general atom pairs need not be describable by finitely many convex joint cells; actual different retained index-family window processes may share stock information and need a cross-family dependence proof. Do not conflate this abstract theorem with an unrestricted leading coefficient theorem for arbitrary physical oval palettes. But it establishes the stochastic rounding/transport mechanism in its strong finite marked affine form, rather than leaving the marked version only a heuristic.

## Native controls

Standard-library Fraction checker verifies the exact finite weighted forbidden-color elimination with large forbidden weight against independently solved available-only optimum on random marked interval families in 2,3,4 colors, exact actual-color availability of first crossed macro cuts on random finite projection interval banks, and local expected per-color thinning/dummy identities plus the deficit bound. Replay python check.py -> MATCH 600 3138 1012 5000 (600 exact forbidden-color elimination banks, 3,138 demands in those banks, 1,012 genuine correctly colored first-cut availability checks, 5,000 exact per-color thinning/dummy deficit arithmetic checks). These are independent finite checks of the additional colored-capacity/availability algebra; the preceding unmarked theorem's native tested actual strip bounds and weighted matching regularization. The stochastic global theorem above is analytical.

Dependencies: c4_weighted_mark_pressure_capacity_final/proof.md (single-foliation full weighted pressure, exact expected block and asymptotic color-capacity polytopes, inhomogeneous theorem); c4_stochastic_affine_foliation_unmarked_full_final/proof.md (full affine transport, local phase field proof, explicit regularization); c4_three_atom_physical_pressure_strict_lp_final/proof.md (why subset packing LP is insufficient for physical local marks); c4_full_rank_transport_phase_conjecture_final/proof.md (original marked conjecture and affine/deterministic boundary). External primary matching theorem as earlier: Alon--Yuster, *On a hypergraph matching problem*, Theorem 1.1 (Pippenger), https://web.math.princeton.edu/~nalon/PDFS/ayhyper2.pdf.
