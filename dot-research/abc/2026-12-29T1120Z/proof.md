# C5 — Quartic-order obstruction: every sixteen sites on a degree-four vector curve have a safe five

## The result

Let x_1,…,x_{16} be distinct physical sites in R^3 with a strict parameter order t_1<⋯<t_{16}; suppose x_i=X(t_i) for a vector polynomial X:R→R^3 of degree at most four. Then five of the sites contain no exact three-point Euclidean ball trace (a safe five). Consequently any finite site stock containing these sixteen curve points has a safe five. In particular a sixteen-site stock on such a quartic has threshold-three hitting number at most 11.

There is also an open-neighborhood version: if no four of the sixteen curve points are coplanar, the safe-five conclusion holds after all sufficiently small arbitrary independent physical perturbations, even off the polynomial curve. More generally the underlying finite obstruction applies to any linear ordering of sixteen sites for which the two alternating triples of every ordered six-set cannot be strictly separated by a spatial affine functional.

Main-branch 07-local-five.tex previously proves the eleven-site **cubic** local obstruction and its stability, plus the ten-site spherical/coplanar test. This is a different finite obstruction for **degree four and sixteen** points. It does not prove the unrestricted H(16,3) value. The combinatorial threshold 16 is sharp for the particular alternating-triple conflict abstraction below, not necessarily for actual quartic geometry.

## 1. Physical ball scores imply alternating conflicts

Every ball trace on a finite stock can be made strict by slightly increasing its radius (without admitting outsiders). Suppose two disjoint strict exact triples A,B occur as alternating labels in a six-set of ordered parameters:
```
t_{i1}<t_{i2}<t_{i3}<t_{i4}<t_{i5}<t_{i6},
A={i1,i3,i5}, B={i2,i4,i6}.
```
Use inside-positive scores s_A(x)=r_A²−||x−c_A||², s_B(x) similarly. Their difference is
```
s_A(x)−s_B(x)
=2(c_A−c_B)·x + r_A²−||c_A||²−r_B²+||c_B||².
```
The common quadratic term −||x||² cancels **exactly**. This affine functional is strictly positive at A and strictly negative at B. Restricted to X(t) it is a nonzero polynomial of degree at most four, yet it would have at least five distinct real zeros, one in each intervening parameter interval. Contradiction. This uses no restrictions on the coefficient ranks, leading degree, norms, or geometry of the actual quartic beyond its degree and distinct sample labels.

Equivalently, the fifth-order divided difference at the six ordered parameters has weights
```
w_i=1/∏_{j≠i}(t_i−t_j),
sum_i w_i=0,   sum_i w_i X(t_i)=0,
sign(w_i)=−,+,−,+,−,+.
```
The identities follow by taking the degree-five coefficient in the Lagrange interpolant of each polynomial of degree ≤4. The positive and negative weights have equal nonzero totals, so the two alternating spatial triangles have convex hulls meeting with strictly positive barycentric coefficients on both, also ruling out a strict affine separator. This second argument will supply stability.

## 2. A finite abstraction with an independent UNSAT proof

Label the sixteen ranks 0,...,15 cyclically. Say a subset is separated if it contains no neighboring cyclic ranks (including 15 and 0 as a neighboring pair). This cyclic convention is **only a restriction of the tested subsets**, not an identification of the parameter endpoints or a geometric assumption.

Create one Boolean T_U for each separated triple U, with meanings relaxed as follows: T_U=true is permitted whenever one wishes to include that exact triple in a putative inventory. We use just two necessary constraints:

1. For every separated five-set F put the ten-literal clause OR_{U⊂F,|U|=3} T_U. Indeed if there is no safe five, then each such five-set contains at least one actual exact triple, and all its three-subsets are separated.
2. For every six-set i1<⋯<i6 put the binary clause `¬T_{i1 i3 i5} OR ¬T_{i2 i4 i6}`. Both triples are separated, even in the cyclic convention: between consecutive members of either triple is an opposite label; the extreme cyclic endpoints cannot be in the same triple because first and sixth labels have opposite parity. Section 1 forbids them from both being exact.

