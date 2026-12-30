# Verified local option-containment matroids for actual independent bounded-width Jacobian blocks
2026-12-27 | B4 | Pure mathematics | Exact actual rank beyond the STAR/TOP condition

The STAR/TOP rank algorithms cover measured pairwise-intersecting rank-two image options. They are not necessary for all tractable block charts. Here a different exact local property is acquired directly from an actual finite option bank: the independent vector subsets which extend inside ONE genuine option image form a matroid. Checking this property is polynomial for fixed block width. A direct-sum local matroid intersected with the actual global linear matroid then optimizes the complete Jacobian rank, INCLUDING rank-deficient local options if desired. An explicit connected proper OR3 D4 arithmetic source has disjoint rank-two option planes, neither STAR nor TOP, unavoidable linear coupled image rank and exceptional width, but its verified local option matroids are simple partitions and the exact solver succeeds. No generic option matroidality is claimed.

## 1. Verified actual independent block options and finite-rank completeness

Keep the actual quadratic semantic chart, common isotropic S, affine-fiber profile matrix \(J(a)=J_0+\mathcal M(a)\), its actual variation image V and real physical backfill. Suppose the actual column space has been split into a verified projector family preserving V, so that the affine block options are genuinely independent:
\[
 J(a)=[X_1(z_1)\mid\cdots\mid X_t(z_t)],\qquad
 X_i(z_i)=C_i+\mathcal M_i(z_i),
\]
where \(r_i\) is the actual width of block i and the parameters z_i span its actual image-variation basis. This decomposition and actual simultaneous preimage property follow from the right-stabilizer projectors as previously proved, or can be verified directly. For each block store actual control preimages of its image basis; combining choices is by actual summation of preimages in the verified chart. There is no assumption that original truth variables are disjoint across block controls, only exact independent matrix image spaces.

Define \(w=\max_i r_i\). For block i create a finite bank \(\mathcal X_i\) containing its actual options at all control vectors of Hamming weight <=r_i (or a larger measured bank, e.g. weight<=2r_i). Every listed matrix is genuine. If requiring a local full-rank constraint, use the weight<=2r_i bank and discard matrices violating that constraint; in the primary theorem no such requirement is imposed and rank-deficient options remain allowed.

The elementary low-degree nonvanishing argument gives exact completeness of the finite banks for the GLOBAL maximum rank. Take an actual maximizing whole matrix and a nonzero rank-sized minor. Fix all but one block's controls. This minor is a nonzero Boolean polynomial in that block's controls of degree at most its column width r_i. After Boolean multilinear reduction, a nonzero coefficient on a support I, |I|<=r_i, is the GF2 sum of evaluations at all subset indicators of I. Hence a low-weight actual control preserves the same minor. Sequentially do this for every block, keeping the chosen minor nonzero and all prior block controls fixed. Thus some selection from the finite banks attains the actual unconstrained maximum rank. If a local full-rank constraint is required, preserve also its actual nonzero local rank minor by considering the product polynomial (degree<=2r_i), as proved in the previous common-anchor note. The finite-bank proof is independent of whether any local option matroid property holds.

Larger finite banks of genuine choices are allowed; the exactness argument uses inclusion of the mandatory low-weight bank, not its precise size. The local property below is checked on the ACTUAL selected bank. Its success on one bank does not imply it on arbitrary enlargements. The strict carrier here has only three local control bits, so we simply include ALL eight options, within the weight<=2r_i=4 bound.

## 2. Actual local option-containment independence system

For each block form a labeled local ground \(G_i\) consisting of the DISTINCT nonzero ACTUAL COLUMN VECTORS of its finite matrix bank \(\mathcal X_i\). Two options that have an identical column in that block give one vector in its local ground; its actual option incidences are recorded. Identical vectors with different block labels remain different ground elements because their controls differ (global linear independence will recognize their dependence).

Define a subset \(I\subseteq G_i\) to be locally independent exactly if
1. its actual vectors are linearly independent in the output space Y; and
2. there exists ONE actual whole matrix \(X\in\mathcal X_i\) whose actual column image contains EVERY member of I.

