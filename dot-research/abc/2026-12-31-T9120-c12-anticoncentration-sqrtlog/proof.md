# C1–C2 quantitative transfer: uniformly anticoncentrated fixed laws already force square-root log overhead

This is a quantitative strengthening and unconditional application of the conditional critical polybit equivalence of packet 81. It preserves the full distinction between a positive leading coefficient (still open in free C2) and a genuinely super-loglog lower of smaller order. It is not a new proof of the finite aperture construction used as input.

## 1. Growth-exponent equivalence

Define β_fin as the supremum of β∈[0,1] for which there exist fixed c,B,c_1,c_2>0, infinitely many n, n distinct rational spatial sites of coordinate bit ≤B ln n, a critical threshold c_1 ln n ≤ k ≤c_2 ln n, R=n/k, and genuine ordinary-ball strong-net requirement at least

    c R(ln R)^β.

As in 81, one may also demand uniformly logarithmic-bit true ball centers and squared radii with polynomial strict power gaps, by its fixed-dimensional LP lemma.

Define β_law analogously for a single compact actual law satisfying the uniform normalized power-slab condition (S) of 81 and an unbounded sequence of R with actual-support strong net H(μ,R)≥c R(ln R)^β. Define β_iid as the corresponding supremum over such fixed laws for which with positive probability an iid sequence has actual prefix/threshold pairs with R=N/k→∞ and τ_k≥c R(ln R)^β (choose fixed positive c on a positive-probability event). The exponents are suprema, not assumed attained.

Then

    β_fin = β_law = β_iid ∈ [1/2,1].              (1)

The lower endpoint is unconditionally available: there exists one compact fixed μ satisfying (S) and a uniform positive ambient Frostman bound with

    H(μ,R_j) ≥ c R_j sqrt(ln R_j)

at an unbounded deterministic mass subsequence, and the analogous actual iid lower almost surely on an unbounded prefix/threshold subsequence. Thus global uniform polynomial sphere-slab anticoncentration does NOT imply O(R loglog R) in free three dimensions, in contrast to the proved analytic separated-carrier theorem. It remains possible that all such fixed laws have zero *leading* logarithmic coefficient, equivalently the negative version of the critical full-log short-bit assertion in 81. Nor would β_fin=1 as a supremum alone guarantee the β=1 lower is attained.

## 2. Forward quantitative transfer and actual finite lower input

The forward construction and controls of 81 require only a finite critical true-stock lower cR(ln R)^β with the same uniform bit budget, not cR ln R. The physical normalization, genuine isolated hard child balls, interleaved unisolvent five-point benign stages, Frostman and uniform normalized power slab guarantees are unchanged. At the selected hard generations, local R_loc=n/k has ln R_loc∼ln n and total parent count P_pre obeys ln n≤ln P_pre≤3ln n+O(1). The actual support-point slot transfer at global R_glob=P_pre R_loc therefore gives

    H(μ,R_glob) ≥ P_pre c R_loc(ln R_loc)^β
              ≥ c' R_glob(ln R_glob)^β,

with c' fixed positive for each fixed β, and the same true-label iid transfer follows from the summable generation cell-count Chernoff argument. Thus β_fin≤β_law and β_fin≤β_iid, and the iid event can be almost-sure in the constructed law.

For the unconditional finite input, current main paper/geometric-transversals/chapters/11-aperture.tex, Theorem "Two independent diameter budgets" (thm:unit-aperture) explicitly states the primal lower Ω_δ(R sqrt(ln R)) for one prescribed common radius in the regime J≥R^{2+δ}. It further gives the example with A=D=1, η=R^{−2−δ}, radius one, n=ceil(R log₂(2R)), and O_δ(ln R) bits per number. Fix δ=1; this is a genuine ordinary unit-ball finite stock lower with critical k=Θ(ln n) and uniform polynomial strict physical clearance. It is an existing result in the user's main branch, not invented here. Apply the preceding regularization to that explicit finite sequence. The scaled hard witnesses inside parents may have different radii globally; the fixed-law conclusion uses unrestricted ordinary balls, not a fixed-radius law. The resulting compact law is uniformly normalized-power anticoncentrated and positive ambient Frostman yet requires Ω(R sqrt(ln R)) support marks at the stated sparse subsequence, with the same iid lower. No positive full-log coefficient follows.

## 3. Measure reverse is exponent-preserving

Under (S), the measure-law reverse of 81 applies verbatim: a μ-heavy original normalized true ball retains mass ≥3/(4R) in F<−2ε_R for polynomially tiny ε_R; an actual independent sample of size m=Θ(R ln R) simultaneously has sufficiently many labels in each such ball by fixed VC relative lower approximation; quantize to a polynomial dyadic mesh, all distinct by plane marginal anticoncentration. Every inner true quantized ball F<−ε_R contains enough labels at k=Θ(ln m), and every quantized hit maps to an original actual support point in F<0. Thus

    τ_k(P_quantized) ≥ H(μ,R)

