# Actual weighted Ward divisor arithmetic row-motif lower: exact gcd without full rank enumeration, growing PG(3,2) chain physical fixedgap NO

2026-12-28, C3. Algebraic higher native odd dual beyond measured tiny-rank motif enumeration (16,559 bytes) and anchored density acquisition (13,444 bytes). For ANY actual original-row subset R, compute exact gcd of weighted binary evaluation words on its true normal span via odd-character orthogonality and 2-adic weighted intersection/Möbius (Ward divisible-code identity). This imposes a true congruence on its monochromatic/count3 row total, provides potentially positive lower without enumeration of all rank states, and can feed same physical row-packing LP. Strict actual growing chain of PG(3,2) logical line modules, verified full high-rank payload motif, physical 21× proper cubic fixedgap NO, and accepted exact-rank log-girth image: simple coefficient gcd gives zero residue, actual Ward divisor yields positive exact-NO certificate on entire high-rank payload bank (no decomposition/no tiny local rank; for odd width polynomial triple-intersection check). No new raw/lift run, no generic nonzero residue, no arbitrary odd→legal gap inference, no NP inclusion.

Credit standard Ward weight-divisibility/polarization of binary codes (here weighted so proof given self-contained), earlier C3 integer-kernel 2-adic/Bockstein necessary charts (different: divisibility of actual counted row-normal functional response), previous motif row-ID packing. New combination actual weighted gcd and physical row motif congruence.

## 1. Actual row motif and true even evaluation sum (any rank)

Take full actual native binary odd chart x_i=1+φ(t_i), actual homogeneous normals t_i computed from ker_GF2 A, actual functional φ arbitrary on full true span. Let R be ANY actual subset of ORIGINAL physical row IDs. For each DISTINCT NONZERO normal label t, let d_t≥0 be its actual incidence occurrence count across rows R (multiplicity: all material IDs and occurrences counted; zero norms omitted from evaluation sum because φ(0)=0). Consider U=span of labels with positive d_t, rank r (may be large). Every actual linear functional on U extends to full normal span, so true local phase space exactly all U*. Define integer weighted evaluation

       F(ψ)= sum_(t≠0) d_t ψ(t),     ψ∈U*.

This is actual sum of homogeneous evaluation bits in all those physical row occurrences. Each actual triple row satisfies XOR of its three normal forms=0, so eval bits have even sum 0 or2 (also if zeros/duplicates). If local actual selected count3, homogeneous eval sum0; if count1, sum2. Therefore on EVERY true functional

       Q3_R(ψ)=|R|−F(ψ)/2,       0≤F(ψ)≤2|R|,       F even.        (1)

All weight/row IDs actual. If no nonzero normal with positive count, F identically0, Q3_R identically |R| known. Otherwise some nonzero term is evaluated1 by a true ψ, and nonnegative d_t ensure F>0 there. Define

       G = gcd { F(ψ) : ψ∈U* } >0.

This is even and ≤2|R|. From (1) every actual odd state obeys

       Q3_R ≡ |R| (mod G/2).
       Q3_R ≥ residue(|R| modulo G/2)                         (2)

where least nonnegative residue (if G/2=1 lower0). Even a verified even divisor g of all F yields same valid formula with g (may weaker). Negative no claim if residue0. Can combine with any other integer motif lower ℓ by rounding ℓ UP to next integer of this true residue class. If impossible within [0,|R|], actual verification inconsistency (φ=0 gives Q3=|R| always, hence with true correct chart no contradiction merely from arithmetic). This is local odd row count, not arbitrary Boolean count or legal defect.

## 2. Exact odd part of G via character orthogonality, 2-adic weighted Ward identity

**Odd part:** For any odd modulus m, 2 invertible modulo m. Write binary eval ψ(t)=(1−χ_t(ψ))/2 with χ_t=(-1)^{ψ(t)}. For any actual nonzero t (positive d), orthogonality over ALL true U* gives exact integer identity (when r≥1)

       Σ_(ψ∈U*) F(ψ) χ_t(ψ) = −2^(r−1) d_t.

Because constant contribution sums0 for nonzero t, distinct nonzero characters orthogonal (pair by a functional evaluating1 on their difference). Thus if m divides EVERY F(ψ), then m divides actual LHS and hence d_t for each t (2 invertible). Converse m dividing all d_t obviously divides all F. This holds for every odd m incl prime powers. Consequently odd part of G is exactly odd part of ordinary gcd([d_t]_{positive}) — compute via standard Euclidean algorithm, strip all factors2, no factorization or exponential enumerate U*. This uses DISTINCT nonzero normals (aggregate duplicates), no zero character confusion. We used orthogonality only in proof; actual gcd straightforward.

**2-primary part:** Choose any actual linear basis f_1,...,f_r of U^*. For each nonempty index subset J define weighted intersection integer

       I_J = Σ_(t≠0) d_t ∏_(j∈J) f_j(t).

These products are ordinary 0/1, not GF2 sums. For any S⊆[r], let ψ_S=XOR_(j∈S) f_j, then bit XOR identity

       XOR_j b_j = (1−∏_j(1−2b_j))/2
                 = Σ_nonempty J (-2)^(|J|−1)∏_(j∈J)b_j

