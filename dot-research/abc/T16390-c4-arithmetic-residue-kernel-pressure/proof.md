# Arithmetic residue patterns of locality kernels: exact even-support pressure and sharp small-aspect law for nontrivial support gcd

## Main theorem and definitions

Let a fixed finite positive locality support S⊂Z_{ge0}, min S=0, with normalized positive real weights w_s, Σw_s=1. Put q_span=1+max S. Given k real sites x_0<...<x_(k−1), its moving-average sites are
  y_j=Σ_(s∈S) w_s x_(j+s), 0≤j≤k−q_span,
and guard intervals are (y_j,y_(j+1)). They are strictly positive consecutive open intervals, with individual width Σ_s w_s (x_(j+s+1)−x_(j+s)). We consider actual d-fold Minkowski guard-sum packings under the original site-gap aspect A=C k^(d−1), common iid laws as before. The minimum positive original gap is δ.

For any integer h≥2 with
  R_h={s mod h:s∈S},  r_h=|R_h|<h,                    (1)
define the constrained scalar functional
  M_(d,h,r_h)(C)=sup_{ν on [0,1/h]} E min(∏ Q_i, C(1−r_h min Q_i)).     (2)
Then:

**General residue-pattern physical lower.** For every such h,C>0 and fixed d≥2, the inferior physical iid envelope is at least (2). The realizing laws can be chosen moderately spread in original minimum-gap scales (at each fixed approximation stage the ratio is bounded independently of k; a slow diagonal suffices).

**Exact even-support consequence.** If all support offsets are even, take h=2,r_h=1. Then the exact moderate-spread physical iid curve for this general kernel is the same M_d(C) as for singleton guards throughout 0<C<C_*=2^(1−d), and reaches exact saturation 2^-d for C≥C_*. In d=2 the unrestricted curve also coincides exactly with the singleton root curve in every C. In all d the unrestricted even-support curve has the singleton exact near-saturation derivative as well as the small-C second term below.

**Exact small-C consequence.** Put the arithmetical residue count
  r_*(S)=min_{h≥2: |S mod h|<h} |S mod h| ≤ |S|.
This minimum is nonempty (take h>max S+1) and is a positive integer. For every fixed S and d≥2 the unrestricted envelopes have sharp-order second correction bounded by
  1≤ liminf_(C↓0) [C−Γ^+_(d,S,w)(C)]/C^(1+1/d),
  limsup_(C↓0) [C−Γ^-_(d,S,w)(C)]/C^(1+1/d) ≤ r_*(S).     (3)
In particular if S has a nontrivial common residue modulus, i.e. some h≥2 divides every support offset (including every singleton support), r_*=1 and **both envelopes have the exact singleton second-order law**
  Γ^±_(d,S,w)(C)=C−(1+o(1)) C^(1+1/d).
For d=2 this class also has the exact unrestricted singleton interior formula for all C with its root x²=C(1−x) satisfying x≤1/h; an even support has the full curve as above. For general gcd-one supports we do not assert the coefficient r_* is sharp. Multiple chosen residue classes and other controllable local motifs could improve it.

All constructions below operate on actual original site gaps and actual moving-average guard endpoints, including arbitrary positive real weights. They do not substitute point projection for width, and do not assume the weights rational. The new mechanism is real triangular control of overlapping tap clusters, enabling many chosen guards to share narrow site gaps while preserving separate physical starts.

## 1. General upper principles via actual guards and original volume deficit

The moving-average sequence y_0,...,y_(k−q_span) is itself a strictly increasing real stock of n=k−q_span+1 sites. Every guard width is a convex combination of original gaps, so its minimum δ_y satisfies δ_y≥δ and its maximum ≤Aδ. Thus its guard-stock aspect is ≤A. Every kernel physical pack is exactly a singleton pack on this averaged stock, with no change of full intervals; normalized densities differ by factor (n/k)^d→1. In particular for any C'>C, when k is sufficiently large,
  A=C k^(d−1) ≤ C' n^(d−1).
The transformed law is still common iid. Consequently any unrestricted kernel superior envelope at C is bounded by the unrestricted singleton superior envelope at each C'>C. This comparison is used only in regimes where the stated singleton upper follows by letting C'↓C or choosing it suitably close in the endpoint expansions; we do not silently assume continuity of every higher-arity interior coefficient.

