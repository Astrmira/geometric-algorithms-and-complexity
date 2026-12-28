# Geometry-free exact partition gluing by complex unary orbit averaging and rational recovery

Status: constructive conditional strengthening of the preceding full physical weighted surface partition and verified mixed graphic/cographic triangle/star sum-tree. The facial/star conditions are removed, and arbitrary-size ports with complete quotient type panels are handled. Only a measured verified code tree with local exact complex-unary partition capability is assumed, not universal acquisition of such a tree. No NP inclusion. The new algebraic observation is a dense image of symmetrized separable unary factors over complex numbers, followed by controlled exact rational recovery; the general completeness condition is also necessary for UNIVERSAL approximation by one such product. Standard Fourier, monomial exponent inversion, rational approximation and Pfaffian tools credited.

Predecessor: b4-native-actual-complete-projected-dual-cut-code-full-odd-weighted-partition-physical-private-elimination-surface-Pfaffian-mixed-graphic-cographic-triangle-star-port-tree-large-exception-rank-grid-disk-loggirth-conditional-20261228-proof.md, especially §§3–4. Its exact actual signature/private elimination, full code tree projection multiplicity, and signed/complex-compatible surface dimer method apply here. Primary dimer backend Cimasoni–Reshetikhin, Theorem 5.3, https://arxiv.org/abs/math-ph/0608070. Its Pfaffian polynomial identity works for Gaussian rational weights as well as real rational.

Important direct prior: L. A. Goldberg and M. Jerrum, A Polynomial-Time Algorithm for Estimating the Partition Function of the Ferromagnetic Ising Model on a Regular Matroid, https://arxiv.org/abs/1010.6231, Theorem 1 and Lemma 11/Corollary 12 (primary PDF https://arxiv.org/pdf/1010.6231). They already absorb special ferromagnetic 3-sum signatures by a triple-parallel graphic gadget with nonnegative edge weights, yielding an FPRAS on arbitrary regular matroids for nonnegative q=2 Tutte activities. We credit that actual prior, not claim first 3-port partition gluing. Our arbitrary real/signed quotient table may violate their ferromagnetic signature inequalities, and complex unary orbit approximation plus controlled exact rational recovery, general complete-type ports and toric necessity are the distinct scope. Native signed dual/affine odd partition is not directly their nonnegative-activity problem.

## 1. Full actual port invariant and its mechanically measured quotient

Same local code tree setup: each piece K_i is a supplied verified binary linear code on actual owned coordinates and disjoint virtual port sets, one per neighboring piece; adjacent ports have fixed labelled bijection. Let E be the linear tuple space of local codewords with all matched port coordinates equal. Verify by complete Gaussian elimination that π(E)=K, the actual homogeneous target kernel on owned coordinates, and set d=dim E−dim K. The actual affine target x0+K uses unary factors on y bits by f_i(y)=f_original(x0_i+y). Original factors owned once. Thus tuple partition divided by 2^d is exactly the actual desired partition (constant linear fiber cardinality).

For a port T on a tree edge, compute endpoint shortening spaces

    W_i = { t in GF2^T : extension by 0 outside T belongs to K_i },
    W_j = analogously, in the common port label order,
    W = W_i ∩ W_j,    Q=GF2^T/W,    r=dim Q.                     (1)

All are exact Gaussian computations. This W is maximal common supported port subspace. A child-subtree conditional table M_T(t) is invariant under t→t+w for every w∈W: flip only the top local endpoint codeword by that supported vector and change no original coordinate or other port. This is a bijection preserving every weight including arbitrary original unary pins. Hence M is exactly a function on Q, and can be computed/stored on 2^r coset representatives, not the full 2^{|T|} table. The parent's local code has the same W support. Disjoint child port sets ensure their individual supported subspaces yield a direct sum of independent translations; each translation fixes the parent port, original material factors and all other child factors.

Let k=|T|, and coordinate types a_i=e_i+W in Q for i∈T. Verify the COMPLETE type panel condition

    { a_i : i∈T } contains EVERY nonzero a∈Q.                  (2)

Compute Q chart and types by linear algebra. If 2^r−1>k it fails immediately; otherwise enumerate ≤k nonzero types and compare. Repeated and zero types are allowed. If some smaller common supported W' had (2), the maximal W also has it: quotient Q'→Q maps all types and every nonzero Q type has a nonzero Q' preimage. Thus this acquisition does not need a hidden smaller W choice. For r=0 quotient table is scalar, apply directly. General r complete means ≤k+1 table phases. Size-one ports are already arbitrary unary (or scalar); standard size-three triangle port with supported111 has W containing span(111), and for W exactly that line the three coordinate types are precisely the three distinct nonzero types of Q=GF2^2. Thus standard 3-sum triangle compatibility suffices without ANY facial triangle or degree-three star condition.

