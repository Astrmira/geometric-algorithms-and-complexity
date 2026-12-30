# Actual affine conditioning: a monotone signed-mass/self-shift TV potential, entropy stopping, and measured row-coset cancellation

Date: 2026-12-28. C4, native B2 direction. This is an exact potential theorem for the ordinary native cubic odd affine chart, followed by a **conditional** measured-shrink search. It does not assert a general shrink bound or NP inclusion. It combines the preceding C4 weighted self-shift conditional entropy theorem with actual affine conditioning and signed physical objective cancellation. Credit prior B4 signed coefficient, quotient-phase expectation and rank-density objective methods, and B5/NAV actual minimax chart branching, for those separate ingredients. The combined TV/mass monotone quantity is the new part. No fresh raw data or optimizer retune.

## 1. Actual chart and signed mass

Let a proper cubic physical inventory have N material bits and N physical rows, all of degree three, with N divisible by three. An actual odd chart is a nonempty affine subspace of the genuine binary row-parity solution set, parameterized injectively by t ∈ V*, V = F₂^d, with each physical bit x_i(t) = b_i + s_i(t) over F₂. Here s_i ∈ V is the actual material normal (linear character label), and b_i is its actual affine offset. Any additional restrictions must either be necessary for the exact target, or arise by exhaustive branching over all target-feasible alternatives. No source labels, false independence, or nonphysical relaxed variables are needed.

Write χ_s(t)=(-1)^{s(t)}. Aggregate all material bit readouts with identical s, absorb constants, and write the true selected-material count as
  W(t) = C₀ − (1/2) Σ_{s≠0} c_s χ_s(t).
Each c_s is an integer signed coefficient (for the given formula one may take c_s=Σ_{i:s_i=s}(-1)^{b_i}). This exact normal dictionary can contain fewer labels than physical materials, but retains their signed multiplicities. Delete zero coefficients and let
  C=Σ|c_s| ≤ N,     μ(s)=|c_s|/C
if C>0. Extend μ by zero to all of V, including zero. If C=0, W is constant and no entropy calculation is required.

For a probability measure ν on a binary vector space define
  Δ_ν(h)=TV(ν,τ_hν)=(1/2)Σ_x |ν(x)−ν(x+h)|,
  e(ν)=Σ_h ν(h) Δ_ν(h).
Thus 0≤e≤1. For the actual signed mass define
  Φ = C(3+e(μ))    if C>0, and Φ=0 if C=0.
We will prove it never increases under any actual affine restriction, even across arbitrary changes of affine offsets. Labels with signed coefficient zero are absent from μ, whereas a genuine physical coordinate may still have that label. Never confuse support of μ with the full physical normal support.

## 2. Quotient data processing and cancellation mixture

Condition the current chart on a feasible affine phase on a homogeneous normal subspace P≤V of rank k. Its new homogeneous parameter space is (V/P)*. Choose any feasible affine origin t₀ and identify the new normal space V/P via π. The exact signed coefficients in a nonzero quotient class y are
  c'_y = Σ_{s:π(s)=y} c_s χ_s(t₀).
The zero quotient class is absorbed into the new constant, not into nonconstant mass. This is the actual signed objective identity, obtained by substituting t=t₀+t' in the material bit count. An isomorphism used to select a Gaussian basis changes neither masses nor the TV values.

Let p=π_*μ, a probability on V/P that may include zero, and put q(y)=|c'_y|/C for y≠0, q(0)=0. The triangle inequality gives 0≤q(y)≤p(y) for every y. Thus C'=Σ|c'_y|=(1−α)C with α=1−Σq ∈[0,1]. This includes both pure coalescing-sign cancellation and loss into the zero quotient class. If α=1, the new potential is zero. Otherwise μ'=q/(1−α) and (if α>0)
  p = (1−α) μ' + α ν, ν(y)=[p(y)−q(y)]/α
for a genuine probability ν. For α=0, p=μ'. Therefore TV(p,μ')≤α, irrespective of how offsets changed.

Pushforward commutes with translation: π_*(τ_h μ)=τ_{π(h)}p. The TV contraction under pushforward follows directly by the triangle inequality on each fiber. Hence Δ_p(π(h))≤Δ_μ(h). In fact, if h∈P then π(h)=0 and Δ_p(0)=0. Define the measured killed-shift mass
  γ(P)=Σ_{h∈P} μ(h) Δ_μ(h).