for the chosen critical stock, with inverse fraction within a constant factor of R. Any exponent β of the measure lower transfers unchanged, proving β_law≤β_fin.

## 4. Polynomial-width normalized slabs contain only a bounded number of iid labels

This is the new technical strengthening needed to preserve smaller exponents in the iid reverse. Packet 81 used the fixed-coefficient many-ghost lemma for thresholds ≥κ ln N; when a cost lower is R(ln R)^β with β<1, the hard threshold k itself may be only order (ln R)^β. Under a true uniform polynomial slab bound (S), we can strengthen the small-set statement at polynomially tiny width to O(1) actual labels.

Let μ satisfy (S). Fix an integer q≥1 (q=1 suffices), use widths t_N=2N^{−D} with Dα_*>q+2, and choose a fixed integer L so large that

    q L/2 > (q+1)d_0+3,

where d_0 is a fixed polynomial shatter exponent for all normalized power slabs (they are intersections of two affine halfspaces on the paraboloid lift, so d_0 is finite). Then almost surely for every sufficiently large N, **every** normalized slab of width ≤t_N contains fewer than L actual labels of the first N observations.

Proof: take G=ceil(N^q) independent ghost samples of N labels each. For any original alleged violating slab with observed count ≥L, its total expected count in all ghosts is at most C G N t_N^{α_*}=O(N^{q+1−Dα_*})=o(1). Conditional on the original sample and such a witness, with probability at least 1/2 ghost count is no greater than the original count. Pool all (G+1)N actual labels, and by exchangeability choose uniformly which N form the original block. A pooled trace of total v≥L now demands at least ceil(v/2) original marks. For any particular set of that many marks the without-replacement probability they are all original is at most (G+1)^{−ceil(v/2)}. Union over subsets gives probability at most (4/(G+1))^{v/2}. The number of possible pooled slab traces is O(((G+1)N)^{d_0}). Hence failure probability is at most

    C' N^{(q+1)d_0}(4/(G+1))^{L/2},

which is summable in N by the chosen inequality. This argument covers all c and all normalized a,b simultaneously, by shatter counting, not a union over rationally rounded slab parameters. Measurability can be taken in outer probability as in the previous many-ghost proof, or by noting the pooled affine lifted split events are semialgebraically definable. Borel–Cantelli completes the assertion. No independence between prefix violation events is needed.

## 5. Iid reverse for every positive exponent

Suppose for a law (S) with positive probability there is a sequence of actual prefixes/thresholds with R=N/k→∞ and

    τ_k(P_N)≥c R(ln R)^β,    β>0.

Work on a path with this property and the probability-one spacing, empirical uniform approximation and polynomial-width slab events above. Since τ≤N=kR, necessarily k≥c(ln R)^β→∞, although k need not be proportional to ln N.

For R≥N^{1/32}, use the polynomial tiny width of Section 4 and a finer polynomial quantization grid ensuring eventual distinct coordinates by plane anticoncentration. The original F<−2ε_N loses at most the fixed L labels from each k-heavy true ball, hence at most k/4 eventually. The rest of 81's iid Case I applies unchanged: log N≤32 log R implies bit O(logR); if needed Bernoulli thinning of the quantized distinct stock to size Θ(R lnR) keeps all its true inner traces sufficiently heavy by Chernoff union bound over at most a polynomial in N (hence R) distinct traces. The quantized net threshold is Θ(ln R), and every selected original label hits its original true ball. This produces the critical stock lower ≥cR(lnR)^β.

For R<N^{1/32}, use 81's iid Case II unchanged: the uniform true slab and interval empirical error O(sqrt(ln N/N)) is o(R^{-9}); (S) supplies inverse-polynomial grid/margin widths in R; every original k-heavy ball retains ≥3k/4 actual labels inward, since the slab empirical fraction is o(1/R). A with-replacement sample of Θ(R lnR) from the empirical finite stock attains the relative true-ball approximation and has all quantized labels distinct by the small empirical interval mass, including exclusion of repeated selected labels. The strict inward projection maps its net to an original net, giving the same exponent lower and critical log-bit stock. No assumption about hard event conditional distributions is made; only uniform almost-sure concentration on that available path is used.

Thus β_iid≤β_fin for every positive exponent candidate; β=0 is harmless (linear finite examples). This completes (1). The universal upper β≤1 follows from ordinary-ball VC (indeed the sharp finite leading bound). Equation (1) is a quantitative law/bit comparison; it neither settles β_fin exactly nor rules out β_fin=1 unachieved by the critical full-log lower.

## Scope

The unconditional square-root logarithm is an application of an existing genuine short-bit unit-ball finite lower through the new actual power-anticoncentrating hierarchical bridge; it is not a claim that the original aperture finite theorem is new. All law conclusions here are sparse subsequences, not uniform lower guarantees at every mass scale. The new polynomial-width slab occupancy lemma is a probabilistic consequence of (S) and applies to arbitrary compact laws satisfying it. The exact proof mechanisms of 81 are reused, including true physical witness margins, actual isolated child traces and real label preservation; no new physical approximant is substituted.
