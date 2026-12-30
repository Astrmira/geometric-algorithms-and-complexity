# Constructive common-isotropic quadratic image or an explicit low-rank obstruction

Credit prior C4/Graph vector quadratic Gauss counting, high-polar-rank support and conditional expectation, and local symplectic recourse. The new elementary deterministic pivot is a target-free greedy affine slice that either gives the full vector output linearly or produces an explicit low-polar-rank scalar combination, without finding the minimum rank of any polar pencil. This can be used after the actual four-option residue quotient of the preceding B4–C4 note. No generic high rank, small recursion budget, or physical near-quality guarantee is claimed.

## 1. Exact finite statement and mechanical dichotomy

Let F:GF(2)^d→GF(2)^k be a displayed vector polynomial of degree at most two, reduced squarefree. A prescribed prior affine domain can be parameterized by a basis before applying the theorem. Its polar
```
B(u,v)=F(u+v)+F(u)+F(v)+F(0)
```
is alternating bilinear with values in GF(2)^k. Fix any base y, and write Δ(v)=F(y+v)+F(y). This is a vector quadratic with zero constant and polar B, independently of y.

Maintain v1,...,vi satisfying B(vj,vl)=0 for all pairs and linearly independent increments Δ(vj). Put S_i=span{Δ(vj)} and
```
W_i={v : B(v_j,v)=0 for all j≤i}.
```
Compute W_i by Gaussian elimination on at most ki scalar linear equations. Begin with empty list. If rank i=k, stop success. Otherwise take any basis w1,...,wm of W_i. Scan all w_a and all w_a+w_b for a<b, testing whether Δ(v) lies outside S_i (linear rank test). If so append that vector, retaining the two invariants, and repeat.

The scan is complete for the existence of ANY v∈W_i with increment outside S_i. Indeed any v is a sum of selected basis vectors, and
```
Δ(sum w_a) = sum Δ(w_a) + sum_{a<b} B(w_a,w_b).
B(w_a,w_b) = Δ(w_a+w_b)+Δ(w_a)+Δ(w_b).
```
Thus if all scanned values lie in S_i then Δ(W_i)⊆S_i exactly, not just on the scanned sample. Each successful addition increases output rank by one, so at most k additions and O(k d²) evaluations and polynomial-size linear algebra. The construction itself does not enumerate the 2^i span; membership and the final inverse are linear solves.

On any termination, successful or stalled, the affine slice y+span(v1,...,vi) has exact output rule
```
F(y+sum_j t_j v_j)=F(y)+sum_j t_j Δ(v_j).
```
This follows by polar cancellation. The v_j are independent: a dependence would give zero increment as a nonempty sum of independent Δ values. Consequently the slice maps bijectively onto F(y)+S_i. If i=k it covers ALL output targets with explicit Gaussian inverse; no random sampling or 2^k count is required.

On a stall i<k choose any nonzero scalar λ annihilating S_i by elimination. Since λΔ vanishes identically on W_i, polarization gives λB=0 on W_i×W_i. Let c_i=codim W_i≤ki. The scalar alternating matrix of λB has rank at most 2c_i: in a basis of W_i followed by c_i complement vectors its W_i-by-W_i block is zero, the first block of columns has support only in the last c_i coordinate rows, hence column rank at most c_i, and there are only c_i other columns. The algorithm therefore outputs an explicit nonzero λ with exactly computable scalar polar rank r≤2c_i≤2ki. It is a certificate about that linear combination, not NO for a target. In particular if every nonzero scalar combination has polar rank >2k(k−1), no stall is possible and the deterministic all-target affine slice construction is guaranteed. No need to test the universally quantified hypothesis to run the algorithm: a verified actual full slice or an explicit rank obstruction is returned either way.

A still stronger practical statement uses the actual measured c_i at each step, not the bound ki. A stall may yield rank zero (affine scalar relation), or a small nonzero polar even when ambient d is large. A given target lying in F(y)+S_i can already be solved at any stall, with no need to handle other targets.

## 2. Exact branch recursion based on the actual obstruction

If a target b is outside the acquired slice and the algorithm stalls, take its returned λ and compute the scalar alternating polar matrix of f=λF, with rank r. Standard alternating Gaussian elimination gives r even and a symplectic coordinate change: find one pair u,v with B_f(u,v)=1, and replace each remaining basis vector w by w+B_f(w,v)u+B_f(w,u)v to make it orthogonal to the pair; recurse on the orthogonal complement. At the end use r/2 hyperbolic pairs (x_j,y_j) and remaining radical coordinates. The scalar quadratic in these coordinates is constant plus linear terms plus sum_j x_j y_j; a quadratic with zero polar differs from its constant by a linear function on GF(2) (as follows directly from its vanishing squarefree cross coefficients).

Enumerate the 2^{r/2} assignments of the x_j coordinates only. On each branch the scalar equation f=λb is affine linear in remaining coordinates. Solve it by exact elimination; reject branches where it is inconsistent, and parameterize its affine solution domain otherwise. Choose an invertible output coordinate basis with first coordinate λ, delete this now satisfied output equation, and keep the other k−1 vector quadratic equations restricted to that affine domain. The procedure preserves all possible target solutions exactly across its branches and requires no unknown moment law. Iterate the same greedy test at child nodes. If r=0 this imposes only an affine condition with no branching (including contradictory constants). Every path reduces the number of unsatisfied output equations by at least one per such obstruction step. If the target is eventually covered by a slice, return a verified witness.

