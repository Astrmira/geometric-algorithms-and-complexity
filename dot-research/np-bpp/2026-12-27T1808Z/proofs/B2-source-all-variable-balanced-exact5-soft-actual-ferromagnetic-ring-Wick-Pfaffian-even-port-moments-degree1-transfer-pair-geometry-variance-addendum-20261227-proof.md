# True soft Ising-ring port moments are local Pfaffians: full balanced-source partition transfer to the original pair geometry

2026-12-27. Cross-domain strengthening of the all-variable balanced exact-five uniform-witness compiler. A true soft cyclic implication block is exactly a one-dimensional ferromagnetic spin law. Its even port moments are **fermionic Pfaffians of the actual two-point correlations**, so after contracting all helpers and local cycles the ordinary C3 pairing/Pfaffian correction and C7 variance topology apply at every real witness activity t∈[0,1] on the original source pair graph. This is not an assertion that ordinary commuting fourth cumulants vanish, a pseudo-moment law, a generic low-rank/variance guarantee, or a solver. The degree-one filler cases also admit exact soft transfer by a separate direct calculation below. Mathematical proof only.

Prerequisite: `B2-ordinary-source-all-variable-balanced-exact5-duplicated-implication-cycle-true-uniform-witness-partition-factorization-gap-completion-ferromagnetic-port-law-proof-20261227.md`, with one extra allowed design choice: for each original core root with d≥2 incidences choose its cyclic port order by increasing physical core-row IDs in any fixed global original row order. The proper core ensures the rows at a root are distinct. This choice preserves all counts, exact feasibility, gap and helper completion. For d=1 use its three-port cycle and true filler as previously described. Polarity renaming to uniform 2+/3− is an actual spin-coordinate bijection, so all semantic calculations transfer to the fully balanced raw source. No hidden target.

## 1. Exact soft factorization, including original degree one

For real rational t∈[0,1], put f_k(t)=(k+(3−k)t)/3, A=f_1 f_2>0, λ=t/A∈[0,1] because A−t=2(1−t)^2/9. Every actual duplicated implication pair has witness product independent of its helper z: when x_i=x_{i+1} it is A, on 0→1 it is f_2 (f_3=1), and on 1→0 it is t f_1. Thus on a binary cycle of length d' its true internal product is A^(d') λ^j where j=#01=#10. This is exact for each actual port assignment, not only equal bits. In particular helper bits are independent of these internal factors.

For original d≥2 there is no extra filler in that cycle. Its uniform-truth normalization is

  ζ_d(t)=2^(−d) A^d Σ_(cyclic port words) λ^j.

The conditional genuine block law μ_d^t is proportional to λ^j; all port blocks independent after weighting their own internal rows, and helper factors independent of these ports. This restates the earlier soft factorization.

For original d=1, use d'=3 with x_1 the true original port and extra x_2,x_3 in the actual filler (x_2 OR NOT x_3 OR z_1), with distinct helper chosen as in the original construction. Fix x_1 and helper z_1. Among the four choices of x_2,x_3 there is one constant-cycle choice of internal weight A³, the other three weight A³λ. Their weighted sum of x_2−x_3 is zero: the two unequal pair choices 01 and10 have the same multiplier λ; the equal pair choices contribute zero. The filler witness factor is

  f_(x_2+1−x_3+z_1)(t) = t+(1−t)(x_2+1−x_3+z_1)/3,

an affine function of that difference. Thus averaging over the two independent uniform extra port bits gives exactly

  (A³/4)(1+3λ) f_(1+z_1)(t),

independently of the fixed original x_1. Put ζ_3=A³(1+3λ)/4, the uniform internal normalization of this 3-cycle. The remaining core port x_1 is genuinely uniform independent; its filler has become the unary helper factor f_(1+z_1)(t), independent of x_1 at **all** t, not just t=0. This handles the potential helper coupling that the previous note deliberately left open. The unary factor is a true integrated row contribution, not a removed original clause on arbitrary assignments.

