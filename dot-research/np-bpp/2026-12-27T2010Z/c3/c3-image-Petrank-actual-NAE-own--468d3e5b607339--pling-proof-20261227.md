# Actual NAE policy SCC partition factorization, local marked marginals, and one-vertex signability-deletion exact count

2026-12-27. This strengthens the Pólya cycle-negative owner determinant and marked return-option counting theorems. The unpinned true witness partition factors over actual owner SCCs because each component's exact owner-bit sum is independent of all downstream terminal bits, even with asymmetric paid options. This permits arbitrary many distinct non-signable SCCs so long as each meets a **one-vertex deletion plus marked-pin return** certificate. It also yields a reverse-topological local determinant formula for global single-bit marginals when requisite local return signings exist, without adding a return edge across several SCCs. A strict actual signed NAE source with complete bidirected triangle owner graph is provably NOT Pólya-signable but admits deletion-one acquisition and has exact soft partition polynomial. No arbitrary SCC signability or deletion certificate, no generic source solver or NP inclusion.

## 1. Actual owner witness law and SCC constant normalization

Retain preceding exact actual NAE owner format: distinct actual root x_i per NAE factor i; ordinary witness option i->j when another literal port is the owner x_j, with actual XOR label c and nonnegative rational weight. Terminal option references actual root outside all owners (fixed or free). Its witness is true iff signed opposite XOR relation holds. Optional paid local factor can be symmetric λ per owner phase or asymmetric λ_{i,b}; all true witness choices and paid alternatives accounted. The true weight on owner word x is product_i (λ_{i,x_i}+sum true actual opposite-witness weights), where symmetric λ uses either bit. External providers outside owner set may be fixed; other free nonowner bits are counted. This law is not the raw truth-only #SAT distribution.

Form SCCs of the simple ordinary actual owner graph (positive support; zero-weight options can be ignored or included conservatively without harm to exact partition). For an SCC C, regard all actual other-owner roots in downstream SCCs, and actual nonowners, as FIXED terminal roots for the local factor product over i∈C. The local physical witness choices entering those outside roots are still actual signed options with same weights. Define Z_C as sum over x_i, i∈C, of local product given those fixed outside root values.

**Claim: Z_C is independent of ALL those fixed outside bit values**, even before assuming signability. Proof: expand the product into one actual witness/paid option per row in C. Its selected ordinary interior arcs form a functional graph. Each component either feeds an even physical-label cycle (two phases; odd cycle0), a terminal option whose actual outside bit fixes its owner phase and all predecessor bits uniquely, or a paid root (two phases symmetric, or total of two phase-specific paid weights). These true assignment counts and weights depend on selected interior cycle labels and paid/root option weights only, never the bit values of outside terminal roots. Even if multiple terminal components reference the same actual downstream root, with its bit fixed each has unique consistent tree assignment and does not constrain the root further. Sum over actual policy choices yields independence. No claim of independence of the actual RANDOM owner bits across SCCs.

The condensation digraph of SCCs is acyclic, arcs directed owner->witness dependency. Integrate SCCs in SOURCE-FIRST topological order (no incoming among remaining SCCs). No outside remaining factor uses roots of that source SCC, so all occurrences of its owner variables in the remaining product are in its local factors or internal cycles; summing them out multiplies Z_C, independent of downstream bits. Repeat. Any finally free original nonowner root bits contribute uniform factor two each since the remaining expression constant. Thus exact global partition

  Z_full = 2^f * product_C Z_C,

where f number of actual free nonowner roots. This identity holds for any local graph signability status, but efficient local counts need proved backend. When sampling owners, use REVERSE topological order: sample free original nonowners uniformly first, then sink SCCs and predecessors conditional on already known downstream bits. Since every upstream normalizer constant, no omitted influence from not-yet-sampled predecessor SCCs: normalized global conditional law on this component with known downstream is its exact local conditional witness law. This gives genuine product-normalizer/reverse conditional sampling, not an independence approximation.

If a local SCC ordinary support is already Pólya cycle-negatively signable, preceding determinant oracle computes Z_C exactly with its outgoing arcs now real fixed terminal witness options (no contribution to offdiagonal outside C), including asymmetric paid λ0+λ1 diagonal. Compute using any fixed values of actual downstream bits because count independent. During sampling use their actual drawn values and the local determinant policy sampler.

