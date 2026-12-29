# C1/C3: free-ball finite covering number, a single all-window stock, and one rational prefix sequence

The usual integral comparison in chapter 12 is valid for arbitrary prescribed sample classes. In the unrestricted three-dimensional open-ball class, an additional closure property links the "constant number of stored samples" question directly to the single-sample all-threshold question. The bounded shrinking-cell construction uses free radii; Section 5 separately gives the finite version for translation-invariant classes including unrestricted unit balls. No version is claimed for an arbitrary prescribed compact support or an established atomless law.

Write \(H(N,r)=\max_{|P|=N}\tau_r(P)\) for all unrestricted finite distinct sets in R³, with open Euclidean balls as ranges. We use the existing pointwise order estimate from the monograph,
\[
 H(N,r)\asymp F(N,r):=\min\{N,(N/r)(1+\ln(N/r))\},
 \quad 1\le r\le N.
\]
Fix \(0<a<b<1\), and put \(I_N=[N^a,N^b]\cap\mathbb Z\).

## 1. A finite isolated-union lower inequality

For any finite stocks \(P_1,\ldots,P_K\) of sizes \(n_1,\ldots,n_K\), there exists a finite stock \(P\) of \(N=\sum n_i\) distinct sites such that simultaneously at every threshold r,
\[
                            \tau_r(P)\ge\sum_{i:n_i\ge r}\tau_r(P_i).
\tag{1}
\]
Every individual finite ball trace survives on its exact labelled copy and misses every foreign copy. Additional mixed ball traces need not be controlled and cannot invalidate this lower inequality.

To see this, for each nonempty trace on each stock choose one bounded open ball realizing it, with a strict margin against every labelled point of that stock. This is always possible: if some outside point touches an open ball's boundary, shrink the radius slightly (finitely many strictly inside gaps are positive); the full trace also admits a finite ball, and empty traces never matter. There are finitely many distinct traces. Enclose each stock together with the finite collection of its witness balls in a sufficiently large bounded ball. Independently shrink and translate these entire decorated stocks into pairwise disjoint open cells. Similarities preserve genuine ball traces and margins in sign. Each designated witness lies wholly in its own cell, hence misses all foreign labels. A transversal of P must therefore restrict to a transversal for every r-heavy old trace in every copy. Since the copies are disjoint, add their mandatory cardinalities. Extra sites can be added in further disjoint cells with the same assertion.

If rational sites are desired, first make a sufficiently small independent rational perturbation of all labelled sites within their disjoint cells, preserving every selected strict witness sign; finitely many strict inequalities and distinctness suffice. This is an exact preservation of all old traces, not an approximation or a claim that no additional traces appear.

### Quantitative rational version

If the input sites have numerator/denominator bit height B, the copies and their placement can be chosen with bit height \(O(B+\log(K+1))\) in fixed dimension. Here B is a per-coordinate bound. In fact each realizable nonempty ball trace has a rational witness center c and rational squared-radius parameter \(d=\|c\|^2-\rho^2\) of \(O(B)\) bits, so its actual radius \(\rho>0\) and center norm are at most \(2^{O(B)}\).

For completeness, the strict ball inequalities are rational affine inequalities in the four variables \((c,d)\), after expanding \(\|p\|^2-2c\cdot p+d\); each data coefficient has \(O(B)\) bits. A finite strict feasible system \(a_i\cdot z-b_i<0\) of fixed dimension has a rational strictly feasible point of \(O(B)\) bits. Introduce \((Z,t,u)\) with \(|Z_j|\le1\), \(0\le t,u\le1\), \(t\ge u\), and \(a_i\cdot Z-b_i t\le-u\). A strict feasible z gives a positive u after scaling \(Z=tz\) and choosing sufficiently small t,u>0. Maximize u on this nonempty compact rational polytope; some vertex has positive u, so \(t>0\). Fixed-dimensional Cramer's rule at the vertex bounds all numerator and denominator bits by \(O(B)\) (clear the fixed number of coefficients in each active row). Then z=Z/t is a rational strictly feasible solution. A nonempty ball trace's hit inequality ensures \(\|c\|^2-d>0\). This argument does not require a lower bound on an unknown real margin or an extra dependence upon the number of traces. Choose disjoint rational cells along a unit segment at spacing \(1/O(K)\); scale each entire decorated stock by a rational factor \(2^{-O(B+\log(K+1))}\). Their exact rational images satisfy the claimed bit bound, and all witnesses lie in their own cells. The radii themselves need not be rational, since the unrestricted query family allows them to be real.

