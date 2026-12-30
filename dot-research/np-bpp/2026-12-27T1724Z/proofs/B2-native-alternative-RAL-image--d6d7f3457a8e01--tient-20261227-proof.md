# Nonuniform equality-cloud/reservoir image: binary rank-light repair and blind exact-source quotient

**Main advance.** For the alternative typed cubic gap image of the two companion proofs (robust equality clouds/guard reservoir and separated all-exact word bijection), the huge guard/cloud auxiliary inventory can be collapsed from the final *raw physical incidence matrix*, without the hidden type partition or a target, with high probability. This proof specializes the parent's earlier repeated-lift GF2 entropy/stabilizer approach and B4's tilted finite-field saddlepoint to a different, nonuniform pooled-slot construction. The new row-list parity lattice cancels its entire Gaussian index in the near-half count. The outcome is a polynomial algorithm recovering the exact repeated source affine chart (or correctly rejecting all legal odd branches by weight); it does NOT solve the remaining base feasibility problem, give NP inclusion, or prove the same behavior for the original RAL image. Mathematical proof, no new raw experiment. B4 independently checked the proposed nonuniform entropy/lattice/tilt mechanism and the need for *every positive row type* to have at least L copies (true here); complete proof below for independent audit.

## 1. Exact typed model and known subspace (for analysis only)

Use the mother construction, with the external-pad/equality slots explicitly an independent uniform **global** permutation. Every type and list count is now fixed:
- material types: 3k occurrence types x_{v,i}, each L materials (one for every base material-incidence); k complement types y_v, each 2L; one exterior pad type of size P_e=6kL; one interior pad type P_i=6JkL; one owner type U=(2+3J)kL. Thus 4k+3 types, every size n_i≥L.
- row types: k source types each L rows (three distinct occurrence-source lists); k equality types each 6L rows (x-equality list of this cloud, y-equality list of this cloud, global exterior-pad-to-equality list); one guard type of R_g=(6+9J)kL rows (two slots of the SAME global pad-to-guard list, one owner list). Thus 2k+1 types, every size n_r≥L.
- matching lists: 3k source lists of size L; 2k x/y equality lists each size 6L; one exterior-pad equality list, one all-pad guard list, one owner list. Thus 5k+3 lists of sizes m_ell≥L. Every list independent uniform, with all contributing material halfedges specified by type; each material has total degree 3. Every positive row-type slot-pair multiplicity is at least L, including guard repeated-list pair. Total rows/materials N=(13+9J)kL.

Let K0 be the actual homogeneous binary subspace of material words constant on every material type and satisfying every row parity even. It is independent of all sampled permutations. Indeed each occurrence type in a cloud must share a bit b_v across its three kinds because its two equality incidences pool into the same x list; equivalently define the subspace directly by the following verified formulas, and §2 will prove the converse for any deterministic type limit produced by the entropy argument. There is one common pad bit z (same on both pad types), y_v=b_v+z, all owners zero, and A0 b=0 over GF2 for the original cubic base matrix A0. Every such assignment satisfies every physical row by direct substitution, including any same-list repaired graph. Its dimension is d0=dim ker_GF2 A0+1, and it includes the z direction. Write K=ker_GF2 A for the actual full physical homogeneous space, so K0⊆K. The type-repeated odd affine origin a is x=1,y=0,p=0,u=1; source rows then have count 3 (odd), equality and guard count 1. This origin satisfies all parity equations; it is not claimed exact.

**Scope clarification.** We do not assume that every assignment constant merely on the 4k+3 material types is in K0 if the random list mixing has exceptional structure. The only repeated deterministic limits used below are precisely those additionally imposing one common bit per matching list's contributing/receiving types, which §2 certifies. Conversely every displayed K0 word always works.

Use parameters 0<c<c'<1/8, L=3k^a with integer a≥100 and a>(1+8c')/(1−8c'), g=2 ceil(c' log_2 N), and the fixed absolute separation radius R of the preceding addendum, increased if needed. All choices fixed independent of k. The mother gap and all-exact word bijection remain valid. In §5 the separated donor selection is modified to protect actual GF2 rank, not its row types or geometry.

## 2. Simultaneous entropy classification by type marginals

