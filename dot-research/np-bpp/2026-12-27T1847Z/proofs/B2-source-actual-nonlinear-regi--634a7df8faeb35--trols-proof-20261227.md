# Actual nonlinear region laws: Fourier surjectivity, rational law synthesis, provider resampling and true paid rounding

2026-12-27. This is a nonaffine extension of the preceding actual code-region Rado/cavity method. It combines genuine local feasible port menus with finite-character positivity (a quantitative surjectivity test), a rational LP to acquire favorable true local laws, and Moser–Tardos on actual external row-provider choices. A deterministic conditional-expectation version gives a measured near word even when the resampling criterion fails. Strict proper OR3 physical controls have nonaffine local relations, including a half-missing nonlinear parity relation with exponentially small relevant Fourier mass. This does not assert uniform physical truth/witness partition fitting these chosen laws, generic region structure, or NP inclusion. Pure mathematics, no new raw run.

## 1. Actual source format and true local support

Take disjoint actual local source regions i with exposed Boolean port IDs P_i of size k_i, and true local satisfying state menus ℓ_i⊆{0,1}^{P_i}. Each allowed port profile has a verified actual private assignment making all its region's owned clauses true. Private sets and internal physical row owners do not overlap; the globally shared coordinates are exactly the respective ports in the external actual clauses. Every external port occurs in exactly ONE external actual clause. All external clauses are nonempty proper OR3 (or stated shortened widths), literal signs actual. A clause may meet several ports of one region, but its ports are distinct. No hidden target.

Menus can be acquired by explicitly enumerating actual small local regions and retaining each satisfying port profile plus a true private witness. More general verified local oracle allowed if it supplies the needed true law and actual backfill. We use an arbitrary rational probability law μ_i supported on the true menu (not necessarily uniform, nor equal to the original uniform truth/witness law conditioned on internal clauses). If an algorithm needs all menu states supported, a positive lower bound can be imposed, but our SAT construction only requires that each supported state truly backfills. Lack of a favorable law is UNKNOWN, not source NO.

For a subset A⊆P_i write its true Fourier moment

  m_i(A)=Σ_(x∈ℓ_i) μ_i(x) (-1)^(Σ_(p∈A)x_p),

with m_i(empty)=1. All moments are actual rational numbers. Given T⊆P_i define its nonnegative uncertainty mass

  Y_i(T)=Σ_(nonempty A⊆T) |m_i(A)|.

By finite character inversion, probability of any actual bit pattern b on T under μ_i is

  2^(−|T|) Σ_(A⊆T) m_i(A)(−1)^(Σ_(p∈A)b_p)
  ≥ 2^(−|T|) (1−Y_i(T)).

Thus the strict condition **Y_i(T)<1** guarantees that EVERY pattern on T occurs with positive probability in the true local support, hence actual simultaneous port assignment feasibility (with actual private backfill). The boundary Y_i=1 is not safe in general and is included among bad cases. This works for arbitrary nonlinear local state sets; no matroid exchange, affine hull, or fictitious independent ports.

Computability: with explicit menus and boundary size k_i, compute all needed moments by elementary finite summation or fast Fourier transform, and Y_i(T) by summing its subset moments. Work polynomial in menu/table size and 2^k_i; in particular actual fixed k or O(log N) boundary gives polynomial work, O(log² N) gives the corresponding QP enumeration, or a separately verified sparse moment representation can be used. To backfill any selected feasible pattern, enumerate the supported actual profiles and take one matching its T pins. All complexity statements include these true table/region size costs; no free oracle on exponentially described arbitrary menus.

## 2. Random actual provider choices, Fourier mass and local lemma

For each external actual row r choose one of its actual literal ports independently with rational probabilities q_(r,p) summing to1. Uniform width3 choices are 1/3. Call that port its provider; assigning its correct literal-true value will satisfy the row. Let T_i be the random set of selected provider ports in region i.

A subset A of ports can be simultaneously selected only if its actual external row IDs are all distinct. For such A, the probability all its ports are selected is exactly Π_(p∈A)q_(r(p),p) by independence of row-choice variables. Consequently

  E[Y_i(T_i)] = M_i
   := Σ_(nonempty A⊆P_i with distinct actual row IDs)
         |m_i(A)| Π_(p∈A)q_(r(p),p).                                    (1)

