# Uniform actual legal-only majority/backfill modulus for full-iid exact-rank logarithmic-girth native lifts; linear-log entropy stability and integer near-exact decoding

2026-12-28. Addendum to
c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md
and to NAV's earlier exact-profile entropy proof. This is a stronger quantitative all-word decoding statement, not a new IID experiment. It replaces a square-root Pinsker estimate by a one-sided conditional-information estimate. It deliberately concerns actual legal Boolean words of the full independent-permutation distribution, not arbitrary syndrome units, arbitrary nonlegal vectors, or all deterministic lifts.

## 1. A simultaneous structural entropy event for all physical words

Use the actual connected proper square cubic incidence base B of n materials and n rows, n divisible by 3, and its independent uniform per-incidence width-L lift A (N=nL). The same actual base incidence type has exactly one bijection of its row-fiber positions to its material-fiber positions. Retain the typed fiber dictionary for decoding; no unknown satisfying word is used.

For any physical Boolean word x (not yet assumed legal), let p_v be its actual selected fraction in material fiber v. For each base row r form the empirical triple-pattern distribution q_r of the L actual physical rows in that row fiber, retaining all eight possible patterns. Its three marginals are exactly the p_v for that base row, regardless of the actual permutations. Let h(t)=-t ln t-(1-t)ln(1-t) be binary entropy, H(q) the entropy of a finite distribution, and define
   Delta(q_r) = (2/3) sum_{v in r} h(p_v)-H(q_r).
For fixed compatible integral type data (fiber counts k_v=Lp_v and row pattern counts Lq_r), the expected number of actual words of these types is exactly
   prod_r multinomial(L; Lq_r) / prod_v binomial(L,k_v)^2.
This is the independent-pool count: the numerator counts actual row pattern arrangements with fixed marginals, each independent incidence permutation hits a uniform subset of its required size, and degree three cancels the denominator exponent against the number of material words. Invalid types contribute zero.

The multinomial is at most exp(L H(q_r)); each binomial is at least exp(L h(p_v))/(L+1). There are at most (L+1)^(n+8n) choices of type data, even ignoring consistency. Thus the expected number of ANY actual words with mean row Delta > gamma_L, for
                      gamma_L = 12 ln(L+1)/L,
is at most
       (L+1)^(11n) exp(-n L gamma_L) = (L+1)^(-n).
By Markov, with probability at least 1-(L+1)^(-n) the following deterministic statement holds simultaneously for every one of the 2^N actual Boolean words:
                  (1/n) sum_r Delta(q_r) <= gamma_L.       (1)
No individual word, unknown target, solver output, small syndrome, or prechosen defect budget was fixed beforehand. The event can be used for adaptively obtained actual words too. It need not be mechanically checked by enumerating all words. We condition on this independent high-probability IID certificate event in the reduction analysis.

## 2. Sharper physical singleton entropy stability

