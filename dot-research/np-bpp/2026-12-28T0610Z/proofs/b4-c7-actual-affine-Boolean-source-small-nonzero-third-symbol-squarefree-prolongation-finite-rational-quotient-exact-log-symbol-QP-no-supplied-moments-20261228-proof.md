
# Direct rational affine Boolean solver from measured small nonzero third symbol: actual-bit squarefree prolongation and finite quotient, conditional log-rank QP without supplied moments

2026-12-28. B4 / C7 composition, root. Abstract exact source mathematics. This is a new extension of C7's prior quadratic Veronese deficiency≤1 / ZERO third-symbol solver and B4's actual supplied-moment squarefree leakage prolongation and finite quotient. The prior proofs are:

- `B2-actual-Boolean-affine-real-kernel-quadratic-Veronese-deficiency-one-zero-symbolic-third-prolongation-finite-rational-multiplication-algebra-deterministic-exact-solver-proof-20261228.md` (C7).
- `b4-Boolean-truncated-moment-squarefree-leakage-prolongation-bounded-observed-null-ideal-zero-set-finite-rational-multiplication-exact-realization-LP-log-kernel-QP-20261228-proof.md` (B4).

Both were independently checked before this composition. Classical Macaulay leading symbols, polynomial congruence reductions and finite quotient algebra techniques are acknowledged. The distinction here is a direct **actual affine Boolean input** (NO supplied PSD functional, no SDP acquisition) and a new sufficient quantitative parameter: the dimension s of the homogeneous THIRD symbol may be nonzero; if it is logarithmic in the explicit source input size, we obtain a deterministic quasipolynomial exact solver, even with a large quadratic deficiency r. The total exact Boolean solution count is bounded by 1+d+r+s2^s. This is a measured structural class, not a universal NP decision or a generic small-s guarantee.

## 1. Actual affine chart with actual free Boolean bits

Input rational A,b and target Ax=b, x∈{0,1}^n. Use exact rational elimination. If affine system inconsistent, true NO. Otherwise choose a pivot/free column set of the ORIGINAL actual x coordinates, obtaining
    x = a + N y,   y∈R^d,
where each free y_j is the corresponding original material bit x_{f_j}; rows a_(f_j)=0,N_(f_j)=e_j. This is a genuine actual-coordinate choice, not an arbitrary homogeneous kernel basis requiring later rescaling. Thus a Boolean solution requires y∈{0,1}^d, and all remaining affine coordinate readouts x_i(y)=a_i+n_i·y must also be Boolean. If d=0 check the unique rational word directly.

Work in the free Boolean ring R=Q[y]/(y_j²−y_j). Form the actual polynomials
    g_i(y)=(a_i+n_i·y)²−(a_i+n_i·y).
Let I be their generated ideal in R. Its simultaneous actual zero set S⊂{0,1}^d maps bijectively to original Boolean affine solutions. No moment law supplied. All y_j squares are already exact y_j, an important reason for the actual-bit coordinate choice.

C7 forms the full quadratic leading matrix of the normal squares (n_i·y)². Its rows include the diagonal directions y_j² because each free bit is an original actual coordinate with normal e_j. Eliminating diagonals using the actual Boolean identities gives the equivalent leading matrix on distinct unordered pairs j<l. Thus the quadratic deficiency r equals the number of remaining independent degree-two monomials after pivot reduction in the Boolean ring, precisely the C7 symbol dimension: rank_full=d+rank_squarefree, so d(d+1)/2−rank_full=binom(d,2)−rank_squarefree. We may compute it by the latter direct squarefree elimination.

Reduce all y_j y_l by Gaussian elimination, using the exact original g_i congruences mod I and carrying affine RHS:
    y_j y_l ≡ L_(jl)(y) + Σ_(a=1..r) α^a_(jl) z_a mod I,   (1)
