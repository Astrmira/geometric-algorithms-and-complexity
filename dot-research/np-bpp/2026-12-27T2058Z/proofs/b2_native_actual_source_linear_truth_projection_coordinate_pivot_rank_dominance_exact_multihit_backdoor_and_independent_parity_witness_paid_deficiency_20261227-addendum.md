# Coordinate-pivot dominance for actual clause projection ranks and the independent parity-witness paid boundary
2026-12-27 | B4 | Pure mathematics | Structural guidance for nonuniform inner-product semantic chart acquisition

The actual inner-product witness chart uses a chosen truth tangent T and its local projections \(H_r\). This addendum proves that merely making these local projection ranks small is no more powerful than an actual coordinate-variable backdoor of the same dimension. Any advantage of a noncoordinate chart must use its affine OFFSETS or compatible dependent parity conditions, not local rank caps alone. We also give the exact independent parity-witness matroid acquisition on a fixed actual truth coset and a physical paid-deficiency boundary for that particular certificate. No generic source NO or solver lower bound.

## 1. Actual coordinate-pivot dominance, all rows simultaneously

Let T be ANY subspace of the original n-dimensional physical truth tangent over GF2, and let \(W=T^\perp\) be its actual normal span of rank k. Choose k ACTUAL physical coordinate pivots J for a basis matrix of W; projection of W to these coordinate positions is injective (the k by k basis-column submatrix is invertible). This does not assume the normals are sparse, and J can be acquired by Gaussian.

For any actual proper source row r with three distinct variable IDs let \(F_r\) be the three-dimensional coordinate-normal space supported on those original physical positions. Write \(H_r=\pi_r(T)\) for T's actual coordinate projection to the row's three positions, with \(h_r=\dim H_r\). The annihilator of this local projection corresponds exactly to \(W\cap F_r\), so
\[
 \dim(W\cap F_r)=3-h_r .
\]
Every vector of \(W\cap F_r\) projects to J supported only on J∩r. Because this projection is injective on all W, its image here has dimension \(3-h_r\), at most \(|J\cap r|\). Consequently
\[
 |J\cap r|\ge3-h_r
 \quad\text{for EVERY original actual row r}.
\]

Now take the coordinate truth subspace \(T_J=\operatorname{span}\{e_v:v\notin J\}\). Its dimension is exactly that of T, namely n−k. Its actual local projection ranks are
\[
 h'_r=|r\setminus J|=3-|r\cap J|\le h_r
 \quad\text{simultaneously for all actual rows}.
\]
Thus any actual noncoordinate truth tangent is dominated, for all local projection-rank UPPER bounds simultaneously, by an explicitly acquired coordinate-subspace of the same global dimension. This statement is independent of literal signs and row-sharing patterns; it generalizes to other proper uniform arities with their actual coordinate-normal dimensions in place of 3. It is not a statement that the two affine charts have the same truth-value sets.

In particular for ANY prescribed local rank caps \(a_r\in\{0,1,2,3\}\) the optimum achievable truth tangent dimension has the exact characterization
\[
 \max\{\dim T:h_r\le a_r\ \forall r\}
 =n-\min\{|J|: |J\cap r|\ge 3-a_r\ \forall r\}.
\]
The inequality in one direction is the pivot dominance. Conversely any actual coordinate multihit cover J gives a coordinate T_J with exactly those complementary local ranks, proving equality. No algorithmic simplification of the underlying minimum multihit cover is asserted; the point is that allowing dense linear normals cannot improve its optimum rank-only parameter. With cap one this recovers the actual co-row independent set maximum; with cap two it is precisely the minimum variable hitting set to leave residual clauses of width at most two after fixing the hit variables. These are familiar coordinate backdoors, credited as such.

### Affine-offset limitation

All above is about the linear truth tangent and its local projection ranks. In the actual inner-product witness chart a clause can be AUTOMATICALLY true on a truth coset \(x_0+T\) if its literal offset \(\ell_r(x_0)\notin H_r\). Replacing the linear T by T_J need not preserve this offset condition or any actual exact target. For example a literal parity equation on two variables may force their truths opposite (automatically satisfying their row) while fixing a single pivot variable to a different actual bit may leave the row live. Thus the lemma explicitly does NOT prove coordinate dominance of resolved rows, actual defect, target preservation, or nonuniform control laws. Any improvement of a noncoordinate chart may reside in precisely that offset/affine parity information, rather than smaller local projection rank.

## 2. Genuine independent parity-witness acquisition on a fixed actual coset

Use the exact inner-product witness representation \(\ell_r(x)\cdot w_r=1\) of each actual OR3 clause. Fix a genuine affine truth coset \(x_0+T\), with arbitrary chosen origin and verified tangent; it need not contain a satisfying truth word. For each clause compute its actual local projection \(H_r=\pi_r(T)\). If \(\ell_r(x_0)\notin H_r\), every word of the coset satisfies the original clause, so count this physical row as resolved. Otherwise it is unresolved. If such a row has h_r=0, it is permanently false throughout the coset and cannot be repaired within it.

