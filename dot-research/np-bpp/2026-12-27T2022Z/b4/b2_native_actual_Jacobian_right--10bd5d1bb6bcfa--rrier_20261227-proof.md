# Maximum actual independent-column projector bank and bounded exceptional-column-width Jacobian acquisition
2026-12-27 | B4 | Pure mathematics | Substantial h>0 extension of the nonlinear semantic chart solver

The earlier actual right-stabilizer trace/Fitting algorithm exactly recognized whether some column basis had zero coupled-image residual h. Here it is strengthened to acquire the maximum possible number of fully separated columns even when h>0, and then to optimize the actual rank of the complete Jacobian pencil by enumerating only low-Hamming-weight controls of the remaining exceptional block. Its running time depends on exceptional COLUMN WIDTH b, not on its potentially much larger image dimension. The new proof combines finite-dimensional module decomposition, actual linear matroid intersection, and a Boolean polynomial nonvanishing lemma. An explicit connected proper OR3 D4 arithmetic carrier has unavoidable h=Omega(m) but b=2 and is solved deterministically. This is conditional structural acquisition, no universal bound on b or source complexity claim.

## 1. Actual affine Jacobian and verified projector decomposition

Retain the actual quadratic profile chart and common isotropic S of the preceding B4/C4 notes, with profile matrix \(J(a)=J_0+\mathcal M(a):S\to Y\) on actual fiber controls a∈U. Let p=dim S, m=dim Y and V=im\(\mathcal M\) its true variation image. Its actual unital right-stabilizer algebra is
\[
 A=\{T\in\operatorname{End}_{\mathbb F_2}S: VT\subseteq V\}.
\]
It is mechanically acquired by the linear constraints of actual V on products of its basis matrices with the unknown T. No general semantic recognition is assumed.

Recall the actual deterministic trace/Fitting recursion: in each idempotent corner EAE on U_E=im E of dimension t>1, test linear systems \(Tv=0,\operatorname{tr}(T)=1\) for v each actual basis vector or pair sum. If the corner contains any rank-one idempotent, one such v is in its kernel and a feasible witness exists. When a witness T is found, singularity and nonzero trace give a nontrivial stable kernel/image decomposition, with a polynomial-in-T actual projector Q∈EAE; split E into Q and E−Q. This is verified by actual Gaussian/projector tests. If all linear systems fail, that corner contains NO rank-one idempotent (although it may contain higher-rank idempotents). The procedure has polynomial work and yields pairwise orthogonal terminal projectors summing to I. This is the earlier theorem; here we prove global maximality of its rank-one terminals without assuming that a complete rank-one bank exists.

## 2. Rank-one primitive invariant in arbitrary actual finite matrix algebra

We supply the finite-module argument explicitly, so no algorithm for general radical or semisimple decomposition is needed. In this section A is any finite-dimensional unital actual matrix algebra over GF2, faithfully represented on its actual physical column space S.

### 2.1. Idempotents and indecomposable summands

For an idempotent e∈A, consider the finite-dimensional right A-module eA. Its module-endomorphism algebra identifies with eAe: a right-module map is determined by its value on e, which lies in eAe, and is left multiplication by that element on eA. Conversely every such multiplication is an endomorphism. The identity map corresponds to e. Thus an idempotent e is primitive (cannot split into two nonzero orthogonal idempotents of A) exactly when this module is indecomposable: a module projection and its complement give exactly such a corner splitting, and vice versa.

Any idempotent can be refined to a sum of orthogonal primitive idempotents by repeatedly splitting whenever possible (this is a finite EXISTENCE argument since actual nonzero matrix idempotents have positive ranks and orthogonal splitting partitions rank). There is no proposed costly primitive-refinement algorithm. A rank-one physical idempotent is necessarily primitive.

### 2.2. Elementary uniqueness of indecomposable finite-module summands

For completeness, the needed Krull–Schmidt property follows from the elementary Fitting lemma. On any finite-dimensional indecomposable module M every endomorphism f is either invertible or nilpotent: its stabilized kernel and image give an actual direct sum of submodules, so one must be zero. The nonunits of End(M) are closed under addition. Indeed if nonunits f,g had f+g invertible, multiply by its inverse on the left, giving nonunits f',g' with f'+g'=1; since f' is nilpotent, \(1-f'=g'\) is invertible, contradiction. The same holds for any finite sum by induction.

