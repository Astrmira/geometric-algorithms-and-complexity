# Genuine near-unanimity on the unknown mixed-operation tag domain and robust paid-owner acquisition

2026-12-28. NAV addendum to the previous explicit mixed tag-CSP composition linked WNU proof. Pure algebraic strengthening and actual owner accounting; no new native raw input. The primary new identity gives a genuine near-unanimity term, not merely weak near-unanimity. This also permits a robust polynomial-loss algorithm for acquiring unknown mixed tags when a sufficiently good comparator exists.

## 1. Pair-specific majority/near-unanimity terms

Use the same four tags P={A,O,M,X}, the ternary Boolean operations AND, OR, majority, XOR respectively. The tag operation
\[
\Phi(p,q,r,s)=p(q,r,s)
\]
is superposition as ternary Boolean functions. Every tag relation T(R) of locally preserving mixed coordinatewise operations is preserved by \Phi, as proved in the parent (composition of the actual preserving operations on three tuples in R). All terms in \Phi are idempotent.

Recall the binary tag terms F(p,q)=\Phi(p,p,q,q), G(p,q)=\Phi(p,p,p,q), H(p,q)=F(G(p,q),q). Their truth identities are: F returns q exactly when p=M, otherwise p; G returns q exactly when p=X, otherwise p; H returns p when p is A or O, otherwise q.

Define
\[
K(x,y,z)=\Phi\bigl(x,\Phi(x,z,z,y),\Phi(x,y,y,z),H(y,z)\bigr).
\]
This is an ordinary ternary majority on each of the pairs {A,O}, {A,X}, {O,X}. Here is a direct proof rather than an appeal to a numerical control.

On {A,O}, encode A=0,O=1. The restriction of \Phi to these tags acts on the constant mixed-layer values: with outer A take AND of the three inner values, with outer O take OR. Hence \Phi(x,y,y,z) is majority(x,y,z). H(y,z)=y on this pair. Both nested middle expressions defining K are therefore the same majority m of x,y,z. The outer expression is majority(x,m,y)=m.

On {A,X}, encode A=0,X=1. The two tags agree on the two-one Boolean layer (value zero), and differ on the one-one layer with values zero and one. On that latter layer, \Phi(p,q,r,s) is AND(q,r,s) if p=0, XOR(q,r,s) if p=1. Also H(y,z)=y AND z in this pair. If x=0, both middle expressions in K equal yz, so K=yz. If x=1, their values are y and z, and K equals y XOR z XOR yz=y OR z. These two cases are exactly majority(x,y,z).

Duality of Boolean operations, p^d(a,b,c)=1-p(1-a,1-b,1-c), interchanges A/O and fixes M/X. Duality commutes with operation superposition and therefore with the tag terms \Phi,F,G,H,K. The proof for {A,X} also proves the same majority identities for {O,X}.

The four-input tag term \Phi itself is genuine 4-ary near-unanimity on each pair {A,M} and {O,M}. For {A,M} encode A=0,M=1. These tags agree on the one-one Boolean layer (zero); on the other layer, \Phi takes AND of the three inner bits when the outer bit is zero, majority when the outer bit is one. On four tag inputs with three zeros and one one, if the exceptional input is outer, the three inner bits are zero; if it is inner, the outer AND of the three inner bits is zero. With three ones and one zero, exception outer gives AND of three ones, exception inner gives majority of two ones and a zero. These are exactly near-unanimity identities, independent of position. Duality gives the {O,M} case.

Finally, on {M,X} encode M=0,X=1. F is OR and G is AND. Thus
\[
L(x,y,z)=F(G(x,y),G(F(x,y),z))
\]
is ordinary majority on this pair.

Every pair of distinct tags is covered by at least one of the three term operations K, \Phi, L. These are actual terms, not separate operations which may need additional preservation assumptions.

## 2. Disjoint-block composition gives genuine 36-input NU

A useful elementary composition rule is the following. Suppose t is an idempotent n-input operation satisfying near-unanimity identities on every pair in collection A, and s is an idempotent m-input operation satisfying those identities on pairs in collection B. Define t[s] on nm inputs by applying s separately to n disjoint consecutive blocks of m inputs, then applying t to their outputs. For inputs all p except one q, if {p,q} lies in B, every block output is p (including the exceptional block), hence the output is p by idempotence of t. If {p,q} lies in A, all but possibly one block output are p; provided the exceptional block output lies in {p,q}, near-unanimity of t implies the output is p.

For the latter part we need the two-tag sets to be subuniverses. This holds for \Phi on every two-element subset of P. On {A,O}, {A,X}, {A,M} and their dual pairs this was already shown by the one-layer evaluation. On {M,X}, both original operations are self-dual, and so is any composition of them; the only symmetric idempotent self-dual ternary Boolean operations are M and X. Hence this pair is also closed. All terms of \Phi thus send any list of inputs from one such pair back into that pair. This is important; arbitrary idempotent operations would not justify the union-of-pairs composition rule.

