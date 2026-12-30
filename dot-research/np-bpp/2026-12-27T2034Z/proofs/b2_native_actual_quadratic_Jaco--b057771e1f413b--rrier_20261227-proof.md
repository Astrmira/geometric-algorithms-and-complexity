# STAR/TOP duality for actual width-two Jacobian blocks, and mixed row/column symbolic-rank acquisition
2026-12-27 | B4 | Pure mathematics | Conditional deterministic and randomized chart acquisition

The preceding actual common-anchor theorem handles many independent width-two blocks if every rank-two option in a block contains one common nonzero line. Here we add a dual case where all rank-two options lie in a fixed actual three-dimensional space and need not share any line. A mixed collection of STAR (anchor) and TOP (three-dimensional carrier) blocks reduces to a structured matrix rank problem with independently chosen actual rows and columns; auxiliary extension-field polynomial identity testing (PIT) gives actual one-sided rank backfill in polynomial time. In particular every measured pairwise-intersecting family of rank-two block options is covered by these two types. A strict actual D4 TOP carrier has independent width-two blocks, no common anchor, h and b both linear, and exponentially rare natural affine fibers, but the all-TOP dual matroid backend succeeds. No generic source chart or favorable block property is assumed.

## 1. Actual independent width-two image blocks and finite option banks

Retain the actual verified quadratic profile chart P, common isotropic space S, affine pencil \(J(a)=J_0+\mathcal M(a)\), actual image V and verified right-stabilizer projector decomposition of the preceding B4/C4 notes. Suppose we have orthogonal actual idempotents summing to I, each of physical column-image dimension one or two, each preserving V by right multiplication. The true column blocks have independent affine option sets, with actual simultaneous control preimages obtained by summing their stored variation basis preimages. This is verified actual linear-image independence, not an assumption from arbitrary blockwise menus.