Suppose a finite module has two decompositions into indecomposable summands \(M=\bigoplus_i M_i=\bigoplus_j N_j\). The identity on M_1 is the sum of the maps obtained by inclusion into M, projection to N_j, inclusion, then projection to M_1. Since a sum of nonunits cannot be identity, one such composition is invertible. The respective maps split M_1 as a nonzero direct summand of that N_j; as N_j indecomposable, \(M_1\simeq N_j\). More precisely the projection onto M_1 along all other M_i restricts to an isomorphism on N_j, so \(M=N_j\oplus\bigoplus_{i\ne1}M_i\). Quotienting the two remaining decompositions by that same N_j gives isomorphic direct sums of all their other summands; induction establishes uniqueness of the multiset of indecomposable summands up to module isomorphism. This proof uses only finite dimension; no field extension or ring classification is required.

### 2.3. Actual physical ranks and image dimensions are isomorphism invariants

If primitive idempotents e,f have isomorphic right ideals eA≅fA, the isomorphism and inverse are given by elements u∈fAe and v∈eAf with
\[
 vu=e,\qquad uv=f.
\]
This follows by evaluating the two right-module maps on e and f respectively; their compositions are the identity multiplications. On the actual physical column space, u maps im e into im f and v is its inverse there, so \(\operatorname{rank}_S e=\operatorname{rank}_S f\). On the actual right A-module V of matrix variations the map \(X\mapsto Xv\) maps Ve into Vf with inverse \(Y\mapsto Yu\), so \(\dim Ve=\dim Vf\) as well. Neither invariant relies on knowing an abstract algebra representation instead of its actual matrix action.

Any complete primitive orthogonal idempotent decomposition of I gives \(A=\bigoplus_i e_i A\) as right modules. By the uniqueness just proved, the multiset of the physical ranks of its primitive idempotents, together with their actual dimensions \(\dim Ve_i\), is invariant across all such decompositions. In particular the number of rank-one primitive pieces and the sum of their actual matrix-image dimensions are invariant.

## 3. The actual trace/Fitting recursion already acquires a MAXIMUM rank-one bank

Run the actual polynomial trace/Fitting recursion of Section 1, keeping its verified terminal idempotents. Every dimension-one terminal is rank one and primitive. In every other terminal corner the linear test failed, which rules out ANY rank-one idempotent in that corner. Conceptually refine each of those larger terminals into primitive pieces, using existence as in Section 2, not as a computation. None of its primitive pieces can have physical rank one, since it would be a rank-one idempotent in the stalled corner.

Thus the terminal rank-one idempotents returned by the polynomial procedure are precisely all rank-one pieces of some complete primitive decomposition. By the preceding invariance their count k and the sum of their actual \(\dim VE_i\) are the same as the respective totals in EVERY complete primitive decomposition. Any other collection of orthogonal rank-one idempotents can be extended to a complete primitive decomposition by refining its complementary idempotent \(I-\sum E_i\). Consequently the actually acquired k is the MAXIMUM possible cardinality of any orthogonal rank-one projector bank in A, and its total \(\sum\dim VE_i\) equals the maximum of this fully separated image dimension over such banks as well. Smaller banks only omit some of the nonnegative invariant summands. No search over all bases or abstract primitive algorithms is required.

This is stronger than the earlier complete-bank recognition and makes the partial bank useful when h>0. It does not say that the remaining larger terminal projectors are primitive (the trace test is not a general idempotent finder), nor that the resulting basis minimizes the total independent-column variation residual h. In particular a column may have a partial individual variation subspace without its coordinate projector preserving all of V.

Interpretation in the actual fiber space: choosing a nonzero basis element from each returned rank-one image and extending by a basis of the residual idempotent
\[
 E_R=I-\sum_{i=1}^k E_i
\]
gives k fully separated actual columns of V and a remaining exceptional block of width
\[
 b=p-k.
\]
Since E_i,E_R belong to the right-stabilizer, every X∈V decomposes exactly as \(\sum_i XE_i+XE_R\) into elements of V supported on the respective disjoint actual column blocks. These summands are independent and any combination is realizable in V. This bank maximizes the number of such fully separated one-dimensional projector columns under all bases of the fixed actual S, equivalently minimizes the residual width b in such a separation. It does not optimize over different isotropic spaces S.

## 4. Exceptional-column-width solver, independent of residual IMAGE rank

