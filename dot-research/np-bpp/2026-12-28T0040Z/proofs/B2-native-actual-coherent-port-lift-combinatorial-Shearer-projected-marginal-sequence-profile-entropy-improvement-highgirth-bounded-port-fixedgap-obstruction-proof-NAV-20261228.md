# Coherent-port lifts: combinatorial Shearer marginal-profile count and a highgirth sparse-port gap obstruction

NAV, 2026-12-28. Addendum to the coherent-region iid external-port lift, fractional projected triple cover and local integer recourse theorem. The first part removes its exponential full regional joint-profile counting overhead: only ACTUAL projected triple marginal sequence profiles need be counted. The second gives a precise limitation of using large coherent private regions with bounded port count to obtain high-RAW-girth fixedgap NO: a concrete legal physical word is always available with defect equal to the shared-port material count. No generic parser or solver, no highgirth random execution.

## 1. Exact model and shared sequence cardinality without full regional joint types

Retain the exact coherent-region model: n_s actual shared material types, each occurring in precisely three external port incidences; L coherent copies of every region type; independent uniform permutations ONLY on each external port incidence. For each actual region r with d_r distinct port slots, a verified family of projected triples C of port slots has positive rational weights lambda_{r,C} satisfying exact fractional coverage 1 of every port. Remove zero-weight triples and combine duplicates before counting. There are T_V distinct positive-weight projected triple scopes across all base regions (scopes include their owning region). Sum of weights across all regions exactly n_s, because sum_r d_r=3n_s. Each port's actual bit sequence across region copies has the marginal count of its shared material fiber.

Fix the SHARED column count profile k_v in [0,L] for every shared material fiber. Fix ONLY the actual eight-count marginal type profile (L observations of a triple of bits) for each projected triple C, with distribution P_{r,C}; do not fix/enumerate the whole d_r-bit joint regional type. For a fixed shared physical word of those fiber counts and a particular region type, its d_r external port bit sequences are independent uniform sequences of their prescribed individual counts, by the exact external iid permutation law. Let S_r be the set of ordered port SEQUENCE tuples (each coordinate is a whole L-bit sequence) consistent with all the prescribed projected triple marginal count profiles inside that region, including the single-port counts. If S_r empty the profile event probability zero.

If S_r nonempty, take the uniform law on this finite set of actual sequence tuples, so entropy of all d_r sequence variables is exactly ln |S_r|. Weighted Shearer on SEQUENCE coordinates, not on single-sheet bits, gives

    ln |S_r| <= sum_C lambda_(r,C) H(sequence variables of slots C).

Proof exactly as chain rule with coordinate cover1: each triple's conditional entropy given its own earlier slots at least that given ALL earlier sequence slots; sum weights covers each slot once. A triple of port sequences is an ordered length-L sequence of triple bit patterns. For its prescribed marginal count type the number of such sequence triples is exactly Multinomial(L; n_{r,C,sigma}), because that ordered pattern sequence uniquely identifies the three bit sequences. Hence its support size at most this multinomial, giving the ACTUAL combinatorial cardinality upper

    |S_r| <= prod_C Multinomial(L;n_{r,C,sigma})^(lambda_(r,C)).

This bound remains exact as an inequality with arbitrary nonnegative rational fractional weights; overlapping triples are not assumed independent. It does not require enumeration of the exponentially many full regional tuple types. If the supplied marginal profiles are inconsistent, S_r empty as handled above.

For the fixed shared word, the probability of these marginal count profiles on the region is |S_r| divided by the product of its single-port binomial sequence counts, because the external port sequences are independent uniform. Different regions use independent external permutation variables. Multiplying these probabilities and the number prod_v Binomial(L,k_v) of shared physical words having the fixed counts yields

    E[number shared words with these marginal profiles]
        <= prod_(r,C) Multinomial(L;n_{r,C,sigma})^(lambda_(r,C))
           / prod_v Binomial(L,k_v)^2.

The denominator square uses precisely the three actual incidences per shared material, counting its initial word choices once. No private word factor, no full-region profile factor, no virtual independent variable. This is valid even when private completions are numerous or impossible; the counted object is the shared word only.

Using the usual entropy multinomial upper and binomial lower, define actual projected triple entropy

    J_(r,C)=(2/3) sum_(port j in C) h(p_{v(j)}) - H(P_(r,C)),

with natural logs. Exact cover1 and three actual shared incidences per type give

    sum_(r,C) lambda_(r,C) (2/3) sum_(j in C) h(p_{v(j)})
       = 2 sum_v h(p_v).

Consequently the expectation bound is

    <= (L+1)^(2 n_s) exp(-L sum_(r,C) lambda_(r,C) J_(r,C)).

There are at most (L+1)^n_s shared count profiles, at most (L+1)^8 marginal histograms per actual projected triple, and T_V such scopes. Thus set

    tau_marg = (4+8 T_V/n_s) ln(L+1)/L.

