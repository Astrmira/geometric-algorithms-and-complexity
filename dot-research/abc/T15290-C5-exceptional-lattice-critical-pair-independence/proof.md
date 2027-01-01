# Exceptional lattice packing gives actual critical pair graphs far beyond clique-density bounds in higher dimension

## Statements

1. There is a connected compact C∞ ordinary Euclidean curve in R⁹ of reach one with 240 real sampled labels whose exact pair graph for closed balls of radius at most one has independence number exactly 16; its hitting number is 224. Arbitrarily many disjoint translated copies give the ratio α/n=1/15 on a single connected curve. Thus the possible general-dimensional conjecture α≥n/(d+1), inspired by the exact clique bound d+1, is **false** in dimension nine. This does not refute the separate spatial d=3 conjecture α≥n/4.
2. The ordinary shortest-vector contact graphs of growing boxes of the scaled E8 lattice, each separately realized as actual critical pair graphs of connected reach-one curves in R⁹, have exact asymptotic independence ratio 1/16. In R²⁵, analogous Leech-lattice stocks yield limsup α/n≤(2/3)^12=4096/531441≈0.007707. These use the established optimal sphere-packing theorems, not a new proof of them.
3. More generally a lattice packing with minimum center distance two and next possible vector norm at least σ>2 yields a curved critical pair independence ratio at most (Δ*_D/Δ(Λ))(2/σ)^D asymptotically, in ambient curve dimension D+1≥3. Here Δ*_D is the optimal Euclidean unit-ball packing density and Δ(Λ) the actual density of its unit balls. This is an upper construction bound for the overall curve extremum, not a universal lower bound or exact curve independence optimum.

All statements use the earlier actual packing-contact transfer theorem T15100: any finite stock of points in R^D with minimum separation≥2 is the exact closed radius≤1 pair graph on some single smooth connected compact closed reach-one curve in R^{D+1}. That theorem checked the entire continuum reach and introduces no extra pair edges. Consequently the results below are actual physical ordinary ball traces rather than abstract graph examples. They are separate from unrestricted ordinary triple H(16,3).

## 1. Exact finite E8 root stock

Take the 240 roots in R⁸ consisting of:
- the 112 vectors ±e_i ± e_j, i<j, with independent signs;
- the 128 vectors (ε_1,...,ε_8)/2 with ε_i∈{−1,+1} and even number of negative signs.

All have squared norm two. Their mutual inner products are integers: this is immediate for the first type, for mixed pairs from summing two half-integer signed coordinates, and for pairs of the second type from their even Hamming distances. For distinct roots the inner product is at most one (since equality at the norm squared two would mean the same vector). Thus distinct roots are separated by at least √2, with equality exactly if the inner product is one. Multiply the roots by √2 to obtain a packing stock P with minimum separation exactly two. Its unit-sphere contact graph has edges precisely between original roots of inner product one.

An independent set of roots therefore has pairwise inner products≤0. The following elementary Rankin-type Gram estimate is self-contained. For any N unit vectors in R^D with all off-diagonal Gram entries in [−1,0], their Gram matrix G≥0 has trace N, and the sum of all entries is nonnegative (the squared norm of their vector sum). Hence the sum of off-diagonal entries is at least −N. Since t²≤−t for t∈[−1,0],
    tr(G²) = N + Σ_{i≠j} G_ij² ≤ N−Σ_{i≠j}G_ij ≤ 2N.
By Cauchy–Schwarz for its at most D nonzero nonnegative eigenvalues,
    N² = (tr G)² ≤ D tr(G²)≤2DN,
so N≤2D. Applied here after normalizing roots to unit length, the bound is 16. It is attained by the sixteen vectors ±(e_{2j−1}+e_{2j}), ±(e_{2j−1}−e_{2j}), j=1,...,4: the eight un-signed vectors are orthogonal and the only negative inner products come from antipodal pairs. Thus the exact independence number is 16, with no reliance on a numerical maximum-independent-set procedure.

The script exact.py independently generates all doubled roots with integral coordinates, verifies the 240 vertices and all contacts, and checks the explicit independent set. The geometric transfer gives the actual ordinary pair graph in ambient R⁹, with hitting number 240−16=224. In R⁸ take arbitrarily many widely separated translated copies of P (each pair of different copies at distance>2), then transfer the whole packing stock to ONE connected reach-one curve in R⁹. The exact graph is the disjoint union of copies and α/n stays 1/15. Consequently this yields genuine asymptotic counterexamples to any claim that the maximum clique bound d+1 by itself is also the independence denominator for critical pair graphs in all dimensions. The upper bound d+1 proved in the prior clique results remains correct.

## 2. The lattice gap and general packing density transfer

Let Λ⊂R^D be a full-rank lattice scaled so that its minimum nonzero vector norm is two, and all larger norms are at least σ>2. Let
    P_L = Λ ∩ [−L/2,L/2]^D.
