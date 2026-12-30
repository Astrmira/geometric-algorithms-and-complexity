# Rank-free stochastic structure certificate: actual matching parity mixing and weighted information-set base packing

2026-12-27. This extends C3's actual signed pair/Pfaffian/Walsh partition and C7's exact radical-class estimator variance identity. It combines real matching probability, finite binary code weight enumerators, linear matroid (fractional) base packing, and collision entropy. It gives a **mechanical polynomial structure test** for the high-rank variance collision factor, independently of an explicit twin-chord family. A separate sign-ratio certificate is needed, since real signed partitions can cancel exponentially. No universal favorable code/mass/sign bound, hard source solver, or NP inclusion. A concise endpoint-cycle invariant explains one limitation of merely independently replicating source cores.

## 1. Actual nonnegative matching law and uniform character decay

Take the actual nonzero pair edges E of the C3 construction (possibly parallel actual root-labelled edges, never merge their identities here). Two edges conflict iff they share a physical row endpoint. Let W be its line/conflict graph on the edge IDs, maximum degree Δ. This is mechanically calculated from actual row IDs; bounded source occurrence gives constant Δ. Every matching is an independent set of W. Assign each edge positive activity s_e=|w_e|, and define the genuine absolute matching probability

  π_abs(M)=Π_(e in M) s_e / Z_abs,
  Z_abs=Σ_actual matchings Π s_e.

Assume 0<s_e≤1, as in true witness partitions t∈[0,1] (zero weights discarded; pair correlations have modulus≤1). Unequal activities allowed, no uniform lower bound required for the weighted theorem. Put p_e=s_e/(1+s_e)∈(0,1/2], p_max=max_e p_e. Empty graph trivial.

Elementary local probability bound: conditional on all other actual edge indicators, an edge e is either blocked by a selected conflict neighbor, in which case probability 0, or free, in which case its odds of selection versus omission equal s_e by the weight-preserving bijection deleting that edge (two compatible possibilities differ only by e). Thus conditional selection probability≤p_e. Taking expectations over any partial history that does not already fix e gives the same inequality. In particular the conditional chance a given set of distinct still-unrevealed edges are all absent is at least the product of (1−p_e) by sequential conditioning on their absences, whenever previous history has positive probability. This does not require independence of the matching law.

For an arbitrary actual twist support T⊆E, bound its absolute parity coefficient

  φ(T)=E_abs[(-1)^|M∩T|].

Color the square of the actual conflict graph greedily into K≤Δ²+1 colors (if Δ=0, K=1). Graph-square degree≤Δ+Δ(Δ−1)=Δ², so any same-color edges have distance≥3 in W. Choose a color subset S⊆T with Σ_{e∈S} p_e≥(Σ_{e∈T}p_e)/K. Its edges have disjoint endpoints, and their blocker sets N_W(e) are mutually disjoint and do not include S.

Condition on all matching indicators outside S. Then among the unblocked S edges the choices are exactly independent Bernoulli p_e (since no edges within S conflict and each free choice multiplies activity by s_e); blocked ones deterministic0. All outside twist signs have fixed modulus1. Therefore the conditional absolute parity expectation is Π_{e∈S} (1−2p_e)^{I_e}, where I_e indicates that e's blockers are all absent (use 0^0=1 for p_e=1/2 blocked case). Triangle inequality bounds |φ(T)| by the expectation of this nonnegative product over the outside law, equivalently over the full matching law since I_e depends only on outside indicators.

Reveal each of the mutually disjoint blocker neighborhoods in a fixed order, conditioning on all previous revealed indicators. The earlier deletion/conditional probability bound gives

  Pr(I_e=1 | previous blocker history) ≥ (1−p_max)^Δ =: q0>0,

by exposing the ≤Δ new blocker edges sequentially, requiring each absent. This remains valid even if some blockers conflict with others or have already become forced absent. Since previous I values are measurable in that history, iterated conditional expectation yields

  |φ(T)| ≤ Π_{e∈S} (1−2q0 p_e)
         ≤ exp(−2q0 Σ_{e∈S}p_e)
         ≤ exp(−Σ_{e∈T} b_e),

where

  b_e = 2q0 p_e / K.                                                    (1)

All b_e are explicit nonnegative rational decay capacities, computed from actual activities and conflict degree/color bound. This is a **true matching parity mixing bound for any actual twist**, without a false assumption of unconditional independence. Positive activities may be extremely small: their actual small b_e enter rather than an unsupported uniform decay. For uniform lower p_min>0 and bounded Δ, this gives e^(−c|T|) with c>0 fixed. Repeated edges sharing endpoints are valid because W captures their conflict exactly.

## 2. Actual radical collision variance reduces to a binary code weight enumerator

Let B be the actual alternating crossing correction completion on these same edge IDs, with rank r and radical R. Let C=im_GF2 B=R^⊥ be its actual binary linear code on the p edge coordinates. Its members are all radical-quotient characters. For π_abs, the syndrome π(M)=M+R has probability vector μ on K/R. Orthogonality gives

  2^r Σ_q μ(q)² = Σ_{ell∈C} φ(supp ell)².

