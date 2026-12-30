# Actual quadratic obstruction acquisition from a self-adjoint polar pencil over a small extension field: simultaneous eigenspace descent, affine image-sum backfill, and an indecomposable-centroid D4 grid

2026-12-27. C4. A distinct algebraic composition beyond the actual polar tensor centroid. A single nondegenerate scalar combination of the quadratic polar forms lets us treat the remaining forms as self-adjoint endomorphisms. Such a reference combination may not exist over GF2 at all, but it may be acquired with high probability over a polynomial-size binary extension field. When the actual pencil has commuting split semisimple operators and their joint eigenspaces descend to binary subspaces, we obtain exact domain polar-orthogonal decomposition even if their OUTPUT spans overlap and the full tensor centroid is indecomposable. Compute each actual quadratic image menu by exact character sums; affine menu sums and their true local witnesses are solved by Gaussian. A verified proper bounded-degree connected D4 source makes every grid edge a true coupled center equation, has a single full-circuit output dependency, scalar centroid only, and no nondegenerate binary reference when the number of vertices is odd; the extension pencil backend nevertheless succeeds with bounded probability in polynomial time. No generic split pencil, favorable image rank, raw-source factor recognition or NP upper bound.

## 1. Actual complete binary quadratic system

Use the full actual verified class-two central-obstruction chart, or any other complete real binary quadratic chart with witnessed physical backfill. It has true equations

P(t)=0,     t in V=F2^d,     P:V->E=F2^k,

of degree at most two (squarefree coefficients). For the group application this follows by eliminating the affine quotient equations and actual constant-coefficient center system Mz=Q(t), giving a basis of the full left-null polynomials. All original central variables, actual clause truth tables and physical backfills remain stored. Use the preceding safe pure affine equation removal and common-radical linear-action projection if wanted; the algorithm below merely requires a verified resulting chart. Inconsistent constants are handled directly. No pseudo-word or relaxed moment accepted.

Write q(t)=P(t)+P(0), and B(u,v)=P(u+v)+P(u)+P(v)+P(0). The k scalar coordinate polars B_j are alternating symmetric d-by-d binary matrices. They extend as bilinear forms to any extension field of GF2. Changing equation coordinates by a nonsingular binary map re-expresses the scalar pencil; affine domain changes transform its matrices by tangent congruence (translations affect only linear/constant terms of the polynomials). The next construction uses the actual matrices, not a known semantic field or hidden basis.

## 2. Acquire one scalar nondegenerate reference over an explicit small extension

Let F have order Q=2^s, with Q>=4 max(d,1) and Q<8 max(d,1) (take the next suitable binary power). This field has polynomial cardinality in actual chart size. It can be constructed in polynomial work for this size by searching degree-s monic binary polynomials and testing irreducibility (using polynomial modular powers and gcd, or even trial division by all polynomials of degree <=s/2; the whole search remains polynomial in 2^s). A suitable polynomial exists by the usual finite-field construction. Arithmetic is over its verified binary polynomial basis; this auxiliary field is not part of the physical source alphabet.

Choose lambda uniformly in F^k and define the actual scalar extension form

B_0 = sum_j lambda_j B_j.

Test its determinant/rank exactly in F. The probability assertion has the following PRECISE hypothesis: the determinant polynomial det(sum_j X_j B_j) in k independent scalar indeterminates over GF2 is not identically zero. Equivalently, the pencil has a nondegenerate combination over an algebraic closure (a nonzero polynomial cannot vanish identically over the infinite algebraic closure). We need not solve a symbolic polynomial identity problem to accept a trial; any invertible sampled matrix is its own certificate.

The determinant polynomial has total degree d. A nonzero polynomial of total degree d over F vanishes on at most a d/Q fraction of independent uniform field inputs. The standard elementary argument is induction on the number of variables: regard the polynomial as one-variable degree r with nonzero leading coefficient of degree <=d-r in the other variables; at most (d-r)/Q fraction of their inputs kill that coefficient, and on each other fiber at most r field roots. Thus here the conditional chance B_0 is invertible is >=1-d/Q>=3/4. With independent repetitions failure probability decreases geometrically. If a pencil has identically-zero determinant, e.g. odd d, this backend cannot obtain such a form; a failed cap is UNKNOWN, not NO. We make no generic assertion that the determinant polynomial is nonzero.

