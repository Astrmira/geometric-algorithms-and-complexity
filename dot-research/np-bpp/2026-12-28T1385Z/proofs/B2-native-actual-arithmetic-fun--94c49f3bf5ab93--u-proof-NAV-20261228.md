# Arithmetic functional dependencies from actual affine readouts: automatic scope and seed closure

NAV, frozen 2026-12-28. Continuation of the interval-gcd projected exclusion and lex-leading prefix target-menu theorems. This is a direct arithmetic dependency acquisition method: at most one next bit is compatible with a necessary test, without requiring an explicit polynomial expansion for that bit. No new raw inventory, general small seed theorem or NP inclusion.

## 1. Actual projected interval functional dependency

For a designated actual rational affine readout
\[
y(x)=c+\sum_j a_jx_j,\qquad x_j\in\{0,1\},
\]
assume a necessary designated condition \(\operatorname{dist}(y,\{0,1\})\le\epsilon\) (\(\epsilon=0\) for an exact actual bit). Fix a prospective dependent bit \(j\) with nonzero coefficient, and a set \(A\) of other actual coefficients. Replace all bits outside \(A\cup\{j\}\) by their midpoint \(1/2\), giving an actual reduced readout
\[
g(x_A,b)=c+\sum_{i\in A}a_ix_i+a_j b+\tfrac12\sum_{i\notin A\cup\{j\}}a_i,\qquad
r=\tfrac12\sum_{i\notin A\cup\{j\}}|a_i|.
\]
Every true completion under the designated condition must pass
\[
\operatorname{dist}(g(x_A,b),\{0,1\})\le\epsilon+r. \tag{1}
\]
Both candidate values \(b=0,1\) cannot pass (1) if
\[
\operatorname{dist}(a_j,\{0,1,-1\})>2(\epsilon+r). \tag{2}
\]
Indeed, if both passed, choose respectively a nearest bit \(v_0,v_1\) for their centered values. Since their difference is exactly \(a_j\), the triangle inequality gives \(|a_j-(v_1-v_0)|\le2(\epsilon+r)\), contradicting (2).

Thus (2) verifies an actual necessary functional dependency \(A\to j\): whenever values on \(A\) are known, test the two candidates by (1). There is at most one passing value; if neither passes, no designated target with that known assignment exists. This is not a claim that a passing value necessarily has any completion. The entire omitted tail radius is included, so the dependency is uniform over arbitrary omitted bits, not based on assuming their values.

For this sufficient interval-difference criterion a minimum-cardinality scope \(A\) for a fixed \(j\) is acquired mechanically. The inequality on the radius is strict:
\[
r<\tfrac12\operatorname{dist}(a_j,\{0,1,-1\})-\epsilon.
\]
If the right side is nonpositive, no scope meets this criterion. Otherwise sort the other coefficient magnitudes in decreasing order, with actual IDs breaking ties. Among scopes of any fixed size \(h\), taking the \(h\) largest of these minimizes the omitted magnitude sum. Choose the first scope in this order meeting the strict rational inequality. This gives the smallest possible \(h\) for that exact interval-difference proof system. One may retain more scopes if useful for global closure. It does not identify every genuine functional dependency of the discrete target menu.

## 2. Exact projected residue functional dependency without factorization

For an exact Boolean readout, clear all rational denominators as in the prior arithmetic scope theorem, obtaining integer affine part
\[
L(x)=C+\sum_i b_i x_i\in\{0,D\},\qquad D>0.
\]
Keep exact signs or orient them by complementing bits and adjusting \(C\); the difference criterion below is symmetric under sign of \(b_j\). Remove zero coefficients. For a proposed scope \(A\cup\{j\}\), choose any integer modulus \(m>1\) dividing all coefficients outside this scope. Every true completion must satisfy
\[
C+\sum_{i\in A}b_i x_i+b_j b \pmod m\quad\text{belongs to }\{0,D\bmod m\}. \tag{3}
\]
If
\[
m\nmid b_j,\quad m\nmid(b_j-D),\quad m\nmid(b_j+D), \tag{4}
\]
then at most one of the two candidate values \(b\) can pass (3): their residue difference is \(b_j\bmod m\), whereas differences of the allowed two-element residue set are in \(\{0,D,-D\}\bmod m\). This also covers a singleton residue set, e.g. \(m\mid D\). In that case every nonzero residue coefficient \(b_j\bmod m\) suffices. No modular inverse is needed for this two-value test, and \(m\) need not be prime.

