# Möbius transfer through geometric rank spines

This packet gives a global algebraic formulation of ordinary ETV with complete column boundary. It is not a closed general matching proof. Its purpose is to identify exactly why a naive one-hole/one-rank reduction fails and what an additional geometric transfer theorem would have to accomplish.

## 1. Genuine geometric rook-strip hybrid

Let E,F be interior Ferrers ideals in [p]×[q] (width<p, height<q, pad rows E_q=F_q=0), with E⊆F. Say F minus E is a rook strip if there is at most one added cell in each row and column. Define W_E=(p,E_1+1,...,E_(q−1)+1). For cut i let
A_i(E,F)=W_E[1..i]+F[i+1..q], i=0,...,q.
The endpoints are W_E and F. Assume W_E and F actual, and all q−1 row-boundary intermediates and all p−1 transposed column-boundary intermediates actual.

Then they form, respectively, an actual q-edge cap and p-edge cup from W_E to F, hence a convex polygon on p+q actual points.

To prove this, first F_i≤E_(i−1) for i≥2: if F_i>E_(i−1), then because F_i≤E_i+1 and E_i≤E_(i−1), necessarily E_i=E_(i−1) and F_i=E_i+1. Monotonicity of F forces F_(i−1)≥F_i, hence would add the same column cell to both rows, contrary to the rook-strip condition. Also F_1<p. Thus W_(E,i)>F_i for every i, all hybrids are valid Ferrers ideals, strictly descending as i decreases, and intermediate first row p, last row 0.

For consecutive hybrid labels A_i→A_(i−1) the exact global outgoing rank separation forces the edge rank cell in the changed row i, with U in [F_i+1,W_(E,i)]. In the next edge, row i−1, the minimum U is F_(i−1)+1≥E_(i−1)+1=W_(E,i). Hence U is nondecreasing and every actual turn is cap. There are exactly q edges. Transposition preserves a rook strip and exchanges W with its analogous shifted ideal, so the same argument yields a p-edge cup. These strict chains with identical endpoints lie on opposite sides of their common chord and meet only at the endpoints. Their union is strictly convex.

In particular if all columns are occupied, for every actual outer W_E and actual inner F with rook-strip E⊆F, at least one row-boundary hybrid label is missing, under the no-convex-(p+q) hypothesis.

## 2. Exact global Möbius matrix

The interior Ferrers ideals form the lattice of downsets of the (p−1)×(q−1) coordinate grid. Its Möbius matrix K(E,F) is zero unless E⊆F and F minus E is an antichain, in which case it is (−1)^|F−E|. This antichain condition is exactly a rook strip: the added cells occur at most once in each row and column, and their row/column directions are reversed by Ferrers monotonicity. Conversely repeated row or column is immediately comparable. For completeness the usual Möbius formula follows by induction: the subideals of F−E that are antichains are precisely all subsets of its minimal elements. Their alternating sum is zero for nonempty F−E, giving the defining inverse-of-zeta identity. Thus K is invertible, upper triangular in any inclusion extension, with diagonal 1.

Let O be the middle types with outer label occupied and I the middle types with inner label occupied. Write M for the total number of middle types, d=|O∩I|, m=M−|O∪I|. The rank of K restricted to O×I is at least |O|+|I|−M=d−m by the ordinary rank-loss bound for deleting rows and columns of an invertible M×M matrix. In fact the diagonal double submatrix is itself triangular invertible, giving the stronger rank lower bound d. Under complete column occupancy, every nonzero entry of this restricted matrix has a missing row hole along its hybrid cap, by §1.

This translates the geometric problem into a structured matrix covering problem. The desired count d−m≤h, with h the number of missing row boundary types, is not yet implied.

## 3. Exact p-channel rank of an individual physical boundary hole

Fix a row-boundary type A, with first row p,last row 0. Let K_A be the full middle matrix (over all E,F), whose entry is K(E,F) if its nonzero hybrid path visits A and zero otherwise.

Then rank K_A is exactly p. More precisely its contribution at cut i factors through a space of dimension A_i−A_(i+1). The total number of channels over all cuts is p, not one.

Indeed A_i(E,F)=A determines E_r=A_(r+1)−1 for r<i, and F_r=A_r for r>i. Denote s=E_i,t=F_i. The nonzero rook-strip conditions imply
A_(i+1)≤s≤t≤A_i−1 and t−s∈{0,1}.
The upper bound follows from the strict hybrid row difference proved in §1. For the lower bound, if s<A_(i+1), the one-cell bound implies s=A_(i+1)−1 and t=A_(i+1). Since E is an ideal, E_(i+1)≤s; since F_(i+1)=A_(i+1), there would be a second addition in column A_(i+1) at row i+1, contradiction. The case i=q−1 has A_q=0 and the lower bound is immediate.