All other five-sets, all triples having a cyclic neighbor pair, and every other real-ball compatibility requirement are ignored. Thus these clauses are a **necessary relaxation** of any putative geometric counterexample; UNSAT suffices. No abstract satisfying assignment is assumed geometrically realizable.

The explicit formula has:
* 352 variables (all cyclic separated triples);
* 672 ten-literal coverage clauses;
* 8,008 binary conflict clauses, one for every six-set;
* 8,680 base clauses total.

For reproducibility variables are numbered starting at one in lexicographic order of their increasing triple tuples; five-sets and six-sets are separately generated in lexicographic order, with the five clauses first. Exact counts also follow from the cyclic separation count n/(n−k) binomial(n−k,k) and binomial(16,6).

A finite **reverse unit propagation (RUP)** certificate refutes the formula. It has 7,212 learned clauses, 165,567 literals in them, ending in the empty clause. Every added clause C is proved by assuming the negation of every literal of C, repeatedly applying unit propagation to the base and previously certified clauses, and deriving contradiction. Such a step preserves satisfiability. The empty clause at the end certifies UNSAT. No trust in the solver's conclusion is needed.

The eight proof64-XX.txt files in this package concatenate in numeric order to a 142,092-character ASCII base64 encoding of the zlib-compressed JSON integer clause list. SHA-256 of the joined ASCII encoding is:
```
cf866e8cfd34a606ada1eaaad9c430a69bc9e12bab137e078fbcc5d726f39b8e
```
The standalone standard-library verify.py reconstructs all clauses from the combinatorial definition, independently verifies each RUP addition using full literal-occurrence lists (not the watched-literal implementation used during proof extraction), confirms the final empty clause, and checks the SHA-256. Run it from the directory containing the eight parts; no external solver, libraries, or network are needed.

For provenance, generate.py shows how a libz3 propositional proof was obtained and used **only as a source of candidate lemma clauses**. The initial watched-literal RUP checker verified 7,440 additions and trimmed their dependency cone to 7,212 additions; it checked the trimmed certificate again. The independent occurrence-list verifier was run on the actual archived encoded bytes and passed, printing the hash above. Its recorded output is in verification.txt.

### Sharp method control at fifteen labels

The exact same relaxed alternating-conflict model with n=15 is satisfiable. verify.py contains a concrete list of 45 selected cyclic separated triple masks and checks all 378 five-set coverage clauses and all 5,005 alternating conflicts. To cover every five-set in the unrestricted abstract inventory, one may additionally include every triple containing any cyclic adjacent pair: a nonseparated five-set contains such a triple, and none of these triples can participate in an alternating pair. This proves sharpness of the **finite abstraction** (also all smaller n by restriction of the full abstract inventory). It is not a physical or quartic-coordinate witness.

## 3. Stability under arbitrary physical perturbations

For each six-set take the strict alternating coefficient vector w supplied by the divided difference above. If no four spatial points are coplanar, the four-column matrix
```
A = [(1,x_{i1}),...,(1,x_{i4})]
```
is invertible in R^4. Hold w_5,w_6 fixed. After perturbing all points, solve
```
A' (w'_1,w'_2,w'_3,w'_4)^T =
      −w_5 (1,x'_{i5}) −w_6 (1,x'_{i6}).
```
At zero perturbation these coefficients are exactly the original w. Matrix invertibility and all signs are strict and persist by continuity. Thus all six coefficients retain their alternating signs and still sum to zero with weighted position sum zero. The alternating triangles' convex hulls still intersect, so they cannot be strict affine-separable. There are finitely many six-sets; a common sufficiently small perturbation radius preserves every conflict. The same finite UNSAT certificate then proves a safe five for the perturbed sample, whether or not it lies on any curve.

There is an explicit quantitative radius for any given rational generic curve sample. For each six-set write L=||A^{-1}||_∞, S=sum_i |w_i| and m=min_{i≤4}|w_i|. If every physical coordinate moves by at most ε and
```
8 L ε ≤ 1,     4 L S ε ≤ m,
```
then ||A^{-1}(A'−A)||∞≤4Lε≤1/2. By the geometric series inverse bound, ||(A')^{-1}||∞≤2L. The perturbation of the equality after inserting all old weights has norm at most Sε, so ||w'_{1:4}−w_{1:4}||∞≤2LSε≤m/2. All signs remain strict. These bounds are invariant under a common scaling of the coefficients w. Taking the minimum allowed radius over the finite six-sets gives a uniform box radius. The exact controls below evaluate L using integer cofactors and use dyadic ε.