where each z_a is a chosen free actual pair product, L affine rational. For j=l the exact relation y_j²=y_j gives zero z coefficients. The coefficient matrices α^a are symmetric, have zero diagonal, are independent by free-column normalization, and span the C7 stress symbol S2={T symmetric:n_i^T T n_i=0}. This follows equally from the full quadratic rank elimination or the squarefree coefficient equations; the free-normal e_j enforces every T_jj=0. Dependent RHS inconsistencies are not discarded logically: chosen pivot congruences remain valid modulo I; all original g_i and operator defects will be imposed in the final quotient. No consistency of arbitrary formal representatives assumed.

Let V_2 formal basis 1,y_1,...,y_d,z_1,...,z_r of dimension 1+d+r, with each basis element its specified polynomial representative. Multiplication by every y_j on 1 and the linear span of y_l is already set by (1) (and idempotence). The only unset first border products are y_j z_a.

## 2. Exact identification of measured third symbol with squarefree leakage tuples

Let W_0 be the formal r-dimensional top quadratic space spanned by the z_a. Put B_j:R^d→W_0 as top coefficients of multiplication y_j y_l in (1), i.e. B_j e_l=(α^a_(jl))_a. Unknown y_j z_a vectors are constrained by actual commutativity and idempotence applied to each linear representative y_l:
    y_i(y_j y_l) ≡ y_j(y_i y_l),
    y_i(y_i y_l) ≡ y_i y_l.
Substitute (1) on first products and reduce all lower products. Known terms are affine+quadratic vectors in V_2. In the coefficient homogeneous system on scalar functionals c_i∈W_0* the equations are exactly
    B_j* c_i = B_i* c_j,
    B_i* c_i=0.                                              (2)
These stars denote algebraic dual maps, with no presumed moment metric. Let Z_1 be their kernel and s=dim Z_1.

This is precisely C7's third homogeneous symbol (not an unrelated bound). Associate to the tuple (c_i) the tensor
    T_(jl i) = <c_i,B_j e_l> = Σ_a α^a_(jl) (c_i)_a.
For each fixed i the j,l slice lies in S2; coefficients unique because α^a independent. It is symmetric in j,l. The first equations of (2), tested against every e_l, enforce interchange i,j, and therefore full three-index symmetry. Conversely a fully symmetric tensor with each slice in S2 gives exactly these commutation equations. Its diagonal slice entries T_(jj i)=0 because S2 diagonal zero. By full symmetry all repeated-index entries vanish, including T_(il i), so the idempotence equations in (2) are redundant but valid. Thus Z_1 is exactly the C7 P-kernel (symmetry of all three indices with slices in S2) and is a space of squarefree symmetric tensors. It is obtained by a polynomial-size rational linear system in actual source d,r, not by guessing a target or a pseudoexpectation. If r=0 this kernel is zero.

C7's zero-third solver covers s=0; the present result extends it to measured nonzero but small s. For r≤1 C7 already proves s=0 by the rank-one stress obstruction. We do not duplicate or strengthen that separate fact; the new quantity is the dimension of the nonzero third-symbol kernel itself.

## 3. Intrinsic higher squarefree symbol and finite dimension bound

Set Z_0=W_0*, Z_1 as above, with coordinate lowering maps u_i^1:Z_1→Z_0. Recursively for q≥1 put
    Z_(q+1) = { (w_i)∈Z_q^d:
                 u_i^q w_i=0,
                 u_i^q w_j=u_j^q w_i for all i,j },
where u_i^(q+1) takes the i-th component. As in the B4 squarefree moment prolongation proof, the lowerings are jointly injective and satisfy typed square-zero and commutation at consecutive levels. Therefore contraction indices can be rearranged and any repeat gives zero.

Choose J of at most s actual free indices whose u_j^1 jointly injective on Z_1, greedily decreasing the common kernel dimension. This is always possible because all coordinate projections together are injective. If s=0 all higher spaces zero. For positive s, J remains jointly injective on every Z_q: if all J contractions of z vanish, apply any other contraction i and use their commutation; by induction its J contractions vanish only when that i contraction vanishes, so all coordinates zero.

Hence a vector of Z_q is determined by its contractions into Z_1 along distinct (q−1)-subsets of J (repeat zeros and commutation remove redundant orders). This proves
    dim Z_q ≤ s binom(|J|,q−1).
