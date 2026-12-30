# All-variable balanced exact-five source completion preserving the true uniform-witness partition at t=0

2026-12-27. A genuine ordinary proper signed OR3 source construction. This is a new analytic variant of the earlier occurrence-copy/cycle completion work: not merely SAT/gap preservation, but *exact factorization of the actual uniform truth/uniform row-witness partition at t=0*, with an explicitly computable positive helper factor. It produces all variables of degree five with 2+/3− after a harmless actual polarity renaming, maintains arbitrary proper bounded-occurrence core constraints, and transfers the previous high-rank/low-variance analytic carriers after true local contraction. For cores without occurrence-one variables it also gives a genuine soft ferromagnetic correlated port law at every real t∈[0,1]. It does NOT make an arbitrary hard core easy or prove low variance/rank of the raw expanded pair graph. No new numerical experiment; proof and exact counts below.

## 1. Complete actual physical construction including degree-one roots

Start with any finite proper ordinary signed OR3 core source on actually occurring variables v, n variables and m clauses, max occurrence D_core bounded. Each clause has three DISTINCT actual variables. Denote by d_v its degree, and n_1 the number of degree-one variables. For large enough m assume n_1 is a multiple of3 (if needed take three disjoint copies of the whole core beforehand; this constant-factor change preserves SAT, the fixed clause gap, and factors its witness partition as the cube of the original). Small fixed cases can be checked directly. All variable/row IDs below genuinely fresh except specified incidences. We can require enough helper groups (≥3), as occurs for growing m.

For each root v with d_v≥2 create d'_v=d_v actual port variables x_{v,i}, each for one core occurrence, with its actual original literal sign in that core clause. If d_v=1, create d'_v=3 ports x_{v,1},x_{v,2},x_{v,3}; x_{v,1} is its single original incidence, the other two are used in a filler row below. Let

  P=Σ_v d'_v=3m+2n_1.

Each original core clause is now an actual physical clause using its three own occurrence ports (and signs). Even if two original clauses repeated a signed pattern, their occurrence IDs are physically distinct.

For every v create d'_v fresh helper labels z_{v,i}, one for every cyclic edge from x_{v,i} to x_{v,i+1}, with indices cyclic. Since d'_v≥2 their endpoints are distinct. For each such edge create the two actual proper OR3 rows

  (NOT x_{v,i} OR x_{v,i+1} OR z_{v,i}),
  (NOT x_{v,i} OR x_{v,i+1} OR NOT z_{v,i}).

These are signed-distinct, and different directed edges use different z labels (including the two opposing edges of a size-2 cycle). The two rows together encode exactly x_i→x_{i+1}, with helper bit free if the implication true. The cyclic system forces all ports in the block equal in every satisfying assignment, but can tolerate errors at an actual cost.

In a degree-one block add the actual filler row

  (x_{v,2} OR NOT x_{v,3} OR z_{v,1}).

Here z_{v,1} is the helper on edge x_1→x_2, not the helper of edge x_2→x_3, so this new row's unsigned support is distinct from both implication scopes with endpoints x_2,x_3. All three variables distinct. It uses exactly one additional incidence of each of those two previously unused ports, and one positive occurrence of its helper. Call the n_1 such helpers the used set Z0; they are distinct. Every port now has exactly two positive and two negative internal occurrences (incoming/outgoing duplicated implication rows), plus one true external occurrence in its core or filler row. Every helper so far has one positive and one negative internal occurrence, and used ones one additional positive filler occurrence.

We finish every helper's physical degree as follows. Partition the P−n_1 unused helpers into triples (possible because P−n_1=3m+n_1 divisible by3). Each such triple gets one actual allpositive row. Also partition the n_1 used helpers separately into triples. Combine these partitions into P/3 actual helper groups, indexed cyclically j, naming their distinct labels A_j,B_j,C_j. For every group add two actual allnegative rows

  (NOT A_j OR NOT B_j OR NOT C_j),
  (NOT A_j OR NOT B_{j+1} OR NOT C_{j+2}),