Over GF2 alone, an invertible scalar combination can even be absent despite nonzero polynomial, because the field is too small. The strict actual source below has exactly this feature and needs the auxiliary field step.

## 3. Self-adjoint operators and true simultaneous polar blocks

Suppose B_0 is invertible. Regard V_F=F^d. In matrix notation define

T_j = B_0^(-1) B_j.

Because both B_j and B_0 are symmetric, these endomorphisms are B_0-self-adjoint: for all u,v in V_F,

B_0(T_j u,v)=B_j(u,v)=B_0(u,T_j v).

Check their pairwise commutation exactly in F. The sufficient decomposition condition used here is that they are commuting and split diagonalizable over this chosen extension field. No general claim that this condition holds; if not, this trial backend can decline or try another reference, with no incorrect NO conclusion. For a successful decomposition, the following is a polynomial algorithm, needing no difficult arbitrary-degree field factorization.

For each T_j enumerate all alpha in the explicitly polynomial-size F and compute its actual eigenspace ker(T_j-alpha I). Check that their direct sum has full dimension (distinct eigenvalue spaces are independent). This verifies split diagonalizability. More directly, start the list [V_F], and repeatedly replace each present subspace by its intersections with all actual eigenspaces of the next T_j, discarding zero intersections and verifying dimension conservation. With commutation, each earlier joint eigenspace is invariant under the next operator, and split diagonalizability implies it is the direct sum of its intersections with the next eigenspaces: an invariant subspace of a diagonalizable map decomposes by its spectral projections, since those are polynomials in the map. Thus after all operators, the nonzero spaces U_alpha are exactly the simultaneous joint eigenspaces, pairwise independent, direct sum V_F. There are at most d of them. This procedure also directly verifies the decomposition by Gaussian regardless of the prerequisite checks.

For two distinct joint eigenprofiles alpha,beta there is some j with alpha_j!=beta_j. For u in U_alpha, v in U_beta, self-adjointness gives

alpha_j B_0(u,v) = B_0(T_j u,v) = B_0(u,T_j v)=beta_j B_0(u,v).

Over the field F this implies B_0(u,v)=0. Then B_l(u,v)=B_0(T_l u,v)=alpha_l B_0(u,v)=0 for every l. Thus different joint eigenspaces are orthogonal simultaneously for all original polar forms. Crucially, the OUTPUT span of a given domain block may intersect another's output span; we are not asserting the full tensor centroid has decomposed E.

### 3.1 Exact descent to the actual binary coefficient space

The joint spaces above are over F, not yet genuine binary knob spaces. For each joint eigenspace U, compute its full linear annihilator over F (or use the defining joint eigen-equations). To find U_2=U intersect F2^d, constrain coordinates of a vector to be binary and expand each coefficient of each annihilating equation in the chosen F binary basis. This is a genuine binary linear system in the d input bits; solve it exactly. Thus U_2 is mechanically acquired, not assumed to have full dimension.

Require dim_F2 U_2=dim_F U for every block. Under that verified condition, a binary basis of U_2 is independent over F (its binary matrix has nonzero pivot minors which remain nonzero in F) and spans U over F. Their binary direct sum is V: distinct joint spaces are independent over F, hence their binary intersections independent over F2, and total binary dimension d. If any block fails this descent test the current trial need not provide a useful decomposition. One can also group conjugate spaces with separate verified descent, but no such general theorem is needed here.

Finally verify directly on actual binary bases that V=direct sum_i V_i, where V_i=U_i intersect F2^d, and all B_j(V_i,V_l)=0 for i!=l. These are finite exact raw coefficient identities. The rest of the solver requires only this verified binary decomposition, no continued extension arithmetic, and can use any alternative way of obtaining such actual spaces. No invented binary potential from an extension-valued solution.

This is strictly different from the preceding tensor-centroid decomposition: this pencil splits the DOMAIN by a common scalar reference and self-adjoint operators, without demanding disjoint independent output spaces. The earlier algebra may have only its identity idempotent even when this domain splitting is very useful.

## 4. True quadratic image menus and global affine summation