Do not include two ports from the same external row as independent events. By Markov, the actual event B_i={Y_i(T_i)≥1} satisfies Pr(B_i)≤M_i. The event is exactly computable from the selected row choices and the actual moments; one can sometimes bound it much more sharply than (1), see §5.

B_i depends only on the independent choice variables of the actual external rows touching P_i. Thus a valid variable-model dependency graph connects two region events iff their actual row-touch sets intersect. For width3 the maximum degree of event i is at most 2k_i (each of at most k_i touched rows meets at most two other regions; repeated row contacts only reduce this). Suppose rational LLL parameters 0<x_i<1 satisfy the standard actual asymmetric variable-event condition

  M_i ≤ x_i Π_(j∈Γ(i))(1−x_j)

(or replace M_i by any independently proved smaller bound on Pr B_i). Then the ordinary Moser–Tardos resampling algorithm on these independent row-choice variables terminates with no bad event, with expected total resamplings at most Σ_i x_i/(1−x_i). Use this classical algorithmic local lemma as established backend, not a new probability proof. A resampling redraws exactly all actual external row choice variables on which the currently bad region event depends, from their original rational distributions; event checks use actual selected port IDs and true moments. Every resampling and full bad-event scan has the displayed table computation cost. With expected bound polynomial (e.g. x_i≤1/2, polynomial regions), the procedure is randomized polynomial expected time; an explicit polynomial cap with chosen failure probability follows by Markov on number of resamplings. On overflow return UNKNOWN, never a false satisfying claim. Rational sampling uses exact finite-bit rejection with its usual expected polynomial cost and a corresponding failure cap if needed.

When no B_i remains, every region's chosen provider ports have Y_i<1. Set each to the correct actual literal-true bit (signs known), independently choose a supported local profile matching these pins by Fourier surjectivity, and perform its actual private backfill. This satisfies every internal row by the true profile oracle and every external row by its selected provider. Verify the full original physical source. No probabilistic assignment of inconsistent marginals. Distinct from C3's variable+witness event resampling: here resampling only chooses providers, actual nonlinear local feasibility is recovered collectively by the Fourier inequality.

No generic existence of these true menus/laws or LLL condition asserted. This is a constructive YES mechanism across a real high-width external interface when measured local correlation mass is favorable.

## 3. Rational LP synthesis of the local laws from actual nonlinear menus

For a fixed actual provider law q and chosen rational LLL witness parameters x_i (or desired mass caps), true local law acquisition is an ordinary rational linear program, not searching hidden targets or pseudo correlations. For each region enumerate its actual feasible port profiles with backfill; introduce nonnegative probabilities μ_i(x) summing to1. For every nonempty relevant distinct-row port subset A introduce t_i(A)≥0 and impose

  −t_i(A) ≤ Σ_x μ_i(x)(−1)^(Σ_(p∈A)x_p) ≤ t_i(A).

All signs computed on actual port bits. The conservative Fourier mass is the linear form

  ℓ_i = Σ_(nonempty A distinct rows) t_i(A) Π_(p∈A)q_(r(p),p).

Require ℓ_i≤the actual rational LLL upper x_i Π_j(1−x_j), or minimize a weighted sum/slack under prescribed caps. Coefficients rational; explicit finite LP exact optimization/separation and rational bit bounds apply to the actual enumerated sizes. A valid solution chooses a genuinely realizable local law because its variables are probabilities on real profiles. Compute true moments and verify caps afterward; upper t may be loose, never an invalid underbound. If wanting every feasible profile supported, impose a feasible rational positive floor (not needed for true saturating source witness). A region with no allowed profile cannot get a law; a failed LP is not a generic impossibility certificate since q,x or region choices may differ.

One may use uniform q and simple symmetric x first; varying both q and μ simultaneously yields products of variables in (1), and we do NOT call that a linear program. Alternate or measured bank search is possible, but no guarantee. The significant point is a deterministic exact synthesis of favorable nonlinear local laws on actual menus for fixed provider parameters, rather than assuming an affine code or a guessed true distribution. This does not assert the resulting law is the source's raw uniform truth/witness partition. It is deliberately chosen to construct a valid satisfying/near source word.

