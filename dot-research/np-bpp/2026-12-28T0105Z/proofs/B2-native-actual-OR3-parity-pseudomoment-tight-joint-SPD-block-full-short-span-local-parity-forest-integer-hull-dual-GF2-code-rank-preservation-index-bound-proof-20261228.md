# Tight SPD joint blocks: local parity lattice hull, no real-rank loss, bounded index only

2026-12-28. Addendum to the verified Gaussian projected-new-group growing direct affine lower barrier. Strengthens scope carefully: a tight positive-definite projected-norm joint slack cannot stop with a Gaussian-covered complement; hence its whole profile moments have a true LOCAL parity forest law. The integer affine hull of that law is the true binary parity-code preimage (plus free selectors/splits). This bounds possible tight minimizer-hull finite-index loss on invariant L_*, preserving its REAL rank but not necessarily its whole integer lattice. Global conjunction of such parity constraints can be inconsistent; no general tight joint-hull persistence or actual congruence extraction claimed. Fixed exact small forest/pair controls, no new raw stock.

## 1. Tightness forces full short-readout span

Use independently audited moment/geometry proofs:
B2-native-actual-OR3-selector-parity-even-local-law-orthogonal-clause-pair-residual-global-integer-scalar-secant-pseudo-rank5-joint-envelope-barrier-highRAWgirth-proof-20261228.md
B2-native-actual-OR3-parity-pseudomoment-growing-joint-rank-Gaussian-Poisson-second-moment-covering-dual-nearest-plane-touched-forest-cubic-rank-budget-proof-20261228.md
B2-native-actual-OR3-parity-pseudomoment-growing-joint-rank-Gaussian-projected-new-group-residual-charge-quadratic-touched-forest-budget-sqrtlog-barrier-addendum-20261228.md.

Normalize an actual joint projected squared-norm affine lower on any current true integer chart containing invariant L_* (or repeated typed L_*) by restricting its profile to the EXACT integer image of L_*. Choose its true origin and integer image basis, obtaining independent u∈Z^t, full image (t may drop relative to original joint block dimension). Restriction of original projected squared-norm quadratic has SPD leading part when t>0, because actual image basis injective and original metric SPD. Its valid affine envelope slack is f(u)≥0 for every integer u. If t=0 it is constant; tight means that single actual value belongs to minimizing profile and retains L_* trivially.

For t>0 assume 96t²<source Berge girth g. Use preceding projected-short selection with Gaussian threshold2sqrt(s), new-group charge ≤96t², so chosen integer short forms' joint touched clauses T form a forest. If stop at proper span H of rank r<t with residual s=t−r>0, write primitive unimodular coordinates (v,w), Schur residual covariance S≻0 and true local forest law realizing v integer moments. Completion f=f_red(v)+(w−h(v))ᵀQ_ww(w−h(v)), Q_ww SPD. The Gaussian proof gave stronger than ≤1 directional SECOND MOMENT about arbitrary center: explicitly

    κ = (1/(2π)+1/1000)/(1−1/1000) < 1/5

upper bound on every Euclidean shifted second moment normalized by unit direction, when projected dual shortest≥2sqrt(s). By averaging, for every actual integer v some true integer w has squared residual Q_ww cost ≤κ tr(Q_ww S). Therefore

    f_red(v) ≥ −κ tr(Q_ww S).

Actual local v law yields E f_red≥−κ trace. Pseudo Schur completion gives E residual square≥tr(Q_ww S). Consequently

    E f ≥ (1−κ) tr(Q_ww S) >0

since Q_ww and S both SPD and s>0. Thus for a TIGHT joint slack E f=0, selected short forms MUST span all t true restricted profile dimensions; the proper stop case impossible. This uses SPD of the actual projected-norm metric. Do NOT infer analogous strictness for a general nonnegative quadratic with singular leading part; ε limit from direct validity does not preserve strictness.

When short span full, the single actual local parity forest+conditional pair law on T (|T|≤96t²) realizes all true restricted profile first/second moments. Because f≥0 on its integer profile lattice and E f=0, every support value of this actual local distribution must be a genuine minimizing profile (zero slack). The local law has full support on all root parity-even choices in forest, all eligible selector choices, independent gadget bits and every allowed involved pair split (all positive probabilities). All samples extend as actual integers of L_* (not necessarily Boolean outside forest). Need understand their complete integer hull.

## 2. Integer affine hull of a true parity-even source incidence forest

