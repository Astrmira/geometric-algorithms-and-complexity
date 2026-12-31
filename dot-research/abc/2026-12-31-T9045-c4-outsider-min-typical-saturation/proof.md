# Saturating probes restore rational typical exponents for every fixed demand arity

## The theorem

In the true finite-witness outsider-minimum box repertoire model of dependency B, with any fixed selected-demand arity k≥1, the following hold:

1. The expected exponent α_mean exists and is rational, as already proved in B.
2. The typical logarithmic exponent α_typ exists deterministically and is rational, with
       log E(P_n)/log n → α_typ in probability.
3. Each exponent has a bounded denominator when the semialgebraic format is bounded; no equality between them is asserted.

This extends the earlier typical result (which used monotonicity only for α<1 or the upper envelope α=k). It is valid for arbitrary intermediate exponents between one and k. The actual fixed-free C-R1 counterexample from dependency C shows α_mean≠α_typ can occur within precisely this model, so it is important that this theorem derives the typical exponent separately rather than transferring the mean.

The new mechanism is a finite-arity occurrence formula for a random independent probe hitting the union of neighborhoods of eligible demand centers. This computes an expected saturation rather than an expected count. A bounded-format semialgebraic threshold then separates polynomially rare from non-polynomially-rare saturation; inclusion monotonicity and independent substock amplification convert the latter into a genuine high-probability power lower bound.

## 1. Mixed sample-size extension of fixed-arity pattern probability

We will use the theorem from dependency A on finite semialgebraic patterns, with the following extension. Let the fixed r color classes have respective deterministic real size parameters N_i(n,y)∈[1,n^D], semialgebraic in n≥2 and additional parameters y, for fixed D. The actual class counts are floor(N_i). Classes may have different fixed semialgebraic compact supports (positive volumes) and respective fixed comparable densities. For a semialgebraic family of relations R, the probability p_R of one tuple drawn from the r color groups still has a uniform semialgebraic surrogate s_R∈[0,1] such that

    c L_n^(−K) s_R ≤ p_R ≤ C_M L_n^K s_R+O(n^(−M)), L_n=1+log n,

for any desired M. Fixed format bounds include r, support descriptions, D and size functions; the same function s_R can be used independently of M.

Proof changes to dependency A are as follows. For each proper nonempty I of color roles, in descending size, define its high fiber set via the threshold

    U_I(x_I) ≥ 1/∏_(i∉I) N_i,

where U_I is the semialgebraic volume surrogate for the current remaining relation conditional on x_I. Removing this high projection from the current relation leaves every such fiber bounded by
    C L_n^K / ∏_(i∉I) N_i;
the log loss is uniform because 1≤∏N_i≤n^(Dr) and the monotone log-volume bound remains valid even for a threshold of 1. A high tuple has expected number of complement extensions≥c 2^(−r) because floor(N_i)≥N_i/2. Its selection uses only its I groups, so the remaining colors are conditionally independent iid as before.

For the conditional second moment write m_i=floor(N_i). For a complement relation with expected count μ(A)∏m_i, the contribution of overlap set J among its color positions is bounded by

    (∏_(i∈J)m_i)(∏_(i∉J)m_i²) ∫ f_J²
      ≤ B μ(A) (∏_i m_i) (∏_(i∉J) m_i/N_i)
      ≤ B E Z,

using the already processed larger-subset fiber bound f_J≤B/∏_(i∉J)N_i. Empty overlap gives ≤(EZ)², full overlap EZ. Hence high tuples extend with probability≥c L_n^(−K), and final low relation probability is comparable up to logs to min(1, μ(A)∏N_i). The same finite arity induction, max of smaller surrogates, and final volume split as A gives the result. To make the tiny-volume additive error O(n^(−M)), choose a threshold n^(−L) with L>Dr+M+2 before multiplying by the product of size parameters. The number of recursive terms is fixed. All predicates include the N_i graphs by fixed semialgebraic formulas. Additional uniform constants from normalizing different support rectangles and product densities are harmless.

We also need some color roles to come from a common **uncolored** stock of n iid points, with distinct sample indices for those roles, while other groups (probes) remain independent fixed separate samples. Apply A's uncolored comparison only to the stock roles: in one direction randomly color the n stock indices, conditional on a chosen witness tuple (including probe choices), with constant probability of prescribing all labels. Given counts, pad stock colors to n samples. In the other direction deterministically split the stock into r_stock blocks of floor(n/r_stock); comparing n draws per stock role to that smaller count costs a constant number of block-combination union terms. Leave the independent probe samples unchanged throughout. This comparison holds even if the relation depends on n and the desired probe counts, as the same relation and probe sample size are used throughout. Repeated outsider witness roles are merged via the finitely many allowed role partitions, as in B.

## 2. Semialgebraic surrogate for expected repertoire saturation

Retain B's notation: cumulative small-window eligible scale count Q_h, H=∏h_j, fixed rectangle Ω, and union U_h(P) of h-neighborhoods of eligible centers. For every stock,

    H Q_h≤vol(U_h)≤3^p H Q_h,
    E(P)≥c Q_h.