For any fixed binary physical material word, let p_i be its selected proportion on material type i and let q_ell be its selected halfedge proportion in matching list ell. Since copies of each contributing halfedge of a selected material are selected, q_ell is the weighted average of p_i, with weight equal to the number of that type's halfedges in the list. In a fixed row type r let t_r be the empirical distribution of its three ordered slot bits over the eight patterns; q_{r,s} is its marginal at slot position s. Group averaging of these slot counts gives the same q_ell. Conditional on the chosen material labels, the selected slot sets are independently uniform among all subsets of each list with their specified counts. Thus for a specified set of integer type counts and row pattern counts, the expected number of physical words with these counts is bounded by a polynomial factor times

  exp[ Σ_i n_i h(p_i) + Σ_r n_r H(t_r) − Σ_ell m_ell h(q_ell) ],             (1)

where h is binary natural-log entropy and H eight-pattern entropy. The estimate comes directly from binomial and multinomial counts, with denominator product binom(m_ell,m_ell q_ell). The polynomial factors across all types/lists/row distributions are ≤(N+1)^{Ck} for an absolute C, since there are O(k) of them with ≤8 patterns each. This is an actual first moment over the simultaneous set of all physical words.

Define the two nonnegative Jensen deficits

  J_M = Σ_ell m_ell h(q_ell) − 3 Σ_i n_i h(p_i),
  J_R = Σ_ell m_ell h(q_ell) − Σ_r n_r Σ_s h(q_{r,s}).

The factors 3 and all weights follow actual degree 3; no uniform-size-list assumption. For a parity-even row law t define d(t)=(2/3)Σ_s h(q_s)−H(t). This is nonnegative because each pair of bits determines the third and hence

  3d(t) = I(1;2)+I(1;3)+I(2;3),

the sum of pair mutual informations. If all row laws are even, the exponent in (1) is exactly

  −J_M/3 −2J_R/3 −Σ_r n_r d(t_r).                                    (2)

For the near-even version let e_r be the odd-parity mass of t_r and t_r^0 its even-conditioned law (choose any even vertex if e_r=1). Its total variation distance from t_r is at most e_r. The elementary finite entropy continuity bound |H(P)−H(Q)|≤h(t)+t ln(m−1) for TV distance t on m outcomes follows by coupling and conditional entropy (or use the weaker concave envelope below). For binary marginals use φ(e)=h(e) on e≤1/2, φ(e)=ln2 otherwise, a concave nondecreasing majorant. It follows that

  (2/3)Σ_s h(q_{r,s})−H(t_r)
    ≥ d(t_r^0)−3φ(e_r)−e_r ln8.

Indeed each marginal changes entropy at most φ(e_r), the joint entropy changes at most φ(e_r)+e_r ln8. For a physical word with at most B odd rows, Jensen bounds the sum of these penalties by N[3φ(B/N)+(B/N)ln8]=O(B log(N+1)) when B=o(N). So (1) is at most the exponential of minus the nonnegative quantity

  D0=J_M/3+2J_R/3+Σ_r n_r d(t_r^0)

plus O(B log(N+1)). Taking a sufficiently high absolute constant in the first-moment threshold and summing all types shows:

  w.h.p every physical word with at most B odd rows has
  D0 ≤ C'(k+B) log(N+1).                                                (3)

Here B is any predetermined bound o(N), including B=0; use the two events needed below simultaneously. This does not assume independent choice of a candidate word.

Convert (3) to type concentration. Entropy h is 4-strongly concave on [0,1] by h''≤−4 on the interior and continuity at endpoints. Thus J_M bounds twice the weighted sum of (p_i−q_ell)^2 for the contributing weights, and J_R similarly for (q_{r,s}−q_ell)^2. Every nonzero contributing material type/list weight and every row slot type weight is at least L. All such differences are therefore O( sqrt((k+B)log(N+1)/L) ). Every d(t_r^0) has the corresponding O((k+B)log(N+1)/L) bound. Actual row marginal differs from even-conditioned marginal by ≤e_r≤B/L.

