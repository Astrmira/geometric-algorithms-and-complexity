# Exact unlabelled order-type enumeration with exactly two interior points

## Attribution and relation to the earlier geometric packet

This packet adds an exact symmetry-quotient enumeration to Michael Gene Dobbins and Seunghun Lee, *Inscribable Order Types*, Discrete and Computational Geometry 72 (2024), 704–727, DOI https://doi.org/10.1007/s00454-023-00591-0, arXiv:2206.01253v2 https://arxiv.org/pdf/2206.01253. Their §3.2 (Proposition 3.2, Theorem 3.3, Remark 3.3.i) already gives the complete nested two-function representation and its circle realization, even with any chosen two distinct interior centers of a strictly convex body. Their Theorem 4.4 extends inscribability to simple abstract order types with at most two interior labels. Their §3.3 uses MacMahon's plane-partition formula to count the full function representations and obtain the asymptotic order-type count, with Corollary 3.4 giving the factor-two bounds from swapping the two interior points. Their convention in §1 is orientation-preserving order-type equivalence. These are established prior results, not new claims from this research.

The earlier packet `Universal convex hull chord type domain and exact rational two-viewpoint circle realization` (manifest 6f15cce65fc35873ef5382dbf822ae5979185fff6c403e9f9086fb0369866441) was derived independently before finding this prior paper. Specifically its nested pair representation, universal circle realizability, and fixed-mask pair count are alternate coordinate proofs of the same already established representation/counting mechanism, not priority claims. Its explicit circular row 2-CNF of chord signs, direct two-chord mask permission, one-way chord comparison encoding for the opposite-gate SAT model, the fixed rational half-angle greedy construction and exact legacy 712 match remain useful independent formulations and direct ES applications. This note should accompany any dissemination of that earlier packet. It does not claim every abstract three-interior-point type is realizable; Dobbins–Lee posed that separately as Q4.5. No unsupported external claim resolving Q4.5 is used here.

**New exact refinement proved below.** Let h>=3 be the number of extreme points, so total size is h+2, and let U_h^{+} count unlabelled simple planar order types with exactly two interior points, preserving orientation (mirrors distinguished unless isomorphic). Let U_h^{±} count the same types with reflection identification. Write Cat_k=binom(2k,k)/(k+1), m=floor(h/2), and

    F_h = Cat_(h+1) - 2^(h+1) + h+1,
    T_h = Cat_m - 1                          if h even, else 0,
    R_h = binom(2m+1,m) - 2^(m+1) + 1        if h even, else 0,
    S_h = 2^(h mod 2)*binom(2m+1,m) - (h+1).

Then the exact two conventions give

    U_h^{+} = (F_h + T_h)/2,
    U_h^{±} = (F_h + T_h + R_h + S_h)/4.

This is an explicit all-size Burnside refinement of the previously cited asymptotic result; no priority beyond the difference from that particular paper is asserted. By its Theorem 4.4 these also count the simple abstract order types with two interior labels. The asymptotic constants are U_h^{+} ~ 2*4^h/(sqrt(pi)*h^(3/2)) and U_h^{±} ~ 4^h/(sqrt(pi)*h^(3/2)).

## 1. The uniquely anchored shuffle representation

Choose an ordered pair (p,q) of the two inner labels. Orient their line from p to q and write L for all outer points on its left, R for all those on its right, in each case in their actual counterclockwise hull order along those two arcs. The arcs are nonempty. At each p,q reverse all R rays into the same open left half-circle as the L rays. For a fixed center the strict angular order is a binary shuffle W in the two ordered lists (L symbols 0, R symbols 1). Each of the two words W_p,W_q must contain exactly r R symbols for the same nontrivial side count r, and each word excludes the two pure concatenations. As p travels to q, every cross-pair normalized angular comparison can change only in the direction that an R ray passes earlier than an L ray; equivalently the number of R symbols in EVERY prefix of W_q is at least its number in the corresponding prefix of W_p. All such nested pairs are realizable by Dobbins–Lee Theorem 3.3, or the independent actual rational construction in the preceding packet. These facts identify the full admissible representation set.

For an *unlabelled orientation-preserving* order type with a marked ordered pair (p,q) of the two inner elements, this data is complete and unique. The order of outer vertices on each side is intrinsically fixed: traverse the counterclockwise hull starting at the first L after the R arc. There is exactly one such starting vertex because each side is a nonempty consecutive arc. An isomorphism preserving orientation and the ordered pair sends each side list to its corresponding ordered side list, without a remaining cyclic-label freedom. Then the full triple signs are determined: outer-only signs by the hull order, both-inner/one-outer signs by the L/R mask, and each one-inner/two-outer sign by the normalized order at that center with the prescribed ray reversals. Thus two marked representations with identical shuffle words have an orientation-preserving relabeling, and distinct admissible word pairs cannot be relabelled in this marked way. This is the same completeness content as the earlier Dobbins–Lee function representation. Removing the mark on the ordered interior pair has exactly the two possibilities p,q or q,p; a possible symmetry swapping them will be handled by the orbit theorem, not assumed absent.

