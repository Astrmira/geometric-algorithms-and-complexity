# Heavy normal additive-doubling rank concentration: elementary proof and actual failure boundaries

Frozen C4 2026-12-28. Parent-approved concise additive-combinatorial sufficient condition for actual signed normal mass concentration, with self-contained Petridis minimal-growth lemma and two quantitative actual method boundaries. Rank is directly mechanically measurable by Gaussian; this is a derived geometric sufficient criterion/limitation, NOT novel rank acquisition or universal low doubling. Prior signed rank-density + affine-fiber conditional expectation near algorithm credited (B4 confirms one-tail mother, no standalone duplicate). Prior actual 21× occurrence-cloud and canonical Hadamard spectral-tail controls reused analytically, no new raw/stock, no NP inclusion.

## 1. Exact elementary additive doubling ⇒ low span dimension

Let A nonempty finite subset of actual binary normal group F2^d, a=|A|. Assume measured |A+A|<=K a (K>=1). We seek dimension of ordinary homogeneous span A; group addition XOR. Translate by chosen a0∈A to B=A+a0, so 0∈B, |B|=a, |B+B|=|A+A|. Span A contained in span B plus a0, so rank ≤dim span B+1.

Self-contained minimal-growth argument (Petridis form of Plünnecke, standard additive combinatorics): choose nonempty X⊂B minimizing ratio K'=|X+B|/|X| over nonempty subsets (existence argument, NOT algorithm enumerating it); K'<=K by choice X=B comparison. For ANY finite C={c_1,...,c_m}, let
       X_j={x∈X : x+c_j notin union_{i<j}(X+c_i)}.
New translates x+c_j, x∈X_j, disjoint across j and cover X+C, so Σ_j|X_j|=|X+C|. For any x∉X_j, x+c_j=x'+c_i for earlier translate, hence x+b+c_j already in union_{i<j}(X+B+c_i) for every b∈B. Thus number new points from X+B+c_j at step j is at most
       |X+B|−|(X\X_j)+B| <= K'|X|−K'|X\X_j|=K'|X_j|.
Minimum-ratio property also holds when X\X_j empty by zero count. Sum over translates:
       |X+B+C|<=K' |X+C|.
