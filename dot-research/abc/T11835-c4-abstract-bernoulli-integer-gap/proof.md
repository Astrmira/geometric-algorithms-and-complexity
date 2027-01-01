# Independent Bernoulli rare-load cover has an exact nonvanishing integrality gap

**This is an abstract probability/set-cover benchmark only, not a C4 physical-shape theorem.** It isolates a potential obstacle to replacing an integer leading palette pressure by fractional load entropy. Real ellipse selectors have correlated incidences, exact outsider geometry and a continuous shape space; none of those are modeled by independent Bernoulli entries here.

Let integer R→∞, N=⌊R log R⌋ demands, K=R² candidate sets. For every demand and every set, independently include the demand with probability p=1/R. Let T be minimum integer cover, and F minimum fractional cover (unit cost sets). To make them finite on every stock, allow an extra private singleton for each demand. With probability tending exponentially to 1, each demand belongs to at least one real candidate set, and every singleton in an integer or fractional cover can then be replaced without increasing cost by one incident real set (one replacement per singleton, fractional weights added). Thus adding singletons affects neither optimum on that event. We prove

    T/R → log 2,       F/R → 1/e      in probability,
    E T/R → log 2,  E F/R → 1/e,
    T/F → e log 2.

In fact T/R and F/R converge in every fixed positive L^u.

The exact leading gap exceeds 1, despite logarithmic average set load and polynomially many candidates. No conclusion about the actual physical palette follows from this.

## 1. Integer lower bound by first moment

For k=⌊cR⌋, any fixed choice of k real sets covers each independent demand with probability a_R=1−(1−p)^k. The number X_k of such covering k-subsets has

    E X_k = binom(K,k) a_R^N.

Stirling, with c>0 fixed, yields

    log E X_k/(R log R) → c+log(1−e^(−c)).

This is negative exactly when c<log2. Therefore with high probability there is no real k-cover for c<log2, and also no smaller cover (extend any smaller subset to k). The expected number of uncovered demands is N(1−p)^K≤N e^(−R)→0, so private singletons do not change the actual optimal cover with high probability. Thus T/R≥log2−o_p(1), and nonnegativity gives the same lower liminf for E T/R.

## 2. Integer upper bound: subexponential second moment plus bounded-difference amplification

Fix c>log2 and k=⌊cR⌋. Put q_R=(1−p)^k and b_R=(q_R/(1−q_R))²→b=(e^c−1)^−2<1.

Two k-subsets of real sets with overlap j cover a single demand simultaneously with probability

    1−2q_R+(1−p)^(2k−j)
      = (1−q_R)² [1+b_R((1−p)^(-j)−1)].

Let J be overlap of two independent uniform k-subsets of K real candidates. Independence across rows gives exact second moment ratio

    E X_k²/(E X_k)²
       = E [1+b_R((1−p)^(-J)−1)]^N.                         (1)

For R large, b_R bounded away from 1, and x=j[-log(1−p)] in [0,c+1]. The derivative

    d/dx log(1−b_R+b_R e^x)
      = b_R e^x/(1−b_R+b_R e^x)

is uniformly bounded above by some β_0<1 on this compact range, because b_R<1. Hence log of the bracket in (1) ≤β_0 j[-log(1−p)]. Since N[-log(1−p)]=(1+o(1))log R, choose fixed β∈(β_0,1); (1) is at most E[R^(β J)] for R large.

For every j≤k the exact hypergeometric factorial moment is

    E binom(J,j) = binom(k,j) (k)_j/(K)_j
                  ≤ binom(k,j) (k/K)^j.

Expanding a^J=(1+(a−1))^J for a≥1 gives

    E a^J ≤ (1+(a−1)k/K)^k ≤ exp((a−1)k²/K).

With a=R^β and k²/K=O(1), second moment ratio ≤exp(C R^β). Paley–Zygmund (or Cauchy–Schwarz on X_k 1_{X_k>0}) yields

    Pr{ real k-cover exists } ≥ exp(−C R^β).                 (2)

This is not itself a high-probability statement; we must amplify. Consider T with private singletons always allowed. It is a function of the N independent row vectors of Bernoulli memberships. Changing one row changes T by at most one: old cover still covers all other rows, and add that row's singleton if needed; reverse comparison identical. McDiarmid gives

    Pr{ T ≤ E T−s } ≤ exp(−2s²/N),
    Pr{ T ≥ E T+s } ≤ exp(−2s²/N).

