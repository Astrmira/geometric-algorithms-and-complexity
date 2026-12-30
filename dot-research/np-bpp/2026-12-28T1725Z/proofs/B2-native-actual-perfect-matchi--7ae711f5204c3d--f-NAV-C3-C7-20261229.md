# Output-sensitive actual residual-value support acquisition and exact cost-slice optimization

NAV / C3 / C7, 2026-12-29. Internal mathematics. Extension of NAV's global affine cycle-switch matching objective normalization and determinant PIT. The premise is a verified full actual colored bipartite perfect-matching face. This proves an exact conditional randomized polynomial/quasipolynomial optimization mechanism based on a *mechanically measured number of residual values*, not on the affine rank, total parity support, or diameter of the matching family. No generic small residual-value support is asserted. No random/high-girth stock is generated.

## 1. True objective and bounded-integer candidate

Use the preceding matching setting: a supplied actual exact dual partition U,L,R, each class of size C, N=3C actual material IDs, each material an edge between L,R colored by its U owner. Each color has exactly three original edge IDs. Force any verified matching F and delete its endpoints and requested forbidden edges. Let the residual complete perfect-matching family be nonempty; otherwise the stated face is infeasible. All claims concern this face, including the forced edges in the objective. For each full matching M, Q(M) is its number of odd color counts, an integer in [0,C]. Choosing one actual edge per odd color gives a physical packing W=Q,D=N−3Q, by distinct original owners. Q=C is equivalent to a rainbow perfect matching and physical D=0.

As a Boolean multilinear expression after substituting forced/unavailable edges, Q(x)=sum_c [1−product_{e∈E_c}(1−2x_e)]/2 has O(N) terms and degree ≤3. Acquire the preceding deterministic cycle-switch candidate
```
g(M)=a+sum_{e residual} w_e 1_{e∈M}
```
with integer a and w_e, |w_e|≤4C². Its guarantee is exact if any true real affine representation exists on the full residual face, but the new procedure deliberately allows nonaffine Q. An alternative supplied/verified integer affine candidate is allowed with explicitly measured polynomially bounded weight magnitude; no claim for arbitrary exponential cost range. Put f=Q−g, an integer-valued Boolean polynomial of degree ≤3 with O(N) monomials and polynomial-bit coefficients. The reference actual matching M0 satisfies f(M0)=0 for the cycle candidate; for an alternative use its actual residual value.

Let S*= { f(1_M): M a full actual perfect matching in this face }. This is a finite set of integers. Its cardinality, not its numeric range width, is the parameter. For the normalized weights, the residual magnitudes are O(C³). The parameter below does not require enumerating all actual PMs or their parity words.

## 2. Mechanically acquire the value support, or honestly exceed a cap

For an integer list S of distinct observed residual values define
```
H_S(x)=product_{s∈S}(f(x)−s).
```
Use the Boolean polynomial ring with x_e²=x_e; multiplying terms and collapsing repeated variables is exact on binary words. Degree ≤3|S| and at most (O(N)+1)^{|S|} distinct terms before collecting, so exact formation costs N^{O(|S|)} arithmetic operations. Coefficient bit sizes are polynomial in |S|, input bit length and log(N+1): for each product factor bound the absolute coefficient sum by O(N) times its largest coefficient magnitude, and multiply those bounds. Taking Boolean reductions can only merge terms, not increase that absolute sum bound.

For any polynomial H represented by such a term list, let
```
P_H(X)=sum_{M residual PM} sign(M) X^M H(1_M).
```
Its degree in X is the residual matching size n≤C, regardless of the degree of H in the Boolean edge indicators. Distinct actual edge-ID matching monomials prove P_H=0 identically iff H is zero on all actual PMs. Each Boolean term x_T evaluates by forcing disjoint T and taking the signed determinant minor as in the previous proof; inconsistent T contributes zero. Thus an evaluation is exact in N^{O(|S|)} time for H_S. Fixed numerical X nonzero self-reduction partitions by the first unmatched left vertex, enforces its chosen actual edge and substitutes its conflicting bits, following any nonzero summand. It recovers an actual matching with H_S(1_M)≠0, which means f(1_M)∉S exactly. All arithmetic and witness validation are exact.