At q=|J|+1, contraction along all J enters Z_1 and has all its J projections zero by repeated-index identity, so is itself zero; hence Z_(|J|+1)=0. In particular
    Σ_(q≥1) dim Z_q ≤ s 2^s,       Z_(s+1)=0.                (3)
No assertion that initial symbols are usually small.

For the actual rational Boolean quotient A_alg=R/I, let A_d be degree≤d image, G_d=A_d/A_(d−1). Leading multiplication y_i induces a_i^d:G_d→G_(d+1), with square-zero and commuting typed identities, because y_i²=y_i lowers degree and y_i y_j=y_j y_i. Their images jointly span the next piece by degree, so dual simultaneous lowerings inject. Formal W_0 surjects onto G_2 by (1); if additional ideal dependencies reduce true G_2, only smaller dimension. Pulling back duals of G_3 via y_i W_0 and using the exact relations of §2 embeds G_3* into Z_1. Indeed any such dual annihilates lower terms, giving (2), and simultaneous pullback is injective by degree spanning. Inductively the actual next duals embed into Z_(d−2) through these same coordinate lowerings; the typed identities give the recursive equations exactly. Consequently G_(s+3)=0, and all later pieces vanish because multiplication by y_i of degree≤k polynomials spans the next filtration piece and a zero increment is terminal. Therefore
    dim A_alg≤1+d+r+Σ_(q≥1)dim Z_q≤1+d+r+s2^s.              (4)

As the Boolean ring is the algebra of all rational functions on {0,1}^d with point-indicator idempotents, R/I is Q^S: outside common zero set of g_i one generator has nonzero rational evaluation, times that point indicator/scalar gives the indicator in I. Thus (4) is also an actual solution-count bound
    |{x∈{0,1}^n : Ax=b}| ≤ 1+d+r+s2^s.                      (5)
Here d denotes free-coordinate count throughout the formula (the unrelated filtration-index d in the graded notation can equivalently be written j). No true solution needed for the proof; zero algebra if infeasible. This shows why small s permits exact solution and enumeration without a supplied moment law.

## 4. Effective finite rational multiplication and exact source solver

We describe the direct finite algorithm, with congruence and bit details. It is the operator form of C7's finite quotient plus the B4 border coefficient induction; it computes all solutions if desired. No unknown SDP, no LP for moment feasibility, as the input is now an ordinary affine constraint system.

Start with formal V=V_2 as in §1 and known coordinate matrices on 1 and the linear basis. First border: set unknown columns X_i z_a using the rational congruences of §2. Gaussian-eliminate the coefficient matrix, carrying RHS in formal V. Choose a complete independent pivot row set and free columns. Each free column is one actual product y_i z_a; introduce a new basis W_1 of exactly those actual product reps (degree3), size s. Solve pivot products as lower representatives plus free reps. All are valid congruences modulo I, since pivot equations are actual polynomial congruences. A dependent coefficient row with nonzero formal RHS may encode a lower congruence, but cannot invalidate any pivot reduction; we may defer all such residual checks to the final ideal quotient. No mistaken rejection from formal inconsistencies.

Induct: once current top layer W_q introduced with every multiplication known on lower layers, unknown columns y_i times W_q. For each rep w of the preceding layer W_(q−1), impose actual Boolean identities y_i² w=y_i w and y_i y_j w=y_j y_i w by substituting known first products. The leading coefficient maps A_i^(q−1):W_(q−1)→W_q are the known top components of multiplication. As the only unset products are y_i W_q, scalar homogeneous coefficient solutions are tuples of λ_i∈W_q* satisfying
    (A_i^(q−1))*λ_i=0,
    (A_j^(q−1))*λ_i=(A_i^(q−1))*λ_j.                         (6)
These are precisely the same recursive contractions.

