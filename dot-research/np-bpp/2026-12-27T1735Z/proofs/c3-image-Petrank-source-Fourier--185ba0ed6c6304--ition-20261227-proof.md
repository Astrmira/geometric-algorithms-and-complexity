# Exact source Fourier partition via fermionic Pfaffian signs, finite-field Walsh topology correction, and mechanical low-rank completion
Frozen 2026-12-27. Cross-domain positive algorithm on actual Petrank upstream source, not an unproved claim of universal low rank. Exact Fourier even-root-star identity from the separate source partition note, actual row/witness IDs throughout. Exact computation includes source SAT at t=0 and true witness self-reduction. New mechanical result is a constant-factor sparse-erasure polar rank completion, not an assumption that an optimal completion is known.

## 1. Exact physical pairing expansion
For any proper source of width at most3 with nonempty rows, row r of length l_r, uniform independent truth roots and uniform actual witness choice in that row, use spin s_v=+1/-1 for source truth and sigma_e=+1/-1 for actual literal sign. As proved in preceding polymer note,

    Z(t) = product_r a_r  H(u),
    a_r=(1+t)/2,
    u_r=(1-t)/(l_r(1+t)),
    H = sum over actual incidence sets F,
            deg_F(r)<=1 each physical row, deg_F(v) even each actual root,
            product_(e=(r,v) in F)(u_r sigma_e).

For original proper OR3 all u_r equal. The spin parity proof is exact: row factor t+(1-t) times its true-literal fraction equals a_r(1+u_r sum sigma_e s_v), choose at most one actual incidence per row, average independent spins. At t=0, Z(0)>0 iff actual source SAT. At rational t>=0 all coefficients rational and no t=-1 singularity.

Choose ANY actual total order on physical row IDs, indexing 1..m. Make the row-pair multigraph G: for each actual root v, and each unordered pair of DIFFERENT rows r,s containing it, create one actual edge e=(v,{r,s}) with weight w_e=u_r u_s sigma_(r,v) sigma_(s,v). Proper row ensures no loops. Parallel edges given distinct actual root labels are distinct, never merged artificially for topology. For fixed maxocc d, G has O(n d²) edges and each row at most 3(d-1) incident pair-edge IDs. A physical matching M in G selects each row at most once. At every root v the endpoints of its selected root-v pair edges form a distinct even port subset S_v. Conversely every actual F contributing to H yields all possible pairings of each S_v independently; those pairings form physical matchings because different S_v use disjoint row IDs.

For two pair edges with DISJOINT endpoints, cross(e,f)=1 iff their endpoints interlace in the chosen total linear order (one of r<a<s<b or a<r<b<s). For any pairing on an ordered even set S of 2k endpoints, the Pfaffian sign is (-1)^(number of pairwise crossings), standard from the permutation sign by ordering pair first endpoints and counting inversions between pairs. In detail a nested pair contributes two inversions (even), disjoint ordered pairs zero, crossed pair one; permutations of whole pairs have even sign. Use local root port ordering inherited from the GLOBAL actual row order. Let C_v(M)=sum of crossing indicators of selected pair edges both labelled v, mod2. Every pairing of fixed S_v has weight product of its actual signed incidence factors, independent of which pairs chosen. The sum of signs of all pairings on S_v is Pf(J_|S_v|)=1 for J skew with every upper entry1, lower -1. Direct induction: expand first row Pf(J_2k), signs (-1)^j for j=2..2k, each smaller Pf(J_2k-2)=1; the alternating sum is one, including base empty Pf=1.

Therefore the exact desired polynomial is

    H = sum_(actual ordinary matchings M of G)
             (product_(e in M) w_e) (-1)^(sum_v C_v(M)).

This is a fermionic local pairing identity, not ordinary unsigned matching. At maxocc5 the local even subsets are size2 or4, where the latter's three pairings have signs +,-,+ in their actual local order; the induction works for arbitrary fixed maxocc too.

## 2. Global Pfaffian sign correction as a quadratic Boolean form
Let E_p be the set of all ACTUAL pair-edge IDs, p=|E_p|. Boolean vector z in GF2^p indicates a matching when incident edge IDs have disjoint row endpoints. Define the quadratic form on all z (arbitrary nonmatchings permitted as external evaluation points)

    Q(z) = sum_{unordered pairs e,f,
                 distinct root labels,
                 disjoint row endpoints}
              cross(e,f) z_e z_f  (mod 2).

