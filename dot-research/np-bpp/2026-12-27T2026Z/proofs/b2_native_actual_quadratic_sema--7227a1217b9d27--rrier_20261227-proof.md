# Common-anchor contraction for independent width-two actual Jacobian blocks
2026-12-27 | B4 | Pure mathematics | Structured many-block extension of the actual quadratic semantic affine-fiber solver

The independent-column and bounded-exceptional-width theorems do not handle many independently controlled two-column blocks when no rank-one column projector exists. This new rule treats a measured common-anchor line in each width-two block. It acquires exact maximum rank among choices where all such blocks stay rank two, by actual low-weight Boolean option banks and one quotient linear/partition matroid intersection. Full-column-rank recognition is then exact in particular. It can work with a linear number of width-two blocks even when both previous dimension parameters are linear. A strict connected actual D4 cycle-SDR semantic carrier is given, with a mechanical Boolean algebra block acquisition and exponentially rare random fibers. No general source structure is assumed.

## 1. Actual independent blocks, verified by projectors

Use the actual verified quadratic profile map P, a common isotropic direction space S, its actual affine Jacobian J(a)=J_0+\(\mathcal M(a)\), and genuine image V=im\(\mathcal M\subseteq\operatorname{Hom}(S,Y)\) from the previous C4/B4 notes. The requirement is still a true profile equation \(P(a+Sy)=b\) with exact original physical backfill. No arbitrary source is presumed to have this chart.

Suppose we have an actual verified complete orthogonal idempotent family \(E_1,\ldots,E_t\) in the RIGHT-stabilizer of V (each \(VE_i\subseteq V\)), summing to identity, with every \(r_i=\dim\operatorname{im}E_i\) equal to one or two. All identities and inclusions are checked by exact binary matrix operations on actual V bases. Such projectors need not be central and need not be discoverable on an arbitrary chart. The strict carrier below supplies a separate mechanical acquisition through a Boolean algebra.

Choose actual bases of im E_i giving the associated column blocks. Because \(X=\sum_i XE_i\) for every X∈V and these terms have disjoint column supports, the variation image decomposes exactly as
\[
 V=\bigoplus_i VE_i.
\]
Store actual control preimages of bases of each block (using the Gaussian right inverse on V). Thus independent choices of a true variation in every affine block option set are simultaneously realizable by a single actual control a: add their stored preimages. Conversely every actual affine Jacobian has one such block decomposition. This actual independence is essential, not assumed from visual blocks or separate marginals.

For block i write its affine matrix options as \(X_i(z)=C_i+\mathcal M_i(z)\) with z ranging over all coordinates of an actual variation image basis (dimension d_i). It has r_i actual columns. The full rank of the concatenation is the actual Jacobian rank. The current goal is maximum rank with every width-two block itself rank two (when feasible). This goal includes exactly all potential FULL-COLUMN-RANK matrices if p=dim S<=dim Y; in square p=dim Y it includes all full-row-rank matrices too. For general p>m a full-row-rank solution might use some rank-one width-two blocks, so our constrained maximum is only a sufficient fullrank acquisition criterion there.

## 2. Mechanical common-anchor intersection from true low-weight profiles

For each width-two block i, enumerate its actual controls z with Hamming weight <=2 in its variation basis (zero, actual singletons, actual pairs). Each is a genuine affine option with a real preimage. Inspect which resulting matrices have rank two.

The existence of a rank-two matrix anywhere in the full affine option set is exact from this bank. Indeed any nonzero 2 by 2 row minor of a two-column matrix of affine-linear entries is a Boolean polynomial of degree at most two in its actual controls. A nonzero Boolean function of degree <=d has a nonzero evaluation on some vector of weight <=d: reduce to multilinear form and express any nonzero support coefficient as the GF2 sum of the evaluations at indicator vectors of all its subsets. Thus if no listed option has rank two, no actual block option at all has rank two. There is then no matrix satisfying our constrained all-rank-two problem (and no full column rank). This is not a generic source NO.