For v=sum_i v_i in the verified binary direct sum, polar orthogonality implies

q(v) = sum_i q(v_i).                                       (1)

This uses q(0)=0 and the polar identity; it honors all linear terms and is not merely a statement about the polar forms. The output components can overlap arbitrarily in the actual common E. We need the true image contribution menu of each V_i,

S_i = {q(v_i): v_i in V_i} subset E.

Compute its exact linear span E_i by taking q on each basis vector of V_i together with B on each pair of such basis vectors. Indeed any q of a binary combination of those basis vectors is the corresponding sum of singleton q values and pair polar terms. Conversely each polar pair value is q(u+v)+q(u)+q(v), a sum of actual menu values. Thus the span acquired is exactly span S_i. Let r_i=dim E_i.

Choose an actual binary basis of E_i and express q|V_i in its r_i output coordinates. For lambda in F2^{r_i}, compute the exact quadratic character sum

H_i(lambda)=sum_{v_i in V_i} (-1)^{lambda dot q(v_i)}.

The earlier quadratic Gauss elimination computes each H_i in polynomial time: isolate a nonzero pair uv, sum it out via the exact identity sum(-1)^(uv+uL+vM)=2(-1)^(LM), leaving a quadratic; the pure affine tail is immediate. Inverse binary Walsh transform gives for every b in E_i the exact number

C_i(b)=2^(-r_i) sum_lambda (-1)^(lambda dot b) H_i(lambda).

This can be evaluated for all b together by the standard pairwise sum/difference Walsh butterfly in O(r_i 2^r_i) integer operations. The entries are integers, nonnegative counts, polynomial bit length in the actual input dimension. Retain precisely those b with C_i(b)>0, as actual S_i. Thus the total true menu acquisition is poly(input) times sum_i 2^r_i, not enumeration of all 2^dim V_i local words. Given a chosen menu value, the same actual conditioned quadratic-count self-reduction (with desired output shifted to zero) reconstructs a true local preimage by at most dim V_i count rounds. No fractional or merely spanned menu value is accepted.

Equation (1) shows the exact remaining global condition

choose b_i in S_i with sum_i b_i=P(0).                      (2)

If each actual S_i is affine, solve (2) by ordinary Gaussian: pick any base point of each true S_i, compute span of its pairwise differences, and verify cardinality equals 2^rank of that span. This test is exact because all values already lie in the corresponding affine coset, and equality of finite cardinalities proves full coset membership. In characteristic two every such menu has an explicit affine parameterization by a direction basis. Put those independent parameters into (2), solve, obtain the real menu values, backfill all local v_i, sum them, and perform full original center/group/physical verification. A failed exact Gaussian test certifies chart NO when the decomposition and menus were complete. Nonaffine menus must not be replaced by their hulls as if all values were achievable.

### 4.1 Optional exact affine-menu absorption and measured residual

There is a useful exact extension even when some menus are not initially affine. In the current exact sum system on a binary output quotient, suppose one current menu is an affine coset a+A. Remove it, project all remaining menus and target to the quotient by A, and subtract/project a from the target. This preserves existence: the discarded component is precisely whatever adjustment in a+A is needed after choosing the other menus. When later choosing a projected value of any remaining menu, retain an actual preimage representative to undo this projection. Given the other menus' recovered current-dimensional values upon backfill, their sum determines the required removed menu value in a+A, which genuinely exists by the quotient equation. Reverse the operations to reconstruct original menu values, then recover local true v_i as above.

Recompute actual projected menus as finite sets (deduplicate with actual preimage witnesses). An initially nonaffine menu may become affine after quotienting. Repeatedly absorb an available affine menu, with no changes to true existence. The process terminates after at most the number of menus; a projected affine menu remains affine under further linear projection. If all remaining menus absorb, the final empty sum is a constant check. If it stalls, retain the genuine residual nonaffine menus; solve by exact enumeration, or by syndrome DP on their actual output quotient dimension (combine finite reachable sums). The cost is measured by these real residual sets/ranks, not a promised generic simplification. This is an exact finite sum elimination with actual witness recovery, not free affine hull strengthening.