For moderate-spread laws on original δ, there is a direct upper M_d(C) for every kernel, without needing spread of the transformed δ_y. Define the intrinsic original volume deficit b=1−diam_x/(Aδ k). Suppose δ_max/δ_min≤B_k=o(A) with probability→1 across d motifs. Let ε=√(B_k/A) as before and call a guard relatively narrow when its actual width is <ε Aδ. A full sum window with any nonnarrow guard has width ≥ε Aδ_min. Their enclosing total range is at most d A k δ_max because the averaged stock lies inside the original stock's interval. Thus at most o(k^d) chosen windows use such guards. For each relatively narrow guard starting at index j, the s=0 tap has positive weight w_0, so original gap a_j<ε Aδ/w_0. Distinct guard indices give distinct original gap indices. The original volume deficit therefore bounds their count N≤k b/(1−ε/w_0) for large k. Cap the remaining per-axis counts at k/2 by the same fixed-slice projection argument as for singleton stocks (they are actual consecutive averaged-stock guards; remaining site count ≤k). Hence normalized p≤∏min(b_i,1/2)+o(1) on the moderate event. Total selected interval widths are at least PΣδ_i, so p≤C(1−min b_i). The same intrinsic iid scalar reduction yields the upper M_d(C) for C<C_*, or universal 2^-d at saturation. These bounds involve actual original gap deficits and do not assume the stock after averaging preserves its minimum-gap spread.

## 2. Periodic narrow residues and real local start controllability

Fix h,r=r_h satisfying (1), and put u=floor(max S/h). Choose one free residue f∈{0,...,h−1}\R_h; since 0∈R_h, necessarily f≠0. Fix a finite group size ℓ≥2 (one chosen guard also works, but many will amortize the tail overhead). Form a group of (ell+u) complete blocks of h actual gaps, starting at some group origin x_0. Within each block t=0,...,ℓ+u−1:
- every residue in R_h has a narrow gap δ;
- every other residue has a broad gap G, except the one free residue f whose gap g_t may be varied near G.
The total narrow count per group is r(ℓ+u), and total broad count ((h−r)(ℓ+u)). All gaps positive. This includes enough tail gaps to support every chosen guard index hj for j=0,...,ℓ−1, including the largest offset max S in the last such guard's taps. Because every tapped gap index hj+s has residue s mod h∈R_h, all these chosen guard widths are exactly δ, regardless of all broad-gap choices.

Write Y_j=Σ_s w_s x_(h j+s) for the actual chosen guard starts in this one group. Their successive differences are
  Y_(j+1)−Y_j=Σ_(s∈S) w_s (x_(h(j+1)+s)−x_(h j+s)),
  0≤j<ℓ−1.
For s=h a+c with 0≤c<h, the bracket is a sum of h consecutive original gaps starting at residue c in block j+a. It traverses each residue exactly once, so contains precisely r narrow gaps δ and h−r broad gaps. It contains the adjustable free-residue gap g_(j+a) if f≥c, and g_(j+a+1) if f<c. (The latter is present in the next block within the h consecutive gaps.) All other broad residues are fixed G. Hence
  x_(h(j+1)+s)−x_(h j+s)
     = rδ+(h−r−1)G+ g_(j+a+1_{f<c}).
The variable index is always ≥j. The tap s=0 belongs to S with w_0>0 and f>0; for that tap the variable is exactly g_j. Any other contribution to g_j has nonnegative coefficient. Thus the linear map from adjustable variables g_0,...,g_(ℓ−2) to the ℓ−1 successive differences Y_(j+1)−Y_j is upper triangular with every diagonal coefficient ≥w_0>0; hold all the tail variables g_t for t≥ℓ−1 fixed at G. It is invertible over the real numbers, with a fixed finite operator norm of its inverse depending only on this group, h,S,w, not on G,δ or the later block size growth.

This proves the following **local controllability lemma**. If all g_t in the base layout are G and group origin is fixed, one may impose any prescribed real target starts for the ℓ chosen guards within a bounded distance H of their base starts by:
(i) varying the first ℓ−1 free-residue broad gaps by O_(S,w,h,ℓ)(H) to match all successive differences exactly (their target difference errors are at most 2H), then
(ii) shifting the entire group origin by O_(S,w,h,ℓ)(H) to match the first target exactly, since it adds one common translation to all Y_j.
The other gaps remain unchanged and each chosen width remains δ. Every adjusted broad gap and both group endpoints differ from their base values/positions by O_(fixed group)(H). As G→∞ with H fixed, all broad gaps remain positive, eventually larger than δ if δ is fixed, and their max is G+O(H). This linear inverse works for arbitrary real positive weights. No integrality of the local gap perturbations is required.

Notice that narrow taps of neighboring chosen guards genuinely share original site gaps. For ℓ large, the physical narrow-gap overhead per chosen guard is
  β_ℓ=r(ℓ+u)/ℓ→r.