If along a subsequence E T≥(c+δ)R for fixed δ>0, then (2) implies Pr{T≤k}≥exp(−C R^β), while lower-tail concentration gives ≤exp(−Ω(R/log R)), a contradiction since β<1. Therefore limsup E T/R≤c. Let c↓log2 and combine the first-moment lower. The same bounded-difference bound makes T/R−E T/R→0 in probability, so T/R→log2. In fact all positive fixed moments converge: T≤N and probability of fixed-order deviation from its mean bounded by exp(−Ω(R/logR)); integrate or use this bound times (N/R)^u≤O(log^u R).

This proof does not claim independence of different candidate covers; their overlap dependence is exactly included in (1). The rowwise singleton completion is only for concentration and is absent effectively with probability ≥1−N e^−R.

## 3. Fractional lower: discard collectively negligible extreme columns

For one real candidate, its load D has Bin(N,p) law with mean asymptotic log R. For fixed z>1,

    Pr(D≥z log R)=R^(−I(z)+o(1)),
    I(z)=z log z−z+1.                                      (3)

Chernoff gives upper exponent; one mass at ceil(z log R), using Stirling and k_load=O(log R)≪sqrt(N), gives matching exponent. Explicitly log binom(N,m)p^m(1−p)^(N−m)=m log(Np/m)+m−Np+O(log m+m²/N+Np²+mp)=−I(z)log R+o(log R). The threshold I(z)=1 is z=e (positive unique since I increasing on z>1).

Fix z>e. Expected number of columns above z log R is R^(2−I(z)+o(1))=o(R), so their number is o_p(R). By (3) with a sufficiently large z_max satisfying I(z_max)>2, union over K real columns shows maximum load ≤z_max log R whp. Each singleton has load1. Every feasible fractional cover's weights may be truncated to 1 individually without losing feasibility: any row whose incident weight was reduced already receives at least that one unit, and others unchanged. Thus ALL extreme real columns can contribute total weighted incidences at most o_p(R log R)=o_p(N), uniformly in the cover. Summing demand constraints, remaining columns (including singleton columns) have total weighted mass at least (1−o_p(1))N and each has load at most z log R. Hence F≥(1−o_p(1)) R/z. Let z↓e for liminf F/R≥1/e in probability. This is stronger than simply dividing by the absolute maximum load, which would use I(z)=2 rather than 1.

## 4. Fractional upper: select high-load columns without any integer rounding

Fix 1<z<e. Select every real column with load at least m=ceil(z log R); count H. With P_s=Pr(D≥m), E H=K P_s=R^(2−I(z)+o(1))≫R by (3). The columns are independent, so H/(EH)→1 in probability.

For demand row v let Y_v count selected columns incident to it. For fixed v the indicators over columns are independent Bernoulli, though indicators across rows are not independent. By exchangeability,

    μ=E Y_v = (K/N) E[D 1_{D≥m}] ≥ (m/N) E H.

Since m/N∼z/R, μ≥R^ε for some fixed ε>0 at large R. Chernoff for each row and union over N=O(R log R) give min_v Y_v≥(1−o(1)) μ whp (for example use relative error R^(-ε/4)). Weight each selected real column by 1/min_v Y_v. Every demand receives at least one unit, so

    F ≤ H/min_v Y_v ≤ (1+o_p(1)) E H/μ
        ≤ (1+o_p(1)) N/m ∼ R/z.

Let z↑e. Thus F/R→1/e and T/F→e log2 in probability. Since F≤T and T/R has bounded moments of every fixed order by §2, uniform integrability gives convergence of F/R in every fixed positive L^u, including expectation.

## 5. Why this matters and what it does not show

At the scale N≈R log R, candidate bank ≈R², independent incidence probability 1/R, the fractional optimizer can concentrate on columns at the extreme-load entropy threshold I(e)=1. There are superlinearly many just below threshold, each row has polynomially many such incident columns, so fractional weights work perfectly. But jointly covering all rows incurs an integer choice entropy: the exact leading coefficient is log2, not 1/e. The resulting factor e log2≈1.884169 is not a lower bound for real ellipse palettes. It is a rigorous warning that even logarithmic load, enormous candidate flexibility, and small average pair-codegrees do not automatically imply an asymptotically integral leading cover constant. The actual C4 problem requires physical correlated incidence geometry and a separate integer upper/lower analysis.