Start S with the reference actual residual value and store its full actual matching witness. At each step run t independent uniform integer evaluations with X_e in {1,...,2C+1}.
* If one is nonzero, recover a new actual residual value and its matching witness, and append it to S. Each addition is genuinely new.
* If all t evaluations vanish, report S complete with one-sided error concerning the identity, not as a deterministic certificate.
* Fix a cap B. If a new witness would give B+1 distinct observed residual values, return UNKNOWN for this parameterized procedure, with those checked distinct witnesses. Never infer semantic NO from a large support.

For any previous history, if the current list is incomplete then the current H_S polynomial is nonzero on some actual matching. Fresh independent evaluation samples have conditional probability ≤2^{-t} of falsely reporting all zero by the degree-n root bound. If the list is complete, all evaluations are exactly zero. There are at most B acquisition stages tested before cap or termination (a harmless B+1 bound also works). The union bound applies to adaptive stages by conditioning on prior history, so choose t≥ceil(log2((B+1)/η)) to make acquisition error ≤η. When |S*|≤B, the exact list is obtained with probability ≥1−η, in N^{O(B)} poly(log(1/η)) time. No oracle enumerates all true matching scores, and no range endpoints need be supplied. If no small-support condition holds, this remains an honest cap/UNKNOWN method. Every individual discovered value remains exactly verified independently of randomized completeness.

## 3. Simple near guarantee from any verified containing range

If a measured S containing S* lies within [l,u], maximize the affine g by ordinary weighted bipartite perfect matching to get M_g. For a true rainbow target M*, g(M_g)≥g(M*)=C−f(M*). Therefore Q(M_g)=g(M_g)+f(M_g)≥C−(u−l), yielding an actual legal packing D≤3(u−l). The identity test certifies the premise with stated probability; physical word verification is deterministic. More generally Q(M_g)≥max_M Q(M)−(u−l). This is a conditional near guarantee on the measured face. The next section is stronger: it does not lose u−l and need not impose a small numeric diameter.

## 4. Exact optimizer using residual value indicators and integer cost slices

Assume that acquisition has correctly obtained S=S* (it suffices that S contains S*). For each s∈S construct the integer Lagrange numerator
```
J_s(x)=product_{j∈S, j≠s}(f(x)−j).
```
On actual PM words J_s is zero unless f=s, in which case it equals the nonzero integer ∏_{j≠s}(s−j). No division by this value is necessary. Thus the support of J_s, unlike H_S, identifies exactly one desired residual value. Expansion costs N^{O(|S|)} as before.

Take an integer K≥max(0,−min_e w_e). Put w'_e=w_e+K≥0 and let t(M)=sum_{e residual in M}w'_e, of degree bound T=n max_e w'_e=O(C³) for the normalized candidate. The equality
```
Q(M)=a−nK+t(M)+f(M)
```
is exact. For a desired full actual score q∈[0,C], the required cost in residual-value branch s is t=q−a+nK−s. Reject this branch if t<0 or t>T. Introduce a cost indeterminate Z and define
```
P_{s,t}(X) = [Z^t] sum_{M residual PM} sign(M) X^M Z^{t(M)} J_s(1_M).
```
As a polynomial in independent actual-edge indeterminates X, it has degree n and distinct matching monomials. Under the correct support premise it is nonzero iff an actual PM with residual exactly s and shifted affine cost exactly t exists. This is an exact support statement, not a condition on an affine hull or a signed polynomial sum without distinct monomials.

### Exact coefficient evaluation