indices modulo number of helper groups (≥3). Both partitions are proper, and the second negative row differs in unsigned support from the first since B_{j+1}≠B_j; all rows within each partition distinct by A_j. Positive rows of unused groups differ by signs. Every helper gets exactly two additional negatives, and exactly one additional positive either its used filler row or unused positive triple. Thus helpers each have 2+/3− exactly. They admit a known completion: on each unused helper group set A_j=1,B_j=C_j=0; on all used groups use allzero. Every positive helper row true, every negative helper row true by B/C=0, without a core target or constraint. All helper groups become physically connected through shifted negative rows and their unshifted triple rows.

Actual total variables 2P (P ports and P helpers). Actual total rows

  m_cpl = m + 2P + n_1 + (P−n_1)/3 + 2P/3
        = 10m + (20/3)n_1
        = 10P/3.

Indeed 5·(2P)=3 m_cpl. Every physical variable degree exactly five. Ports with an extra positive literal have 3+/2−, otherwise2+/3−; deterministically rename/complement each 3+/2− variable, flipping all its actual literal signs. This makes **every variable's actual sign counts exactly2+/3−**. This is a bijection on Boolean words and preserves every clause truth, uniform truth law, uniform witness law and partition. All proofs below use the semantic pre-renaming bits; the renaming is known and mechanical, not an assumption that a target respects original signs. No new auxiliary variables elsewhere. All rows proper/distinct: scopes and signs of internal pairs distinguished by private helpers, degree-one filler distinct as checked, core rows external occurrence IDs, helper-only rows disjoint in scope roles and distinct as signed triples. Incidence connected even if the core copies were disjoint: helper groups connected by shifted rows, each helper linked to its port block, every port has physical core/filler rows. No high source girth claim (duplicated implication scopes are deliberately short).

## 2. Exact source and fixed-gap preservation

If core has a satisfying assignment, set every port in its block to that bit. Every internal implication true regardless of helper. Each degree-one filler is true because its first two literals are complementary under block equality. Fill helpers by the known group word. All actual original core and new clauses true.

Conversely any exact satisfying actual expanded word satisfies each duplicated implication pair (otherwise one of those two rows is false regardless helper). Around the cycle all port bits equal. Thus reading their common bits yields a satisfying core assignment. Actual exact feasibility equivalent; signs renaming accounted.

For gap, consider any actual expanded word, with B_I bad internal implication rows and B_C bad core occurrence rows. If a port cycle is not constant, some 1→0 directed implication in that cycle is false, which costs at least one actual false row of its own pair regardless z. Different cycles' pairs disjoint, so #inconsistent core root blocks≤B_I. Choose a representative or majority bit per block. For a consistent block this changes no actual core occurrence; for an inconsistent block at most its actual original d_v≤D_core core occurrences. Each actual core occurrence affects at most its own core clause. Therefore the rounded core truth word has

  B_core(rounded) ≤ B_C + D_core B_I ≤ D_core B_total

assuming D_core≥1, where all other actual row errors nonnegative. If original core NO every core word violates ≥δm clauses, then every expanded word violates ≥δm/D_core clauses. Since n_1≤3m, m_cpl≤30m, so expanded relative NO gap is at least δ/(30D_core), a fixed positive constant for fixed D_core. For no degree-one variables, m_cpl=10m and ratio δ/(10D_core). This is gap preservation, not exact arbitrary-word objective retraction nor a solver lower bound. Every core YES remains exact. All construction choices polynomial and the helper satisfying word independent of core; no fixed-gap promise beyond that warranted.

## 3. Exact true uniform-witness factor at t=0

For an actual source word, each actual clause of width3 has uniform witness; if k of its true literals, the probability its witness is true is f_k(0)=k/3. More generally f_k(t)=(k+(3−k)t)/3 for witness false count partition E t^X. Use uniform independent truth bits of all actual expanded variables and uniform independent choices of each actual physical literal witness; the actual partition at t=0 is the true probability all chosen witnesses true. This is not a nonuniform witness trick.

For one internal implication pair with port bits equal, the two rows contain exactly one true literal between the port literals; changing z swaps which row has two vs one true literals. Their product witness factors is

  f_1(0) f_2(0) = (1/3)(2/3)=2/9,