For a block whose list has rank-two options, compute their actual common column-span intersection
\[
 L_i=\bigcap_{\substack{z:\ |z|\le2\\\operatorname{rank}X_i(z)=2}}
           \operatorname{im} X_i(z).
\]
This is a small linear subspace mechanically obtained by Gaussian intersections. In fact it equals the intersection of the image spaces of ALL actual rank-two matrix options of that block, even if there are exponentially many. One inclusion is immediate. For the other, take any nonzero w∈L_i. If some actual rank-two X_i(z*) does not contain w in its column span, its augmented matrix [X_i(z*)|w] has rank three. Some 3 by 3 row minor is nonzero. Its determinant is of Boolean degree at most two in z because the third column w is fixed. The same low-weight nonvanishing argument gives a rank-three augmented matrix at a listed z of weight <=2. Its two original columns necessarily have rank two, violating w∈L_i. This contradiction proves the equality. If the output dimension is below three, a rank-two image already fills it, and the same equality is immediate. The zero vector always belongs to the intersection.

**Common-anchor condition.** The measured space L_i is nonzero for every width-two block. Then choose any actual nonzero vector w_i∈L_i (called an anchor). It belongs to every genuine rank-two option's image space, regardless of signs, affine offsets, or which local control realizes it. This is an actual verified shared image line, not a common matrix column or hidden label, and the theorem skips/returns UNKNOWN when it fails. The proof only requires this common line; it does not assume all rank-one or zero options contain it.

## 3. Exact constrained maximum via a stronger finite bank and quotient matroid intersection

For optimizing global rank while preserving actual rank two of every width-two block, form the slightly stronger finite option bank for each 2-column block by enumerating actual controls of weight <=4 in its image basis and retaining rank-two options. For each one-column block use the actual weight<=1 options (zero and basis variations) as before. The factor four matters for constrained maximum rank, not just individual rank detection.

**Completeness of the finite banks.** Suppose an actual whole Jacobian satisfying all the required width-two ranks has the maximum achievable constrained rank R. Pick a nonzero R by R minor of this whole actual matrix. Consider one width-two block with all other block controls fixed. Its contribution to this chosen minor is a Boolean polynomial of degree at most two in its own actual controls, since at most two of its columns occur. Choose also a nonzero 2 by 2 minor of that local block (there is one because this solution has block rank two). The PRODUCT of the two minor polynomials is degree at most four and nonzero at the current actual control. Reduce it to its equivalent multilinear Boolean polynomial. The low-weight nonvanishing lemma gives a control of weight <=4 at which BOTH minors remain nonzero. Replace this block by that actual option. All other local block ranks are unchanged and the same selected global minor remains nonzero. Proceed sequentially through all width-two blocks, and through one-column blocks using only the global minor of degree<=1 (their rank-one is not constrained). The product witness is local to the block being changed; previously replaced blocks remain fixed. This gives a whole matrix using only the finite actual option banks, preserving every required local rank and global rank at least R. Thus these banks contain a genuinely global optimizing choice. For an exact full-column-rank goal a global full-column minor itself already forces each local rank two, so the width-two banks of weight<=2 alone suffice. The weight-four version covers the stronger constrained maximum.

Now let
\[
 A_0=\operatorname{span}\{w_i:\text{width-two blocks }i\}\subseteq Y
\]
be the actual shared-anchor span. Anchors need not be independent for the constrained max problem; their actual rank is computed. For each retained rank-two option of block i, choose one of its two actual column vectors \(v_i\) outside \(\operatorname{span}(w_i)\). Such a column exists, and its image together with w_i spans the entire actual option's two-dimensional image. Retain the original matrix option and its actual control preimage along with this representative. For a one-column option the representative is its actual column vector. Project every listed representative to \(Y/A_0\) by Gaussian. Label it with its actual block i (distinct actual options/blocks remain distinct ground elements even if their projected vectors agree).