These are actual all-completions necessary tests, not merely rules that are functional after imposing other hidden constraints. They can be evaluated in time polynomial in the exact integer coefficient encoding even for a large scope, without enumerating \(2^{|A|}\) assignments or constructing a polynomial formula for \(b\).

We can acquire a smallest scope for this residue-difference criterion without integer factorization or a \(k^{|A|}\) search. Use the previously proved gcd-free basis algorithm on the actual nonzero absolute weights: repeatedly split distinct overlapping bases by their gcd, replace by the gcd and two quotients, merge duplicates, update exact exponent vectors. The product of the distinct bases decreases by a factor of at least two per split, so polynomially many exact Euclidean steps suffice. The final pairwise coprime (possibly composite) bases \(a_i\) represent every \(|b_j|=\prod_i a_i^{e_{ji}}\). List all candidate powers \(a_i^e\) up to their maximum represented exponents, and their exact supports of nondivisible coefficients. The list is polynomial in the integer encoding size.

Enumerate least common multiples of at most THREE candidate powers, allowing repetitions, and for each such modulus \(m'\) form
\[
S_{m'}=\{i:m'\nmid b_i\}.
\]
For every \(j\in S_{m'}\) test (4) with \(m'\); if it passes, acquire the dependency \(S_{m'}\setminus\{j\}\to j\), with the actual modulus test (3). There are polynomially many combinations and actual indices. Retain all acquired dependencies or a minimum-size one per bit for this criterion.

To prove completeness of this minimum-scope search for the **residue-difference proof system**, suppose some dependency \(A\to j\) is proved by such a modulus \(m\). Equivalently the gcd \(g\) of the omitted (nonempty) coefficients does not divide any of \(b_j,b_j-D,b_j+D\): if \(m\mid g\), nondivisibility by \(m\) implies nondivisibility by \(g\), and \(g\) itself then works. Since \(g\) is a product of pairwise coprime basis powers, for each of these three integer differences there is at least one actual basis power dividing \(g\) that does not divide that difference. If a difference is zero the criterion could not have held. Choose at most three such powers, one per nondivisibility witness, and let \(m'\) be their lcm. It divides \(g\), and each of the three nondivisibilities remains true by its selected factor. Therefore our enumerated modulus \(m'\) passes (4), its nondivisible support lies inside \(A\cup\{j\}\), and that support contains \(j\). The acquired input scope is a subset of \(A\). Conversely every acquired dependency is sound by (3)-(4). If the omitted set is empty, the full exact condition gives the direct dependency whenever \(b_j\notin\{0,D,-D\}\); the interval criterion of Section 1 with zero tail radius and zero tolerance handles precisely this difference test. No artificial modulus for an empty gcd is needed.

This completeness is only for actual interval-difference and residue-difference functional certificates of the specified forms, not for all possible nonlinear dependencies. For a tolerant target set with many allowed scaled integers, (4) must be replaced by a correct difference-set exclusion; we do not transfer the three-factor completeness claim to that case.

## 3. Deterministic structural closure and exact seed enumeration

Acquire any number of verified dependencies from Sections 1 and 2 (and other independently verified actual functional tests, if desired). Each dependency specifies a target index \(j\), its actual prerequisite index set \(A\), and a polynomial-time deterministic test of the two possible values of \(j\), given the known bits on \(A\). The test is necessary for every true target and at most one value can pass for ANY prerequisite assignment.

Construct an order using only the dependency scopes. Start with the empty known set. Whenever an unknown index has a dependency whose entire prerequisite set is known, add it to the known set and record that particular dependency. Repeat this to closure. If no dependency extends the known set but unknown indices remain, choose a new seed index by a fixed deterministic rule, record it, and add it to the known set. Continue until all indices are known. This process terminates after at most \(k\) additions; each addition and the candidate selection are mechanically computable in polynomial time in the explicit dependency list. Let the acquired seed set have size \(s\). Neither the order construction nor the measured seed count requires a target word.

For each of the \(2^s\) seed assignments, traverse the recorded order. Assign the seed values as recorded. At a dependency step compute its two necessary tests; if neither passes, discard this seed assignment; otherwise the unique passing value is determined and is assigned. It is impossible that both pass under the verified difference criterion. After all bits are assigned, check every ORIGINAL designated exact/tolerant truth condition of the local parameter chart. Retain exactly the passing assignments, with all actual readout values and any verified private witness. Any extra arithmetic test is necessary, not a replacement for the original truth.

Every true assignment is recovered: choose its values on the seed set, then inductively the prerequisite bits equal the true ones, the true next value passes, and uniqueness forces that very value. Conversely every retained full assignment passed the original truth tests. Thus this enumerates the exact designated local menu in \(2^s\operatorname{poly}(\mathrm{input})\) bit time, plus dependency acquisition, and the menu has at most \(2^s\) states. Checking all dependencies after a later bit becomes known may prune earlier, but is unnecessary for completeness.

A smaller seed set supplied or acquired separately works whenever its structural closure covers all indices. To verify a proposed seed set, run the same scope closure without assigning values. Enumerating candidate sets of size at most \(s\) gives a measured \(k^{O(s+1)}\operatorname{poly}(\mathrm{input})\) acquisition method on instances admitting such small seed coverage; the greedy order above is always available but need not find a minimum seed set. There is no universal small-\(s\) theorem. Caps exceeded during actual enumeration or seed search give UNKNOWN rather than a false NO. On a complete local chart a fully exhausted seed enumeration with no passing state is a true empty-menu certificate.

The functional test acts as a compact arithmetic evaluation rule, not necessarily an explicit Boolean polynomial in all prerequisite bits. The earlier leading-singleton lex method gives another certificate when such polynomial relations are available explicitly. Neither method requires a supplied source order, although the greedy scope order or selected relation bank may fail to be small.

## 4. Strict use and representation boundary

The previous actual positive logical long-tail readout control
\[
y=(x_1+x_2)/2+\sum_{j=3}^k x_j,\qquad k\ge3
\]
has no interval-only exclusion for either mixed pattern on \((x_1,x_2)\), and its interval-difference test for \(x_2\) from just \(x_1\) fails since the omitted radius is at least \(1/2\). But after integer scaling by \(D=2\), the candidate modulus 2 has nondivisible support exactly \(\{1,2\}\); condition (4) holds for either coefficient 1. It acquires the dependency \(x_1\to x_2\), specifically equality, irrespective of the omitted long sum tail. This is a strict per-readout arithmetic dependency, even though a different actual row or parity solver may of course reveal it as well. The antecedent four-row positive gadget and sum-chain integer identity establish the actual affine formula, and the existing proof-load theorem treats arbitrary physical defects separately.

The previous actual triangular XOR-character chart gives growing exact menus controlled by such local residue dependencies. Each of its actual tuple-indicator readouts has half-integral coefficients on its three actual context bits, hence the scaled modulus-two test determines any one from the other two. Its verified triangular context order takes exactly \(r\) generator seeds for \(k=2^r-1\) actual interface coordinates. More mechanically, on this exact XOR family the verified GF(2) rowspace produces the full actual character dictionary and the small-generator closure described in the prior lex theorem. The present residue test does not need to expand even the resulting parity expressions into polynomial coefficients. This is an alternative measured target projection backend, not a new algorithm for parity-only systems.

For the representation difference alone, consider the rational affine-readout model
\[
y=\tfrac12\left(\sum_{i=1}^h u_i-c\right)
      -2\sum_{\ell=0}^{m-1}2^\ell q_\ell,
\]
where \(c,u_i,q_\ell\) are actual designated Boolean parameter bits, and choose \(m\) large enough to encode \(\lfloor h/4\rfloor\). This is an algebraic model control; no additional raw or positive logical realization is claimed here. An exact bit \(y\) forces \(c\) to be the parity of the \(h\) input bits, regardless of the other \(q_\ell\). Conversely every input pattern has a completion: choose that parity bit \(c\), set \(K=(\sum u_i-c)/2\), set \(y\) to the low binary bit of \(K\), and let the \(q_\ell\) encode \(\lfloor K/2\rfloor\). Thus the projected graph on \((u,c)\) is the full parity function. The scaled residue test modulo 2 evaluates its necessary functional dependency in polynomial time, leaving all omitted \(q_\ell\) out. The unique multilinear polynomial for the function \(c(u)=(1-\prod_i(1-2u_i))/2\) on the full Boolean input cube has \(2^h-1\) nonzero monomials. One need not explicitly expand that function to use its actual modulus dependency. Other polynomial **circuits**, auxiliary-variable decompositions, or parity solvers are not subject to this per-function expanded representation difference.

All actual physical row residual/legality bounds, all-near cover limitations, and global cross-block coordination retain their original hypotheses. The present theorem guarantees exact TARGET acquisition only when actual dependency closure leaves a measured small seed set. It establishes no general feasible source chart, no fixed-gap near-word acquisition for every B2 input, and no universal NP inclusion.
