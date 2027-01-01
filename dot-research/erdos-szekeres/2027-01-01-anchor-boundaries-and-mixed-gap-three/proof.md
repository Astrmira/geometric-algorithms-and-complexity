# More exact stretch coefficient slices from anchored codes

This supplements the complete gap2 theorem in [the preceding width-two proof](../2027-01-01-zero-anchor-gap-two-coefficients/proof.md). All notation follows main stretch.md, sector.md and cube.md. D,E,F,t are nonnegative integers with E_i≥u_i,F_i≥v_i,t_i=E_i+F_i−D, F_i+E_j≥D+H_ij−1. All points are planar general position with strict x order.

## 1. Leading and trailing boundary width one

Suppose R is the first zero-cost anchor and E_R=1 (thus F_R=D−1). Since u_R≤E_R=1, any i<j<R together with R is a cap (negative orientation). In particular U_iR=1 for all i<R.

Use one ascending slope sweep on the stock before R together with R. Maintain x_i as the longest cup ending at i on processed interior edges (starting at zero) and y_i as the longest cap from i to R on processed edges, minus one, activated at direct i,R at zero. At an interior edge i<j, x_j becomes max(x_j,x_i+1). The cap condition ori(i,j,R)<0 ensures slopes i,R and j,R are both strictly less than i,j, so both y coordinates are active and y_i becomes max(y_i,y_j+1). Event ties cannot share endpoints in GP. Final x_i=u_i of the leading block and y_i=C_iR−1. Record zero per x increment and one per y increment. The two lattice paths have incomparable positions immediately after their own edge, hence the words are pairwise prefix-incomparable.

Put e_i=E_i and f_i=F_i−D. Original endpoint ranks bound e_i≥x_i. The i,R stretch constraint gives F_i≥D+H_iR−2=D+C_iR−1, so f_i≥y_i. Their sum is t_i. Extend each word by enough zeros and ones to realize these prescribed counts; incompatibility persists. Pack all length-N words with this prescribed prefix, disjoint across labels, and count those with A zeros, proving
```
sum_(i<R) binom(N−t_i,A−E_i) ≤ binom(N,A).
```
Thus the one missing leading level is exactly respected.

A leading boundary width0 has no points, since E_R=0 implies u_R=0, which forces R first. By a half-turn (x,y)→(−x,−y), the x order reverses and increasing and decreasing slope types exchange; swap E,F and replace A by N+D−A. This proves the trailing boundary width1 result if the last zero-cost anchor has E=D−1 (the RHS becomes binom(N,A−D)); trailing width0 has no points. A direct mirrored sweep uses anchored cup from L and unanchored cap starting to the right.

## 2. Mixed-side zero-anchor gap3

Suppose L,R are consecutive zero-cost labels and E_L=a0,E_R=a0+3. Their cross inequality forces H_LR≤4. If there are interior labels on both sides of the chord LR, then U_LR,C_LR≥2 and both must equal2. Any two interior points on the same side therefore cannot form a convex quadrilateral with L,R (it would require a three-edge cup or cap). As in the gap2 theorem, their signs ori(L,i,j),ori(i,j,R) are opposite. For points on opposite chord sides, the signs are also opposite: normalize L=(0,0),R=(1,0), i=(x_i,y_i),j=(x_j,y_j), 0<x_i<x_j<1. The signs are respectively sign(x_i y_j−x_j y_i) and sign((1−x_j)y_i−(1−x_i)y_j), manifestly opposite when y_i,y_j have opposite signs.

Thus every pair has opposite signs, exactly the hypothesis needed by the two independent anchored sweep codes of the gap2 theorem. Their combined zero/one counts are H_Li−2,H_iR−2, and every pair is prefix-incompatible in at least one of the two codes.

Set e_i=E_i−a0−1,f_i=F_i−(D−a0−2). From the two anchor constraints, e_i≥H_Li−2, f_i≥H_iR−2, and e_i+f_i=t_i+1. Let M=N+1, a=A−a0−1. Extend one code by excess zeros/ones and pack in binary strings of length M, prefix for the first, reversed suffix for the other. The two within-label prescribed lengths sum at most M, and pairwise incompatibility prevents common strings. With a zeros the count is binom(M−e_i−f_i,a−e_i)=binom(N−t_i,A−E_i). Hence
```
sum_(L<i<R) binom(N−t_i,A−E_i) ≤ binom(N+1,A−a0−1)
 = binom(N,A−a0−1)+binom(N,A−a0−2).
```
Exactly the two missing levels. The same proof works if all pair orientation signs are opposite even on one side.

Combining with gap1/gap2 and the boundary width≤1 result proves the full stretch coefficient inequality for every table with at least one zero-cost anchor, both boundary widths ≤1, and every successive anchor E gap either ≤2 or a gap3 with interior points on both sides of its chord (or explicitly all pair signs opposite). If there is just one zero anchor then both boundary budgets sum to D and the stated assumptions still suffice. Each zero anchor contributes its own single level. No sum of level bounds overlaps another.