On the event all actual positive width components are≥2n^(−D0), there are O(L_n^p) assigned dyadic scales h∈[n^(−D0),1]^p and E(P)≤Σ Q_h over those scales. By B's width tail and finite-role union bound, choose an integer D0 fixed (uniform in bounded format) to make the exceptional probability O(n^(−M0)) for any desired fixed M0. In what follows choose M0>k+4. No expected count on this bad event is needed: saturations are ≤1.

Let t∈[n^(−(k+1)),1], h in the cutoff range, and define a=t/H, N=max(1,a)∈[1,n^(pD0)]. Independently of the stock draw floor(N) uniform probe θ-points from Ω. Conditional on the stock, the probability that one probe belongs to U_h is

    1−(1−vol(U_h)/vol(Ω))^floor(N).

It is comparable, by fixed constants, to min(1,N H Q_h). If a≥1 this is comparable to min(1,t Q_h). If a<1 we have exactly one probe; its probability is vol(U_h)/vol(Ω)≈H Q_h. Since H Q_h≤vol(Ω), the product a times that probability is comparable to t Q_h, which in turn is comparable to min(1,t Q_h) (tQ_h≤vol(Ω) in this case). Thus for every stock and every t,h,

    Pr(probe hit U_h | P) · min(1,a) ≍ min(1,t Q_h).

Now hit U_h is a finite existential semialgebraic pattern event: choose a probe θ, an eligible selected demand S with its anchor within h of θ, and finite witness tuples establishing the cumulative width inequalities R_j<2h_j whenever not automatic from the width cap. Enumerate repeated roles and impose distinct indices on the stock role blocks exactly as in B. There is one separate probe color and finitely many stock colors. Invoke §1 with the stock counts n and probe count parameter N. Taking max over the finitely many role-partition surrogates and multiplying by min(1,a) gives a semialgebraic function s(n,h,t)∈[0,1] satisfying

    c L_n^(−K) s(n,h,t) ≤ E[min(1,t Q_h)]
         ≤ C_M L_n^K s(n,h,t)+O(n^(−M)).

The extra multiplier is≤1, so does not magnify the uniform additive error. This argument avoids any independence assumption among eligible demands; probe groups are independent conditional on the entire stock. The pattern family itself remains fixed arity. In particular no growing sample list is embedded into a semialgebraic formula.

Globally put

    S_E(n,t)=E[min(1,t E(P_n))],
    F(n,t)=max(t, sup_(h∈[n^(−D0),1]^p) s(n,h,t)).

The supremum is semialgebraic by the first-order least-upper-bound formula (no attainment required). F∈[t,1], F(n,1)=1. For lower, E≥c Q_h implies S_E≥c' E min(1,t Q_h) for each h, since min(1,c x)≥min(1,c)min(1,x); also S_E≥t from E≥1. Thus S_E≥c L_n^(−K)F.