For ANY full selection of such options satisfying the local rank constraints, its whole Jacobian's column span is exactly
\[
 A_0+\operatorname{span}\{v_i:\text{one representative per selected block}\}.
\]
This identity holds because every width-two option contains its anchor and is spanned by anchor plus its stored representative, and every one-column option is included in the displayed span. Thus maximum attainable rank over the finite option banks is exactly \(\dim A_0\) plus the maximum number of independent projected representatives, with at most one per block. Compute the latter by ordinary polynomial-time actual linear matroid intersection with the partition matroid by block labels. Extend its chosen independent representatives to a FULL option selection by any retained rank-two option for each unused width-two block (they exist by Section 2), and any option for each unused single column. This cannot decrease the obtained rank, and by maximality cannot exceed its constrained optimum. Combine actual stored controls by the verified independent projector decomposition and thereby obtain the actual maximum constrained Jacobian rank.

The entire computation is deterministic polynomial in actual chart size: each listed block bank has at most \(\sum_{j=0}^{4}\binom{d_i}{j}\) actual options and the actual quotient linear/partition matroid intersection is polynomial on their total explicit size. The number of width-two blocks and their total coupled residual image rank may be linear or larger. No generic bound on h or residual column width b from preceding theorems is required for this rule.

If a full-column-rank Jacobian exists, every width-two block has rank two, so the algorithm acquires it exactly. For square p=dim Y this is an exact existence/maximum-fullrank acquisition of a surjective affine fiber; if square/fullcolumn goal fails, there is no such fiber on the fixed S. For general p>dim Y the maximum over all actual matrices might require some rank-one options, so failure to reach full row rank here excludes the stated all-width-two-rank2 family only. Even failure of ANY fullrank fiber does not exclude the true target profile on rank-deficient fibers. When the obtained matrix has full row rank, solve its true equation \(J(a)y=b-P(a)\) by Gaussian, and verify original actual backfill. No source-wide theorem follows from the anchor criterion.

## 4. Strict many width-two blocks, unavoidable h and b linear, and exponential random fiber rarity

Let r>=3 and take output space Y=GF2^{2r}, with independent actual anchor basis \(w_1,\ldots,w_r\) and independent quotient basis \(e_1,\ldots,e_r\) (r indices considered cyclically for e). There are r actual Boolean control bits a_i and 2r fiber bits x_i,y_i, with one local two-column block per i. Define its actual affine matrix options by
\[
 J_i(0)=[\,w_i,\ e_i\,],\qquad
 J_i(1)=[\,e_{i+1},\ w_i\,].
\]
Thus both actual options have rank two and contain the anchor w_i. The actual quadratic profile giving this pencil is
\[
 P(a,x,y)=\sum_i
   \left[w_i x_i+e_i y_i+
    a_i(w_i+e_{i+1})x_i+a_i(e_i+w_i)y_i\right].
\]
Specify target b with all anchor coordinates zero and all quotient coordinates one. The pure (x,y)-direction space S is a verified common isotropic space: all terms are linear in these directions or bilinear between a controls and directions. It has p=2r=dim Y. The derivative variation image is the span of the r actual block matrices
\[
 D_i=[\,w_i+e_{i+1},\ e_i+w_i\,]
\]
supported on their own two columns. Each D_i has rank two; their variation controls are independent and have disjoint column supports.

**Prior parameter separation.** Any nonzero variation in V contains at least one such nonzero rank-two block, so has total rank at least two. Thus V contains no nonzero rank-one matrix at all (invariant under ANY invertible column basis change). Any matrix supported on a single column has rank<=1; therefore all V_j=0 in every column basis, and the earlier coupled image residual h=dim V=r is unavoidable. Furthermore the common kernel \(\bigcap_{X\in V}\ker X\) on S is zero, because the individual D_i is injective on its two local columns. If a rank-one projector E belonged to the right-stabilizer, every XE would be in V and have rank<=1, hence XE=0 for all X. Its nonzero image would be contained in that common kernel, contradiction. Therefore even the maximum rank-one bank of the preceding theorem has k=0 and exceptional width b=p=2r. Both older measured exponents (2^h or N^{O(b)}) are large on this exact chart, whereas the current common-anchor rule is polynomial.