## 2. Equivalence of the two finite-window existence questions at some fixed positive fraction

Consider the following two assertions.

- **(Single)** There is a constant c>0 such that for every sufficiently large N one N-site stock satisfies \(\tau_r(P)\ge c H(N,r)\) for every \(r\in I_N\).
- **(Store)** There exist fixed \(0<\eta<1\) and integer K such that for every sufficiently large N, \(K_\eta(I_N)\le K\).

These two assertions are equivalent in the unrestricted ball class. If (Single) holds, take any \(\eta<c\) and K=1. Conversely assume (Store). Given a sufficiently large requested total size N, set \(n=\lfloor N/(K+1)\rfloor\). Take the K stocks of size n sharing the window \(I_n\) at ratio eta (duplicate a stock as a disjoint copy if fewer were required). Take one extra n-site stock attaining the pointwise maximum at \(v_N=\lceil N^b\rceil\le n\) for large N. Combine all \(K+1\) stocks using (1), padding any remainder with additional isolated points.

For \(r\in I_N\) with \(r\le n^b\), we have \(r\ge N^a\ge n^a\), so the K-stock guarantee and (1) yield
\[
 \tau_r(P)\ge\eta H(n,r)
          \ \gtrsim_{K,a,b,\eta}\ N\ln N/r
          \ \gtrsim_{K,a,b,\eta}\ H(N,r).
\]
Here n is a fixed positive fraction of N, and throughout both polynomial windows the pointwise order is \(n\ln n/r\) or \(N\ln N/r\). For \(r>n^b\), use the extra stock and monotonicity:
\[
 \tau_r(P)\ge H(n,v_N)\gtrsim_{K,b} (n/v_N)\ln(n/v_N).
\]
Since \(r/v_N\ge c_{K,b}>0\) and \(n\asymp_K N\), the right side is again at least a fixed positive fraction of \(H(N,r)\). This handles the exact upper endpoint of the requested total-size window; it does not silently use the smaller n-window at an unavailable threshold. Thus (Single) holds.

The quantifier "some fixed positive fraction eta" is essential. A one-stock result at a small unspecified c does not itself prove that the storage number is bounded for every prescribed eta arbitrarily close to one. If single-stock full-logarithm support fails at every constant c, then for every fixed eta the storage counts cannot be uniformly bounded over large N. The analogous subsequence assertions are equivalent, allowing the combined sizes to differ by a fixed factor; this does not imply statements at all sizes from an arbitrarily sparse subsequence. If the initial good stocks have polynomial coordinate bit height, the same construction retains polynomial bit height for the combined free stock.

For the entire integer window \(I_N=[1,N]\), the same equivalence is easier: combine K stocks of size \(\lfloor N/K\rfloor\), use their guarantee through n, and for \(r>n\) the unrestricted optimum \(H(N,r)\) is only \(O_K(1)\), while \(\tau_r\ge1\) since a ball contains the whole finite stock. For \(r\le n\), \(F(n,r)\gtrsim_K F(N,r)\), elementary from the displayed formula for F.

## 3. A fixed bounded injective rational sequence at all prefixes

For the same polynomial window, if (Single) holds for every sufficiently large size, the identical positive-fraction lower bound is achievable along the initial N points of **one bounded injective rational sequence**, for all sufficiently large N. Conversely such a sequence implies (Single).

