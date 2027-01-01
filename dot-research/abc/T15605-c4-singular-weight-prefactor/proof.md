# Singular-weight prefactor blowup: sparse iid Poisson dimer mixtures and bounded-arithmetic crossover

This concerns the weighted two-neighbor consecutive open guards of the additive real-line model, not an unrestricted higher-dimensional ellipse claim. For a strictly increasing k-site stock x, the intervals are

  W_i=((1−λ)x_(i−1)+λx_i, (1−λ)x_i+λx_(i+1)),
  1≤i≤k−2, 0≤λ≤1.

Let Γ_d(λ), d≥2, be the prior ordered iid normalized motif packing coefficient, with every axis drawing independently from the same finite distribution of k-site motifs and then taking the supremum over k. The exact fixed interior arity rate log 3, endpoint Γ_d(0)=Γ_d(1)=2^(−d), and earlier mixed-scaling results are prior theorems. Arity one is Γ_1=1 and is excluded here.

For 0<λ≤1/2 define
  P_-(λ)=liminf_(d→∞) 3^d Γ_d(λ),
  P_+(λ)=limsup_(d→∞) 3^d Γ_d(λ).
Both are finite positive for every fixed interior λ. We do **not** assume these two prefactors are equal.

**Theorem A.** Put B=ceil(1/λ)−1 and β=log_2(3/2). For every d≥2,
  3^d Γ_d(λ) ≤ (3/2)^ceil(log_2(4(B+2))) ≤ C (B+2)^β.     (1)
Consequently
  limsup_(λ↓0) log P_+(λ)/log(1/λ) ≤ β≈0.584963.

**Theorem B.** The interior prefactor genuinely diverges as the endpoint weight approaches zero:
  liminf_(λ↓0) log P_-(λ)/log(1/λ) ≥ 1/(6 log 2)≈0.240449. (2)
In particular it is not bounded uniformly over fixed interior weights, despite their shared arity exponent log 3. Both endpoints are symmetric by reversing the stock.

**Theorem C.** The previous joint scaling construction with λ_d=(1/2)e^(−τd) extends to every integer m≥2, removing the former congruence 2m+1≡0 mod3. For θ∈[0,1] satisfying θ log m<τ,
  limsup_(d→∞) −log Γ_d(λ_d)/d ≤ log(θ/a+(1−θ)/b),
  a=m/(2m+1), b=1/3.                                      (3)
In particular the m=2 construction implies the improved bound
  limsup F_d(τ) ≤ log(3−(1/2)min{τ/log2,1}) for τ>0.
The equality of the two singular-weight exponents in (1) and (2), and the exact crossover law, remain open. The new finite arithmetic upper also recovers the earlier piecewise linear joint rate lower without an extra padding limit.

## 1. Negative stock debt and a sharper finite recurrent upper

The previous weighted width-debt lemma proves: any contiguous box of selected disjoint sum guards, with side lengths m_i≥2, is either a matching (every slice count one, all lengths equal), or has empty boundary slice, or has two consecutive slices on some axis containing at most B requests. The lemma follows by summing true interval lengths and expanding a_i=(1−λ)g_(i−1)+λg_i; with λ≤1/2 a negative inner coefficient forces λ(r_i+r_(i+1))<1. The integer budget B=ceil(1/λ)−1 is thus exact as an upper from this inequality. For arbitrary positive consecutive interval partitions, the earlier endpoint theorem also proves P≤2^(−t)∏(m_i+1) in any arity t≥2, including the weighted model.

Choose s=ceil(log_2(4(B+2)))≥2, so 2^s≥4(B+2); for t≥s set c_t=2^(−s)3^(−(t−s)). We prove for every arbitrary true weighted stock, all side lengths m_i≥2,
  P≤c_t∏(m_i+2)−B.                                       (4)

At arity s, use the arbitrary-width upper. The slack between the +2 padded and +1 padded volumes is at least
  2^(−s)[4^s−3^s] =2^s[1−(3/4)^s]≥(7/16)2^s≥B
since the product difference increases with each m_i and s≥2. This establishes (4) at the base for all lengths ≥2 without a recurrence.

For t≥s+1 induct in arity and total side length, allowing terminals where a single axis first has length 0 or 1 and all others still have length ≥2:
- Empty-axis terminal has P=0. Its padded RHS before subtracting B is ≥2c_t 4^(t−1) ≥ (2/3)2^s≥B; the first inequality's lower bound increases by factor 4/3 with t.
- One-axis terminal permits projection away from that fixed interval. Selected requests remain distinct and projected open sum windows disjoint: adding the same positive interval to two overlapping projected intervals cannot remove their overlap. All other lengths remain ≥2; the arity t−1 theorem gives (4) because 3c_t=c_(t−1).
- At a matching with all lengths ℓ≥2, the unsubtracted RHS is
    [((ℓ+2)/2)^s][((ℓ+2)/3)^(t−s)]
    ≥2^(s−2)(ℓ+2) ≥ B+ℓ,
  where the last inequality uses 2^(s−2)≥B+2. Thus P=ℓ satisfies (4).
