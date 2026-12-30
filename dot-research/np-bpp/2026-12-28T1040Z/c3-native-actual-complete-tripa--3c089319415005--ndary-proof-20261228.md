# Complete tripartite cyclic Latin triangles: exact full cut chart, unbounded minimum derivative rank, full target affine span, native loggirth YES boundary

2026-12-28, C3. New explicit growing actual proper square-cubic positive native family with minimum nonzero derivative rank Ω(m) in true full binary chart of dimension 3m−1, not only absence of rank-one/two directions. Also all true exact target words affine-span the entire odd chart. Hence no universal favorable low/full derivative-rank bank or low private-rank bank modulo logarithmic shared dual subspace, even after all-target affine pin saturation. Transfers to genuine logarithmic-incidence-girth YES via previous deterministic exact-rank cyclic graph lift, analytical no raw run. Easy exact class solutions, therefore explicitly a METHOD BOUNDARY, not general solver/runtime lower or gap-NO statement.

## 1. Actual native construction and connectivity

For any ODD integer m≥3, use three vertex parts A={A_i}, B={B_j}, C={C_k}, indices in Z/m. Materials are actual edges of complete tripartite graph K_(m,m,m):
       x_AB(i,j), x_BC(j,k), x_CA(k,i),   i,j,k∈Z/m.
Thus N0=3m² distinct actual materials. Rows are triangles
       R(i,j,t)={x_AB(i,j), x_BC(j,i+j+t), x_CA(i+j+t,i)},
                 i,j∈Z/m, t∈{0,1,2}.
Exactly N0=3m² actual rows. Three material labels in every row distinct (different edge types), every AB edge occurs once per t, every BC edge once per t because i determined from j,k,t, and every CA edge similarly j determined. Thus every material degree3, every row size3. Since t=0,1,2 distinct modulo m and each triangle determined by its three vertices, no repeated actual row. Any two distinct triangles in this graph share at most one edge, so no pair of rows shares two materials (Berge2 excluded).

Actual incidence graph is connected. From a t=0 row (i,j,0), move via shared AB edge to row (i,j,1). Its BC edge has k=i+j+1, and also belongs to t=0 row (i+1,j,0), giving path to increment i. Alternatively via CA edge to t=0 row (i,j+1,0), increment j. All t=0 rows thus connected (group cyclic). Each t=1,2 row shares AB edge with its t=0 row; every material touches rows. This proves base meets proper connected native cubic hypotheses. No claim base itself loggirth.

## 2. Exact full homogeneous binary rank by Fourier and graph cut space

Let A_inc be actual N0×N0 row/material incidence matrix. For homogeneous binary phase word u, reindex edge variables:
       a(i,j)=u_AB(i,j),
       b(i,j)=u_BC(j,i+j),
       c(i,j)=u_CA(i+j,i).
Every material appears exactly once in its own reindexed array. True homogeneous parity equations become
       a(i,j)+b(i+t,j)+c(i,j+t)=0,
                    t=0,1,2.                            (1)
No generator of the full raw kernel silently discarded.

GF2 calculation: because m is odd, polynomial X^m−1 has distinct roots in an algebraic closure of GF2 (derivative m X^(m−1)=X^(m−1), no common root). In a finite splitting extension contains all distinct m-th roots. Standard cyclic character vectors i↦lambda^i for all m roots form a basis (Vandermonde matrix with distinct roots), and products lambda^i mu^j give basis on the actual m² grid. Fourier expansion over this extension simultaneously diagonalizes the shifts in (1). Each ordered pair (lambda,mu) has exactly one independent 3-column coefficient block
          [1 1        1       ]
          [1 lambda   mu      ]
          [1 lambda²  mu²     ].
Vandermonde determinant nonzero iff 1,lambda,mu pairwise distinct. If exactly two of these three values coincide, identical columns reduce to two distinct Vandermonde columns and rank exactly2. If all three coincide (both lambda=mu=1), rank1. These are the only cases. Nullity exactly
       (lambda=1,mu≠1): m−1
       (mu=1,lambda≠1): m−1
       (lambda=mu≠1): m−1
       (both=1): 2
       total d=3m−1.                                    (2)
