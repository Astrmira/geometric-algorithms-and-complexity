# Universal actual saturated integer-kernel mod-2 chart for native exact-one; local 2-adic acquisition, old K7 exact control and growing real-full/binary-nullity fixedgap cubic carrier

2026-12-28. Pure mixed-field affine compression on actual positive ternary inventories. Credit the existing real-nullity exact enumeration bound, prior C7 all-prime integer affine projection/lattice closure, and standard Smith/Hermite normal form. The distinct theorem is an exact GF2 structural solver chart of REAL-nullity dimension, available universally from the saturated integer homogeneous lattice, with finite 2-adic Gaussian acquisition. This is not a stronger generic real-coordinate enumeration exponent. C7 and B4 confirmed they did not freeze this exact 3x−1 centered chart reduction. Independent old K7 raw control and a strict growing analytic physical carrier below. No new stock sampling, search, or tuning.

## 1. Actual saturated lattice gives a smaller exact GF2 chart

Let A be the integer 0/1 incidence matrix of any actual proper positive ternary inventory, with N material labels and M actual rows, each row having three distinct labels. Let d_R=N-rank_Q A and d_2=N-rank_GF2 A. Define the integer homogeneous lattice
                   K_Z = {u in Z^N : A u=0}.
It has rank d_R: solving the rational homogeneous system gives a rational basis which can be scaled coordinatewise to independent integer kernel vectors, and no additional rationally independent integer kernel vectors can exist. It is a saturated subgroup of Z^N: whenever m u is in K_Z for nonzero integer m and u integral, A(m u)=m A u=0 implies A u=0. The integer kernel is free of rank d_R, by ordinary finitely-generated subgroup/lattice theory (or the integer Smith theorem).

Take any integer lattice basis k_1,...,k_{d_R} of K_Z, not just an arbitrary rational basis with separately cleared denominators. Their reductions modulo 2 are linearly independent. Indeed if an integer combination with coefficients c_i in {0,1} reduces to zero, then its half u=(sum_i c_i k_i)/2 is an integer vector satisfying A u=0. Express u in the SAME true integer lattice basis with integer coefficients t_i. Uniqueness of that basis expression gives c_i=2t_i for every i, so all c_i=0. Thus
                    K_sat2 := {u mod2:u in K_Z}
is an exact GF2 subspace of dimension d_R, contained in the full homogeneous GF2 kernel of dimension d_2. This proof uses saturation; reducing independently scaled rational basis vectors need not give the whole K_sat2.

For any actual exact-one binary word x, the INTEGER count equation is A x=1. Since each actual row has three labels, A 1=3·1. It follows that
                    3x-1 in K_Z.
Reducing this identity mod2 gives the universal necessary affine chart
                    x in 1 + K_sat2.                     (1)
No assumption that an integer or Boolean exact-one solution exists, and no need to acquire one. The always-known uniform real vector (1/3)1 is the natural center. In particular the displayed affine chart exists even for pure inconsistent Boolean inventory. All actual exact-one solutions are contained in this chart, with an exact representation by d_R independent GF2 coordinates. It can be strictly smaller than the usual all-odd chart 1+ker_GF2 A.

For the converse, every binary x in (1) obeys A x=1 mod2, so each actual row count is either one or three. For an arbitrary positive proper ternary inventory set d_v to the actual integer incidence degree of material v. The true exact-one budget is
                      sum_v d_v x_v <= M.                (2)
The left equals the sum of actual integer row counts, so on the all-odd chart it is at least M, and it is M exactly when every actual row has count one. Therefore (1)+(2) is an EXACT characterization of actual exact-one words. In the native square cubic inventory M=N and d_v=3, the budget is precisely the true legal weight |x|<=N/3, and every such legal odd word has defect zero. In particular there is no loss of a true target by this smaller GF2 chart.