## 4. Deterministic true near rounding even if LLL fails

The same Fourier mass calculation yields an unconditional conditional-expectation backend with a measured error bound. On each region choose any law on genuine internally satisfying profiles. Let w_i≥0 be a deterministic bound on the number/cost of external rows potentially lost if that region cannot simultaneously meet its chosen provider pins (in unweighted source take w_i=k_i; more tightly count its distinct touched rows, or its sum of actual nonnegative row costs). Define nonnegative random potential

  Ψ = Σ_i w_i Y_i(T_i).

Its exact expectation is Σ_i w_i M_i by (1). Fix the independent row-provider choices one at a time by exact conditional expectation, evaluating the same sum of monomials with already fixed row choices deterministic (an A incompatible with a fixed choice contributes zero; compatible fixed factors become1). A positive-probability choice with conditional potential no larger always exists by averaging. At completion Ψ≤Σ_i w_i M_i.

For each region with Y_i(T_i)<1, Fourier inversion guarantees all provider pins; backfill one supported truly satisfying profile respecting those pins. For each remaining bad region choose any supported internally satisfying actual state (it may lose some external providers). Every internal clause remains satisfied. Any external row that fails must have its selected provider in a bad region, since all good-region selected providers true. Thus genuine external defect/cost is bounded by

  Σ_(i bad) w_i ≤ Σ_i w_i Y_i(T_i) = Ψ ≤ Σ_i w_i M_i.                 (2)

Actual returned cost may be smaller, and is checked. This is an explicit paid-style true rounding bound even if no resampling criterion holds, not a generic small-error guarantee. If instead directly use unweighted Σ_i Y_i and its expectation<1, conditional expectation ensures every Y_i<1 and exact SAT deterministically. Neither variant requires an unknown satisfying target. The LP of §3 can minimize the right side of (2) for fixed q by weighting its local mass variables, yielding a genuine measurable acquisition criterion.

## 5. Proper nonaffine finite controls and actual high-width families

These are analytic explicit true local menus/physical gadgets, not new numerical experiments. They illustrate the broader nonlinear law method, not hard source reductions.

### 5a. Uniform nonaffine OR_k menu

Each local region has k exposed port bits x_1,...,x_k and true allowed menu all 2^k words except the allzero word. This is a genuine nonaffine relation: allowed cardinal 2^k−1 not a power of two. Choose μ uniform on this actual menu. For every nonempty A its Fourier moment is exactly −1/(2^k−1), since the full Boolean cube character sum is zero and the sole omitted zero word contributes1. With uniform external width3 choices,

  M_i ≤ [(4/3)^k−1]/(2^k−1)

using the subset binomial theorem and dropping repeated-row disallowed subsets. Generic Markov/LLL at k=10 already succeeds: with Δ≤2k=20, x=1/21, exact rational comparison gives M_i·21·(11/4)<1 (e<11/4), hence M_i <1/(e(Δ+1)) ≤ x(1−x)^Δ, using (1−1/(Δ+1))^Δ≥e^(-1). Thus a finite explicit threshold even with just the generic mass bound (larger k improves exponentially).

In this specific menu the exact event is sharper: Y_i(T)=(2^|T|−1)/(2^k−1), so B_i occurs **iff all k ports are selected**. If two of its ports lie in one external actual row, that event is impossible; otherwise probability ≤3^(−k). For k≥3, e (2k+1)3^(−k)<1 (at k=3 e·7/27<1 and expression decreases), hence symmetric LLL also succeeds by the exact bound. We distinguish this actual event calculation from the general Fourier mass bound.

Actual proper OR3 realization: encode prefix OR gates y_2=x_1∨x_2, y_j=y_(j−1)∨x_j up to y_k, and force y_k true. For each a∨b=c, duplicate each binary implication using fresh complementary-helper rows (¬a∨c∨u),(¬a∨c∨¬u),(¬b∨c∨v),(¬b∨c∨¬v), and use (a∨b∨¬c). This exactly enforces OR, with independent helper bits when satisfied. Force output by the four proper rows (y_k∨p^±∨q^±) covering the four helper signs. Fresh actual auxiliaries per gate, all scopes proper, actual prefix backfill for every nonzero port pattern. Each port used once externally; physical max occurrence ≤9 (intermediate outputs/internal input occurrences, final force four), not exact5. Uniform menu law deliberately chosen on the true feasible exposed patterns, not claiming it is the raw uniform witness law of these gates.