For fixed h,r, let c=binom(h,r). Among all c^2 pairs of words with r R symbols, the number satisfying prefix dominance is c^2-binom(h,r-1)*binom(h,r+1), via first-crossing suffix swap (brief proof in the preceding general chord packet). Removing both pure extreme shuffles at both endpoints subtracts exactly 2c-1. This is because the minimum word at the p endpoint admits every other word, and the maximum word at q admits every other word; p=max or q=min are already inside their union. The identity is also precisely the specialization of Dobbins–Lee's plane-partition representation count. Summing over r=0,...,h (end terms vanish by the same formula), Vandermonde's identity gives

   sum_r [binom(h,r)^2 - binom(h,r-1)binom(h,r+1)]
     = binom(2h,h) - binom(2h,h-2)
     = Cat_(h+1).

The other sum is -2*2^h+(h+1). Hence there are exactly F_h ordered representations across both side counts. This simplifies the known representation total but does not yet settle the symmetry quotient. We now count its orbits exactly.

## 2. The actual symmetry actions on words

Denote bitwise complement by c(W) (swap L/R) and reversal of the word by v(W).

Swapping the two marked centers, and rotating the coordinate system by pi to make the new directed line forward-horizontal, swaps the side names. The normalized ray directions do NOT reverse: an old L ray rotates by pi and is then flipped as a new R ray, while an old R ray's old normalizing flip agrees with the new coordinate rotation into its new L side. Hence the old normalized order at q becomes the new order at p with colors complemented, and conversely. Thus the mark-swap involution is

    tau(W_p,W_q)=(c(W_q),c(W_p)).

The two-center-marked equivalence above shows precisely that U_h^{+} counts orbits under this involution. No other orientation-preserving relabeling of a marked side list is possible.

For reflection identification, reflect the actual stock across the directed line p-q, keep the marks, and maintain the counterclockwise convention in the reflected plane. The side lists swap, and normalization reverses the order of ALL normalized rays in the left half-circle: a vector at normalized angle theta in (0,pi) becomes one at angle pi-theta after reflecting and applying its new side flip (one may check separately the old L and old R rays; both give the same reversal). Consequently reflection induces

    rho(W_p,W_q)=(v(c(W_p)),v(c(W_q))).

It commutes with tau and the product is sigma(W_p,W_q)=(v(W_q),v(W_p)). Each action preserves the admissible nested nonextreme-word domain; this is also a consequence of its direct actual geometric meaning, and follows immediately from reversed/complemented prefix counts. Every orientation-reversing isomorphism of actual stocks is an orientation-preserving isomorphism after applying one reflection. Hence the reflection-merged unlabelled type equivalence is exactly the orbit relation of the four-element action {1,tau,rho,sigma}; even if some small sizes have a kernel, the same orbit average remains valid. It remains to count the three fixed sets, not to assume generic absence of symmetries.

## 3. Mark-swap fixed points: a Catalan number

A tau-fixed pair has W_q=c(W_p); both words have the same R count, so this requires h even, h=2m, r=m. Prefix dominance is then exactly that at every prefix of W_p its R count is at most half the prefix length. Treat each L as +1 and R as -1; W_p is a Dyck path of length2m. Conversely every such Dyck word gives the nested complement pair. There are Cat_m such words (the standard first-negative-prefix reflection count). Only the pure all-L-then-all-R word is an excluded extreme among these Dyck paths, and its complement also excluded; the opposite pure sequence does not qualify as a Dyck word for m>0. Thus |Fix(tau)|=Cat_m-1 if h even and0 if h odd, as claimed. Burnside's averaging theorem immediately gives U_h^{+}=(F_h+T_h)/2.

## 4. An elementary prefix-pair count needed twice

Let B_m be the number of ordered pairs (u,v) of length-m arbitrary binary words (no prescribed total counts) with every prefix of v having at least as many R symbols as the corresponding prefix of u. We prove

    B_m = binom(2m+1,m).