One may use any previously verified GF2 material readout, graph/normal matroid, finite table, weighted cost or affine parity solver on (1), now with d_R actual coordinate dimension rather than d_2. Enumeration of 2^{d_R} phases is still just the known real-nullity-scale exact solver (not a new generic subexponential/QP exponent); the benefit is the stronger necessary binary-linear structure for all the other actual GF2 methods. The two dimensions can differ as below. For a true highgirth native promise input, absence of a legal word in (1) correctly excludes exact YES, but does NOT by itself give a quantitative legal defect gap on arbitrary exact-NO inputs. For near/soft optimization the chart need not contain a best nonexact word: its proven retention is exact targets and the legal exact threshold. If a raw source parser relies on the FULL homogeneous GF2 readout dictionary (e.g. the neutral-tag parser), do not replace that parser's normal calculation by this smaller chart before source reconstruction; new target-only aliases can merge labels. The saturated chart is available after such parsing, or as a separate exact target solver.

### Equivalent saturated row representation

Let R_Z = row_Q(A) intersection Z^N, of rank r=N-d_R. It is likewise saturated by its definition. Its mod2 image has dimension r by the same divide-by-two argument, and is orthogonal to K_sat2 because each integral row vector in the rational rowspace annihilates the integer homogeneous kernel. The dimensions sum to N, so it is exactly the GF2 orthogonal complement. Thus (1) may alternatively be written as ALL parity equations
                      v·(x-1)=0 mod2,    v in R_Z,
not merely the originally presented GF2 rows. These additional equations are verified consequences of the actual rational hard count rows and the centered factor3, with exact integer coefficients. This is another way to see how binary torsion modes are discarded without excluding a true exact-one word.

## 2. Polynomial finite 2-adic acquisition without constructing large integer vectors

Standard polynomial Smith/Hermite algorithms can compute a genuine integer kernel lattice basis and reduce it mod2. For completeness we give an explicit local ring method sufficient for the chart; no numerical real rank threshold or full integer kernel extraction is required. Use N physical material columns, M actual rows and k=N+1, and work over Z/(2^k). Let r=rank_Q A. The integer Smith theorem gives unimodular integer matrices U0,V0 with
               U0 A V0 = diag(s_1,...,s_r,0,...),
each s_i positive nonzero invariant factor with s_i|s_{i+1}. The product of the s_i equals the gcd of all r-by-r minors (when r=0 the product is one). Pick a nonzero r-minor. Because every actual row has at most three ones, Hadamard's bound gives absolute determinant at most 3^(r/2). Thus
        sum_{i<=r} v_2(s_i) <= (r/2) log_2 3 < N (if r>0).
In particular every nonzero Smith factor has v_2(s_i)<k. Over Z/(2^k), for a nonzero factor s_i, its homogeneous equation s_i y_i=0 forces y_i divisible by 2^(k-v_2(s_i)), and hence y_i is even. A zero Smith factor imposes nothing. Since V0 remains invertible mod2, the set of physical binary residues of ALL homogeneous solutions mod2^k is exactly the span of the last N-r columns of V0 reduced mod2. This is also K_sat2, since the integer kernel itself is V0 times the lattice on exactly those last free coordinates. Therefore
       K_sat2 = {u mod2: A u=0 mod 2^k}.                 (3)
The result is independent of the integer Smith algorithm used, and the explicit k bound is deterministic and polynomial in the actual inventory size.

Now compute the right hand side of (3) just by modular row and column operations. Store each matrix entry as a k-bit residue. In the current remaining submatrix, choose a nonzero entry of minimum 2-adic valuation s (v_2 of the residue in {0,...,2^k-1}; the zero residue has valuation k). Swap it into the next pivot position. Multiply its row by the inverse modulo2^k of its odd part to normalize this pivot to 2^s. Every other entry of the remaining submatrix is divisible by 2^s, by minimality. Clear the pivot column by subtracting appropriate multiples of its row: for residue b divisible by 2^s, use an integer quotient b/2^s to obtain exact zero modulo2^k. Then clear the pivot row by corresponding column operations. All prior diagonal positions remain unchanged because operations are within the remaining submatrix. The transformations are invertible over Z/(2^k): swaps, multiplication by odd units, or addition/subtraction of multiples of another row/column. Continue until the remaining block is zero or no rows/columns remain. This gives an exact diagonal with r' nonzero pivots. It is not necessary to trial pivots from a hidden source rank; minimal valuation is measured directly.