Use the actual basis given by the projector bank, and denote its fully separated column spaces V_i=VE_i and its entire exceptional matrix-block variation space \(V_R=VE_R\). This is an exact direct-sum decomposition of V, with each V_i supported on one column and V_R on the b residual columns. Let d_R=dim V_R. Store actual control preimages of bases of all these spaces, by the same Gaussian right inverse of \(\mathcal M\) as before. Thus every independent choice below produces a real control a.

For the exceptional block, take its actual affine constant block from J_0 and add variations parameterized by z∈GF2^{d_R}. Enumerate ONLY actual z of weight <=b, with at most \(\sum_{i=0}^b\binom{d_R}{i}\) cases (if d_R<b use all of them). This is N^{O(b)} for physical input size N and polynomial chart dimensions. There is no enumeration of all \(2^{d_R}\) residual image vectors when b is small.

For a given actual exceptional block X(z), form the actual subspace H_z spanned by its b columns in the output space Y. At each other fully separated column, list its affine constant option and the option plus each actual variation basis vector, as in the earlier independent-column theorem. Project those listed column vectors to the quotient \(Y/H_z\) by Gaussian. Their span is the span of all projected affine options. Standard actual linear/partition matroid intersection selects a maximum number of independent projected vectors from distinct fully separated columns; the exact maximum rank attainable with this fixed exceptional block is its size plus \(\dim H_z\). The same determinant multilinearity proof as before works in quotient coordinates. Choose the actual listed vectors, take the actual corresponding control variation preimages, and combine them with the exceptional variation to obtain a real complete Jacobian matrix attaining this rank.

**Why low-weight exceptional cases suffice for the GLOBAL maximum.** Let J* be any actual matrix of maximum attainable rank r, with some particular fully separated column options and arbitrary exceptional residual control z*. Fix its fully separated column options. Choose an r-by-r row/column minor with determinant nonzero at z*. Holding those nonexceptional columns fixed, its determinant as a polynomial over GF2 in z has degree at most the number of exceptional columns in the minor, hence at most b, since determinant is multilinear in its columns and each exceptional column depends affine-linearly on z. After replacing powers \(z_i^e\) for e>=1 by \(z_i\), this gives a Boolean multilinear polynomial of degree <=b, with the same nonzero value at z*.

Every nonzero multilinear Boolean polynomial of degree <=b has a nonzero evaluation at a vector of weight <=b. For if a coefficient on a monomial with support I, |I|<=b, is one, it is the GF2 sum of the polynomial's evaluations at the indicator vectors of all subsets of I (Boolean finite differences at zero, directly by the monomial expansion). At least one such evaluation is one. Thus there is a low-weight z in our explicit enumeration at which the SAME minor, with the SAME fully separated column options, remains nonzero. The conditional quotient-matroid optimization can only increase its rank, so it attains at least r there; it cannot exceed the true global maximum. This proves exactness.

This is an entirely actual rank algorithm, including true control preimages and final original profile Gaussian backfill if the maximum rank is full. It works even when the exceptional block's image dimension d_R is linear or larger, and when every possible column basis has a large coupled-image residual h. The total complexity is
\[
 N^{O(b+1)}
\]
for standard polynomial-time actual chart operations and matroid intersection (or use the earlier \(2^h\operatorname{poly}N\) method if smaller). Fixed b gives deterministic polynomial, b=O(log N) strict deterministic quasipolynomial. Compare previous coupled residual h can be as large as m b despite constant b. No generic small b is claimed.

As before, maximum rank strictly less than m rules out a full-row-rank affine fiber on this fixed S, not the target profile itself. The earlier fixed-J preimage residual quadratic exact solver can optionally exploit small left-null rank, with failures scoped to that chosen J. This theorem does not conflate rank feasibility with original SAT.

## 5. Strict b=2 carrier with unavoidable h linear in output rank

Construct the following exact bilinear profile map over GF2, using the two-dimensional field GF4 in its ordinary basis \(1,\alpha\) with \(\alpha^2=\alpha+1\). Let m>=4 be even and write r=m/2. Its control coordinates are \(a_1,\ldots,a_{m-2}\) and m binary bits of field elements \(T_i\in GF4\), i=1,...,r. Its fiber directions are \(s_1,\ldots,s_{m-2}\) and two bits of one shared field direction \(Z=u+v\alpha\). This gives p=m and a verified common isotropic fiber space S of all s,Z directions, because the map is bilinear between its disjoint control and fiber coordinates.

