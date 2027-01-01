# Zero low-budget boundary: two rare nodes retain the full one-rare optimum

This is a new exact limiting phase of the spherical transport model from reciprocal-half-spherical-maxflow-and-scale-separation.md. It resolves the two-node global optimization in the limit D↓0, not for every D or arbitrary node count.

Let M_2(D) be the supremal max-flow coefficient over exactly two rare sphere nodes with positive resources m_1+m_2=1−D. Then

    lim_(D↓0) M_2(D) = L* = max_(0≤t≤1) (3+t)sqrt(1−t²)/8,
    t*=(sqrt17−3)/4.

This is strikingly different from the ONE-rare coefficient at the same D, which tends to zero as sqrt(2D). Two nodes can retain the entire globally optimal known coefficient even when the ordinary low-margin budget D tends to zero. One of the rare nodes itself becomes a smaller-scale intermediary/sink. This does not refute the proposed two-atom total margin-budget rigidity: the intermediary's scaled margin tends to zero and supplies precisely that scale-zero atom. It shows that any stronger rigidity phrased in terms of a fixed ordinary/rare label distinction, rather than scaled margin resource, would be false.

The lower follows from actual finite-rare spectral-model points and their established exact physical realization theorem, not from only a heuristic flow picture.

## 1. Exact two-node lower construction as D tends to zero

Choose a fixed rational unit-circle donor position (ξ,t,0) with ξ>0 and 0<t<1, so ξ²+t²=1 (rational stereographic points are dense). Let

    m0=(1−t)/4>0.
    m_R=m0+D,    m_A=1−D−m_R=1−m0−2D.

For positive sufficient small rational D, both resources positive and sum1−D. The donor A has fixed first coordinate ξ. Construct a rational unit-sphere receiver R near the negative t-axis by stereographic coordinates z_1=D^5, z_2=D:

    Z=z_1²+z_2²,
    ξ_R=2 z_1/(1+Z), 
    t_R=(Z−1)/(1+Z),
    k_R=2 z_2/(1+Z).

This is exactly a unit vector with ξ_R>0, t_R→−1 and nonzero auxiliary coordinate; ξ_R=Θ(D^5), 1+t_R=Θ(D²). The squared chord-half β_AR=1−ξ ξ_R−t t_R satisfies

    β_AR=1+t−O(D²).

The donor-to-receiver directed capacity per donor resource is 2m_R β_AR/ξ. The donor source capacity per resource is ξ/2. Compare:

    m_R β_AR−ξ²/4
       =(m0+D)(1+t−O(D²))−m0(1+t)
       = D(1+t)−O(D²)>0.

We used m0(1+t)=(1−t²)/4=ξ²/4. Thus for each sufficiently small D the donor can send its ENTIRE source to R, with strict edge slack. The receiver's own sink capacity per resource is

    2D(1+t_R)/ξ_R=2D·Z/z_1=Θ(D^-2),

which diverges. Its sink can absorb both nodes' full source energy, and the donor's own sink is not needed. The all-source upper is therefore attained exactly:

    G_D=m_A ξ/2+m_R ξ_R/2 →(1−m0) ξ/2
       =(3+t)sqrt(1−t²)/8.

All these sphere coordinates, capacities and explicit flows are rational for rational D and donor. The spectral model is feasible by the exact sphere representation. Its actual real physical coefficient can be approached by the earlier strict-density construction, which preserves the fixed D and resource masses when regularizing h,t and b. For each fixed outer D choose the coefficient sequence small enough, and if one wants a joint D→0 original geometry sequence, simply select δ small enough at each outer D so all prescribed proportions valid and errors negligible. No simultaneous unproven asymptotic expansion is required. Taking rational t dense and optimizing gives liminf M_2(D)≥L*.

The auxiliary coordinate of the receiver is essential to this construction as stated: on the pure (ξ,t) southern circle, 1+t_R=Θ(ξ_R²), so its sink would vanish. Here the hidden spherical coordinate permits 1+t_R much bigger than ξ_R/D while remaining arbitrarily close to the negative t-axis. This is a genuine use of the PSD Gram's auxiliary degrees of freedom.

