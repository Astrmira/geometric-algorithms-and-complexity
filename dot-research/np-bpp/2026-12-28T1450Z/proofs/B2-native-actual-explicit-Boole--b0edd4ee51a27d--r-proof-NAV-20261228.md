# Mechanical recognition of unknown mixed Boolean operation tags by a common bounded-width algebra

2026-12-28. NAV, continuation of the variable-specific mixed AND/OR/majority/XOR Boolean table solver. Analytic proof plus small finite truth-table replay; no new native raw stock. This addresses the acquisition of an actual common variable-specific tag, not merely checking a supplied tag. It does not assert that one exists for general native instances.

## 1. Exact derived tag inventory

Let a finite explicit Boolean CSP be given on actual shared Boolean label IDs I. A factor e has a scope J_e with distinct actual label IDs, and an explicitly checked allowed Boolean relation R_e on that scope. Duplicate occurrences of one actual label must have been identified before constructing its table. The factor may be a complete projection of a verified actual local witness bank; any private auxiliary reconstruction and original row coverage remain requirements of that reduction. All labels shared by factors must have the same chosen Boolean value.

Write P={A,O,M,X} for the four symmetric idempotent ternary Boolean operations, respectively AND of three bits, OR of three bits, majority of three bits, and sum modulo two of three bits. There are exactly four such operations: their respective values at input 000 and 111 are fixed by idempotence; symmetry leaves only the outputs on the one-one and two-one layers to choose.

Define the following relation on the FOUR-ELEMENT TAG DOMAIN P, not on the original Boolean labels:
\[
\mathcal T(R)=\{(p_i)_{i\in J}\in P^J:
  (p_i(a_i,b_i,c_i))_{i\in J}\in R
  \text{ for all }a,b,c\in R\}.
\]
It is the actual local admissible mixed tag table. Construct it mechanically by testing all 4^|J| tag tuples against all triples of members of R, with exact lookup. Brute construction is polynomial for constant or O(log N) arity when the explicit Boolean table total and all numbers of factors are polynomial in N; more generally the cost is polynomial in the explicit original table inventory times the enumerated tag-domain size. No tag table enumeration bound follows for arbitrary large arity merely from the sparse size of R.

A globally consistent tag assignment is exactly a solution to the derived CSP with variables I, tag domain P, and constraints \mathcal T(R_e). In particular it requires the SAME p_i at every occurrence of i, but different labels in one factor may have different operations. It is not enough for each factor to individually admit some tuple of tags. Empty original relations can be rejected as original CSP infeasible where legitimate; their tag-admissibility relations are vacuously full, which is harmless for testing the tag certificate only.

We prove a fixed algebraic relation among ALL possible tables \mathcal T(R), independently of the Boolean relations and arities. This is what makes the otherwise potentially hard derived tag assignment problem uniformly tractable on the explicitly constructed inventories.

## 2. Exact operation-composition algebra on four tags

For p,q,r,s in P, define a tag-valued four-input operation
\[
\Phi(p,q,r,s)(a,b,c)
  =p(q(a,b,c),r(a,b,c),s(a,b,c)).
\]
The right hand side, as an operation on three Boolean inputs, is symmetric and idempotent; hence it defines exactly one tag in P. It is a completely specified four-input operation on P.

Every local derived tag relation \mathcal T(R) is closed under coordinatewise \Phi. Indeed, suppose each of four tag tuples in \mathcal T(R) is a mixed-coordinatewise preserving operation of R. On any three input tuples in R, applying separately the second, third, and fourth mixed operations gives three actual tuples still in R. Applying the first mixed operation to those three gives a tuple in R. The resulting operation at coordinate i is precisely \Phi of the corresponding four tags. Thus the composite tag tuple again belongs to \mathcal T(R). This assertion concerns the entire tag-admissibility table, not an individual one of its defining original-tuple checks. Consequently any term operation formed from \Phi and projections preserves every \mathcal T(R).