### 5b. Strict half-missing nonlinear menu with small high-order Fourier mass

Use k=6 exposed ports (or larger k with a suitable parity chain): first k−2 bits x_1,...,x_(k−2) and control bits y,z. Require the actual local relation

  x_1+...+x_(k−2) = y z   over GF2.

For each control pattern exactly half the first bits are permitted, so menu size 2^(k−1), missing half the cube. It is genuinely nonaffine: allzero allowed, the two words with first bits0 and controls (1,0),(0,1) allowed, but their XOR with controls (1,1) not allowed. Let μ be uniform on this menu. Define F(x,y,z)=(-1)^(Σ first x + y z). Its uniform support density is exactly 1+F relative to the full uniform cube (F balanced). Thus nontrivial μ moments are precisely Walsh coefficients of F. The two-control Boolean AND phase (-1)^(yz) has four Walsh coefficients ±1/2 (explicit four-point sum); multiply by the parity character on all first bits. Consequently the only nonzero nonempty moments are the four supports consisting of ALL first k−2 coordinates plus an arbitrary subset of {y,z}, each modulus1/2. The actual mass for uniform width3 provider choices is at most

  M_i ≤ (1/2) 3^(−(k−2)) (1+1/3)^2 = 8/(9·3^(k−2)).

This accounts for any same-row exclusions by dropping those terms. At k=6, bound8/729, dependency degree≤12. Exact inequality (11/4)*13*(8/729)=286/729<1 verifies the same strict symmetric LLL with x=1/13. Thus any proper external grouping with separate actual ports can be filled by the theorem, although half of each local cube is excluded and a crude missing-count estimate would not guarantee even one arbitrary pinned port from density alone. The actual nonlinear high-order character geometry is what the moment criterion detects. We do not claim no alternative combinatorial solver on this easy family.

Actual proper OR3 realization: introduce real AND output w with w=y∧z, using duplicated implications (¬w∨y∨u),(¬w∨y∨¬u), (¬w∨z∨v),(¬w∨z∨¬v), and (w∨¬y∨¬z). Enforce parity(first bits,w)=0 via the actual XOR3 gate chain (support k−1≥3, each ternary parity encoded by its four wrong-pattern clauses) with distinct fresh prefix auxiliaries. All rows genuine proper, each gate enforces its required relation, all satisfying port profiles have true deterministic gate/auxiliary backfill (free sign helpers choose zero), incompatible profiles none. Region physically connected; internal XOR prefix variables degree8, AND output used also in XOR parity chain bounded (≤9), others bounded. No exact5 claim on this core; the verified balanced completion can transfer actual SAT or near words to exact5, but the chosen menu distribution is not a raw uniform-partition claim.

For both controls, actual external high-width connected sources are obtained using many such regions and a simple cubic bipartite region/row graph containing a growing grid minor, as in the earlier parity-code controls. Choose k divisible by3 (e.g. OR_k k=12, nonlinear k=6), use k/3 layers of this graph, with each region's actual ports batched into triples and mapped bijectively to its three distinct neighboring rows per layer. Each external row proper across three distinct regions, every port occurs once, source incidence connected; by contracting connected internal regions one keeps that high-width graph minor. The proof does not require supplied graph order or small treewidth. These are clean true satisfying families, not fixed-gap NO sources.

## 6. Broader scope and honest limit

The Fourier criterion is a sufficient local full-profile guarantee. It can certify arbitrary nonlinear menus by explicit true-law synthesis, and supports both LLL constructive exact assignment and a deterministic measured near-error sum. It need not hold whenever an exact source solution exists; a single favorable target on a sparse menu may not give a low-mass law. Local state/table computation and genuine backfill are essential. Discovering enough favorable region structure or weight assignments on adversarial sources remains open. The nonaffine controls show this is not just an affine-code Rado reformulation, but they do not provide a generic randomized or quasi-polynomial solver. No unverified raw uniform partition, no arbitrary hardness claim.