The expected number of shared binary words with weighted average (sum lambda J)/n_s > tau_marg is <=

    (L+1)^(3n_s+8T_V) exp(-L n_s tau_marg)=(L+1)^(-n_s).

By Markov the complementary uniform event holds with probability >=1-(L+1)^(-n_s) on the exact iid-port lift. It holds simultaneously for ALL shared words, hence for ALL physical words of ANY private choices on that sampled graph. There is no extra entropy for hypothetical local extensions or target-dependent private assignments. The counting argument is analytic; the algorithm does not enumerate these profiles.

This is stronger than the previous full joint regional profile counting tau=(4+sum_r 2^{d_r}/n_s) ln(L+1)/L when large regions have sparse or even polynomial many projected triple scopes. Indeed for distinct triples, T_V<=sum_r binom(d_r,3)<= (sum_r d_r)^3=(3n_s)^3. Thus sufficiently large polynomial L in n_s can make tau_marg small even with polynomially large d_r, unlike the full-region tuple prefactor. For a sparse cover T_V=O(n_s), tau=O(log L/L), as sharp in order as the original purely cubic row lift. This is a probability/exponent improvement, not a guarantee of local repair or a raw parser for growing regions.

## 2. Previous all-word majority/projection and repair theorem now with improved tau

On the uniform marginal entropy event, the previously independently audited local parity entropy identity applies directly to each actual triple marginal: sum_pair I =3 J+sum H(parity error|pair). Sum with lambda; total weight n_s, so weighted Jensen bounds the average pair information by 3(tau_marg+h(delta_V)), where delta_V is the true weighted virtual parity fraction. The earlier Hellinger count-one lemma and exact port cover give uniform shared majority fraction

    a_S <= min(1/2, 11 eta_V+16(tau_marg+h_+(delta_V))),

where eta_V is the true weighted virtual INTEGER defect fraction and h_+(d)=h(min(d,1/2)) nondecreasing. Every shared material type has three port occurrences, so its ambiguity counted exactly3; no substitution of actual physical row degree for a differently weighted virtual degree. This is exactly the previous coherent-region majority theorem with the BETTER tau_marg. All original region local defect ownership conditions are still required to relate eta_V to physical row defects. Adaptive typed external port switches affect at most two slots of one incidence type, and cover weight1 gives at most two total weighted virtual defect/parity changes per switch; apply original iid entropy event with the corrected fraction 2K/N_s. The final majority/trim projection and local actual integer recourse remain as in the preceding theorem. No arbitrary internal switches or raw unidentified grouping.

In particular this improvement opens a possible route to growing port counts without an exponential entropy-profile prefactor. It does not reduce the measured physical-to-virtual failure loads, local integer section/recourse norms, or prove a gap-preserving highgirth coherent-region construction. The following limitation shows why growing port counts are necessary for the intended highgirth fixed-gap use.

## 3. A concrete legal all-zero-shared word upper bound, regardless of source consistency

Assume every actual coherent region has at least ONE genuine Boolean local exact assignment (ports can vary independently between regions when choosing these local assignments). This is a natural premise for a compiler intended to preserve arbitrary Boolean YES source assignments: an inherently local NO region cannot be present in such a YES compilation. Keep the exact weighted onehot projected triple cover; every projected triple is actually true on all those local exact Boolean words, whether through integer projection or separately verified Boolean semantics.

For EACH actual region sheet choose any such local Boolean exact word. These choices may be mutually inconsistent on shared material values; do not attempt to equate their port choices. Retain only their PRIVATE coordinates. Set ALL actual SHARED material bits globally to zero.

In a locally exact region word, summing its projected onehot triple equalities with the exact cover weights counts every port bit exactly once. Hence its number of selected ports is

    sum_ports a_j = sum_C lambda_C = d_r/3.

Every selected port has one actual local row incidence. Since that row was exactly count1, no other selected port or private member in the same row can be one. Setting all shared physical bits zero therefore destroys exactly ONE distinct local row per previously selected port, each changing count1 to count0. Rows with originally zero ports or no selected port stay count1; private bits are unchanged. Across all actual region sheets the number of failed rows is EXACTLY L sum_r d_r/3=N_s, all zero-count rows:

    Q_phys=D_phys=N_s.

Furthermore this word is physically legal. Direct total cubic identity gives 3W=N-N_s, so

    W=(N-N_s)/3 <=N/3.

Equivalently in each chosen local exact word, sum of local row counts m_r = selected ports d_r/3 plus 3 times private weight; since m_r=p_r+d_r/3 by physical degree, private weight equals p_r/3. Thus after zeroing all shared materials total physical weight is precisely (N-N_s)/3. There is no assumption on satisfiability of the global base source. It follows for EVERY such coherent-region inventory (iid or arbitrary external wiring) that

    D_min/N <= N_s/N,