Condition 2 is a simultaneous containment test in one genuine option image, not a claim that individually realizable columns can be independently combined inside a coupled block. It is polynomial for each I by enumerating the actual finite bank and testing span containment using Gaussian. A vector in I need not literally be a column of the eventual witnessing option X, only lie in its actual image; the whole actual matrix X is chosen and returned, with its original preimage, so this relaxation of literal column identity is exact for span/rank. Every singleton column vector is trivially locally independent. The empty set is allowed. Each local independent set has size at most r_i.

Optionally the local ground can be enlarged by actual nonzero vectors from the spans of listed options, checking the same simultaneous containment condition. This can be done by enumerating up to \(2^{r_i}\) vectors per option for fixed width. It is not necessary for completeness because all actual original bank columns are already present. Any such enlargement remains safe for the rank proof as long as membership still demands containment in one actual option. It can alter the local matroid property and must be rechecked. In particular the strict carrier below uses the literal column-vector ground only, not the enlarged all-span ground (which may fail exchange). No arbitrary vector can be admitted based only on its separate projection into different options.

The stated system is hereditary. To mechanically check whether it forms a matroid, enumerate all candidate subsets of G_i of size <=r_i, use the definition to retain precisely its independent sets, and verify every exchange axiom:
\[
 I,J\text{ independent},\quad |I|<|J|
 \implies \exists e\in J\setminus I:I\cup\{e\}\text{ independent}.
\]
If it passes, the local system is a true matroid, with the tested definition as its polynomial independence oracle. If it fails, give the actual failing I,J as a certificate only for this chosen bank/ground property, not for a source NO or impossibility of a different matrix basis or backend. In particular pairwise-intersection STAR/TOP is not assumed here and need not follow from the matroid test.

For max block width w, the actual low-weight option banks have size at most \(\operatorname{poly}(N)^{O(w)}=N^{O(w)}\) for input size N and polynomial chart dimensions. The local ground has size at most w times its option count (or an extra factor \(2^w\) for optional span enlargement); exhaustive independent-subset and exchange tests thus cost \(N^{O(w^2+1)}\). This is deterministic polynomial for fixed width, strict quasipolynomial when w=O(sqrt(log N)), with the explicit bound for larger w. If independent lists or a simpler exact local matroid certificate are supplied, one can use their verified oracle instead of this exhaustive exchange test.

## 3. Global exact rank by ordinary matroid intersection

Suppose every actual block passes the preceding local test for its verified finite bank. On the disjoint labeled union \(G=\bigsqcup_i G_i\), put the following two actual matroids:
- the linear vector matroid over GF2 of all actual output vectors, with independence checked by Gaussian (different labels carrying equal vectors are parallel);
- the direct sum of the verified local option-containment matroids, with independence if every local subset satisfies its tested condition.

Use standard polynomial linear/matroid intersection to acquire a largest common independent set I. Its size equals EXACTLY the maximum attainable actual rank of the entire Jacobian (unconstrained, or with the explicit local rank restrictions imposed when choosing the banks).

Proof in both directions:
1. By the finite-bank lemma, some actually attainable full matrix using precisely one listed option per block has the true optimal rank R. Choose R linearly independent ACTUAL columns of that matrix. Their vector labels lie in the corresponding block grounds. They are globally independent, and every local subset is contained in that block's one actual chosen option image, so locally independent. Hence the maximum common independent size is at least R.
2. Given any common independent I, for each block select a genuine listed matrix whose image contains the entire local subset \(I\cap G_i\), using the actual membership test witness (if empty, choose any allowed option; the bank must be nonempty). Combining their genuine stored control preimages as verified by the projector decomposition yields a real full Jacobian. Its image CONTAINS every selected actual vector, so actual rank is at least |I|. Thus no common independent set exceeds the actual maximum rank. The acquired result is exactly optimal.

If the true rank attained is full row rank, solve the true affine-fiber equations on this actual acquired control, and independently verify original physical backfill. If not, the result is an exact maximum-Jacobian-rank certificate on this fixed chart/independent block split (and explicit local rank restrictions, if any), not an exact NO for a rank-deficient target profile. The previous fixed-J residual quadratic solver remains possible.

Unlike the STAR/TOP mixed criterion, this local property need not force all local blocks to have full rank, or their rank-two planes to intersect. It is a different measured sufficient structure; STAR/TOP may be useful even if this matroidality fails, and vice versa. No generic proof of either local option system exchange or small-width semantic block structure is claimed.