For a single row distribution q on actual three-bit truth patterns let b denote the total mass outside the three exact-one/singleton patterns. Define q' by keeping every singleton pattern unchanged and replacing all bad patterns by one fixed singleton. Let E indicate a bad original pattern, so Pr[E=1]=b. The modified bit X'_i is determined by (X_i,E): it is X_i when E=0 and the corresponding fixed singleton bit when E=1. Therefore for every i,
   H(X'_i) <= H(X_i)+h(b).
This conclusion is valid even when b>1/2. Also the original triple pattern is determined by q' on E=0, and on E=1 there are at most five possible original nonsingleton patterns. Hence
   H(q) <= H(q')+h(b)+b ln5.
Writing p_i,p'_i for input and modified marginals, we obtain
   Delta(q) >= Delta(q') -3h(b)-b ln5,     |p'_i-p_i|<=b.    (2)

Now use the special true singleton support, not arbitrary approximate parity. Any pair of bits of q' determines the third, and
           Delta(q')=(1/3) sum_{i<j} I(X'_i;X'_j).
Choose an index i with largest p'_i=a>=1/3 and let s=1-a in [0,2/3]. For j≠i with p'_j>0, conditional on X'_j=1 we have X'_i=0 with probability one. In the conditional-KL definition of mutual information the corresponding summand is exactly
   p'_j D_KL(delta_0 || law(X'_i)) = p'_j ln(1/s).
All other summands are nonnegative. If s=0 every other p'_j=0 and the limiting bound below is zero. Otherwise sum over the other two j, whose p'_j sum to s, to obtain
          Delta(q') >= (s/3) ln(1/s) >= (ln(3/2)/3) s.
Because sum_i min(p'_i,1-p'_i) <= 2s (equality if a>=1/2, and otherwise the left is one while 2s>1), we get the desired linear stability:
          Delta(q') >= (ln(3/2)/6) sum_i min(p'_i,1-p'_i).    (3)
This is sharper here than a squared covariance/Pinsker lower bound. It uses the physical exact-one singleton pattern structure directly.

Let bbar=(1/n) sum_r b_r, and measure nearest repeated Boolean word distance by
      hbar=(1/n) sum_v min(p_v,1-p_v).
Nearest rounding chooses a majority bit in each true material fiber (either bit on ties). Its actual Hamming distance from x is exactly hbar N. Degree three and 1-Lipschitzness of t→min(t,1-t) imply the mean over base rows of the last sum in (3) is at least 3(hbar-bbar). Concavity of h gives mean h(b_r)<=h(bbar). From (2), (3), and the simultaneous event (1) we obtain for EVERY actual Boolean word
   (ln(3/2)/2)(hbar-bbar) <= gamma_L+3h(bbar)+bbar ln5,
or, writing c0=2/ln(3/2)<5,
   hbar <= min{1/2, bbar + c0[3h(bbar)+bbar ln5+gamma_L]}.  (4)
This remains mathematically correct if hbar-bbar is negative (then the lower estimate is merely vacuous). No source gap or rank premise is used in (4). The nearest-repeat distance vanishes with bbar and gamma_L; the uniform type event provides the rigor.

## 3. Native legal decoder, switched graph and explicit modulus

Assume x is physically legal, |x|<=N/3. In any actual cubic graph with this word, let n_i count rows containing exactly i selected materials. Summing incidences gives n_1+2n_2+3n_3=3|x|<=N, hence n_0>=n_2+2n_3. The physical parity defect is D=n_0+n_2, and the actual nonexact-one fraction is
        bbar=(n_0+n_2+n_3)/N <= (3/2) D/N.
For an original iid physical word with epsilon=D/N<=1/3, put b_*=1.5epsilon<=1/2. Since h increases on [0,1/2], (4) gives
   hbar <= min{1/2, b_* + c0[3h(b_*)+b_* ln5+gamma_L]}.    (5)
If epsilon exceeds 1/3 one can simply use the trivial hbar<=1/2; we do not incorrectly use binary entropy monotonicity beyond its range.

The actual reduction does at most K+1 type-preserving switches, including the final exact-rank compensation if needed. A switch changes at most two physical rows, so for every fixed physical word x on the final accepted graph A* its defect on the original A is at most
             D_A(x) <= D_A*(x)+2(K+1).
Its weight and all material-type fiber counts p_v are unchanged. Thus apply (5) using the original row profiles with
          epsilon' = [D_A*(x)+2(K+1)]/N,
provided epsilon'<=1/3. The proof only needs the simultaneous entropy event of the original iid matrix, not iid randomness of the repaired graph. If the actual number of switches is known, use that measured number instead of K+1. All original q_r may be computed if desired from the stored original inventory and x, but the universal modulus based on actual final physical defect needs only the conservative edit count.

Now majority round each actual material fiber to a bit, obtaining a base word y. Its repeat differs from x in exactly hbar N material positions. On the original matrix every material flip changes at most three parity defects. The repeated word's physical defect is exactly L D_B(y), so
                    D_B(y) <= n(epsilon'+3hbar).
Moreover by physical legality of x, |y|<=n/3+hbar n. Because n is divisible by 3, delete any excess selected bits to reach |y_legal|<=n/3, with at most hbar n flips and another at most 3hbar n defect increase. This gives an explicit target-free base decoder
      D_B(y_legal)/n <= epsilon' + 6hbar.       (6)
All steps manipulate actual fibers and actual base labels; no unknown target or semantic reconstruction beyond the stored typed dictionary is needed. In particular it is a polynomial decoder from ANY actual near-legal solution returned by a solver on the accepted physical inventory. If the independent raw solver does not know the dictionary, the reduction that sampled the lift can still apply it to the returned physical word. Blind recovery of arbitrary base type labels from the raw incidence alone is not asserted (equal base readouts may merge). Actual base output defect and legality are verified directly.

Equations (5),(6) give O(epsilon' ln(1/epsilon') + ln L/L) uniformly as epsilon'→0. For one explicit conservative bound, using h(t)<=t ln(e/t), c0<5, ln5<2, and epsilon'<=1/3 yields
   hbar <= 40 epsilon' ln(e/epsilon') +5gamma_L,
   D_B(y_legal)/n <= 241 epsilon' ln(e/epsilon') +30gamma_L.     (7)
Here at epsilon'=0 use the continuous convention epsilon' ln(e/epsilon')=0. To verify the constants, 1.5epsilon'<=1/2, and
 b_*+5[3b_*ln(e/b_*)+b_*ln5] <=
 1.5epsilon'+22.5epsilon'ln(e/epsilon')+15epsilon'
 <=39epsilon'ln(e/epsilon') <=40epsilon'ln(e/epsilon').
Then epsilon'+6·40epsilon'ln(e/epsilon') <=241epsilon'ln(e/epsilon') since the logarithm is >=1. The bound is not claimed sharp.

The new exact-rank proof guarantees every actual final odd word repeats a base odd word, so at final defect zero one can additionally conclude the exact repeated form directly, with zero rounding distance. Equations (4)-(7) concern *nonzero* legal residuals and only the IID event; they do not need or imply a universal bounded all-syndrome-unit coset decoder. This is explicitly compatible with the earlier universal large unit-coset leader lower bound: unit syndromes need not be realized by legal words, and the present bound is nonlinear, of physical size O(D ln(N/D)+n ln L), not a universal O(D) syndrome right inverse.

## 4. Two consequences and exact randomized scope

**Quantitative fixed-gap transfer.** For any connected native base with every physical legal word having defect >=alpha n (fixed alpha>0), (7) forbids an actual final legal word whose epsilon'+gamma_L are sufficiently small. In particular this improves the elementary Pinsker-square-root modulus: choose a fixed epsilon' smaller than a constant multiple of alpha/ln(e/alpha), then the right side of (7) is <alpha for large L. For example epsilon'<=alpha/[20000 ln(e/alpha)] suffices for every 0<alpha<=1 and large enough L depending on alpha. Indeed write a=ln(e/alpha)>=1. Then ln(e/epsilon_limit)=a+ln20000+ln a, ratio to a at most 1+ln20000+1<12 (use ln a<=a); monotonicity of t ln(e/t) on (0,1] gives the first term <=241*12 alpha/20000<alpha/6. The gamma term is o(1). Since 2(K+1)/N=o(1), half that final physical epsilon threshold gives a fixed positive gap. This proof conditions on the actual IID all-words type event, not on rank preservation alone.

**Integer near-exact decoding for an exact-NO base.** At L=n^C with C>=64, n gamma_L=o(1) and 2(K+1)/N=o(1/[n ln(en)]). For every sufficiently large n, if a legal final word has
                    D_A*(x) <= L/[2000 ln(en)],
then epsilon' <=1/[1000 n ln(en)] for large n. Using (7) and monotonicity of t ln(e/t),
   n·241epsilon'ln(e/epsilon')
       <= (241/1000)·ln(1000en ln(en))/ln(en) -> 241/1000<1,
and 30n gamma_L->0. Therefore the computed base legal word has integer defect <1, hence exactly zero. This gives an actual absolute defect amplification lower for accepted exact-NO bases: except on the IID type-event failure, every legal final word has D > L/[2000 ln(en)]. The fraction is only order 1/(n ln n), NOT a fixed-gap conclusion from exact NO. It is useful for exact decision using sufficiently close returned words but does not itself provide such a word or an algorithm to find one. The base and switched actual inventory have all constraints checked by their respective direct verifiers.

The bound (1) fails with probability at most (L+1)^(-n), before any repair. All accepted-trial properties of the exact-rank theorem depend on the original sampled matrix and on mechanical switches, and have total acceptance probability >=1/3 for sufficiently large n. No independence is required: conditional on acceptance the all-word entropy event fails with probability at most 3(L+1)^(-n). With bounded independent retries, the first accepted trial has this same conditional guarantee; a direct union bound T(L+1)^(-n) is also valid. No claim of deterministic correctness on a pathological accepted sample whose IID type event fails. The final returned base word is always a true verified legal word whatever the sample; any probabilistic closeness/defect promise is used only for the stated through-reduction guarantee.

This is a verified-distribution legal-only decoder that avoids the generic unit-syndrome obstruction without a small quotient inverse, source expansion, or a supplied true word. It is not a generic arbitrary deterministic-lift modulus and does not imply NP subset BPTIME(n^{O(log n)}) or NP subset BPP. Peer mathematical audit requested. No new raw experiment.