Thus for every original degree pattern admitted by the balanced completion, with actual helper-only transfer including all used-helper unary f_(1+z)(t), the full uniform-witness partition factors exactly as

  Z_expanded(t)
   = Z_help(t) [Π_v ζ_(d'_v)(t)] Z_ext(t),

where d'_v=d_v for d_v≥2 and3 for d_v=1. In Z_ext the actual original core rows read the d_v actual ports of each independent variable block, distributed by μ_d^t for d≥2 and uniform single spin for d=1. The helper-only cyclic transfer DP of the preceding proof computes Z_help(t) exactly, rationally, positive for t∈[0,1] (a known satisfying helper assignment at t=0, all factors nonnegative). The normalizations ζ are positive throughout. At t=0 this reduces precisely to the earlier 2^(n−P)(2/9)^P factorization; at t=1 all factors one. This is an *exact soft partition* identity including all degree-one completion rows.

## 2. True ring correlation law and rational computation

Use spins s_i∈{+1,−1} for the cyclic port bits, and edge signs e_i=s_i s_(i+1). The cyclic identity is Π e_i=+1. The number of negative edges is 2j. Let q=√λ, so block weight λ^j equals q^(#negative edges). Each admissible edge pattern corresponds to exactly two spin words (initial spin choice). Hence the genuine edge law is independent signs with weights 1 for +1 and q for −1, conditioned on product +1; the initial spin independent uniform. Let

  ρ = (1−q)/(1+q) ∈[0,1],    Q0=ρ^d.

Every odd moment of distinct selected spins is zero (global complement). For an even ordered selected set with positions i_1<...<i_(2k) in one cycle, put ℓ=Σ_{j=1}^k (i_(2j)−i_(2j−1)) (alternating forward arc lengths between successive pairs). Their product is the product of edge signs on these ℓ edges. Using the indicator of full positive edge product, the exact even moment is

  m(S) = (ρ^ℓ + ρ^(d−ℓ))/(1+ρ^d).                                  (1)

For two positions a<b this is pair moment C_ab. The empty subset moment is 1. Distinct selected positions ensure for nonempty even S that 0<ℓ<d. At ρ=1 (t=0) every even moment 1 (constant cycle phase); at ρ=0 (t=1) every nonempty moment zero (uniform independent ports). Complementary arcs yield the same (1).

Although the expression uses √λ, all moments for rational t are rational and efficiently exact. For each actual d≥2 use the 2×2 rational transfer matrix on states x=0,1 with entry weight 1 for equal or 0→1 transition, λ for 1→0. Its cyclic product gives λ^j exactly, trace of power gives the block partition. Insert the diagonal spin observable at selected positions to compute numerator of any moment, then divide by the positive trace. Matrix products take polynomial rational arithmetic (d bounded by actual core max occurrence; still polynomial for general d in input size and t bits) and avoid algebraic-root evaluation. ζ=A^d 2^(-d) trace. A d1 core port has mean0 and is independent, no nonempty even subset. This gives actual C_ab and normalization both rational with controlled bit lengths.

## 3. Explicit local Wick/Pfaffian identity (all even subsets)

For any ordered even set S of distinct cyclic ports, define its skew matrix C_S with upper entry between earlier a<b equal to the true pair moment C_ab. We prove

  Pf(C_S)=m(S).                                                        (2)

This is a **local fermionic Gaussian/Wick identity** for the actual 1D cyclic correlation law. It does not assert ordinary commuting cumulants vanish. For actual d≤5 only size0,2,4 subsets occur; an explicit four-point algebra is useful, then a general induction covers any d.

For four selected ports, let x,y,z,w be ρ to the four successive cyclic gap lengths, Q0=xyzw, D=1+Q0. The six true pair moments have numerators
C12:x+yzw, C34:z+xyw, C13:xy+zw, C24:yz+wx, C14:xyz+w, C23:y+xzw,
all divided by D. The Pfaffian numerator is

  (x+yzw)(z+xyw) − (xy+zw)(yz+wx) + (xyz+w)(y+xzw)
    = (xz+yw)(1+xyzw).

Divide by D² to get (xz+yw)/D, exactly (1) for the alternating pair arcs. Thus the size-four local sign cancellation is exact, even though all true pair correlations can be positive.

For all even sizes at once, first assume 0<ρ≤1 so all powers nonzero. Put w_i=ρ^(i_s) for the i-th selected port position, Q=ρ^d, D=1+Q. The unscaled skew matrix M=D C_S has upper entries

  M_{ij}= w_j/w_i + Q w_i/w_j,   i<j.

We prove by algebraic induction for any positive w_i,Q (so the induction does not require decreasing powers) and size2k that

  Pf(M)= (1+Q)^(k−1) (R+Q/R),
  R=Π_{j=1}^k (w_(2j)/w_(2j−1)).                                     (3)

Base k=1 is its upper entry. For k≥2 put x=w_2/w_1 and pivot the first 2×2 skew block, upper entry h=x+Q/x>0. Let R' be the alternating product of ratios on remaining indices. Exact Pfaffian Schur complement for indices i<j remaining has entry

  M'_{ij}=M_{ij}−(M_{1i}M_{2j}−M_{1j}M_{2i})/h.

A direct multiplication gives cross numerator Q(x−1/x)(w_i/w_j−w_j/w_i). Consequently

  M'_{ij} = A0 [w_j/w_i + Q' w_i/w_j],
  A0=(1+Q)x²/(x²+Q),    Q'=Q/x².

Here A0,Q'>0, A0(1+Q')=1+Q, and h A0=(1+Q)x. By induction on the unscaled remaining matrix with parameter Q',

  Pf(M)=h A0^(k−1)(1+Q')^(k−2)(R'+Q'/R')
       =(1+Q)^(k−1)(xR'+Q/(xR')).

