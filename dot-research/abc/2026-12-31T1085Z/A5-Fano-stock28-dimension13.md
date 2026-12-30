# A5/A4: a literal 28-site Euclidean K3 gap 33/14 in dimension 13, built from Fano flags and Heawood cycle space

## 1. Result and scope

The preceding A4-K3-stock28-combinatorial-sharp.md established that at the threshold K=3, W≤14/11 one needs at least 28 actual target labels even in an abstract incidence model, and gave a sharp 28-label cyclic incidence whose asymmetric radius cycle makes it unrealizable as literal Euclidean navigation. It also excluded a uniformly weighted actual R³ instance on 28 sites.

Here we construct a **genuine unit-radius Euclidean stock of exactly 28 distinct nonzero sites in R¹³** (and hence any larger dimension) with
                    K=3, W=14/11, K/W=33/14.
All candidate-target comparisons are strict, and every label is both candidate and target. The minimum 28-site count at this threshold is thus achieved in some Euclidean dimension, not merely in an artificial incidence table. This is an explicit upper bound of 13 on the dimension required to realize this particular exact sharp cardinality; no claim is made it is the minimal dimension. It does not improve or close the **three-dimensional** fixed-K3 gap. The prior uniform 28-site R³ exclusion remains valid.

The construction combines the Fano plane flag incidence, the cycle space of the Heawood graph, and a four-dimensional trigonometric moment curve. All data and strict signs are certified by exact rational and square-root interval replay; no numerical embedding search is used as the proof.

## 2. The 28-label symmetric incidence from the Fano plane

Let points be 0,...,6, and the seven Fano lines be
 013, 025, 046, 126, 145, 234, 356.
Every line has three points, every point lies on three lines, every pair determines a unique line, and any two lines meet in exactly one point, all directly verified from this list.

Introduce seven small labels p (one per point), plus 21 large labels e=(c,L) for flags with c∈L, interpreted as the unordered pair L\{c}. Every unordered pair of Fano points has exactly one full flag label. Define a symmetric missed-target graph:

- distinct small labels never miss one another;
- a small point p and flag e=(c,L) miss one another iff p∈L\{c};
- two distinct flags e=(c,L), f=(d,K) miss one another iff c=d or L=K.

Self-incidences are covers. Each small point misses exactly two flags on each of its three lines, degree six. Each flag misses two small endpoints, two other flags on its line, and two other flags having its removed point, again degree six.

Every pair of distinct candidates has a common missed target, as follows.
- Two small points p,q: the unique flag representing {p,q}.
- Small p and flag (c,L): if p∈L\{c}, the flag on L removed at the third point of L distinct from p,c; if p=c, the other flags on L (both); if p∉L, the flag at removed c on the unique line through p,c.
- Two flags with same line: the third flag on that line, also the common endpoint small point; with same removed point: the third flag at that point (third line). If their line and removed point are both distinct, let p be the unique line intersection. If p is neither removed point, the small p is common missed. If p=c, the flag (c,K) is common missed; if p=d use (d,L). These cases exhaust the possibilities.

Thus no pair hits all targets. Any three distinct small labels do hit all: no small target is missed by them, and every large target is missed by just its represented pair (never by three small labels). Therefore K=3. Since every candidate covers exactly 22 labels and every target is covered by exactly 22 candidates, uniform fractional primal and dual weights 1/22 certify W=28/22=14/11. This is an abstract incidence for now; the remaining sections realize it by actual Euclidean unit vectors.

## 3. Rank-eight transverse Gram from the Heawood cycle space

Let the 14 vertices of the incidence bipartite graph be the seven points and seven lines of the Fano plane. Its 21 edges are the flags (c,L). Write A for its 7×7 point-line incidence matrix. Then AAᵀ=AᵀA=2I+J, each row and column sum is 3, directly by the Fano axioms.

Use the unoriented 14×21 incidence matrix B whose flag column b_e has a one at c and one at L. Its kernel equals that of the oriented incidence matrix (multiply line rows by −1). The connected bipartite graph's oriented incidence rank is 14−1=13: a vector annihilating all edge columns is constant across connected vertices. Thus the cycle-space projection
 Q=I−Bᵀ(BBᵀ)^+B
has rank 21−13=8. Here the superscript + denotes the ordinary Moore–Penrose inverse. Let W0=(21/8)Q.

