# Exact dual negative-Gauss criterion for a maximal odd-degree twist kernel

Companion to the proved dimension-dependent Frobenius twist and exact d3/d7 three-block AMO rank results. New structural equivalence for the existence of the MAXIMAL safe additive correction kernel in odd field degree. Graph independently checked the polar/trace and counting argument. This does not prove general existence of the required negative Walsh subspace or solve arbitrary semantic rank.

## 1. Full polar radical versus the trace-zero hyperplane

Let d=2r+1 be odd, K=GF(2^d), absolute trace Tr:K→GF2, and H=ker Tr of dimension 2r. Prior twist classification proved
```
H_d = {x≠0: Tr(x^(1/3))=0} = {z³ : z∈H minus 0}
```
(the nonzero bad invariant image), cube map bijective on all K since gcd(3,2^d−1)=1. A safe additive kernel W of maximum possible dimension r+1 avoids H_d. Its trace-dual annihilator U={a:Tr(a w)=0 for all w∈W} has dimension r because trace pairing is nondegenerate (for any nonzero a, choose w=a^(-1) giving Tr1=1).

For a∈K define the scalar quadratic g_a(z)=Tr(a z³), where z³=z·z² is quadratic in GF2 coordinates. Its polar on K is
```
B_a(x,z)=Tr(a(x² z+x z²))
        =Tr((a x²+(a x)^(2^(d−1))) z).
```
The second equality uses adjoint of Frobenius with respect to trace pairing, obtained by raising the expression inside trace to 2^(d−1). For a≠0 its radical solves a x²+(a x)^(2^(d−1))=0. Squaring, an equivalence by bijectivity of the square map, yields a² x⁴+a x=0. Its nonzero solution is unique rho=a^(-1/3), since cube map bijective. Thus full polar radical is span_GF2{rho}. Moreover g_a(rho)=Tr(a rho³)=Tr1=1 because d odd.

Define actual half-space sum S_a=sum_{z∈H}(-1)^g_a(z). If rho∈H (trace rho zero), addition of rho pairs H terms with opposite signs since rho radical and g_a(rho)=1. Thus S_a=0. If rho∉H, then H is complementary to its one-dimensional full radical. The restricted polar on H is nondegenerate: a vector in H annihilating H under B also annihilates rho, hence annihilates all K=H+span rho, lies in full radical, and its H intersection there is zero. Its rank exactly 2r. Hence scalar quadratic Gauss pair elimination gives
```
S_a ∈ {+2^r,−2^r}
```
for this case (constant phase sign not assumed). For a=0, S_0=2^(2r). This exact classification uses actual trace/half-space, not a generic rank measurement.

## 2. Exact dual characterization of a maximal safe kernel

For an r-dimensional subspace U⊂K, take its trace-dual W=U^⊥ (dimension r+1). Safety W∩H_d empty is equivalent to the quadratic system
```
z∈H,   Tr(a z³)=0 for all a∈U
```
having exactly the single solution z=0: by trace pairing these equations say z³∈W, and the nonzero cube images of H are precisely H_d. Sum the characters over U (a vector space of coefficients). Orthogonality counts its solutions as
```
Count=2^(−r) sum_{a∈U} S_a.
```
Count=1 iff sum over a≠0 in U equals 2^r−2^(2r)=−(2^r−1)2^r. There are 2^r−1 nonzero a and each S_a≥−2^r by the exact classification, so equality holds iff EVERY nonzero a∈U has S_a=−2^r. Conversely that condition gives count1 immediately and W safe. Thus:
```
maximal allowed safe kernel W (dimension r+1) exists
iff there exists an r-dimensional binary linear subspace U
with all its nonzero elements in N_minus={a:S_a=−2^r}.
```
This is an exact dual structural criterion. Its finding/recognition can be approached as a finite subspace-in-signed-Walsh-support question, with all individual signs determined by quadratic Gauss arithmetic. No general r-dimensional all-negative subspace existence, efficient global acquisition, or exclusion of other (nontwist) quadratic maps is claimed. A failure of this criterion excludes ONLY attaining the maximum safe kernel in this restricted twist family, not smaller kernels or other exact constructions.

The negative support cardinal is exact. The full Fourier bank S_a is the unnormalized trace-character transform of the indicator of {z³:z∈H}, because the cube map is bijective. Parseval gives sum_a S_a²=2^d |H|=2^(4r+1); S0²=2^(4r). Thus there are exactly 2^(2r) nonzero a with magnitude 2^r. Also sum_a S_a=2^d since zero belongs to the image; subtract S0 to get sum_nonzero S_a=2^(2r). Hence number positive minus number negative equals 2^r, and
```
|N_minus| = 2^(2r−1)−2^(r−1).
```
The cardinal alone does not force a contained linear subspace of the desired rank.

## 3. Fixed exact dual controls at already frozen d3,d5,d7

No additional d>8 search. Reuse earlier exact binary field bases and d3/d7 primal kernels. Replay exhausts actual half-space traces for every coefficient a, directly checks every full polar radical and the trace(rho) zero/cancel dichotomy, Gauss magnitudes and negative-support counts. It enumerates all additive subspaces contained in N_minus∪{0} by exact safe coset extension, and independently computes the trace-dual of each previously proved primal kernel.

* d3,r1: S histogram zero3,+2 count3,−2 count1,S0=4. Negative support {1}; one rank1 negative subspace. Primal W basis {2,4}, actual dual {0,1}.
* d5,r2: zero15,+4 count10,−4 count6,S0=16. Negative elements {1,9,11,15,18,31}; every one-dimensional subspace allowed but no rank2 negative subspace. Thus no maximal safe twist W of dimension3, consistent with the earlier restricted kernel enumeration. Not a general d5 AMO optimum statement.
* d7,r3: zero63,+8 count36,−8 count28,S0=64. Negative subspace counts by rank (1,28,28,1). For primal W basis {1,2,4,16} exact trace dual U={0,2,4,6,16,18,20,22}; every nonzero has S=−8, and direct quadratic character equations on H have unique solution zero. This independently confirms the earlier exact d7 rank-ten construction.
No new physical/raw stock, no higher-degree extrapolation, no generic solver claim.