The prior exact estimator variance proof has h(q)=Σ_{matchings of radical class q} signed local weight h(M), H=Σ h(q), and V=2^r Σ h(q)²/H² if H≠0. Since |h(q)|≤Z_abs μ(q), we get

  V ≤ (Z_abs/|H|)² Σ_{ell∈C} exp(−2Σ_e b_e ell_e).                   (2)

Thus actual source estimator variance separates into an absolute matching **sign ratio** and a weighted binary-code enumerator. This is only an upper bound (the actual signed radical law can be far better, as the negative-path carrier proved); it does not substitute positive matching weights for the desired signed expectation. The parity decay proof uses the absolute law solely to bound its magnitude. It applies unchanged to the rational weighted pair geometry after true soft ferromagnetic port contraction, since every resulting |w_e|≤1 and actual conflict graph known.

## 3. High-rank collision control via disjoint information bases

Take a full-row-rank generator matrix G_C of the actual code C, r×p, computed by GF2 elimination on B. An information basis J⊆E (|J|=r) is exactly a column basis of G_C. The projection ell→ell_J is then a bijection C→GF2^r. Suppose there are L mutually disjoint actual information bases J_1,...,J_L. With uniform b_e≥c>0, drop all other edge capacities in the exponent (only enlarges the sum), and apply ordinary Hölder across the L factors:

  Σ_(ell∈C) exp(−2Σ_e b_e ell_e)
     ≤ Σ_ell Π_{i=1}^L exp(−2c wt(ell_{J_i}))
     ≤ Π_{i=1}^L [Σ_ell exp(−2c L wt(ell_{J_i}))]^(1/L)
     = (1+exp(−2c L))^r.                                               (3)

No independence of these coordinate projections asserted: each individual sum is exactly all r-bit words, and Hölder handles their correlation. If L≥constant·ln(r+1), collision factor is bounded, even r≫log² n. Since Lr≤p, this is a genuine high-redundancy code condition, not requiring small rank. It captures twin-chord repeated syndrome coordinates as a special case, but permits arbitrary distinct bases/mixed coordinate copies.

Disjoint basis number is mechanically testable in polynomial time by ordinary **linear matroid union** on L copies of the actual column matroid, each queried by exact GF2 rank. A union of size Lr exists iff it splits into L disjoint bases (each independent set size≤r). Try L up to floor(p/r), or use monotonicity/binary search. This is a standard algorithm on an actual verified generator, no optimization of the graph's unknown topology or hidden target.

## 4. Stronger weighted fractional packing and mechanical exact acquisition

The same proof works with measured unequal capacities b_e from (1). Let ℐ be the actual information bases of G_C. Choose any nonnegative rational multipliers θ_J for J∈ℐ satisfying

  Σ_(J contains e) θ_J ≤ b_e  for every actual coordinate e,
  T0=Σ_J θ_J.

For T0>0 apply generalized Hölder to factors exp(−2 θ_J wt(ell_J)), with reciprocal exponents θ_J/T0 (omit zero multipliers). The actual exponent is bounded by these factors by the capacity inequalities. Every J is a bijective information projection. Thus

  Σ_(ell∈C) exp(−2Σ_e b_e ell_e)
      ≤ (1+exp(−2T0))^r.                                              (4)

If T0=0 the trivial bound 2^r has the same formula. This is valid for overlapping bases weighted fractionally; no need round them to a disjoint packing. A fixed certified T0≥(ln(r+1)+c)/2 gives bounded collision upper factor exp(r e^(−2T0))≤e^(e^(−c)). Natural weighted robustness even if some local activities tiny.

The optimum T0 is mechanically obtainable by the actual fractional matroid base-packing linear program

  maximize Σ_J θ_J  subject to θ_J≥0, Σ_(J contains e) θ_J≤b_e.

Its dual is minimize Σ_e b_e z_e over z_e≥0 subject to Σ_(e∈J) z_e≥1 for every actual information basis J. For r>0 cap z_e at1 without loss: any formerly >1 entry contributed enough on every basis containing it even after capping, and objective nonnegative. Thus the dual is a bounded rational polytope in p variables, with 0/1 basis constraint coefficients. Exact separation of a candidate z is the ordinary greedy minimum-weight basis of the actual linear matroid (sort weights, use GF2 independence); if its cost<1 output that actual violated basis, otherwise all constraints met. The exact rational LP equivalence of separation and optimization (standard ellipsoid theorem) yields the dual optimum in polynomial bit complexity: all possible vertex denominators/numerators have polynomial bit bound from p×p integer 0/1 constraint submatrices, objective b rational, bounding cube explicit. Strong finite LP duality gives the same primal T0 and a sparse rational primal certificate (one may recover by standard separation-based LP dual construction; existence also suffices for the upper bound). Alternatively any exhibited collection of actual bases with verified rational capacities provides an independently checkable T0 lower certificate without using optimization. For r=0 the code has one word, collision factor1 directly.

