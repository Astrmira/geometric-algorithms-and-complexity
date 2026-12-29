# C5 — Thirteen-point spatial alternating order-type exclusion

## Result

Let p_1,...,p_13 be distinct real Euclidean three-space sites in a linear order such that every increasing four-label determinant det[(1,p_i)] has the same strict sign. Then five of the sites are safe (contain no exact three-point ball trace). In particular any larger finite stock containing such thirteen ordered sites has τ_3≤n−5, and the thirteen-site restriction itself has τ_3≤8. The condition persists under sufficiently small arbitrary independent perturbations of a given strict sample, so the exclusion is open in those coordinates.

This applies to thirteen sites on any positive-parameter monomial curve (t^a,t^b,t^c), 0<a<b<c, including arbitrary real exponent degree and across arbitrary sign windows of the height expression; an invertible affine transformation of the entire spatial curve preserves the common four-volume sign up to a global reversal. It requires no assumption about the signs of the lifted five-point power determinants, common height coefficients, or upper/lower Delaunay adjacency. The existing eleven-site cubic polynomial theorem is stronger for genuinely cubic parametrizations; this new restriction applies to much broader spatial cyclic order types, not to arbitrary configurations. The unrestricted H(16,3) remains open.

## 1. Why four affine sign changes forbid two true disjoint triples

Any two strict exact disjoint Euclidean ball traces can be strictly separated by an affine functional (the difference between their inside-positive ball scores cancels the common squared-distance term). On any increasing five labels of a stock satisfying the common strict four-volume condition, unique affine dependence coefficients alternate signs: the coefficient at position j is (-1)^j times the four-row determinant obtained by deleting that row (all those determinants have common sign). Thus the convex hull of the two alternating subcollections (three labels versus two) intersects. No affine functional can take strict alternating signs on these five labels, because multiplying by the alternating coefficients would give a nonzero sum although their affine dependence makes the sum zero.

If the two disjoint triples' merged six-label sequence has at least four linear sign changes in the proposed order, choose the first labels of five consecutive maximal sign runs. They give alternating signs on five labels and hence intersecting alternating sub-hulls contained in the original triangles. This contradicts strict separation.

Up to swapping the two triple names, exactly three partitions of any six increasing indices 0,...,5 have at least four consecutive sign changes:
```
{0,2,4} versus {1,3,5}     (ABABAB)
{0,2,5} versus {1,3,4}     (ABABBA)
{0,3,5} versus {1,2,4}     (ABBABA).
```
All are impossible pairs of actual exact triples. This statement is in linear order; it does not assert that the four-change property is cyclically invariant. Alternatively the whole theorem applies whenever every affine functional makes at most three strict sign changes along the ordered sample, even without a determinant hypothesis.

## 2. Explicit small finite incompatibility proof

For the restricted thirteen labels use the following necessary Boolean relaxation. A subset is separated if it contains no neighboring ranks in the **cyclic** list 0,...,12 (including endpoints 0,12). This is only a further subset of the tested five-sets and triples; the forbidden partitions in Section 1 are still defined using linear increasing order.

* Give one variable T_U to each separated triple. There are 156, numbered from one in lexicographic order of the increasing triple tuples.
* For every separated five-set require the OR of its ten triple variables, because a putative no-safe-five actual inventory must contain an exact triple in each such five-set. There are 91 coverage clauses.
* For every six-set in increasing lexicographic order and each of the three listed forbidden partitions, add `¬T_A OR ¬T_B` **only if both triples are separated** (otherwise one variable is absent; ignore that partition). There are 3,144 binary conflicts.

This is a necessary relaxation of any geometric counterexample; we do not require every abstract selection to be physically realizable. All other five-sets, all nonseparated triples and every other physical restriction are ignored. Thus UNSAT suffices.