For each position of the pair, write u_i,v_i as 0/1, and map it bijectively to two consecutive unit steps (2v_i-1, 1-2u_i). Their combined increment is 2(v_i-u_i), so the even-position partial heights of the resulting length-2m walk from height0 are all nonnegative exactly when prefix dominance holds. The odd-position heights are then at least -1, and conversely a walk staying at least -1 has nonnegative even heights (even parity). Hence B_m counts all length-2m walks that stay above or at -1. For a fixed endpoint2j>=0 there are binom(2m,m+j) unconstrained walks. Reflect the initial segment up to the first hit of -2 in each bad walk, across height -2; this bijects them with unrestricted walks from -4 to endpoint2j (every such walk necessarily crosses -2), numbering binom(2m,m+j+2). Therefore sum over j>=0 telescopes to binom(2m,m)+binom(2m,m+1)=binom(2m+1,m). This also follows by the weighted nonnegative Motzkin-prefix recurrence at each pair position; we use that independent recurrence for finite controls upto m=100.

## 5. Reflection fixed points: reverse-complement words

A rho-fixed pair has both W_p=v(c(W_p)) and W_q=v(c(W_q)), which is impossible for odd h and forces r=m for even h=2m. Such a word is uniquely determined by its first m binary symbols, its second half is their reverse complement. For k<=m prefix dominance is just the condition of B_m on the first halves. For k>m prefix dominance is equivalent to that at h-k: indeed the number of R symbols in a suffix of length h-k is (h-k) minus the R count of the prefix of length h-k. Both total R counts are m, so their difference of prefix counts at k equals the difference at h-k. Thus there are B_m nested pairs of such words before excluding the pure extremes.

Among these, the minimum pure L^m R^m has an all-zero first half and may be W_p with any of the 2^m possible other first halves. The maximum pure R^m L^m may be W_q with any other first half. Their intersection is one pair, and the other appearances of pure words are already included by nesting. Therefore the nonextreme fixed count is B_m - 2*2^m + 1, giving R_h exactly.

## 6. Swap-then-reflect fixed points: an arbitrary middle bit

A sigma-fixed pair is (W,v(W)), with W's prefix R counts at most the reversed word's prefix R counts. For k<=h/2 this says that the first k symbols of W contain at most as many R as the last k symbols of W. For k>h/2 the same condition is equivalent to that for h-k by subtracting both counts from the full total, so only the first m=floor(h/2) prefix conditions matter. The first m symbols of W and the reversed last m symbols form exactly a prefix-dominant binary pair counted by B_m. If h is odd its middle symbol is independent and freely chosen. Thus before removing pure words there are 2^(h mod2) B_m choices across all possible side counts including the all-zero and all-one words.

If W is pure, prefix dominance relative to its reversed word allows exactly the minimum concatenation L^(h-r) R^r for each r=0,...,h: the maximum pure word with both colors fails the very first prefix. These h+1 pairs are precisely all invalid cases (the reversed W is then also pure). Remove them to get S_h. Burnside's orbit average over {1,tau,rho,sigma} proves U_h^{±}=(F_h+T_h+R_h+S_h)/4. This completes the exact enumeration, treating both orientation conventions and all parity cases. It does not merely replace the previous bounds by an experimentally guessed sequence.

## 7. Exact controls and independent public census comparison

The included `check.py` enumerates all admissible nested word pairs at h=3,...,12 (1,017,120 total), computes the full four action images explicitly as packed binary words, counts each fixed set and counts actual orbit representatives by their lexicographic minima under the two-element and four-element actions. It asserts exact equality to all four formulas, plus the two quotient formulas, at every h. It independently verifies the prefix-count identity B_m by exact integer height DP through m=100 and gives closed formula values through h=100. No numerical optimization or geometric realization heuristics are used. In particular the small exact counts are:

| outer h | ordered representations | orientation-preserving unlabelled | reflection-merged unlabelled |
|---:|---:|---:|---:|
|3|2|1|1|
|4|15|8|6|
|5|74|37|22|
|6|308|156|90|
|7|1182|591|311|
|8|4359|2186|1146|
|9|15782|7891|4006|
|10|56749|28395|14410|
|11|203928|101964|51210|
|12|734721|367426|184536|

An additional independent primary-source comparison is available from Günter Rote, *NumPSLA — An Experimental Research Tool for Pseudoline Arrangements and Order Types*, arXiv:2503.02336v2 (30 Oct 2026), https://arxiv.org/pdf/2503.02336, Table 2 (p.15). Rote counts abstract order types merging reflections; for exactly two interior points the anti-diagonal n=h+2 of that table gives exactly 22,90,311,1146,4006,14410,51210 for h=5,...,11, in agreement with every one of the seven values here. All such abstract types are realizable by Dobbins–Lee Theorem 4.4. This is corroboration of the exact new formula against an independent prior complete finite enumeration, not a premise of its analytic proof. No count for three interior points or general ES7 is implied.