**Actual block acquisition, basis invariant for this S.** Its RIGHT-stabilizer algebra is exactly the Boolean algebra of the r block-scalar endomorphisms, conjugate under any actual column basis description. To prove this in the natural local bases, write T as 2 by 2 block matrices T_{ij}. For each basis variation D_i supported on local block i, the product D_i T must belong to V, hence in block j its image matrix must be either zero or D_j. When i≠j, the whole column span of D_j cannot lie in that of D_i, since D_j has a column with nonzero coefficient on the distinct actual anchor w_j while D_i has no such coordinate. But D_i T_{ij} has image contained in span D_i. Thus it must be zero for i≠j, and injectivity of D_i forces T_{ij}=0. For j=i, D_i T_{ii}=0 or D_i forces T_{ii}=0 or I. Conversely all these scalar block-diagonal maps preserve V, so the characterization is exact. Under arbitrary coordinate changes of S the right-stabilizer conjugates to this algebra; row basis changes of Y leave the algebra defining condition unchanged.

This gives a particularly simple mechanical acquisition without supplied natural block labels. Compute the actual right-stabilizer by Gaussian as in the earlier notes. Its actual basis elements satisfy T_i²=T_i and commute pairwise, verified by matrix arithmetic (for a general A these tests need not pass). For a commuting idempotent basis over GF2, all its elements commute and are idempotent. Simultaneously split the actual column space along kernels and images of these basis idempotents, refining previous blocks by each basis element's restriction; commutation ensures each previous block invariant. The projectors onto the resulting nonzero joint eigenspaces are actual products of basis idempotents or their complements, hence lie in the right-stabilizer, are orthogonal, and sum to I. In this carrier these joint eigenspaces are precisely the r local two-dimensional blocks up to internal basis change: distinct natural blocks have different scalar eigen-sign patterns for some basis element, since the span of the basis contains every natural block projector. Within a natural block every algebra element is scalar. Thus the verified acquired blocks all have width two and the above common-anchor criterion holds independent of their internal basis. In a general chart this Boolean split may fail or have other block dimensions; no generic block acquisition asserted.

**Actual rank and solution.** After contracting the independent anchor span, the two options in each natural block yield respectively the quotient vector e_i or e_{i+1}. Full rank holds precisely when their r selected vectors cover all r quotient basis vectors. With r choices this means each e_j chosen once, which is equivalent to \(1-a_j+a_{j-1}=1\) in integer counts, hence all a_i equal cyclically. Thus exactly TWO controls yield full rank out of \(2^r\). The target b has every quotient coordinate one; if any e_j missing, it is outside the actual column span (all other columns project to other quotient coordinates or zero). Therefore on this actual S a random parallel-fiber solver, even permitting rank-deficient consistency, succeeds with probability exactly \(2^{1-r}\). The common-anchor quotient-matroid solver deterministically selects independent quotient representatives using the actual option lists and solves the true profile by Gaussian. This is an explicit easy cycle-SDR chart, not a claim that the structured source is intrinsically hard.

## 5. Physical connected proper bounded-occurrence D4 realization

We realize this strict profile with the SAME previously verified C4 D4 arithmetic occurrence-packet compiler, not by assuming an abstract quadratic chart is an arbitrary SAT source.

Use r free rotation-axis generator groups A_i with actual quotient bits a_i, and 2r free second-axis generators for actual x_i,y_i. Use one additional pinned rotation generator A_* = r (here r on the right denotes the D4 group rotation element of order4, not the number of blocks; denote it R in this paragraph to avoid ambiguity). Its actual quotient control bit is one. Use a distinct inverse group for every generator, with true ordered inverse multiplication to ONE shared pinned identity I. For every pair of a rotation generator (including A_*) and a second-axis generator whose monomial is used, compute its actual central commutator by the same three true product factors of the C4 compiler. Its central exponent bit equals the product of their actual quotient bits by the D4 commutator formula. Thus A_* commutators realize precisely the needed linear x_i or y_i terms.