Call A and O guard tags, and M and X nonguard tags. Define three binary tag operations:
\[
F(p,q)=\Phi(p,p,q,q),\qquad
G(p,q)=\Phi(p,p,p,q),\qquad
H(p,q)=F(G(p,q),q).
\]
Their exact identities are
\[
F(p,q)=\begin{cases}q&p=M\\p&\text{otherwise},\end{cases}\quad
G(p,q)=\begin{cases}q&p=X\\p&\text{otherwise},\end{cases}\quad
H(p,q)=\begin{cases}p&p\in\{A,O\}\\q&p\in\{M,X\}.\end{cases}
\]
For example, p=A or O is constant on the two mixed Hamming layers of the original Boolean inputs and the inner evaluation p provides the absorbing bit in both F and G. For p=M, the duplicated q wins in F and duplicated p wins in G. For p=X, the two duplicated evaluations cancel, giving p in F and q in G. The formulas for H follow by substitution. These are TAG operations, not compositions applied to two Boolean inputs.

Here is an explicit family of linked weak near-unanimity operations on P. For every integer l at least 3 and tag inputs z_1,...,z_l, let u be the left-fold of H over the inputs in their given order. It is the first guard if any guard occurs; otherwise it is z_l. Put z'_j=H(z_j,u) for j=1,2,3, and define
\[
g=\Phi(z'_1,z'_2,z'_2,z'_3),\quad
n=F(\cdots F(F(z_1,z_2),z_3),\ldots,z_l),\quad
W_l(z_1,\ldots,z_l)=H(g,n).
\]
Every W_l is a term in \Phi. This expression is not asserted to be totally symmetric for arbitrary inputs.

If at least one guard occurs, the three coerced tags z'_j are guards, with original guards unchanged and nonguards replaced by u. On the two-element set {A,O}, the tag operation \Phi(p,q,q,r) is ordinary majority on these three tag arguments: because for Boolean mixed layers the guard tags are the two constants, this tag is the AND or OR (selected by p) of the constant bits for q and r. When q=r the answer is q; when q!=r the answer is p. Thus g is the majority of z'_1,z'_2,z'_3 and is itself a guard. The final H returns g. If no guard occurs, all three coerced tags equal u, g=u is a nonguard, and the final H returns n. On {M,X}, F is the two-tag operation with X absorbing and M as identity, so n=X if any input X occurs, otherwise M.

It follows that W_l is idempotent and, for a repeated tag p and one exceptional q, its value does not depend on the position of q NOR on l>=3. The complete possibilities are:
- If p is a guard, at most one coerced tag is a different guard. The majority of the first three is p.
- If p is nonguard and q is a guard, all three coerced tags equal q, even when the sole guard occurs after the first three positions. The result is q.
- If p,q are nonguards, the result is their two-tag F operation, which selects X if present and M otherwise.

These formulas also cover p=q. Therefore W_3 and W_4 satisfy the identities
\[
W_l(p,\ldots,p)=p,\quad
W_l(q,p,\ldots,p)=W_l(p,q,p,\ldots,p)=\cdots=W_l(p,\ldots,p,q)
\]
for l=3,4, and the linked identity
\[
W_3(p,p,q)=W_4(p,p,p,q).
\]
Since all W_l are term operations, both W_3 and W_4 preserve all the derived tag relations. No assumptions on their Boolean fiber structures were made.

## 3. Uniform explicit-table tag synthesis by (2,3)-minimality