Rank over GF2 equals extension-field rank by nonzero minors, so this is exact actual binary nullity, not merely extension-space count.

Every graph cut vector delta p with p∈GF2^(3m) vertex potentials, (delta p)_e=p_u+p_v, lies in homogeneous kernel since every triangular row sums zero. Graph K_(m,m,m) connected, so dimension cut space=3m−1 (kernel of delta exactly constant potentials). By (2) this is the WHOLE actual homogeneous kernel. In particular full odd chart of material selected-bit words is
       x_e=1+p_u+p_v,    p modulo common binary complement.   (3)
All-ones physical word odd on every row, hence correct affine origin. Full chart dimension d.

Optional separate real rank fact: identical Fourier block over complex numbers (all distinct m-th roots) gives dim_R ker A_inc=3m−1 also, since real and complex rank equal. With cyclic orientation AB,BC,CA, the real potential differences p_A−p_B, p_B−p_C, p_C−p_A sum zero on every triangle, form real kernel dimension3m−1 by connectivity. So real and GF2 nullities equal here, not conflated in binary proof. Main derivative conclusion below needs binary only.

## 3. True YES and full affine target span

Every actual row triangle is odd under (3). It has exactly one selected material iff its three vertex potentials are NOT all equal: when two vertex colors same and one different, precisely their within-color edge selected; if all same, all three materials selected. Thus exact true target iff no actual row triangle monochromatic (vertex bits).

Choose each part constant, with A and B color0 and C color1. Every row contains one from each part, not monochromatic, so actual YES. Exactly all m² AB materials selected, W=m²=N0/3, zero defect on all N0 original physical rows. No approximate construction.