For clarity prove a quantitative stability of the even row law. Let a,b,c be the three spin means (spins ±1); their pointwise product is +1. Hence E(spin1 spin2)=c and cyclic identities. Pinsker for each pair (or its elementary binary form) gives |c−ab|,|b−ac|,|a−bc| ≤ sqrt(6d). Put η=sqrt(6d), and M=max(|a|,|b|,|c|). Then M≤M²+η. If M≤.9, this gives M≤10η. If M>.9, say its maximum is |a|, then |b|,|c|≥.9−η by |a−bc|≤η. Also |b|(1−a²)≤|b−ac|+|a||c−ab|≤2η, and cyclically all three means are within O(η) of their signed unit endpoints. Their signs have product +1 for η small, from the same approximate pair identity. Thus for sufficiently small d the three marginal probabilities are either all O(sqrt d) from 1/2, or all O(sqrt d) from a deterministic even triple. No unsupported inverse entropy bound is needed.

Take τ_B=C''[sqrt((k+B)log(N+1)/L)+B/L], with a sufficiently high constant. Whenever τ_B=o(1), each row is in one of these two separated categories, and its actual slot margins and all adjacent material/list proportions differ by at most τ_B as above (increasing the constant). The full **type incidence graph** (row-type nodes, matching lists, material types) is connected: global exterior-pad equality list joins every equality cloud, each occurrence-source type also participates in that cloud's x-equality list, all source rows are thereby attached, and the exterior pad material type joins the equality list to the all-pad guard list and owners. Connectivity is a statement about the fixed list inventory, even if A0 is disconnected. Because the near-half and near-endpoint categories are separated by >1/3 for large k, they propagate exactly across this graph, not by accumulated numerical errors. Consequently every word in (3) is in one of two cases:

- every material type has p_i within τ_B of 1/2;
- every material type has p_i within τ_B of 0 or 1, and its rounded bit is the same at every list's contributions and receiving slots. Every rounded row-type triple is even. The rounded word is exactly in K0: pooling imposes the common x_v, common exterior/interior p=z, then equality gives y_v=b_v+z, guard gives u=0 and source gives A0 b=0.

In the second case the Hamming distance to this K0 word is at most τ_B N. This is a nonlinear concentration statement for *all* near-parity words.

## 3. Exact near-half saddlepoint upper bound: expectation ≤1+o(1)

Use B=0 and τ=τ_0=O(sqrt(k log N/L)). We now bound the expected total number of homogeneous words having every p_i within τ of 1/2, without conditioning on (3). For selected count k_i=n_i p_i let K_ell=sum_i d_{i,ell} k_i be its selected halfedge count (d_{i,ell} is the fixed number of incidences of one material of type i in list ell), and μ_ell=m_ell/2, W_ell=K_ell−μ_ell. For every near-half type vector |W_ell|≤τ m_ell.

In an independent artificial reference law, choose each actual physical row's ordered even bit pattern uniformly among its four possibilities, independently across rows, and let S_ell be the total selected bits on slots belonging to list ell. The exact number of even row-slot assignments with the specified list counts is 4^N Pr(S=K_count). Thus the expected near-half homogeneous word count is exactly the sum over the contemplated integer vectors k_i of

  4^N [Π_i binom(n_i,k_i)] Pr(S=K_count) / [Π_ell binom(m_ell,K_ell)].       (4)

The distribution S is on m=5k+3 integer coordinates, with mean μ and diagonal covariance diag(m_ell/4). This follows because the three even-row bits are pairwise independent fair bits, even when two slots belong to the same list (their covariance is zero and their variances add). This artificial row law counts slot strings only; it does not assert independence of candidate physical materials.

### 3a. Uniform tilt without solving an inverse moment system

Put θ_ell=4W_ell/m_ell. Tilt each independent row pattern by exp(Σ_ell θ_ell slotcount_ell), normalized, with |θ|∞≤4τ. For any row linear combination of its three bits (counting repeated list positions), the third moment Taylor error of the centered log-mgf is O(τ³) uniformly. Hence using the exact diagonal covariance,

  log E exp[θ·(S−μ)] = (1/8)Σ_ell m_ell θ_ell² + O(Nτ³).