## 4. Exact physical controls, independent of the combinatorial certificate

Two explicit integer quartics, each with sixteen distinct parameter values, were checked along with two independent deterministic off-curve coordinate scales/jitters for each:
* X(t)=(t,t²,t⁴), t=1,...,16. Full actual pair graph has 120 edges, 196 exact triples, and 792 safe five-sets.
* X(t)=(5+7t−4t²+2t³+t⁴, −3+2t+5t²−3t³+2t⁴, 1−6t+2t²+4t³−t⁴), parameters −12,−10,−8,−7,−5,−3,−1,0,1,2,4,5,7,8,11,13. Full actual pair graph has 52 edges, 85 exact triples, and 1,265 safe five-sets.

For the off-curve controls, multiply the integer stock by D=10^35 or D=2^28 then add an independent nonzero bounded integer coordinate pattern (coordinate magnitude ≤50), as specified verbatim in geometry-input.json. This is a scale-preserving rational perturbation of the original sample by at most 50/D. For both original curves the quantitative bound above independently certifies ε=2^−21; even the larger perturbation 50/2^28 is within that radius.

geometry-audit.js reconstructs both original polynomial stocks and all jitters, verifies all 8,008 alternating divided-difference relations and the four affine-coordinate equations in each sample, and independently solves all perturbed four-column systems by exact BigInt Cramer determinants, checking all six coefficient signs and all four affine-coordinate equations. It evaluates the quantitative radius using integer cofactors, no floating-point tolerance. All six samples pass.

For an independent check that these are actual Euclidean ball-trace controls (not only abstract order constraints), the original pair/triple inventories were generated by the lifted signed-circuit criterion; the second Cramer checker enumerates all 1,820 actual four-contact spheres per stock, independently gives strict rational witnesses for every pair/triple and complement-pair trace, checks positive squared radius and all sixteen signs, and exhaustively verifies the safe five inventory. The full trace inventories and all safe five masks are in geometry-input.json.

Aggregate controls: six samples, 48,048 alternating-six circuits; 192,192 unperturbed and 192,192 perturbed affine-coordinate checks; 174,720 raw contact power comparisons and 26,544 strict witness power comparisons. The pair/triple and safe-five counts persist on the four specified jittered controls. The general stability theorem does **not** assert that the entire trace inventory persists on every allowed perturbation; only the alternating constraints, hence some safe five, are guaranteed.

## 5. Rational and intersection-bounded curve extension

The same finite conclusion holds for sixteen ordered samples on a rational vector curve X(t)=(p_1(t),p_2(t),p_3(t))/q(t), with all four scalar polynomials of degree at most four and q(t_i) all strictly of the same sign (no assumption about intermediate zeros is needed). The difference affine functional multiplied by q is a scalar polynomial of degree at most four, with alternating signs up to a fixed common sign at the six selected parameters, again impossible. More directly the divided-difference coefficients w_i q(t_i) satisfy both sum_i w_i q(t_i)=0 and sum_i w_i q(t_i)X(t_i)=0; they have alternating strict signs after a possible overall reversal. Thus the same no-four-coplanar open-neighborhood proof applies to these rational samples. It also applies to any ordered continuous curve arc on which every affine functional can make at most four strict sign changes along the arc (for example every nonidentically containing affine plane meets it at at most four distinct parameters). Identically zero functionals cannot strictly separate any pair. This claims neither rational curves spanning different denominator-sign sectors nor arbitrary high-degree algebraic curves are covered.

## Scope

This closes the quartic-ordered sixteen-point exclusion, including an explicit nonzero neighborhood at every generic sample. It can be applied locally to sixteen such points in a larger stock because a safe five on a restriction remains safe when new sites are added: any exact triple of the full stock lying in those five would have been exact on the restriction. The unrestricted C5 question H(16,3)∈{11,12} is still open. The abstract fifteen-label witness establishes only the limit of this conflict method. 