## 2. Orbit average separable unary approximation: complete types theorem

For real rational table M on Q, write its exact Walsh expansion

    M([t])=A+ sum_{0≠λ∈Q*} B_λ (-1)^{λ([t])},

with coefficients 2^{-r} times the character sums. Arbitrary signed tables permitted; nonnegative weights are the usual application. For rational δ∈(0,1), we construct Gaussian rational numbers A',s_i such that the (possibly signed/complex) separable product on all port edge bits

    F(t)=A' product_{i∈T}(1+s_i(-1)^{t_i})                    (3)

has W-orbit average

    O_W F(t)=|W|^{-1}sum_{w∈W}F(t+w)

uniformly within δ in complex modulus of M([t]). Construction polynomial in k, the actual quotient table and coefficient bit lengths, and log(1/δ) encoding (the panel test implies the table length itself≤k+1). No approximation remains in the eventual local partition because of §3.

Expansion of (3) on the full cube gives coefficient A' product_{i∈v}s_i at character v∈GF2^k. Averaging translations over W kills all v not in W^perp. Every surviving character corresponds to unique λ∈Q*, with v_i=λ(a_i). Thus desired surviving coefficients are

    A' at λ=0,
    A' product_{i:λ(a_i)=1}s_i at λ≠0.                       (4)

For r≥1 put n=2^r−1, q=2^{r−1}. Choose one actual coordinate i_a of each nonzero type a; put s_i=1 on every other coordinate (including zero and repeated types). This is a coefficient ratio 1, not a claim the factor 1+χ_i is pointwise constant. Formula (4) is unaffected by these ratios in surviving coefficients. If a desired table is identically zero, handle its partition contribution as zero directly. Otherwise choose A'=A if A≠0, else A'=δ/8. For each nonzero λ set B'_λ=B_λ if nonzero, else δ/(8n). The new Fourier series differs uniformly by at most δ/4 (sum of coefficient changes). All normalized b_λ=B'_λ/A' are nonzero rational.

Form n×n integer matrix H indexed by λ≠0, a≠0 with H_{λ,a}=1 if λ(a)=1 else 0. For r≥2, H H^T has diagonal 2^{r−1}, offdiagonal 2^{r−2} (two distinct nonzero binary functionals independent), and row sums q. Therefore

    H (2H^T − J)=q I,   H^{-1}=(2H^T−J)/q,                  (5)

with J all-one matrix. For r=1 H=[1], q=1, same identity. In particular the real exponent matrix has full row rank. Define, temporarily over complex numbers, use Log(b)=ln|b| + iπ 1_{b<0} (a definite value for real nonzero b), and set

    s_a^*=exp( q^{-1} sum_{λ≠0}(2H_{λ,a}−1) Log(b_λ) ).      (6)

This is an existence formula with chosen phases, not arbitrary roots of coupled equations. By (5), product_{a:H_{λ,a}=1}s_a^* = exp(Log b_λ)=b_λ EXACTLY. In particular the branch phases are compatible; independent arbitrary q-th roots would not suffice. The magnitude and complex phase are explicit

    U_a=product_{λ≠0}|b_λ|^{2H_{λ,a}−1} ∈ Q_{>0},
    h_a=sum_{λ:b_λ<0}(2H_{λ,a}−1) ∈ Z,
    s_a^*= U_a^{1/q} exp(iπ h_a/q).                            (7)

No transcendental logarithms are needed by the acquisition algorithm. Each rational U_a has bit length O(n times maximum b bit length); |h_a|≤n and q≤k. q-th positive root magnitude can be approximated to any dyadic precision by binary search comparing exact rational q-th powers. Initial interval [0,2^B] where B polynomial in encoded U size suffices, so number of dyadic bisections polynomial in B and target bits; powering q≤k polynomial. For phase, |π h_a/q|<2π. Compute π to prescribed extra bits, for example Machin identity π=16 arctan(1/5)−4 arctan(1/239) and alternating Taylor tails for arctan, then bounded-argument sine/cosine Taylor series with factorial remainder. The number of rational Taylor terms and their bit sizes are polynomial in requested precision; angle error amplified by at most |h_a|/q<2, sine/cosine 1-Lipschitz on real angle. Alternatively for q a power of two use successive half-angle positive square roots from i and exact integer powering; the replay does this with fixed dyadic precision and verifies resulting errors. Therefore rational real/imag approximations s_a with |s_a−s_a^*|≤ε are mechanically obtainable with polynomial encoding/time.