- Delete an empty boundary slice and apply size induction to the smaller box (or to its one-axis terminal).
- Remove a two-slice separator carrying at most B requests. The two contiguous children have split-axis side lengths m′+m″=m−2. Their +2 padded volumes sum **exactly** to the parent's. Each child bound subtracts B, so adding both children and at most B removed requests leaves precisely the parent's −B. No crossing requests remain since each request has one unique index on the cut axis.

This induction establishes (4) for arbitrary shape/aspect ratios of true stocks and does not assume any entropy limit. For each fixed λ and d≥s, set m_i=k−2, divide by k^d and use the prior motif variational limit:
  Γ_d(λ)≤2^(−s)3^(−(d−s)).
For 2≤d<s, the arbitrary-width upper gives 3^d Γ_d≤(3/2)^d≤(3/2)^s; hence (1) uniformly. Because s=ceil(log_2(4(B+2))), one may take C=(3/2)4^β and B+2=O(1/λ). The previous lower Γ_d≥1/(2·3^(d−1)) gives P_-≥3/2. This proves the positive finite prefactor upper and exponent conclusion. For λ_d=(1/2)e^(−τd), s_d/d→τ/log2. Together with the endpoint upper, (1) yields exactly the prior lower rate log3−β min{τ,log2}.

## 2. A common finite motif law with independent block labels

Fix an integer m≥2 and use a common motif length k=3(2m+1). Denote a=m/(2m+1) and b=1/3. For each d and λ choose δ=λ², ε=λ²/d². All sites and motifs below are finite. Define two kinds of motifs as follows.

**Active dimer motif.** Take three disjoint consecutive blocks, each consisting of 2m+1 sites with successive gaps
  δ,G_0,δ,G_1,...,δ,G_(m−2),δ,1.
The m−1 random gaps G_u are independent uniform on a finite Q-point equally spaced grid of [1,2], Q≥2. We may take independent copies of their values in the three blocks. Choose only local guard indices 1,3,...,2m−1 in each block. These guards use no neighboring gap outside their block. Their left endpoints before block translation are
  A_t=tδ+Σ_(u<t)G_u+λδ,  0≤t≤m−1,
and each width ≤δ+2λ≤3λ. If t,t′ differ, the difference of their left endpoints depends on at least one random G at coefficient +1 or −1 (even for the final choice). Therefore different ordered selections across s independent active axes obey the conditional anti-concentration estimate used below.

**Ordinary triple motif.** Take 2m+1 triples, each at local positions 0,ε,2ε, and choose only its middle guard. Its left endpoint is λε and width ε. Again it uses no gap outside its triple.

Each axis draws one independent label j uniformly from {1,...,r}, with r≥d³, independently of the active/ordinary choice and all G values. In an active motif translate block number u=0,1,2 by uR_j. In an ordinary motif translate triple number u=0,...,2m by uR_j. Here R_j is superincreasing, say R_1≥100dk and R_(j+1)=100dk R_j. These translations give strictly increasing site stocks: even the entire local block lies only O(k) from zero. The guards selected within blocks are the actual physical consecutive weighted guards with the intended sizes.

With probability ≥1−d(d−1)/(2r) all d axis labels are distinct. Condition on distinct labels and the set of active axes. Then different choices of block/triple numbers over all axes have sum center shifts separated by more than the entire possible d-axis local sum interval diameter. Indeed at the largest differing label ℓ the difference is at least R_ℓ−2m Σ_(j<ℓ)R_j >R_ℓ/2; every local coordinate lies in [0,3k] independently of G, and the chosen R_1 dominates 6dk. As a result all packs from different block/triple choices are pairwise disjoint globally, not just a collection of independent lower estimates that could overlap.

For each fixed collection of chosen blocks with s active axes and d−s ordinary axes, there are M=m^s distinct tuples of active narrow-guard choices. Their actual full window length, including the ordinary translation/expansion, is at most 3λs+dε ≤4λ(s+1). For any two distinct tuples, condition on all G values except one independent grid variable appearing with coefficient magnitude one in their left endpoint difference. Since the ordinary contributions are common and the block shifts already fixed, this is exactly the earlier grid anti-concentration. The probability of widths overlapping is at most
  8λ(s+1)+1/Q.
This does not require different collision events to be independent. Deleting one endpoint per collision in the finite conflict graph yields expected disjoint pack size at least
  M[1−M(4λ(s+1)+1/(2Q))]                            (5)
by linearity of expectation. In the s=0 case the one full window fits and the weak estimate remains valid. For positive s all chosen windows have positive width, and disjointness is ordinary open disjointness including possible exact touching. Separation across different block choices is already ensured. The deleted conflict graph may differ between block choices; the expectation can be summed without independence.

