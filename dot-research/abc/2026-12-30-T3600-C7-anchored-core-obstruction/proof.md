# C7: separator gluing with repeated shared cores and projective escape

## Theorem

Let W be a DS3 word split at every occurrence of a distinguished letter A into head, interior regions and tail. A non-A label is shared if it occurs in more than one region, exclusive otherwise. DS3 implies each shared label occurs in exactly two different regions, either head+interior, tail+interior, or head+tail: two interior gaps would give ABABA, and head+interior+tail would give BABAB.

Use the macro sites and shared base polynomials of the separator-singleton-shared-gluing theorem (or any ordered rational choice of macro sites interleaving the A samples). At each region choose either no core or one shared label as its designated core. Impose:

- Every other shared participant of that region occurs there exactly once. The chosen core can occur arbitrarily many times.
- If there is a core, its local quadratic coefficient K=P_i''(g)/2 in the shared base is strictly smaller than those of every other shared participant of that region. This is a sufficient curvature condition, not a necessity claim.
- A region with no core has a weak cubic realization of its exclusive-only subword.
- A region with core B has a weak cubic realization of the subword on B and its exclusive labels, AUGMENTED by one additional B sample on the side of time of B's other participating region (before it if the other region is earlier, after if later). This extra sample can be adjacent to an existing B sample; duplicated strict samples can always be selected inside one winning run. The augmented word remains DS3, being a subsequence of the original global word, but its weak cubic realizability is a substantive hypothesis.

Then W has a strict rational cubic sample realization. Core and singleton roles can differ for one shared label in its two regions. The theorem enables repeated shared labels, not just two-occurrence links. The earlier singleton theorem is the no-core case.

## 1. Anchored projective normalization

Suppose a local cubic sample bank has a strict core winner B at an extra initial time u0, all actual local samples u>u0. Put s=-1/(u-u0)<0, so u=u0-1/s and the map preserves order. Define transformed cubics

    q_i(s)=(-s)^3 f_i(u0-1/s).

The multiplier is positive on s<0, hence all actual strict winner comparisons hold. The leading coefficient of q_i-q_B is exactly -(f_i(u0)-f_B(u0))<0 for each exclusive i, because B uniquely wins the anchor sample. Consequently every exclusive relative cubic has strict positive leading behavior toward negative infinity. For an extra terminal anchor u0 use s=1/(u0-u)>0, the same expression u=u0-1/s, and multiplier s³. The relative leading coefficients are then strictly positive. Both transforms are genuine degree-at-most-three polynomials after denominator clearing; positive affine coordinate rescaling preserves their leading coefficient signs and actual sample order.

