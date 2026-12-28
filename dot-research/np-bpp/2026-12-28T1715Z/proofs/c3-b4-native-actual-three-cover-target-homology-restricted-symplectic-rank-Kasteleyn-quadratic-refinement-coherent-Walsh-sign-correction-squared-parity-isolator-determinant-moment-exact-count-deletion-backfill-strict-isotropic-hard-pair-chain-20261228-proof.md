# Target-directed Kasteleyn sign compression by raw homology intersection rank

Date: 2026-12-28 UTC. C3 research; B4 overlap cleared, with its prior full low-genus surface Pfaffian work and rational squared-isolator method credited. This note uses the known surface-dimer quadratic sign theorem rather than claims a new Kasteleyn theorem. It obtains a new target-specific restriction and a coherent Walsh sign correction on the actual ordinary three-cover chart.

Scope: finite connected proper cubic physical incidence, with three supplied exact dual covers. The three-cover reduction has previously been proved. We do not assume that arbitrary high-girth inputs mechanically provide these covers, a small symplectic rank, or a good parity isolator. No raw data are read. Fixed analytic cube controls and growing hard-pair chains only.

## 1. True target fiber and surface data

Write the three physical row classes as L,R,U of common size W, N=3W materials. Each material is an edge of the cubic bipartite graph G on L union R, tagged by its one U owner. The U class is a partition into actual material triples. Every perfect matching M of G has W edges; let its physical U syndrome s(M) in GF2^W be 1+A_U 1_M. Then s(M)=0 iff every U class has odd selected count. Since there are W such classes and W selected edges, odd counts force exactly one selected per U class. Hence s=0 is precisely a true physical exact-one word, not merely a relaxation.

Decompose the cubic bipartite graph as three perfect matchings, e.g. by iterated bipartite matching, with edge colors 0,1,2. Parallel material IDs remain distinct. Its canonical orientable surface triangulation has one triangle for each L/R vertex, gluing corresponding material sides. A triangle has vertices of pair-families 01,02,12; L and R triangles are oppositely oriented. The link of a pair-family vertex is the corresponding alternating two-factor cycle. This is a finite oriented triangle cellulation even when some global vertex or edge identifications are present; use the usual delta-complex convention. Each edge lies on two triangles and on two different pair-families. The G embedding is the dual graph on this surface: its faces correspond exactly to the alternating two-factor cycles. These boundary walks are simple cycles in the dual graph (a length-two parallel cycle is permitted). The surface is connected and closed, since G is connected and each link is a circle.

Let C=ker A_{L,R} be the space of ordinary material cocycles in the primal triangulation, equivalently the dual graph's binary cycle space. Let B be the span of the two-factor cycles, its face boundary (primal coboundary) subspace. Let H=C/B; identify H with H_1 of the dual surface graph modulo faces, or H^1 of the primal triangulation via duality. Let pi:C->H denote the quotient. Its dimension is 2g, where g=(W-q+2)/2 and q is the number of pair-family vertices. Let K=ker full physical incidence, and J=pi(K). These spaces are acquired by GF2 elimination from actual rows and factor cycles.

Choose the perfect matching M_0 of one supplied factor, preferably factor 1 for the fixed controls. Let the all-one material word be 1. The material vector 1+1_{M_0} is the union of the other two factors and therefore a sum of all face boundaries of that pair-family. Thus pi(1+1_{M_0})=0. For any actual parity-target matching M, 1+1_M belongs to K (all three row classes have odd parity in both words). It follows that
  h(M)=pi(1_M+1_{M_0}) lies in J.
The choice of old factor as reference is important: it sets the origin exactly, with no unknown target offset. More generally an arbitrary reference perfect matching gives an explicitly known affine translate obtained from the all-one word, but we use the old-factor reference and do not need that affine bookkeeping. The linear J includes every target homology, even if no target matching exists, but may contain many classes never realized by targets.

## 2. Quadratic signs, measured polar rank, and physical twisting