Apply the rule first to K[\Phi] (arity 12), then to K[\Phi][L] (arity 36). The resulting term U is idempotent and, for EVERY p,q in P and any exception position, satisfies
\[
U(p,\ldots,p,q,p,\ldots,p)=p.
\]
Each of the six pairs is handled by one of the nested NU terms, regardless of exception location among its disjoint input blocks. Thus U is a genuine common near-unanimity operation, preserving every T(R) and every intersection of such relations on the same scope. The earlier linked 3-/4-WNU bounded-width proof still independently gives the sharper exact width-(2,3) algorithm.

Finite V8 truth checks independently tested all six unordered pairs and both choices of repeated bit, every exceptional position in K (3 positions), in \Phi (4 positions), in L (3 positions), and in U (36 positions). The checks used the actual two mixed-layer code of each tag and direct compositions, not an asserted output lookup. A stronger symbolic all-pair proof was given above. The replay checks are recorded separately below.

## 3. Exact bounded-arity presentation of explicit admissibility tables

For arbitrary finite tag relation T preserved by U of arity 36, membership is determined by its projections on subsets of at most 35 coordinates. This classical NU decomposition has a short direct proof. The statement is trivial for scope size at most 35. For a larger scope and a candidate tag word z whose small projections all occur in T, choose 36 distinct coordinates. For each chosen coordinate i, the projection of T with coordinate i omitted remains U-closed. By induction it contains the corresponding projection of z, since all its <=35 subprojections occur. Hence T contains an actual witness word z^(i) agreeing with z on all coordinates except possibly i. The coordinatewise U of these 36 words equals z and belongs to T. Empty relations are handled directly (including empty scope). This proves both containments.

Consequently, from any EXPLICIT original tag-admissibility table one can enumerate its <=35-coordinate projections to obtain a complete presentation with a fixed arity cap. For scope size a>=35 one may use only all 35-coordinate subsets, since their projections also constrain all smaller subsets. For smaller scope use the full table. This requires O(a^35) projection scopes and polynomial in the explicit tag table size for each, with absolute exponent. It can be useful for optimization algorithms with constants depending on maximum relation arity. It does not by itself give an oracle computing these projections without first constructing T(R); a small projection of T(R) still asks for extensions to admissible operations on all the hidden coordinates. In particular, the original 4^a brute tag enumeration remains a cost. For a=O(log N), the entire construction is polynomial in N.

## 4. Actual robust paid-factor policy from a small unknown comparator

Use an explicit finite Boolean factor bank with actual shared labels, and actual original row coverage and witness interpretation as in the parent theorem. For now suppose each original physical row is owned by at most one semantic factor being tracked; if there are already automatically exact rows they need not receive a semantic factor. For owner e let w_e be its number of distinct original physical rows. Ignore zero-owner-cost factors for a paid relaxation only if deleting them is legitimate under the original coverage and witness semantics; otherwise handle them by separate hard certification, not by an unsupported zero-weight robust constraint. Write W=sum_e w_e<=N for this disjoint owner bank. Hard semantic witness dependencies which cannot be removed must be represented in the original verified backfill; merely assigning them zero weight is not a substitute for verifying that. The following theorem applies to removable factors with this exact retained coverage, so paying a factor means no exactness requirement on its original owned rows.

Define the derived tag CSP with one relation T(R_e) per factor and positive integer weight w_e. Let P* be the minimum total weight of factors whose tag-admissibility constraints are violated by one tag assignment. This is an unknown structural comparator, equivalently the minimum whole-owner weight to delete so that a single globally shared variable-specific mixed tag exists. It is NOT the original Boolean optimum or original defect gap. For strong observed-fiber tests replace T(R_e) by the intersection across all its observed conditioned fibers, keeping ONE relation of weight w_e per actual factor rather than counting its many fibers many times. The same U preserves it.

For constant maximum arity r the possible derived relations form a finite language on the four-element tag domain, all with common NU U. Apply the primary theorem of Víctor Dalmau, Marcin Kozik, Andrei Krokhin, Konstantin Makarychev, Yury Makarychev, Jakub Opršal, *Robust algorithms with polynomial loss for near-unanimity CSPs*, https://arxiv.org/pdf/1607.04787 (v4), Theorem2(1). The theorem gives a randomized polynomial-time robust algorithm with expected violated normalized weight O(ε^{1/k}), k=6|D|^r+7, for a language with an NU and optimum violation at most ε; in the binary case the smaller exponent denominator 6|D|+7 suffices. The weighted CSP formulation is explicit in its SDP and preprocessing. We rely on this primary result and its fixed-language constants, not on a claimed exact weighted tag optimization algorithm. The theorem applies uniformly here for a fixed finite language of ALL relations of arity <=r on P which are preserved by U, a fixed finite language independent of the input despite being potentially huge. Empty relations with weight can equivalently be deterministically paid first; include that weight in the actual paid total and comparator.

