# Centroid-balanced shifted-score construction removes the bin divisibility error

This strengthens the growing-saving statement of proof.md. The model and universal finite lower are unchanged: c≥2 dominant unit-vector parts of size M=K+h, one smaller part K, δ=1/(2M−1), a=(M−1)δ, b=Mδ, within dot≤a, across dot≥b. The rigid span has dimension d₀=1+c(M−1); saving r means at most d₀+K−1−r. Put T=r+1 and α=c h²/K.

**Improved theorem.** For every fixed h≥1 and every joint sequence r→∞ with r=o(K), irrespective of divisibility of T into M, the unrestricted true minimal c_min obeys

    c_min(K,h,r) h²/(4Kr) → 1.

The earlier proof used disjoint balanced bins of sizes floor(M/T),ceil(M/T), losing a small old-centroid term and requiring r=o(K^(2/3)) unless divisible. The following new score arrangement shares remainder rows uniformly and keeps the old centroid exactly zero. It eliminates that loss without an assumption on special-label permutations or c divisibility. It also reproduces the exact fixed-(h,T) grouped upper construction from proof.md.

## 1. A nonnegative score table with exact old centroid zero

Let q=floor(M/T)≥1, M₀=qT, and e=M−M₀∈[0,T−1]. In each rigid old M-simplex, partition M₀ of its vertices into T disjoint bins of exactly q vertices. For every special label j among T, choose height s>0 and old contrast score as follows:

- on its own pure bin: (T−1)sqrt(b)s;
- on all other pure bins: −sqrt(b)s;
- on the remaining e old vertices: 0.

Equivalently the shifted score divided by sqrt(b)s is T at its own pure bin, 0 at the other pure bins, and 1 at every shared remainder vertex. Thus each special label's sum of shifted scores is qT+e=M. Across all special labels every old vertex's shifted row sum is exactly T, including the remainder vertices. Original score columns sum zero and original score rows sum zero. They obey the exact lower −sqrt(b)s on cross-to-old contrasts; hence by the simplex tight-frame identity they define actual unique old contrast vectors in that old simplex span.

The exact norm and pair inner-product identities in ONE dominant part are

    ||W_j||² = M₀(T−1)s²,
    W_j·W_l = −M₀ s²   (j≠l).

Indeed score norm coefficient in units b s² is q[(T−1)²+(T−1)]=qT(T−1); the cross coefficient is q[−2(T−1)+(T−2)]=−qT. Remainder scores are zero, so add no contribution. Summing over all c mutually orthogonal old simplex contrast spaces multiplies by c. All T special labels have equal old norm and cross dot with no cycling; their old centroid is exactly zero.

## 2. Actual pair equality and physical completion

Give all T special labels the same free vector sqrt(Z)g for a unit g, and impose exact unit norms:

    Z=a−2sqrt(b)s−[1+c M₀(T−1)]s².

Their within-part pair dot constraint becomes Z≤−δ−2sqrt(b)s+(c M₀−1)s². Set the actual height by the equality

    c M₀ T s²=b,
    x=sqrt(b)s/δ = M/sqrt(c M₀ T).

Then the exact free norm is

    Z/δ = M/T−1−2x−x²/M.                            (Z)

The same completion as proof.md assigns the other N=K−T smaller labels height and old contrast zero, g coordinate −v₀ with v₀=(δ+sqrt(b)s)/sqrt Z, and a centered regular N-simplex in perpendicular free dimensions of norm² a−v₀². All special-other within dots are exactly a, remaining within dots are ≤a iff

    Z/δ ≥ (K−T)(1+x)²/(h+T).                         (R)

When (R) and (h+T)δ/(K−T)<a hold, this is an actual distinct unit-vector stock with free dimension K−T=K−1−r, old cross inequalities valid. The latter positive-simplex-radius condition holds for fixed T with K large and for any T=o(K). No nonphysical zero or new extra direction is used.

## 3. Uniform joint growing asymptotic without divisibility

Fix ε>0 and choose c as an integer ceiling of (4+ε)TK/h² (at least 2). Then

    α≤(4+ε)T+h²/K,
    x ≤ [h/(T sqrt(4+ε))] M/sqrt(K M₀).

For fixed h and T→∞, T=o(K), we have M/K→1 and M₀/K→1, since 0≤M−M₀<T=o(K). Write θ₀=2/sqrt(4+ε)<1. The exact desired gap from (Z) and (R) is

    D = hM/[T(h+T)] −2x−x²/M
        − (K−T)(2x+x²)/(h+T).

There is **no bin-imbalance term** because the centroid was made zero. Let D₀=hM/[T(h+T)]>0. The ratio of the main negative term (K−T)2x/(h+T) to D₀ is ≤θ₀(K−T)/sqrt(KM₀)→θ₀<1. The ratio of (K−T)x²/(h+T) to D₀ is O_h(1/T)→0. The ratios of 2x and x²/M to D₀ are O_h(T/K) and smaller, tending to zero. These statements use fixed h and T→∞, T=o(K) and are independent of e=M mod T. Hence D>0 for all sufficiently large K, proving the actual construction.

The finite unrestricted lower from proof.md remains α>4r−h/2. Since T=r+1 and c as chosen gives α≤(4+ε)T+h²/K, the unrestricted normalized c_min h²/(4Kr) tends to 1 after letting ε↓0. This covers every r→∞ with r=o(K), not just selected or divisible subsequences.

For completeness, in the fixed h,T regime choosing c≈α K/h² with α>h+2T+2sqrt(T(T+h)) gives x→h/sqrt(αT), and (Z)/K→1/T while (R)'s right divided by K→(1+x)^2/(h+T)<1/T. Thus the new exact geometry also attains the earlier grouped fixed-(h,T) threshold.

No fixed unrestricted r≥2 equality is claimed; the proportional regime r~βK with β∈(0,1) has not been settled here. The original finite lower and grouped lower proofs are untouched; this supplement only strengthens the construction and its joint-growth consequence.