## 4. Strict actual disjoint-plane non-STAR/non-TOP semantic carrier

The following explicit analytic block pattern has a simple verified local option matroid but fails pairwise-intersection, STAR/TOP, zero-independent-column residual and small-exceptional-width criteria. It was identified during a finite algebraic search over binary local matrices of size 4 by 2; the proof below uses no search assumption or stock-specific tuning. No prior fixed actual hard stock was rerun. The source is an easy structured control, not a hardness instance.

Let r>=3. The output space Y of dimension 2r has disjoint basis families \(u_1,\ldots,u_r\) and \(w_1,\ldots,w_r\), with indices cyclic. There are three actual independent control bits a_i,b_i,c_i per block, and two fiber bits x_i,y_i. Define the two-column actual affine matrix for block i as
\[
 X_i(a_i,b_i,c_i)=
 \left[
 w_{i+1}+u_i+a_i u_i+b_i w_i,\
 w_{i+1}+a_i u_{i+1}+c_i w_i
 \right].
\]
The full actual quadratic profile is the sum of these column vectors times x_i,y_i respectively. Its pure (x,y)-direction space S has dim p=2r and is common isotropic (all profile terms are linear in these directions or bilinear with the independent controls). The actual variation image is independent across these two-column blocks by construction, and the right-stabilizer acquisition below recovers this split without supplied local column labels in its chosen coordinate basis.

### 4.1. Exact local option matroid, disjoint planes