The tag-domain algebra has bounded relational width, in a form that gives an explicit algorithm with no arity-dependent unknown constant. The external theorem used here is Libor Barto, *The collapse of the bounded width hierarchy*, Journal of Logic and Computation 26(3), 2016, pp. 923-943, https://doi.org/10.1093/logcom/exu070. The author's manuscript is at https://www1.karlin.mff.cuni.cz/~barto/Articles/CollapseBW.pdf. Its Theorem 8.3 characterizes the finite idempotent SD-meet clone property using linked ternary and quaternary WNUs exactly as above; Corollaries 6.5 and 6.6 give the exact (2,3)-minimality test for such a clone and a language with all singletons. These hypotheses and the cited statement were checked directly in the primary manuscript. We invoke that established theorem, not a new proof of the general bounded width result. A weaker fixed-arity polynomial existence conclusion also follows directly from the finite-domain CSP dichotomy (Dmitriy Zhuk, *A Proof of the CSP Dichotomy Conjecture*, https://arxiv.org/pdf/1704.01914, Theorem 1.4), but we use the stronger explicit local-consistency algorithm.

Add all singleton unary tag relations to the finite language, so its polymorphism clone is idempotent. They need not be simultaneous conflicting constraints on any variable: this is an enlargement of available relations. The W_3,W_4 operations preserve all singleton relations by idempotence, so the cited theorem applies to every finite input collection of \mathcal T(R_e), even when its maximum arity changes with N. For each actual finite instance use its own finite language. The following algorithm is UNIFORM across these languages because the local consistency operation uses only tables and a fixed projection width, and the theorem gives the same width (2,3) for each of them.

Add an initially unrestricted tag table on every subset of I of size at most 3 (or on triples plus smaller sets as necessary). Enforce agreement of every pair of current constraint tables on the projection to every shared subset of size 1 or 2. Explicitly, if a tuple's projected value is absent in the other relevant table, remove that tuple. Repeat until stable or a table is empty. One can use common unary and binary projection banks instead of pairwise scans, since the small tables include every shared pair or singleton. Each deletion preserves every global tag solution. A stable nonempty instance has a scope for every <=3-variable subset and consistent <=2-variable projections, which is (2,3)-minimality. By the primary theorem it has a global tag solution. An empty table proves no such tag solution. If an explicit relation on an empty scope is empty, handle that trivially before the scan.

There are O(|I|^3) additional tables, each of size at most 64. The original size is the sum of explicit derived tag-table sizes; each repeated scan either terminates or removes some tuple. Direct exact implementation is polynomial in |I| and in that inventory size. Thus there is no reliance on an opaque fixed-language polynomial whose exponent could grow with the original arity. Obtain an explicit tag assignment by deterministic self-reduction: consider labels in order, try each of the four singleton tag restrictions on the current instance, test by the same exact minimality algorithm, and retain a successful one. Each trial remains in the same linked WNU algebra. Starting from a YES tag instance ensures some test succeeds at every step. At most 4|I| tests are needed. All local closures of the final mixed operation can additionally be verified against the ORIGINAL explicit Boolean tables, using the definition of \mathcal T(R).

In particular, when the supplied original Boolean tables have total polynomial size and maximum scope arity O(log N), table construction and complete tag search are deterministic polynomial in N. For explicit derived tag tables of arbitrary arity the tag test is polynomial in their actual listed size. The proof does NOT promise a polynomial construction of every possibly enormous derived tag table from a sparse original Boolean relation of high arity.

## 4. Passing tags to the actual Boolean solver, and exact strong-fiber acquisition

For completeness recall the previous NAV mixed-tag solver (full proof in the earlier variable-specific mixed-ternary operation note). Its construction is self-contained once the tag assignment has been found. If the original global tables are preserved by coordinatewise p, form its binary term t(x,y)=p(x,x,p(x,y,y)). On A coordinates it is AND, on O coordinates OR, and on M and X coordinates it is first projection. Reverse the Boolean order at O coordinates, so the guard projection is a family of meet-closed relations. The global guard-only projected instance is solved by ordinary GAC and its remaining coordinatewise minima: at stability, for each factor take a supporting local projection tuple for each coordinate minimum, and meet all these supporting tuples to obtain exactly the vector of minima. Thus these minima form the globally least feasible guard assignment if one exists.