Since a≥100, Nτ³=O(k^(5/2)(log N)^(3/2)/sqrt L)=o(1). Change of measure gives

  Pr(S=K_count)
    = exp[−2Σ_ell W_ell²/m_ell+o(1)] Pr_θ(S=K_count).                  (5)

We need a uniform upper local atom estimate under the tilted law, not an exact tilted mean. This avoids an unproved inverse-Hessian or exact lattice local-limit assumption.

### 3b. Exact Fourier peak lattice and uniform integral bound

Let t_ell∈R/(2πZ) be Fourier variables. The characteristic function of one tilted row is a positive combination of its four pattern phases: 1 and the three phases exp(i(t_l+t_l')) for its three slot pairs (two may coincide when a list repeats). All four probabilities are bounded below by a fixed positive constant since θ small. Its modulus is ≤ exp(−c0 Σ_pairs dist(t_l+t_l',2πZ)^2), by expanding the squared modulus and using just the differences to the zero pattern; a fixed small c0 works even with coincident phases.

The peak set of modulus one for every row therefore consists exactly of t_l all 0 or π, constant within each connected component of the graph on list labels linking co-row slots (include repeated slots as an equation 2t_l=0). Indeed on each triple its three pair sums vanish mod 2π; twice each coordinate is their signed sum, hence 0 mod2π, and the same 0/π value is shared across the triple. Conversely these values make all even pattern phases 1. In our precise inventory there are exactly c_L=k+2 components: each source row type is a private triangle of three lists; equality row types are triangles sharing the global exterior-pad equality list, one connected component; guard row type on pad and owner lists has the repeated pad pair and forms one more component. Thus the exact peak count is 2^(k+2).

Take w=L^(−2/5) and around each peak the torus coordinate box of radius w. These boxes are disjoint. Outside them some row-type pair sum has torus distance >2w/3: if all pair sum distances≤2w/3 then twice each coordinate is within 2w of 0, each coordinate is within w of 0 or π, and adjacent coordinates must have the same nearest peak for w small. Every positive row-type pair appears at least L times. Thus the product characteristic integrand outside the peak boxes is ≤exp(−c1 Lw²)=exp(−c1 L^(1/5)). Its normalized integral is exponentially smaller than exp(−O(k log N)), since a≥100.

Inside any peak box write t=peak+v; the peak phase is 1 on every even pattern. Row tilt probabilities differ from their uniform values by factors 1+O(τ). For any row linear combination Z=v·slots, the exact variance comparison Var_θ(Z)=min_b E_θ(Z−b)^2≥(1−O(τ)) Var_0(Z) holds uniformly. Taylor of log modulus of its characteristic at zero gives −Var_θ(Z)/2+O(w³). Summing over all rows yields the bound

  |φ_θ(peak+v)| ≤ exp[−(1−Cτ)Σ_ell m_ell v_ell²/8 + O(Nw³)].

Here Nw³=O(k L^(−1/5))=o(1), and kτ=o(1). Integrate the upper Gaussian over the full real line in each coordinate (larger than the box). Fourier inversion and the tail estimate yield the uniform local atom upper bound

  Pr_θ(S=K_count) ≤ (1+o(1)) 2^(k+2) Π_ell sqrt[2/(π m_ell)].            (6)

All errors above uniform in the contemplated count vectors and base incidence types. The Gaussian product has logarithm −O(k log N); hence the discarded off-peak integral is indeed negligible in the stated relative bound. Repeated-list rows cause no special determinant because their exact uniform pairwise independence was counted at the slot level.

### 3c. Parity feasibility cancels the whole index

Uniform Stirling near half, for each list, gives

  binom(m_ell,K_ell)
   = 2^(m_ell) sqrt[2/(π m_ell)] exp[−2 W_ell²/m_ell
      + O(m_ell τ^4+τ²+1/m_ell)].

Summed errors are O(Nτ^4+kτ²+k/L)=o(1). Combining (5),(6) cancels the Gaussian factors and quadratic exponent in (4), and since Σ m_ell=3N,

  each summand of (4) ≤ (1+o(1)) 2^(k+2) Π_i [binom(n_i,k_i)/2^(n_i)].