independent of the port value and helper. If the implication false (x_i=1, x_{i+1}=0), one row has all its literals false (one of z or NOT z false), so product zero. Thus every nonconstant cycle contributes zero to the actual partition, and for every constant cycle its product over internal pairs is exactly (2/9)^(d'_v), independent of its common bit and all helpers. This is stronger than existence of an exact Boolean completion: the **true probability law** at t=0 on surviving port words is explicit.

Under the uniform P independent port bits, the event every cycle constant has probability 2^(n−P), because there are exactly 2^n choices of common block bits. Conditioned on it, these n bits are independent uniform and all P helper bits remain independent uniform before the helper factors. The core clause actual witness factors become exactly the original core's uniform truth/witness factors (occurrences mapped by common bits). A degree-one filler row under its now-equal x_2,x_3 has exactly one true of the two complementary port literals, hence its witness factor is (1+z_{v,1})/3, independent of the core bit. All other completion factors involve only helpers. Define their true helper partition

  Z_help =
    E_(uniform helpers) [ Π_{z in Z0} (1+z)/3
                         · Π_{actual helper-only rows r} (#true literals of r)/3 ].

This factor is strictly positive from the known helper group assignment (every helper-only row true, each used filler factor≥1/3). It is independent of all core variables. We have the exact identity

  Z_expanded(0)
   = 2^(n−P) (2/9)^P Z_core(0) Z_help.                                  (1)

This includes all actual rows, with all physical witnesses uniform. The factor 2^(n−P) is the true equality-event probability, not an unnormalized count mistakenly divided by original n. Renaming variables to uniform 2+/3− preserves the whole truth averaging exactly.

### Exact helper factor is a finite cyclic transfer problem

Each group j has three actual helper bits, state s_j∈{0,1}^3 (8 choices). Its local factors are its unshifted negative row, optional positive row if unused group, and the unary factors (1+z)/3 for used helpers in that group. The shifted negative row (NOT A_j OR NOT B_{j+1} OR NOT C_{j+2}) spans precisely three consecutive cyclic group states. Thus the entire helper summand is a product of rational factors involving at most three consecutive group states.

Enumerate the first two group states (constant 8² choices), then sweep storing last two states, multiply the local factors and every shifted factor as its third state becomes known, and at the end close the final two cyclic interactions with the initial fixed states. Divide the sum by 2^P for uniform helpers. This is O(P) times a fixed constant in field operations, exact rational bit length polynomial (all factors rational denominators at most3, total O(P) rows, sum has at most 2^P terms). The known positive helper assignment proves the factor nonzero, not a numerical eigenvalue claim.

Identity (1) is therefore an exact polynomial-time computable scalar times original Z_core(0). In particular *any* valid relative estimator/approximation of Z_core(0) transfers to the actual full source's uniform witness partition at t=0 without changing its relative variance (scalar deterministic positive). This applies to the previous connected path/twin and degree-five main-star high-rank low-variance cores. If their actual degree-one count is not divisible by3, take three copies and multiply their three independent core partition factors (same estimate strategy three times, relative errors/variance controlled by a constant factor), then balance the copies jointly. The resulting actual proper connected source has every variable exactly5 and every sign count2+/3−, while the effective spectral/variance calculation after the explicit true contraction retains the corresponding large-rank small-variance core.

This conclusion is deliberately about the *contracted* actual partition representation (1), not the raw expanded pair graph necessarily having small variance or rank. In particular the construction preserves the whole difficulty of an arbitrary bounded-degree core, e.g. an arbitrary Feige gap source. No new solver of that core is supplied, and relative estimation at t=0 on YES alone is not a proof of exact NO detection on arbitrary core (the earlier variance theorem handles zero-mean limitations).

## 4. Real soft extension when no degree-one filler rows are needed

If every original root has d_v≥2, no used helper or degree-one filler rows occur. The internal duplicated implication pair's two-row product at real t∈[0,1] is still independent of its helper bit in **all** port cases. Let f_k=(k+(3−k)t)/3. For equal x_i,x_{i+1}, product A=f_1 f_2. For transition 0→1, both port literals true, giving product f_2 f_3=f_2; for 1→0, both false, product f_0 f_1=t f_1. On a cyclic binary port word there are equally many 0→1 and 1→0 transitions, call that number j. Therefore its exact internal witness factor is
 
  A^(d_v−2j) (t f_1 f_2)^j = A^d_v λ^j,     λ=t/(f_1 f_2).

Here A>0 and 0≤λ≤1 because f_1 f_2−t=2(1−t)^2/9≥0. Unlike at t=0, mixed port phases may have positive mass, but the law is a genuine independently weighted ferromagnetic cycle law. Each block can be normalized exactly, independently of all helpers. Write ζ_v(t)=A^(d_v) 2^(-d_v) Σ_{cyclic port words} λ^j. The block's conditional law is proportional to λ^j, invariant under complement of all its bits. All odd spin-subset moments vanish. The helpers now have only the helper-group partition factors, and their true partition Z_help(t) is independent of all ports for every real t; same finite transfer DP uses f_k(t) instead of k/3.

Indeed the true full expanded partition is

  Z_expanded(t) = Z_help(t) (Π_v ζ_v(t)) · Z_external(t; {μ_v^t}),

where Z_external is the actual original-occurrence-clause witness product averaged over independent **correlated port block laws** μ_v^t, not independent original truth bits except at the appropriate endpoints. Each external row reads its own physical port, exactly as built. At t=0, ζ_v=(2/9)^d_v 2^(1−d_v), and μ_v^0 has both constant port phase words equally likely, giving (1). At t=1 all factors one and every port free. This is an exact soft contraction for the actual balanced source, not assuming the equality chamber stays exact for t>0.

For completeness the local port correlation formula is explicit. Let spin s_i=±1, edge signs d_i=s_i s_{i+1}. The cyclic condition Π_i d_i=1 always, and j is half the number of d_i=−1. Let q=sqrt λ∈[0,1]. The normalized edge law is that of independent signs with weight q for −1 and1 for +1, conditioned on their product +1; the initial spin s_1 is independent uniform. This follows by the 2-to-1 actual spin-to-edge map and weight q^(#negative)=λ^j. Put ρ=(1−q)/(1+q)∈[0,1]. For any nonempty even subset of selected port positions in cyclic order, join successive pairs along the cycle (choose an alternating set of arcs); their total edge length is ℓ, and the product of selected spins equals product of the edge signs on those arcs. Independently weighted edge signs have mean ρ. Conditioning on full edge product +1 using (1+Π d_i)/2 gives the exact moment

  E[product selected spins] = (ρ^ℓ + ρ^(d_v−ℓ))/(1+ρ^d_v).

Complementary arc choice swaps the numerator terms, so value independent of that choice. This includes adjacent, separated and full even-port sets. Odd port moments are zero by global spin complement. At t=0, ρ=1 and every even subset moment1; at t=1, ρ=0 and nonempty even proper arc choice has 0<ℓ<d_v, giving zero. Thus the construction yields a concrete tunable correlated law for the external graph. Although the expression uses a square root for insight, all original finite probabilities at rational t are rational and can be evaluated exactly by direct enumeration for bounded d_v or an equivalent rational 2-state transfer using weights λ on 1→0 and1 on the other transitions. This is actual local-factor elimination, not a complex zero-free continuation or unproved approximation at arbitrary temperature.

If degree-one filler rows were used, at t=0 their independence from the core was proved in §3. At t>0 their two extra ports can differ, so their factors couple to a helper; we do **not** claim this simple independent block formula in that case.

## 5. Outcome and honest limitations

The completion is an explicit analytic transfer of arbitrary bounded-occurrence core SAT, constant fixed gap, and uniform witness partition at t=0 to a connected all-variable balanced exact-five actual source. It allows applying the previously proved high-rank low-variance path/main-star partition mechanisms to genuine all-variable exact-five instances after exact raw-pattern contraction (the compiler structure is supplied/verified, not generically recognized in arbitrary formulas). The contracted external core maintains whatever hard constraints it originally had; the helper factor is benign, the port cycles remove nothing of the original SAT bottleneck. The soft extension gives explicit correlated port laws for later polymer or operator approaches without assuming all original source variables independent after weighting. No universal favorable estimator variance, exact arbitrary source solver, NP inclusion or high source girth claim.