gives EXACT integer equality

       F(ψ_S)= Σ_(∅≠J⊆S) (-2)^(|J|−1) I_J.

By integer Boolean-lattice Möbius inversion, each individual A_J=(-2)^(|J|−1) I_J is integer combination Σ_(S⊆J)(−1)^(|J|−|S|)F(ψ_S), with F(empty)=0. Hence all F values divisible by 2^a iff every A_J divisible by 2^a. Terms with |J|≥a+1 automatically divisible (power of2 factor). Thus exact required test for a≥1:

       ∀ J, 1≤|J|≤a : I_J ≡ 0 mod 2^(a−|J|+1).

This is weighted Ward divisibility with full necessity and sufficiency, not merely individual basis word weights or pair overlaps. Includes a=1 parity, a=2 basis/pair self-orthogonal etc. For a>r test all actual available subsets (higher absent). With positive F and max≤2|R|, ν2(G)≤floor(log₂(2|R|)). Iterate a=1,...,floor(log₂(2|R|))+1 until first failed (monotone); preceding a is exact maximal valuation. Actual intersection sums computed directly on measured normal label table; count O(sum_{j≤a} binom(r,j)) per test, each polynomial in actual labels/weight bits/rank, at worst N^{O(logN)} deterministic on arbitrary motif, because r≤N and a=O(log N). NO enumeration all 2^r phases or small rank assumption. If valuation small (a=O(1) achieved and first fail constant), test polynomial; or one may stop after successful measured a, get verified divisor 2^a times odd gcd, use its residue lower (do not falsely call exact gcd). Combine odd factor and exact power2 to obtain G exactly. All integer bits polynomial input, each incidence≤3|R|; enormous number of actual intersections only from cap as stated. Case all weights zero handled before.

This is an algebraic modular lower, not optimum computation: q may be strictly above residue. No general nonzero residue guarantee. Even whole huge rank if residue >0 genuine exact NO certificate without local tiny phase. Prior exact row-motif LP can include any such verified residue q_R^LB in place of expensive exact local min, with ORIGINAL physical row loads≤1. For fractional packing coefficients x≥0, true Q3_total ≥Σ x_R q_R^LB, hence true W_odd≥N/3+(2/3) weighted lower. Same exact-scope caveat: arbitrary nonodd legal gap NOT inferred from odd arithmetic alone. Exact YES impossible if positive for any motif with full actual odd chart; restricted chart need all legally exact preserved/promise as before. No generic arbitrary NO detection.

## 3. Strict fixed PG(3,2) LOGICAL line motif (explicit noncubic logical counts)

Take four independent binary directions; one actual logical material per each of the 15 distinct nonzero forms of GF2^4. Include one actual proper positive ternary row for each unordered projective line {a,b,a+b} (a,b distinct nonzero). Each unordered pair belongs exactly one line, every material occurs (15−1)/2=7 lines, total M0=15*7/3=35 rows, DISTINCT scopes. Entire measured homogeneous normal chart exactly rank4: choose evaluations on four basis logical labels, use every line additivity relation to force eval of every nonzero sum recursively; any true linear functional satisfies all lines, no extra relation. All actual material normals realized as these 15 distinct forms. Every nonzero linear functional hits exactly8 of the 15 nonzero forms, so weighted F_R ∈{0,7*8=56} on full logical row motif. G=56 (oddpart7, ν2=3). Equation (2) Q3_R≡35 mod28 ⇒ q_R≥7, exact since any nonzero functional Q3=35−56/2=7. Simple ordinary coefficient gcd7 gives no positive residue: from selected count integer modulo7, 35+2q ≡0 => q≡0 mod7. Thus actual higher 2-primary Ward divisor STRICTLY improves. This isolated logical motif is NOT itself proper cubic (degree7); physical embedding next, not pretending raw N35.

The arbitrary logical exact-one system in this motif is intrinsically NO: two selected materials always share a line (pair completes sum), so at most one selected if all row counts≤1; exact row sums35 require degree7 times selected count35 ⇒ five selected, contradiction. Every arbitrary logical Boolean word fails ≥1 row (no odd premise). Stronger q7 only for true odd words. This true disjoint arbitrary failure facilitates physical fixedgap below.

## 4. Growing HIGH-RANK global payload motif on actual PG chain, arithmetic lower no need sector/low rank recognition

Take s≥1 with s≡1 mod4. Join s copies of above actual PG(3,2) modules in a chain by identifying one actual material label per adjacency (choose two DISTINCT nonzero labels for prev/next in each interior module, hence independent). Construct normal basis sequentially: local rank4 each, identify next left port with previous right port, introduce its other three independent basis directions (right port chosen one of new local basis). Only intended shared material equal across modules; all other normals distinct by independent added spans (any equal across a cut would lie in that single shared line, and successive ports distinct independent). Actual proper ternary rows same 35 distinct lines per module; row IDs disjoint, no duplicate scopes across modules sharing only one label. Full true external/logical homogeneous chart rank d=3s+1 by local line additivity and actual shared label compatibility, equivalently span gluing along one line. All local normals nonzero. Material max logical degree14 (shared between two degree7 modules), others7. Logical incidence connected. No arbitrary extra constraints beyond gluing, source exact NO.

