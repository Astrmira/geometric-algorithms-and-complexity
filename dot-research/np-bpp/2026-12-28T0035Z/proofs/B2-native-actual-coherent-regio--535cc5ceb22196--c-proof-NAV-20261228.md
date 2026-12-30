# Coherent-region lifts: fractional projected triples, port entropy, and a nonlinear shared/private integer retraction

NAV, 2026-12-28. A genuine grouped extension of the uniform iid cubic majority lemma, beyond forcing an entire physical integer word to be a repeated word. The lawful random graph here is DIFFERENT from fully independent physical-incidence lifts: region interiors are kept coherent, ONLY their external ports use independent typed permutations. This allows genuine freely varying private integer/Boolean fibers. All ports, local projections and repair owners are actual physical row constructions. No raw-girth promise for coherent bounded regions, no general raw grouping/parser or base recourse assumption, and no NP inclusion claim.

## 1. Actual region model and fractional true projected triple cover

Let there be n_s actual shared base material types, each used in exactly THREE external port occurrences. A finite list of base region types r has d_r actual external port slots, p_r private material labels, and m_r actual positive proper ternary rows. Each port occurs in exactly one region row; each private label occurs in exactly three region rows. All port slots carry their specified shared material types; assume the region rows are proper/distinct under the physical construction (e.g. region port types distinct, local row labels distinct). Region incidence and connectivity are checked when desired, not inferred from entropy. The local integer equations are

    C^B_r a_r + C^P_r y_r = 1,

where a_r are its ports, y_r are its own private material coordinates. The cubic counts give 3m_r=d_r+3p_r and sum_r d_r=3n_s. Thus total base physical materials and rows are both n_s+sum p_r, where the same shared material may occur in three different regions.

In each region choose actual triples of distinct PORT SLOTS, called projected virtual triples, with nonnegative rational weights lambda_{r,C} satisfying the EXACT fractional cover condition

    sum_(C containing port j) lambda_{r,C}=1   for every actual port slot j.

Consequently sum_C lambda_{r,C}=d_r/3 and total weight across all base regions equals n_s. These triples are not assumed actual physical rows, but their truth must be genuinely necessary on the exact local Boolean menu. More quantitatively require a verified local physical charge

    sum_C lambda_{r,C} I[sum_(j in C) a_j !=1]
          <= sum_(actual local rows ell) c_{r,ell} I[row ell count !=1]

for EVERY Boolean assignment to that region's actual ports and private labels. If every projected triple is true whenever all actual local rows are exact, the crude constant c_{r,ell}=d_r/3 already suffices: if no failed row, left side0; otherwise left side<=total weight d_r/3. More precise actual ownership/proof-load certificates can improve this bound. For bounded regions direct local truth enumeration or exact projected relation proof supplies it. No independent charge of a virtual row as a physical owner; physical row IDs are disjoint across regions and their actual loads account for overlap of virtual triples. Let c_max be any verified upper bound on the local c's.

The local integer projection need not be defined exactly by these virtual triple equations for the ENTROPY argument. For the final recourse we explicitly require the new corrected port tuples to belong to the TRUE local integer projection, not just satisfy a potentially weaker virtual relaxation. In the concrete construction below the projection is exactly a single onehot port triple and its integral equation.

## 2. Exact coherent-region iid-port law and uniform entropy event

Take L copies of each shared material type, and L coherent copies of each entire region with its own private material IDs. Keep all internal incidences of each region copy fixed as in the chosen local template. For EACH external port occurrence independently choose a uniform permutation between the L sheets of its region and the L sheets of its actual shared material type. This is the iid PORT law; no independent randomization of interior incidences. Each actual shared material sheet occurs in exactly three true physical rows, one for each of its port types; all private degrees remain3. Number of shared physical materials N_s=n_s L, and full physical N=L(n_s+sum p_r)=L sum m_r. All actual row and sheet IDs are known from this construction. Connectivity can be established from actual region connectivity and external incidence-cover connectivity; this theorem does not promise high girth inside coherent regions.