For each i, the four distinct monomial pairs are \(a_i x_i,a_i y_i,1\cdot x_i,1\cdot y_i\) (the latter two use the pinned rotation A_*). Actual output anchor coordinate w_i uses the three terms
\[
 x_i+a_i x_i+a_i y_i,
\]
and actual quotient coordinate e_i uses
\[
 y_i+a_i y_i+a_{i-1}x_{i-1}.
\]
Starting at the shared identity, build the actual central product chains for these terms, with a new actual group result per chain step, and pin each anchor-coordinate chain end to identity and each quotient-coordinate chain end to R². Every local multiplication uses distinct actual semantic input/output groups; the one shared commutator per reused monomial and the identity are fanned out by true occurrence clones. Actual quotient/center elimination after the pinned rotation and identity fixes only the intended constants, solves each inverse center and forward product center with its actual unit coefficient, and leaves exactly the displayed output sums as the target singleton constraints. The generator quotient bits a_i,x_i,y_i remain the free chart coordinates. Every solution of the displayed profile backfills all actual group operations for arbitrary free generator centers and the fixed pinned generator. Conversely the actual multiplication/equality/domain factors force the displayed profile. Thus the chart is a true semantic chart, not a fabricated matrix example detached from physical clauses.

There are g=3r+1 group generators (including the pinned one), g inverse groups, one shared identity, 4r distinct commutator pairs (three intermediates each), and 6r actual monomial appearances in the output chains (one fresh product result each). Thus the actual number of semantic multiplications and group variables are
\[
 M=g+3(4r)+6r=21r+1,\qquad
 G=2g+1+3(4r)+6r=24r+3 .
\]
There are 3r axis unary restrictions and 2r+2 singleton restrictions (2r output targets, shared identity and pinned rotation). As in the verified C4 compiler give every actual semantic factor incidence its distinct physical eight-state occurrence packet, joining occurrence packets of each semantic group by a true equality path. The counts are
\[
 K=3M+3r+(2r+2)=68r+5,\qquad K-G=44r+2
\]
actual packets and equality wires. All semantic groups have at least one actual factor incidence. The shared identity joins all inverse factors and output product chains, guaranteeing connected semantic incidence and, through the actual clone paths and packet factors, connected physical incidence.

Use the C4 verified physical onehot/Latin/equality/unary encoding (41 Boolean variables and 62 proper rows per packet, 448 rows per multiplication, 56 private helpers and 112 rows per equality, eight helpers and 16 rows per axis unary, 14 helpers and 28 rows per singleton). This gives the exact physical sizes
\[
 \begin{split}
 n_{\rm Bool}&=41K+56(K-G)+8(3r)+14(2r+2)=5304r+345,\\
 m_{\rm OR3}&=62K+112(K-G)+448M+16(3r)+28(2r+2)=18656r+1038 .
 \end{split}
\]
Every actual row has three distinct variables; all signed rows distinct by packet/tuple/helper IDs; the verified source degree bound 99 holds on each indicator (actual onehot occurrences, at most one original factor and at most two equality factors) and private helpers have degree at most four. The connected actual source is not exact5 and does not claim increasing source or native girth. Every accepted word is independently verifiable on every actual physical row by the true group-factor and private-helper backfill. The verified semantic chart/layout is used (no arbitrary blind recovery claimed), but no hidden solution or chosen optimal block control is supplied. No raw experiment is asserted.

## Scope

Common-anchor Intersection is an exact, polynomial recognition of a nonzero line shared by ALL rank-two options of an independently controlled actual width-two block. Contracting these anchors reduces the constrained maximum Jacobian rank to a genuine quotient linear/partition matroid intersection, with exact low-weight option-bank completeness. It covers many width-two blocks without a generic small exceptional-width or large-rank assumption, but requires an actual block decomposition and the measured anchor condition. The strict cycle SDR carrier provides these mechanically on its verified chart, and is easy by other semantic methods too. Neither this rank criterion nor the prior nonlinear semantic chart methods are asserted universal source/NP/QP/BPP algorithms.

Independent root exact semantic-matrix cycle control: for r=2,3,5,8, all 4,8,32,256 actual control words respectively were checked. Each stock had exactly two full-rank controls and exactly two target-consistent fibers; every nonzero image variation had rank at least two, minimum two, confirming the absence of rank-one variations. These checks validate the actual stated semantic matrix equations (including r=2, though the main carrier states r>=3), not physical compiler raw rows or general source structure. Root will archive independent replay.