## 2. One-vertex deletion local acquisition beyond signable supports

For an SCC C that is not itself signable, try a true owner vertex s as a deletion modulator of size1. Remove its factor from the local product, leaving its actual owner root x_s as a terminal bit for other factors; fix x_s=b (both possible real values tested). The genuine remaining owner graph is the actual induced SCC interior graph C\{s}, with arcs previously into s now fixed terminal options (actual signed labels retained). It can be disconnected. Require this remaining ordinary support Pólya signable (test and construct via primary Robertson--Seymour--Thomas algorithm: "Permanents, Pfaffian orientations, and even directed circuits", Annals of Mathematics 150 (1999), 929--975, https://arxiv.org/pdf/math/9911268 , Algorithm9.7 plus §1.1 signing correspondence, diagonal normalization as preceding proof).

Its determinant computes true partition Z_rest(b); base count independent of terminal bits, including b, but keep b in conditional sampling/queries. Now insert removed factor i=s's actual local bracket by expansion into one paid or witness option, conditioned x_s=b:
* PAID term weight λ_{s,b} (λ_s symmetric). No further requirement: contribution λ_{s,b} Z_rest(b).
* A witness to a root outside C (downstream or original nonowner fixed for local evaluation). Its actual bit known v. If b XOR x_v equals the actual required c, contributes w_e Z_rest(b); otherwise zero.
* A witness to another owner j in C\{s} imposes EXACTLY ONE additional pin x_j=b XOR c_e. Its contribution w_e times the true one-pinned rest partition Z_rest(b; x_j=b XOR c_e). No hidden pin set or fixing an arbitrary prior witness policy.

Compute the last quantity by the preceding exact marked terminal-return determinant theorem on the signable rest graph, requiring every needed restricted return support signable. Those return tests are polynomial in actual forbidden/signing chart size; their graph support depends on pinned terminal labels only through arc presence, not the value b or requested pin bit. Paid asymmetric weights are split into their two fixed-phase terminal options when needed; all actual terminal options to s and other fixed outside roots treated separately with real weights. Ordinary parallel witness copies retain labels.

Summing these nonnegative contributions over actual s options and both b=0,1 gives EXACT local Z_C. This is just expansion and conditioning of the true factor product, not a linear relaxation. We may compute local normalization using any fixed outside bits, and sample later given actual values. If any needed marked rest partition certificate fails, this chosen deletion candidate UNKNOWN (unless that term is identically zero from its option weight). Try all actual s in C, polynomially many, and verify all required signings on its actual restricted return supports; if some candidate passes, compute local count. No generic existence of deletion-one modulator or of all marked return signings. SCCs may be large, but this test uses polynomial determinant calls, not enumeration of owner truth words or cycle families. Different SCCs can each have their own s; the total number of non-signable SCCs need not be bounded.

### Sampling the deletion SCC

For a local component with positive Z_C, enumerate its nonnegative term weights just described for actual downstream bits. Sample (b, selected option of s) proportional to its exact contribution, or choose any positive term for existence. Set x_s=b. If selected option is paid or a compatible outside terminal, sample remaining factors using ordinary signable determinant policy conditional sampler. If selected option witnesses through remaining owner j, sample rest conditioned on the single REAL owner pin x_j=b XOR c by previous marked-pin sampling theorem. Its signings on restricted return supports survive all further option deletions, so exact rowwise conditional masses valid. Actual truth bits and choices reconstructed jointly with one selected s option; all phase-dependent paid weights preserved. This samples precisely the local normalized truth/witness law because of direct factor expansion and conditional count equality. Use reverse-topological SCC sampling of §1 for global draw; no need to fix a downstream assignment inconsistent with previously drawn factors.

For a larger deletion set of k owner vertices, expansion would produce up to k owner pins in the remaining graph, and the present single-pin theorem no longer sufficient. We do not silently iterate a one-pin determinant formula as if another pin retained the same product law. Scope is checked one-deletion per SCC.

## 3. Local signed-spin response and exact reverse-DAG marginal DP (signable SCCs)

Even if one only wants a true global single-owner bit marginal, the earlier marked-return determinant on the WHOLE graph might require augmenting signable supports across several SCCs. A local linear-response identity avoids that requirement under local checks.

Assume for the SCCs of interest their ordinary support signable AND every needed local marked-return restricted support signable for each desired owner bit query. Compute local Z_C>0 (if global partition zero, no normalized law). For actual s∈C and fixed outside bits y, the imbalance

  I_{C,s}(y)=sum_(x_C) (-1)^(x_s) * actual local product

has exact affine dependence on OUTSIDE TERMINAL SPINS:

  I_{C,s}(y)=γ_{s,0} + sum_v γ_{s,v} (-1)^(y_v),

where v ranges distinct actual roots outside C reached by terminal witness options; these include downstream owner roots and actual global nonowners, fixed or free in global sampling. The coefficients γ computed entirely by the preceding marked determinant terminal-return differences on the LOCAL component, not presumed known. Proof by policy interpretation:

For a consistent fixed policy, if marked s's dependency reaches a local even cycle or symmetric/free paid owner, its two free phases give zero spin imbalance. (In computing conditional local law all outside roots fixed, so real terminal roots do not count as free within C.) If reaches a particular outside terminal witness option t->v, then x_s=y_v XOR (actual terminal label XOR path labels). Conditional local assignment count independent of all terminal bits, so its contribution to I equals its nonnegative weight-count times (-1)^(path label XOR terminal label) times (-1)^y_v. Exactly one such terminal option lies at end of s's path; no double counting. If it reaches fixed-phase paid alternative, contribution constant with its own phase. Sum across policies gives the displayed affine identity; importantly no products of two outside spins enter a ONE-mark imbalance.

To acquire γ_{s,v}, for each actual terminal option to v compute marked-return Δ from earlier theorem for request x_s=0 and terminal root bit assigned0. Its path-selective difference equals signed total weight of precisely those policies whose marked owner reaches that option. Other terminal values can be fixed arbitrary because count/path sign coefficient independent of them. Sum these Δ by actual v label. For phase-dependent fixed paid terminal options, compute same Δ using their specified real bit and sum into γ_{s,0}; symmetric paid can be left free and contributes zero. t=s terminal direct ± restricted count as before. Every Δ compares determinant of terminal-restricted and one-return replaced graph; extra signability only of corresponding LOCAL restricted support checked, not augmented graph across SCC boundaries. When flipping y_v, returning label flips physical cycle parity and thus Δ sign as formalized by path proof. This directly verifies affine response coefficients, no numerical interpolation assumption.

Then normalized true conditional expectation is

  E[(-1)^x_s | downstream/nonowner actual bits] = I_{C,s}(y)/Z_C.

Under full true joint law, distribution of C given downstream bits is its normalized local law because all upstream source factors have constant integrated normalizers from §1. So by exact expectation,

  E[(-1)^x_s] = (γ_{s,0}+sum_v γ_{s,v} E[(-1)^x_v])/Z_C.

Compute in reverse topological order (actual downstream values' expectations already known). Fixed original nonowner bits have spin ±1, truly free original nonowners uniform (global constant response), mean0. Need only one-bit expectations; no independence of downstream bits assumed, linearity sufficient. Multiple external options to same downstream root share the SAME bit and coefficient correctly sums; do not treat independent. Exact rational arithmetic polynomial: each local coefficient computed by polynomial determinant calls and local sign tests; all normalizers rational with polynomial bits. Acyclic DP paths multiply local denominators at most once per visited component, so common product over all components is a polynomial-bit bound after clearing local denominators (or directly observe true marginals are ratios of finite weighted partition sums of polynomial-bit products). If a required local normalizer zero, global partition distribution undefined; report zero, not marginal.

This obtains true GLOBAL single-bit marginals on a measured family while only checking return graphs within actual SCCs. It does not require signability of a large modified graph with return edge across SCCs; no claim the local test is strictly weaker in every graph, simply different acquisition. This local marginal theorem is stated for directly signable SCCs with marked-return oracle; a one-deletion SCC count from §2 is not automatically equipped with every such local marginal (could require two simultaneous pins in its rest graph). We do not infer all moments or multivariate independence.

## 4. Strict actual non-Pólya control solved by deletion-one count

Use three actual semantic Boolean roots x,y,z and three distinct signed NAE3 factors on that same triple:

  NAE(x,y,z) owner x,
  NAE(x,y,NOT z) owner y,
  NAE(x,NOT y,z) owner z.

These are six distinct actual complementary proper OR3 rows. Full owner matching given, all other ports owners, no terminals. Ordinary owner graph complete bidirected triangle. It is NOT auxiliary cycle-negative signable: the three ordinary two-cycles require product of their edge signs each−1; multiplying gives product all six signs−1. But two opposite directed three-cycles also exhaust those edges, each required −1, giving total +1, contradiction. This is a true obstruction to the base determinant method, not a source unsatisfiability statement.

Take unit true witness weights and common symmetric paid value t. Delete owner z (last factor), fix z=b. Remaining graph on x,y has only the two opposite ordinary arcs (both actual label1); it is signable. Its possible marked return supports also have only these two distinct ordinary endpoints and at most the one two-cycle; every required marked return test signable (no self-loop special case needed, handled direct). Therefore one-deletion theorem applies.

For b=0 the first two factors' product over x,y values 00,01,10,11 is respectively

  t(t+1), (t+1)^2, (t+2)^2, t(t+1),

by actual opposite-witness count relative to owners x,y. So Z_rest=4t^2+8t+5. Third factor owner z witnesses x=1-b (literal x opposite z) or y=b (literal NOT y opposite z), plus paid t. Under b0, each one-pin rest partition (x1 or y0) is (t+2)^2+t(t+1)=2t^2+5t+4. They are exactly the true pin counts acquired by marked return theorem. Complement symmetry gives same values for b1. Consequently full actual witness polynomial is

  Z = 2[t(4t^2+8t+5)+2(2t^2+5t+4)]
    = 8t^3+24t^2+30t+16.

Direct finite truth check: of eight actual words, 011 and100 satisfy all three NAE and each owner has two opposite witnesses, so both contribute (t+2)^3. Each other word violates exactly one factor and the remaining two have one witness, contribution t(t+1)^2. Sum 2(t+2)^3+6t(t+1)^2 is the displayed polynomial. Thus exact positive t0 count16 on a NON-signable base, successfully counted by one-vertex deletion + conditional marked partition, not mere extra signable example. This is a fixed analytical raw semantic control, no parameter tuning. Root may independently enumerate and compare exact determinant values.

### Actual proper balanced exact-five realization of this control

The six semantic OR3 rows are actual proper distinct, root degree6 (each three complementary NAE pairs contributes3+/3-), not directly exact-five. Apply already verified occurrence-clone equality/forced-false/filler compiler:
- 18 actual occurrence clones (one per physical semantic position), six-copy path for each of 3 semantic roots, total15 real equality links. 30 guarded proper binary rows, with 30 fresh private f guards and their independent 4-variable 5-row true forced-false gadget (120 guard vars,150 forcing rows).
- Old actual vars 18+120=138; old rows6+30+150=186. Missing degree slots 5*138−3*186=132 divisible3; each old root sign degree compatible with 3/2 (interior clone2 links plus semantic, endpoint one link plus semantic; guard f degree4,a/b5,c2).
- Add132 pad rows on actual missing signs and264 fresh roots. Partition fresh roots into88 triples; each four filler rows with true allzero backfill; added352 filler rows.
- Total actual n=402,m=670=5n/3, proper distinct physical clauses, every root balanced exact-five. All semantic words have their consistent actual clone/guard/pad/filler representation; true semantic SAT projects iff full physical SAT. The raw alias parser of earlier theorem can recover the three actual semantic root classes and six paired core rows on this intended format.

The witness polynomial counts true semantic owner bits with actual witnessing choices, not multiplicities of arbitrary physical helper completions or physical near words that cheat on equality. This physical control is an actual verified ordinary source on which the new count backend applies to its true semantic chart, not claiming uniform full auxiliary #SAT counting. This is a genuine non-Pólya semantic support solved by the extension.

## 5. Scope

The exact count and local single-spin law exploit genuine SCC conditional normalizer invariance from functional truth policy counting. The one-deletion backend uses exact marked return counts, not a high-order marginal assumption; local marginal recurrence uses only linear single-terminal spin contributions, not downstream independence. More than one deletion per SCC or multiple simultaneous pins require further joint counting beyond the present proof. No generic small signability-deletion state, no arbitrary signed NAE raw acquisition or NP inclusion. Classical Pólya/RST and earlier actual owner determinant/marked pin formula credited. Independent audit requested. Analytic actual control only, no new random rerun.