Group spacing can still include many additional broad subdivision gaps *outside* the local group. This preserves the overlapping taps while providing arbitrary large total displacement budget at critical aspect.

## 3. Reserve arbitrary physical target starts using the tuple-specific block code

We apply the previously proved exact moderate singleton tuple-reserved arithmetic theorem, reusing its residual interpolation lemma and mixed-radix phase congruences with different counts. We restate all necessary changes.

Fix finite r_label≥d labels with desired densities v_i∈[0,1/h), sorted nonincreasing so the largest label in a tuple has its minimum target density. Values at zero and the upper endpoint can be approached by limits; for now choose all positive and strictly below 1/h. Fix ℓ large enough that these finite v_i are strictly below
  cap_ℓ = ℓ/[h(ℓ+u)+1].
This is possible because cap_ℓ→1/h. Fix small tolerance ζ>0 and a large integer L, total number of original gaps per eventual block of each motif. For each label choose n_i positive integer groups with n_iℓ/L→v_i as L→∞, e.g. max{1,floor(L v_i/ℓ)}. Define
  s_i=n_iℓ                      (number of designated chosen guard phases),
  N_i=n_i r(ℓ+u)                (narrow original gaps),
  P_i=L−N_i                     (broad original gaps).
All n_i,s_i,N_i,P_i are fixed within a large-k stage. The strict cap_ℓ ensures for sufficiently large L that P_i ≥ n_i[(h−r)(ℓ+u)+1], allowing all prescribed internal broad gaps plus at least one external broad gap after each of the n_i groups. Distribute the remaining P_i−n_i(h−r)(ℓ+u) external broad count among the n_i groups as positive integers e_(i,g), e.g. evenly. Their sum completes P_i. In the L-limit,
  s_i/L→v_i,   P_i/L→1−β_ℓ v_i.
The latter is positive.

Reserve distinct large primes B_J in the fixed-relative interval
  [(1−2ζ) C P_k L^(d−1),(1−ζ) C P_k L^(d−1)]