Track the cumulative column operation matrix V modulo 2 (only its mod2 columns will be used). The diagonalized system has physical variables x=V y modulo2^k when full ring operations are considered; the mod2 tracked V is exactly its induced invertible binary transformation. Each nonzero diagonal pivot 2^s with s<k forces corresponding y coordinate even, while free zero columns admit arbitrary mod2. Consequently the tracked V columns belonging to the zero columns of the final diagonal exactly span the right hand side of (3). They are automatically independent mod2. Comparing their dimension N-r' with the Smith argument proves r'=r and gives the actual chart dimension d_R without any separate rational rank routine. One may additionally verify the extracted binary generators are in ker_GF2 A as a direct sanity check; the proof of equality and primitiveness uses the local ring derivation, not just that sanity check.

There are at most min(M,N) pivots and polynomially many operations on k=O(N)-bit residues; multiplication, modular inversion of odd units by extended Euclidean algorithm, and exact quotient computations are polynomial bit complexity. Tracking only the mod2 column operations is enough; no unbounded integer basis coefficients need be stored. This is a polynomial deterministic exact acquisition, not an assertion of practical sparse fill bounds on any particular huge stock. An actual implementation must still check measured rows/properness, its arithmetic and full physical word objective. The direct GF2 rank and real rank comparison are provided by the pivots. For a signed or arbitrary-row-width system additional centering/weight arguments would be needed; the theorem here is the positive ternary exact-one form.

## 3. Strict fixed old actual K7 control

Use exactly the 21-material/21-row K7 native inventory from the earlier frozen genus-one proof
c3-native-actual-graphic-readout-matroid-Ising-verified-genus-homology-labeled-Tjoin-port-matching-Walsh-Pfaffian-randomized-exact-K7-K333-proof-20261228.md.
Its rows were constructed by the three translated triangle orbits from base triples {0,1,2}, {0,1,4}, {0,2,4} on vertex labels modulo 7; materials were all 21 graph edges in fixed lexicographic order. We use the EXACT same actual 21 row arrays, now saved in the accompanying control.js/control.json. No new random sample or parameter scan, no rerun of the previous Pfaffian optimizer; just this fixed actual rank extraction. That prior actual inventory's full GF2 rank was 15 (six free odd phases), min odd weight9>legal7, with actual exact NO. The old real-nullity algorithm would already see the real full rank, which is why the following is not credited as a new real solver.

Our modular diagonalization with k=22 returned:
  15 nonzero pivots of valuation0,
  6 nonzero pivots of valuation1,
  no zero columns.
Thus full binary rank15/nullity6 but real rank21/nullity0. An independent exact integer Bareiss determinant calculation on the SAME actual matrix gave det A=576=2^6·9, agreeing with the total measured pivot valuation. The actual saturated chart is the singleton all-ones odd word (weight21), which is not legal weight<=7. Therefore exact target exclusion requires no remaining binary phase enumeration or genus graph-backend on this chart. All 21 proper distinct actual row scopes and all cubic material degrees were checked. The singleton's real binary weight and actual odd chart are verified; there is no hidden feasible solution. The replay script is deterministic, all actual row arrays included, and its output matched the frozen JSON exactly. This is one fixed existing raw fixture comparison, not a new stock search.

## 4. Strict growing actual connected cubic fixedgap NO with real-full but large binary nullity

The following analytic family shows the reduction is not restricted to a single tiny carrier, and can be transferred to genuine fixedgap loggirth by the independent full-IID odd-width exact-rank theorem. It is an easy real-full NO family, not an NP-hardness or general algorithm lower bound.

### 4.1 Fixed actual base circulant