For clarity compute its entries exactly. The block matrix BBᵀ has form [3I,A;Aᵀ,3I]. On the two constant-coordinate vectors its eigenvalues 6 and 0 are respectively the sum and difference directions. A flag column decomposed into its constant and zero-sum parts has constant part (1/7·1,1/7·1). Its contribution to b_eᵀ(BBᵀ)^+b_f is consequently (1/6)(2/7)=1/21. On the point and line zero-sum subspaces, AAᵀ=AᵀA=2I, so the inverse of the block matrix is (1/7)[3I,−A;−Aᵀ,3I]. For flags e=(c,L), f=(d,K), direct dot products of the centered coordinate vectors give
 R_ef:=b_eᵀ(BBᵀ)^+b_f
      = 1/21 + [3 1(c=d)+3 1(L=K)−1(c∈K)−1(d∈L)]/7.
The constant corrections cancel: the two diagonal centered terms subtract 6/7 altogether and the incidence terms add 6/7. Hence Q=I−R gives a unit-diagonal PSD Gram W0 of rank eight with entries:

- W0_ee=1;
- W0_ef=−1/2 for two distinct flags sharing line or removed point;
- W0_ef=−1/8 if they share neither and c∉K,d∉L;
- W0_ef=1/4 if they share neither and exactly one of c∈K,d∈L holds.

The remaining case (both incidences with distinct line and point) is impossible because two Fano points determine the unique line. These formulas give an explicit symmetric rational PSD Gram, or literal vectors w_e=√(21/8)Q e_e in the eight-dimensional cycle subspace. It follows immediately that large-large missed pairs have transverse correlation −1/2 and all other large-large pairs have transverse correlations −1/8 or 1/4. The missing small-large incidences will be supplied by another four-dimensional block.

## 4. Four-dimensional small vectors and affine pair tests

For each Fano point i=0,...,6 choose rational cosine/sine pairs from the rational circle parametrization
 t_i=i/100, c_i=(1−t_i²)/(1+t_i²), s_i=2t_i/(1+t_i²).
Write c_i=cos θ_i,s_i=sin θ_i with θ_i=2 arctan t_i. Define the raw trigonometric point
 X_i=(c_i,s_i,c_i²−s_i²,2c_i s_i)
     =(cos θ_i,sin θ_i,cos 2θ_i,sin 2θ_i),
and x_i=X_i/√2 of unit norm in R⁴. The θ_i are distinct, in [0,0.12], so all small-small products x_i·x_j are close to one; for example >0.98 by the elementary cosine bound 1−a²/2.

For each large flag e representing the pair {i,j}, use the affine trig test function
 F_e(θ) = [1−cos(θ−θ_i)][1−cos(θ−θ_j)]−η_e,
where η_e is half the smallest positive value of the unshifted product at θ_k over k≠i,j. This η_e is strictly positive and rational, since the seven samples are distinct with rational sines/cosines. The test is strictly negative exactly on the two represented small labels and strictly positive on the other five.

Expand it as F_e(θ_k)=C_e+z_e·X_k using
 C_e=1+(c_i c_j+s_i s_j)/2−η_e,
 z_e= (−c_i−c_j, −s_i−s_j, (c_i c_j−s_i s_j)/2, (c_i s_j+s_i c_j)/2).
This follows by expanding cos(θ−θ_i) cos(θ−θ_j) with the double-angle identities. All coefficients rational.

## 5. The actual unit vectors in dimension thirteen

Take the orthogonal sum of a real axis e0, the eight-dimensional cycle subspace carrying w_e, and a fresh R⁴ carrying x_i. Let
 γ=88/137, s0=105/137, α=137/176, ε=1/10000,
so γ²+s0²=1, γα=1/2, and 3/4<α<4/5. Define actual physical unit sites:

 small label i:
              U_i = γ e0 + s0 x_i;

 large flag e:
    a_e=α+ε C_e/γ,
    y_e=√2 z_e/s0,
    b_e=√(1−a_e²−ε²||y_e||²),
              V_e = a_e e0 + b_e w_e + ε y_e.

Here the square root b_e is positive, as verified below. These are vectors in dimension 1+8+4=13. All obey norm exactly one. Their coordinates in the cycle-space summand are explicitly scaled rational projections Q e_e; using any orthonormal basis identifies that summand with ordinary Euclidean R⁸, so there is no hidden enlargement of the geometric dimension.

Small-small unit products exceed 0.98 as above, hence strict mutual cover. Small-large products are exactly
 U_k·V_e = γ a_e + s0 ε x_k·y_e
          = 1/2 + ε(C_e+z_e·X_k)
          = 1/2 + ε F_e(θ_k).
Thus they are strictly below 1/2 for the represented pair and strictly above 1/2 for all other small labels, giving precisely the required cross misses.

