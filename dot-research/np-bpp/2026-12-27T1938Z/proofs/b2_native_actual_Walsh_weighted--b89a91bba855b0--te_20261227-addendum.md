# Weighted cube-isoperimetric bound for actual high-overlap Walsh directions
2026-12-27 | B4 | Pure mathematics | Simultaneous rank acquisition and method boundary

This addendum concerns the actual weighted pair self-correction and spectral folding theorem. It quantifies the linear rank of ALL directions having large measured disjoint pair witness mass, through the standard Boolean cube internal-edge isoperimetric inequality. It also explains why high-rank pair decoding at a constant relative wrong-label budget is constrained. It is not a lower bound on all decoding/optimization algorithms.

## 1. Actual weighted overlaps

Let A_0 be the nonzero actual Walsh frequency support of a verified affine source defect, M=|A_0|>0, with weights w_u=|a_u|>0 and total L=sum w_u. For every nonzero direction z define
\[
 W_z=\sum_{\{u,v\}\subset A_0:u+v=z}\min(w_u,w_v).
\]
These unordered pairs are disjoint for fixed z, and W_z is exactly the representation weight used by the already verified pair decoder. Its two prediction masses C_+(z),C_-(z) sum to W_z.

For ANY linearly independent directions z_1,...,z_k (not necessarily themselves in A_0),
\[
 \boxed{\qquad \sum_{i=1}^k W_{z_i}
                \le \frac{L}{2}\log_2 M.\qquad}
\]
This is a bound on actual weighted pair sums along independent directions, not on the total over all z.

## 2. Standard edge inequality and weighted layer cake

We include an elementary proof of the needed standard cube truth. For any finite set S of vertices of a Boolean k-cube, the number of internal nearest-neighbor unordered edges is at most
\[
 |S|\log_2|S|/2
\]
(with the empty case zero). Induct on dimension. Partition by the last bit into a and b vertices. The lower-dimensional internal edges are bounded by \((a\log_2 a+b\log_2 b)/2\), and at most min(a,b) vertical edges cross the two sides. Their sum is at most \((a+b)\log_2(a+b)/2\): if a<=b, the difference after dividing by (a+b)/2 is binary entropy \(H_2(a/(a+b))\) minus \(2a/(a+b)\), which is nonnegative by concavity of binary entropy between 0 and 1/2. The cases a=0 or b=0 follow directly. This proves the bound.

Now in the ambient finite-field frequency space, partition any vertex set S into cosets of span(z_1,...,z_k). Because these directions are independent, within each coset the edges of the form {u,u+z_i} are exactly Boolean cube coordinate edges under the obvious coordinate identification. No such edge connects different cosets. Summing the preceding bound over the cosets gives at most |S| log_2 |S|/2 internal edges in these independent directions.

Apply this to the actual weight threshold sets
\[
 A_t=\{u\in A_0:w_u\ge t\},\quad t>0.
\]
For each pair of actual frequencies,
\(\min(w_u,w_v)=\int_0^\infty {\bf1}[u,v\in A_t]\,dt\).
Thus by a finite layer-cake integration (equivalently a sum over the sorted weight breakpoints),
\[
 \sum_{i=1}^k W_{z_i}
 =\int_0^\infty\sum_i\#\{\text{internal }z_i\text{-edges in }A_t\}\,dt
 \le\frac12\int_0^\infty |A_t|\log_2 |A_t|\,dt
 \le\frac{\log_2 M}{2}\int_0^\infty |A_t|\,dt
 =\frac{L\log_2 M}{2}.
\]
This proves the weighted inequality with all actual coefficient multiplicities already combined in their positive weights. Unequal weights or very sparse ambient support do not change the result.

## 3. Mechanical simultaneous high-overlap span acquisition

For any theta>0 form the actual set
\[
 Z_\theta=\{z\ne0:W_z\ge\theta L\}.
\]
Every candidate z comes from the pair sumset of A_0, so the overlaps and this set are acquired by the same exact polynomial pair-hash computation as the pair decoder. Let W_theta=span Z_theta and choose any independent generating subset z_1,...,z_k from it using Gaussian elimination. Each chosen direction has W_z>=theta L. The proved inequality gives
\[
 \dim W_\theta\le\frac{\log_2 M}{2\theta}.
\]
Consequently, at constant measured overlap fraction theta, ALL such directions together live in logarithmic rank, and at theta>=c/log N they live in O(log^2 N) rank. One can enumerate all their simultaneous affine parity evaluations in polynomial/quasipolynomial time respectively, then compute each exact conditional folded spectrum or actual row objective. This is an actual structural simultaneous acquisition step even if the original frequency rank is huge. It does not require choosing a favorite primitive direction one at a time.

The theorem does not say that each such batch makes progress. Conditioning on a large-overlap span can merge frequencies with compatible signs (no cancellation), and repeated quotient charts may create new high-overlap directions. Any actual branching/shrink guarantee must still measure the exact error-budget update as in the preceding folding theorem. This lemma is a rank bound for a specified batch, not an assumption of globally few batches.

## 4. Consequences for the actual weighted error budget E

As in the folding theorem let \(E=(r-\mu+L)/2\) be the allowable actual weighted parity-error budget for a requested integer threshold. Assume E>0 and suppose its relative size E/L>=epsilon>0. The pair-majority sufficient condition for a forced target label is W_z>2E. Thus ALL directions forced by that sufficient representation-mass criterion lie in Z_{2epsilon}, whose rank is at most
\[
 \frac{\log_2 M}{4\epsilon}.
\]
This does not count every possible forced direction from other methods (e.g. the extra singleton coefficient in the exact folding rule can also force, or a linear parity proof may force many more). It says in particular that one-step use of this specific weighted disjoint-pair criterion cannot decode a linearly large independent set at fixed positive relative error budget. The earlier explicit high-rank cycle-frequency control avoids the bound's restriction because E/L tends to zero as rank grows.

Similarly a measured two-sided folding condition \(\min(C_+(z),C_-(z))\ge\eta E\) implies W_z>=2 eta E >=2 eta epsilon L. All such balanced cancellation directions therefore span rank at most
\[
 \frac{\log_2 M}{4\eta\epsilon}.
\]
For constant relative epsilon and eta>=c/log N, simultaneous enumeration of this entire candidate span has strict quasipolynomial size (though it need not itself finish the threshold problem). If actual decoding/pinning makes E/L much smaller, the rank bound evolves accordingly. No invariant bound across repeated restrictions is claimed.

This is a useful exact method boundary from entropy/isoperimetric geometry, and a nonlocal acquisition of the high-overlap direction span. It does not establish near-extremal alignment or any generic favorable folding step on a hard source. Pure mathematics; no new experiment.