For rigor of the *formal table*, not only its actual quotient: when free products are chosen, the map from the dual of new W_(q+1) to tuples (A_i^q)*ell identifies it with the ENTIRE homogeneous coefficient kernel. Free evaluations are arbitrary, pivot evaluations determined by exact homogeneous eliminated equations; conversely any homogeneous solution is its free evaluations plus the forced pivots. Thus the map is injective and onto that kernel. Starting from §2, this shows by induction W_q* is exactly Z_q and coordinate projections are these top-coefficient dual maps, irrespective of possible additional lower congruences in true I. Consequently (6) has free dimension exactly dim Z_(q+1). Add those free products as new reps, solve all pivots as actual congruences, repeat. Equation (3) guarantees terminal zero free-product count no later than level s+1. If r=0 the initial coordinate table already complete. If s=0 first border terminal, as in C7.

At completion, on rational formal V of dimension D=1+d+r+Σ dim Z_q, all coordinate multiplication matrices X_i defined, with for every rep p_v the actual congruence
    p_(X_i v) ≡ y_i p_v mod I.                               (7)
These matrices need not be idempotent/commute before quotient. Explicitly do the following.

Form generator vectors:
- (X_i²−X_i)v and (X_i X_j−X_j X_i)v for every formal basis vector v and every i,j;
- g_l(X)1 for each original actual coordinate idempotence polynomial g_l, evaluated in a fixed operator order;
- v−p_v(X)1 for each formal basis polynomial representative p_v (cyclic consistency, imposed explicitly).
Additional dependent-row residuals may be included but are not required. By (7) every generator vanishes under evaluation at every actual y∈S. Close their span J_* under multiplication by all X_i. This is a finite invariant subspace using ordinary exact rational linear algebra. Equation (7) means every vector of this closure still evaluates zero on S. If 1∈J_*, exact NO (any S word maps 1 to1). On the quotient V/J_* matrices are commuting idempotents, and every basis element is its recorded coordinate polynomial applied to unit, so unit cyclic.

Split the nonzero unit by X_i and I−X_i sequentially for i=1...d, keeping one nonzero component for YES or all nonzero components to enumerate. Distinct component labels are independent because each is in a different joint idempotent eigenspace; multiplying a linear dependence by the matching joint idempotent isolates it. At most D survive at each stage. Each final component has actual 0/1 free bits y. On its component, g_i(X)1=0 implies g_i(y)=0 since the corresponding vector nonzero. Thus original actual x=a+Ny is Boolean and satisfies Ax=b. Conversely every actual solution y∈S induces an evaluation functional annihilating J_*, sends 1 to1 and satisfies ev_y(X_i v)=y_i ev_y(v). Its joint component of the unit must be nonzero, so enumeration gives it. Thus exact solver, and positive enumeration if nonzero. No erroneous extra solution caused by formal representatives. Verify recovered actual bit word directly against original affine equations. For exact rational weighted objectives one may evaluate all ≤D exact solutions and choose optimal; scope ordinary Boolean affine source.

### Conservative complexity

Let B be encoded rational source bit size. Affine and quadratic coefficient elimination and explicit s computation are polynomial-size rational linear operations in B. D≤1+d+r+s2^s, with d≤n and r≤d(d−1)/2. Each border step matrices/rows/RHS have size poly(B,D) (unknowns d|W_q|, equations d²·previous layer size). Stored coefficient bit size L at one step grows conservatively by factor poly(B,D) from rational products/sums and determinant bounds for elimination; at most s+1 steps. Therefore coefficient bits and total arithmetic time ≤poly(B,D)^{O(s+1)}. Representative chains (a selected actual product of earlier layer) can be stored compactly; evaluating them at the coordinate operators uses at most previous-chain length≤s+2, not arbitrary dense high-degree expansion. All original g_i have degree2; initial reps degree≤2.

