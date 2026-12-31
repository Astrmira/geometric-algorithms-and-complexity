# C3: even-dimensional affinely deformed moment curves — exact run trace criterion and sharp one-sided nested constant

Companion to odd-dimensional exact trace transfer (183, core trace-norm coefficient argument independently supplied by a collaborator) and the general nested interval theorem (184). We prove the even-dimensional analogue; here one extra run is possible and its feasibility is controlled exactly by a divided-difference sign, not just the odd-dimensional interval count. All sets are genuine free-radius Euclidean balls on actual affine moment-curve labels. No assertion about arbitrary free stocks, fixed radii, or general C1 window follows.

## 1. Statements

Let d=2m even, d≥2, \(p(t)=(t,\ldots,t^d)\), \(x(t)=A p(t)+b\) with real invertible A, \(Q=A^TA>0\), \(h(t)=p(t)^TQp(t)\). Suppose
\[
                             h^{(d+2)}(t)\ge0\quad\forall t.       \tag{C}
\]
Its derivative polynomial is nonzero (leading Q_dd>0). Then on any ordered finite stock of distinct parameters, the following exact ball-trace statements hold for both open and closed free-radius balls:

(i) Every union of at most m contiguous intervals is realizable. No trace has more than m+1 runs.

(ii) An exact specified set with m+1 nonempty runs is realizable **if and only if** the order-(d+1) divided difference of h can be zero at d+2 distinct cut positions strictly bracketing those runs in their prescribed adjacent gaps (or before/after the extreme labels if the corresponding run reaches the stock endpoint). Equivalently its limiting divided differences at the lower and upper endpoint cut tuples strictly straddle zero. Repeated finite endpoints use the continuous, Hermite divided difference. A cut interval unbounded on one side has the corresponding −∞ or +∞ limit as below. This is an explicit finite sign criterion for all trace patterns.

(iii) The derivative h^{(d+1)} is strictly increasing with a unique real zero t_*. If the whole parameter stock lies in [t_*,∞), the exact trace family consists of all ≤m-interval unions, plus exactly those (m+1)-run patterns whose first run contains the first label. Symmetrically on (−∞,t_*], the extra runs must contain the last label. Ordinary undeformed moment curves, and positive diagonal Q, have t_*=0 and thus this exact anchored family on nonnegative stocks.

(iv) For a right one-sided stock of N labels with this anchored extra-run family, its exact strong-net number is \(1+\tau_k^{(m)}(N-1)\) at every k∈[1,N], where τ^(m) is the ordinary ≤m interval optimum on N−1 labels (τ=0 for k>N−1). Every nested family can without increasing any net size or losing nestedness be modified to select the first label at all these thresholds. Thus by 184, for every fixed polynomial threshold window [N^a,N^b] with m=o(N^a), optimal nested max ratio again tends to 1/ln2 (m_N allowed to grow in this range). Left one-sided is symmetric. For a stock crossing t_* the exact criterion (ii) applies, but no sharp fixed-m nested constant is claimed here; if m_N→∞ with m_N=o(N^a), containment between ≤m and ≤m+1 interval families already yields the same asymptotic nested ratio by comparison with 184 (see §8).

The condition (C) is automatic for d=2. For even d≥4 it holds for all A with
\[
                 \kappa(Q)\le\frac d{d-2}
    \quad\Leftrightarrow\quad \sigma_{\max}(A)/\sigma_{\min}(A)
                                  \le\sqrt{d/(d-2)} .
                                                                    \tag{1}
\]
The inclusive endpoint is safe. This guarantee is sharp in the worst case even for the weaker conclusion “every stock has at most m+1 ball runs”: above it there exists an invertible A of the given condition number with an actual ordinary ball giving m+2 alternating runs on only d+3=2m+3 labels. A violation of the spectral bound for a particular A need not fail (C); diagonal Q of any condition number remains safe.

## 2. Divided differences, Hermite errors, and real positive ball radii

