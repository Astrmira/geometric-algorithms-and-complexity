# One iid law: superlinear strong nets down to every diverging threshold

The finite worst-case question (cf. [arXiv:2612.15139](https://arxiv.org/abs/2612.15139)) does not impose a single sampling law. Here we strengthen the [iid odometer](../c1-odometer-iid/README.md) **below** its logarithmic cutoff.

There is one compactly supported atomless law in R³ and one countable family of rational-centred open unit balls containing B(0,1−η), for any prescribed 0<η<1. Almost surely for every fixed B≥0, eventually on **every** block of N iid samples starting at 0 through floor(N^B), simultaneously at every integer threshold 1≤k≤N, the minimum number τ of sampled sites hitting all k-heavy library balls satisfies the following. Write L=log₂ N, g=kτ/N.

* For every fixed δ>0, g=Ω_{B,δ}(1+log₂(1+log₂(N/k))) whenever k≥L^δ. The law does not depend on δ.
* For 2≤k≤L, write u=log₂ k, v=log₂ L. Then

      g ≥ c u / (1+min{log₂ u, log₂(v/u)})² .

  In particular g diverges whenever both k and N/k tend to infinity, however slowly. No saturation at k≈log N or full single-log answer to C1 is asserted.

The change is to use iid **occupancy as the retention experiment itself**. One large-radix table serves exponentially different sample sizes, by tiling its two side coordinates at the inverse occupancy scale. The price for net enumeration depends on log k, not the log of the ambient radix.

## Local lemma

Let D be large, d₀≤d≤√D for a sufficiently large absolute d₀. Put b=floor(D/(64d)), H=2^b, n=H^(8d). Use d rounds of the [stretched exchange](../c1-exchange-stretched/README.md), independent uniform permutation lines of radix H³ followed by identity digits H,H³,H. Keep **all** input sites in the geometry. Mark them independently occupied with probability p, H^(−3/4)≤p≤H^(−1/4), independently of permutations. With failure at most exp(−2^(c√D)), for every d²≤k≤d⁴ hitting every path that sees ≥k occupied labels by occupied labels costs

    Ω(np d log₂ d / k).

Here and below the constants are uniform. To verify, set h=floor(1/p), s=floor((log₂ d)/4). Thus 1/(2h)≤p≤1/h. The entry-normality requirement is [1/(2h),2/h] per permutation line. In fact p≥(1−1/h)/h, so Chernoff and a union bound over entries conditional on the permutations give failure at most 2dn exp(−Ω(H³/h)).

For a fixed occupied roster of size ≤2n/h and proposed bad subset of size ≤β n/h, β=γ s/K with s≤K≤d⁵, repeat the independent three-state comparison of the stretched exchange §§1–2. Each normal entry gives line probabilities in [1/(2h),2/h] for occupancy; conditioning to actual line counts costs exp(O(n b/H³)). Tile both side coordinates by intervals of length h and the middle by length 2A where A=16hK. Drop the remainders. The retained volume is ≥n/2 since h/H and A/H³ tend uniformly to zero. There are Θ(n/(Ah²)) boxes; at least half have bad probability sum ≤16β Ah by the global sum. Inside a box the cited light-box proof applies literally with h for H, A for its L and K for its auxiliary threshold: each paired slice has order h isolated endpoints except for the discarded high-budget slices and a lower tail; unsafe columns cost at most 512γh². The successful edge probability on safe columns is ≥2^(−s−1). Since s≤(log₂ h)/4 and K≤h, failure to get Ω(Ah) disjoint exchanges costs exp(−Ω(h² 2^(−s))) per light box. Intervals need not start at zero: every identity move stays inside its own interval and collects the same labels as after translation.

Thus a normal round fails to give Ω(n/h) such exchanges with probability ≤exp(−Ω(n 2^(−s)/(hK))), including conditioning since b h K 2^s/H³=o(1). For at least half the rounds to be normal and fail costs at most 2^d exp(−Ω(d n 2^(−s)/(hK))) by sequential exposure. The log number of bad subsets is O(n s log d/(hK)), using **K≤d⁵**. The ratio d 2^(−s)/(s log d) tends to infinity with d, so a fixed large d₀ suffices. Sum over K and include nonnormality to obtain the stated failure bound. As in the cited §3, swapping successful pairs and following all other good labels yields a bad-free path with ≥c₁ dK occupied labels. Use K=ceil(k/(c₁d)), in the permitted range after increasing d₀. This proves the lemma.

## Address allocation

Use eight roots as in [compact odometer §3](../c1-compact-odometer/README.md), together receiving half the law. They each have mass 1/16. Use the remaining half for the eight old far-bank trees unchanged, so [the iid proof](../c1-odometer-iid/README.md) still handles k≥L, including one covering ball. All roots share the construction of private tangencies in compact odometer §2.

At each new-bank generation with D=(8+i)2^a, i=0,…,7, the number of parents in this tree is P=2^q with q=D−(8+i). Each has 2^D equiprobable children. The calendar guarantees a choice with x=L−q in [.4D,.8D]. At every sufficiently large generation (use placeholders before that), at **every** parent install two menus of round counts, indexed by j≥0:

    floor(2^(2^j)),        floor(D^(1/2^(j+1))).

Keep only d in [d₀,√D], counting repeated entries separately. Give each entry weight w=1/(8(j+1)²); the total is <1. For each entry form a list of nominal log counts y=.4D+t b/4 with integer 0≤t≤ceil(.4D/(b/4)), of length M=Θ(d). For a particular y use

    T = ceil(2^(y+b/2) w / (16 M n))

independent n-site tables. This is exponentially large, since log₂ n≤D/8, b≤D/64 and j=O(log D). Assign each label in these tables exactly

    F = floor(2^D w / (M T n))

children, filling unused slots with isolated placeholders. Rounding is uniformly negligible as F too is exponentially large. This fits by summing the allocated fractions. Use the compact odometer §2 isolated-union realization with copies, protecting all finite path signs on descendants. The address law is uniform, independent of table permutations. The geometric choices can be made deterministically for each finite realization. No short coordinate claim is needed.

## Sampling and the two menus

Poissonize a length-N block with mean N. Choose y nearest x, so |y−x|≤b/8. The independent counts on labels of its tables have common mean

    λ = N F/(16P 2^D) = (1+o(1)) 2^(x−y−b/2).

Their occupancy probability p=1−exp(−λ) is in the lemma range. Apply the lemma to every table there, projecting any sample net to its occupied labels. A path with k distinct occupied labels is k-heavy even with multiplicities; no other table can pay for it. Summing over PT disjoint tables gives

    g ≥ c PT n p d log₂ d / N ≥ c' w log₂ d,

since M=Θ(d). Union over all selected tables and menus costs only exp(O(D)), then conditioning the Poisson total to equal N costs O(√N). Even summing over N^B starts leaves summable failure. Borel–Cantelli and Fubini fix one realization of all permutations for all integer B simultaneously. Overlapping blocks need no independence.

For large k≤L the first menu takes the largest d≤√k, giving d²≤k≤d⁴ and j≤log₂ u. If √k>√D and the next first-menu value was just omitted, the second menu's top value floor(√D) works for k≥D and k≤L≤2D. In the second menu take the first d≤√k. Except for the top choice, the preceding floor exceeds √k, so d⁴ may be slightly below k due to rounding. In either menu one may use the local lemma up to **2d⁴** unchanged (still K≤d⁵), covering this rounding since (d+1)^4≤2d⁴. Then log₂ d=Ω(u) and j=O(1+log₂(v/u)). For bounded k use the argument below. Taking the better menu proves both assertions.

For that bounded range one can dispense with any sliding. Fix an integer k₀ exceeding the entire bounded exception range. Use a fixed first-menu d≥max(d₀,√k₀), eventually installed, and apply the proved bound at d². Monotonicity gives τ_k≥τ_{d²}=Ω(N) for every k≤k₀. This argument is almost sure eventually, not deterministic, and needs no extra balls.