Induct with C=(h−1)B gives |X+hB| <= (K')^h |X|, base h0 C={0}. Since X nonempty, a translate of hB sits in X+hB, so
       |hB| <= K^h a.                                           (1)
No external unproved sumset inequality. This is exact finite abelian group argument including F2.

Let d_B=dim span B, choose independent basis of d_B actual elements from B. If a=1, d_B=0 trivial. For a>=2 let h=ceil(log_2 a). If d_B<h, already small. Otherwise all h-element basis subset XORs are distinct and lie in hB. Hence binom(d_B,h)≤K^h a. Elementary product formula gives binom(d_B,h)>= (d_B/h)^h (each ratio (d_B−i)/(h−i)>=d_B/h). Taking roots:
       d_B <= K h a^{1/h} <= 2K ceil(log_2 a).
Thus in all cases
       rank span(A) <= 1+2 K ceil(log_2 a).                       (2)
No hidden field model or source labels. For K constant rank O(log a); for measured K=O(log a) rank O(log² a). Rank is simpler to COMPUTE directly (Gaussian), point here is proved geometric sufficient concentration criterion from additive doubling, not a replacement algorithm nor general bound on actual normal supports. Can try actual heavy label threshold sets and compute their sumset exactly if useful, but no need to find minimizing X in proof.

## 2. Conditional application to actual signed normal mass and true odd near

On verified actual full/reduced odd chart x_v=a_v+n_v t, physical W=C−(1/2)Σ_{s≠0} c_s χ_s, c_s actual signed multiplicity. Suppose actual subset A of labels retains all but unsigned-of-signed tail δ=Σ_{s outside A}|c_s| (exclude constant). If A has small measured doubling as above, U=span A has rank k bounded by (2), retains at least this mass. Prior signed phase/conditional-expectation theorem (B4 mother): enumerate all evaluations of U, uniform fiber on annihilator H. Out-of-U characters mean0. On true target phase, expected W≤true W+δ/2=N/3+δ/2 (one tail since comparing omitted target contribution to zero mean). Choose minimum exact expected phase and deterministic affine-bit CE within H. Final actual odd W≤that, legal trim D≤3δ/2 (N divisible3). If δ sufficiently small relative promised εN, fixedgap-facing solver conditional; K constant => polynomial phase enumeration, K=O(logN) QP by (2). Already known CE/weighted omission result, not claimed new. Actual heavy set rank directly Gaussian, so doubling criterion useful for ANALYTIC reasoning only: if some derived source geometry forces small doubling plus mass, rank bound follows without proving rank separately. No universal heavy subset, no theorem actual highgirth yields low doubling. Next two rigorous failures show cannot assume so even easy accepted families.

## 3. Broad occurrence-cloud structural failure BEFORE private phase projection

Take any nonempty positive logical source ell rows, actual 21× occurrence-cloud base (verified compiler) and, if desired, exact repeated e0 lifted chart or general-e repeated phase after safe collapse. Use FULL odd chart before force or canonical private pins, allones origin, hence every material's sign eps=−1; signed c_s=−multiplicity for nonzero normal, no sign cancellation. Logical aggregate normal support may alias/zero, but independent private split phase per cloud triple group as proven blind parser. Number logical variables at most3ell (positive occurrence), private groups6ell, private materials12ell, physical clones9ell, N0=21ell, after measured repeated lift width L total N=21ell L. Distinct normal dictionary size at most3ell+12ell=15ell (including constants; raw repeated projection exact), each private group has its normal coset u_g or two labels u_g,u_g+n_aggregate, independent axis mod logical span. Both private materials counted, may share norm if aggregate normal0 (mult2L then), but all private normal labels nonzero and no coefficient cancellation. Total absolute signed mass of private normals exactly12ell L=4N/7 in this full repeated chart. Necessary force/alias pins applied later may change offsets and cancellations; statement here BEFORE such restrictions, no false carry-over.

If A subset actual nonzero normal labels leaves signed mass δ≤θ N for fixed θ<4/7, it contains private material mass at least(12−21θ)ell L. Each distinct group contributes at most2L, so A meets at least
       g_A >= (6−10.5 θ) ell
different private axes. Projection modulo logical normal span sends these to distinct INDEPENDENT axes (u_g), so rank span A >= g_A, linear in base ell. Also pair sums of any two of these axes distinct in quotient, each realized by some pair of labels in A. Hence
       |A+A| >= binom(g_A,2),    |A|<=15ell,
       |A+A|/|A| >= binom(g_A,2)/(15ell)=Ω(ell)
for fixed θ<4/7 and growing ell. Thus no small-doubling heavy-mass set in full unconditioned occurrence parity chart unless paying much private mass; dimension barrier likewise direct independent axes. This is an actual broad structural failure, not adversarial random input and not solver lower. Exact-safe canonical private pair elimination from prior blind highgirth parser is essential to bypass it; after projection private axes disappear (physical readouts/weights change), argument no longer applies. If verified repeat lift L huge, ell still base parameter; no assertion that Ω(ell) is always above every polylog N unless base grows enough, but on polynomial-width growing families it is. No raw/optimizer.

## 4. Quantitative failure EVEN after canonical private projection: actual signed Hadamard source

Use prior actual positive Hadamard signed pair near carrier, independently root physical reconstruction PASS for m4/8/16, prior proof 16,303B. Canonical chart after actual cloud pins/force0 has 2m independent core bits, complete bipartite signed pair rows indexed left i/right j. Actual full physical W nonlocal XOR labels exactly ALL m² bipartite core weight2 sums e_i+f_j, each |c|=1 at base (Hadamard sign orientation). Distinct normal support additionally at most2m singleton labels, no other nonconstant terms (logical sign objective computation in mother). On exact repeated lift width L all coefficients scale L. Logical ell=m²+2m+3, physical N=21ell L. For any A leaving signed tail δ<=N/84, number t of cross edge labels in A satisfies
       t >= m² − δ/L >= m² − ell/4 >= m²/2
for m>=4 (ell<=2m²). Local singleton high weights may cover much mass but not this required cross mass. Use this t independent of sign.

Among unordered pairs of these t distinct bipartite edges, pairs sharing an endpoint number at most 2m binom(m,2) <=m³ (even all edges available). Thus at least binom(t,2)−m³ unordered pairs disjoint endpoints. XOR of two disjoint edge normals is distinct weight4 label on exactly 2 left+2 right coordinate indices. Given that label, at most TWO unordered edge pairings realize it (the two matchings between those endpoints). Hence
       |A+A| >= (binom(t,2)−m³)/2 = Ω(m⁴) as m→infty.
Since |A|≤m²+2m, doubling K=Ω(m²) for EVERY sufficiently heavy A. This failure holds even after canonical private/force projection, using actual independent core normal basis; additive doubling cardinality invariant under linear basis changes. It is much stronger than naive rank upper from (2). No useful low-doubling certificate for small signed tail on this controlled source. Nevertheless prior spectral tail method gives ||S||=√m by Hadamard orthogonality, effective δ_bound=m^{3/2} L=o(N) and actual strict unary-tie near output D=6L on measured source. Thus genuinely different global norm/response mechanisms can succeed when heavy-normal additive-doubling concentration fails. True YES easy source, no lower bound on other algorithms/runtime.

Conclusion: additive small doubling of a heavy actual normal dictionary rigorously bounds relevant span rank, but two broad/explicit actual families show this condition need not hold even on YES, motivating canonical recourse and spectral/response tools. No generic additive-energy/doubling claim or new raw inventory.