This establishes a crucial escape sign: if g' is the distinct macro of B on the anchor side of g, then for each exclusive label i of g, with transformed local relative polynomial L_i=q_i-q_B,

    (coefficient of s³ in L_i) * (g'-g)^3 > 0.

All coefficients and chosen times can be rational, by strict rational approximation before this exact projective transform. Insert the other shared singleton sample positions between the rational local samples after rescaling them into the prescribed region coordinate window.

## 2. Shared bases and corrections

As before set separator p_A=0. Use macro H before first A, T after last A, and one interior macro g in each gap. The shared label bases are

    (t-H)(t-g)^2/(H-g)^2       for H+g,
    (T-t)(t-g)^2/(T-g)^2       for g+T,
    (t-H)(T-t)/(T-H)           for H+T.

They vanish at the two participating macro centers, with slopes +1 at H, -1 at T, and 0 at an interior macro. They are strictly positive at all other macros and every A sample, and have positive quadratic coefficient at their own interior macro. Let S_g be the indicated slope.

If region g has core B, set Q_g=K_{Bg}. If there is no core, choose Q_g below every shared participant (positive at interior). Choose M_g>4|Q_g|+1, and local coordinate range (-2,-1) head, (1,2) tail, (-1,1) interior.

Each shared label gets one cubic Hermite correction at its two participating macros. At each macro where the label is the core, prescribe correction value -M_g delta² and derivative zero. Its leading local profile is therefore

    S_g delta s + delta²[Q_g s²-M_g]+O(delta³).

At any macro where that shared label is a singleton, its curvature gamma=K_i-Q_g is strictly positive by hypothesis or no-core choice. As in the previous theorem, choose a small tau>0 less than gamma(s-s_i)^2 at every other local sample, and prescribe correction value delta²[-M_g+gamma s_i²-tau], derivative -2delta gamma s_i. Its local profile becomes

    S_g delta s+delta²[Q_g s²-M_g+gamma(s-s_i)^2-tau]+O(delta³).

Thus each singleton has a strict leading-order dip at its designated sample and lies strictly above the common core/base profile at all others. The Hermite coefficients of these corrections are O(delta), hence the claimed remainder and all foreign-site limiting positive comparisons hold. This construction works even when the same shared label plays core at one macro and singleton at its other.

## 3. Exclusive labels in core and no-core regions

For exclusive labels of a no-core region use exactly the prior theorem: a common base P_g with indicated value, slope, curvature, positive at all foreign sites, plus -M_g delta² and kappa delta³ times their strict local cubic score. Those foreign signs are established by choosing sufficiently small fixed positive rational kappa.

For exclusive i of a core region g, instead COPY THE ENTIRE ACTUAL corrected core polynomial p_B(t) and put

    p_i(t)=p_B(t)+kappa delta³ L_i((t-g)/delta),

where L_i is the transformed local relative polynomial from section 1, and the core relative score is identically zero. Then inside this region the relative comparisons among core and exclusives exactly match the strict local bank, and at scale delta² they all have the common core profile. Thus the singleton leading dips and comparisons still work, independently of the arbitrary cubic local ordering.

The apparent issue is that p_B's base also vanishes at its OTHER participating macro g'. A conventional localized cubic perturbation could make an exclusive label win there illegitimately. The anchor normalization cures this exactly: as delta tends to zero at that foreign macro, the exclusive's added term tends to

    kappa (coefficient of s³ in L_i)*(g'-g)^3 > 0.

So the copied-base zero is replaced by a strictly positive limiting value at precisely the other macro. At every other foreign macro and A sample, the copied core base is strictly positive, and the limiting added term is bounded by a fixed constant times kappa. A common sufficiently small rational kappa across all exclusive labels preserves every one of these finitely many positive margins, including ordinary no-core exclusives. Shared labels themselves maintain positivity at unassigned macros because their Hermite corrections vanish.

Finally choose a single sufficiently small positive rational delta. The finite actual sample times g+delta s and separator times have correct order. All foreign labels remain strictly positive there (including the escape sites just handled), and the intended local winner is negative: in an interior by Q_g s²-M_g<0, in the head/tail by the negative leading slope S_g delta s. At separator samples all non-A labels are positive. The local core/exclusive comparisons are exact by the relative bank, while singleton margins are strict and of the dominating scale delta². This yields strict rational cubic scores for the full word.

## 4. Exact native replay

Run python check.py. It builds one or two repeated shared cores joining head+first interior and optionally last interior+tail. Each core region has an arbitrary-repeat star local word, with either ordinary singleton wells or true two-letter ABAB windows embedded by small cubic support polynomials. It constructs strict auxiliary anchored banks, exactly projectively transforms them, checks every relative cubic escape sign, then builds the full rational stock by the formulas above. Exact fraction evaluation of every actual sample against every other label is independently performed, with rational delta halved until strict (termination by the proof).

18 stocks, N=10..81, up to four core regions, 1,426 strict rational sample times, 63,898 exact winner comparisons, 414 strict escape signs at the otherwise fatal other macros, 114 curvature strictness checks. Largest halving count 45; largest coefficient bit length 351. SHA-256 7bdad3c3d0e9a32fee4b29fee151be9b896d3e33ca897736f9a86fb75.

The proof is for free sampled realization; it is not a claim of literal equality for arbitrary nonmaximal words or a general DS3 characterization. The unique-minimum core curvature condition and augmented local realizability hypotheses are essential to this scoped construction.