For invariant closure keep an independent queue of actual retained vectors rather than repeated long basis replacements (C7). For each new independent vector try all X_i products; at most D independent additions and dD trials beyond initial generators. Each retained vector has ancestry at most D products of the fixed coordinate matrices; their common denominator raised to power D and fixed matrix numerator bound control bits polynomial in stored table sizes. Exact rank tests, quotient projection and joint splitting likewise polynomial in D,B and table bit size. Thus fixed s gives deterministic polynomial bit/time in source B; s=O(log B) gives D≤poly(B) and time B^{O(log B)}, deterministic QP. We do not claim polynomial time for logarithmic s with this conservative bound. No assumption that general affine Boolean source has small s. E.g. unconstrained d-bit cube has r=binom(d,2), s=binom(d,3), so not within a fixed/log s class.

## 5. Growing actual proper positive source with large r and nonzero small s

A natural strict carrier uses missing-pair graphs. Let core d=2m+q labels (m≥2,q≥3). Partition them into two groups A,B of m each and a distinguished clique group C of q. Define missing-pair graph G to be disjoint union K_(m,m) on A,B and K_q on C. For every UNMISSING pair {i,j}, introduce a distinct auxiliary z_ij and one actual positive proper exact-one row (x_i,x_j,z_ij). Let R=binom(d,2)−(m²+binom(q,2)) be the logical row count. All logical labels have positive degree; rows are distinct and proper. The actual logical incidence graph connected: each distinguished label appears with every A/B label, and A/B core connected via these rows; every z attached to its own row.

The real affine parameterization is exactly y=x on the core, z_ij=1−y_i−y_j. These are actual independent free bits; choose Gaussian pivots on the auxiliary columns. In Boolean quotient, z_ij²−z_ij=2 y_i y_j for every UNMISSING pair, hence the only nontrivial ideal generators restrict those pair products to zero. All actual Boolean core words correspond exactly to cliques of G (including empty). No hidden target.

The C7 stress symbol is precisely symmetric matrices with zero diagonal and offdiagonal supported on the MISSING pairs. Thus
    r=m²+binom(q,2).
A symmetric third-symbol tensor has no repeated index and every pair in its triple must be missing (its slices lie in the pair stress space), so free scalars correspond EXACTLY to triangles of G. The K_(m,m) component contains none and cannot mix with C because no missing cross edges. Therefore
    s=binom(q,3),
and higher degree-h symbol spaces for h≥3 have dimension binom(q,h), one per clique h-tuple in C. To justify the latter directly from recursive equations: coefficients are fully symmetric and squarefree under coordinate projections, any nonzero coefficient must restrict on every pair to a missing pair (induction); conversely each allowed h-tuple tensor satisfies all such constraints. No other free coefficients. Hence finite table dimension exactly 1+d+r+Σ_(h≥3)binom(q,h)=2m+m²+2^q, the actual solution count.

For q=3 fixed, r=m²+3 grows quadratically, s=1 strictly NONZERO, source solver polynomial despite failure of the previous zero-third criterion. For growing q≈(log m)^(1/3) (choose at least3), s=O(log m) ≤O(log B), the maximum nonzero symbolic degree q grows, still measured QP by our theorem. This is a clean strict example beyond constant-order zero-Macaulay-degree restrictions and beyond zero-third. These are transparent solvable carriers, not evidence all hard sources have favorable s. In fact clique enumeration for these particular graphs also simple; the relevance is exact recognition of a new measured source algebra class.

### Actual positive proper cubic projection and blind parser on this carrier

The logical rows above are positive proper, but their variable degrees not all 3. Apply the audited 21× occurrence-cloud completion: repeat each logical row three times with fresh incidence copies of each variable. For a logical variable of degree d_v>0 there are 3d_v copies. Use two partitions into triples, consecutive and shifted cyclically by one. Each group of three clones receives two new private labels a,b and three positive rows (clone_i,a,b), one per clone. Distinct groups use fresh pairs, including when d_v=1 and the two groups' clone sets coincide. Every clone degree3 (one payload row, one row in each partition); each private material degree3. Total rows/materials N=21R (3R payload rows,9R clones,6R groups,12R private materials,18R cloud rows). Proper connected square cubic. Any exact-one word makes the three clone values in each group equal by subtracting its actual rows; the two partitions connect the copies of each logical variable. Conversely any Boolean logical word backfills each clone with its value and each group's private pair with (1−value,0). Every physical row exactly one. Count W=N/3 follows from sum of all actual degree3 rows. No high-girth claim; this construction has short local cloud cycles.