For every real polynomial P(t)=Σ_{i=0}^d P_i t^i, put \(v=-(A^T)^{-1}(P_1,\dots,P_d)^T/2,\ c=b-v,\ r^2=P_0+|v|^2\). Then
\[
                      |x(t)-c|^2-r^2=h(t)-P(t).
\]
If h−P is negative anywhere among the desired sample labels, r² is strictly positive; the represented trace is a genuine ordinary ball, not just a lifted sign pattern. Empty trace is trivial from far away. Conversely every ordinary free-radius ball has such a degree-≤d P. To remove finite equality signs for an actual open ball, decrease its radius squared slightly (preserving all strictly inside labels and positivity of r²); for closed balls increase it slightly preserving all outside labels. Thus in studying nontrivial traces one can use strict signs throughout; lower realizations below will also be strict.

We use standard polynomial divided-difference facts, with their continuous extension to repeated nodes (Hermite). The Hermite–Genocchi integral for order j expresses
\[
 h[t_0,\ldots,t_j]=
     \int_{\Delta_j} h^{(j)}\!\left(\sum_{i=0}^j w_i t_i\right)\,dw,
\]
where the j-simplex \(\Delta_j\) has volume 1/j! in the usual coordinate measure. This follows by repeated integration of the fundamental theorem of calculus (or the ordinary formula followed by continuity for repeated nodes). If h^{(j)} is a nonzero nonnegative polynomial and at least two nodes are distinct, the integral is strictly positive: the convex combination parameter covers a nontrivial interval, the inverse image of any open positive-derivative subinterval within it has positive simplex-interior measure, and zeros of a nonzero polynomial are finite. In particular under (C) all order-(d+2) divided differences at such node multisets are strictly positive. This also ensures h^{(d+1)} is strictly increasing, by integrating its nonnegative nonzero derivative. Its leading degree is d−1 odd and leading coefficient positive, so its limits at −∞,+∞ are respectively −∞,+∞; exactly one zero t_* exists.

For any fixed multiset of d+1 other nodes, the difference identity
\[
 h[t_0,\ldots,t_d,u]-h[t_0,\ldots,t_d,v]
     =(u-v)\,h[t_0,\ldots,t_d,u,v]                              \tag{2}
\]
holds for polynomials by the recursion/symmetry of divided differences, then continuous extension. Thus an order-(d+1) divided difference is strictly increasing in each individual node as long as the combined multiset in the right side has at least two distinct values (automatically if u≠v), under (C).

For a polynomial h and multiset of cuts z₁,…,z_q, let P be its unique Hermite interpolation polynomial of degree<q (matching values and derivatives for repeated nodes). It is exactly the remainder of h on division by \(\prod(t-z_i)\). Its highest coefficient is the order-(q−1) divided difference of h on those nodes. The ordinary Hermite interpolation error is
\[
 h(t)-P(t)=h[z_1,\ldots,z_q,t]\prod_{\ell=1}^{q}(t-z_\ell),
\]
valid including the continuous repeated-node extension. These facts will ensure that interpolation at d+2 cuts produces a polynomial of allowable degree d whenever its order-(d+1) divided difference vanishes.

For later limits we use the elementary monomial formula: the order j divided difference of \(t^l\), for l≥j, is the homogeneous symmetric sum of total degree l−j in its j+1 nodes, with each weak monomial of that degree appearing once (and zero if l<j). It follows e.g. by polynomial division / generating function, or induction on j from the difference recursion. It holds also at repeated nodes by continuity. Since h has degree 2d, leading coefficient Q_dd>0, its order-(d+1) divided difference with one variable u tending to ±∞ and other nodes fixed has leading term \(Q_{dd}u^{d-1}\); with two repeated variable nodes u,u the leading term is \(d Q_{dd}u^{d-1}\), from d ways to allocate total degree d−1 between the two occurrences. Both have opposite signs at negative and positive infinity because d−1 is odd. No derivative sign assumption is needed for these limit signs.

## 3. Every ≤m-interval union, by a movable double Hermite cut

Let desired nonempty trace have q≤m contiguous runs. Choose 2q distinct cuts bracketing the runs strictly in the corresponding adjacent gaps (including outside stock endpoints for extreme runs). Add m−q pairs of distinct cuts strictly beyond all sample nodes, giving **d=2m fixed distinct cuts** C. The product of their factors is negative exactly on the intended selected labels and positive on all others; extra pairs outside do not alter these signs.