Primary input: D. Cimasoni, N. Reshetikhin, *Dimers on Surface Graphs and Spin Structures. I*, Communications in Mathematical Physics 275, 187--208 (2007), DOI 10.1007/s00220-007-0302-7. Published text at https://www.unige.ch/~cimasoni/spinI.pdf , especially Theorem 1 (Kasteleyn orientation existence), Theorem 3 (quadratic form), Theorem 4 (normalized Pfaffian expansion; Section 6.1). The preprint https://arxiv.org/abs/math-ph/0608070 has different section/theorem numbering (in particular Theorems 4.1 and 5.1 in that version). The result below uses those classical sign identities on the actual dual graph cellulation, not an assertion about arbitrary Pfaffian signs.

### 2.1 Acquisition of all required quantities

Start from the orientation of every G edge from L to R. A Kasteleyn orientation k has an odd number of edges against the oriented boundary traversal of every surface face. A face is of even length 2l, so the starting orientation has exactly l against the traversal. If t is the mask of flipped edge orientations, the exact affine condition for each face mask b_f is
  dot(t,b_f)=1+l mod2.
The right-hand sides sum to F+E modulo two, which is zero by orientable Euler characteristic and even V=2W. The matrix with rows b_f has rank F-1, because every material edge meets two different face types and the primal one-skeleton is connected. Thus the affine system is consistent, and ordinary Gaussian elimination gives an orientation. This also follows from the cited theorem. The code solves and verifies every face equation exactly.

Let beta be the alternating intersection pairing on H. It can be obtained by the GF2 simplicial cup product on the primal triangulation: order the vertex types 01 < 02 < 12, breaking ties globally if desired (every triangle has one of each type). For cocycles c,d the triangle contribution to c cup d is c(edge joining types 01 and 02)*d(edge joining types 02 and 12), i.e.
  beta(pi(c),pi(d)) = XOR over L/R triangles of c(edge of factor 0)*d(edge of factor 2).
Over GF2 orientations do not change this sum. This is the usual cup-product formula evaluated on the fundamental class, equal under duality to the intersection form of dual cycles. On an oriented closed surface it is symmetric and alternating over GF2 and nondegenerate on H. The replay checks the measured pairing, coboundary vanishing and nondegeneracy exactly.

