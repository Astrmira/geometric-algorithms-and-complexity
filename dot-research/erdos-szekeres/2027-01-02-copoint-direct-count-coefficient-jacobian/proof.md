# Direct feasible-count algebraic rigidity conjectures and an exact noncancellation bridge

## 1. The direct object, not the falsified critical-triangle strengthening

For an actual pair-generic macro of n roots, introduce three copy vertices (v,r), r=0,1,2, at each root. A copy set S is compatible when all distinct-root role pairs obey the original face-mask exclusions; same-root copies are mutually allowed. For each role count triple α=(α0,α1,α2), let F_α be its fiber of compatible copy sets with exactly those counts. The positive feasible-count body D⁺ is precisely the set of α with all coordinates positive and F_α nonempty. Every copy is distinct, no repeated vertex is allowed.

Introduce independent scalar variables t_{v,r}. Define coefficient polynomials

f_α(t)=Σ_{S∈F_α} ∏_{(v,r)∈S} t_{v,r},

and collect only α with all coordinates positive. These are the positive multidegree coefficients of the weighted compatible-face polynomial Σ_S ∏_{(v,r)∈S} t_{v,r} z_r. There are exactly |D⁺| such nonzero polynomials; they are squarefree in the copy variables and all monomial coefficients are positive integers (in fact one per distinct copy set).

**Algebraic rigidity conjecture A.** For all genuine additive rank stocks, the Jacobian of this coefficient map has generic rank at least n. The stronger single-root variable version sets t_{v,r}=s_v for all three roles and conjectures that the coefficient map in the n independent s_v has full generic rank n. Either statement immediately implies n≤|D⁺|, because the number of Jacobian rows is |D⁺|. No equality with the incompatible critical-support triangle census is invoked. This is a new direct algebraic route, not a proved rank theorem.

Generic rank means rank over the field of rational functions in independent variables in characteristic zero; a single full-rank evaluation provides a sufficient lower certificate. A modular nonzero minor of integer polynomials evaluated at integer weights proves a nonzero characteristic-zero determinant polynomial, not merely a numerical rank signal.

## 2. Exact lex-leading incidence sufficient condition

Order the 3n individual copy variables by an arbitrary priority order. For each nonempty positive fiber F_α choose its lexicographically maximal incidence vector e_α∈{0,1}^{3n}, in that priority order (earlier variables preferred). This unique leading monomial is a real compatible copy set; no interpolation or relaxed count tuple is used.

**Lemma.** If the matrix with rows e_α has rank at least n over Q, then conjecture A's generic Jacobian rank conclusion holds for this stock, and therefore n≤|D⁺|.

Proof: give each copy variable weight 2^j, with highest priority assigned highest power and exponents 0/1. Every distinct incidence vector has distinct integer weighted exponent, and the maximum in a fiber is exactly its lex leader. Substitute t_i=R^{2^j} for R→+∞ (the enormous exponents are a theoretical device, not needed for computation). The logarithmic Jacobian row with entries

J_α,i(t)=t_i (∂f_α/∂t_i)(t) / f_α(t)

is a weighted mean of the incidence vectors in its fiber with weights their positive evaluated monomials. As R grows the unique maximal monomial dominates, so this row tends to e_α coordinatewise. Choose a nonzero n×n incidence minor. The corresponding log-Jacobian minor converges to its nonzero determinant and is thus nonzero for sufficiently large positive R. Multiplying rows/columns by the nonzero polynomial values and positive variables does not change Jacobian rank, proving the statement.

Equivalently one may expand a determinant of derivative polynomials by choosing one clique monomial per coefficient row: the all-lex-leader selection is its unique highest total weighted-exponent term and has nonzero coefficient given by the incidence determinant, so lower-weight Cauchy–Binet terms cannot cancel it. The positive log-Jacobian limit is the simplest exact proof. This is a genuinely algebraic noncancellation bridge; no assumption that all monomial exponents in unrelated fibers are independent is needed.

## 3. Sharper combinatorial sufficient conjecture and finite controls

**Conjecture B.** There exists an individual-copy priority order attaining incidence rank ≥n for every actual additive stock, even for every consistent common weak-order rank triple. A still stronger, natural restricted variant uses role blocks in the fixed order 0,1,2; in each role block, order the copies by either of that role's two stage permutations, forward or reverse. Thus there are only 4³=64 proposed priority orders. This is a concrete finite list of candidate algebraic certificates, not an arbitrary search across permutations. Its proof would close the direct count-body lower through the lemma.

Exact finite evidence: check-leaders.js enumerates all common strict weak-order-consistent pairs of permutations for n=2,...,6 with fixed increasing a order. It constructs every compatible copy set by selected-subset/mask enumeration, groups them by their positive degree tuple, chooses lex leaders, and computes incidence rank modulo the prime 1000003. The counts of consistent pairs are 3,17,151,1899,31711. A modular rank n or more is an exact characteristic-zero lower witness. Every tested stock has a successful priority order among the fixed role 0,1,2 block family. The initial within-role stage-forward choice sometimes fails (2,21,305 stocks for n=4,5,6), and merely switching the role-0 order leaves 27 n=6 failures; those all succeed under one of the other 64 choices. These failures are recorded as modular rank observations; only the successes are needed for the finite witness assertion. The weak-order consistency test permits the known nonadditively realizable six-root types, so the finite positive certification is for this entire abstract class, not just their actual additive subfamily.

A separate check-weighted.js directly computes all coefficient Jacobian entries at random nonzero integer weights modulo 1000003 (both one variable per root and one per copy), for actual integer additive stocks of size up to 9. All 1597 stocks have rank at least n in both variants. This is finite evidence for conjecture A, not a general proof. The single-root version is logically stronger than the independent-copy version (restricting the variables can lower rank).

## 4. Genuine obstruction to root-wide lex priorities

It does not suffice to order the roots and give all three of each root's copies an identical priority weight. With s_v variables, monomial exponents are the totals 0..3 of copies at each root. Even allowing every possible ordering of the n roots, their lex maximal exponent rows need not attain rank n.

check-root-lex-negative.js gives an exact true five-root additive stock, all 120 root orderings, and fraction-free integer elimination over Q. The maximal root-wide lex leader rank is only 4; 96 orders give rank 3 and 24 give rank 4. The genuine coordinates and classes are persisted in its control JSON. This refutes that restricted tropical sufficient certificate, **not** the ordinary single-root-weight Jacobian generic-rank conjecture (nonleading monomials and more general scalar weight directions may still suffice).

The grouped individual-copy lex approach above avoids this obstruction. The separate direct count-body coloring conjecture requiring one count coordinate color per root edge type is also different; no such coloring needed for the incidence-rank lemma.

## 5. Research meaning

A proof of either generic coefficient-rank rigidity or the concrete grouped-leader rank statement for all actual stocks would solve the sharp triangular positive count-body lower directly. The approach is inspired by multigraded face polynomials, generic Jacobian/algebraic independence, and initial monomials (algebraic shifting). It does not assert any of the standard algebraic-shifting theorems already imply the new rank bound. The conjectures and finite controls are deliberately separated from the exact noncancellation lemma.

Run the three check scripts in Node and compare their JSON to the corresponding control files. All successful rank certificates and the root-wide negative use exact integer/modular elimination, not floating numerical thresholds.