For upper on the good cutoff event use min(1,tΣQ_h)≤Σ min(1,tQ_h), then integrate. There are O(L_n^p) dyadic h, all in the real domain of the supremum. The bad cutoff event contributes at most O(n^(−M0)). Choose M>k+4 in the pattern estimate. Since F≥t≥n^(−(k+1)), both this rare error and the O(L_n^p n^(−M)) sum are absorbed by a constant times F. Therefore uniformly for all n≥2 (asymptotic n≥k suffice) and t∈[n^(−(k+1)),1],

    c L_n^(−K') F(n,t) ≤ S_E(n,t) ≤ C L_n^K' F(n,t).

Use the semialgebraic monotone envelope

    G(n,t)=sup_(n^(−(k+1))≤u≤t) F(n,u).

Then G is nondecreasing in t, G(n,t)≥t, G(n,1)=1, and the same two-sided comparison holds with G: for lower use the exact monotonicity of saturation S_E in t and take supremum of its lower bounds at u≤t; for upper use F≤G. The actual model's E need not be pointwise monotone for this analytic comparison.

The same G works for the inner open and outer closed box repertoire costs of B: only the deterministic packing/cover constants differ, and Q_h, pattern functions, and width cutoff are the same. This will allow an inclusion-monotone lower comparator even for a general measurable family sandwiched between these boxes.

## 3. A rational threshold from a semialgebraic monotone inverse

For any real c∈(0,1) define

    T(n,c)=inf{t∈[n^(−(k+1)),1]: G(n,t)≥c}.

The set is nonempty (G(n,1)=1), so T is well defined and semialgebraic in (n,c). It may be an unattained infimum: if t>T then the definition of infimum and monotonicity give G(n,t)≥c; if t<T then G(n,t)<c. We will only use strict threshold comparisons.

For fixed c, positive one-variable semialgebraic growth implies T(n,c)≍_c n^(−β(c)) for rational β(c). Here subscript c permits constants depending on c, not n. Its exponent is uniformly denominator-bounded by fixed format of the graph in (n,c), specialized at any c; coefficient values do not affect that bound. Indeed after quantifier elimination and one-dimensional semialgebraic decomposition the eventual graph is a real algebraic branch with Puiseux leading order, whose reduced denominator is bounded by the polynomial degree.

We have 0≤β(c)≤k. The first follows T≤1. For the second, any t with G(n,t)≥c has S_E(n,t)≥c' L_n^(−K') c and S_E≤t n^k by the repertoire envelope. Hence T≥c'' L_n^(−K') n^(−k), so the exponent cannot exceed k. For c_1<c_2, T(n,c_1)≤T(n,c_2), giving β(c_1)≥β(c_2). There are only finitely many rational values within [0,k] with the bounded denominator. Consequently β(c) assumes a largest value β_* which it holds for every sufficiently small positive fixed c. In particular

    β_* is rational with the same format-uniform denominator bound.

This threshold definition needs no continuity in c or t, no asymptotic exchange of limits, and no assumption that the semialgebraic surrogate has a uniform positive limiting coefficient; allowing c↓0 across finitely many possible exponents handles different constant-height plateaus.

## 4. Typical upper and lower power bounds

For a fixed rational a>β_*, with a≤k+1, take t=n^(−a). For every fixed c∈(0,1), β(c)≤β_*<a; hence n^(−a)<T(n,c) for all sufficiently large n (depending on c). Thus G(n,n^(−a))<c eventually for every c>0, and this univariate nonnegative function tends to 0. It is semialgebraic because a is rational; also it is≥n^(−a)>0. Semialgebraic growth therefore implies G(n,n^(−a))=O(n^(−η)) for some η>0, not just an unspecified slow decay. The saturation comparison gives S_E(n,n^(−a))→0. Since E≥n^a implies min(1,n^(−a)E)=1, we obtain Pr(E(P_n)≥n^a)→0. Arbitrary positive exponent tolerances follow by choosing a rational a strictly in the desired gap (or E≤n^k if above the envelope).

For a fixed rational 0<a<β_* choose a small constant c with β(c)=β_*. Then n^(−a)>T(n,c) eventually and G(n,n^(−a))≥c. For each ε∈(0,a), the saturation comparison yields

    Pr(E(P_n)≥n^(a−ε)) ≥ S_E(n,n^(−a))−n^(−ε)
                         ≥ c' L_n^(−K')

eventually, after adjusting constants. This is not necessarily a high probability; it is a lower probability that decays at most polylogarithmically.

Use now the inner/outer monotonicity comparator if necessary. Apply the last bound to E_out(P), for which the same G holds and which is inclusion-monotone. For N large choose m=floor(N^s), any fixed s∈(0,1). The N stock contains floor(N/m) mutually independent m-stock blocks. The chance none has E_out≥m^(a−ε) is at most

    exp(−c' floor(N/m) (1+log m)^(−K')) →0.

By inclusion monotonicity E_out of the full N stock is at least that of every block. Therefore E(P_N)≥E_out(P_N)≥m^(a−ε) with probability tending to one. Given any exponent tolerance δ>0 below β_*, choose rational a sufficiently close from below to β_*, then positive ε sufficiently small and s<1 sufficiently close to one so that s(a−ε)>β_*−δ. Since log m/log N→s, this yields Pr(E(P_N)≥N^(β_*−δ))→1. If β_*=0 the lower bound E≥1 is automatic.

Combining upper and lower proves the deterministic typical exponent α_typ=β_*, rational and bounded denominator. The proof is independent of α_mean and remains valid when the mean is dominated by rare global restrictions, as in C. For mean one can equivalently take t=n^(−(k+1)): then tE≤1/n and S_E=t E[E] exactly, and along this path the same positive semialgebraic G has rational growth. This also explains how one saturation model distinguishes typical and mean powers.

## 5. A useful broader interpretation, and limitations

The threshold method separates a polynomially small occurrence probability from an event of only subpolynomial rarity. The latter can always be made typical at arbitrarily small loss in power by a modest independent-block enlargement for inclusion-monotone stock geometries. The former has negligible upper-tail probability. A mere mean estimate cannot make this distinction when k>1.

The result holds for B's finite-minimum, fixed-axis box-sandwich class, whose arbitrary outsider correlation is retained; it does not assume all windows are independent. It also allows an actual family of windows sandwiched between monotone boxes even if the family itself is not monotone. No claim is made for general feasible shape windows without this occupancy bridge, or for outsider-absence events of unbounded effective witness size. Thus the unrestricted C-R1a deterministic existence and its rationality conjecture remain open, while this important genuine subclass is resolved for all k. C-R1 equality remains false by C.

Dependencies:
A. c4_finite_pattern_probability_final/proof.md (semialgebraic volume surrogate and finite-arity pattern trimming).
B. c4_outsider_min_box_exponent_final/proof.md (fixed finite witness minima, cumulative occupancy, polynomial width cutoff and deterministic box comparisons).
C. c4_cr1_free_mean_typical_counterexample_final/proof.md (true counterexample showing mean and typical divergence in this class).