Consider any finite proper signed OR3 incidence forest, with R actual roots and T actual clauses (isolated roots allowed). Actual parity-even false-literal constraint of clause is linear mod2 in its root bits, with coefficients1 at its three distinct root positions and affine RHS determined by signs. The forest equations are consistent (choose root bit then propagate clause parity to two fresh child roots; one free child bit each). Fix any actual binary parity word p. Under coordinatewise bit complement by p, an integral unimodular affine map with diagonal ±1, the parity solution set becomes the binary homogeneous code

    K = {x∈{0,1}^R : A_F x=0 over GF2},

where A_F is the actual unsigned clause-root incidence matrix of the forest (signs disappear in homogeneous difference). We claim integer span of the actual 0/1 codewords K equals full integer parity preimage

    Λ_F = {z∈Z^R : z mod2 belongs to K}.

Inclusion span_Z K⊂Λ_F immediate. For reverse it suffices to obtain 2e_v for every root: every integer z with residue k∈K writes k+2w. For an isolated root its unit already codeword. Otherwise orient its source incidence tree from actual root v. Construct TWO homogeneous binary codewords y,z both including v, with support intersection exactly {v}:
- At v, for every incident outgoing clause both codewords have parent bit1; assign y's selected child to one of two fresh child roots, z's selected child to the other, so each clause has two selected bits in each codeword.
- On any subsequent clause, its parent root selected in exactly one codeword: in that word choose one fresh child selected, other0; in other word set both children0. If parent selected by neither, both children0 in both. This maintains even parity per actual clause.
- No branch can merge (forest), so no vertex other than v ever selected in both. Other components allzero.

Then y,z,y⊕z all actual K words, and their INTEGER combination y+z−(y⊕z)=2e_v. Thus 2Z^R inside span_Z K, proving equality. Undo bit complement p (integer affine bijection): the integer-affine hull of all true root parity words is EXACTLY all integer root vectors satisfying the affine GF2 parity equations. No stronger real equality or non-parity index constraint.

The actual forest parity rows linearly independent over GF2. For any nonempty subset of l clause nodes, include their adjacent roots and incidence edges; resulting forest with 3l edges has at least 2l+c roots, where c≥1 number components. If every touched root degree≥2 in this selected subgraph, 3l≥2(2l+c)>4l impossible. Hence one root degree1, selected clause row sum nonzero mod2. Every nonempty subset independent. Thus |T| clause parity equations independent, index of Λ_F in Z^R exactly 2^{|T|}. (Isolated roots do not affect this.) This also follows by rooted fresh child pivots.

## 3. Full parity selector/gadget/pair menu hull

The local parity law in previous pseudo proof is uniform over these forest root parity assignments (at each clause choose two child bits with given parity uniformly, each resulting root word has equal probability), then independent eligible selector choices. Every root parity pattern has odd true count1 or3 so clause satisfied. We show integer-affine hull of its FULL actual parameter menu equals root affine parity lattice from §2 times unrestricted integer private selector/gadget/split parameters.

- For each clause r, prescribe its actual three literals all TRUE, which satisfies even-false parity. Removing r separates its root branches; on each root branch with fixed root bit, propagate valid parity by choosing two child bits of required joint parity freely. Thus all three selector options of r are genuine support choices, with all other roots/selectors fixed. Switch h3 to h1 or h2 gives a unit difference on independent private selector coordinate. Eligibility slacks follow, all Boolean.
- Each independent gadget bit p_w can toggle independently.
- Each free physical pair over aggregate x_i has gate x_i=0 attainable in parity base menu: every nonconstant aggregate label's parity-law mean strictly <1 (actual root 1/2,h1/3,s1/6, complements, gadgets); constant0 trivial, constant1 splits pinned and absent. Choose such local word and toggle first member while all other parameters fixed, gives its private unit difference. For root/selector/gadget unit proofs choose all free first-member splits0, universally valid given any Boolean aggregate state, so no unintended split differences.
- The projection of complete parameter menu to roots is exactly all true parity words; each extends by eligible selectors and gadget/pair bits. Therefore any integer root vector in its affine parity hull is an integer affine combination of actual menu lifts, giving some private coordinates. All private unit directions are independently available in the difference lattice just proved, so adjust them arbitrarily.

Thus the complete menu's integer affine hull is precisely

    (affine parity congruence lattice in root coordinates)
      × Z^{all independent selector/gadget/free pair coordinates}.

Full real affine rank, finite index exactly 2^{|T|} in the local full independent parameter lattice (relative to actual affine origin), including isolated roots/gadgets. This proves the needed assertion without assuming Boolean hull of a linear code automatically equals its mod2 lattice in general; forest-specific 2e_v construction supplies that property.