Take the concrete 21-material/21-row matrix B0 with labels modulo 21 and row i containing the three distinct material labels
                       {i, i+1, i+3}.
Every actual material occurs in exactly three actual distinct rows, and all rows are proper distinct (indeed their three pair distances 1,2,3, with sign, are different mod21, so no material pair repeats; connectedness follows already by the i and i+1 incidences). It is a simple connected cubic bipartite incidence graph.

Over C this is a circulant, unitarily diagonalizable with eigenvalues 1+zeta+zeta^3 where zeta ranges over 21st roots of unity (or their inverses depending on the chosen Fourier convention, the set is the same). A sum of three unit complex numbers with one equal to 1 can be zero only if the other two are the two nontrivial cube roots of unity: from |1+zeta|=1 and |zeta|=1 one gets Re(zeta)=-1/2, and the third must be the other cube root. But then zeta^3=1, contradiction. Thus B0 is invertible over C, R_real and Q.

Over F2, the circulant is multiplication by f(X)=1+X+X^3 (up to inverse convention) in F2[X]/(X^21-1). This cubic has no roots in F2 hence is irreducible. Its roots are nonunit nonzero elements of F8 and have order exactly7 since F8^* has prime order7, and f(1)=1. It divides X^21-1 and the latter is squarefree in characteristic2 (21 odd). The kernel dimension of multiplication by f in this quotient equals deg gcd(f,X^21-1)=3: if h=gcd, factor f=h f1 and modulus=h g1 with f1,g1 coprime; f a divisible by modulus iff a divisible by g1, giving deg h free coefficients. Thus d_R(B0)=0, d_2(B0)=3.

We also need a genuine actual all-word defect bound, not mere real invertibility. For any binary assignment along the cyclic material positions, an exact row i forces
                    x_{i+3}=1-x_i-x_{i+1}.
When x_i=x_{i+1}=1 this is impossible. In all other cases the next bit is determined. On states (x_i,x_{i+1},x_{i+2})=(a,b,c), an exact row transition is (a,b,c)->(b,c,1-a-b). Enumerate all eight states:
  000->001, 001->011, 010->100, 011->110,
  100->000, 101->010, 110 and 111 have no outgoing exact transition.
Every path of exact transitions stops, and the longest is exactly
               101->010->100->000->001->011->110
with six transitions. This exhaustive state table verifies that no seven consecutive physical rows can all be exact for any binary word (including blocks crossing the cyclic wrap). Partition the 21 rows into three consecutive length-seven blocks. Thus every physical binary word, without legality assumption, violates the onehot count in at least three actual rows. Let Q denote the number of all non-count-one rows.

### 4.2 Connect arbitrarily many blocks while retaining real full rank

Take any odd positive integer t. Start with t disjoint true copies of B0. Choose one fixed actual base incidence type e (for example row0 to material0). All pool bijections are identity except that type e, where connect row-copy k to material-copy k+1 modulo t. This is a deterministic cyclic typed t-cover of the actual fixed B0, used only for this analytic carrier, not claimed to be a general gap-preserving cyclic lift. Each pool still a permutation, every actual row proper cubic and every material degree3, rows distinct. The graph is connected: B0 is bridgeless cubic bipartite (one-edge cut would force 3 times an integer shore count equal ±1), so B0-e is connected. Its t intact copies are connected in the pool e by the full t-cycle. This is a degree-preserving explicit physical construction of size N_base=21t divisible by3.

Let A_t denote this connected actual matrix. The complex Fourier transform on the sheet coordinate simultaneously diagonalizes identity pools and the single cyclic permutation. Its blocks (after convention for zeta or inverse) are precisely
                B(zeta)=B0 + (zeta-1) e_row e_mat^T
for t-th roots of unity zeta. Since B0 invertible and real, the rank-one determinant lemma gives
        det B(zeta)=det B0 [1+(zeta-1)c],
        c=e_mat^T B0^{-1}e_row in R_real.