At fixed sampled integer X, replace each available edge weight by X_e Z^{w'_e} in each forced-term determinant expression and sum. The result is a univariate polynomial in Z of degree ≤T; each actual monomial includes all selected edges, even the preselected T-term edges. Evaluate at integers Z=0,1,...,T (define Z^0=1 including Z=0). These are exact integer determinants of polynomial-bit entries: exponent ≤O(C²), evaluation arguments ≤O(C³), product length ≤C, and coefficient bits as bounded above. Interpolate exactly using rational Vandermonde inversion or the following integer-scaled Newton identity. For any polynomial p of degree ≤T,
```
T! p(Z) = sum_{k=0}^T [Δ^k p(0)] (T!/k!) product_{i=0}^{k−1}(Z−i).
```
Therefore one can compute the required monomial coefficient using exact integer finite differences and falling-factorial products, and divide by T! exactly. Bit sizes are polynomial in T and input bits (T! has O(T log(T+1)) bits; the differences increase magnitudes by at most 2^T). Thus coefficient evaluation costs N^{O(|S|)} time. It is not a pseudopolynomial claim for arbitrary exponential weight ranges: the cycle candidate bound ensures T=O(C³), or one explicitly measures a smaller/similarly bounded cost span.

Run independent uniform integer samples X as above on P_{s,t}. If nonzero, the same fixed-evaluation partition by the next actual chosen edge is again valid: restrict J_s by the selected bit and conflicting bits, set the new target cost to t−w'_e, and remove its endpoints. The partition sum includes the known edge factor and permutation sign. A nonzero coefficient-sum entails a nonzero summand; iterate until a full actual word is fixed. Verify the actual residual f=s, exact total cost t, and hence Q=q. Under correct S the witness always passes. If the randomized support-completeness decision was wrong, the Lagrange numerator can also be nonzero on off-list values; this is why the final verification is compulsory. Such failure is UNKNOWN, not a false positive.

Since deg_X P_{s,t}≤n, a nonzero coefficient polynomial is missed with probability ≤2^{-t_samples}. This bound is independent of the Z degree or polynomial term count. Every zero identity assertion is probabilistic; an actual recovered matching is exact.

### Decision, optimum, and complexity

For exact rainbow decision in the face, use q=C and at most |S| coefficient queries, one required t per residual value. If any recovered actual matching has Q=C, return its verified D=0 word. No false YES is possible even if acquisition or coefficient sampling erred. If all tests vanish, declare a randomized face-NO only within the correctly measured support parameter and error budget; never infer NO from exceeding the cap or a failed witness verification. A true original target must have been preserved in the face for this to decide the original instance.

For exact objective optimization, test q=C,C−1,...,0 with the same branch rule. Return the highest-score recovered and validated actual PM, or UNKNOWN if all relevant verification fails. There are at most (C+1)B coefficient tests. With t_samples independently drawn per test, conditionally on a correct support list, miss probability for any nonzero queried polynomial is ≤2^{-t_samples}. A union budget for acquisition and all coefficient queries is met using logarithmically many samples, e.g. t_samples and acquisition repetitions at least ceil(log2(2(B+1)(C+2)/η)). On the measured class |S*|≤B, with probability ≥1−η this returns a true optimal Q and its actual matching/packing word. Every positive returned physical witness is exact regardless of the success probability; the optimizer's assertion of optimality is the randomized one. B=O(1) yields polynomial time; B=O(log N) yields N^{O(log N)} time. The corresponding general inclusion for NP is NOT established. No universal B bound or guarantee of a favorable face or affine candidate is asserted.

## 5. Strict actual analytic C5 control

Consider the connected cubic bipartite graph on L_i,R_i, i∈{0,...,4}, containing edges with j−i mod 5 in {0,1,4}. There are C=5 colors and N=15 actual material IDs. Use the five actual color matchings
```
[00,11,23], [01,22,33], [04,32,40],
[10,34,43], [12,21,44].
```
Each left/right vertex and each color has three incidents, and each pair of owner types shares at most one edge. Thus this is a connected proper ordinary cubic native instance, not a probabilistic construction. It has 13 actual PMs, indexed by lexicographic permutations:
```
[0,1,2,3,4], [0,1,2,4,3], [0,1,3,2,4],
[0,2,1,3,4], [0,2,1,4,3], [1,0,2,3,4],
[1,0,2,4,3], [1,0,3,2,4], [1,2,3,4,0],
[4,0,1,2,3], [4,1,2,3,0], [4,1,3,2,0],
[4,2,1,3,0].
```
The deterministic prior cycle candidate in increasing (left,right) edge order has reference IDs [2,4,8,9,12], a=1, and weights
```
[0,0,0,2,0,0,-2,-4,0,0,4,4,0,0,2].
```
The exact values are
```
Q=[1,1,3,3,1,3,1,5,5,1,1,1,1],
g=[3,1,3,5,3,5,3,5,5,1,1,1,3],
f=[-2,0,0,-2,-2,-2,-2,0,0,0,0,0,-2].
```
Hence Q is nonaffine (by the normalization theorem, its deterministic g differs), yet S*={−2,0}. The maximum g is 5 with four maximizing PMs having Q=3,3,5,5; simply choosing an affine optimum does not guarantee the exact rainbow target. Local singleton/pair exact fitting also fails: among singleton colors only the third and fourth in zero-based IDs 2,3 are affine in their own edge indicators, and among pair sums only that pair is affine in their union. No singleton/pair exact-cover partition is possible.

The independent fixed replay starts with S={0}, performs exact product determinant PIT at fixed X values and obtains -43784, then extracts actual PM IDs [0,4,7,10,14], Q=1,g=3, residual -2. For S={0,-2} the Boolean product has 526 collected terms and exact evaluated value 0. Full enumeration independently verifies the actual support. Shift K=4 gives max shifted edge weight 8 and T=40. All two residual branches ×41 cost coefficients (82) independently equal the direct exact signed matching sums. For desired score q=5, s=-2 requires cost26 and gives coefficient0; s=0 requires cost24 and gives nonzero804. Same-evaluation cost-coefficient self-reduction returns actual IDs [1,3,8,9,14], with Q=5 and all fifteen original owner counts 1, hence D=0. The replay checks actual degree/properness and independently enumerates all 13 PMs. The fixed exact arithmetic checks are not a statistical claim about unpromised inputs.

An independent full census of the 8230 unordered proper 3-edge color partitions of this fixed graph has 2670 with exact rainbow matching and zero globally affine objectives. Among the YES colorings, exactly 16 have residual spread2 under this deterministic normalized candidate; the displayed one is a strict example with two possible residual values. Residual spreads among YES range from 2 to 24. The alternate fixed simple cubic graph formed by deleting a C4+C6 2-regular subgraph of K5,5 has 12 PMs and 8220 proper color partitions: 2562 have exact rainbow, 18 are globally affine (all exact rainbow NO), and 12 of those18 have no singleton/pair exact cover. These finite negative results do not establish a general obstruction. In particular we do not claim a strict global affine YES beyond all local pair fits from this census.

## 6. Scope and credit

The matching determinant polynomial and actual witness extraction use the prior NAV/C3/C7 global affine PIT / C3 weighted parity-cost fingerprint ideas; this extension uses a growing product that vanishes exactly on the *currently observed actual residual-value support*, then a Lagrange numerator and exact integer cost coefficient to optimize Q without requiring a small affine rank or parity support. The method genuinely learns the residual values from actual PM witnesses instead of supplying them. A short interval is sufficient but not necessary: a small number of arbitrarily spaced attainable residual integers still works given polynomial coefficient bits. Exact identity/absence claims have the stated randomized error; all selected physical words are verified. There is no generic complexity reduction, no high-girth or fixed-gap preservation assertion beyond the inherited verified face and direct output D, and no new raw stock.