For a particular block abbreviate \(W=w_{i+1}, Z=w_i, U=u_i, U'=u_{i+1}\). These four actual vectors are independent. The two possible cases for its first control are:
- a_i=0: first column W+U+b_i Z, second W+c_i Z;
- a_i=1: first W+b_i Z, second W+U'+c_i Z.

Define two disjoint ground classes
\[
 R_i=\{W,W+Z\},\qquad
 L_i=\{W+U,W+U+Z,W+U',W+U'+Z\}.
\]
Every one of the eight actual matrix options has independent columns, exactly one from R_i and one from L_i. All cross-class pairs occur, since a_i chooses U or U' and b_i,c_i independently choose the two Z offsets in the appropriate order. Their span includes a third nonzero vector, the sum of the chosen R and L vectors, whose W coefficient is zero. That third vector is OUTSIDE the chosen ground, because every ground element has W coefficient one. Thus every two-dimensional option image contains exactly its originally chosen pair of ground vectors. In particular no two vectors from the same class can be independent under the local simultaneous option-containment test. The local tested independence system is EXACTLY the rank-two partition matroid permitting at most one element from each of R_i,L_i. All singleton subsets and the empty set are extendible; this is an entirely analytic exchange certificate.

There are genuinely disjoint rank-two option images: take (a,b,c)=(0,0,0), whose plane is span{W,U}, and (1,1,0), whose plane has nonzero vectors W+Z, W+U', Z+U'. None is a nonzero vector of span{W,U}, using independence of the four actual basis vectors. The aggregate option span has dimension four (recover W,Z,U,U' from the listed columns). Therefore the actual rank-two option family is neither pairwise intersecting nor STAR nor TOP. This strict property is independent of the basis for the two physical columns because option image planes are invariant under invertible local column changes, although the successful literal-ground matroid test itself is asserted in the stated verified natural coordinate basis.

### 4.2. Prior dimension-parameter barriers and algebra block recognition

The genuine variation in block i is
\[
 [\,a_i u_i+b_i w_i,\ a_i u_{i+1}+c_i w_i\,].
\]
If a_i=1, its two columns are independent because their U-family projections are distinct independent basis vectors. If a_i=0, both are multiples of the same w_i. Thus the rank-one local variation matrices lie in the two-dimensional pure-w_i column variation subspace, and every matrix with a_i=1 has rank two. Across all independent blocks, ANY rank-one whole variation must have a_i=0 for every i. Hence the span of all rank-one whole variations has dimension at most 2r. The whole variation image V has dimension 3r. In ANY column basis its independent-column subspace sum consists of rank-at-most-one matrices and has dimension <=2r, so the earlier coupled residual h is at least r, unavoidable. This lower bounds the earlier measured parameter, not arbitrary source solving.

We also show that its actual right-stabilizer is exactly the Boolean algebra of block scalar 2×2 matrices, giving a mechanically recovered width-two split with no rank-one projector. In the natural block basis put \(D_i=[u_i,u_{i+1}]\) on block i (a variation from a_i=1,b_i=c_i=0). For any candidate right-stabilizer T with 2×2 blocks T_{ij}, the jth block of the product of the i-local D_i variation and T is D_i T_{ij}. It must lie in block j's actual variation space. If T_{ij} has rank one, its image D_i T_{ij} has rank one and is entirely in the U-family subspace, whereas every rank-one variation in block j lies entirely in span(w_j) in the disjoint W-family; impossible. If T_{ij} has rank two, its image is a rank-two pure-U block, which among the actual block-j variations is possible only at \(a_j=1,b_j=c_j=0\), namely D_j. This requires \(\operatorname{span}(u_i,u_{i+1})=\operatorname{span}(u_j,u_{j+1})\), impossible for distinct i,j when r>=3. Thus T_{ij}=0 for i≠j. For i=j the same comparison forces D_i T_{ii} either D_i or zero; injectivity of D_i yields T_{ii}=I or 0. Conversely all independently selected scalar block actions preserve V. Therefore the actual stabilizer is conjugate to GF2^r with each primitive factor acting on two columns, and contains no rank-one idempotent. The previous maximum fully separated column bank has k=0, exceptional b=p=2r.

As in the previous Boolean-stabilizer cycle carrier, compute the actual algebra A by Gaussian, verify all its basis matrices commute and are idempotent, and simultaneously split their actual kernel/image eigenspaces. The genuine resulting orthogonal projectors are products of these basis idempotents and complements. In this carrier they are exactly the local two-dimensional blocks up to internal basis choice, since the algebra contains every natural block-scalar projection and its elements act as scalars on each block. Thus the block decomposition is mechanically acquired on arbitrary coordinate descriptions of this fixed S. For the LOCAL MATROID TEST choose the stated verified natural block bases (or any acquired bases where the actual test passes). We do not claim that every internal basis returned by algebra splitting has the same literal-column matroid property or provide a generic basis optimizer. Within a two-dimensional block there are only six invertible binary basis changes, so testing all local internal bases for this property is also constant overhead; a natural basis exists among them. These independent changes keep the verified block decomposition and do not mix controls across blocks. Hence on this carrier starting from arbitrary chart coordinates and the corresponding verified S, the algebra block split followed by testing six local bases per block finds genuine local partition-matroid charts. No supplied hidden local optimal control is used.

### 4.3. Fullrank and strict random-fiber comparison

At a_i=b_i=c_i=0 for all i the chosen pairs are [w_{i+1}+u_i,w_{i+1}], whose combined span is full Y since it contains the actual bases u_i,w_{i+1}. Thus there is a true full-row-rank fiber. The local option matroid/global linear intersection solver mechanically acquires one without being supplied that control.

Choose the target actual output with every U-family coordinate one and W-family zero. For any fixed actual controls, an R-column has zero U projection, while its paired L-column has U projection exactly u_i when a_i=0 or u_{i+1} when a_i=1. If any U basis coordinate is missed by all these choices, the target is outside the entire column span. With r choices around the actual cycle, covering all r U coordinates requires each exactly once; equivalently \(1-a_i+a_{i-1}=1\) as integer contribution counts, so all a_i equal. Therefore the success probability of uniform natural parallel-fiber selection (including rank-deficient consistent fibers) is at most \(2^{1-r}\), independently of the b,c controls. This is a strict sampling-backend comparison on the verified chart, not a lower bound on other semantic algorithms.

## 5. Actual connected bounded-occurrence proper OR3 D4 implementation

Use the same C4 verified D4 ordered group arithmetic and physical occurrence packet compiler as in the previous controls. This exact profile has r triples of free rotation-axis generator bits a_i,b_i,c_i, and r pairs of free second-axis generator bits x_i,y_i. Include one additional pinned rotation group A_* = R (the actual group rotation of order four, quotient bit fixed one). All original free generator center bits arbitrary. For each generator create its actual distinct inverse group, with actual inverse multiplication to a SINGLE shared pinned identity I. The true commutator of one rotation and one second-axis generator produces the central bit equal to their quotient-bit product, realized by C4's three actual forward product factors.

For each local block the actual polynomial terms are exactly
\[
 \begin{split}
 P_i={}& x_i(w_{i+1}+u_i)+y_iw_{i+1}
       +a_i x_i u_i+a_i y_i u_{i+1}\\
      &+b_i x_i w_i+c_i y_i w_i .
 \end{split}
\]
There are six distinct generator-product pairs per block: \(1\cdot x_i,1\cdot y_i,a_i x_i,a_i y_i,b_i x_i,c_i y_i\), where constant one uses the shared pinned A_*. There are seven appearances across output coordinate sums (the linear x_i term is used in two output coordinates). For each distinct pair compute its actual commutator; reuse its genuine categorical value via occurrence equality clones. Build for every output coordinate its actual central-product chain starting at I, one fresh group per term. Pin U-family output ends to R² and W-family ends to identity. Every actual multiplication has distinct semantic input/output groups within the factor (fresh inverses, products and chain results as in the verified compiler). Actual quotient and center elimination after the pinned identity and rotation uses each inverse/product center as its fresh pivot, leaving exactly the displayed bilinear/linear output constraints as the final singleton pins. All actual free generator quotient coordinates remain the stated chart coordinates. Every satisfying chart profile extends by true group evaluation, and every exact physical Boolean solution projects to a genuine such profile.

Exact counts follow the same C4 physical compiler. There are \(g=5r+1\) generator groups including the pinned one, g actual inverse groups, shared I; \(H=6r\) distinct commutator products with three intermediates each and \(Q=7r\) central-chain term results. Thus
\[
 M=g+3H+Q=30r+1,\qquad
 G=2g+1+3H+Q=35r+3
\]
actual semantic multiplication factors and actual semantic group variables. There are 5r axis unary restrictions and 2r+2 singleton restrictions (2r target ends, I and A_*). Use one actual categorical occurrence packet per actual factor incidence, with true equality occurrence paths:
\[
 K=3M+5r+2r+2=97r+5,\quad K-G=62r+2 .
\]
Using the verified C4 packet and factor encodings (41 Boolean vars/62 proper rows per packet;448 rows per multiplication;56 helpers/112 rows per equality;8 helpers/16 rows per axis;14 helpers/28 rows per singleton) gives
\[
 \begin{split}
 n_{\rm Bool}&=41K+56(K-G)+8(5r)+14(2r+2)=7517r+345,\\
 m_{\rm OR3}&=62K+112(K-G)+448M+16(5r)+28(2r+2)=26534r+1038 .
 \end{split}
\]
Every actual indicator has degree at most 99, every private helper at most four, and every physical row is proper distinct signed OR3 by the same fresh actual packet/tuple/helper encoding. The physical source is connected via its shared pinned identity and attached actual inverse/product chains, true equality occurrence paths and local helper incidences. It is not exact5 and has no increasing girth claim. Every returned exact profile has independently verifiable physical true backfill. The verified layout/chart is used, not a general arbitrary-source recognition theorem.

## Scope

The local option-containment matroid criterion is a real exact bounded-width algorithm that can handle disjoint option planes and even rank-deficient local choices, provided the ACTUAL finite bank/ground passes hereditary-exchange recognition. The strict physical carrier demonstrates structure beyond the previous STAR/TOP and small h/b measured criteria, while being easy by visible semantic methods. General actual local systems may fail exchange, and not all nonlinear charts have independent bounded-width projector blocks. Neither this recognition nor its easy carrier proves NP⊆QP/BPP or a source hardness lower bound.

Independent root exact semantic control: local ground had six actual column vectors and exactly all eight cross-class R/L pairs; each pair's sum is outside that ground, true disjoint option planes occur, and aggregate span dimension four. Global r=3,4,5 complete enumeration covered 512,4,096,32,768 actual controls. Full-rank counts 112,480,1,984 and U-allones-target feasible counts 120,496,2,016; every target-feasible control had all a_i equal as required. These are exact actual matrix/profile checks, not physical compiler raw-row replays or timing benchmarks of matroid intersection. Root archives its independent replay.