Fix any binary assignment to the SHARED material sheets, with fiber proportions p_v=k_v/L. For region r the distribution P_r of its d_r external port bit tuples over its L coherent sheet copies has the actual marginal proportions p_v, because each external incidence independently permutes its corresponding shared bit sequence. Entire d_r-port tuple patterns, not just virtual triple profiles, are counted. For prescribed shared fiber counts and consistent region joint count profiles (2^{d_r} possible tuple states), exact expected number of SHARED binary assignments with these profiles over the typed iid-port law is

    prod_r Multinomial(L; n_{r,sigma}) / prod_v Binomial(L,k_v)^2.

Indeed for each fixed shared word the independent port permutations give independent uniformly permuted binary sequences with the given port marginals. The joint tuple count probability is its multinomial divided by the product of the corresponding port binomials. Multiply by the number of shared words prod_v Binomial(L,k_v); each shared type has precisely three ports, leaving the denominator square. Different region types use distinct independent port permutations. No sum over possible private assignments is needed: the event depends solely on the shared word and actual port tuples, and therefore holds for all subsequent choices of private words. This is the mechanism removing private split entropy rather than forcing private fibers to repeat.

Define

    J_r=(2/3) sum_(ports j of r) h(p_{v(j)}) - H(P_r)

with natural-log entropies, and put H_type=sum_r 2^{d_r}. The entropy exponent is -L sum_r J_r. Standard multinomial entropy upper and binomial entropy lower with factor L+1 give prefactor at most (L+1)^(2 n_s). Number shared count profiles at most (L+1)^n_s, number all region joint count profiles at most (L+1)^H_type. Thus with

    tau = (4+H_type/n_s) ln(L+1)/L,

the expected number of shared words with average (sum_r J_r)/n_s>tau is at most

    (L+1)^(3 n_s+H_type) exp(-L n_s tau) = (L+1)^(-n_s).

By Markov, except with that probability there are none. This uniform event holds simultaneously for every SHARED binary word, hence for ALL physical binary words after arbitrary private choice. It is a statement about the exact iid-port law, not some arbitrary correlated distribution with the same degrees. For fixed bounded region port arity and at least one port per region, H_type/n_s bounded (there are at most3n_s regions), so tau=O(log L/L); with growing regions use the actual measured type count. We do not enumerate these exponentially many profiles in a solver; the count is the proof of the uniform event.

## 3. Fractional Shearer reduction and Hellinger majority proximity

For a region r, let P_{r,C} be the actual marginal triple law of those port slots under P_r. The weighted entropy-cover inequality

    H(P_r) <= sum_C lambda_{r,C} H(P_{r,C})

follows directly from the chain rule: fix an ordering of all port slots. Each triple entropy expands into its coordinate conditional entropies given earlier coordinates in that triple, and these are at least the conditional entropies given ALL earlier port coordinates. Weighted sum includes each port exactly once by the actual cover equations. Hence

    J_r >= sum_C lambda_{r,C} J_{r,C},

where J_{r,C}=(2/3)sum_(j in C) h(p_{v(j)})-H(P_{r,C}). This is a genuine Shearer reduction even when projected triples overlap, with no assumption that their port tuple distributions are independent. Independence was used only at the EXTERNAL port permutations for the uniform joint region-profile count.

For each projected triple, let q_{r,C} be its probability of integer count !=1 over the L region sheets, and delta_{r,C} its even-parity probability. Define exact weighted projected fractions

    eta_V = (1/n_s) sum_{r,C} lambda_{r,C} q_{r,C},
    delta_V = (1/n_s) sum_{r,C} lambda_{r,C} delta_{r,C} <= eta_V.

Equivalently Q_V=n_s L eta_V is the total weighted bad projected triple count over all actual region sheets. The true local physical owner inequality gives

    Q_V <= c_max Q_phys

for every full physical binary word. This uses disjoint physical regional rows and the stated actual weighted loads, not a virtual count paid separately for every overlap. In particular if Q_phys/N is small and N/N_s is bounded, eta_V is small. All following bounds may use measured actual eta_V rather than this coarse upper.

For each projected triple its own parity error bit determines its third bit from any pair. The earlier independently audited identity sum pair I =3J_{r,C}+sum H(parity error | pair) applies to that actual distribution. Sum with lambda and use the uniform region-J event, Shearer, weighted Jensen, and sum lambda=n_s:

    (1/n_s) sum_{r,C} lambda_{r,C} sum_pairs I
        <= 3(tau+h(delta_V)) <=3(tau+h_+(eta_V)),