Since R=xR', this proves (3). The exact skew elimination sign is captured by the stated Schur identity (pivot first/second in their order); scalar A0 rescales a Pfaffian of size2(k−1) by A0^(k−1). No determinant-square-root sign ambiguity.

Divide (3) by D^k, note R=ρ^ℓ and Q/R=ρ^(d−ℓ), and obtain (2). The endpoint ρ=0 follows by continuity of the actual correlation polynomials/probabilities (or directly all nonempty moments zero, all distinct pair correlations zero). Formula for empty S uses Pf empty=1. Thus the Wick pairing is true for any original bounded d, not just≤5, provided the local order is the cyclic port order (which the compiler chose to be the increasing global core-row order). The raw balanced source variables still degree5 regardless of this original degree.

## 4. Transfer to the actual original-pair Pfaffian topology and variance

For each actual original core row r, after contraction it reads its own port at each incident core root. Its genuine external witness factor is

  a(t) [1+u(t) Σ_(actual core incidences e=(r,v)) σ_e s_(v,e)],
  a(t)=(1+t)/2,       u(t)=(1−t)/(3(1+t)),

since all external original clauses proper width3 and witnesses uniform. Expanding chooses at most one actual incidence per row. Independently across local port blocks, odd selected sets vanish, even selected sets contribute m_v(S). By (2) their exact signed pairing expansion is sum over pairings of those distinct actual row ports, product of true pair moments times local Pfaffian crossing sign in their local order. The construction aligned that local order with the inherited global core row order. Thus C3's ordinary matching expansion holds **unchanged in topology**, with just modified pair weights

  w_e(t) = u(t)^2 σ_(r,v) σ_(s,v) C^(v)_(r,s)(t)

for each actual root-labelled pair of distinct original rows r,s sharing that original variable. Actual d1 roots have no such edges. Every pair incidence label retained; if at t=1 all weights zero, partition value trivial, and one may discard zero edges exactly. The root-local pairing sign times global crossing correction Q of different-root disjoint pair crossings is exactly C3's. In particular same-root quartic or higher *ordinary* correlations do not require an unsigned size-four hyperedge here: their genuine Wick sign cancellation is the exact mechanism.

Consequently the **actual full balanced-source uniform witness partition** at any rational real t∈[0,1] is a known positive rational scalar (helper/cycle normalizations and a(t)^m) times the same C3 signed pair matching polynomial on the original core row-pair graph with these rational moment-weighted edges. Its exact Fourier/Walsh/Pfaffian computation can reuse the original crossing correction and any verified completion; inherited ranks unchanged except optional zero-weight edge deletion. Likewise the C7 randomized Walsh estimator has the exact actual radical-class variance identity for these new weights. No need to analyze the huge raw expanded topology or assume its variance small. For a favorable original topology or measured favorable ratio in this **soft-weight** law, the exact/rand algorithm now estimates the balanced source's actual partition at positive t as well as t=0. In particular one may use the earlier fixed-gap positive-temperature threshold *provided* a suitable variance/rank certificate is actually obtained for these modified weights; there is no assumption that a t=0 estimate or a low raw rank transfers unchanged in variance.

True source-gap preservation and exact Boolean backfill remain the separate proven physical construction. This new algebraic factorization is not a gap solution. It makes available the full local ferromagnetic correlation structure (with helpers contracted exactly and cyclic ports truly correlated), and combines it with the exact fermionic pairing topology, Fourier correction, and stochastic participation tools. It is an actual distant physics/algebra/combinatorics connection on this constructed image. The original fixed-gap arbitrary source remains in the external core; no generic favorable rank, entropy, zero-free path or NP inclusion follows.