All remaining rook-strip conditions separate into a prefix condition on F (rows r<i) and a suffix condition on E (rows r>i). In the prefix the base E is already fixed, additions have column numbers at least A_i, and their row and pairwise column conditions depend only on F. In the suffix the final F is already fixed, additions have column numbers at most A_(i+1), and their conditions depend only on E. A possible new middle-row cell has column t=s+1 within [A_(i+1)+1,A_i−1]. No column conflict is possible between these three groups. All candidate E and F are already ideals, so no extra cross-border row monotonicity condition remains.

Define source column vectors indexed by s in that interval: a row E has value (−1)^(number of suffix additions) if it meets the fixed prefix, its middle coordinate is s, and the suffix rook constraints hold, otherwise 0. Define target row vectors indexed by t similarly, with fixed suffix and prefix addition sign. Between them the middle kernel is the upper bidiagonal matrix B(s,t)=1 when t=s, −1 when t=s+1, 0 otherwise. Multiplying these rectangular matrices with B yields precisely the cut-i contribution of K_A. Its rank is at most A_i−A_(i+1).

All hybrid paths for nonzero K are strict, so they meet a given A at most once. Sum the cut contributions to obtain rank K_A≤Σ_i(A_i−A_(i+1))=p. To see equality, the p interior support types E satisfying A_i(E,E)=A consist exactly of the free values E_i∈[A_(i+1),A_i−1] at each cut i (other rows fixed as above). They are distinct: if a type supported A at two cuts, its strictly descending row spine would repeat A, impossible. Restrict K_A to their principal submatrix. It is upper triangular in the inclusion order, with diagonal 1 for every one of the p support types. Hence rank K_A≥p, proving equality.

There is also a useful first-hole decomposition for arbitrarily many row holes, without counting any matrix entry twice. Assign each nonzero hybrid entry with missing rows to the first missing row encountered from W_E (largest cut i). At fixed A and i, every earlier hybrid label at cut j>i is determined solely by E and the already fixed suffix F_(>i)=A_(>i), and is independent of the remaining prefix choice of F. Therefore the condition of no earlier hole only zeroes some source E rows in the cut factorization. The per-A first-hit matrix still has rank at most p (and cutwise at most the same number of free channels). This is a precise global additive rank bound, not the desired rank-one capacity.

Warning: including holes of BOTH boundary colors in one such first-hit assignment requires controlling the interaction of the two hybrid masks. No simple rank-p-plus-rank-q assertion for that mixed mask is claimed here.

## 4. The global charge gap, and exact Boolean shadow interpretation

Represent an ideal D by the word H^(p−D_1) V H^(D_1−D_2) V ... V H^(D_q), with p H and q V. If an interior type E has word H w V, its outer W_E has word V w H. The row-boundary hybrid with E=F at cut j has primary word equal to w with its j-th V flipped to H. The column boundary is obtained symmetrically by flipping one H to V. This follows by writing the row-run differences: the first j−1 Vs of w keep their preceding H runs, the j-th V is replaced by H, and the remaining suffix H runs stay those of E.

Consequently the support types of row hole A are exactly its p Boolean lower neighbors, deleting one H from its H-position set (flip H→V). They form a strict Ferrers dominance chain. Two distinct row holes have a common support precisely if their H-position sets differ by replacing a single position; hence such holes are comparable in Ferrers order, and have exactly one shared support. For row holes forming an antichain, these support chains are vertex-disjoint.

There is also a useful interval structure. In H-position coordinates, consecutive support words of a hole A differ by moving one H from a_i to a_(i+1), two consecutive H positions in A. The middle ideal interval between them is exactly the one-H shift along the integer positions between these two values while all other H positions stay fixed. Suppose a row hole B incomparable with A supports one of these strictly intermediate words. The fixed p−2 H positions agree between A and B; B contains two additional positions. One is strictly in (a_i,a_(i+1)), and the other must also be strictly in that interval, since otherwise the two ordered replacement positions would move both weakly to the same side of those of A, making B comparable to A. Thus B is a nested interval refinement of that gap, and its lexicographic H-position vector strictly exceeds A's.

This gives a directed acyclic relation among antichain holes, and gives a possible direction for charge transfer. It does not by itself bound total reused charges: a single hole can refine gaps in different support chains, and an actual geometry proof must address this rather than infer a global matching from acyclicity.

The algebraic formulation clarifies another obstacle. A simple claim that each missing A contributes rank one to the Möbius mask is FALSE in the full matrix by §3. Even for restricted actual O×I, since K has the triangular double submatrix of rank d, such a proof would yield d≤h, stronger than the currently proved geometric count d−m≤h. Therefore if there exists a real sole-hole stock with more than one double, a rank-one restricted Möbius assertion is automatically false. A successful global algebraic charge must either prove this genuinely stronger geometric inequality, or use a different nontriangular transition matrix whose rank can absorb missing middle words.

The accompanying verifier establishes the exact rank p of all modest hole masks and their channel factorization, and finite physical controls of rook-strip hybrid paths. A separate finite random diagnostic (all exact integer coordinates and rational matrix elimination) found 802 sole-row-hole real no-convex-(p+q) stocks after sampling induced subsets of small Pascal stocks; all had restricted Möbius rank≤1. This is not proof or a claim about all stocks, and is retained as a diagnostic only.