for each d-label tuple J with largest label k. This is possible by the PNT as in the previous reserved-prime theorem. Set B_i^max as the maximum of B_J over tuples ending i (for initial labels use the same prior harmless continuous scale parameter upper). Apply its interpolation lemma to produce:
- hierarchical c_i and block residual moduli P'_J≈c_k with exact v_(B_J)(P'_J)=1 and v_(B_H)(P'_J)=0 for H≠J;
- P_J=P'_J/B_J, A_i^phase=lcm{P_J:i∈J} coprime to every reserved prime;
- for all sufficiently large admissible block primes m, integer steps T_i=U_i(m) satisfying T_i/m^(d−1)→c_i, each divisible by all P'_J containing i, and at least (1−η)m^d distinct ordinary block sums for every distinct-label d-tuple (η>0 fixed arbitrary accuracy).
These exact properties and their compatibility with arbitrary fixed positive broad counts are provided by the previous lemma; its proof depends on label indices and reserved prime congruences, not on the physical phase layout. We can require among its hierarchy inequalities that with
  δ_i=(1−γ)c_i/B_i^max, 0<γ<ζ,
the true full guard sum widths satisfy Σ_(i∈J)δ_i<P_J for every J, exactly as before. All constants are fixed before m grows.

Enumerate the s_i designated guard phases by their group number and within-group index in increasing order, starting at h_phase=0. For each distinct-label tuple J use its own mixed-radix phase residue prescription
  residue of phase h_phase of label i mod B_J
    = h_phase ∏_(l∈J,l<i)s_l mod B_J.
These prescriptions yield exactly Q_J=min(∏s_i,B_J) distinct possible retained phase-sum residues for J, by literal mixed-radix enumeration. All may be imposed simultaneously for each label's individual target phase start, together with divisibility by A_i^phase, via CRT on the independent reserved primes. They prescribe a residue class modulo
  H_i=A_i^phase ∏_(J∋i) B_J
for each individual phase. H_i is fixed independently of m; there is no requirement that different phases or groups use the same residue class. Unlike the singleton point placement, we now impose these CRT conditions on the **actual moving-average guard starts**, not on their original unaveraged group origins.

## 4. Physical periodic blocks with exact target guard starts

For each label i and large block prime m set
  G_i=(T_i−N_i δ_i)/P_i.
Since T_i~c_i m^(d−1) and the other quantities here are fixed, G_i>δ_i for large m and G_i/T_i→1/P_i.

First make an unperturbed block by concatenating the n_i groups of §2 (all free broad gaps initially G_i) and, after each group g, its e_(i,g) external broad gaps also of length G_i. The original gap count is exactly N_i+P_i=L, and the block length exactly N_iδ_i+P_i G_i=T_i. Repeat this layout periodically on the real line for reference; concatenate blocks sharing endpoints. Within each group every chosen guard depends solely on sites inside that group, because the ℓ+u blocks provide the full tap span. These chosen guards have width δ_i and true starts (bar Y_(i,h_phase)) relative to block origin.

For each phase h_phase choose the integer target Y_(i,h_phase) in its CRT class from §3 nearest to its base real start (bar Y), at distance ≤H_i/2. It exists even if the weights and base start are irrational. All s_i targets are thus prescribed simultaneously. Their order within the block remains correct for large m: between consecutive selected guards in a group the base difference is rδ_i+(h−r)G_i→∞ because r<h; between groups external broad gaps and their internal tails give at least one additional G_i up to fixed shifts. More directly the local perturbation below constructs strictly ordered original sites and designated indices, which implies strict order of actual averaged starts. Either argument prevents concerns about ordering arbitrary nearest integers. All errors H_i are fixed.

Apply the local controllability lemma independently to each group, with these actual target guard starts: adjust its first ℓ−1 free-residue broad gaps by bounded quantities and shift its origin by a bounded quantity, so all its true chosen starts equal the exact integer target Y_(i,h_phase). All narrow gaps remain δ_i. Every group endpoint moves by O_(fixed data)(H_i) relative to the base periodic block.

Join each group's final site to the next group's first site by its predetermined e_(i,g) consecutive equal broad gaps, adjusting their lengths from G_i to bridge the new endpoint displacement. For the last group, its next group is the first of the next block translated by T_i. Since both endpoint shifts are bounded and e_(i,g)≥1 fixed, each adjusted gap differs from G_i by a bounded amount. Each is positive and >δ_i for large m. This constructs an actual periodic block pattern of period T_i with exactly L original gaps, exactly N_i narrow δ_i gaps, all other gaps G_i+O(1), and true designated chosen guard starts at precisely the Y_(i,h_phase)+uT_i. The perturbed first group origin need not be zero; the actual block begins there and the next begins at its translate by T_i. This common origin shift changes neither gap counts nor aspect. The last external gaps close the period exactly, rather than leaving an unverified cap or boundary mismatch.

Concatenate m blocks (u=0,...,m−1), giving exactly mL+1 original sites, and append sites at δ_i until reaching a common target k. Choose m prime in a fixed relative padding interval [(1−2ξ)(k−1)/L,(1−ξ)(k−1)/L], ξ>0 small, as in the previous arithmetic theorem. All groups/weights, counts, primes and hierarchy constants remain fixed in this k-limit. Appended sites do not affect any designated guard: each depended only on its own finite group. The individual original site-gap aspect is
  aspect_i = [T_i/P_i+O(1)]/δ_i
            = [1+o(1)] m^(d−1) B_i^max/[P_i(1−γ)]
            ≤ [(1−ζ)/(1−γ) C+o(1)] k^(d−1)
            < C k^(d−1)
for all sufficiently large k. This is the exact prescribed original gap aspect, not merely the aspect of the resulting averaged guards. All actual minimum original gaps equal δ_i, and each chosen averaged guard width equals δ_i. The construction respects true physical positive gaps even after the arbitrary real corrections needed for irrational weights.

## 5. The full physical lower and limiting pressure

For a d-label tuple J, combine the Q_J selected phase tuples with mutually distinct residue sums mod B_J and the (1−η)m^d distinct ordinary block tuples from the reserved-prime code. If two full true guard starts are equal, reducing modulo B_J forces identical retained phase tuples (since T_i divisible by B_J and the actual Y_i are integer targets with exactly prescribed residues). Subtracting these equal phase offsets then forces identical block tuples by the ordinary code. Hence there are at least Q_J(1−η)m^d distinct actual full guard starts. All are multiples of the common P_J (T_i divisible P'_J and actual Y_i in A_i^phase Z), so their real separation is at least P_J. Every sum width equals Σ_(i∈J)δ_i<P_J. Thus all full actual moving-average intervals are strictly disjoint. This argument does not rely on the broad gap perturbations being integer, only the true starts, which the triangular solve ensured exactly.

As k→∞ at fixed L and group parameters, normalized pack lower per distinct-label tuple is at least (1−η)(1−2ξ)^d Q_J/L^d. At successive approximation stages let L grow and ζ,ξ,η shrink, always taking the k-limit first. With largest label k having minimum target density,
  Q_J/L^d ≥ min(∏ s_i/L,(1−2ζ)C P_k/L)
       → min(∏ v_i,C(1−β_ℓ min v_i)).
Use the uniform common iid law on the fixed labels. As in the previous all-arity pressure realization, the repeated-label event loses at most binom(d,2)/r_label of a bounded target; approximate any law ν by uniform density multisets with arbitrarily many labels, sorted nonincreasing. All tuple-specific congruences are built into every individual motif before sampling. Therefore for every sufficiently large fixed ℓ and finite law with values strictly below cap_ℓ and positive, the inferior normalized expected physical capacity is at least the expectation of the last displayed kernel.

Let ℓ→∞ through finite stages so β_ℓ→r and cap_ℓ→1/h, and approximate any law on [0,1/h] from its admissible interior. The kernel is continuous in the densities and β, so using finite law approximations (and letting zero/upper endpoints be approached) gives (2). All approximation limits occur *after* their respective k-limit. Each finite stage has original minimum gaps δ_i fixed independently of k; a slow diagonal as in the earlier theorem yields any prescribed slowly growing bound on their ratio, in particular moderation. This proves the first assertion.

## 6. Exact cases and small-C coefficient consequences

When S lies entirely in 2Z, choose h=2,r=1. Then (2) is exactly M_d(C) below C_*, and the direct original-gap moderate upper of §1 matches it. At C≥C_*, the same lower with densities tending to 1/2 yields 2^-d, because the root/cap condition C(1−1/2)≥(1/2)^d holds. The universal upper matches. In d=2 the unrestricted singleton upper is continuous and exact in every C, and §1's transformed-stock upper bounds the kernel by this singleton value; the lower already attains it. Thus the entire unrestricted curve agrees for every even-support kernel, irrespective of its positive weights or support span. In higher arity the unrestricted interior comparison remains one-way; but the established unrestricted singleton near-saturation derivative agrees with the lower from M_d. Choosing C'>C in §1 with C'−C=o(C_*−C) near saturation gives the sharp same derivative, and the same argument below gives its sharp small-C second term.

For arbitrary fixed S choose h realizing r_*(S) in (3). For sufficiently small C the positive root x_r of
  x_r^d=C(1−r x_r)
satisfies x_r<1/h (since x_r~C^(1/d)). The homogeneous law at x_r in (2) gives Γ^-_(d,S,w)(C)≥x_r^d. Expanding,
  x_r^d=C−r C^(1+1/d)(1+o(1)).
This proves the upper bound on the deficit of the inferior envelope in (3). For the other direction, use the transformed singleton upper of §1 with e.g. C'=C+C^(1+2/d)>C. The already proved sharp singleton all-arity unrestricted small-C second order gives
  Γ^+_(d,S,w)(C)≤Γ^+_(singleton,d)(C')
    =C−C^(1+1/d)(1+o(1)),
since C'−C=o(C^(1+1/d)). This proves the lower bound on the superior deficit. Whenever r_*(S)=1 the two match exactly. In particular if all offsets lie in a nontrivial common residue class modulo h, then since min offset zero that residue is zero and r_h=1. Any finite support with positive gcd of offsets >1 has this property; a singleton has it for every h≥2.

For d=2 with r_h=1, if the singleton interior root x²=C(1−x) has x≤1/h, the lower (2) uses this homogeneous density and reaches x², while §1 gives unrestricted ≤x² by continuity. This proves the stated exact subrange (with boundary x=1/h obtained by approximation), equivalently C≤1/[h(h−1)] if h≥2; the even case h=2 already includes the full subcritical range and exact saturation.

The function r_*(S) may be strictly below the number of taps or the declared span. For example S={0,1,3} has two occupied residues modulo 3 and one free residue, so r_*(S)≤2 although gcd=1 and there are three taps. For contiguous q_span taps, every h≤q_span has full residue coverage, and any h>q_span gives r_h=q_span, hence r_*=q_span. These are lower-construction invariants, not a proof of an exact coefficient for gcd-one supports. More general periodic sets of chosen guard residues, sharing tapped gaps across different residues, could yield smaller overhead than r_* if their real start control has full rank. This is a natural next direction; we do not declare it a theorem.

## 7. Independent controls

The native checker works with exact rational weights and sites and verifies the full triangular derivative identity, solves the group differences exactly rather than by numerical fitting, imposes independently chosen integer congruence targets as in the real construction, checks all original narrow/broad site gaps and periodic external joins, every selected moving-average start and width, and true full sum interval separation on small mixed radix/CRT banks. Tests include holey residues and multi-block supports with overlapping taps. The analytic triangular proof covers arbitrary positive real weights and the asymptotic tuple-reserved arithmetic construction; the finite controls do not claim practical finite sizes attain the asymptotic curve.