M=35s logical rows, EACH module owns a failed actual count-one row on any arbitrary logical word by §3, so Q_logic≥s (rows disjoint even if controls overlap). Apply actual standard 21× proper connected square cubic cloud completion. N0=735s divisible3, max logical degree14 ⇒ ≤42 clones per logical material, majority repair changes at most21 if inconsistent. Every inconsistent group owns ≥1 failed equality row, groups disjoint; each altered clone used by only one payload copy. Actual failed logical rows charge all three payload copies. Hence on ANY physical Boolean word

       3 Q_logic ≤ Q_payload +21 Q_equality ≤21 Q_phys.

Legal physical D≥(2/3)Q_phys ⇒ D≥2s/21 ≥ N0/7718. This is TRUE fixed positive physical arbitrary-legal gap, not inferred from arithmetic or odd chart. No raw experiment, analytic source. Apply prior audited C3/NAV exact-rank full-IID same-pool compensated typed loggirth lift theorem with sufficiently large polynomial width L (choose odd L if desired); proper connected base fits, true D gap retained on independent allword entropy joint-good event (possibly smaller constant), exact rank alone not gap. No new raw lift run.

**Global high-rank arithmetic motif.** In physical base/full exact-rank accepted raw chart, take R=ALL actual payload rows (three copies of every logical row, at width L repeated). These are a SINGLE large row motif, not rank4 pieces. Mechanical obtain without source labels at accepted exact rank via prior blind actual sparse support2: all logical heavy normals here nonzero, any f nonzero on heavy label hits that and ≥2 low-pair labels, so actual supports≤2 precisely private cloud pair directions. Compute their full annihilator H_heavy (true heavy span), then choose original raw row IDs all of whose actual normal vectors lie in H_heavy. EXACT payload selection: payload uses three heavy normals, equality row uses true independent private r,r+ell outside H_heavy, hence excluded. This depends on proved accepted exact-rank cloud structure for guarantee, but measured R simply a verified actual motif in any passing raw chart. Alternatively arbitrary raw heavy-light parser from previous proof. No need recover any PG sector, shared labels or underlying abstract graph. On repeating exactwidth, row multiplicities L across each true payload row preserved by same-pool switches. True rank of this whole H_heavy motif d=3s+1 growing linearly, full phase enumeration exponential, not tiny rank.

Payload row count |R|=3L M=105sL. Weighted F_R over its true global chart equals 3L times sum over logical modules of their own degree7-weight evaluation (shared control occurrences counted by actual rows in both, no double counting row IDs). Each module's local true functional is zero or nonzero, so its contribution to actual F_R either0 or3L*56=168L. Thus all F multiples168L. This is exact G=168L: there exists a global true evaluation nonzero on just ONE module, zero on all other modules, choose nonzero local functional vanishing on its at most two independent shared ports (rank4 leaves≥2 free directions), extend by port-compatible all-zero elsewhere. Then F=168L. No unknown true target word; proof of expected divisor only for strict family, actual algorithm computes from measured d_t and basis intersections. Ordinary gcd of actual positive aggregate incidence d_t equals21L (nonshared controls degree7 logical, shared14 gives42L, both present). Odd part of G matches oddpart21L; 2-primary additional factor 8 relative coeff gcd. For odd L, ν2(G)=3, can mechanically verify all weighted basis intersections up to order3 and find failure at exponent4 (polynomial order4 if computing exact gcd, order3 to certify divisor using known actual gcd). For general width L, ν2(168L)=3+ν2(L), generic Ward test quasi-poly, or choose previous odd L. No hidden L input needed: odd gcd and ν2 algorithm actual, and residue computed with |R| actual.

Equation (2) gives

       Q3_R ≡105sL mod 84L.

For s≡1 mod4, least residue21L >0. Thus global high-rank payload motif alone certifies exact odd weight above N/3, hence actual exact NO, WITHOUT enumerating its full rank, graph realization or resolving local PG modules. Odd min lower on full raw Q3≥Q3_R≥21L ⇒ W≥N/3+14L (positive exact certificate). True global Q3 is larger (each local module min7, payload3L ⇒≥21sL if all constraints counted), arithmetic global residue only21L, honest not exact optimum for s>1. Ordinary coefficient gcd21L alone gives no positive residue here because |R| multiple21L; if restricting to its odd divisor similarly zero. More precise local rank4 motif packing could give stronger lower, but THIS arithmetic certificate handles whole growing motif rank and still proves NO without discovering blocks. It is independent of already true arbitrary-legal gap proof.

For s≡0 mod4 same congruence residue0, method gives no NO despite true gap, illustrating real limitation. No generic positive residue even for these structured NO types. Bounded support/offset and previous motif enumeration remain alternative. Arithmetic divisor dual can be applied to any actual row motif, including high-rank entire heavy payload or direct full raw where measured chart permits. It is not an arbitrary gap-preserving reduction, no new raw, no general NP/QP/BPP result.