It follows exactly that
  e(p)=Σ_h μ(h) Δ_p(π(h)) ≤ e(μ)−γ(P).

For every quotient shift y,
  |Δ_{μ'}(y)−Δ_p(y)| ≤ TV(μ',p)+TV(τ_yμ',τ_yp) ≤2α.
A bounded [0,1]-valued function has expectation difference at most TV. Therefore
  e(μ') = E_{μ'} Δ_{μ'}
        ≤ E_{μ'} Δ_p+2α ≤ E_p Δ_p+3α
        ≤ e(μ)−γ(P)+3α.
The same inequalities hold if q is supported on only one label, or if quotient introduces a large constant atom into p. In particular no requirement p(0)=0 is made.

Substitute into Φ' = C'(3+e(μ')):
  Φ' ≤ C(1−α)(3+e−γ+3α),
  Φ−Φ' ≥ C[(1−α)γ+α e+3α²] ≥0.
This is the claimed monotone quantity. If α=1, the displayed lower bound C(e+3) is equality because Φ'=0. If C=0 initially, every restriction has C'=0 and no work remains. Even without cancellation the mean e cannot increase under pure quotienting, and if γ>0 the potential strictly falls. No assumption concerning exact solution existence is used in this algebraic monotonicity proof.

In a nonterminal chart with e≥e₀>0,
  (Φ−Φ')/Φ ≥ α e₀/4,
and always ≥3α²/4, since Φ≤4C. Thus a verified small fractional signed-mass loss gives a *linear* relative-potential drop when entropy stopping has not yet occurred. Monotonicity alone does not provide a lower bound on α or γ.

## 3. Exact deterministic stop and legal trim

For completeness, let a current chart contain a true exact-one target t*. For every actual odd word each physical row has one or three selected materials. Let Q be the number of three-selected rows. Then 3W=N+2Q, so W≥N/3 with equality precisely at an exact word. If a word has W=N/3+s, delete any s selected physical material bits to obtain weight N/3. Because each bit touches exactly three actual rows and the starting word has all row parities odd, the parity defect D of the legal word is at most 3s=2Q. This is the actual native legal objective; it is not a claim about all-word count-one errors of the same word.

A uniform t over the current affine chart has E W=C₀ since every nonzero character has mean zero. Thus E W−W(t*)≤C/2. Conditional expectation fixing coordinates in a basis of V* finds an actual odd assignment of weight no larger than the expectation, by exact rational arithmetic. The resulting legal D is at most 3C/2.

For the entropy stop, use the preceding C4 theorem (self-contained short recap). If h₁,…,h_r are independent nonzero shifts, choose them as initial coordinate directions of V. Δ_μ(h_i)=E|2p_i−1|, where p_i is the conditional bit-one probability given every other coordinate. The binary entropy bound H₂(p_i)≥1−|2p_i−1| and chain conditioning imply
  log₂ |supp μ| ≥ H(μ) ≥ Σ_i H(bit_i | all other bits)
                              ≥ r − Σ_i Δ_μ(h_i).
Consequently, the normal span U of labels with Δ_μ(h)≤1/2 has rank ≤2 log₂|supp μ|≤2 log₂ N. By Markov, the μ mass outside U is at most 2e. Enumerate all phases on U and, for each, fix that phase in the true affine chart. Uniform expectation on the residual chart and then exact conditional expectation produce one actual odd word per phase. In the target's phase all characters on U agree with the target, so the resulting W is at most W(t*)+(1/2)C μ(V\U)≤N/3+e C. Here normal labels outside U have zero mean on the residual affine fiber, even if their affine offsets are nonzero. Taking the best weight and trimming yields D≤3e C. Enumeration ≤N² phases, all actual arithmetic polynomial. If C=0 use the constant W and any real chart word. There is no requirement that μ be a subgroup measure.

Fix any desired strict promised legal gap εN, with 0<ε≤1 a fixed constant. Stop by either rule when
  C≤ε N/3      or      e≤ε/6 .
On any chart containing the exact target, the legal witness then obeys D≤εN/2. The algorithm actually backfills every candidate physical bit and checks actual W and D before acceptance. If a stopped chart produces no legal witness below εN, the preceding conditional implication certifies that chart did not contain an exact target; no assertion about its arbitrary legal optimum is required. Outside the fixed-gap promise the search may produce a legal near word without certifying exact YES.

## 4. Mechanical row-coset cancellation score and conditional search

For an actual physical row its three normal labels sum to zero because the row parity is fixed. Its normal span P has rank at most two, including possible repeated or zero labels after prior restrictions. Enumerate its actual feasible chart projections (at most four odd patterns, by evaluating the row normals on the chart). The target's row must have exactly one selected material; retain only these at most three projection states. A repeated-normal or rank-one row can make some of them unreachable. Each retained state is a well-defined actual affine condition of codimension rank(P), hence all material readouts and offsets are recharted by Gaussian elimination; empty states are discarded. If the row has no reachable onehot state, the branch contains no target. Onehot projection branching is complete for exact targets, not for arbitrary near words.

One can evaluate the actual C' in each such state without solving an assignment. In each nonzero quotient coset split the current absolute coefficient mass by the sign of c_s χ_s(t₀). Let M_y^+,M_y^- denote these two nonnegative integer totals. Then the mass removed in that coset is exactly 2 min(M_y^+,M_y^-). The zero quotient coset removes all its mass. Therefore the exact branch score is
  C α = Σ_{s∈P}|c_s| + 2 Σ_{y≠0} min(M_y^+,M_y^-).
Choices of representatives merely multiply an entire coset by one common sign and leave this expression invariant. This identity distinguishes purported unsigned support collision from actual signed cancellation; a same-sign collision may pay zero. For each phase compute α and optionally the exact e' and Φ', using only actual objective weights. Computing e requires at most a quadratic number of dictionary comparisons/total-variation summands (one per actual shift and support pair), with exact rational arithmetic. The zero-label contribution is handled as constant. The killed-shift quantity γ(P) is already known from the parent dictionary.

For example, if on every feasible onehot branch some verified row has α≥a, then every child of a nonterminal parent drops Φ by at least (a ε/24) Φ, since e>ε/6. A stronger exact score can use the measured Φ' itself, rather than this lower bound. Additional necessary unit/row-hull/Gaussian closure inside each child cannot increase Φ, so any bound verified before closure persists. Closure must be proved necessary for that branch's still-possible exact words. No guarantee is made for nonnecessary heuristic pins, except when enumerating all their actual phase alternatives.

A fixed search rule may inspect all actual rows, or a predeclared polynomial acquisition bank of genuine affine projection queries with bounded number of target alternatives. The only unresolved nodes it expands are those for which the rule has certified every nonterminal child to satisfy Φ'≤(1−ρ)Φ for a specified relative rate ρ>0. Stop as above; empty or certified impossible branches end; otherwise, if no verified shrinking query exists, return UNKNOWN. At the root Φ≤4N. Every unresolved chart has C>εN/3 and thus Φ>εN. Along consecutive unresolved shrinking nodes, depth is at most
  1 + ceil(log(4/ε)/[-log(1−ρ)]).
This bound does NOT follow from monotonicity alone; it follows from the measured per-child rate, with the stopping thresholds and comparison valid at every visited unresolved node. With at most three children per query, all tree overhead is bounded by 3^{O(log(4/ε)/ρ)} times polynomial input work, polynomial for constant ε and ρ=Ω(1/log N), quasipolynomial for ρ=Ω(1/log² N). The algorithm is deterministic. On a fixed-gap promised input, if the certified search completes without UNKNOWN, an exact YES must lead to one accepting legal near witness, whereas a NO promise forbids any such witness. It may reject only after exhausting the certified tree with no UNKNOWN. A small global potential alone is not an exact NO certificate.

## 5. Scope and next obstacle

This gives a monotone hybrid quantitative invariant, not a solver for arbitrary charts. Both parts are actual inventory quantities. Initially C may be linear and e bounded away from zero; all useful row phases may have α very small and the total-variation data processing improvement may also be small. The earlier private-axis and high-rank cross-normal examples show why one cannot assume entropy concentration at the outset. The true next result would be a reason one can mechanically find a strongly decreasing real projection query (or a non-branching recourse with the same target preservation), not a claim that repeated monotonicity implies a small tree. Other actual spectral, product-local, and matching procedures may solve charts for which this particular potential is uninformative.

No new physical inventory, high-girth acceptance, fixed-gap proof, or computational replay is claimed here. All statements apply to the actual readout dictionary of every correctly acquired chart, including accepted lifted charts under independent prior verification of the chart. Universal NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP remains unproved.