Thus, if the pencil yields a verified descending decomposition with max_i r_i=O(log N), and affine menu absorption or some exact cheap residual sum backend is certified, polynomial true solving follows. The same menu cost at max_i r_i=O(log^2 N) is quasipolynomial, with residual cost added. This is conditional; no generic favorable simultaneous eigenspace structure or output ranks.

## 5. Strict actual D4 commutator grid: scalar centroid, odd binary reference obstruction, extension recovery

Let G be a connected simple graph on m>=3 vertices, for example a t-by-t ordinary grid with t odd >=3 so m=t^2 is odd and grid sides grow. Choose actual edge bits b_{ij}=1 on every grid edge (a consistent cut, since the grid is bipartite). We realize the following true group network. At vertex i take two D4 generator group variables A_i,B_i, restrict A_i to the four-element rotation axis, B_i to the four-element reflection/center axis. Their actual free quotient bits x_i,y_i give respective quotient (x_i,0),(0,y_i); each has an unconstrained independent center bit. Take two inverse group variables U_i,V_i and two pinned identity result groups I_i,J_i with A_i U_i=I_i=1 and B_i V_i=J_i=1. Then three actual multiplication intermediates

T_i=A_i B_i,   R_i=T_i U_i,   C_i=R_i V_i.

These are genuine ordered D4 multiplication equations with coherent identity labelings. The resulting commutator C_i is central r^(2 f_i), with the true Boolean bit f_i=x_i y_i, by the verified D4 commutator identity in the preceding group proof.

For EVERY actual edge ij, introduce one fresh group D_{ij} and one actual multiplication factor

D_{ij}=C_i C_j,

and pin D_{ij} to r^(2 b_{ij}). This is not a free spectator output: the actual central pin induces the genuine coupled nonlinear equation

f_i+f_j=b_{ij}.                                             (3)

Consequently the physical grid connectivity includes true semantic equality/complement coupling of all these quadratic commutator functions. On the bipartite grid with b_e=1, the only allowed vector f of these image bits is one of the two checkerboard patterns. Thus the full zero set does not factor across the vertices, even though each vertex has a local product function.

All quotient bits x_i,y_i are globally free before the center restrictions: inverse/forward multiplication quotient equations determine only their intermediates, and each commutator and edge product has quotient zero, including all pins. Each actual center generator bit is free. Eliminating the actual center variables in the inverse/forward direction sequence, with constant identity pins and final actual edge pins, leaves exactly equations (3), with no other independent polynomials. This follows from unit center coefficients on all fresh intermediate results/inverse groups, and the explicit commutator value independent of generator centers. Thus this is a complete actual class-two quadratic chart, not a selected subsystem of necessary identities.

Let D be the actual binary graph incidence row matrix, with each row the vector having ones at the two endpoints of an edge. Since the graph is connected, ker D is exactly span of the all-ones vector: equality of values along all edges forces global constancy. Hence rank D=m-1. The given b is consistent, choose any checkerboard f to see b=D f. The true quadratic polynomial span of (3) then has rank m-1 because the monomials x_i y_i are distinct and all row dependencies in D also annihilate b. In particular no inconsistent constant relation. Choose any independent actual equation-row coordinates E=F2^(m-1), and let g_i be the resulting ith incidence column. Then

P(x,y)=P(0)+sum_i g_i x_i y_i,   B(u,v)=sum_i g_i B_i(u_i,v_i),

where V_i is the two-dimensional binary tangent space of vertex i and B_i is its nondegenerate scalar hyperbolic form. The actual quotient tangent dimension is d=2m. The column family g_i consists of nonzero DISTINCT vectors for m>=3: the only dependence is the full sum sum_i g_i=0, because ker D is all-ones. In particular proper subsets are independent and this is one full binary circuit. Their span is all E; the polar map has common radical zero because each g_i nonzero and each local scalar form nondegenerate. The preceding safe preprocessing therefore does not trivially eliminate this structure.

### 5.1 The tensor centroid is indecomposable

Any centroid pair (A,C) satisfies the actual identity B(Au,v)=C B(u,v). Taking u in V_j, v in V_i for i!=j, the right side is zero, and nonzero g_i together with nondegeneracy of B_i forces the V_i projection of Au to vanish. Thus A preserves each V_i.