where h_+(s)=h(min(s,1/2)), a nondecreasing upper convention. The earlier actual count-one Hellinger lemma gives for EVERY projected triple

    sum_(j in C) min(p_{v(j)},1-p_{v(j)})
       <=33 q_{r,C} +16 sum_pairs I.

For clarity, this uses P(11)<=q on every pair, Hellinger/KL implies product marginal p_i p_j<=2q+2I_ij, largest p>=1/4 if q<=1/4, and the direct ambiguity sum; q>1/4 trivial. Thus exact local constants 33,16, not a conjectured independence. Sum by weights: each port appears with total weight1 and each shared variable appears on three ports, so left side=3 sum_v min(p_v,1-p_v). Consequently true shared majority bit vector z has repeated shared Hamming fraction

    a_S := Hamming(x_shared,z^up)/N_s
         <= min(1/2, 11 eta_V+16(tau+h_+(delta_V))).

In particular one may use h_+(eta_V). This is O(eta_V log(1/eta_V)+tau) for small error. It is uniform for every physical word, independent of how many private free split coordinates vary on different sheets. We have deliberately not projected those private fibers to repeated values.

For adaptive switches, if a switch exchanges two endpoints of the SAME external port incidence type, only one port slot of each of two region copies can change; weighted virtual triple failure or parity total changes by at most one per affected slot (exact cover weight1), hence <=2 per switch. The same is true of actual physical row failure count since each port occurs in one physical row. The shared fiber proportions are unchanged. After K such typed switches, apply original uniform entropy event with eta_V,orig<=eta_V,final+2K/N_s and same for parity. The final graph still repeats every region port triple type under shared repetition. Switches in arbitrary internal local region wiring are not covered unless one separately verifies preservation of its true projections and repair structure.

## 4. Shared majority defect and optional legal trim

The shared repeated bit vector z^up yields base projected weighted defect multiplied by L in the actual final typed region inventory: every repeated region port tuple equals its base tuple. Each changed shared physical bit affects exactly three actual external port occurrences, and total virtual weight through each port is one. Thus changing the shared word to majority repeated can increase weighted virtual failure count by at most 3 Hamming changes, regardless of overlaps. Let eta_V now refer to the final physical shared assignment and use the appropriate original entropy upper on a_S. Then the base shared majority z satisfies

    Q_V,base(z)/n_s <= eta_V+3 a_S.

There is also a true weighted count identity even though virtual triples overlap. Their total weighted count on shared physical bits is sum_{all ports}a_j=3W_s, and weighted target sum is N_s. Every failed virtual triple differs from target by absolute at most2. Therefore

    |3W_s-N_s| <=2 Q_V.