For an unresolved row with h_r>0, each nonzero actual linear covector \(\lambda\in H_r^*\) gives a sufficient condition for genuine satisfaction,
\[
 \lambda(\pi_r(t))=1-\lambda(\ell_r(x_0)),\quad t\in T .
\]
Indeed its actual complete literal vector is in H_r, and nonzero evaluation makes it nonzero, so the physical OR row is true. Every possible true row word admits at least one such witness. The pullback normal \(a_{r,\lambda}=\lambda\pi_r|_T\) is an actual nonzero covector on T because its projection onto H_r is surjective. List all the nonzero covectors (at most seven in proper OR3); keep their actual affine RHS. Do not include permanently false h=0 rows in this bank.

Select a maximum set of linearly independent pullbacks, at most one per actual unresolved row, by ordinary linear/partition matroid intersection on the labeled actual option ground. For nonnegative supplied physical row weights use weighted selection. In the unweighted main case let s be the maximum independent witness row count. These s independent actual nonzero normals define a surjective evaluation map onto GF2^s. Thus THEIR chosen RHS values are always simultaneously realizable, even if the original coset has no exact satisfying target. Gaussian gives an actual t in the coset satisfying them all. Every resolved row and selected witness row is actually true; evaluate every original physical row after backfill. If u is the original count of unresolved rows (including permanent false), then
\[
 D_{\rm OR}(x_0+t)\le u-s .
\]
The bound is exact as a stated paid-row guarantee: the unspecified unresolved rows may also turn out satisfied, only actual verification counts. This mechanism is target-free. It is the standard independent-representatives/Hall idea on actual affine parity options, not a claim that dependent consistent witnesses cannot be much better. For a coordinate subspace T each unresolved row's projection is a span of its actual free-variable coordinate normals, giving the usual provider-matching witness mother; the general affine statement uses actual pullbacks and offsets.

If desired one may retain the selected actual parity equations as permanent satisfied constraints, restrict the truth chart, recompute the resolved rows and continue. Any original row once guaranteed true by its parity remains true on this restricted descendant chart. But arbitrary chosen signs may permanently make other rows false; this does not prove global progress. The next limitation specifically concerns the simple certificate u−s relative to a starting coset.

## 3. Quantitative boundary for that paid certificate on bounded-occurrence source

Let each actual physical truth variable have degree at most d in m proper ternary rows. For a fixed affine truth coset with tangent codimension k, choose its actual normal pivots J as in Section 1. Every resolved row necessarily has local projection rank h_r<3 (if H_r were the whole GF2^3, its literal offset could not be outside it). The pivot lemma then says every such row touches at least one actual variable in J. Therefore the number of resolved original physical rows is at most \(d k\), even if its parity offsets are amazingly favorable. In particular \(u\ge m-dk\). At most \(\dim T=n-k\) independent parity witnesses can be selected. Hence this particular computed certificate satisfies
\[
 u-s\ge m-dk-(n-k)=m-n-(d-1)k .
\]
This is a lower bound on the quantity ASSURED BY THE INDEPENDENT-REPRESENTATIVE PAID CERTIFICATE, not on the actual defect of its returned truth word. The latter may be far smaller if many other rows happen to become true together. It also does not lower-bound the possible number of dependent-compatible witness equations on that coset.

For proper exact5, \(m=5n/3,d=5\). To obtain a certificate \(u-s\le r_{\rm pay}\) simply by this bound and independent selection it is necessary that
\[
 k\ge\frac{2n/3-r_{\rm pay}}4.
\]
Thus for small fixed relative allowed defect \(r_{\rm pay}=\varepsilon m\) (e.g. fixed \(\varepsilon<2/5\)), a linear original truth codimension is needed, not a polylogarithmic number of arbitrary original affine pins. An actual verified returned word below threshold is always valid even if this conservative certificate is much worse, and a chosen high-rank semantic coset can still give useful structure. No generic inexpensive access to the necessary high-rank favorable truth coset is asserted.

## Scope and decision

This gives an exact coordinate-dominance lemma for local linear RANK conditions and a distinct physical paid-certificate limitation for choosing independent parity witnesses on a true affine truth coset. It clarifies why an arbitrary dense truth tangent is not by itself a better backdoor, and why independent witness acquisition alone will not yield tiny paid gaps on the untouched bounded-occurrence exact5 cube. A viable new mechanism must exploit affine offsets to resolve rows, genuinely dependent-compatible witness structure, nonuniform target-free high-rank coset acquisition, or another actual source solver. It is not a lower bound on arbitrary assignments, SAT, native B2, or original physical defect. No new raw or synthetic stock is used.