Taking u,v in V_i with B_i(u,v)=1 shows C g_i lies in its one-dimensional binary output span; write Cg_i=c_i g_i, c_i in F2. Nondegeneracy gives A|V_i=c_i Id by the same bilinear equality for all local u,v. Applying C to the actual only full column dependence sum_i g_i=0 gives sum_i c_i g_i=0. Since that is a unique full circuit, the coefficients c_i are either all zero or all one. The g_i span E, so C and A are both the corresponding scalar. Conversely these two centroid elements are valid. Thus the full centroid algebra is exactly F2 scalars, with no nontrivial idempotent decomposition. In particular the new polar-pencil splitting cannot be dismissed as the same earlier algorithm on a trivially direct-sum output system.

### 5.2 No binary nondegenerate reference on odd m, but extension pencil recovers all vertices

For any scalar combination lambda (over any extension field), the scalar reference B_0 restricts on V_i to lambda(g_i) times B_i. Hence B_0 is invertible exactly when all these m coefficient values are nonzero. Over GF2 that would require every lambda(g_i)=1. When m is odd this is impossible since applying lambda to sum_i g_i=0 would yield sum_i 1=1. Thus on the odd grid we have a real obstruction to obtaining the reference by binary combination alone.

Over the polynomial-size auxiliary field F, each lambda(g_i) is a nonzero linear function of the random coefficient vector (because g_i!=0). The probability it vanishes is exactly 1/Q, with independent uniform coordinates (not claiming these m events mutually independent). Union bound shows the probability all are nonzero is >=1-m/Q, at least 3/4 for the chosen field size (indeed at least 7/8 since d=2m). Thus the determinant-polynomial premise of Section 2 is actually true here. The binary failure is overcome by genuine scalar extension, not by changing any physical group or domain bit.

For any successful reference B_0, every T_j=B_0^(-1)B_j acts on each extension vertex space V_i tensor F as multiplication by the scalar

(g_i)_j / lambda(g_i).

These operators commute and are split diagonalizable over F. The joint eigenprofiles are g_i/lambda(g_i), and are distinct: if two coincide, their nonzero binary columns g_i,g_l are proportional over F. Nonzero binary vectors proportional over a field extension must be equal (choose a nonzero coordinate, forcing the scalar 1), contrary to the full-circuit distinctness. Consequently the simultaneous joint eigenspaces are EXACTLY the extension vertex spaces. They all descend to real binary V_i, as verified mechanically by Section 3.1. This holds after arbitrary affine-coordinate or equation-basis mixing in actual Gaussian elimination; the argument is about the same transformed pencil and actual subspaces. No vertex grouping, source field label or hidden satisfying word needed by the decomposition once its complete actual quadratic chart is acquired.

On these recovered true vertex domains the image menu q(V_i) is exactly {0,g_i}, with image span rank one. This remains true after affine translation of the quotient origin: the local product function is replaced by x y plus its local actual linear terms and constant separated at zero, still takes both values, and its vector multiplier is g_i. Thus every actual menu is affine, and global equation (2) is solved exactly by Gaussian (it is the actual graph incidence equation for the selected image bits). For each chosen image bit, local preimage exists by the genuine two-bit truth table; the earlier exact counting also backfills it.

The complete physical source solver therefore needs only bounded expected reference trials, each with polynomial algebra; an accepted genuine exact word is independently checked. The grid source is of course directly easy if its commutator constraints are recognized. The point is the strong parameter separation and a mechanical way past a centroid atom even with arbitrary quotient-coordinate mixing. The genuine global nonlinear equation count is m-1, not small, and the standard binary reference form test alone always fails for odd m.

For a grid with color class sizes m_0,m_1, the two possible actual image-bit patterns are complementary checkerboards. A local f=0 admits three binary pairs (x,y), f=1 admits one. Thus the exact number of feasible quotient words is 3^(m_0)+3^(m_1). Every quotient word admits 2^(2m) independent generator center choices, and all other actual semantic groups are then determined. The categorical solution count is their product (not counting private physical helper choices). This also makes explicit that the nonlinear blocks do not form a Cartesian product of independent local equations; their image bits must obey the true coupled grid equations.

## 6. Proper bounded-occurrence physical OR3 source and exact counts