For logarithmic arity original factors, use the exact projection reduction in Section 3 to ensure fixed r<=35. Let m_e be the number of projected relations used for factor e, at least one. Give each such projection weight w_e/m_e, encoded as an exact rational. Total projection weight is W. A comparator tag assignment violating only owners of weight P* has projection-constraint violation weight at most P*. Run the fixed-arity robust algorithm on these actual projected constraints, with ε=P*/W as the theoretical comparator ratio; the output need not be given this unknown optimum, as the primary SDP algorithm's thresholds use its own computed value (or choose the best verified output of a logarithmic list of guesses). Let V be the total weight of projections violated by the returned tags. The expected bound is
\[
\mathbb E V\le C_r W(P*/W)^{1/k}.
\]
The exact projection theorem guarantees that the original tag constraint fails iff some projected constraint fails. Each failing original factor therefore contributes at least w_e/m_e to V. With m_max=max_e m_e, the physical owner payment P_out for all factors whose actual mixed closure fails satisfies, deterministically on every output,
\[
P_{\rm out}\le m_{\max}V,\qquad
\mathbb E P_{\rm out}\le C_r m_{\max} W(P*/W)^{1/k}.
\]
No dependence on projection multiplicity in the direct constant-arity case m_e=1. In the logarithmic-arity case m_max is at most a fixed polynomial in log N. This is a real quantified but potentially weak loss: the exponent k can be enormous and the polylog factor can dominate unless the measured comparator ratio is sufficiently small. Do not call it a universal small error route.

After output, test EVERY original local mixed closure explicitly (or every actual observed fiber for the strong case); these checks determine the exact actual set of paid factors, not merely the projected score. For W=0 the paid comparison is vacuous and actual coverage must be checked separately. For P*=0 use the previous deterministic exact tag acquisition instead of invoking a robustness bound at zero. For positive P*, Markov's inequality gives at least probability 3/4 of payment <=4 times the expectation bound. Independent repetition and keeping the tag assignment with smallest exact measured physical payment amplifies this event. It cannot turn a syntactically failed closure into a retained factor.

If one only knows an overlap multiplicity bound, a safe variant is to minimize SUM w_e, w_e=|O_e| for actual owner sets O_e, and certify the true union P_out<=sum of the paid weights. The comparator in the theorem is then its SUM of owner loads P*_sum and W=sum weights, not its union. If each physical row occurs in at most B distinct factors then W<=BN and P*_sum<=B times comparator union, providing the explicit B-loss. Without such a bound one cannot identify the paid union objective with the weighted CSP objective. The earlier NAV exact owner-union accounting remains a separate stronger mechanism.

For a true native YES, if the remaining verified semantic factor tables can be realized with a consistent actual shared-label word and all retained owned original rows exact, the previous mixed solver returns such a backfillable assignment when supplied the acquired tags. It cannot fail to find a retained solution on YES because dropping constraints cannot remove the true target and the retained solving problem is in precisely the recognized mixed class. This claim uses completeness of the retained actual witness representation and independent private backfill, not merely necessary outer tables. In the strong separator case enumerate the complete legal target-covering phase bank as in the parent proof; one branch retains the target. The final original binary physical word has U_bad<=P_out, and legal trimming gives D<=2P_out+(N mod 3). Check the true final original row counts and actual legal weight. On a promised gap NO, no genuinely verified word below that gap can be returned. Failure to acquire low paid mass does not establish original NO without an additional class promise.

Thus the NU term yields a genuine polynomial LOSS robust recognition step even with completely unknown variable-specific tags. For fixed-arity, low comparator P*/N implies arbitrarily small actual paid fraction with a power-law bound. For logarithmic-arity use the explicit measured projection multiplicity loss. No generic theorem that P*/N tends to zero, or that it is small after affordable separator acquisition, is claimed.

## 5. Exact finite control

The tag codes and direct evaluation rule used in the finite control are:
A=0,O=3,M=2,X=1; on Boolean input sum 0 or 3 output that fixed extreme bit, on sum 1 output code&1, on sum 2 output (code>>1)&1. \Phi evaluates the two mixed input sums by superposition of these exact Boolean functions, then uses their values as the new code. F,G,H,K,L are precisely the displayed formulas. U is formed from 36 inputs by applying L on each 3-input block, then \Phi on each 4-output block, then K to the resulting 3 outputs. No assumption of a tag truth table beyond the four actual original Boolean operations enters the replay.

# Scope

The new operation-composition algebra is substantially stronger than generic bounded width recognition but does not make arbitrary original Boolean tables tractable, and robust tag loss is not the original energy loss without the actual owner retention and complete witness arguments. No universal NP⊆BPP or NP⊆QP implication follows.