where D_min is the minimum actual LEGAL native parity defect. This explicit upper is stronger than merely saying a few external bad rows may change; it is a true physical word, with exact counts and legality. A fixed positive gap beta requires shared material FRACTION N_s/N>=beta. If region interiors grow while the external shared shore becomes a vanishing fraction, no matter how hard or unsatisfiable the projected base, this type of local private completion cannot produce a fixedgap physical NO. No entropy or expansion premise is needed for this upper. If only local Boolean feasibility with no true weighted cover, a weaker bound D<=3N_s still follows by the same port incidence counting, but the exact N_s bound uses the stated complete cover.

## 4. High raw girth forces large coherent regions under a genuine projected INTEGER onehot relation

Now assume actual final raw physical incidence graph has Berge girth g tending to infinity (physical incidence-graph girth >=2g). For every region counted here require it be connected and nontrivial with at least one private label and positive port count, and have at least one projected proper triple of distinct actual port material IDs whose onehot equality is valid on its ENTIRE nonempty local INTEGER affine chart. This is stronger than a projection requiring Boolean semantics or additional exact-only pins. We explicitly use this direct integer identity assumption. No arbitrary virtual/inferred relation with no original-row linear provenance is inserted.

Since the local integer affine chart is nonempty and its homogeneous integer kernel spans the real/rational kernel of its integral row matrix, any such affine linear projected identity holds on the entire local rational affine chart. Its homogeneous coefficient vector lies in the rational row span of the actual local rows. Thus there is a DIRECT actual row combination, supported only on physical rows of this region, whose material boundary is exactly the three selected ports with unit coefficients (zero other ports/private variables). To see the affine constant, evaluate the equality at an actual integer particular local solution; it is one, as required. In the full physical inventory these port labels are actual material IDs with the indicated distinctness. We do not reconstruct unknown outside rows or assume a Boolean relation has this linear certificate.

This combination cannot be a scalar multiple of one actual row: that would require a local row consisting of those three boundary port slots. Each port appears in exactly one local row and thus is a degree-one leaf of the local incidence graph. A row consisting entirely of ports would be an isolated star connected component INSIDE the region, contradicting its connected nontrivial private interior. By the earlier Graph independently audited actual low-boundary Moore support theorem (k=3, raw Berge girth g>9), such a nonsingle direct row combination contains at least

    M_g=3*2^(floor((g-1)/2)-2) >= (3/8)2^(g/2)

actual physical rows (use the weaker absolute constant). Hence this actual region sheet has at least M_g rows. Same applies to every such region type/copy. Zero-port isolated components or trivial boundary-only rows are NOT covered by this counting premise; a connected multi-region full inventory cannot have an isolated zero-port private region, and trivial exterior rows should be handled separately. We give the clean all-nontrivial-region bound next.

If all R base regions satisfy these premises, m_r>=M_g, so

    N_s/N = sum_r d_r / (3 sum_r m_r)
           <= average_r(d_r)/(3 M_g).

Combining the explicit legal all-zero-shared word of Section 3 yields

    D_min/N <= average ports per region/(3 M_g).

Thus any fixed beta>0 legal physical gap requires average ports per nontrivial region at least 3 beta M_g. In particular if port counts are uniformly bounded as raw g grows, such coherent-region constructions cannot give a fixed positive physical gap, even if the projected source is unsatisfiable. To use this grouped route for actual logarithmic raw girth and fixedgap reduction, one needs growing dense-port regions, or a genuinely different composition that evades the stated separately Boolean-satisfiable local regions, or allows other region types not satisfying these premises. Trivial boundary-only actual rows can contribute a nonvanishing shared shore; the displayed ratio with M_g is not claimed for those trivial types. The whole-word upper D<=N_s itself still holds whenever the Boolean feasibility and true fractional cover assumptions hold globally.

The improved marginal-profile entropy proof of Sections 1--2 removes one combinatorial issue from dense-port regions: polynomially many supported triples suffice for the profile count even when a whole region has polynomially many ports. It does NOT supply local integer recourse of favorable norm or a robust virtual failure charge on such dense highgirth regions, nor construct such regions. Thus this is a precise conditional obstruction and a possible path requirement, not a proof of a new highgirth compiler or a barrier to arbitrary native reductions.

## 5. Scope and audits

Graph independently audited combinatorial Shearer on whole port sequence tuples, exact weighted cover1, nonempty integer chart row-span premise, local degree-one ports/connected nontrivial exclusion of a boundary-only row, actual Moore witness support, and exact legal all-zero-shared D=Q=N_s counting; PASS (emphasized exclude zero-port isolated/trivial components from the M_g average). The projected triple histogram improvement preserves the independent external port law, actual local weighted physical ownership, and Hellinger constants of the preceding theorem. No direct linear proof is assumed for a merely Boolean inferred triple in Section 4; that weaker case would need different structural reasoning. No generic large-port acquisition, arbitrary recourse norm, raw parser, universal fixedgap claim or NP inclusion. No new raw run.