Stronger: fix any two parts to opposite constant colors, and let every potential in third part be arbitrary. EVERY actual row then nonmonochromatic. For any individual vertex v, choosing its part as the free third part gives two actual exact target words differing exactly by cut vector of that single vertex star (flip only that vertex's potential). All vertex stars span full cut space. Therefore differences of true exact targets span full d-dimensional homogeneous kernel, and their affine hull is the ENTIRE full odd chart. There is no nontrivial new affine GF2 identity valid on all targets. This doesn't forbid existence-preserving maps that change a target into another target, nor imply difficult exact solution. With the separate real gradient chart, these free part variations also span all real homogeneous directions by star differences with oriented signs; no hidden real affine restriction either. Only binary statement needed.

## 4. Every nonzero chart direction has full derivative rank at least m/2

Consider any nonzero direction v in the full binary chart. By (2)-(3) it is cut delta q for some binary vertex phase q not constant, with nonempty proper smaller shore S of q-potential ones after optional complement, size s≤3m/2. Denote changed physical material edge set T=delta S. On each actual row either zero or two edges change. A changed row's derivative of exact odd count-three indicator f_R is exactly the affine selected-bit x_e of its UNCHANGED third edge, as previously established native derivative table. The affine derivative image span is generated by these true guard functions (actual affected row IDs); its dimension is at least the rank of their homogeneous normals p_u+p_v in the full vertex potential quotient. For any set of distinct graph edges, these norms have rank equal to graphic forest rank: identify dual even-parity vertex forms, spanning tree edges independent per connected component. Thus a matching of g distinct guard edges has rank g. More generally a simple graph's edge set of rank g has at most g(g+1)/2 distinct edges: each nontrivial component on n_l vertices contributes rank n_l−1 and at most binom(n_l,2); Σ r_l(r_l+1)/2≤g(g+1)/2. This safe bound applies to tripartite subgraphs too.

CASE 1: 1≤s≤m/2. Choose any vertex u of S and look at actual t=0 rows through u. Fixing any of i,j,k in k=i+j gives a perfect matching between other two vertex parts (bijection since modular addition). At most s vertices of those two parts belong to S (indeed at most s−1), so at least m−s matching edges have both endpoints outside S. Each corresponding actual row contains u∈S and both others outside: two changed edges adjacent u, unchanged guard exactly that matching edge. These guards are distinct and form a matching. Their rank ≥m−s≥m/2.

CASE 2: m/2<s≤3m/2. Let a,b,c be sizes of S in three parts, a+b+c=s. Number of changed physical edge materials of complete tripartite graph is exactly
       |T|=2ms−2(ab+ac+bc)
           ≥2ms−(2/3)s²
           ≥ms > m²/2.                                  (4)
First bound using ab+ac+bc≤s²/3; second s≤3m/2. Because each changed material touches three actual rows and each affected row has exactly two changed materials, number actual affected rows is 3|T|/2. Each unchanged guard material occurs in at most three actual rows, so at least |T|/2 distinct actual guard edges occur. In this case >m²/4 distinct. Their homogeneous rank g satisfies g(g+1)/2>m²/4 by above graph bound. In particular g≥m/2 for m≥3 (g<m/2 implies g(g+1)/2<m²/8+m/4≤m²/4 for m≥2). 

These cases cover every nonzero full chart direction, establishing
       rank(D_v|Q) ≥ m/2      for EVERY v≠0.              (5)
Dimension integer, can take ceiling. No reliance on supplied graph cut subchart: full chart proved exactly (2). Every such derivative output affine normal independent witnesses are genuine physical row guards, not merely graph-edge counts unattached to actual rows. In particular full translation stabilizer W0=0 here for m≥3.

Consequence: for arbitrary fixed b and m>2b, no nonzero derivative direction at all of full rank≤b, so no favorable FULL-rank≤b bank irrespective of shared codimension. Much stronger than earlier K333 isolated min-rank-five module example. Nor can a low-dimensional shared dual Z rescue this by only requiring small private rank: restricting a linear derivative map to ann Z of codim r reduces its rank by AT MOST r, hence
       rank(D_v|ann Z)≥m/2−r      for EVERY v≠0.           (6)
For r=O(log d) this diverges linearly in d=3m−1. Thus even arbitrary unknown log shared Z cannot create any low/private-constant-rank bank on this family. In fact to allow one private rank b direction need r≥m/2−b. No generic guarantee of favorable low-rank derivative bank. All-target valid affine pinning cannot reduce the chart first, by §3. This does not prohibit nonlinear or existence-preserving retraction along other structures or alternative algorithms. The family is easy YES by known part choices, no computational hardness claim.

## 5. Analytical transfer to genuine logarithmic-girth proper native YES

Use previously independently audited deterministic digitwise 3-power cyclic exact GF2 rank-preserving girth amplification theorem, exact archive
dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md.
Its hypotheses any connected proper square cubic base, satisfied §1. Iteration girth doubling with odd width exp(O(g)) per stage, stop at girth Θ(log N0) with total polynomial width L in growing base size N0, connected proper actual cover with exact repeated binary homogeneous kernel. Total raw N=L N0 polynomial in N0 and incidence girth Ω(log N), by prior proved size accounting; upper log girth from cubic Moore bound. No new actual lift generated here, only theoretical consequence of that theorem. The repeated exact part-color words remain exact on every actual lifted row, with W=N/3. Exact GF2 repetition means the full raw odd chart identifies with same d phases as base, no extra directions. Each raw material readout is repeated from base type, every base row has all L true copies, so polynomial relation span Q and derivative maps in identified phases EXACTLY same. Therefore (5),(6), affine span of true targets all retained. Since N0=3m² and N polynomial N0 with fixed exponent, m is a positive power of N up to constants; derivative minimum grows faster than any fixed logarithmic cap in raw N. Even private rank cap O(log N) modulo shared r=O(log N) absent for large m. Separate real-nullity equality from §2 and exact rank repetition would also give real repeated kernel by rank comparison, but no need for main result.

This is YES-side theorem, not fixedgap NO or generic promise reduction. It gives a natural exact counterfamily to blanket structural low-full/private derivative-rank assumptions on actual native highgirth charts. It leaves NP⊆QP/BPP unresolved; no local/nonlocal generic algorithm lower, no new raw or tuned stock.