The full 156-variable / 3,235-clause formula has an especially small independently checkable RUP refutation: **93 additions containing a total of 855 literals**, ending with the empty clause. certificate.json is the literal integer clause list. verify.py reconstructs the exact base clauses from the definition, independently verifies each new clause by assuming its negated literals and repeatedly scanning every earlier clause for units until contradiction, and checks the final empty clause. It uses Python standard library only. Run `python3 verify.py`; no external solver/network is needed. generation provenance: generate.py used a proof-producing libz3 run only to extract lemma candidates, verified 95 RUP additions with an independent watched-literal checker, trimmed to the 93 additions (688 base clauses participate), and checked the trimmed proof again. The plain full-clause-scan verifier independently ran and passed. This proves the finite obstruction.

Sharpness of the **abstract conflict method** at twelve: verify.py contains an explicit full abstract inventory, whose restriction to ten separated triples on twelve labels satisfies all 36 separated five-set coverage clauses and 1,596 retained conflicts. This is a concrete Boolean control, not a twelve-site geometry or actual Euclidean trace witness. In particular we make no claim that 13 is the sharp physical local threshold; the earlier cubic result has a lower sharp threshold in its own class.

## 3. Physical implications and controls

Each actual finite closed-ball trace can be made strict by increasing its radius slightly without admitting outsiders, so strict separation causes no trace loss. Any safe five present on a restriction stays safe when further sites are added: an exact triple in it on the full sample would also be exact on the restriction.

For the high-degree monomial application, generalized Vandermonde positivity on increasing positive parameters gives all increasing spatial four-row determinants the same sign. For completeness: a nonzero combination of k+1 distinct powers t^{e_i} (e_i strictly increasing) has at most k distinct positive zeros by dividing by the smallest power and inducting via Rolle on the derivative. Thus the generalized Vandermonde determinant is nowhere zero on the connected ordered region; at t_i=R^i as R→∞ the unique largest permutation term is the identity by strict rearrangement, with positive sign. Invertible affine transformations multiply every orientation by the same nonzero factor and preserve the sign condition. The thirteen-site conclusion therefore needs no Euler–Rolle constant-sign window condition; that separate packet remains useful for its exact all-threshold catalogues on single windows.

Four actual rational integer-scaled thirteen-site controls in geometry-input.json:
1. positive quartic X(t)=(t,t²,t⁴), t=1,...,13: 78 exact pairs, 121 exact triples, 126 safe five-sets;
2. mixed high-degree (t²,10t⁵,t^{11}) at parameters (10,15,20,25,45,50,60,70,75,90,100,110,120)/100, spanning all three previously established Euler–Rolle sign windows (parameters 0.1,0.6,1.1 give positive, negative, positive): 36 exact pairs, 62 exact triples, 259 safe five-sets;
3. the same high-degree sample after independent integer coordinate jitters of size ≤65 on a common scaling 10^45 (a true off-named-curve perturbation): identical actual counts; only the strict orientation sign condition is required by the general proof;
4. negative-window monomial (t²,t³,t⁵), t=1/100,...,13/100: 33 exact pairs, 58 exact triples, 336 safe five-sets.

geometry-audit.js supplies an independent actual real checker through direct BigInt four-column determinants and all three alternating-five-subsequence conflict certificates for every six-set. For each chosen five subsequence it verifies all four affine dependence equations exactly. Separately it enumerates all four-contact spheres by Cramer, checks every strict rational pair/triple/complement-pair witness for positive squared radius and all signs, and matches the complete pair/triple catalogue and every safe five-set.

Totals across four controls: 2,860 strict four-volume signs, 20,592 disjoint-triple conflict checks and 82,368 actual affine-dependence coordinate equations; 37,180 raw power comparisons and 9,373 strict power signs. All pass. The example inventories are actual Euclidean traces, in contrast to the twelve-label Boolean control.

## Scope

Thirteen-site common spatial orientation sign is a sufficient local condition, stronger than the degree-four sixteen-site and general mixed-mononomial 17/25 pigeonhole conditions where it applies. Four-dimensional projected cyclic order, arbitrary closed ovals, arbitrary rank orders and unrestricted spatial sample sets need not satisfy this stronger spatial condition. No global C5 closure or exact physical lower bound at twelve is asserted.