## 4. Consequence for whole tight joint minimizer hull

Return to positive-definite tight block of §1 on actual L_* containing chart. Its profile dependent parameters involve only the touched forest T, relevant isolated roots/gadgets and actual pair splits from full short readout span. All remaining source clause selector parameters and other roots/splits extend arbitrarily as integers. Thus the local full independent integer parameter lattice maps ONTO the true restricted profile image lattice (normalized Z^t). Let A map its homogeneous directions to the profile direction lattice. The local parity product hull from §3 has finite-index direction lattice Λ_par of index 2^{|T|}. Its affine image has integer-affine hull equal to image of parity distribution support (affine map commutes with integer affine combinations). Every supported profile minimizes true f by exact tightness §1. Therefore the integer-affine hull of the entire true minimizer menu (over the original larger chart's actual profile lattice) contains this projected affine parity lattice.

In particular its intersection with the L_* restricted profile image contains a full-real-rank affine sublattice, whose index divides 2^{|T|}: quotient A(Z^local)/A(Λ_par) is an image quotient of finite group Z^local/Λ_par. The inverse-image joint minimizer-hull refinement intersected with L_* is nonempty and has full REAL AFFINE dimension of L_* (and finite index no larger, dividing 2^{|T|}), since A is the true surjective profile map. It may keep more points than this guaranteed parity-image hull because there may be other minimizers outside the local law. If the original larger chart had extra directions, its own real dimension could drop outside L_*; the rank-preservation claim refers to invariant L_* itself.

Thus a single tight SPD direct rank-t joint minimizer hull, with 96t²<g, cannot force a genuine new real affine equality on L_*; possible change to L_* is only a finite-index restriction with a 2-power index bounded by its touched forest count. This is stronger structural information than merely pseudo validity, BUT does not assert the refinement keeps all of L_*. For scalar adjacent tight hull previous identity already proves no index loss; joint profile rank≥2 may differ.

Crucial limitations:
- We have not constructed an actual positive-weight tight physical resource frame whose joint minimizing menu extracts any particular source parity congruence, nor proved all possible such hulls equal the guaranteed parity image. This is only a containment and index bound.
- A sequence of such joint hull refinements changing L_* need not preserve the same pseudo moments or true normalized integer parameter coefficients, so cannot reapply this statement blindly to a refined sublattice.
- The GLOBAL conjunction of source even-false parity equations is necessarily inconsistent on an unsatisfiable OR3 source: any mod-two root solution interpreted as Boolean satisfies every clause (even false count0 or2), contradiction. Thus local parity congruence hulls could be globally inconsistent; no general persistence when accumulating them. This is exactly why one-shot direct affine lower barrier does not establish an adaptive joint-hull lower.
- Virtual Boolean readouts from tight parity-law support may differ from full satisfying-menu dictionary (separate fixed det2 clause example). No transfer to arbitrary new virtual semantics.
- No arbitrary solver or NP lower, no quantitative robust near-word charge implied.

## 5. Exact fixed controls of forest parity integer hull

Use the six previously fixed small source incidence forests from source affine Boolean classification controls. Enumerate every root parity word (odd true count in every actual clause), every eligible actual selector choice. For root affine origin p, flip by p and explicitly find two actual homogeneous binary codewords with support intersection {v} for EACH root v, verifying the 2e_v construction computationally. For every private selector parameter find two actual menu points differing only in that coordinate. Check root parity word count 2^{n−m}. Complete results:

    single: roots4, parity selector menu6, index2, root2e witnesses3, selector unit2
    pair same signs: roots8, menu20, index4, root witnesses5, selector unit4
    pair opposite: roots8, menu16, index4, root witnesses5, selector unit4
    disjoint pair: roots16, menu36, index4, root witnesses6, selector unit4
    chain3: roots16, menu44, index8, root witnesses7, selector unit6
    star3: roots16, menu48, index8, root witnesses7, selector unit6.

Also reuse five fixed forest+pair/gadget controls from physical adaptive classification with even-false parity root restriction. Enumerate every actual conditional split/gadget/selector choice; check all private selector, gadget and free split unit differences. Results (root parity count, full parity product menu size, private coordinate unit witnesses):
- independent bits: 4,72,6;
- one-clause three selector gates: 4,40,7;
- two opposite shared: 8,36,7;
- three-chain two remote pairs:16,76,8;
- three-star three shared gates:16,96,9.
Zero failures in all fixed controls. The all-forest theorem is analytic, controls independent finite arithmetic. Replay accompanies proof. No new physical stock run.