For each output pair i take the two binary coordinates of \(T_i Z\). At output coordinate \(\ell\le m-2\) add \(a_\ell s_\ell\); add nothing on the final pair. This is the full actual profile P, with specified target b=all ones. With the natural chart the actual variation image consists of independent diagonal-scalar columns (on the first m−2 columns, one possible row per column), plus an exceptional last-two-column block whose m by 2 matrix is the vertical stack of 2 by 2 field multiplication matrices M(T_i).

These two variation spaces have disjoint column supports, their actual controls are independent, and their dimensions are respectively m−2 and m. Any nonzero exceptional-block variation has rank two, since some T_i≠0 makes its 2 by 2 multiplication matrix invertible. Thus any rank-one matrix of the ENTIRE V must have exceptional variation zero, regardless of scalar columns. All such rank-one matrices lie in the scalar diagonal subspace of dimension m−2. This statement is invariant under any invertible change of column basis. Since a matrix supported on one column has rank <=1, the sum of independent individual-column variation subspaces in ANY basis has dimension at most m−2. As \(\dim V=2m-2\), the earlier coupled residual obeys
\[
 h\ge m
\]
for every actual column basis; the natural basis realizes equality. Hence the earlier \(2^h\) enumeration is inherently exponential as that measured parameter method on this chart, regardless of column basis.

The natural first m−2 coordinate projectors and the projector E_R onto the two field columns all preserve V, hence belong to the actual right-stabilizer. The corner on the last block is exactly the GF4 multiplication field algebra: if a binary 2 by 2 matrix T preserves the stacked multiplication image under right multiplication, take a stack with a single identity multiplication block and all other blocks zero, which shows T itself is a field multiplication matrix. Conversely multiplication by any field element preserves every multiplication block. This field has no nonzero proper idempotent, so E_R is a primitive rank-two idempotent in the actual right-stabilizer. Thus the displayed coordinate projectors and E_R already form a complete primitive system with m−2 rank-one pieces and one rank-two piece. Section 3 proves the actual polynomial trace/Fitting algorithm acquires exactly the maximal k=m−2, hence b=2 in whatever coordinates are used to describe this fixed S,V.

Full row rank is actually attained: set all scalar controls a_\ell=1 and \(T_r\ne0\), with any other T_i (e.g. zero). Then the scalar columns span the first m−2 output coordinates and the last multiplication block is invertible on the last pair of rows, so the whole rank is m. The actual low-weight exceptional enumeration and quotient matroid intersection find such a full-rank fiber in deterministic polynomial work with b=2, and true Gaussian backfill yields the specified profile. Independently, the natural-coordinate uniform control sampler has fullrank probability exactly \(2^{-(m-2)}(3/4)\), since all scalar columns must be nonzero and the final field block invertible.

Even uniform S-fiber sampling allowing rank-deficient consistent fibers has exponentially small success on this PARTICULAR verified natural S: target allones demands Z≠0 since its last output pair is nonzero. Fix any one of the three possible nonzero Z. For independent uniform controls each \(T_i Z\) is uniform independently in GF4. At a scalar output \(\ell\le m-2\), the equation can be satisfied in s_\ell iff either a_\ell=1 or the corresponding product bit already equals one, probability 3/4. These events are independent across scalar output coordinates (within each pair the two uniform product bits are independent). The last pair matches the fixed target with probability 1/4, independently. Union bound over the three possible Z gives probability at most \((3/4)^{m-1}\). This is only a comparison to that actual random-fiber backend on this natural S; other easy field-factor or semantic solvers remain possible, and no bound for all other isotropic subspaces is asserted.

## 6. Actual connected bounded-occurrence proper OR3 D4 realization of the same profile

The profile is realized by the SAME verified D4 arithmetic/packet compiler of C4 used in the earlier controls. It is worth specifying the actual factor construction and counts, so the h versus b separation is not merely an abstract pencil.

Use one actual D4 rotation-axis group variable per binary control bit and one actual second-axis group variable per binary fiber-direction bit, each with arbitrary central bit. For each such generator use an actual fresh inverse variable and the true multiplication enforcing their product equal to a SINGLE shared pinned identity I. For every distinct monomial between one control and one fiber bit that appears with coefficient one in at least one output of the displayed bilinear map, create the C4 three distinct forward product factors for its true commutator C_{ij} (as in the previous D4 note). The actual commutator formula is \(r^{2\,(\text{control bit})(\text{fiber bit})}\). Connect each output to a chain of true products of its indicated central commutators, starting at the shared identity I, using a distinct fresh output group variable per product; pin its final group to r². All factor port roles consist of distinct semantic group variables within each local multiplication. A commutator reused in two outputs is represented by its actual occurrence equality wires, not a new unknown bit.