There are exactly 3^s (2m+1)^(d−s) block/triple choices. Multiplying (5) by their number, taking the conditional expected pack, and dividing by k^d yields
  E[b_d/k^d | s] ≥ (1−d(d−1)/(2r)) a^s b^(d−s)
                 [1−m^s(4λ(s+1)+1/(2Q))]           (6)
whenever the bracket is nonnegative. This construction uses the **same law on k sites for every iid axis**. It is the reason there is no need for a congruence on m: replication into three active blocks and label separation preserves the useful per-block dimer density exactly, rather than replacing m by a much larger dimer count with its higher collision exponent.

## 3. Rare-active Poisson amplification at a fixed interior weight

Let λ>0 be fixed, and choose positive real c and integer cutoff L≥0 so that
  e_λ=m^L(4λ(L+1)+1/(2Q))<1.
For each d>c, choose active probability p=c/d in the common iid motif law of §2. The number S of active axes is Bin(d,p). Use (6) only on S≤L; elsewhere retain the trivial nonnegative packing. With r≥d³ and Γ_d≥G_d(k) this gives

  3^d Γ_d(λ) ≥ (1−O(1/d))(1−e_λ)
     (1+c(3a−1)/d)^d · Pr(Bin(d,θ_d)≤L),             (7)

where θ_d=p a/[pa+(1−p)b]. This is the exact request-weighted binomial reweighting: E[a^S b^(d−S) 1_A]=[pa+(1−p)b]^d Pr_(Bin(d,θ_d))(A). No claim that the unweighted number of active axes concentrates at the tilted mean is used.

Holding c,L,λ fixed while d→∞, d θ_d→3ac, so the binomial probabilities on the finite event {0,...,L} converge termwise by the elementary binomial-to-Poisson limit to those of mean 3ac. Since (1+c(3a−1)/d)^d→exp(c(3a−1)), (7) proves the exact lower

  P_-(λ)≥(1−e_λ)e^(c(3a−1)) Pr(Poisson(3ac)≤L).    (8)

Now let λ↓0 with m≥2 fixed and a tolerance 0<ζ<1. Choose
  L=floor((1−ζ)log(1/λ)/log m), Q≥λ^(−2),
  c=(1−ζ)L/(3a).
Then L→∞, e_λ≤λ^(−1+ζ)[4λ(L+1)+λ²/2]→0. The Poisson mean 3ac=(1−ζ)L lies strictly below the cutoff, and Chebyshev's inequality bounds its upper-tail probability by (1−ζ)/(ζ² L)→0. Therefore (8) yields

  liminf_(λ↓0) log P_-(λ)/log(1/λ)
    ≥ (1−ζ)² (3a−1)/(3a log m).

Let ζ↓0, then choose m=2: a=2/5, (3a−1)/(3a)=1/6. This proves (2), with no unjustified interchange of the d and λ limits. The physical ordinary triple width ε=λ²/d² was deliberately chosen d-dependent to prevent the inactive axes from introducing an increasing width dλ² at fixed λ. The two steps take liminf in d first at fixed λ, then λ→0, as required.

## 4. Joint-scale bound for arbitrary m

With λ now λ_d=(1/2)e^(−τd), use the same finite law with Q≥m^(2d) and any constant active probability p chosen so that the request-tilted parameter equals θ:
  p=θb/[a(1−θ)+θb].
Choose u>θ with u log m<τ, unless θ=1 where u=1 is sufficient (θ=0 is harmless). On S≤ud, the bracket error in (6) is uniformly o(1): m^S λ_d(S+1)≤(d+1)e^{(u log m−τ)d}/2→0 and m^S/Q→0. Under the tilted Bin(d,θ), the event S≤ud has probability 1−o(1), or exactly one for θ=1. Therefore normalized expected packing ≥(1−o(1))[pa+(1−p)b]^d, proving (3) by negative logarithm. θ approaching min{τ/log m,1} is permitted by continuity of the RHS and the original strict condition; no equality case is assumed for the collision estimate itself. The improved small-τ bound follows from m=2 so 1/a=5/2 and 1/b=3.

## 5. Controls and limits of the result

The standard-library checker verifies exact finite padded inequalities at several separator budgets and arities, including the base slack, empty and matching terminals and +2 child identity. It verifies actual weighted stocks with three copied dimer blocks and triple labels, no overlapping physical sums after within-block conflict deletion, and explicit dimer per-axis counts for m=2,3,4. The binomial-to-Poisson proof itself uses elementary asymptotics and the exact finite tilt identity; native rational checks verify all coefficient identities and finite lower over s cutoffs. No exact prefactor, equality P_-=P_+, or joint-scale rate conjecture is claimed.

The new result is the genuine divergent **fixed-weight** arity prefactor as λ approaches zero, with explicit nonmatching power bounds. This differs from the earlier discontinuity of the primary arity exponent at λ=0. The old conjecture about the exact double-scaling formula remains a conjecture; these improvements are rigorous restrictions on it. No external priority claim.