Explicit error/bit bound: from input coefficient bits, perturbation δ, and n≤k, compute integer T≥1 with |A'|≤T and |s_a^*|≤T (e.g. sufficiently large power of 2 from rational U_a magnitudes). Its log is polynomial. Choose ε≤1 and

    n k ε (|A'|+1)(T+1)^k ≤ δ/4.                             (8)

A dyadic ε with polynomially many bits suffices. By product telescoping for each surviving nonzero character, |A' product s_a − B'_λ|≤|A'| k ε(T+1)^{k−1}; sum over n modes and initial perturbation ≤δ/2<δ. Constant is A'. This proves uniform error; all other Fourier modes averaged out. One can independently compute every surviving coefficient rational complex and verify the sum of absolute real+imag errors≤δ, with sufficiently finer ε to meet that stronger bound. Avoid numerical loose roots or branch mistakes. Individual factors can be large and complex, but all are Gaussian rational with bit length polynomial, not a huge algebraic compositum. For r=0 simply use scalar M. For nonnegative M with zero A, M identically zero; signed A=0 case above valid too.

In r=2 the three nonzero normalized coefficients are b12,b13,b23. The construction is the familiar system s1s2=b12,s1s3=b13,s2s3=b23; negative b12*b13/b23 requires imaginary square root, and exactly two nonzero coefficients with third zero cannot be represented with all finite ratios matching exactly. The zero perturbation plus exact recovery deals with both rigorously, not a hidden assumption of real product decomposability.

**Necessity for universal one-product approximation.** If the complete type test (2) fails, the n rows indexed by nonzero λ of the general exponent matrix H_{λ,i}=λ(a_i) have rank ≤number of distinct nonzero types<n. Thus find nonzero integer vector z in left kernel, H^T z=0. For ANY separable product of arbitrary unary complex factors, write factors as u_i+v_i χ_i. If its orbit-average constant A0=product u_i is nonzero, ratios v_i/u_i well defined, and normalized surviving coefficients b_λ satisfy the toric identity

    product_{λ:z_λ>0} b_λ^{z_λ}
       = product_{λ:z_λ<0} b_λ^{-z_λ}.                         (9)

This follows by equating nonnegative exponent vectors, with empty product 1; no division by b needed. If approximating a target with nonzero constant and all nonzero normalized coefficients uniformly, the Fourier coefficients converge by finite character averages. For sufficiently close approximate functions their constants are nonzero, and the identity passes to the limit (polynomial continuity). It also allows arbitrarily large factors; no compactness assumption.

Construct a strictly positive rational target violating (9): choose rational 0<η<1/(2n), A=1 and b_λ=η^{u_λ}, with u_λ∈{1,2} and z·u≠0. If z·1≠0 choose all ones; otherwise change one position with z≠0 to two. Then M=1+sum b_λ χ_λ>1/2 everywhere, all coefficients nonzero, but multiplicative identity fails since η^{z·u}≠1. Thus complete types is NECESSARY AND SUFFICIENT for arbitrary rational quotient tables to be approximable arbitrarily closely by one orbit-average unary product over C. This is a limited algebraic method boundary, not a solver lower; sums of multiple products or other local structures may work without completeness. In particular with r=2 and only types 10,01, the normalized constraint b_11=b_10 b_01 makes positive target b_10=b_01=b_11=1/4 impossible for this single-product method.

## 3. Exact local rational recovery, no approximation accumulation

At a fixed rooted piece and prescribed parent port representative state, let m be local coordinate count, p number of nontrivial complete child ports to absorb. The local weighted tuple sum is

    Z = sum_{z in K_i, parent fixed} G(z) product_j M_j(z_{T_j}),

where G contains all original owned unaries, fixed-parent indicators, singleton and scalar tables as applicable. Every child's supported W_j translation fixes original factors, parent bits, all other port bits and K_i. They have disjoint supports, so average independently over their direct sum. Replace M_j by separable complex unary F_j as in §2; the exact new all-unary partition Z' satisfies

    Z' = sum_{z in K_i,parent fixed} G(z) product_j O_{W_j}F_j(z_{T_j}). (10)

This equality is by finite orbit averaging of the summation, not independence of original random phases. Constants A'_j multiply the piece result. No new factor node, no facial/star geometry, and no simultaneous child-state enumeration.

Use a denominator D_i known BEFORE approximation: product of the two positive denominators of every original-coordinate unary factor in whole subtree; pins 0/1 no cost. D_i clears every actual conditional message since each original factor used once per tuple. It also clears Z even if some child messages were obtained by exact rational recovery. Its log is at most sum of original input denominator bit lengths. Signed original factors permitted. All actual table values have polynomial bit length a priori: at most 2^(sum local coordinate counts) tuples of products of original weights; bound absolute numerator after denominator clearing by this count times product of maximum cleared integer factor magnitudes. This independent bound prevents depth-dependent bit explosion.

Let U≥1 integral bound on absolute values of all current factors (original unaries, exact child tables, scalars and pins), and s the number of factors in one term, including scalars. Obtain U from the actual numbers, ceil max. For p>0 choose uniform rational

    δ = 1 / [ 8 D_i 2^m max(1,p) (U+1)^s ].                  (11)

If p=0 direct all-unary calculation. All parameters polynomial bits in the verified code-tree data, including log(1/δ). For each port use (8). Every factor replacement error≤δ; both true and approximate orbit values bounded by U+1 because δ<1. Product telescope gives term error ≤p δ (U+1)^{s−1}. Number of local codewords≤2^m even with fixed parent. Thus |Z'−Z|≤1/(8 D_i). No multiplicative relative condition or cancellation bound needed.

For local graphs in predecessor: if K_i=Cycle(G), evaluate all-unary complex Gaussian rational weights by ordinary even parity-to-dimer gadget and exact surface Pfaffian. If K_i=Cut(G), use normalized Fourier expansion with factor 2^{r_i-m}, changing each unary pair to its two complex Fourier coefficients, then same cycle parity partition. §3 predecessor's parity gadget uses rational operations and zero-case pin forcing; applies verbatim Q(i). Handle graph loops if present: in CYCLE code loops are unconstrained independent bits (sum both unary values), in CUT code loops are always zero; remove before graph Pfaffian. Parallel edges allowed. Signed/complex weight validity of Pfaffian is formal polynomial identity from primary Theorem 5.3, not an unsigned absolute determinant. Complex rational arithmetic is pair-of-rationals; after denominator clearing, Hadamard bounds (complex absolute) or fraction-free elimination give polynomial bit cost for exact Pfaffian linear combination. Our derived ratios, prefactors, potentials have polynomial encoded bit sizes; no unknown algebraic root representation used.

More generally any supplied verified local exact unary partition backend accepting Gaussian rational weights may replace graph procedure, with its own measured complexity. On local genus g_i, one such evaluation costs 4^{g_i}poly(input,precision bits). Compute exact Z' over Q(i). Return rational nearest integer to D_i Re Z', divided by D_i. Since D_i Z integer and distance<1/8, unique and EXACT. Imag part if nonzero is harmless bounded error. Thus recover each table entry exactly, not a recursively accumulating approximation. Each parent port requires only 2^r≤k+1 representatives; fixed parent edge bits imposed by actual unary pins. Empty port scalar, singleton/backend direct. Sum over pieces and reps polynomial factors, time max_i 4^{g_i} poly(total verified representation, actual input bits), QP if g_i=O(log² N) with polynomial representation. Final tuple normalization 2^d exact. As predecessor, full physical count through verified alias/private response factors and exact integer interpolation, conditional target self-reduction by unary pins. Complete code projection, port shortening, types, graph code and embeddings are explicit verified prerequisites. No claim universal graph/tree acquisition.

This upgrades standard triangle 3-sum ports from facial-cycle / cubic-star restriction to just actual supported111 vector in both local codes, because for that port W contains it and full type condition holds on quotient if W is exactly the line, or on any further quotient by above monotonicity. Thus a verified mixed regular-matroid-like piece tree with such disjoint ports can be processed even for nonfacial graphic triangles and nonstar cographic 3-cuts. No assertion that an arbitrary decomposition algorithm always outputs this exact disjoint-port tree or pieces of low genus. Auxiliary bounded-size exact local code pieces can trivially enumerate weighted unaries.

## 4. Genuine large port scope and honest regular-code restriction

For arbitrary exact Gaussian-unary local backend, complete port quotient r can grow up to log₂(k+1), so 2^r tables remain polynomial even when |T| grows. For graph CYCLE/CUT endpoints specifically, a stronger bound holds at maximal common W:
Let Q_i=GF2^T/W_i as in (1). Each W_i is shortened cycle code of a regular binary matroid (graphic or cographic; deletion of all nonport coordinates) and its quotient coordinate matroid is regular. Completeness of Q implies completeness of each Q_i by projection. If dim Q_i≥3, picking one coordinate for each of seven nonzero types in a 3-dimensional subspace yields Fano matroid restriction, impossible for regular matroid. Elementary nonrepresentability over Q: normalize three basis points e1,e2,e3 and line points 12=e1+e2,13=e1+e3; the Fano line {12,13,23} forces 23 proportional e2−e3. Point123 in spans(12,e3) and (13,e2) must have all coordinates equal nonzero, but in span(23,e1) last two must be opposite, contradiction. Thus dim Q_i≤2, and r=codim(W_i∩W_j)≤dim Q_i+dim Q_j≤4. This is an honest algebraic limitation: pure regular graph pieces have at most 16 effective quotient phases under complete maximal panel, despite arbitrarily many port coordinates. Larger rank application needs other local exact partition backend. No generic width guarantee.

Strict interface example with actual binary graph codes (synthetic, no raw physical run): for r=3, T contains all seven nonzero vectors (s,t,u)∈GF2³, with each type repeated J times (arbitrary J≥1). Left port parity-check type=(s,t), right=(s,u). Each endpoint local code is cycle code of graph with a triangle's three parallel-edge classes indexed by the three nonzero two-bit boundary types; port coordinates of projected zero type are graph loops (free bits). Add three external owned edges one of each nonzero type on each endpoint. This is planar, including loops; equivalently use planar dual cut graph (no bridge in original triangle multigraph, so its dual loopless). Shorten to port: W_L=ker H_L, W_R=ker H_R. Their intersection W=ker stacked rank3 check; common quotient has all seven nonzero types by construction. Left and right external assignments extend through some port t iff their first syndrome bits s match; remaining t,u can be specified independently since H has rank3. Each compatible external assignment has exactly 2^{7J−3} equal port preimages. Thus original projected code has 32 distinct six-bit words (one genuine global parity constraint), large hidden interface length 7J, exactly eight quotient phases. It is not merely independent external projections. For rank4 variant use all fifteen nonzero (a,b)∈GF2²⊕GF2², corresponding left/right boundary types a,b. Then all 64 external assignments extend, each with factor 2^{15J−4}. Rank4 bound attained (this variant has trivial projected coupling, so distinguish). Planarity exact and both endpoint cycle codes verified by actual incidence columns, zero columns loops; no physical degree-three compiler/gap claim for these abstract port controls.

## 5. Fixed synthetic exact replay

No saved-stock or raw experiments. Companion replay uses rational complex arithmetic and dyadic magnitude root/half-angle approximation at fixed 240 bits, verifies all nonzero Fourier coefficient errors by exact real+imag absolute sums at requested δ=2^{-30}. Six predefined tables: rank2 genuine negative-square case A4 and B=-1,-1,-1; exactly two nonzero A4,B=1,2,0; irrational root A5,B=1,2,3; signed zero constant A0,B=-1,0,2; rank3 complete seven types mixed signs/zeros A100; rank4 complete fifteen types mixed signs/zeros A100. All coefficient bounds pass. Incomplete two-type rank2 positive target normalized [1/4,1/4,1/4] violates required third=1/16.

Fixed mixed graph interface counts with original external unary pairs left ((2,3),(5,1),(7,4)), right ((3,2),(2,7),(1,6)): r3,J1 length7 gives 32 projected words, multiplicity16, tuple partition838080, projected52380; r3,J2 length14 same 32 projected words, multiplicity2048, tuple107274240, projected52380. r4,J1 length15 gives 64 projected words, multiplicity2048, tuple212889600, projected103950. Enumeration uses all port assignments and checks every quotient multiplicity, all external word compatibility. On r3,J1 also construct exact Gaussian rational unary fit to right child table, sum the resulting complex products over all local port states with left external weight, verify absolute error below 1/4 and integer recovery exactly 838080 (division gives52380); imaginary part cancels exactly on this fixed control. This is independent finite proof replay of orbit equality and rounding, not claim of arbitrary numerical conditioning based on test.

Parent generic NP⊆BPTIME(n^{O(log n)}) target remains unresolved. This improves a conditional constructive exact partition representation and gives an exact single-product orbit-factor method boundary. No broad lower bound or universal low-genus/complete-port guarantee.