Actual quotient/center elimination first solves the inverse/product equations using fresh unit center pivots (the shared I is pinned), then leaves precisely the displayed bilinear output equations as the final central pins. All generator quotient bits are free before these obstructions; every computed commutator/aggregate quotient is identically zero as required by its central pin. The original actual group rows therefore impose exactly this verified profile, with arbitrary generator centers and direct true forward backfill. This is the same exact logic as the earlier verified D4 compiler, not an arbitrary nonlinear chart assumed from the raw source.

Explicit count. The number of scalar generator bits is
\[
 g=(2m-2)+m=3m-2 .
\]
Writing \(T_i=t_i+t_i'\alpha\), \(Z=u+v\alpha\), its two output coordinates are \(t_i u+t_i'v\) and \(t_i v+t_i' u+t_i'v\). Thus per field pair there are four distinct commutator monomial pairs and five monomial appearances (the \(t_i'v\) pair is reused). The additional m−2 scalar terms are distinct pairs with one appearance each. Consequently the number of distinct pair commutators is \(H=3m-2\), and the number of central product-chain terms is \(Q=7m/2-2\). There are
\[
 M=g+3H+Q=31m/2-10
\]
actual semantic multiplication factors, and \(G=2g+1+3H+Q=37m/2-11\) semantic group variables (generators, inverses, shared identity, three commutator intermediates per pair, one fresh chain result per term). There are g axis unary factors and m+1 singleton unary factors (the m targets and shared I). The verified C4 compiler creates one actual eight-state occurrence packet per factor incidence, so
\[
 K=3M+g+m+1=101m/2-31,\qquad K-G=32m-20
\]
actual packets and equality wires. All factor occurrences are cloned along each semantic variable's true equality path, hence at most two equality factors per packet. Every semantic group is incident to a true factor, and the shared I connects all generator inverse factors and central product chains.

Use the same verified proper OR3 encoding as in C4: 41 actual Boolean variables and 62 rows per onehot packet, 448 rows per multiplication factor, 56 private helpers and 112 rows per equality wire, 8 helpers and 16 rows per axis restriction, 14 helpers and 28 rows per singleton. Therefore total actual physical counts are
\[
 \begin{split}
 n_{\rm Bool}&=41K+56(K-G)+8g+14(m+1)
             =(7801/2)m-2393,\\
 m_{\rm OR3}&=62K+112(K-G)+448M+16g+28(m+1)
             =13735m-8646 .
 \end{split}
\]
As in the verified compiler, every actual indicator has degree at most 99, every helper at most four; all rows are proper distinct signed ternary clauses by actual packet IDs, forbidden tuple choices and fresh private helpers. Its incidence graph is connected by the shared I and attached products, true clone equality paths and their packet/helper encodings. Every actual Boolean satisfying word projects to a genuine group assignment of the exact profile, and every returned chart solution has the independently verifiable true physical backfill. There is no actual exact5 or highgirth claim, no blind general group-layout recognition claim, and no new raw run. This is a genuine strict measured-parameter and random-backend comparison on an explicit easy semantic carrier.

## Scope

This strengthens the actual nonlinear semantic affine-fiber route in two ways: the trace/Fitting recursion acquires the maximum fully separated column projector bank even when the independent-column criterion fails, and the exceptional low-weight Boolean minor argument gives an exact maximum-rank problem with exponent depending on the residual column WIDTH, not its image rank. All choices use actual linear image spaces, actual control preimages and true backfill. The general semantic chart may have no small b for any known isotropic space; rank-deficient profiles and source-recognition remain separate. No general NP inclusion or hardness lower bound follows.

Independent root actual semantic-matrix control: exhaustively checked all 64, 1,024 and 16,384 Jacobian image matrices on the stated GF4 profile for m=4,6,8 respectively. In each case rank-one matrices were precisely the m−2 single active scalar-column maps, and the low-weight exceptional control banks (weights <=2, sizes 11,22,37) attained full output rank. Actual full-rank matrix counts were 12,48,192, consistent with all scalar controls equal one and nonzero last field multiplier. These checks use the exact stated semantic matrix map, not physical compiler row replays or source hardness. Root will archive its independent replay separately.