In particular shared physical overweight <=(2/3)eta_V N_s, even without imposing legal total physical weight. If n_s divisible by three and base recourse is supplied only for legal shared words, the majority z can be trimmed by deleting at most n_s(a_S+(2/3)eta_V) selected shared base bits: majority weight drift in the lifted shared shore at most a_S N_s, and initial shared overweight bounded as above. Let z' be this legal trimmed base word. Then

    Hamming(x_shared,(z')^up)/N_s <=2 a_S+(2/3)eta_V,
    Q_V,base(z')/n_s <=3 eta_V+6 a_S.

The second bound uses that each base shared bit deletion changes at most total virtual weight three (three port occurrences, cover weight1 on each). No unlicensed global physical legality is assumed during the intermediate rechart.

The exact target BASE chart for recourse must require that every region's corrected port tuple lies in its TRUE integral local projection. If projected virtual triples completely describe that projection, the corrected integer base vector is characterized by all those exact equations. If projections have additional restrictions, the base recourse must truly satisfy them as well. It is not enough to satisfy a necessary weighted triple subbank, no matter how informative its entropy cover.

## 5. Local coherent integer completion as a true nonlinear combined retraction

Assume an actual base recourse procedure returns integer corrected shared base values z_* with every regional port tuple in its verified actual integer projection. It may be constructed by median/box/flow methods or another proved solver on the stated measured base structure. It need not find an exact Boolean target; it returns integer affine chart membership. Repeat these corrected shared phases on the L sheets, producing new actual external shared vector x'_S. If base recourse on z has squared distance bound F(q) for actual base weighted projected defects, the shared squared distance satisfies

    ||x'_S-x_S||_2 <= sqrt(a_S N_s) + sqrt(L F(n_s(eta_V+3 a_S)))

using a true triangle and binary majority Hamming. If the base procedure requires legal input, use the trimmed constants above, giving

    ||x'_S-x_S||_2 <= sqrt((2 a_S+2eta_V/3) N_s)
                         + sqrt(L F(n_s(3 eta_V+6a_S))).

All q counts can be used directly rather than rounding their upper arguments; F must be an actual certified nondecreasing bound on the stated weighted/local accepted chart problem.

Now crucially do NOT replace private coordinates by repeated base values. For each actual region type r, compute the real-linear image section J_r of its private matrix C^P_r as in the common integer section theorem: choose actual integer basis of its integer image, integer preimages, compose with rational left inverse. For any r in that image lattice, J_r r is integral and C^P_r J_r r=r. It need not be a right inverse on all local row-space coordinates; define it by zero on the perpendicular real complement of its image. This is a finite measured LOCAL integer section, independent of L; any norm bounds below are verified on the actual local matrix. Rank-zero private image handled by J_r=0.

For each actual coherent region sheet, old port and private values a,y integer (original binary), actual row residual e=C^P_r y+C^B_r a-1. Target port vector a' supplied by corrected shared phases is accepted by TRUE integer projection, so there exists integer y_* with C^P_r y_*+C^B_r a'=1. Hence

    e+C^B_r (a'-a)=C^P_r(y-y_*) 

is in the actual PRIVATE integer image. Set

    delta y = -J_r(e+C^B_r delta a),   y'=y+delta y,    delta a=a'-a.

This is a genuine integer local completion, retaining old private coordinates as much as the selected local section permits. The displayed equality proves image membership, so no unjustified surjectivity. It satisfies every original local physical equation exactly. If e=0 and delta a=0, private coordinates unchanged (identity on unchanged exact regions, preserving arbitrary private split choices). Its squared change is

    ||delta y||^2 <=2 ||J_r||_op^2 ||e||^2
                    +2 ||J_r C^B_r||_op^2 ||delta a||^2.

Sum over actual disjoint private region-sheet coordinates and actual regional physical rows. Each changed shared material has exactly THREE actual port occurrences, so sum_(sheets,regions)||delta a||^2=3||x'_S-x_S||^2. Put C_P=max_r ||J_r||_op^2, C_B=max_r ||J_r C^B_r||_op^2 (verified rational PSD upper bounds). The complete original physical integer word Y satisfies

    ||Y-x||^2 <= (1+6 C_B)||x'_S-x_S||^2 +2 C_P ||e_phys||^2.

On legal native words ||e_phys||^2<=3D_phys as previously proved, so direct local residual term <=6 C_P D_phys. This is a true full physical squared recourse bound, not a cost on duplicate virtual labels. For fixed-size local regions and measured bounded constants this can be good despite a huge full-graph integral affine section norm. One can replace these local linear sections by any better verified local nonlinear completion procedure, e.g. actual finite split menu, preserving the stated local cost bounds. For a hierarchy with larger interior regions, the same proof uses their ACTUAL local projected entropy and repair parameters; no universal bounds as region sizes grow.

This yields a shared-level-to-private-level nonlinear retraction under explicit local entropy and recourse hypotheses. If N/N_s bounded, c_max,C_B,C_P bounded, tau and switch fraction ->0, and the measured base recourse F(q)/n_s->0 for q/n_s->0, then every arbitrarily small physical defect fraction has arbitrarily small full squared distance/N to this genuine integer chart. The chart retains unrestricted private split degrees, not fully repeated physical words. As in the preceding robust energy transport, a separately proved fixed positive integer energy slack on this target chart can then give a physical legal fixed gap. No assertion of favorable base recourse on arbitrary hard instances.

## 6. Explicit 13-row positive cubic region, exact integer projection and sharper actual repair

Take each old proper base onehot triple (a,b,c) on three distinct shared types. Replace its row by the following local TEMPLATE. For each port x in {a,b,c}, introduce private u_x,v_x,p_x,q_x, and three actual rows

    (x,p_x,q_x), (u_x,p_x,q_x), (v_x,p_x,q_x).

Then add four actual onehot rows

    (u_a,u_b,u_c), (u_a,v_b,v_c),
    (v_a,u_b,v_c), (v_a,v_b,u_c).

There are 12 private labels and 13 proper distinct rows, connected inside the region. Each port occurs once, each u/v private copy occurs once in its equality rows and twice among the four cross rows, each p/q private split occurs in its three equality rows. Thus all private variables degree3. Shared base types have three port incidences. For n_s base rows/materials and L coherent region sheets the full physical inventory has N=13 n_s L rows and labels, proper cubic. Connectivity of the shared typed incidence cover implies full physical connectivity through the region interiors; no raw logarithmic girth claim (short local cycles from shared split pairs are present).

The exact integer equations inside a region force u_x=v_x=x by subtracting its three equality rows, and p_x+q_x=1-x for every port. Then all four cross rows are precisely the same true equation a+b+c=1. Conversely any integer port tuple of sum1 and arbitrary independent integer split first member p_x, with q_x determined and copies equal, satisfies all13 actual rows. This is the true exact projected chart, with one projected port triple (weight1). If the port triple is not onehot on an actual binary assignment, at least one of its regional physical rows is false. Thus eta_V<=Q_phys/N_s=13 Q_phys/N. External port law is exactly the original typed iid cubic incidence cover at the shared level, although physical interior is coherent. The general entropy result (or earlier row-only proof) therefore applies directly.

For a sharper actual private repair, denote the three actual equality residuals on a port group by

    e0=x+p_x+q_x-1,  e1=u_x+p_x+q_x-1,  e2=v_x+p_x+q_x-1.

Given corrected shared x'=x+d, set u'_x=v'_x=x', KEEP the old p_x, and set q'_x=1-x'-p_x. Then changes are

    u'_x-u_x=d-(e1-e0),    v'_x-v_x=d-(e2-e0),
    q'_x-q_x=-d-e0.

By elementary squared-sum bounds the private change squared in this port group is <=6d^2+4(e1^2+e2^2)+10e0^2. All rows proper, all three equality residuals distinct physical owners, each port group accounted once. Sum over every region sheet and port: each shared bit change counted in precisely three port groups, so TOTAL full physical squared distance, including changing the shared variables themselves, is bounded by

    ||Y-x||^2 <=19 ||x'_S-x_S||^2 +10 ||e_phys||^2.

On a legal physical word, latter term <=30D. This improves the crude general local section constant and explicitly preserves each p_x coordinate. An already exact region with unchanged ports is unchanged in its entirety, even if its free splits differ between sheets.

This gadget also gives a sharper actual legal shared-weight bound. Its private material sum per port is exactly 1+x+e1+e2-e0; sum across all 3N_s port groups, add shared count W_s, and obtain

    W_phys=3N_s+4 W_s+ sum_(actual port groups)(e1+e2-e0).

If the original physical word is legal, W_phys<=13N_s/3 and ||e_phys||_1<=2D, hence

    W_s-N_s/3 <= D/2.

Thus in this particular gadget, if the base recourse requires legal shared majority, the deletion amount satisfies Lk<=a_S N_s+D/2, sharper than the general virtual-defect trim bound when useful. All sums use actual residual row IDs and exact cubic legality, not the exact chart assumptions on arbitrary x.

## 7. True integer lattice energy transfer with unrestricted private split fibers

For the 13-row gadget, suppose a corrected shared base integer vector z satisfies all projected true onehot equations. Its repeated shared phases then admit many integer private splits, possibly all different across sheets. We can nevertheless transport a base integer-lattice ENERGY certificate to the true full repeated-SHARED/private-unrestricted integer chart.

Center physical material coordinates at 1/3. For each fixed integer shared port value z_i, the two copies contribute 2(z_i-1/3)^2. Its two split integers p,q satisfy p+q=1-z_i, so their minimum possible centered squared norm is

    (1/2)(z_i-1/3)^2 + (1/2) I[z_i even].

Indeed p-q has the parity of 1-z_i, and its minimum absolute integer value is zero if z_i odd and one if z_i even; use the elementary sum-of-squares decomposition. The split minimum is attained independently on all ports. Each shared material occurs three ports, plus its own physical coordinate once. Hence ANY full actual integer exact chart point with repeated shared phase z has physical centered energy at least

    L [ (17/2) sum_i (z_i-1/3)^2 + (3/2) #{i:z_i even} ].

For true projected base equations A0 z=1, sum z=n_s/3. Put E_ex=sum_i z_i(z_i-1)>=0, a genuine integer base excess. Then sum_i(z_i-1/3)^2=2n_s/9+E_ex. Also

    #even(z)-2n_s/3 = sum_i(z_i-I[z_i odd]) >= - E_ex,

since z_i-Iodd+z_i(z_i-1)=z_i^2-Iodd>=0 for every integer. Thus every such physical integer chart point with arbitrary private split phases satisfies

    E_phys >= L(26 n_s/9 + 7 E_ex)
           = 2N/9 + 7 L E_ex.

In particular a verified base integer-excess lower c n_s>0 (e.g. actual lattice energy certificate) becomes full physical repeated-SHARED, private-UNRESTRICTED chart energy gap >=(7c/13)N. It does NOT require private split vectors to be repeated, which could be false even on exact Boolean words.

Combine this with the nonlinear recourse of Sections 3--6 when the actual base has a verified uniform recourse modulus to its accepted integer chart. For arbitrary near legal full physical x, construct the repeated shared integer corrections and independently repaired private groups, giving a full exact integer word Y in that restricted chart. Its energy lower above and the actual legal E(x)<=2N/9 force a squared distance gap by the usual triangle inequality. With bounded measured base recourse F(q)/n_s->0 as q/n_s->0, L growing, switch fraction vanishing, and N/N_s=13, the computed full squared correction/N->0 for arbitrarily small physical near-defect fractions. This contradicts the fixed chart energy gap, and hence gives a conditional fixed physical legal gap transfer even though the full raw exact integer chart could have nonrepeated shared directions. This is a true nonlinear recourse theorem on the coherent-region distribution, not an all-instance base solver or unconditional reduction.

## 8. Strict D=0 private-variation separation from fully repeated projection

Assume the old base has ANY Boolean exact target and L is even. Repeat that shared phase across all shared material sheets; every coherent lifted region then sees one selected port and two zero ports, regardless of external iid permutations. For the selected port, private copies equal1 and split p=q=0. For each of its two zero ports, copies equal0 and choose p,q complementary, with p=0 on exactly half the region sheets and p=1 on the other half (q reversed). All actual13-row regions exact, so the complete physical word is Boolean exact and legal D=Q=0. In each such varied split pair, every fully repeated physical assignment (constant on every old region-private label type as well as shared types) differs in at least L positions across the two split material fibers, because each has L/2 zeros and L/2 ones. There are two such split pairs per base row type, giving

    Hamming distance to ANY fully repeated physical word >= 2 n_s L = 2N/13.

For odd L the same argument gives 2 n_s (L-1); exact stated carrier uses even L. This lower does not rely on hidden target search; it is a verified existence/control word on a base YES. The grouped projection, by contrast, has zero shared movement for this word and preserves its private splits, so can be the identity. Thus a uniform distance-to-fully-repeated ALL physical word theorem from the fully iid law cannot be extended to this coherent-region law; one needs the explicitly shared-level conclusion and local retraction. This is a strict separation at D=0, not a computational hardness or raw highgirth claim.

## 9. Audits and scope

Graph independently audited the specific 13-row algebra: proper degrees, port projection, private change square coefficients (6,4,10), sum factor19, actual weight identity and legal bound, and even-L strict split variation; PASS. C4 independently audited the generalized fractional Shearer exact cover entropy cancellation, iid typed-port binomial exponent square, weighted count balance, actual private-section image condition and sum factor6; PASS. The numerical Hellinger constants and iid type-profile counting were independently audited in the preceding typed majority theorem; here the region multinomial profile count explicitly replaces 8 per row by 2^{d_r} per actual region, and the weights sum n_s exactly. No claim of high raw girth (fixed regions have short cycles), independent random interior incidences, arbitrary raw region parser, universal favorable region ports/loads/base recourse, or NP inclusion. The point is a mathematically verified multi-level coherent-port lift and robust local reconstruction that can keep private degrees genuinely independent.