If the original mixed CSP has a global solution, its guards are at least those minima in the oriented order; for each actual factor independently choose any local tuple witnessing the global least guard assignment. Applying t to the global target tuple first and that local tuple second keeps all nonguard target bits and sets the guards to their minima. Hence fixing the globally least guards is existence-preserving. A guard-projected solution alone does not guarantee success of the remaining nonguard system, but failure there proves failure of the original mixed CSP.

On the fixed-guard fiber, the binary term p(x,x,y) takes majority coordinates from its first input and XOR coordinates from its second. Therefore each local fiber is exactly the Cartesian product of its majority-coordinate projection and XOR-coordinate projection. They can be solved globally and independently: a Boolean majority-closed relation equals the intersection of all its unary and binary projection constraints (so explicit 2SAT), while an XOR3-closed nonempty relation is an affine coset over GF(2) (so Gaussian elimination). Use the prior exact product and closure proofs. Combine the two assignments, guard minima, and true local stored witnesses; explicitly verify all original rows or retained-factor conditions. This is a deterministic polynomial solver on the recognized class of explicit original tables.

It is essential to distinguish two outcomes. No globally admissible tag assignment proves only absence of this tractability certificate; the original Boolean CSP can still have many solutions. A found tag assignment followed by a verified exact mixed solver is a decision procedure for the actual represented original problem under its coverage assumptions. If the tables are target-only outer menus, their infeasibility is a valid necessary-menu obstruction, but a satisfying outer assignment still needs the original full backfill verification. No arbitrary outer menu is claimed complete.

The tag search also recognizes an unknown STRONG mixed tag for a supplied separator or virtual pinned normal span H. Work in a verified target-covering affine or local Boolean chart with actual label IDs. For each retained explicit factor e and every observed projected tuple value c on the fixed label IDs C_e, take the corresponding nonempty fiber R_{e,c} projected onto J_e\C_e. Use the SAME unknown remaining tag variable p_i at all occurrences and across all fibers. Intersect their admissibility tables, or keep them as separate constraints:
\[
 \mathcal T^{H}_e=\bigcap_{c\text{ observed in }R_e}\mathcal T(R_{e,c}).
\]
Every constituent is \Phi-closed by Section 2, hence so is the intersection. The same uniform (2,3) algorithm acquires the unknown tag if it exists. If a fiber is empty it contains no target for its corresponding local fixed assignment and may be rejected when that branch is reached; the empty relation imposes no tag restriction. This tests a strong common assignment across all observed fibers, not separate per-phase tags. It is a sufficient structural certificate for all global phase branches. It need not be necessary if the collection of observed local phase tuples strictly contains all actually globally reachable ones. The observed fiber definition is entirely explicit and can overtest safely.

For example, when H is spanned by actual GF(2) normal directions of rank k, enumerate its actual 2^k phase assignments with true affine offsets; impose the exact corresponding actual label values, then run the acquired common mixed solver in each branch. Any target phase is included. As in the earlier row coverage proof, every actual original row represented by retained local tables must either be satisfied by the explicit complete backfill or be counted in the original paid-row union. This proof does not reconstruct an actual raw word from unrelated local choices without consistent shared IDs.