Then |P_L|/L^D → 1/covol(Λ). For completeness count translated bounded fundamental parallelepiped cells based at lattice points: cells with bases in the cube stay in a fixed expansion of it, while every point in a fixed shrinking of the cube belongs to a cell with base in the cube. Both volume ratios tend to one. This also gives boundary error O(L^(D−1)) for fixed Λ.

Any independent set I_L of the contact graph of P_L has minimum separation at least σ: every distinct difference is a nonzero lattice vector, and the minimum length two edges are forbidden. Copy the whole finite I_L periodically by coordinate translations of period L+σ (in D orthogonal directions). Two points from different period cells have separation≥σ because at least one coordinate period gap is ≥(L+σ)−L=σ. Within a period cell the same separation was proved. Thus this construction is an actual periodic sphere packing with radius σ/2 and density
    |I_L| vol(B^D(σ/2))/(L+σ)^D.
By scale invariance and definition of the optimal packing density Δ*_D, this density is at most Δ*_D. Dividing by |P_L| and using fundamental cell counting yields
    limsup_{L→∞} α(P_L)/|P_L|
       ≤ Δ*_D covol(Λ) / vol(B^D(σ/2))
       = (Δ*_D/Δ(Λ))(2/σ)^D,
where Δ(Λ)=vol(B^D(1))/covol(Λ). By the already proved finite packing→curve transfer, every P_L is exactly realizable on a genuine compact connected reach-one curve in R^{D+1}. The curves may depend on L, and no one infinite curve or infinite stock is asserted. No density limit exchanges between curves are needed.

## 3. E8 exact asymptotic ratio 1/16

Use the standard E8 lattice of minimum squared norm two before scaling. Explicitly it equals D_8 ∪ (D_8+(1/2,...,1/2)), where D_8 consists of integer vectors with even coordinate sum. This is an even lattice: in the integer coset its squared norm is even by x²≡x mod2; in the half-integer coset it is Σ_i x_i(x_i+1)+2 for integer coordinates x_i, also even. The minimum nonzero squared norm is two, attained by the roots above, and the next possible squared norm is at least four. Scaling by √2 yields lattice Λ with min norm two and σ=2√2. Viazovska proved this packing optimal among all Euclidean packings in dimension eight, *The sphere packing problem in dimension 8*, Annals of Mathematics 185 (2017), 991–1015, https://annals.math.princeton.edu/2017/185-3/p07 (primary abstract and Theorem 1). Thus Δ*_8/Δ(Λ)=1, and §2 yields an asymptotic upper independence ratio (1/√2)^8=1/16.

This is attained asymptotically for these very same boxes, by an elementary similarity sublattice. Let T act on each of the four coordinate pairs by
    (x,y) ↦ (x+y,−x+y).
It multiplies norms by √2 and determinant magnitude is 2^4=16. It maps E8 into D_8: integer inputs map to integers and each pair output sum is 2y, even; half-integer inputs also map to integer outputs, with 2y odd in each pair, hence the total sum of four such odds is even. Therefore T E8 ⊂ E8, and its index is exactly16 by determinant/covolume. The same holds after common scaling. TΛ has minimum separation 2√2, so TΛ∩P_L is independent. Its cardinality divided by |P_L| tends to 1/16 by the same fundamental cell counting. Combining the two bounds proves exact limit 1/16 for these lattice-box contact graphs, and hence for the corresponding physically transferred curve stocks. This is not claimed to be the global extremum over all curves in R⁹.

## 4. Leech lattice bound in curve dimension 25

The standard Leech lattice in R²⁴ is even (all squared vector lengths are even integers), with minimum nonzero squared norm four. Thus its minimum norm is two already, and any larger vector norm is at least √6. These classical arithmetic facts are the normalization used in Cohn–Kumar–Miller–Radchenko–Viazovska, *The sphere packing problem in dimension 24*, Annals of Mathematics 185 (2017), 1017–1033, Theorem 1.1 and the section 1 description of roots at √(2k) for k≥2; https://annals.math.princeton.edu/2017/185-3/p08. Their theorem proves this packing optimal among all Euclidean sphere packings in dimension 24. Applying §2 with σ=√6 and D=24 gives
    limsup α/n≤ (2/√6)^24 = (2/3)^12 = 4096/531441.
Thus in actual connected compact reach-one curves of ambient dimension 25, there are arbitrarily large stocks with independence fraction asymptotically at most about 0.007707, while clique number is at most 26 by the previous affine independence theorem. No matching lower for these lattice graphs or general curve graphs is asserted. Unlike the E8 case, the right-hand ratio cannot simply be realized by the index of a lattice similarity sublattice because its reciprocal is not an integer, and no such claim is made.

## Scope
All high-dimensional examples exploit the exceptional arithmetic geometry of real finite separated packings through an already proved ordinary curve trace realization. They show that the clique-number law d+1 and independence density are fundamentally different extremal quantities in general dimension. The E8 finite witness is elementary and independent of optimal packing theorems. Only the stronger asymptotic estimates use Viazovska and the 24-dimensional packing theorem. The R³ spatial independence question at the specific denominator four remains genuinely open.