For any real matching M, global Pfaffian crossing parity over all pair edges is sum_v C_v(M)+Q(M); because mod2, multiplying by (-1)^Q converts the global sign into the desired local sign. Coefficients for pairs e,f SHARING an actual row endpoint may be set arbitrarily: no physical matching selects both, so those quadratic monomials vanish identically on every actual matching. This is the only free-entry class used here. No change to disjoint pair coefficients, even if some other global condition might forbid a pair. Linear additions can be tracked by edge sign twists, but are not needed. Let B be the p-by-p alternating polar Gram of Q, offdiagonal coefficients and diagonal0. All arithmetic GF2. Its rank r is even.

The Boolean phase (-1)^Q has an *exact sparse Walsh transform*. Proof explicitly:
* Radical R0=ker B. Q restricted to R0 is linear, since polar form zero there. For any character vector a in GF2^p,
  
      fhat(a)=2^(-p) sum_z (-1)^(Q(z)+a·z).
  
  Translating z by v in R0 multiplies sum by (-1)^(Q(v)+a·v). Hence fhat(a)=0 unless a restricts to Q on the entire radical. These consistent linear equations define an affine coset of dimension r because any linear functional on a subspace extends.
* On any such a, choose a complement W to R0, so restricted polar form on W is nondegenerate alternating. Compute a symplectic basis by ordinary GF2 Gaussian elimination, pairing vectors with polar product1 and taking orthogonal complement successively. Dimension r, split into r/2 hyperbolic pairs. On their coordinates X_j,Y_j, Q+a is sum_j X_j Y_j plus an explicit linear form sum_j alpha_j X_j+beta_j Y_j (all mixed polar entries vanish except each pair; evaluate basis coordinate values for linear terms). The radical contribution vanishes by compatibility and its sum supplies 2^(p-r). The two-bit sum for each pair is
  
      sum_(X,Y in {0,1}) (-1)^(XY+alpha X+beta Y)
          =2 (-1)^(alpha beta).
  
  Thus fhat(a)=2^(-r/2)(-1)^(sum_j alpha_j beta_j), nonzero on EVERY a in the coset, and no other coefficient. This holds also rank0, where one character remains.
* Enumerate the affine coset mechanically via solving its linear equations and listing 2^r basis choices, compute each sign in polynomial work. Fourier inversion on the finite Boolean group (ordinary character orthogonality) gives (-1)^Q(z)=sum_a fhat(a)(-1)^(a·z) exactly, including all physical matching z.

This retains signed irrational-free amplitudes: r even and coefficients are signed rational powers of two. Each character just TWISTS signs of actual pair-edge weights, not physical source literals or selection count.

## 3. One ordinary Pfaffian evaluates each twisted global-signed ALL-matching sum
For a character a, make skew matrix A_a on the ordered actual row vertices:
    
    (A_a)_(r,s)= sum_(actual pair edges e joining r<s)
                         (-1)^(a_e) w_e,  lower opposite, diag0.

Summing parallel edge weights is valid by expanding each matching term and choosing the actual label; two parallel choices cannot be used simultaneously because each consumes the same two rows. If m odd append one isolated dummy row at end, with A_a zero on its incident positions (this dummy is purely algebraic, not a physical source row/witness). Let m' even be augmented size. For each EVEN subset S of ordered vertices, the Pfaffian Pf((A_a)_S) is precisely the sum over matchings with endpoint set S, with global Pfaffian crossing sign and twisted actual edge weights. Terms containing the isolated dummy vanish. Sum over S counts ALL matchings, not just perfect ones.

We can evaluate this sum by a single full Pfaffian. Let J be skew m'-by-m' all upper entries 1 and let D diagonal D_ii=(-1)^i (either 1-based or 0-based simultaneously, DAD unchanged by -D). Pfaffian expansion selecting entries from either summand gives exact minor-summation identity

    Pf(J+B') = sum_{even S} shuffle(S) Pf(B'_S) Pf(J_(S^c)),