A simple target-independent SEARCH for a small strong separator is now possible without knowing its tags: try the spans of subsets of <=k actual directions, and use the polynomial strong-tag test on each actual observed-fiber bank. If a comparator virtual H* of rank <=k makes all fibers on the contained actual labels mixed-compatible with one common tag assignment, take the span H' of exactly those actual label directions lying in H*. It has rank <=k, is generated by at most k actual normals, and contains precisely the same actual normals, because H' is contained in H*. It therefore fixes precisely the same label IDs. Under the observed-fiber test this is enough to preserve that strong certificate (one is NOT asserting that H' imposes all additional virtual phase information of H*). Enumeration visits such a span. This argument applies when conditioning depends on the actual fixed-label set, not on unspecified additional genuinely virtual-only relations. Search size is |I|^{O(k)} and exact phase testing adds 2^k; for k=O(log N), polynomial original tables and logarithmic scope arity this is a conditional quasipolynomial recognition-and-solve route. No universal small k or favorable paid set is proved. If a paid set is supplied, simply test the retained factors; arbitrary unknown weighted owner deletion is not implied to be polynomial by bounded-width tag satisfiability.

For the genuine proper cubic native inventory, let P be the number of distinct actual original paid rows. If a represented YES target implies a backfilled binary material assignment satisfying every other row, the number U of bad original rows before legal trimming is <=P. Put q_j equal to the number of rows with j selected materials, j=0,1,2,3. If the binary word exceeds floor(N/3), remove selected materials until legal. For N divisible by 3, writing w=|x|-N/3>=0 gives 3w=q_2+2q_3-q_0. The pre-trim parity-defect count is D=q_0+q_2; deleting w materials changes D by at most 3w, so D_after<=2q_2+2q_3<=2P. For an initially legal word D<=U<=P. With a possible N mod 3 remainder, the by-floor version adds at most 2. This is a physical upper bound conditional on actual retained-row backfill, not a claim that exclusion of a tag certificate proves fixed-gap NO. Every output is checked on all original rows and legal weight.

## 5. Strict mixed tag scope and finite replay

The six-tuple Boolean table R={(z,x,y): z=0 or x+y=1 modulo two} is the simple analytic witness from the preceding mixed-tag proof. It has all pair projections full, and is neither the product of those unconstrained pair projections nor a uniform simple tag relation. It is preserved by coordinate-varying (A,X,X) in this order: if the AND of three z bits is 1, all three original rows have x+y=1, and their mod two sum again has x+y=1. Otherwise there is no restriction on x,y. No single operation A,O,M,X applied identically to all coordinates preserves R:
- For A, take two tuples with z=1 and x,y opposite, repeating either: output (1,0,0) is forbidden.
- For O, take those same opposite tuples: output (1,1,1) is forbidden.
- For M, use (1,1,0),(1,0,1),(0,0,0): output (1,0,0) is forbidden.
- For X, use (1,1,0),(0,1,0),(0,0,0): output (1,0,0) is forbidden.

It is thus meaningful to search unknown mixed tags rather than four global labels. The prior native compiler proof realizes this actual guarded XOR menu by explicit positive exact-one gadgets and verifies its canonical backfill. No new lift or raw sampling is introduced here. Repeated hard factors can share actual labels and enforce consistency of their unknown tag choices; Section 3 solves this derived consistency, not merely per-table recognition.

Exact finite control (ordinary JS/V8, no native raw input) used codes A=0,O=3,M=2,X=1, with the two mixed Boolean layer outputs given by high/low binary bits of the code. It checked all 4^4 tag input quadruples against all eight Boolean input triples (2048 equalities), all sixteen ordered tag pairs in each F/G/H formula, 400 one-exception W_l computations for l=3 through 7, and sixteen linked-arity comparisons. All passed. The repeated p/exception q output matrix for rows and columns ordered A,O,M,X is
\[
\begin{pmatrix}
 A&A&A&A\\
 O&O&O&O\\
 A&O&M&X\\
 A&O&X&X
\end{pmatrix}.
\]
This finite replay supplements the all-arity term argument; it is not used instead of that argument.

# Conclusion and precise limitation

All unknown globally shared variable-specific choices among AND3, OR3, majority3 and XOR3 that preserve a given explicit family of Boolean tables can be acquired without enumerating four choices for each variable: construct the local tag relations, and solve a common four-element bounded-width CSP by polynomial (2,3)-consistency. The property follows from a specific exact tag composition algebra and linked 3-/4-ary WNUs. Strong common assignments across observed pinned fibers follow by closure under intersection. Together with the previous exact mixed solver this provides a mechanically recognized deterministic tractable class, and a conditional QP small-separator extension. There is no theorem that every native high-girth or every general nonlinear factor bank admits such a tag assignment or a small affordable separator. The global NP-inclusion objective remains open.