## 3. Same-side gap3 is a specific existing two-direction extremal boundary

Here is a rigorous reduction, giving the two edge coefficient strips using the theorem already in main cube.md. We do not claim general closure for this branch.

Assume all intermediate points lie strictly on one chord side; reflect y if necessary, then shear/scale to L=(0,0),R=(1,0), all intermediates above the chord with 0<x<1. Keep the notation e_i,f_i,M,a above and write b=M−a. The pair stretch inequalities among interior labels give
```
 f_i+e_j ≥ H_ij  (i<j).
```
A coefficient with a<0 or b<0 vanishes; suppose a,b≥0. For each label with α_i=a−e_i≥0,β_i=b−f_i≥0, replace it by a sufficiently small ordinary cup-cap extremal cluster of binom(α_i+β_i,α_i) points, all internal slopes positive and chain lengths bounded by α_i,β_i. All cross-cluster slopes can first be made negative by a sufficiently negative shear, preserving all orientation signs including chord sides. Keep L,R as singletons. Choose clusters small enough that signs of triples from three different centers remain unchanged and that all points still have strict x order by clusters. Ordinary cluster construction and strict perturbation ensure general position.

Let Q be the union of interior clusters. Its size is exactly the gap's coefficient sum. For a convex subset spanning different clusters, after retaining one representative per cluster, the upper and lower chains have center counts bounded by H_ij of the first/last clusters. Each intermediate cluster has at most one point: no single chain can use two internal positive-slope points between negative-slope cross edges, and its center is strictly on one side of the endpoint-center chord, so it cannot contribute on both chains. Only the initial cluster can add cap points (≤β_i), only the terminal can add cup points (≤α_j). Thus χ(Q)≤M from H_ij+β_i+α_j≤M; within one cluster the same follows from α_i+β_i≤M (singleton separately). Repeating the argument with singleton L or R shows max size of a convex subset containing L and otherwise Q is at most a+2, and containing R at most b+2, since H_Li+α_i≤a+2 and H_iR+β_i≤b+2, respectively. With both anchors, all interior clusters are entirely on the same side of LR and only one point per cluster can be used; hence no subset containing both anchors has size>4.

Undo the initial shear (no convexity change), and send LR to infinity by the projectivity
```
 T(x,y) = (x/y, (1−x)/y).
```
The denominators on Q are strictly positive. Homogeneously L maps to positive vertical infinity, R to positive horizontal infinity. For finite Q' = T(Q), all x and y coordinates are distinct because no three points with either anchor are collinear. A finite subset S with L is convex iff T(S) is a lower chain viewed from positive vertical infinity: the projective image of conv(S∪{L}) with the infinite point removed is conv(T(S))+R_+(0,1), whose finite vertices are exactly the lower-chain vertices. This identity follows directly by writing homogeneous nonnegative combinations and dividing by the positive last coordinate. Likewise for R using conv(T(S))+R_+(1,0), the lower chain in swapped coordinates. For both anchors the image is conv(T(S))+R_+², so any negative-slope lower chain consists of all finite vertices of this unbounded hull; equivalently such a chain of m finite points plus L,R is convex. This also follows from strict support lines with both normal coordinates negative and the directions to infinity. Thus in the notation of sector.md, Q' satisfies T(K;a,b,d) with K=M, both direction lengths ≤a,b, and common negative-slope lower chain length d≤1 (three finite points there would give a convex five-set containing L,R). General position and true hull conditions are preserved by the positive-chart projectivity.

The target gap3 capacity is binom(M,a). This equals the cube.md expression V(M;a,b,1) when a,b≥1: there N_s=M−1 and a+b−d=M−1, so the overlap is binom(M−1,a−1)+binom(M−1,a). If d=0 the same diagonal sum holds. For a,b≥1 and min(a,b)≤2, cube.md proves T=V using Baek's four-point cup-cap theorem, arXiv:2206.04260, Theorem1.6. If a=0 or b=0, the corresponding anchored chain cap implies at most one point; alternatively A leads to e_i=0 with H_Li=2, which allows only the first interior label. Hence **the extreme two index strips on either side are proved for every same-side gap3**. The central a,b≥3 cases coincide with the specific d≤1 sector boundary and remain open.

This is a reduction to an exact existing theorem, not an independent solution of the unrestricted sector or stretch conjecture. It is important that Q uses actual geometric cluster replacement preserving strict cross inequalities, not an abstract sign table.

## Scope checks and negative observations

The raw two-code multiplicity ≤H_LR−2 is not true in same-side gap3: a valid seven-point integer stock in supplementary input has H_LR=4 and three labels simultaneously compatible in both code modes. Thus do not extend the gap2 injection naïvely. The stronger anchored gap3 mass-only sufficient statement (e≥H_Li−2, f≥H_iR−2, e_i+f_i≥2, f_i+e_j≥H_ij) remains unproved.