Temporarily append two coincident extra cuts u,u, making d+2 nodes. The continuous function of u
\[
                             h[C,u,u]
\]
is order d+1 and has opposite signs at negative and positive infinity by §2. Hence choose a real u with this divided difference zero. Let P interpolate h at the d+2 cuts, in the Hermite sense if any repeated (u can even equal an old cut, then it is a multiplicity-three node; the highest divided-difference coefficient still applies). Its usual degree bound is d+1, but that coefficient vanishes exactly by choice of u, so deg P≤d. For t a stock parameter different from u, the Hermite error is
\[
        h(t)-P(t)=h[C,u,u,t]\,(t-u)^2\prod_{z\in C}(t-z).
\]
Order d+2 divided difference is strictly positive by (C) and §2 (the original d distinct cuts ensure the convex hull of nodes nontrivial). Thus all desired signs hold strictly except possibly at t=u if u is one of the stock nodes. In that case precisely this one label has zero power, because other stock nodes avoid all fixed cuts and u. Shift P's constant slightly up to include u if desired, down to exclude u otherwise; preserve all other strict finite signs. This works also if u is the only selected node, or q=m and cuts touch any stock endpoints by choosing actual strict gaps. If all sample labels selected, simply shift to strict inclusion as needed. Radius positive follows from at least one included label's resulting strictly negative power. Empty trace trivial. This proves the lower part of (i) with actual balls; importantly it did not require h^{(d)}≥0 or a false direct degree-d interpolation at d+2 distinct arbitrary cuts.

## 4. Maximum m+1 runs and exact cut criterion

A trace with m+2 nonempty runs contains d+3=2m+3 ordered labels alternating −,+,…,− for the strict residual h−P. Their order-(d+2) divided difference is strictly negative: at ascending nodes t_i the denominator in its barycentric sum has sign (−1)^i because d+2 is even, while the residual sign is (−1)^{i+1}. Every summand is negative. But the divided difference equals that of h because deg P≤d, and is positive by (C), contradiction. This proves the upper in (i).

Consider now an exact m+1-run desired trace. There are d+2 gap cuts, two per run. If they can be chosen with \(h[\text{cuts}]=0\) (order d+1), the interpolation polynomial P on these distinct cuts has degree≤d, and its error at every stock node equals a positive order-(d+2) divided difference times the cut product (d+2 even). The product is negative precisely in the bracketed runs. This gives the real ball with positive radius and strict signs.

Conversely, if a genuine ball has that trace, first make all stock signs strict as in §2. The power h−P tends to +∞ at both ±∞ (degree 2d, leading Q_dd>0). Every run has sign changes from outside to inside and back, with the external signs at infinity available if it reaches a stock endpoint. Thus select a real root of h−P in each prescribed open cut gap, obtaining d+2 distinct cut positions. The polynomial P of degree≤d agrees with h at these nodes; uniqueness of interpolation and its leading-coefficient formula imply their order-(d+1) divided difference is exactly zero. (No extra roots are needed; indeed by Rolle and the strict increasing (d+1)-st derivative there cannot be more than d+2 distinct zeros, but that is not required.) This proves the if-and-only-if in (ii) for actual traces.

The intervals for the ordered d+2 cuts are disjoint ordered open gaps, possibly the first/last unbounded in the matching cases. They form a connected product of intervals. By (2) the divided difference increases strictly in each cut variable. Its infimum/supremum are the continuous divided differences at the lower/upper endpoint tuples (choose approaches coordinatewise), with possible repeated finite nodes treated by Hermite extension. For an unbounded first lower endpoint, fixing all other finite nodes, the one-variable monomial leading term gives −∞; similarly an unbounded last upper endpoint gives +∞. These suffice to determine the corresponding product infimum/supremum since arbitrary approaches or other endpoint limits can only decrease/increase by monotonicity; in particular no indeterminate simultaneous infinite limit is needed (there is at most one unbounded variable on each extremizing side). Because cuts are chosen in open intervals, strict coordinatewise increase makes a finite endpoint infimum or supremum unattainable inside. By continuity and connectedness, zero is achieved exactly when infimum<0<supremum. This yields the explicit finite sign criterion stated, including equality endpoint cases (an endpoint difference zero does not count as straddling).