Let \(n_k=2^k\). At each stage k take one good \(n_k\)-site stock for \(I_{n_k}\) and one \(n_k\)-site stock maximizing the cost at
\(v_k=\lceil (8n_k)^b\rceil\), which is at most \(n_k\) for all sufficiently large k. Use arbitrary finite placeholder initial stages if needed. Decorate and isolate these two stocks as above, and put their combined \(2n_k\) labels into a new open cell disjoint from all other stages. The cells may be tiny and have a bounded accumulation location, for example rational centers \(2^{-k}e_1\) and radii \(2^{-k-3}\); further shrink the two decorated stocks into separate subcells. Enumerate all labels stage by stage, retaining distinct rational coordinates and all selected internal witness signs.

For a prefix length N, let k be its last wholly completed stage. Then \(n_k\le N<8n_k\) once k exists: the total of all stages through k+1 is \(2\sum_{i\le k+1}2^i<8n_k\) (a finite initial offset can be absorbed by increasing the fixed constant if necessary). Both complete stocks of stage k remain inside this prefix, and all their designated witness balls miss labels from other stages, even the partially included next stage. For \(N^a\le r\le N^b\), if \(r\le n_k^b\) the first stock gives the required full-log order because \(r\ge n_k^a\) and \(N/n_k<8\). Otherwise the second stock gives \(\tau_r\ge H(n_k,v_k)\gtrsim_b H(N,r)\), since \(r/v_k\ge c_b>0\). Thus every large prefix has the desired constant-fraction guarantee on its polynomial window. The nets may change with N and r, as in C1. The whole construction remains bounded. With polynomial per-size rational input height, coordinates in the first N terms have polynomial bit height in N by the quantitative witness bound and the additional O(k) bits for its stage cells.

For the full window [1,N], a single good stock at each stage is enough, with stage k of size \(2^k\); thresholds beyond the completed stock size have bounded R and the whole-prefix covering ball gives the remaining constant guarantee.

This implication neither constructs the currently unproved hypothesized all-window stocks nor provides a fixed atomless law. A countable disjoint mixture of fixed component probability weights loses a mass factor on successive scales, so the law question is not supplied by this prefix concatenation. It is also not a robustness assertion for all consecutive blocks, nor for radius one: scaling the designated balls to separate components generally changes their radii.

## 4. Interpretation

For genuinely free 3D ball queries, the existence of any positive-fraction constant storage number on a fixed polynomial window is not a separate weaker phenomenological question from positive-fraction single-stock existence. They are equivalent in the above exact-size sense, and the finite existence question is in turn equivalent to bounded rational all-prefix existence at that window. For restricted classes the isolation similarities can leave the allowed class, and a separate closure property is necessary; Section 5 identifies one such property for fixed radii and some unbounded curved supports. The chapter 12 storage lower bounds in general remain separate. The combination lemma also explains why one must control *upper* mixed traces when trying to prove limitations on a separated construction: the lower side here is automatic.

## 5. Translation-closed classes: finite union does not require scaling

The bounded-cell construction above used similarity, but the **finite** isolated-union lemma and the finite storage/single-stock equivalence only need an unbounded translation along which the sample class and its ranges are invariant. Instead of shrinking the finite decorated stocks, translate them sufficiently far apart along that axis. Their finite witness balls, unit balls, or ellipses remain exactly the allowed query shapes, with unchanged strict signs. This applies, for example, to unrestricted sites tested by open **unit** balls; to samples on a fixed unbounded circular cylinder (translate along its axis) tested by free balls; to the parabolic cylinder \(2z=y^2\) (translate along x); and to unrestricted planar points tested by axis-parallel ellipses. For any such class where \(H(N,r)\asymp F(N,r)\) in the target windows, Section 2 gives the same fixed-positive-fraction equivalence by its purely finite argument. The all-prefix construction gives an injective rational sequence by distant translation of complete decorated stages, now potentially **unbounded**. It supplies neither a bounded unit-ball sequence nor a common fixed core of all witnesses. Thus fixed radii obstruct shrinking bounded cells, not finite disjoint translation of unrestricted sites.

