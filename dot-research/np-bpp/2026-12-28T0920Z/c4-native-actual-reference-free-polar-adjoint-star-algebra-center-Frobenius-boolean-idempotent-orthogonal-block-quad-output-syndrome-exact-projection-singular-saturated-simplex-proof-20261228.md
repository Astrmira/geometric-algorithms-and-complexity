# Reference-free actual polar adjoint *-algebra, central Boolean atoms and exact quadratic block coordination

2026-12-28 C4. New mechanical quadratic-factor acquisition without a nonsingular reference form. Uses the standard adjoint algebra notion for a family of bilinear forms; the center/*-fixed idempotent algorithm and exact target-output coordination are proved below. Distinct from earlier C4 relative pencil B0^{-1}B_i, centroid and simple-reference eigenspace descent, and C3 monomial-coefficient matroid retractions (C3 confirms distinct). Strong strict control on the fully affine-saturated six-mode simplex after its free radicals removed: EACH module has ODD dimension 571, all scalar polar pencils singular even over extensions, yet actual adjoint center splits modules exactly enough for deterministic finite-mode solution. No raw run or universal block decomposition.

## 1. Actual residual quadratic system and adjoint algebra with no reference

Work on an independent binary parameter space V=F₂^d and actual exact target equations f_i(v)=0 of degree≤2 in squarefree ANF. They may be original native row defects on a true odd affine chart, or exact projected quadratic equations after prior nonlinear backfill (retain the verified polynomial target equivalence/backfill; do not treat residual readouts as original affine materials). Constants and necessary linear equations kept. Write F(v)=(f_i(v))_i∈F₂^s. Let B_i denote their actual alternating polar matrices
  B_i(x,y)=f_i(x+y)+f_i(x)+f_i(y)+f_i(0).
Over F₂ these are symmetric with zero diagonal. No assumption any linear combination is nonsingular, over binary or extension fields.

Define the reference-free adjoint algebra over F₂
  A = {(S,T)∈End(V)×End(V)^op : S^T B_i = B_i T for every i}.
This is a linear subspace specified by actual homogeneous linear equations on the two matrix entries, hence acquire an actual basis by Gaussian elimination. It is an associative unital algebra with pair product
  (S,T)(S',T')=(SS', T'T)
and unit (I,I). Closure: (SS')^T B_i = S'^T S^T B_i = S'^T B_i T = B_i T'T. Swap
  (S,T)^*=(T,S)
is an involutory anti-automorphism: transposing adjoint equality and symmetry of B_i gives T^T B_i=B_i S; product reversal follows directly. This is true even if common radical nonzero, or in degenerate cases where some B_i=0. No division by B_i.

A self-adjoint idempotent in A is (P,P) with P²=P and P^T B_i=B_i P every i. It gives the genuine polar-orthogonal direct sum V=im P ⊕ ker P: for x=Px, y with Py=0,
  B_i(x,y)=B_i(Px,y)=B_i(x,Py)=0.
Conversely any common polar-orthogonal splitting has its projection P of this form. Finding an arbitrary such noncentral idempotent is not promised by the present method. We seek central ones, mechanically sufficient and sometimes complete enough.

## 2. Exact center and *-fixed Boolean idempotent split

Compute the center Z(A) by linear commutation constraints against an actual algebra basis: z a_j=a_j z in the pair-product algebra. This is exact Gaussian over F₂. Z(A) is commutative and associative and contains the unit; star preserves it and acts as an ordinary automorphism there (global anti-product order irrelevant on a commutative center).

In a commutative algebra of characteristic two, squaring is linear over F₂:
  (z+z')²=z²+z'² .
Compute its matrix in the exact center basis by multiplying basis elements. Hence the simultaneous fixed space
  E={z∈Z(A): z²=z, z^*=z}
is obtained by linear equations. It is actually a commutative Boolean algebra over F₂: contains 0,1, closed under addition and multiplication, since idempotents commute and star fixes chosen elements, and every element is idempotent. This remains true if the center has nilpotents; no semisimplicity or algebraic closure hypothesis. In particular this is not an unsupported assertion that squaring is linear on the NONcommutative A.

Mechanically find orthogonal Boolean atoms as follows. Start e=1. Compute ideal eE (span of e times the E basis). If its dimension exceeds one, choose any f∈eE distinct from 0,e. Then f and e+f nonzero idempotent, both fixed by star and central, with product0 and sum e, since ef=f=f². Recurse on these two summands. When dim eE=1 keep e as an atom. This yields orthogonal atoms summing to1, and all previous splitting decisions exact. Every atom equals (P_j,P_j) by star-fix; being nonzero implies P_j≠0, rank≥1. Products give P_iP_j=0 for distinct atoms, Σ P_j=I. Thus there are at most d atoms and recursion polynomial. Ideals and tests are actual linear image computations. This is the finest splitting by central *-fixed Boolean idempotents of the actual A; any further noncentral self-adjoint projection is outside this certificate.

Set V_j=im P_j. The projections give a direct sum V=⊕_j V_j and for all i≠j, all actual polar forms satisfy B_r(V_i,V_j)=0 (above proof). All required map/row tests and ranks are exact over the original F₂. Complexity polynomial in d and number of equations: algebra basis dimension≤2d², adjacency constraints linear, products and center/stars explicit matrices, no field factoring, no surrogate nonsingular pencil. Even if all scalar polar combinations are singular in every extension field, the same procedure applies.

One may first remove a common radical of the actual bank using the earlier t=0 mixed-control exact elimination; maps in radical produce no cross polar and linear equations may permit nonlinear backfill. The residual system remains quadratic, but physical readouts may be nonlinear; the adjoint construction uses residual polars only. Common-radical elimination optional; no generic claim radical absent after closure.

## 3. Exact nonlinear target coordination of polar-orthogonal blocks

Polar orthogonality alone does NOT imply hard equations separate as conjunction. For v=Σ v_j with v_j∈V_j, the exact quadratic identity is
  F(v)=F(0)+Σ_j phi_j(v_j),    phi_j(v_j)=F(v_j)+F(0).
Indeed summing f(x+y)=f(x)+f(y)+f(0)+B(x,y) and using zero cross polar terms gives identity coordinatewise, for actual linear/constant terms as well. Thus define actual finite image menu M_j={phi_j(v_j): v_j∈V_j}, includes zero, and target requirement Σ phi_j(v_j)=F(0) (minus equals plus over F₂). The existence question is exactly sum of local profile menus. Do NOT replace M_j by its span as an existence test.

A useful measured acquisition of local menu spans:
  W_j=span M_j ≤ F₂^s.
Choose actual basis of V_j, compute each coordinate of quadratic phi_j in its independent variables; every nonempty monomial's coefficient is a vector in F₂^s. Their span is EXACTLY W_j. Inclusion of image in coefficient span immediate; conversely coefficient of variable from evaluation on its basis unit (phi_j(0)=0), coefficient of squarefree pair from eval on sum units plus their two individual evals. Thus each degree≤2 coefficient lies in image span without enumerating profiles. W=Σ W_j by Gaussian. If F(0)∉W, exact-target NO, with actual equation-space certificate. Membership is only necessary, not sufficient unless true menus solved.

Two exact alternative measured coordination parameters:
(A) Kernel-profile dimension Delta=Σ dim W_j−dim W. If F(0)∈W, find one tuple (w_j^0)∈⊕ W_j summing to F(0) by Gaussian; all possible span profile tuples are its affine coset of kernel dimension Delta. Enumerate 2^Delta tuples, for each test actual local membership w_j∈M_j and get an actual local point. If all pass, combine points by direct block sum, exact true target. Conversely any target yields one of these tuples. No independence assumption on output components. Exact total counts (if requested) sum products of true local fiber cardinalities, because independent block variables and disjoint profile tuples.

(B) Shared output rank. Define
  K_j = W_j ∩ Σ_{i≠j} W_i,     S=Σ_j K_j,
choose complement I_j with W_j=I_j⊕K_j. Then rigorously
  W = S ⊕ (⊕_j I_j).
Spanning immediate. For any relation s+Σ i_j=0 with s=Σ k_j, k_j∈K_j, fixing j gives i_j+k_j∈W_j∩Σ_{i≠j} W_i=K_j, so i_j∈I_j∩K_j=0, and s=0. Thus direct sum. Project F(0) onto these exact summands. The local output's I_j projection is uniquely forced; restrict each ACTUAL M_j to entries with that I_j value. For retained local profiles, take their K_j part and coordinate on S. Solve sum equal to target S projection by a dynamic program over 2^{dim S} syndrome states, one block at a time, using actual retained menus. Actual representative v_j (or certified local backfill) stored per transition, then exact whole target. This handles repeated shared low-rank output directions even if Delta large. If S=0, independent local target choices. Runtime O(2^{dim S} times total supplied menu sizes times polynomial factor); no generic small S or small menu promise.

In either alternative, local membership/menu computations must be done EXACTLY: e.g. enumerate 2^{dim V_j} actual local phases if rank small, use the previous exact quadratic Gauss count and self-reduction when actual independent local equation rank small, or any independently verified backend. A supplied affine hull of menu alone is not sufficient. If using enumeration, it is exponential only in largest block rank plus coordination parameter, not total d, because blocks processed separately. No generic unit/odd polar rank assumption. The field/centroid response work already used similar output gluing; novelty here is the reference-free mechanical polar factor acquisition, not these standard linear syndrome combinations.

A simpler exact separation applies before any syndrome DP: create graph/hyperedges on the acquired V_j atoms with one edge per ACTUAL equation connecting the blocks in which its local polynomial phi_{j,i} is nonzero. (For a constant-only nonzero f_i, exact contradiction.) Components of this incidence graph are truly independent subproblems: each actual nonconstant equation lives wholly in one component, constants stay with it. If these groups have small combined rank, exact enumeration inside each group solves independently. This succeeds even where central atoms split a natural source module into smaller pieces.

## 4. Strict previously frozen actual six-mode simplex source with EVERY scalar pencil singular

Use the actual full-affine-saturated six-mode subset/simplex family (R=113m+3, N=21R, true easy YES), after necessary force/P group pins and after existence-safe removal of the 112m+12 constant-zero private free axes as in the prior low-control obstruction. Remaining binary chart dimension is d=571m, decomposable mathematically into module subspaces
  V_i = 5 free core phase directions ⊕ 566 nonconstant private group axes.
This decomposition is NOT supplied to the algorithm. Use only original actual row-defect quadratic bank restricted by the constant pins/free-axis choice. Shared global F now fixed, all force rows constant exact, removed constant cloud rows exact. Every remaining nonzero polynomial lives entirely in *some one* module subspace: subset/complement logical payload rows use that module's five core directions, and each remaining cloud row uses its own module's logical normal and unique private phase. Thus each original nonzero B_r supported in exactly one module; some rows may be linear/zero polar, harmless. All scalar combinations of this polar bank block diagonal with m alternating blocks of ODD size571. Every such block singular over any field extension (odd alternating matrix has even rank, elementary symplectic elimination), so EVERY combined scalar pencil singular over F₂ and all extensions. The previous nonsingular-reference constructions cannot use a full reference form at this chart. This is an actual verified structural property, not an artificial sample bad matrix.

Within each actual module the common radical of its primitive bank is zero. This follows directly from the previous exact bounded-support derivative proof with core pair polars and nonconstant private h∧u witness present: dim Y≤6(1+566) dim mathcal B(Y) for all Y, hence if image zero then Y=0. Equivalently pair polars separate each of five core coordinates, and nonzero logical-private polars separate the independent private axes. The bank used is original actual requirements, no extra polynomial equations that could couple independent modules are imposed.

Now prove actual module projections are found by the reference-free center algorithm, not just that some orthogonal decomposition exists. Write any adjoint pair (S,T) in true module block coordinates (for proof only). For a B_r supported solely on module i and different k, examine (k,i) block of S^T B_r=B_r T:
  S_{i,k}^T B_r^(i)=0.
Transpose (symmetric B_r) gives B_r^(i) S_{i,k}=0. For all primitive polars of module i, their common radical zero forces S_{i,k}=0. Likewise (i,k) block yields B_r^(i) T_{i,k}=0 so T_{i,k}=0. Thus all adjoint pairs block diagonal in the actual module decomposition. In particular A is the direct product of its within-module adjoint algebras, and each module projection pair (P_i,P_i) lies in the center, is *-fixed idempotent. The verified Boolean atoms of §2 MUST refine these projections (each central idempotent in E is a union of atoms, since multiplication by it either kills or fixes an atom), so every acquired orthogonal atom subspace belongs to some true module, even though module labels were never input.

Use the exact original polynomial support grouping at end of §3. Each row equation has nonconstant terms only in atoms belonging to its one module; hence every resulting equation-connected group lies in one module, combined rank≤571. This gives deterministic polynomial-time finite exact enumeration per group on this family, without supplied actual high/low root/parser geometry or a guessed target. In the worst implementation the constant local enumeration 2^571 is enormous; theorem only asymptotic and not presented as practical speed. Prior actual high/low mode parser uses 32 core phases per module and is far more efficient on this particular source; the new point is automatic quadratic decomposition even when affine-saturation, all Cartan metric comparators, small entropy and large/low-control polar retraction certificates fail, and no invertible reference pencil can be found. Exact combined target backfills previously removed free axes and original actual physical coordinates, verifying all rows. No new raw run or numerical speed claim.

## 5. Scope

The standard reference-free adjoint algebra and central Boolean-idempotent machinery here applies to any actual residual quadratic system, including when original physical reads are nonlinear backfills. It does not guarantee many central atoms, small equation-linked blocks, small true local image menus or low output coordination rank. On banks with isomorphic coupled blocks, central projections may fail to separate desired factors; noncentral self-adjoint idempotent acquisition is a different harder question, not justified by this center algorithm. No general QP/P comparator theorem follows. The strict actual simplex result shows a new distant structural alternative after the previous method failures without conflating it with a universal solver. NP⊆BPTIME(n^{O(log n)}) and NP⊆BPP remain unproved.