## 5. The anchored family on one-sided stocks

Suppose all sample parameters t_i≥t_*. If a desired m+1-run trace does not contain the first label, its first cut is strictly between stock labels (and not before the stock), so every cut is ≥t_* and at least one strictly above. The order-(d+1) divided difference is strictly positive because h^{(d+1)} is positive on (t_*,∞) and its simplex-average has positive measure in that interval. No zero can occur. If the first run does contain the first label, its first cut is free in (−∞,t_1), while all other cuts can be fixed in their strict gaps above t_*. Let the first cut tend to minus infinity: its divided difference tends to −∞ by §2. As it tends to t_1≥t_* from below, the limiting divided difference is positive (all other cuts >t_*, so the above positive integral applies). Continuity gives a zero at an admissible first cut. By §4 any such anchored trace is actual. Reflect the discussion for a stock t_i≤t_*, using the free final cut toward +∞ and negative derivative to the left. This proves (iii).

For diagonal positive Q, \(h^{(d+1)}\) is a sum of nonnegative multiples of odd positive powers of t, with nonzero leading term, so zero at0, sign as described. Also \(h^{(d+2)}\) is a sum of nonnegative even powers (nonzero), making (C) automatic for positive diagonal Q regardless of spectral spread.

## 6. Sharp even-dimensional universal condition-number cone

For d even, compute the symmetric matrix for \(h^{(d+2)}(t)/(d+2)!=\operatorname{tr}(QH(t))\):
\[
 H_{ij}(t)=
 \begin{cases}
  \binom{i+j}{d+2} t^{i+j-d-2},&i+j\ge d+2,\\
  0,&i+j<d+2,
 \end{cases}\qquad 1\le i,j\le d .
\]
Its first row and column are identically zero. Put D=d−1 odd and \(a_k=\binom{d+2+k}{d+2}\), 0≤k≤d−2. The block on remaining indices has
\[
 \operatorname{tr}H=\sum_{k\text{ even}}a_k t^k,\qquad
             \|H\|_F^2=\sum_{k=0}^{d-2}(D-k)a_k^2 t^{2k}.
\]
Exactly the coefficient argument independently verified for odd dimensions in 183 applies with D in place of d and denominator index d+2: for each even k, trace square has a_k² contribution; for odd k (strictly interior), it has \(2a_{k-1}a_{k+1}/a_k²=2k(d+k+3)/[(k+1)(d+k+2)]\ge1\). (This is the binomial recurrence with L=d+2.) Thus \(\|H\|_F^2\le D(\operatorname{tr}H)^2\), strictly for t≠0 when D>1. Since the nonzero block has rank≤D, \(\|H\|_*\le D\operatorname{tr}H\). At zero its block is the D×D reversal J_D, trace one, singular values one.

Normalize λ_min Q=1 and κ=λ_max Q. As in 183,
\[
 \operatorname{tr}(QH)\ge\tfrac12[(\kappa+1)-D(\kappa-1)]\operatorname{tr}H\ge0
\]
under κ≤(D+1)/(D−1)=d/(d−2) for d≥4. This is inclusive. For d=2 the block size one and derivative of order4 is simply 4! Q_{22}>0 irrespective of κ. Therefore (1) implies (C). Strict divided differences in §2 handle zeros of derivatives even at the endpoint threshold.

To show sharpness for actual ball run counts when d≥4, choose Q on coordinates 2,…,d equal to \(I+(\kappa-1)(I-J_D)/2\) and Q_{11}=1, cross entries to index1 zero. It is PD with specified κ. At t=0,
\[
 \operatorname{tr}(QH(0))=(D+1)/2-\kappa(D-1)/2<0
\]
above threshold. All nonzero monomials of h are even powers: Q is diagonal plus reversal anti-diagonal of sum i+j=d+2, which is even. Thus h is even, and h^{(d+2)}<0 on a small symmetric interval around zero. Choose d+2 distinct symmetric cuts within that interval, and d+3 ordered symmetric sample nodes interleaving and just outside the extreme cuts, all within the same sign interval. The interpolant P at the d+2 cuts has degree at most d+1, but is even by uniqueness of interpolation and symmetric data. Since d+1 is odd, deg P≤d. Error equals the negative order-(d+2) divided difference times the cut product, giving strictly alternating −,+,…,− on the d+3 nodes (even number of cuts, both extreme product signs positive). The genuine radius is positive by any included label. This gives m+2 actual runs, the minimum 2(m+2)−1=d+3 labels for that number, and proves the sharp worst-case spectral guarantee even for conclusion (i)'s maximum-run statement. No claim that (C) is necessary for *every* A whose entire stock trace families happen to have ≤m+1 runs; we only establish sufficiency and sharp universal spectral guarantee.