For rational input sites and bounded-bit finite free-ball witnesses as in Section 1, an integer translation along an allowed coordinate direction of magnitude \(O(K2^{O(B)})\) retains bit height \(O(B+\log(K+1))\). For actual unit-ball traces, every nonempty unit ball has its center within one of a site, so even without bounding or rationalizing its center coefficients a bound on the finite decorated stock's spatial extent is automatic. The same finite equivalence then respects polynomial coordinate precision for free unit-ball stocks and the axis-translation-invariant fixed cylinder examples. It does not apply to a bounded sample class not admitting such translations, or to a common nonempty core requirement combined with isolated witness cells.

A further immediate quantifier simplification is that asserting (Single) on powers of two alone (or on any unbounded size sequence with uniformly bounded consecutive ratios) suffices for the all-large-N finite and prefix versions: choose those sizes as successive stage cores in Section 3, increase the fixed factor 8 according to the ratio bound if necessary, and either use geometrically growing a subsequence of them or group consecutive small growth steps into one stage. Every prefix still has a completed core of size a fixed positive fraction of the total. This does not work on an arbitrarily sparse lacunary size sequence.

## 6. Finite radius-spectrum bridge

There is a useful specialization for the distinction between free radii and unit balls. Suppose on one n-site stock a designated family of ball queries uses a set of at most m distinct positive radii. For each radius \(\rho\), take one copy of the stock scaled by \(1/\rho\); its designated queries of radius \(\rho\) become unit balls. Translate these m decorated copies apart. For every threshold r their isolated unit-ball traces impose
\[
                    \tau_r(Q;\text{unit})\ge
                  \sum_{\rho}\tau_r(P;\text{radius }\rho)
                    \ge \tau_r(P;\text{designated family}) .
\]
The second inequality follows simply by taking a union of the separate radius nets on P. This constructs a single mn-site unit-ball stock simultaneously for every threshold, losing only the sample-size factor m in subsequent comparisons. Hence any polynomial-window free-ball (Single) construction whose important designated witnesses use a bounded number of radii would also solve the corresponding unrestricted unit-ball (Single) question, with the fixed upper-window endpoint supplied by a separate pointwise unit-ball stock as in Section 2. Conversely a unit-ball all-window construction trivially is a free-ball one, up to the existing comparable pointwise optima. This does not assert that an arbitrary free-ball stock admits a bounded-radius representative family, nor preserve a common core or bounded spatial support. If the selected radii are irrational, the separated scaled points may be real; finite strict perturbation to rational sites is possible for unit-ball tests, but no bit-height estimate is claimed without a lower separation bound after this normalization.

## 7. Independent exact real-ball control

`replay.js` / `results.json` enumerate the complete strict affine sign-cell traces of three general-position R³ stocks of sizes 6, 7, 8 at dyadic coordinate scales 1, \(2^{-20}\), \(2^{-200}\). The enumeration uses exact four-site sphere intersections and exact small sign-direction perturbations. It verifies 120 arrangement vertices, 1,920 adjoining cell constructions, 14,320 strict signs, and all 56, 98, 162 nonempty actual ball traces (the complete generic affine arrangement counts minus the empty trace). Their 316 actual witnesses are transformed into isolated cells and checked exactly: 6,636 combined-stock signs, 2,318 exact own-copy similarity power equalities, 4,318 strict foreign misses, and 632 enclosing-cell inequalities over the ordinary union and shrinking-stage placements. The maximum input height was 202 bits, witness height 429, isolated points 212 and placed witnesses 447. An independent exact hitting-mask search verifies all 21 thresholds on the 21-label union: the minimum for the preserved subfamily equals the sum of the three individual minima, and adding six actual mixed-ball traces never decreases that sum (it strictly increases the value at threshold 8). The search used 79,946 branch states. In the bounded-stage placement, across every prefix containing each full earlier stock, 1,940 actual stage witness-trace equalities and 1,624 strict future-cell misses hold. The finite enumeration verifies the closure mechanism; it is not an example of the presently unknown asymptotic all-window optimum.