For every width-two block enumerate the actual low-weight residual control bank of Hamming weight <=4 and retain its true rank-two matrices. For every width-one block list weight<=1 options. The previous common-anchor proof establishes exact completeness for maximum rank among whole matrices in which every width-two block is rank two: take a nonzero maximum-rank global minor, replace each local control by a low-weight option preserving the product of that global minor and a local nonzero rank-two minor (Boolean degree<=4 in that block's own controls). All actual lists contain real full block matrices and stored preimages. This constrained maximum coincides with full-column-rank acquisition, and in square p=m with full-row-rank acquisition. If p>m, a genuine full-row-rank matrix may use some rank-one width-two blocks, so failure in this constrained family is NOT a generic fullrank exclusion.

For one width-two block its genuine rank-two option-image family consists of two-dimensional subspaces of Y. A STAR is a block with a common nonzero image line across ALL these options (the previous anchor condition). A TOP is a block whose rank-two option images are all inside one common subspace U of dimension at most three, not necessarily sharing a line. These are properties of actual matrices' image spaces (unchanged by local column basis change), not of their left or right control labels.

## 2. Exact finite tests and elementary STAR/TOP Grassmann classification

Rank-two option existence is exactly detected by the actual weight<=2 bank, using a nonzero 2 by 2 minor of degree<=2. If none exists, the all-rank-two constrained problem is impossible for that block. Assume it exists.

For STAR recognition, intersect the image spans of ALL rank-two options in the weight<=2 bank. As proved previously, this equals the true common image intersection: if some line/vector w in that computed intersection were missing in some actual rank-two option, a nonzero 3 by 3 augmented minor of [X|w] (degree<=2 in controls, with w fixed) would produce a violating weight<=2 actual option. Thus nonzero intersection is an exact STAR certificate.

For TOP recognition, form the aggregate span U of all columns of rank-two options in the weight<=3 bank. It equals the aggregate span of ALL actual rank-two option images. Indeed if a column of a true rank-two option lies outside this U, there is a linear functional vanishing on U but nonzero on that column. The product of its value on that varying column (degree<=1) and a nonzero local rank-two minor (degree<=2) is a nonzero Boolean polynomial of degree<=3, witnessed at a weight<=3 actual control. That contradicts U's definition. Hence dim U<=3 is an exact TOP certificate (dimension two means all genuine rank-two spans equal a fixed plane).

Pairwise intersection of all true rank-two option images is also exactly testable using the weight<=2 bank: if two genuine rank-two matrices have disjoint image spaces, their four columns have a nonzero 4 by 4 minor. This polynomial has degree<=2 in each of the two independent local control tuples. Sequentially replace each control by a weight<=2 witness maintaining that same nonzero minor; both options remain rank two and disjoint, a finite-bank violation. Conversely any such violation in the finite bank is actual.

**Elementary classification.** A family of pairwise-intersecting two-dimensional subspaces is STAR or TOP. If all members equal there is a common line. Otherwise pick distinct planes U_1,U_2, whose intersection L is a line and whose sum T has dimension three. If every member contains L, STAR. Otherwise choose a member W not containing L. It intersects U_1,U_2 in distinct lines (if the lines coincided they would lie in L), which span W, so W lies in T. Any other member Z not contained in T would have intersection with T of dimension at most one. Its intersections with U_1,U_2,W would then all have to contain the same nonzero line in T, but \(U_1\cap U_2\cap W=L\cap W=0\). Contradiction. Therefore every member lies in T, TOP. The finite-bank tests above acquire the actual anchors or carriers without having to propose which case.

This classification is a statement about pairwise intersecting rank-two option images that is verified on the chart; arbitrary quadratic pencils need not satisfy it.

## 3. All-TOP dual kernel matroid intersection, deterministic

First suppose all width-two blocks are TOP and no varying singleton-direction blocks need to be added (fixed columns may be contracted). For a TOP block of aggregate dimension two, its actual rank-two image is its fixed whole carrier plane; contract those fixed planes if desired. For each remaining TOP block choose the actual basis of its three-dimensional carrier U_i from Section 2. Every actual rank-two option's image W_i is the kernel of a unique nonzero GF2 covector \(\phi_i\) on U_i. Store that actual covector with the original whole option matrix and its actual control preimage. All covectors used come from the weight<=4 rank-two option bank, which is complete for constrained maximum as proved in Section 1.

Let \(E=\bigoplus_i U_i\) be the formal direct sum (even when their actual images overlap in Y), and let \(L:E\to Y\) be the actual natural sum map (project modulo any fixed contracted span when appropriate). Compute its genuine kernel K by Gaussian. The selected local option subspace is \(W=\bigoplus_i\ker\phi_i\subseteq E\) with dimension twice the number of such blocks. Its image \(L(W)\) is exactly the actual column span contributed by all chosen matrices. Thus
\[
 \dim L(W)=\dim W-\dim(W\cap K)
          =2t-\dim K+
             \operatorname{rank}\{\phi_i|_K\}_{i=1}^t ,
\]
where each phi_i is extended by zero outside its own carrier summand, and t is the number of dimension-three TOP blocks.

The last rank is maximized exactly by ordinary actual linear/partition matroid intersection: one labeled possible covector restriction per actual option, at most one from each block, Gaussian linear independence on K*. Extend any maximizing independent bank by arbitrary rank-two options at remaining blocks. This cannot reduce rank and attains the exact optimum. Recover the actual selected WHOLE block matrices, their control preimages, and hence the maximizing actual Jacobian. If the resulting rank is full row rank, solve the genuine requested profile by Gaussian and verify real physical backfill.

This is a dual analogue of the STAR quotient-vector matroid solution, with no randomization and independent of the number of blocks. Contraction of fixed spans adds their measured rank to the displayed residual image dimension. General charts need not have all TOP blocks or fullrank fibers.

## 4. Mixed STAR/TOP maximum rank as an exact structured row/column choice matrix

Now allow a mixture of STAR blocks, TOP blocks and actual one-column blocks. Assign each width-two block with nonzero common intersection to the STAR family if desired; any dimension-three TOP block may be handled in the following TOP family. For STAR block choose a fixed actual nonzero anchor w_i as before. Each rank-two option has image span{w_i,v_i}, where v_i can be chosen as either actual column outside span(w_i) (at least one exists). Store the entire actual option and this representative. For a width-one block its option representative is simply its actual column vector. Dimension-two TOP planes are fixed across all rank-two choices and can be treated as fixed.

Let F be the span in Y of all fixed anchors and all fixed carrier planes, irrespective of dependencies among them. Work in \(\bar Y=Y/F\). There are t remaining dimension-three TOP blocks with formal direct-sum domain \(E_T=\bigoplus U_i\), and l variable representative groups from STAR and width-one blocks. Let \(L_T:E_T\to\bar Y\) be their actual inclusion-and-sum embedding modulo F. For a specific choice of options let \(V_R:\mathbb F_2^l\to\bar Y\) have one projected representative column from each of the l groups, and let \(\Phi:E_T\to\mathbb F_2^t\) have one actual chosen annihilator row per TOP block, supported solely in its own formal summand U_i. Each row is nonzero and the supports are disjoint, so \(\operatorname{rank}\Phi=t\).

The true projected span of selected TOP and representative blocks equals the image of \([L_T\;V_R]\) on \((\ker\Phi)\oplus\mathbb F_2^l\). By elementary rank-nullity its dimension is
\[
 \operatorname{rank}\begin{pmatrix}L_T &V_R\\ \Phi&0\end{pmatrix}-t.
\]
Indeed the nullspace of this stacked map is the common kernel of the top map and [Phi,0], and subtracting the rank t of [Phi,0] gives the top map's rank restricted to that kernel. The full actual Jacobian rank is therefore
\[
 \dim F+\operatorname{rank}\,\mathcal B-t,\qquad
 \mathcal B=\begin{pmatrix}L_T&V_R\\\Phi&0\end{pmatrix}.
\]
This is valid even if the anchors are mutually dependent, TOP carriers overlap, or a chosen projected representative becomes zero. Every actual option is stored, so recovering its representative/covector choice is sufficient to recover the original true rank-two local matrix. Each original block choice is independent over the verified variation decomposition, never a relaxed pair of independently chosen columns of the same coupled block.

The matrix \(\mathcal B\) has fixed top-left block, independent choices of actual columns in its top-right block (each bottom extension zero), and independent choices of actual rows in its bottom-left block (each right extension zero). The entire bottom-right block is FIXED ZERO. In particular no entry is controlled simultaneously by a row option and column option. This disjoint support of their dependence is essential to the next rank argument.

## 5. Polynomial auxiliary-field PIT with actual option extraction

For every variable representative-column group list all actual projected representative options from the finite bank. For every variable covector-row group list all actual rows (extended by zero on all other formal carrier summands and representative coordinates). Replace EACH such column or row by an arbitrary formal LINEAR COMBINATION of all its listed actual options, with its own fresh independent formal coefficient variables over GF2. Keep fixed blocks unchanged. Let \(\mathcal B(\xi)\) denote this symbolic matrix. The coefficient variables are merely algebraic probes; they are NOT new actual fiber controls or physical truth bits.

The symbolic generic rank of \(\mathcal B(\xi)\) equals the MAXIMUM actual rank over choices of one listed option per group. For one direction an actual list choice is attained by one-hot formal coefficient evaluation. Conversely take any symbolic nonzero square minor. Expand its determinant multilinearly in each included variable column and each included variable row. These expansions are compatible: column variation has zeros on the variable-row part, and row variation has zeros on the variable-column part (fixed bottom-right zero). Thus each variable group occurs linearly, exactly as a choice of its one entire actual column or row. Distinct groups have disjoint coefficient variables. Equivalently in each nonzero determinant permutation term an included variable row or column contributes one linear-factor group, and no entry contributes a variable from both types. The coefficient expansion indexed by a selection among included groups is precisely the actual determinant after making those listed choices. If the symbolic determinant is nonzero, at least one such actual determinant coefficient is nonzero. Groups omitted from the minor can be filled arbitrarily with listed options. Hence there is an ACTUAL option selection attaining that rank, proving equality. This is not an inference that an arbitrary extension-valued row is itself physically permissible.

Each minor polynomial has total degree at most D=t+l, with individual group degree at most one. Sample all formal coefficients independently uniformly in an auxiliary finite field of characteristic two, \(F=\mathbb F_{2^k}\), size q chosen polynomially large. If the true actual maximum rank is R, one corresponding symbolic R-minor is a nonzero polynomial of total degree <=D. The standard Schwartz–Zippel bound (elementary induction over variables) gives probability <=D/q of its vanishing. Thus a random evaluated matrix has rank at most the true actual R always, and rank R with probability at least 1−D/q. The rank is computed exactly by finite-field Gaussian elimination. One may take k=O(log N) and explicitly construct this field by finding a degree-k irreducible polynomial (brute enumeration of 2^k candidates is already polynomial for the stated size, testing irreducibility by the standard polynomial gcd/Frobenius test). All its arithmetic is auxiliary.

Actual chosen options are acquired by self-reduction, not by returning extension values. Start with a sampled rank threshold R_hat (or any required target rank). For each variable row/column group in turn, try its actual listed options, fixing that entire row/column to that actual option, and re-evaluating the remaining independent formal coefficients. Adopt an option only when the measured evaluated rank remains >=R_hat. Such a positive test is always truthful: the symbolic/actual rank equivalence continues to apply after any fixed actual option choices. It proves that some fully actual completion with that rank exists. Conversely if the current partial selection truly has a completion of rank >=R_hat, at least one of its next actual options preserves this fact, and that option's fresh PIT fails with probability at most D/q. Continue until all variable groups have actual choices; verify final actual binary matrix rank and reconstruct every actual block option/preimage. If no positive choice is found, return UNKNOWN for this attempt. This can never produce a false physical solution.

There are at most L+1 tests in a full pass, where L is the total number of listed actual options (or use an explicitly larger polynomial bound). Choose q so that \((L+1)D/q\le\delta\). Conditional on any earlier adaptive choices, every truly rank-preserving test has the same upper false-negative probability under fresh coefficients. Thus the union bound is valid, even for this adaptive sequence. With probability at least 1−delta the initial estimated rank equals the true maximum and the procedure recovers actual maximizing choices; for a fixed feasible rank threshold the same bound gives actual qualifying choices. Failure only excludes a particular attempted self-reduction or constitutes the stated bounded randomized error, not an exact NO. Finite-field size, bit lengths, number of options and all operations are polynomial in the actual chart dimensions and 1/delta (for fixed/small error use polynomial choices). There is no extension-field assignment substituted into the original source.

Combining this with Section 4 and the actual affine-fiber backfill gives a conditional randomized polynomial constrained maximum-rank acquisition for a mixture of STAR and TOP blocks, in particular for any verified independently controlled width-two block family of pairwise-intersecting genuine rank-two image options. All actual profiles returned are verified. For only TOP blocks Section 3 is deterministic polynomial; for only STAR blocks the preceding anchor-matroid solver is deterministic. The mixed rank criterion does not establish that all original exact targets lie on rank-two blocks or that every arbitrary source yields such a chart. Full-row-rank acquisition is exact as a rank problem on that constrained family (with the stated one-sided randomized recovery), not an asserted complete source solver on general rank-deficient fibers.

## 6. Strict actual TOP carrier with no common anchor, both earlier h and b linear

We give a concrete easy verified semantic chart requiring the new TOP rather than the STAR certificate. Let r>=3 and output dimension m=p=2r. Use actual output basis \(w_i,e_i\), i=1,...,r with e index cyclic. There are two control bits a_i,b_i per block and two fiber bits x_i,y_i per block. Its actual block constant matrix and two variation matrices are
\[
 X_i^0=[\,w_i,e_i\,],\qquad
 D_i^1=[\,e_i,e_{i+1}\,],\qquad
 D_i^2=[\,e_{i+1},w_i+e_i\,].
\]
Then \(J_i(a_i,b_i)=X_i^0+a_i D_i^1+b_i D_i^2\). The actual full polynomial profile is the corresponding bilinear combination of the fiber bits with these columns. The pure (x,y)-space is common isotropic, because all fiber entries occur linearly or in actual bilinear terms with the controls.

The four genuine local matrices are
\[
 [w_i,e_i],\quad [w_i+e_i,e_i+e_{i+1}],\quad
 [w_i+e_{i+1},w_i],\quad
 [w_i+e_i+e_{i+1},w_i+e_{i+1}].
\]
All have rank two and lie in the actual carrier \(U_i=\operatorname{span}(w_i,e_i,e_{i+1})\) of dimension three. Their common image intersection is ZERO: the first two spans intersect in the line w_i+e_i, which is absent from the third span. Thus the actual STAR anchor criterion fails while TOP holds exactly. Their spans are pairwise intersecting since all have dimension two in an actual three-dimensional carrier. All true choices are already shown, not a hidden profile sampling assumption.

Each nonzero local variation among \(D_i^1,D_i^2,D_i^1+D_i^2\) has rank two. Their disjoint two-column blocks have independent controls, so any nonzero actual variation matrix of V has rank at least two. Therefore V contains no rank-one matrix even after any actual column basis change; all preceding individual-column variation subspaces vanish, and coupled image rank h=dim V=2r is unavoidable. The common kernel of the actual variation space is zero, because each local nonzero variation matrix is injective on its two original columns. A rank-one right-stabilizer projector would give XE a matrix of rank at most one in V for all X, necessarily zero, placing its nonzero image in that common kernel; impossible. Thus the maximum rank-one bank is empty and the exceptional width b=p=2r linearly large.

The actual right-stabilizer algebra nonetheless is precisely the Boolean algebra of independent scalar actions on those r two-dimensional column blocks. To see this, an off-block 2×2 part T_ij of a right-stabilizer element must send each local D_i^k T_ij into the local variation subspace of block j. If T_ij has rank one, its product with any injective D_i^k has rank one, contrary to the absence of rank-one variations in block j. If T_ij is invertible, the span of images of D_i^1 T_ij,D_i^2 T_ij is the entire U_i. It would have to lie in U_j, impossible for i≠j because the distinct actual anchor w_i is absent from U_j. Hence T_ij=0 off the diagonal. On a diagonal block any nonzero part is invertible by the same argument. The three nonzero local variation matrices have distinct image planes: D_i^1 spans e_i,e_{i+1}, D_i^2 spans e_{i+1},w_i+e_i, and their sum spans e_i+e_{i+1},w_i+e_i+e_{i+1}. Consequently an invertible T_ii mapping D_i^1 into the local variation space must map it to D_i^1 itself (same image plane), which by injectivity forces T_ii=I. Conversely binary scalars independently on each local block preserve V.

Compute this actual Boolean algebra by Gaussian from the actual pencil (basis-invariant up to conjugation), verify its basis idempotent/commuting identities and refine by their common kernel/image decompositions as in the previous cycle-SDR proof. It recovers the actual r width-two block projectors up to internal bases. This is a mechanical acquisition on this verified chart and does not assume arbitrary algebras admit such projectors. The exact TOP banks and their dual kernel matroid solver therefore apply.

The control \(a_i=b_i=0\) for every i gives full rank (column pairs [w_i,e_i]). Thus any prescribed target is solvable. Use the fixed actual target vector with zero anchor coordinates and all quotient e_i coordinates one. Natural uniform fiber sampling is exponentially unlikely to hit it: for each block, its own anchor equation w_i=0 restricts the attainable quotient contribution to the following one-dimensional span, for its four actual controls respectively:
- (0,0): e_i;
- (1,0): e_i+e_{i+1};
- (0,1): e_{i+1};
- (1,1): e_i.

These follow directly from the four displayed matrices (on options 00/10 use x_i=0; on 01/11 use x_i=y_i). If block i−1 is of stay type e_{i-1} (two out of four controls) and block i is shift-only e_{i+1} (one out of four), neither block contributes to coordinate e_i, so the target with that coordinate one is impossible. Other blocks have no actual contribution to e_i. In floor(r/2) disjoint adjacent pairs under independent uniform controls the forbidden pattern has probability 1/8 independently, so the actual natural S-fiber consistency probability is at most \((7/8)^{\lfloor r/2\rfloor}\). This is only a rarity result for that sampling law, including rank-deficient consistent fibers; the known explicit easy zero control and other semantic solvers remain possible. The TOP dual-matroid solver deterministically acquires a genuine fullrank fiber without being given that control.

## 7. Exact actual connected proper OR3 D4 realization and counts

Use the SAME previously verified C4 D4 ordered group arithmetic and physical occurrence-packet compiler for this TOP carrier. There are 2r free rotation-axis generator groups for the control bits a_i,b_i, 2r free second-axis groups for the fiber bits x_i,y_i, and one pinned rotation generator A_* to the actual D4 element R of order four with quotient bit one. Every generator has a distinct inverse group and actual inverse multiplication to a single shared pinned identity I. For each distinct product monomial between a rotation and a second-axis bit, compute the actual commutator using the verified three true product factors. It is central with exponent bit equal to that actual bit product. Thus the pinned rotation commutators realize the required linear x_i,y_i terms exactly.

The six distinct pair monomials per block are \(1\cdot x_i,1\cdot y_i,a_i x_i,a_i y_i,b_i x_i,b_i y_i\). Their actual output contributions are
\[
 w_i:x_i+b_i y_i,\qquad
 e_i:y_i+a_i x_i+b_i y_i+a_{i-1}y_{i-1}+b_{i-1}x_{i-1},
\]
as directly read from X^0,D^1,D^2. Thus there are six distinct monomial pairs and seven appearances per block (b_i y_i is reused at w_i and e_i). Encode the actual central sum for every output by a chain of true multiplication factors starting at I, with fresh actual product result variables per term. Pin anchor-coordinate ends to identity and quotient-coordinate ends to R². All local factor input/output variables are distinct in that factor, and repeated semantic commutator uses and the common identity are realized by the actual occurrence clone equality paths.

As in the previous compiler proof, all group quotient equations determine inverse and computed product coordinates and leave the 4r free generator quotient bits unconstrained before the final obstructions; pinned rotation explicitly sets the one needed quotient constant. Center elimination solves every inverse and fresh product center with its actual unit coefficient, then leaves precisely the displayed output polynomial pins. This is therefore a verified exact chart, not merely an abstract pencil treated as a source without semantic backfill. All true chart words extend by actual group operations and private physical truth-table helpers.

Counts: \(g=4r+1\) generator groups including the pinned rotation, g inverse groups, one shared I, \(H=6r\) distinct commutator pairs (three intermediate variables each), \(Q=7r\) output-chain term results. There are
\[
 M=g+3H+Q=29r+1,\qquad
 G=2g+1+3H+Q=33r+3
\]
actual semantic multiplication factors and actual group variables respectively. There are 4r axis unary factors and 2r+2 singleton unary factors (2r output targets, I and the pinned rotation). Give each actual factor incidence a separate true categorical occurrence packet, and join packets of the same semantic variable into a true equality occurrence path as in C4. Then
\[
 K=3M+4r+2r+2=93r+5,\qquad K-G=60r+2
\]
occurrence packets and equality paths' edges.

Use exactly the previously verified C4 physical proper-OR3 truth encoding: 41 actual Boolean variables and 62 rows per packet; 448 actual forbidden triple rows per multiplication; 56 private helpers and 112 rows per equality; eight helpers and 16 rows per axis restriction; 14 helpers and 28 rows per singleton. This yields
\[
 \begin{split}
 n_{\rm Bool}&=41K+56(K-G)+8(4r)+14(2r+2)=7233r+345,\\
 m_{\rm OR3}&=62K+112(K-G)+448M+16(4r)+28(2r+2)=25598r+1038.
 \end{split}
\]
Each actual indicator has occurrence degree at most 99 and private helpers at most four, proper distinct signed rows as in the same true compiler. The physical source is connected through the shared identity and attached inverse/output chains, actual equality paths between occurrence packets and their local helpers. Every accepted profile has the exact true group and physical Boolean backfill, verified on all actual rows. The carrier is deliberately structured and easy, NOT exact5 and no source or native logarithmic girth claim is made. No arbitrary blind parser or new raw replay is asserted.

## Scope

This is a genuine dual/common-carrier and mixed profile rank acquisition theorem for verified actual independently controlled small column blocks. Pure TOP is deterministic linear/partition matroid optimization on a real kernel. Mixed STAR/TOP is structured independent row/column polynomial identity testing with polynomial auxiliary field and true actual option recovery; no extension field values become source bits. The strict TOP physical carrier exceeds the applicability of the pure STAR/common-anchor test and prior h,b parameter bounds, while remaining an easy semantic control. Pairwise intersection and the independent width-two projector decomposition may both fail on a general source chart. The all-rank-two constrained maximum is intentionally not arbitrary maximum row rank when p>m; rank-deficient true target feasibility and raw source recognition remain separate. No NP inclusion or general source complexity claim.

Independent root semantic TOP control: all four local matrices have rank two, their common image intersection is zero, and aggregate carrier dimension is three. Exhaustive actual semantic control enumeration at r=2,3,4,6 used 16,64,256,4096 control words, respectively. Full-rank counts were 11,33,95,791; target-consistent natural fibers 12,39,128,1404. These confirm the strict TOP rather than STAR scope and the stated upper-bound direction for random consistency. r=2 is an additional finite semantic check beyond the main carrier's r>=3. No raw physical compiler check or general source claim. Root will archive replay.

Additional independent root check on mixed STAR/TOP rank identity: 100 deterministic finite GF2 instances, 3,600 actual independently selected row/column options. In every case the augmented stacked matrix rank minus the number of TOP rows equaled the direct image/restriction rank. This checks the algebraic rank reduction, not a physical compiler replay or randomized PIT implementation.