For large-large first inspect ε=0. Their products are α²+(1−α²) W0_ef. If their flag intersection is a missed pair, W0_ef=−1/2, so base product <(3·(4/5)²−1)/2=0.46. Otherwise W0_ef≥−1/8, so base product >(9·(3/4)²−1)/8=65/128≈0.5078125. All are separated from cutoff 1/2 by at least the conservative margin 1/128.

A coarse analytic perturbation bound suffices at our explicit ε. Since the unshifted product lies in [0,4] and η_e≤2, |C_e|≤3/2. γ>3/5, so |a_e−α|≤1/4000. Also s0>3/4 and the vector z has absolute components ≤2,2,1,1, so ||y_e||²=2||z_e||²/s0²<36. Put β0²=1−α²≥9/25. Then
 |b_e²−β0²| ≤ 2α/4000+1/4000²+36/10⁸ <1/2000.
In particular b_e²>1/4, so b_e>1/2 and |b_e−β0|<1/2000 by the difference-of-squares inequality. For two large vectors their actual product is
 a_e a_f + b_e b_f W0_ef + ε² y_e·y_f.
The first term differs from α² by <1/2000. The change in b_e b_f is <0.0011; |W0_ef|≤1/2 for distinct flags. The last term has absolute value <36/10⁸. Total change <0.0011<1/128. Thus every strict large-large comparison retains its required sign. The normalized score criterion in this unit stock is simply strict cover iff dot product >1/2 (because 2u·t>||u||²=1).

All 28 sites are distinct: different small sample vectors are distinct; small-large dot products are near 1/2 rather than 1; distinct large vectors have base product at most α²+(1−α²)/4 and the tiny perturbation cannot bring that to 1. The exact replay also verifies all large-large distinctness margins. Therefore the incidence from §2 is the literal geometry of these 28 unit sites, with no hidden/auxiliary candidates or demand-only labels. K=3, W=14/11 follow exactly from the earlier combinatorial certificates.

## 6. Scope, rank and sharp stock count implications

The previous abstract lower bound N≥28 applies regardless of Euclidean dimension. Our unit-radius R¹³ realization attains that size and ratio exactly. Thus with dimension unrestricted (indeed d≥13) the *minimal stock size at threshold 33/14* is exactly 28. This statement is about existence in some dimension, not the maximum ratio possible in that dimension. The earlier main high-dimensional growth results are a different quantity.

There is also an elementary lower dimension obstruction for this *particular incidence*: its seven small candidates have, among large targets, a missed-pair test for each of their 21 unordered pairs, with exactly those two small labels missed by the flag representing them. No set of seven sites in R³ has all 21 two-set traces under halfspace tests; main 17-segment (two-set count ≤3n−6 for n≥6 after generic perturbation preserving finite traces) gives ≤15. Inversion reduces the literal source cover to halfspace tests on those seven small candidates, with strict misses achievable by finite inward threshold perturbation. Therefore this 28-label incidence needs dimension at least 4 regardless of whether one allows nonunit radii. The construction yields 4≤d_min≤13 for that incidence. No equality at either end is claimed, and this elementary obstruction is consistent with the stronger previous geometric uniform N28 exclusion.

## 7. Independent exact replay

The standalone canonical Fano replay does not use the exploratory graph search. It reconstructs the seven lines, all flags and the target-candidate miss matrix from the definitions; verifies all Fano pair/line incidence identities, row/column degrees and pair failures. It constructs W0 directly from the displayed rational formula, confirms W0²=(21/8)W0, symmetry, diagonal, exact signed entries, B W0=0, and independent exact elimination rank eight. Thus its PSD proof is also reflected by the rational positive-eigen projection identity.

The code then uses exact rational trig values, ε, coefficients C_e,z_e, and positive dyadic square-root intervals for the actual b_e factors to test every unit-product threshold: 441 transverse Gram entries, 735 projector/incidence checks, 147 cross small-large signs, 21 small-small signs, 210 large-large signs, all 378 actual candidate-pair failures, and explicit covering triple (three small labels). The smallest cross margin is at least 1/505119035668>0; the exact interval-reported small and large margins are also positive. The output data gives all Fano flags, the incidence table and exact algebraic coordinate parameters, sufficient to reconstruct the actual vectors and coverage matrix. All sign decisions are exact or rigorous intervals.

Files A5-Fano-stock28-dimension13-replay.js and -data.json. This supplies a geometric realization of the stock-size lower bound from A4-K3-stock28-combinatorial-sharp.md in dimension 13, not a result about arbitrary NP algorithms or a resolution of the R³ gap. The pairing flexibility of this incidence differs from prior prescribed-role Gram constructions: small and large labels are all actual shared-role sites and the integer/fractional cover values are independently certified.