This is a mechanical structure acquisition: no sampling tail or unknown variance required to prove the collision **part** of (2). It is not a generic guarantee that source topology yields large packing. A code with a private or low-redundancy frequency dimension can have small T0. The rank r need not be small when T0 is large. For a verified threshold one can upper approximate the scalar exp at rational T0 by elementary rational exponential bounds; favorable strict margins make certification exact.

## 5. Actual sign-ratio companion certificate and scope

Define the true sign of a matching by its signed product of actual edge weights times its root-local pairing Pfaffian sign. Then

  H/Z_abs=E_abs[sgn(M)] = 1−2 Pr_abs[sgn(M)=−1]

for the actual source partition sum (if a positive sign ratio lower is desired). A simple sufficient mechanical bound uses the actual sign events:
- for each edge with w_e<0, event e is selected, probability≤p_e;
- for each unordered pair of same-root pair edges with disjoint endpoints whose local port order crossing is odd, event both selected, probability≤p_e p_f. Indeed conditional on any subset including f=1, the deletion bound for e still holds; multiply their conditional probabilities. Only actual simultaneous pairs considered.

The local Pfaffian sign is precisely the parity of these same-root crossings, and the product signs precisely the parity of selected negative edges. Thus negative overall sign implies at least one of these events, no matter how dependent. Put

  U_bad = Σ_(negative e) p_e + Σ_(actual same-root disjoint crossed e,f) p_e p_f.

If U_bad<1/2, the actual mechanical certificate gives

  Z_abs/H ≤ 1/(1−2 U_bad).

This is conservative but rigorous and completely in actual weights/row IDs/port order. In the wholly sign-positive, local-sign-positive case U_bad=0. In mixed bounded-degree sources with many potentially negative events the bound may fail badly. Stronger exact local signed contractions (e.g. the earlier parity-block/even-star and negative-path carriers) can give much better actual sign or radical-class control and need not satisfy this absolute-sign criterion. In particular the preceding signed negative-path example has exponentially large Z_abs/H but low actual V by its separate signed twist ratio proof; (2) is only one sufficient route. No universal cancellation certificate.

Combining (2) and (4), any independently verified polynomial/quasipoly bound κ_abs≥Z_abs/|H| (or positive H case via the displayed union) and a verified large fractional information-base packing give

  V ≤ κ_abs² (1+exp(−2T0))^r.

This yields the conditional true partition estimator and median amplification of the prior variance theorem. If T0≥.5 ln(r+1)+O(1), the collision factor is constant even at growing rank. With κ_abs polynomial/quasipoly this is a corresponding stochastic algorithm for the relevant actual positive-t gap partition. Its input criterion is **polynomially checkable** through the matching activities/conflict graph and actual matroid LP plus a sign certificate; it does not merely assume a favorable unknown estimator variance. Failure of these sufficient tests gives UNKNOWN, not NO. Arbitrary adversarial sources can lack both favorable structure and sign bounds, so no generic solver or containment.

## 6. Protected cycle-sector replication invariant (scoped complementary limit)

The following exact fact explains why naive independent copy replication/interleaving cannot be presumed to generate the favorable entropy in §4. It is not a lower bound for all sampling or all reductions.

Take independent actual original source copies with no shared roots or rows, interleave their row orders arbitrarily but retain each copy's relative original order and fixed allowed polar completion B_i on its own pair coordinates. All cross-copy edges have distinct roots and disjoint actual endpoints, so their true correction cross block C_{ji} equals interval crossing parity. Let P_i be copy i's GF2 endpoint incidence on actual pair-edge IDs. For any endpoint-even vector x_i∈Z_i=ker P_i, cross-copy C_{ji} x_i=0: for a fixed chord of copy j, crossing with e in i equals parity of e's endpoints in that interval; sum over x_i vanishes at every actual row by P_i x_i=0. Thus B_ext x_i is supported only on copy i and equals B_i x_i there.

Let ℒ_i=B_i Z_i, an actual linear character subspace of that copy's own edge coordinate dual. The direct sum of all these ℒ_i (embedded on disjoint edge coordinates) is a subspace of im B_ext, since each is the image of corresponding endpoint-even vectors under B_ext, with no cross components. Original matching spaces and local signed weights factor independently across source copies, irrespective of global row interleaving (local order unchanged). Hence for l=(l_1,...,l_s) in that direct sum, its twisted local partition H_ext(l)=Π_i H_i(l_i), and H_ext(0)=Π_i H_i(0). With nonzero H_i at the evaluation in question, Parseval of the actual prior estimator implies

  V_ext = Σ_(l∈im B_ext) [H_ext(l)/H_ext(0)]²
        ≥ Π_i [ Σ_(l_i∈ℒ_i) (H_i(l_i)/H_i(0))² ].

Every term is a real square. If copies are identical with a fixed nonzero cycle-sector twist signal, the right hand has an exponentially growing factor in number of copies, even if other modes happen to be smoothed by interleaving. Local copy completions/order choices can change those signals; arbitrary solver or correlated-copy mechanisms not constrained. This is the same endpoint-homology protection principle as the earlier dummy-quotient invariant, strengthened here from rank to actual Fourier variance. It motivates genuine local signed contraction/low cycle-sector signal, rather than assuming independent replication is a free entropy amplifier.