With an explicit budget B on the sum of half-ranks r/2 along every explored root-to-leaf path, the complete noncapped tree costs poly(input)·2^B (depth at most k, each branch fattens by 2^{r/2}). If the budget is exhausted without solving a node, report UNKNOWN rather than forbid its target. An exact negative target decision requires every branch to prove inconsistency with no unsearched/capped children. B=O(log input) gives polynomial and B=O(log² input) quasipolynomial conditional complexity. No assertion that the actual obstruction ranks are generically small. This can interpolate between an all-target constructive high-rank criterion and low-rank scalar elimination, rather than rely solely on small k.

## 3. Application to actual residue menus and one sufficient rank certificate

In the preceding affine-coset decomposition, outer options have explicit quadratic representative maps into original GF(2) residue space, inner K=sum_i K_i. Mod out by K and T (span of quadratic outputs); solve the linear residue constraints modulo T. The remaining vector quadratic F on the affine parameter domain has k=dim T outputs; apply the greedy construction and measured branch recursion above. Any target output solution gives a feasible outer tuple. Recover its exact inner residue assignment by ordinary subgroup membership/linear backfill and choose actual state preimages. The output is an actual integral physical vector in the verified real Ax=1 chart; check all actual coordinates and row sums, and apply the earlier energy/clamp/trim bound D≤3E if needed. In the parity/AND family where ALL integral tuples are Boolean this yields exact physical decisions. In arbitrary integral charts, the algorithm does not optimize the squared norm and no small E follows from a high polar rank alone. A high E is not fixed-gap NO. Counting/conditional expected energy still belongs to the earlier small-output-rank theorem; this one gives witnesses or explicit structural obstructions instead.

For the common four-option case where each atom has two independent parameter bits z_i1,z_i2, there is a simple computable sufficient high-rank certificate before quotient-linear constraints. Let q_i be its quadratic output coefficient in T. Distinct atom variables are disjoint before affine restriction, and each scalar polar is block diagonal with one alternating 2-by-2 block of rank two precisely when λ·q_i=1. Hence every nonzero scalar combination has polar rank at least 2p if the list of q_i contains p disjoint full T-bases (every nonzero λ hits at least one vector of each basis). Other atoms' scalar quadratic blocks do not decrease this principal submatrix rank. A bank of disjoint bases can be explicitly checked, or greedily acquired by repeated Gaussian basis extraction and removal; no optimal packing claim is needed. After the linear mod-T equations restrict the parameter domain to codimension c, the scalar polar rank can decrease by at most 2c: express its matrix in a basis of the direction subspace followed by c complements, then removing c rows and c columns decreases rank by at most 2c. The affine shift changes linear terms only. Therefore p>c+k(k−1) suffices for the greedy all-target theorem. This is a conditional rank certificate computed from actual output coefficient copies and actual linear codimension, not a promise of many disjoint bases on general inventories. It can be loose; the algorithm's actual W_i can have much smaller orthogonality loss.

## 4. Fixed abstract exact controls

No new physical carrier or raw/lift run. The replay uses bit-exact GF(2) elimination to construct the greedy directions and independently checks actual scalar polar matrices and every fiber of the small acquired slice.

For k=2,3,4, put m=k(k−1)+1. Use disjoint m pairs (x_{jh},y_{jh}) per output j, plus common u,v, and define
```
F_j=sum_h x_jh y_jh + u v + u x_j0.
```
Restricting u=v=0 shows every nonzero scalar combination has rank at least 2m>2k(k−1), regardless of the common coupling terms. The exact replay enumerates all nonzero output linear combinations for these tiny controls and obtains minimum/maximum scalar polar ranks 8/12, 16/44, 28/104 in dimensions 14,44,106. Greedy acquires full output ranks 2,3,4 respectively, with independent increments 1,2,... in binary output encoding, and verifies all 4/8/16 output targets by explicit affine slice. This is a check of the proved sufficient mechanism, not a random stock diagnosis.

A low-rank-but-successful control uses k=8 independent scalar products F_j=x_j y_j, dimension16, minimum polar rank two, and the actual greedy test still acquires full rank8, verifying all256 outputs. Thus the sufficient uniform rank bound is far from necessary.

A strict failure-of-full-slice control is F(x,y,z)=(xy,xz), base zero and fixed basis order x,y,z. The first successful pair in the scan is v=x+y, Δ(v)=(1,0). Common orthogonality then requires w_x+w_y=0 and w_z=0, so W is the one-dimensional span of v. The next scan stalls with i=1,c_i=2 and witness λ=(0,1), scalar polar rank2≤4. This specific greedy slice covers only (0,0),(1,0), even though the exact full image contains all four targets. The replay exhausts all eight inputs and verifies target (0,1) via x=z=1,y=0 outside the acquired slice. The obstruction branch on one symplectic coordinate z (0 or1) linearizes xz; for target xz=1, z=0 contradicts, z=1 implies x=1; then remaining target xy=0 forces y=0. Thus a real stall is not a negative target certificate; measured low-rank branching repairs it. This is the scope intended in the general theorem.