## 7. Exact one-sided strong-net reduction and nestedness

On a right one-sided stock the anchored extra-run family of §5 admits an exact combinatorial reduction. Write ordered labels 1,…,N. If selected subset S contains label1, then it trivially hits every anchored (m+1)-interval trace. Remaining constraints are exactly the ≤m-interval nets on labels 2,…,N, so with first label selected optimal size is \(1+\tau_k^{(m)}(N-1)\).

For any nonempty selected subset S **not** containing label1, let its leftmost selected label be j>1 and initial gap size g₀=j−1≥1. On this stock, largest missed count is exactly the sum of g₀ and top m of its other unselected gaps (or all if fewer than m), since it can be realized as the anchored run along the entire initial gap plus up to m full further gaps; if less than m+1 runs are needed, those are also allowed. This quantity also upper bounds all ≤m runs not containing label1. Replace selected label j by label1. The initial gap becomes zero; the following gap increases by g₀, other gaps unchanged. Now all anchored (m+1)-run traces hit first label, and the top m of remaining gaps grows by at most g₀ relative to the old top m among noninitial gaps. Thus the maximum missed size does not increase; this replacement preserves validity and net size. Any k-net for k≤N is nonempty (whole stock is a trace), so an optimal set can be made to select label1. This proves the exact value in (iv), including k=N for which τ^(m)(N−1)=0.

The same operation preserves nestedness when done separately at every threshold: replace each S by \(S'=\{1\}\cup(S\setminus\{\min S\})\). If T⊂S are nonempty, every nonminimum label of T is also nonminimum in S (T contains an earlier label and is contained in S), so \(T'⊂S'\). Thus without increasing any individual cardinality all thresholds can have label1 permanently selected, and the remaining labels are exactly a nested ≤m-interval net family on N−1 ordered labels. By theorem184 for \(m=o(N^a)\) on windows with k∼N^a…N^b (replacing N by N−1 changes endpoints by at most harmless integer-scale adjustments; the proof184 applies directly with the same thresholds, logarithmic length and asymptotic hypotheses), the sharp limiting ratio remains 1/ln2. The additive one in sizes and pointwise optima disappears uniformly since \(\inf_k\tau_k^{(m)}(N-1)\to\infty\). The left one-sided case is symmetric using last label.

## 8. Crossing stocks with growing m, scope

For any stock satisfying (C), its full ball family lies between the ≤m and ≤(m+1) interval systems. Thus its exact optimum τ^ball_k lies between their optima. On \(m=o(k_-)\) with polynomial window, both interval optima are asymptotic to (m or m+1)N/k uniformly by 184. If also m→∞, the two differ by factor 1+o(1). Any nested ball net is a nested ≤m net, so its worst ratio relative to ball optimum is at least the optimal nested ≤m ratio times \(1-o(1)\). Conversely choose the nested ≤m+1 net from 184 to hit all actual balls and use the same near-equality of optima for upper. Hence in this growing-m regime the full (unanchored) ball stocks in (C) have the exact 1/ln2 limiting nested ratio too. For fixed m and stock crossing t_* the simple squeeze only gives two different constants; the exact criterion (ii) holds but full nested optimum not established here.

Native checks test actual affine moment-curve sphere powers for all finite run patterns on representative one-sided rational stocks, including Hermite-cut root localization with strict real rational representative balls, exact symmetric bad deformations, coefficient inequalities, and exhaustive anchored gap-exchange/nested-inclusion identities. The continuous identity and limiting nested results remain analytically proved. All earlier novelty limitations apply.