If c=0 the multiplier equals one; otherwise a zero would require zeta=1-1/c, a real unit root. The possibilities are ±1, but zeta=1 gives multiplier one and t odd excludes zeta=-1. Consequently all Fourier blocks are invertible; A_t is invertible over C and Q. This proof does not need a determinant value or favorable inverse entry, only a single changed incidence type and odd t.

Binary rank is very different. The starting disjoint-block matrix B0 tensor I_t has GF2 nullity 3t. Altering the one actual pool changes only the single t-by-t block I_t to the cyclic permutation P_t; the binary update rank is at most rank(P_t+I_t)=t-1, as its kernel consists of the sheet-constant vectors. Hence rank can grow by at most t-1 and
                    d_2(A_t) >= 3t-(t-1)=2t+1,
                    d_R(A_t)=0.                         (4)
This is a growing actual linear dimensional discrepancy in the connected carrier itself. The saturated chart collapses to a singleton odd word; its all-ones weight is N_base>N_base/3, so it immediately certifies absence of a legal exact word. This is not intended as a hard example, just a strict scope demonstration of structural compression.

Crucially also a true fixed-gap NO holds for these actual connected graphs. Before altering the single pool, every physical binary word has at least3t count-one failures by the per-copy automaton table. Only t actual rows change their scopes (one row per copy; for t=1 even none). Holding any physical word fixed, each changed row can reduce Q by at most one. Thus after this particular cyclic connection,
                           Q >= 2t
for every physical word. For a physical LEGAL word, actual count buckets n0,n1,n2,n3 obey n0>=n2+2n3 by cubic degree and |x|<=N_base/3; parity defect D=n0+n2 and Q=n0+n2+n3<=1.5D. Hence
               D >= (2/3)Q >= 4t/3,
               D/N_base >= 4/63.                         (5)
This proves a genuine fixed legal gap uniform in odd t. It is NOT inferred from rank, real invertibility or generic cyclic gap preservation.

### 4.3 Transfer to genuine logarithmic-girth actual fixedgap accepted lifts

Now apply the previously independently audited exact-rank full-IID gap/loggirth theorem to these connected actual bases A_t, width L odd and polynomially large in 21t. The construction (4) alone did not assert logarithmic girth. The full-IID theorem's actual all-word entropy argument applied to gap (5), plus at most K+1 separated/compensation row switches, preserves some fixed positive legal gap with high probability on accepted output. Completeness and actual exact GF2 kernel verification produce
            ker_GF2 A_lift = repeated ker_GF2 A_t,
with binary dimension at least2t+1. By the odd-width 2-local split of the separate proven note, all real homogeneous modes of A_lift repeat those of A_t, and d_R(A_lift)=0. Thus the saturated binary chart remains the singleton all-ones word, and immediate absence of a legal exact-one word, on a growing actual CONNECTED proper square cubic inventory with verified genuine Theta(log N_lift) incidence girth and true fixed gap on the successful distribution. The physical binary nullity remains unbounded (indeed at least linear in 21t, or a positive power of the larger polynomial lift size), so this is not ordinary full-binary-rank preprocessing. No highwidth/minor transfer claim and no huge-exponent raw experiment. No arbitrary cyclic covers assumed gap-preserving; the only cyclic step here had its own explicit count-one loss bound (5).

## 5. Significance and limits

The exact target-safe affine dimension d_R is now usable by every previously developed GF2-normal compression and structural backend. On the fixed old K7 instance it eliminates all six binary torsion directions, and on the connected fixedgap family it eliminates at least2t+1 directions. Neither example supplies a universal low d_R or a new real-rank exponent. A hard source or a highgirth exact YES may of course have substantial real nullity, and near-word acquisition remains open. The local ring procedure is exact polynomial preprocessing, not a proof of NP subset BPTIME(n^{O(log n)}) or NP subset BPP. Independent mathematical audit requested for actual saturation, local pivot/Hadamard and analytic carrier. No raw run beyond the single fixed old K7 rank replay described above.