The cited quadratic sign theorem associates to k and reference M_0 a quadratic refinement q:H->GF2 with
  q(h+h')=q(h)+q(h')+beta(h,h').
The normalized sign in the dimer Pfaffian of every perfect matching M is (-1)^{q(h(M))}. Equivalently, since this graph is bipartite, the Pfaffian of the oriented skew bipartite adjacency is a fixed global sign times the determinant of its L-by-R signed matrix. Normalize the sign of that determinant by the signed monomial of M_0; the same relative sign identity holds.

Computing q on a basis does not require finding a matching in every homology class. An ordinary cocycle is an even edge set in a cubic graph, hence a disjoint union of vertex-disjoint simple cycles (possibly parallel-edge 2-cycles). Orient each arbitrarily. On each cycle count the parity of edges disagreed with by k, and the parity of its vertices whose reference dimer exits the cycle to its left. The sum of these counts plus one, summed over cycles, is q evaluated on that class, by the cited Theorem 3; intersection terms between the vertex-disjoint cycles vanish. The cyclic order at L vertices is (0,2,1), at R vertices (0,1,2), consistent with the chosen triangle orientation. Thus the left-exit test uses only the actual edge colors and orientation: in the cyclic counterclockwise order, the unused reference edge must lie in the open arc from the exiting half-edge to the half-edge toward the preceding vertex. Reversing a cycle orientation does not change its resulting quadratic value. This explicit rule and the sign theorem are independently checked on all enumerated matchings.

### 2.2 Radical and coherent Walsh transforms

Restrict beta to the actual raw homology subspace J. Let r be its rank and R its radical. Since beta is alternating, r is even. Compute r and a basis of R from the measured pairing matrix. This rank can be much smaller than either dim J or 2g.

The restricted function q on R is linear, because its polar form vanishes on R. Extend that linear function to a linear functional ell_0 on H. Any such linear functional on H lifts to a linear functional on C that vanishes on B, and then extends to all material masks by basis extension. Represent it by a mask of edge sign flips. On each face its sum is zero, so the flip preserves Kasteleyn face equations. Relative to M_0, the sign is multiplied by (-1)^{ell_0(h(M))}; this follows directly by taking the ratio of the signs on M and M_0. Consequently after this twist the quadratic refinement becomes q'=q+ell_0. On J its value is constant on cosets of R, because for z in J and u in R both q'(u) and beta(z,u) vanish. Put V=J/R, dim V=r, and denote its induced nondegenerate quadratic refinement by qbar.

The sign function g(z)=(-1)^{qbar(z)} has its exact ordinary GF2 Walsh expansion
  g(z)=sum_{lambda in V*} a_lambda (-1)^{lambda(z)},
  a_lambda=2^{-r} sum_{z in V} (-1)^{qbar(z)+lambda(z)}.
Each coefficient has magnitude 2^{-r/2}. Indeed, squaring the sum and setting the two summation variables to x and x+y reduces the inner sum to sum_x (-1)^{beta(x,y)}; by nondegeneracy it is zero for y!=0 and 2^r for y=0. The squared normalized coefficient is 2^{-r}. In particular when r=0 the unique coefficient is +1. Computing all coefficients by a Walsh transform costs 2^r times a polynomial in r and all values are exact rationals.

**Coherence matters.** Choose ONE linear map rho:H->V extending the quotient J->J/R. For example, extend a basis of the radical by a complement basis of J and then by a complement basis of H; project onto those r complement coordinates. For every lambda use the twist ell_lambda=lambda composed with rho. Extend these consistently to material masks by one basis of the ambient edge vector space, as above. Normalize each signed determinant by the sign of M_0 in that orientation (this normalization remains computed from the original M_0, even in an edge-deleted graph).

The base twist gives relative sign (-1)^{q'(h(M))}. Combining the 2^r further twists with coefficients a_lambda, the coefficient of ANY matching is
  sigma(M)=(-1)^{q'(h(M))} sum_lambda a_lambda (-1)^{lambda(rho(h(M)))}
          =(-1)^{q'(h(M))+qbar(rho(h(M)))}.
Hence sigma(M) always equals +1 or -1, even outside J. On J, q'(h)=qbar(rho(h)), so sigma(M)=+1 for every actual parity-target matching. This last identity is exactly where the raw homology restriction enters.

There are 2^r signs to combine, not 2^{r/2}; the latter is the inverse coefficient magnitude. The ordinary surface formula would generally enumerate 2^{2g} orientations to make all matchings positive. Here only the target fiber is made positive, while every off-target matching has coherent magnitude exactly one. We do not claim that the corrected sum is the unsigned partition function on all matchings. An independent extension of each lambda without a common rho would not give the same off-target guarantee (a crude triangle bound would then be 2^{r/2}).

## 3. Exact/approximate parity moment isolation with determinant evaluations

This is a separate conditional acquisition from low restricted symplectic rank. It adapts the prior rational squared-isolator moment idea (B4) to target-positive signed determinants; it does not assert a generic low-degree isolator on matching support.

Let P(s) be a supplied rational Boolean-coordinate polynomial of degree at most h, with P(0)=1. Reduce P^2 using s_i^2=s_i, so its degree is at most 2h. Expand each coordinate via s_i=(1-(-1)^{s_i})/2. This expresses P^2 as a linear combination of parity characters chi_a(s)=(-1)^{a dot s}, with support weight wt(a)<=2h. If P is given in sparse monomials, this expansion is exact; the number of possible terms is bounded by sum_{j<=min(2h,W)} binom(W,j). Its rational encoding costs are polynomial in the explicit expanded list and the original coefficients. One may also start directly from a supplied Fourier expansion.

For each a and each coherent Kasteleyn twist, compute a determinant of the W-by-W bipartite matrix whose entry at (l,r) is the sum over retained material edges from l to r of:
  (-1)^{edge orientation flip bit} (-1)^{a_{U(e)}}.
Distinct parallel edges are separate terms of the entry, and the determinant expansion is indexed by actual material matchings. If using arbitrary supplied nonnegative edge weights, multiply the summand by the weight; the discussion below of integer counting uses weights one on retained edges and zero on deleted edges. Multiply the determinant by the corresponding reference monomial sign and by (-1)^{sum_i a_i}, obtaining precisely the signed sum of chi_a(s(M)) over all retained matchings: the constant factor converts A_U 1_M to 1+A_U 1_M.

Taking the Fourier combination for P^2 and the coherent twist Walsh combination yields a rational scalar
  Z = sum_{all retained M} sigma(M) P(s(M))^2.
On target M it contributes exactly one. Off target its absolute contribution is the nonnegative square P(s(M))^2. Let C_0 be the actual number of target matchings and let
  V_bad = sum_{retained M:s(M)!=0} P(s(M))^2.
The coherent identity gives the exact error bound
  |Z-C_0| <= V_bad.
There is NO factor 2^{r/2} here, because the character extensions were chosen coherently and sigma always has magnitude one.

Consequences:
- If the supplied P vanishes on every attained nonzero syndrome (an exact isolator), Z is literally the unsigned target count.
- If a separately verified bound V_bad<1/2 is given, the nearest integer to Z is literally the unsigned target count. This is rounding to nearest, not floor, because the off-target signs may be negative.
- More generally a verified positive lower bound Z-V_bad>0 proves existence of a true target; its numerical use is conditional on the bound.
- Any edge restriction can only remove terms from this nonnegative residual bound. We retain the same original orientation, reference sign, homology chart, coherent twists and P (an old reference matching can have been deleted; its sign remains well-defined on the original graph). Thus an exact isolator or a strict verified residual bound <1/2 remains valid after arbitrary edge deletion. Repeated exact target counting under deletions self-reduces to a target matching: remove an edge if the count remains positive, and finish when no irrelevant edge can be removed. A surviving target matching is then verified on all three original physical row classes, with legal weight W. This is a deterministic conditional exact existence/counting/extraction theorem.

The determinant computations cost
  2^r * (sum_{j<=min(2h,W)} binom(W,j)) * poly(N, enc(P))
up to explicit coefficient construction and a polynomial number of extra calls for deletion extraction. Arithmetic may be done exactly by rational elimination or integer Bareiss, with polynomial bit lengths per determinant and per coefficient sum in the explicit list. For h constant and r=O(log N), this bound is polynomial; for h=O(log N), r=O(log^2 N), it is quasipolynomial. Under exact isolation, the signed calculation is also valid for weighted target partition sums (not necessarily integer); the strict nearest-integer conclusion here is for the unweighted count. The separate residual bound or exact vanishing premise cannot be inferred from the existence of low polar rank alone. We do not claim efficient estimation of this nonnegative unsigned residual from the signed scalar, nor use cancellation as a substitute for its verification.

## 4. Strict actual growing isotropic and finite nondegenerate controls

Reuse the independently verified hard-pair cube-chain carrier from the graphic and F7-block quotient proofs. Let p>=1. In each of 2p cube blocks, edge IDs are 12h+3l+c, l=0,...,3, c=0,1,2, right endpoint in the local cube is l+c+1 mod4. The four U groups are {0,3,6}, {1,5,10}, {2,8,9}, {4,7,11}. Join the blocks in a chain by equal-factor right-endpoint swaps: within pairs local IDs 4 and 1, both factor 1; between pairs local ID 3 and ID 3, both factor 0. This preserves all physical degrees and the three classes; connectedness and propriety follow as in the earlier carrier proof and are rechecked here.

The local raw difference kernel is spanned by g=0x145 and eta=0xa36. Connector cut parity forces eta equal within each pair; g is a local individual coboundary. The ordinary four-cycle r_*=0x780 is supported away from all connectors and has local homology eta because r_*+eta=0xdb6 is the local 12-face boundary. The within-pair connector merges the two 12 faces, whereas the external factor-0 connector does not. Hence raw J is generated by the p classes of c_i=r_{i,L}+r_{i,R}. They are independent by restricting to the individual cubes and observing that r_* has nonzero local homology. This gives dim K=3p, dim J=p. Each join merges two pair-family nodes, so q=4p+2 and genus 2p. Thus full surface homology dimension 4p and raw homology dimension p both grow without bound.

Crucially the representatives c_i are vertex-disjoint in the actual dual graph across different pairs, and consist of disjoint cycles away from each connector. Their pairwise intersection is zero. Since the surface is orientable, each self-intersection is also zero. Therefore the restricted pairing on J vanishes, r=0, identically for all p. A SINGLE suitably twisted determinant suffices to correct signs on the whole target homology fiber, even though full-genus Pfaffian summation would have 2^{4p} terms. This is a strict parameter separation, not a general low-degree isolation claim. The actual exact word is the local mask 0x48c repeated in every cube and is unique by the two-edge cuts and local exactness; the control does not claim many target homology classes.

For a nontrivial sign check independent of this unique-target carrier, enumerate all 56 unordered proper U partitions of a single ordinary cube. Each local cube has exactly nine L/R perfect matchings. The fixed lexicographic first partition has J dimension one, r=0, three targets, and TWO of these three targets have negative original normalized determinant sign in the acquired starting orientation. The coherent radical twist changes the orientations of two actual material edges and all three corrected signs become positive. Thus the twist is not merely cosmetic on these actual targets. The census includes every proper partition, not selected examples:
  J dim 0, r=0, targets3: 2 partitions.
  J dim 1, r=0, targets1: 16 partitions; targets3: 4 partitions.
  J dim 2, r=2, targets0: 24 partitions; targets1: 8; targets3: 2.
In the r=2 cases the actual four Walsh coefficients have numerator signs [-2,2,2,2] with denominator 4 in our fixed coordinates. All four terms are nonzero as predicted, including those exact-NO cube partitions. No finite census implies broad small rank.

The hard-pair chain fixed controls p=1,2,3 have N=24,48,72, genuses 2,4,6, raw dimensions 3,6,9 and J dimensions 1,2,3, r=0. They have respectively 45, 1053, 24786 L/R perfect matchings; exactly one target each. The acquired orientation has q|J=0 on these controls, hence radical twist is already zero and one signed determinant is enough for the target sign. Off target the corrected signs are negative on respectively 20, 520, 12376 matchings. This verifies that our target correction does not purport to count all matchings positively.

## 5. Independent fixed exact replay and scope

The replay is a literal analytic construction of the 56 cube partitions and p=1,2,3 hard-pair chains. It reconstructs the surface, its actual face masks, raw and ordinary kernels, checks cup products and coboundaries, solves Kasteleyn equations, evaluates the classical q by oriented cycles and local reference-edge order, and compares against the actual signed determinant monomials of every perfect matching. It tests all coherent corrections and then independently evaluates integer Bareiss determinants for the parity moments.

It also predeclares P(s)=1-wt(s) as a generic squared-residual negative/identity control (NOT a successful isolator). The exact Fourier expansion
  2 P(s)^2 = 2-W+binom(W,2) + (2-W) sum_i chi_i(s) + sum_{i<j} chi_i(s)chi_j(s)
is checked against the explicit signed moment by actual determinants on every bank. The residual bound is usually large, as expected. On all small cube partitions, the exact projector P(s)=product_i (1-s_i) is evaluated by the full small Fourier table, both unrestricted and after deleting the fixed first material edge. To test nearest-integer rounding with nonzero residual, the fixed perturbed P(s)=1 on s=0 and 1/8 otherwise is also used on these same cube restrictions. Its nonzero residual is <=9/64<1/2. The signed scalar computed from the exact projector and full signed sum rounds to the actual target count, including exact NO. This is a small identity/rounding control, not an asymptotic efficient projector construction.

Complete replay counts:
- 59 analytic banks, 26,388 actual L/R perfect matchings, 51 actual true target matchings;
- 448 quadratic-pair checks, 1,363 coboundary-pair cup checks, 26 radical basis checks, 161 Walsh-coefficient checks;
- all 26,388 corrected matching signs checked; 20 nontrivial starting-orientation radical twists across the banks;
- 7,269 exact determinant-moment evaluations, 59 P^2 signed moment identities, 59 signed residual bound checks, 112 perturbed nearest-integer checks (each of 56 cubes before and after the fixed deletion).
These are literal finite results, all integer/GF2 or exact rational. The complete per-cube control list is supplied to avoid retrospective case selection. The asymptotic separation on hard-pair chains follows analytically from local connector relations and disjoint isotropic representatives, not extrapolation from these sizes. No actual high-girth stock or new lift is claimed.

The result is a target-specific topological algebraic compression of sign correction, from full surface genus to the intersection rank of the measured raw homology target span. It does not reduce physical parity syndrome rank by itself and does not assert that an arbitrary high-girth target has a favorable isolator or low J intersection rank. In particular, NP inclusion into quasipolynomial randomized time or polynomial randomized time is not established. This is a conditional exact backend on explicitly verified quantities, and the residual-isolating premise remains a separate acquisition bottleneck.