where shuffle(S)=(-1)^(sum_{i in S} i - |S|(|S|+1)/2) with 1-based original indices bringing S first in its own order and complement in its own order. One can see it directly by taking a perfect matching on all vertices, marking its edges chosen from B' vs J, and collecting endpoint sets; global permutation splitting factors with exactly this shuffle sign. Pf(J complement)=1 by preceding induction. If |S|=2k, |S|(|S|+1)/2 mod2=k. Take B'=-D A_a D. Restrict to S: Pf(B'_S)=(-1)^k (product_{i in S} (-1)^i) Pf(A_(a,S)). This sign exactly cancels shuffle(S). Therefore

    Pf(J - D A_a D) = sum_{even S} Pf((A_a)_S)
                   = twisted global-signed all-matching sum.

The minus sign and both diagonal factors are essential. If m' odd without dummy, ordinary full Pfaffian would not be defined. Combining §§1–3 yields the exact algorithmic identity

    H = sum_(a in affine Walsh support) fhat(a) Pf(J - D A_a D),
    Z(t)=product_r a_r · H.

No graph planarity, planar crossing approximation or Pfaffian orientation theorem is assumed. This formula uses 2^r Pfaffians on actual row vertex size O(m).

### Exact bit complexity
The pair weights at rational t>=0 are rational of polynomial bit length in input/t bits. For widths 1/2/3 original proper source, take a common denominator for all u_r u_s; even for arbitrary given rational u_r values of bounded display bits, a product of their denominators squared has polynomial bit length. Scale each skew matrix to integer by a common positive denominator L. Pfaffian scales as L^(m'/2), and determinant/minor bounds on integer bounded entries give polynomial bit length for all needed Pfaffians. Use standard rational Pfaffian elimination (no ambiguous square root of determinant): permute any nonzero skew pivot to first two rows/cols, multiply permutation sign, use congruence of determinant1 to eliminate the two-by-two invertible skew block and update Schur complement, multiply its upper entry, recurse. If no nonzero pivot and positive dimension, Pf=0. This is polynomial field operations; intermediate Schur complements are ratios of minors/inverse cofactors of selected nonsingular blocks of the original rational matrix, so common denominators and integer determinant bounds give polynomial bit sizes. Alternatively fraction-free skew elimination gives same. Walsh coefficients have denominator 2^(r/2); all 2^r Pfaffians share common rational denominator bound, so summing exactly does not create an exponential-length fractional denominator. Numerator bit length increases by at most O(r) from number of terms. Thus exact deterministic algorithm 2^r poly(n,m,input bit length), r from physically constructed/verified polar completion.

## 4. Exact source decision and physical backfill, rank monotone self-reduction
At t=0 this computes the exact weighted nonnegative probability Z(0) and checks whether positive. Arithmetic exact despite huge signed cancellation. Z(0)>0 iff actual source SAT, since every source word and witness pick has positive probability. This is exact SAT, not merely fixed-gap approximation. If r=O(log n) yields polynomial time, if r=O(log² n) yields n^{O(log n)}, conditional on measured completion rank; no universal small r assumed.

If YES, acquire the actual truth word by usual variable self-reduction WITHOUT a larger crossing rank parameter. Pin an actual root truth phase, remove each physically satisfied row, shorten other rows by deleting false pinned literals; detect empty clause immediately. All remaining rows are actual shortened nonempty width1/2/3. Reapply §1 with row-specific u_r at t=0 for uniform witness on remaining physical literals; exact SAT test remains. Retain the inherited relative row ordering; every pair-edge ID in the residual lies among original actual pair edges (only roots/row incidences deleted). Consequently every crossing and same-root label relation on remaining disjoint edges stays unchanged. Restrict the verified complete polar matrix, including any chosen shared-endpoint free entries, to this actual subset: its rank cannot increase as principal submatrix. Thus each pin decision uses at most 2^r Pfaffians. Test one or both phases as needed, preserve an actual YES branch, until all root bits fixed. Verify every original source row, and use prior true Petrank triplet/garbage/equality/pad/fiber-repeat backfill to get D=0 on actual verified image lift. For source NO, exact zero is sound with no gap assumption. Neither algebraic dummy row nor virtual pair edge is ever output as a source/material choice.

## 5. Mechanical acquisition: constant-factor completion of bounded erasures in the actual polar matrix
A stronger positive result: for ANY fixed actual total row order, mechanically find a low-rank completion whenever one exists up to a constant factor depending only source degree. No need guess all free entries or pay exponential over their number. This is a special alternating matrix completion with bounded erased entries per row, not arbitrary low-rank completion.

The partial alternating polar matrix has fixed offdiagonal entries for every pair of DISJOINT actual pair-edge endpoints, prescribed Q coefficients as in §2. Entries for two edges sharing a physical row are free symmetric partners; diagonal0 fixed. Let D0 bound the number of free neighbors of any pair-edge ID. A row vertex has at most 3(d-1) incident actual pair edges, so each pair edge touches at most 2(3(d-1)-1) others (parallel edges still counted as distinct, and counting twice is only overestimate). Thus D0 <=6(d-1)-2 constant for d>=2, or zero when no pair edges. Let r_* denote minimum rank among all completions with these fixed entries.

Greedy algorithm:
* Maintain a set P of pair-edge IDs whose physical endpoints are pairwise disjoint (an actual matching) and whose fixed full principal matrix B_PP is nonsingular. Initially empty, regarded nonsingular of rank0.
* Good edges G outside P are those sharing no row endpoint with any P edge. For every such e, its entire B_eP vector is fixed and known. For disjoint e,f in G, their actual prescribed entry B_ef is fixed. Compute known Schur residual

      C_ef = B_ef + B_eP (B_PP)^(-1) B_Pf

  over GF2. Empty pivot set means residual B_ef. If any disjoint e,f in G have C_ef=1, append both to P. The new P remains actual pairwise-disjoint; its new Schur block on these two edges is [[0,1],[1,0]], invertible. Diagonal of that block is zero because the inverse of a nondegenerate alternating matrix is alternating: for any a=B_PP x, a^T B_PP^-1 a=x^T B_PP x=0. Thus enlarged fixed principal block is nonsingular. Repeat.
* At stop, every prescribed entry of the good-good residual for distinct pairwise-disjoint edges is zero. Fill each FREE symmetric entry for good-good edges sharing a physical row with the prediction B_eP B_PP^-1 B_Pf. This makes its Schur residual zero too. Diagonal is zero automatically as above. All other free entries (those involving an exceptional edge B outside P not good) fill arbitrarily, e.g. zero, keeping symmetry and diagonal0. This is a genuine permitted completion for Q on every actual matching.

Let t=|P|. Every possible completion had this same nonsingular principal block, so r_*>=t. Every exceptional outside edge shares a physical row with some P edge, so at most D0 t exceptions. Eliminate B_PP in constructed complete matrix, obtaining residual arranged good G then exceptional B, with good-good block identically ZERO. Its rank is <=2|B|: one may first keep only exceptional columns (rank <=|B|), then the remaining good columns have support only exceptional rows (rank <=|B|). Therefore its total rank r satisfies

    t <= r_* <= r <= t+2D0 t <= (1+2D0) r_*.

In particular when t=0, all prescribed disjoint entries were zero and choosing free entries zero gives rank0. No large missing block is guessed. The greedy actual matching, fixed principal pivot minor and completed matrix/rank are full certificates; polynomial GF2 algebra, find disjoint pairs mechanically by actual row IDs. Each iteration appends two and there are at most p/2 iterations, so polynomial time. One may choose among eligible pairs deterministically any fixed order. The guarantee holds for every such choice, not just optimal heuristics. With maxocc5, D0<=22, constant factor<=45.

This establishes target-free low-rank completion ACQUISITION for the fixed actual row order: if ANY free-entry completion has rank O(log² n), this algorithm finds a verified rank O(log² n) completion and §4 gives quasipolynomial exact source SAT/physical backfill; similarly log rank gives polynomial. The promise itself may fail. It does not optimize the actual row ordering, which changes the prescribed disjoint-edge crossing signs; row-order topology/alternative representations remain a future problem. It also does not infer low r from bounded occurrence, high source/native girth, or existence of a SAT target. It is a constructive approximation specific to partial alternating matrices whose erased entries are locally bounded pair endpoint collisions. This is not a general matrix-completion approximation claim without that hypothesis.

The two major outputs here are exact Fourier/Pfaffian/Walsh source counting and this polynomial low-rank completion acquisition. Together they enable exact computation on actual instances with favorable topological crossing correction, rather than a guessed witness law or approximate LP integrality. No universal low-rank class theorem, NP inclusion, or runtime lower bound claimed.
