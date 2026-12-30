# Triangular-polar relaxation of the quadratic direction solver

This addendum extends the immediately preceding B4–C4 common-isotropic greedy theorem. Same displayed GF(2) quadratic map F, polar B, base y, and increment Δ(v)=F(y+v)+F(y). No generic favorable structure is asserted. The standard quadratic counting backend remains credited to C4/Graph.

## 1. Earlier-output span, greedy acquisition, exact inverse

Maintain directions v1,...,vi with independent increments d_j=Δ(v_j), and prefix spaces S_j=span(d_1,...,d_j), S_0=0. The new condition for every pair a<b is
```
B(v_a,v_b) belongs to S_{a−1}.
```
Thus not every cross polar must vanish. When selecting v_{i+1}, define linear subspace
```
W_i={w : B(v_a,w) in S_{a−1} for every a=1,...,i}.
```
This is mechanical by exact linear elimination using the annihilator of each S_{a−1}, and its codimension satisfies
```
c_i <= sum_{a=1}^i (k−(a−1)) = i k−i(i−1)/2.
```
Scan its basis and all unordered pair sums for a Δ(w) outside S_i; if found append, keeping every earlier prefix space unchanged. As in the common-isotropic case, if none found, Δ(W_i)⊆S_i by the quadratic polarization expansion on a basis. Each step increases rank, so at most k steps with polynomial exact arithmetic.

For any list produced, with Boolean cube coordinates t=(t_1,...,t_i), expansion gives
```
F(y+sum t_j v_j)=F(y)+sum t_j d_j+sum_{a<b} t_a t_b B(v_a,v_b).
```
All outputs lie in F(y)+S_i. In the d_j basis, component j of the increment equals t_j plus a quadratic polynomial of variables t_a,t_b with both a,b>j, since B(v_a,v_b) lies in the prefix ending at a−1. This strict ordering is essential. Therefore for any specified output coordinates in S_i, solve t_i first, then t_{i−1},...,t_1 by subtraction (XOR) of the already known later-variable polynomial. Every target in F(y)+S_i is reached exactly once in the displayed t-cube. In particular, the v_j are linearly independent: otherwise two distinct t yield the same input and hence same output, contradicting the exact inverse. The acquired affine input cube, though no longer AFFINE as an output map, is a genuine explicit bijection onto that affine output space. Full rank i=k gives every target with polynomial arithmetic by triangular substitution. There is no assumption that an arbitrary injective quadratic map always has such an ordering.

If the scan stalls at i<k, any nonzero λ annihilating S_i has λΔ=0 on W_i, so restriction of its polar to W_i×W_i vanishes. The same exact block-matrix argument gives
```
rank(λB) <= 2 c_i <= 2ik−i(i−1).
```
As before, the algorithm returns either a verified full image slice or an explicit low-rank scalar combination. The sufficient uniform rank threshold for every nonzero combination improves from 2k(k−1) to k(k+1)−2, the maximum of the bound at i=k−1; measured c_i can be much smaller. The same half-rank symplectic branch recursion applies for a target outside the acquired output space, with only its explicit measured cumulative budget. A stall is not rejection of an original target. Every successful acquisition is directly checked by actual polarization and output coordinate elimination, and outside the sufficient rank condition greedily chosen orderings can still fail.

Physical scope is unchanged: on an accepted quadratic outer residue chart after its linear constraints, a target witness yields inner-coset backfill, exact actual integer vector, and prior legal clamp/trim D≤3E. If all integral tuples are Boolean it is an exact word. No unconditional bounded energy, general rank guarantee, source parser, high-girth claim, or generic complexity-class consequence.

## 2. Strict fixed abstract control

Let F on six variables be
```
F=(x1*y1+x2*x3, x2*y2, x3*y3),
```
base zero, basis order x1,y1,x2,y2,x3,y3. All three components have independent genuine quadratic terms. This is a finite polynomial map control, not a new physical stock.

Both greedy algorithms choose v1=x1+y1 and v2=x2+y2, with increments e1,e2. Common-isotropic orthogonality to v1 imposes x1+y1=0 on future directions; orthogonality to v2 further imposes x2+y2=0 AND x3=0 due to the cross term in F1. Hence its W has dimension three and F3 vanishes identically there, so the actual scan stalls at rank two. The acquired outputs are 000,001,010,011 in integer little-bit output encoding 0..3, although the whole polynomial map has all eight outputs.

Triangular-polar orthogonality to v2 now allows the e1 component of B(v2,w), since S1=span e1. It only imposes x2+y2=0; W has dimension four and the scan chooses v3=x3+y3 with increment e3. The cross polar B(v2,v3)=e1 is nonzero and permitted, all other pairs zero. The output on acquired cube is (t1+t2*t3,t2,t3), with exact inverse t3=b3,t2=b2,t1=b1+b2*b3. Replay checks the actual scans on the same fixed basis order, all 64 original map inputs, all eight triangular acquired outputs and inverse. Actual acquired direction bit masks 3,12,48; common before stall W dimensions 6,5,3, triangular 6,5,4. Strictly more general than the common-isotropic construction, still not a universal success theorem.