Use exactly the same fixed D4 onehot8 packet encoding, complete multiplication forbidden-tuple clauses, true equality clone chains, axis unary domains and singleton pins proved in the preceding controls. We restate counts to make the physical family exact. All group variables and multiplication port packets are actual; no hidden field labels or extension-field states are encoded into OR3.

At each of m vertices use 9 semantic groups: two generators, two inverses, two inverse identity results, three commutator intermediates. It uses five multiplication factors (two inverse, three forward). There are two axis unary restrictions and two singleton pins per vertex. At every actual graph edge use one fresh edge product group D_{ij}, one multiplication factor and one singleton pin. Let a=|E(G)|. Then the semantic group count is g=9m+a, multiplication count M=5m+a, axis count 2m, singleton count 2m+a, total unary incidences 4m+a.

Create one categorical packet per actual semantic variable occurrence in those factors, number K=3M+4m+a=19m+4a. Join consecutive occurrences of each semantic variable by actual equality factors; K-g such equality factors. No packet belongs to more than one original factor and two equality factors. Each packet encodes exactly-one of eight with OR8 chain (five helpers, six ternary rows) and all 28 at-most-one pairs (one helper, two ternary rows each), 41 Boolean variables and 62 rows. Each multiplication factor has one three-negative-indicator clause per actual forbidden D4 tuple, exactly 448 such clauses and 56 indicator occurrences for each fixed port state. Each equality has 56 forbidden unequal pairs and two opposite-helper clauses per pair, 56 fresh helpers and 112 clauses, 14 occurrences per indicator. Every axis unary domain forbids four states (eight helpers, 16 clauses); every singleton forbids seven (14 helpers, 28 clauses), via the four signed helper combinations that implement a negative unit.

Hence exact physical counts are

Boolean variables = 41K+56(K-g)+8(2m)+14(2m+a)
                 = 97K-56g+44m+14a,
OR3 rows = 62K+112(K-g)+448M+16(2m)+28(2m+a)
        = 174K-112g+448M+88m+28a.

Every indicator occurs in at most 15+56+2*14=99 physical rows; helpers at most four. All rows proper signed ternary clauses on three distinct Boolean variables, actual rows distinct. Equality chains implement exact common groups/same label in all factors; they impose no extra polynomial restriction on the chosen semantic group and are eliminated by true equality equations. Every satisfying semantic word extends to a satisfying physical Boolean word, and any satisfying physical word maps to the same exact actual group constraints. This follows from the actual truth encodings, not a relaxation. Source size O(m+a), fixed degree bound 99, not an exact5 source.

The physical incidence is connected: each vertex module consists of its true onehot packets, clone chains, inverse and commutator products, all attached; every actual graph edge's true multiplication-pinned factor meets the two commutator module packet chains through actual incidence rows, with its output pin also attached. Contract the connected module branches and edge factor paths to get G as a minor of the actual physical incidence graph. Thus for growing odd-side grids the actual physical graph contains the growing grid minor, and the edges are nontrivial coupled central equations (not spectator-only). No high Berge girth, arbitrary SAT mapping, or hardness claim.

Only the true coherent group relation layout of this construction is supplied or verified; no general blind raw-source OR3 parser is asserted. The new extension-field pencil extraction, binary descent, true menu enumeration and Gaussian global backfill operate from the mechanically computed actual polynomial coefficient chart, with no source truth assignment or favorable latent basis.

## 7. Limitations and verification

On arbitrary complete quadratic source charts the reference determinant may vanish identically, the self-adjoint operators may not commute or split, or their joint spaces may fail binary descent. Even a successful domain split can leave huge image ranks or a genuinely nonlinear global menu-sum problem. Those are measured outcomes, not universal favorable promises. Every successful decomposition is independently tested in actual binary coordinates, every actual menu value checked by exact counts and reconstructed, all original group/source clauses verified. If the trial cap declines without a complete solver, report UNKNOWN.

The strict odd-grid family proves the acquisition can help on a real connected nontrivially coupled class-two source whose earlier complete tensor centroid is primitive and whose binary scalar reference cannot exist; the auxiliary extension does not change the source alphabet. The affine menu absorption is an exact further composition when actually available. No result here establishes a general NP quasipolynomial or polynomial-time solver.