This projected chart is blind mechanically identifiable on the constructed carrier, without access to its logical labels. In the physical rows, the only repeated actual material pairs are the two private labels of a group, each appearing together in exactly three distinct rows. Payload rows use fresh occurrence clones; no other repeated pair because every cloud row contains one clone plus its private pair, and no pair repeated between distinct fresh private groups. In particular even identical clone sets at d_v=1 have disjoint private pairs. Find all multiplicity-three pairs; check each marked row contains exactly one such pair, and each pair's three rows have distinct heads and the pair labels occur only in those rows. Check unmarked payload rows contain only remaining clone labels, each clone occurs exactly once there and twice in marked rows. Form equality components of the three heads of every cloud group; collapse unmarked rows through these components, and merge identical resulting logical triples (the three copied payload rows) after checking proper distinct labels and multiplicity exactly three. This recovers actual logical exact-one system, up to relabeling. On these carriers all checks pass by construction. On any inventory passing the stated checks the logical projection and converse hold by the same equality and independent private-pair argument; otherwise no conclusion by this parser. Run the actual affine source solver on the recovered logical system; backfill a found exact word and verify all original physical rows. This is a verified projected affine chart, not a claim that the FULL raw physical affine kernel (including private pair splitting freedoms) has small r or s.

### Fixed exact finite controls

Companion replay is exact rational. It starts from the actual affine row matrix of the logical carrier (ordering unique auxiliary variables first, Gaussian then chooses actual nonpivot bits), derives all affine readouts, original Boolean polynomials, and squarefree quadratic table. It computes the actual third and higher border free dimensions, all coordinate matrices, defects/cyclic quotient, and actual eigenwords, independently exhaustively checking each declared small free cube against the Boolean constraints. This is only on the following fixed tiny analytic controls, no raw lifted stocks.

- m=2,q=3: logical n21,R14, actual free bits7, r7, third s1, border new dims [1,0], formal D16, closure0, all16 exact words, 224 original affine row checks, all128 free words exhausted only for independent verification. Physical analytic size N294, no raw run.
- m=3,q=4: logical n40,R30, actual free bits10, r15, third s4, new dims [4,1,0], D31, closure0, all31 exact words, 930 actual affine row checks, all1024 free words independently verified. Physical analytic N630.
- Pure rational affine negative control (not a positive ternary physical instance): start m=2,q=3 and add affine pin z_(01)=1/2 on the auxiliary of a represented pair within the first A group. Original affine row then gives x_0+x_1=1/2, so no Boolean word. Actual real chart remains consistent; elimination yields6 free actual bits, r5, third s1, dims [1,0], formal D13. The exact invariant quotient closure has dimension13, killing unit; no words, verified independently across all64 free assignments. This tests genuine lower-residual conflict and ideal closure, still nonzero third symbol. It is not a physical fixed-gap NO claim.

The arithmetic replay code builds explicit polynomials on small fixed free cubes only for these exact controls; the general algorithm and bit bound use sparse polynomial reps/product chains and do NOT enumerate 2^d as an intermediate table. Actual all-eigenword enumeration bound (5) is the only promised output enumeration scale.

## 6. Scope and significance

This is a deterministic exact decision/optimization algorithm on an actual rational affine Boolean input satisfying a mechanically verified log-third-symbol condition. It needs no exact moment acquisition, no supplied lower functional and no guessing a solution support. It extends C7's zero-third / low quadratic-deficiency finite quotient and uses the B4 squarefree contraction dimension mechanism for the growing future symbol. A natural carrier has arbitrarily large quadratic deficiency and strictly nonzero small third dimension, with actual proper cubic projection and blind short-girth parser. None of this proves arbitrary SAT, arbitrary native cubic or logarithmic-girth fixed-gap B2 satisfies the parameter bound. The unresolved step is acquiring favorable affine/source charts or proving small measured third symbol after other safe reductions for a broad hard class. No unconditional NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP claim.