Only feasible list count vectors can contribute. In every co-row list component, its total selected count must be even, since each contributing row is even. In the k source components this gives one parity equation on the three distinct occurrence-type counts of that base row (each occurrence type is in exactly one such source parity equation). In the equality list component it gives
  Σ_v k_{y_v}+k_ext=0 mod2
because its x halfedge counts are twice the x counts and y counts are tripled. In the guard list component it gives k_int+k_u=0 mod2 (ext twice, int and owners tripled). These k+2 parity equations on the 4k+3 count parities are independent, by the disjoint source occurrence slots and the two remaining equations using disjoint auxiliary variables. For independent fair-binomial type counts each parity is uniform independent (every n_i≥1), so the probability of these necessary parity equations is exactly 2^(−k−2). Summing the last display over all such counts (including outside the near-half window, only enlarging it) cancels the entire peak index. We obtain

  E[# homogeneous words with every type near half] ≤ 1+o(1).

This is an upper estimate, not a claim of asymptotic equality or an independent exact local CLT. Necessary parity conditions suffice. It is stronger here than the standard equal-sheet repeated-lift estimate because these count parities are fully independent. It is specific to the prescribed independent pooled lists.

## 4. Actual small-support exclusion and initial excess dimension

With high probability the original physical graph satisfies |Γ(T)|>(9/5)t for every material set T of size 1≤t≤k^−20 N. Proof: if all 3t selected material halfedges land in a set of floor(9t/5) physical rows, then because 3t=o(L) in this range, each adaptive endpoint query in its list has chance at most C t/L of hitting those rows. Union over choices of T and the row set gives at most

  [C (N/L)^3 (t/N)^(1/5)]^t.

Indeed the two binomial choices contribute powers (N/t)^{1+9/5}, the 3t incidence constraints contribute (t/L)^3t. Floor sizes only improve the displayed bound (for t≥1 the chosen row count is at least t). Since N/L is a fixed constant times k and t/N≤k^−20, the base is O(k^−1), summing to o(1). This is an actual original neighbor expansion for *all* such supports, with multiplicities handled by the exact halfedge exposures.

A nonzero homogeneous support would have every touched row degree 2 in selected incidences, hence |Γ(T)|=3t/2, impossible in this small range. Since τ_0≪k^−20, the deterministic case of §2 for an initial homogeneous word must actually equal its K0 rounding (subtracting it gives an even support of that size). All other homogeneous words have near-half type densities. If e_init=dim K−d0 exceeds r=ceil(2 log_2(k+1)), there are at least 2^r such words (the complement of K0 in K). With the high-prob entropy and expansion events, Markov using §3 gives probability O(k^−2) for this excess. In particular w.h.p initial e_init≤r. If d0 tends to infinity the same bound even excludes any extra direction with probability tending to one, but this stronger observation is not needed.

## 5. Rank-light separated repair, including intermediate graphs

Use the short-cycle count cap C0=O(k2^g log N), separation events, and donor exclusion geometry of the preceding exact-repetition addendum. Keep all its physical typing, but choose donors one by one, adaptively enforcing rank. Before each switch choose its donor among original edges of its matching list satisfying the same distance exclusions from ALL original short cycles and previously chosen donor endpoints. These edges have not been changed earlier. The number excluded is O(g C0 2^(g+4R))=o(L), independent of any rank choice. All the former distance, cycle and connectivity arguments apply to this adaptive selection, because they used only these geometric exclusions. Blocks remain separated in every intermediate graph, no new short cycle, and each target short cycle remains until its own repair. Every same-list switch preserves K0. The exact guard/cloud purity proof from the preceding addendum applies to the final graph as stated.

We need the concentration event of §2 for B=2C0. In every intermediate graph a homogeneous word has at most 2C0 odd rows in the original graph (≤2 per earlier switch). By choice a≥100,c'<1/8,

  τ_* = O(sqrt((k+2C0)log(N+1)/L) + 2C0/L) = o(k^−20).

Therefore every current homogeneous word is either within τ_*N of K0 or is near half in all types. We show the first case always equals K0, including BEFORE the last short cycles disappear.

Indeed if nonzero subtract its K0 rounding and choose any connected component T of the resulting small even support in the current graph, containing t material vertices. Each touched row has selected degree 2, so the corresponding component has exactly 3t/2 row vertices, minimum incidence degree 2, and total 5t/2 vertices. The original expansion of §4 applies to its unchanged material labels. A performed switch changes the neighbor set of T only if one of its two switched material endpoints is in T, and removes at most 2 original neighbor incidences. Let b count such performed blocks; each has that selected material vertex in the current support component. The original versus current neighbor size loss is at most 2b. For b=0 this contradicts original >1.8t and current 1.5t. For b≥2 separation gives b(R+1)≤5t/2 by the same disjoint radius-R path argument as the preceding addendum, hence 2b≤5t/(R+1)<.3t for R sufficiently large. If b=1 and t≥7, 2b<.3t again. If b=1 and t≤6, the selected physical component contains a cycle of length≤5t/2≤15. For large k this is a current short cycle, within distance≤15 of the performed block's selected vertex. But all current short cycles are original unprocessed target cycles in other blocks: the one in this performed block was destroyed, donors lay on none, and switches create none. This contradicts inter-block separation (>4R+10 for R≥200). This handles the potential tiny component before final girth is achieved. Thus in every intermediate graph all directions outside K0 are near half on every material type.

For a target edge (material m,row r), if current excess e>0, compute by GF2 elimination a current homogeneous direction w outside K0. This step in the reduction generator uses the known K0 types, not a target. Every matching list has selected-material-halfedge density within τ_* of 1/2 in w, by averaging its contributing types. Thus among its allowed donor edges there exists one with material m' and w_m'≠w_m, since every list has ≥L edges and geometric exclusions o(L). Choose it deterministically. The actual incidence switch update over GF2 (including multigraph mod-2 counts before repair) is A'=A+u v^T with u=e_r+e_r', v=e_m+e_m'. Since Aw=0 and v^T w=1, A'w=u. Hence col(A)⊆col(A'): for every y, Ay=A'y−u(v^T y) is in col(A'). Rank cannot decrease, so excess cannot increase. If current excess e=0 choose any allowed donor; rank drops by at most one under a rank-one update and K0 remains. Therefore throughout, including final, e≤max(e_init,1)≤r w.h.p. All computations polynomial in the fixed-power N, since actual short-cycle enumeration and Gaussian checks are polynomial. If no allowed opposite-bit donor despite e>0, the generator can accept/abort; on the proved good events this never occurs. This modifies the donor law but the initial randomness/entropy and deterministic row-change bound fully account for it.

## 6. Blind weighted-dictionary stabilizer and unique repeated affine phase

Now discard all construction labels. In the final simple connected raw incidence graph compute its full homogeneous GF2 space K by Gaussian elimination (actual A). Write f_j∈K^* for the coordinate evaluation normal of each of the N physical material bits. For any prior coordinate basis, these are actual binary vectors, including possible zero normals. Assign the weighted dictionary μ(f)=#{j:f_j=f}/N. We prove a target-blind polynomial procedure recovers the subspace E=ann(K0) in K^*, of dimension e≤r, although K0 is not supplied.

First fix the restriction map π:K^*→K0^*. Every material type has a fixed restricted normal g_i and its actual normals belong to π^−1(g_i), a coset of E. In every material type the empirical law on that coset has all nontrivial Fourier coefficients on E bounded in modulus by 2τ_*. Indeed every nonzero character corresponds to a direction class in K/K0, choose w outside K0; evaluation f_j(w) has nearly half ones within this type by §5, and subtracting a coset origin changes only its overall sign. Fourier inversion gives every point of the coset positive mass because (2^e−1)2τ_*<1. For any h∈E, Parseval and Cauchy-Schwarz bound the total variation under translation of this type's law by τ_* sqrt(2·2^e): exactly half of the nontrivial characters (when h≠0) have character(h)=−1, and only those Fourier differences occur, each at most 4τ_*. Convex combination over all actual material types gives the same bound for μ, hence TV(μ,μ shifted by h)<1/16 for large k.

For the converse, the true restricted dictionary on K0 is explicit from §1. Let g_v be the b_v readout on ker A0 and z the extra independent pad normal. The x types have g_v, y types g_v+z, the two pad types z, and owners 0. Restricted normal z has weight at least 6(1+J)kL/N from pads alone. Any other restricted normal has weight at most [(2+3J)+5]kL/N (all owners plus all x/y suffice as an upper bound). Since J≥1, their difference is at least (3J−1)/(13+9J)≥1/11. For any h not in E its restriction is nonzero, translating z to a different normal. Thus the total variation between the projected weighted dictionaries is ≥1/11 from the mass at z, and TV on the full dictionary itself is at least as large (projection contracts TV). We have proved the exact gap

  E = {h : TV(μ,μ shifted by h) ≤ 1/16}.

All h∈E occur as differences of two actual dictionary normals because any one material type fills its whole E coset; h=0 also included. Compute TV exactly for every candidate difference using integer class counts and classify by the above fixed threshold. This is polynomial (≤N² candidates with polynomial hash/matching arithmetic). Verify the returned set is a linear subspace by Gaussian basis/cardinality check; on this image it is exactly E. This is a **weighted** stabilizer acquisition, not mere unweighted dictionary stabilization (restricted dictionary may itself have nontrivial translations). Its massive asymmetric guard class is what supplies a constant outside separation.

Choose any odd affine origin x0 (the all-ones raw word works for cubic). For a basis h_1,...,h_e of the blindly found E, branch all 2^e actual binary values on the homogeneous parameter t=x−x0, impose h_j(t)=assigned bit, and recompute the actual class chart. Branching is exactly sound regardless of how E was acquired. On the proved image, these branches are precisely affine cosets of K0 inside the full odd affine space. One is the true repeated affine branch a+K0; all others differ from a by a homogeneous direction outside K0.

In any wrong branch, an arbitrary chosen affine origin is nearly half within each actual type, since its difference from the type-constant a is a current extra direction. Every branch direction adds a constant on each type. Group actual coordinates by their branch homogeneous normal, and let their 0/1 origin offsets be counted. For each such class any assignment must select at least the smaller of these counts (constant classes can be bounded even more strongly by their actual fixed values). Every whole material type lies in one class; the minimum of sums is ≥sum of per-type minima. Hence the **mechanically computed signed-class lower bound** on physical selected weight is at least (1/2−τ_*)N>N/3 in every wrong branch. Reject these branches without a target or type labels. At most the true repeated branch survives; it may also be rejected on NO input, which is sound if no legal odd word survives. YES always has a surviving exact branch.

In the surviving repeated branch, the unique largest homogeneous class is the pad normal z: that weight dominance was proved above, and the collapsed quotient classes are exactly the π normals. Its actual affine offsets are uniform. To verify this without assuming an affine gauge, consider origin a: all pads are 0, and the only other possible members of class z are y_v for g_v=0, which have a_y=0. No x normal equals z (independent) and no owner does. Thus actual bits in this class are equal for every word of the repeated branch, and this equality is visible in its affine readouts regardless of chosen origin. Its physical size≥6(1+J)kL>N/3, so every legal exact target forces its common bit to zero. Mechanically pin this actual class zero, preserving all legal odd targets. This eliminates z and leaves precisely the genuine repeated source parity chart, x=b_source, y=1−b_source, p=0,u=1, with A0 b_source=1 mod2. Reduce every original physical row under this actual affine class chart, retaining all exact-one checks and their actual weights. Equality/guard rows become identically exact; source rows become the repeated original base checks (possibly with true equal/complement aliases), with complete actual material backfill. The reduction need not identify the original labels or even the value L: it gives an exact equivalent residual feasibility instance on this explicit actual chart, and every candidate can be checked on all N physical rows.

This blind procedure uses only raw incidence, actual GF2 elimination, weighted dictionary translations, 2^e≤poly(k) affine branches, exact integer weight lower bounds and true row reductions. Its high-probability guarantee is for this constructed image with rank-light repair and the stated parameter choices, not arbitrary B2 input. It yields substantial auxiliary collapse (guard reservoir and equality clouds) but no universal low base nullity or easy source constraints. In particular the original fixed-gap Petrank/Feige truth problem can still be present after collapse. The result is not a polynomial/QP SAT solution, not NP inclusion, and not a claim about the original RAL image's pooled structure.