## 2. Exact two-node upper as D↓0

Consider any sequence D_j→0 and two-node sphere stocks with nonvanishing maxflow. Pass to a subsequence so both resource masses and both first coordinates converge in the compact ranges m_i∈[0,1], ξ_i∈[0,1], as do the dot products (bounded). The first coordinates need not remain bounded away from zero.

If both limiting first coordinates are zero, both source capacities vanish, so flow→0. If both limiting first coordinates are strictly positive, both sink capacities vanish because B_i≤4D m_i/ξ_i→0. Hence any nonzero-coefficient subsequence has, after relabeling, exactly one donor with limiting ξ>0, and one receiver with limiting first coordinate zero.

Let m be the limiting receiver resource, so donor resource→1−m. The all-source cut gives

    limsup G≤(1−m) ξ/2,

because receiver source tends zero. The cut with donor alone on source side gives

    limsup G≤ 2m(1−m) β*/ξ,

because the receiver source and donor sink terms vanish. Here β* is a subsequential limit of their chord-half. The receiver first coordinate tends zero; its remaining coordinates have norm tending one. Cauchy in these transverse coordinates gives

    β*=lim(1−ω_A·ω_R) ≤1+sqrt(1−ξ²).

Therefore, writing t=sqrt(1−ξ²)∈[0,1),

    limsup G ≤ (1−m) min{ξ/2, 2m(1+t)/ξ}.

For fixed ξ the two terms cross at m0=ξ²/[4(1+t)]=(1−t)/4≤1/4. If m≤m0, the second branch is active and its product with 1−m is strictly increasing through that interval; if m≥m0, the first branch is active and its product strictly decreasing. The maximum is exactly

    (1−m0) ξ/2=(3+t)sqrt(1−t²)/8 ≤ L*.

This proves limsup M_2(D)≤L* along every sequence; if extremal stocks not attained at a given D, choose arbitrarily close feasible ones. Together with section 1 gives the exact limit.

## 3. Boundary rigidity and margin-resource interpretation

All inequalities in the preceding scalar optimization must saturate for a two-node sequence with D↓0 and coefficient tending L*. Thus up to relabeling its donor first coordinate tends ξ*=sqrt(1−t*²), receiver first tends zero, receiver resource tends (1−t*)/4, and donor resource tends the complement. The limiting transverse donor and receiver directions must be opposite (Cauchy equality), so their chord-half tends1+t*. The donor-to-receiver cut and all-source cut become equal: the receiver acts as genuine transport outlet.

These boundary optimal stocks have ordinary low budget D→0, but the actual margin-budget measure in the original normalized scale assigns the receiver resource to zero because h_R=ξ_R/2→0. Hence their two-atom measure matches D* pointmass(0)+(1−D*) pointmass(H*), H*=ξ*/2, exactly as the global rigidity conjecture predicts. Rather than a counterexample to that conjecture, they explain why it must be stated on SCALE-BUDGET measures, not the count of rare labels or the amount of low type budget below a fixed architecture cutoff.

The lower also supplies liminf≥L* for any fixed r≥2 if extra nodes with arbitrarily small positive resources are allowed. The same upper argument applies to a fixed finite node stock with just one common positive limiting first coordinate and all other nodes' first coordinates tending zero: aggregate the positive group and use its outgoing cut to the zero group, bounding all cross chords by 1+sqrt(1−ξ²). But it does NOT prove upper for D→0 with several DIFFERENT positive donor scales connected by internal high–high flows. Those may route through intermediate positive scales before reaching zero receivers.

## 4. Scope

This is an independent exact boundary phenomenon inside the finite-rare clean-primary spectral transport model. It reinforces that the remaining global optimization concerns real heterogeneous donor-scale routing, not simply whether huge ordinary low budget is necessary. It leaves the full spherical max-flow supremum and fully unrestricted original coefficient open.
