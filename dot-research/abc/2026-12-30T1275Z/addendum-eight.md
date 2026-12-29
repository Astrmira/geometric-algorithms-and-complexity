# Addendum: an eight-label two-empty gadget sharpens binary block refinement to ratio 3/8

This is a constructive refinement of addendum-five.md. The same explicit two-scale inscribed geometry supports a different small local gadget that forces two empty macro clusters per ordinary eight-group. Its limiting architecture ratio improves from 2/5 to **3/8**. A finite rational instance has 256 refined vertices and independence at most 120. This is still not a polynomial-rate solution of the original unrestricted four-dimensional problem, which already has much stronger sublinear-fraction constructions beyond binary substitution.

## 1. Local rational parameters and facet sign rule

Fix r>=3, K=8r, and b divisible by four, with b separated block centers and the same macro curve and parameter compression as in proof.md:
\[
u(t)=(3\cos t/5,3\sin t/5,4\cos2t/5,4\sin2t/5),
\quad t_i=t_0+2\arctan(\epsilon i/2).
\]
At the eight residues in each block choose
\[
B=(-1/2,0,5/12,-3/14,-3/14,5/12,0,-1/2),\quad
C=(1,0,-1,2,-2,1,0,-1).
\]
Use the exact rational tangent direction
\[
v_i(\epsilon)=u'(t_i)+\epsilon^2B_i u'''(t_i)
-\frac{\epsilon^3 C_i}{6K_0}(u''(t_i)+K_0u(t_i)),\quad K_0=73/25.
\]
After fixing b,r and epsilon sufficiently small, perform rational symmetric binary splitting with a second sufficiently small parameter eta. For any same-block old facet formed by two disjoint consecutive-index pairs, whose root polynomial is \(P(x)=\prod_{a\in F}(x-a)\), the established limiting sign from addendum-five.md is
\[
\operatorname{sign}(n_F\cdot v_i)=-\operatorname{sign}(P'(i)+B_iP'''(i)+C_i)
\]
whenever the right side is nonzero, for sufficiently small epsilon. The four favored clone labels then form a genuine strict lifted refined tetrahedron for sufficiently small eta. The old facet support, derivative limit, rationality and actual strict lift are already proved there and in proof.md.

## 2. Finite exact two-empty gadget

Within any eight consecutive positions aligned with these residues, there are 15 old tetra facets consisting of disjoint adjacent pairs. The following table gives their exact favored bit tuples (0=minus, 1=plus). They are obtained by direct substitution of the displayed rational B,C in \(P'(i)=\prod_{j\ne i}(i-j)\), \(P'''(i)=6(4i-\sum_{j\in F}j)\). No expression is zero.

| four-set | favored tuple |
|---|---|
| 0123 | 0000 |
| 0134 | 0011 |
| 0145 | 0010 |
| 0156 | 0000 |
| 0167 | 0011 |
| 1234 | 1111 |
| 1245 | 1110 |
| 1256 | 1100 |
| 1267 | 1111 |
| 2345 | 1010 |
| 2356 | 1000 |
| 2367 | 1011 |
| 3456 | 0000 |
| 3467 | 0011 |
| 4567 | 1111 |

A local occupancy word has alphabet {empty,0,1}. Say it has no adjacent descent if it contains no literal consecutive 1,0 symbols (an empty position can reset an occupied run). Enumerating all \(3^8=6561\) occupancy words, discarding descents and words that realize any row's forbidden favored tuple on its four indices, gives exactly 2210 surviving words, whose maximum occupied count is six. An example attaining six is (empty,0,0,empty,0,0,0,0). Thus if an eight-group of macro positions has no adjacent descent in a chosen one-per-occupied-cluster subassignment of an independent set, at least two of its macro clusters must be empty. The enumeration is a finite exact certificate, readily replayed by direct comparison of all eight-symbol words; it is not an inference from the MILP search that found the pattern.

For far adjacent-pair old facets with starts i,j in the same compressed block, write d=j−i>=9. The derivative magnitudes satisfy \(|P'|\ge d(d-1)\), \(|P'''|\le12(d+1)\); since \(|B|\le1/2, |C|\le2\), the correction is at most \(6(d+1)+2<d(d-1)\). Hence the favored tuple is baseline (1,0,1,0), independently of the residue index. No independent subset's selected one-per-occupied-cluster subassignment can contain two adjacent descents whose start positions are separated by at least nine.

There are r aligned eight-groups in each compressed block. If two groups with at least one intervening group each contain an internal adjacent descent, their starting indices differ by at least \(16-6=10\), contradiction. Thus at most two aligned groups can contain any adjacent descent internally. Every other aligned group must omit at least two clusters by the exact gadget. In any independent subset at least \(2(r-2)\) macro clusters per block are empty. The argument permits doubled clusters: select any one present copy for each occupied macro, producing a subassignment of the independent subset, and apply the same forbidden-clause tests.

## 3. All cross-block double-double facets and same-block distance eight

Cross-block double-double strict support is proved exactly as in addendum-five.md: distinct fixed block centers give rank-three chord/two-tangent constraints uniformly conditioned, direction perturbation O(epsilon²) gives normal perturbation O(epsilon²), near-end relative support error O(epsilon³) is smaller than the positive old bitangent margin of order epsilon², and far macros have positive limiting support gap. Small eta after fixing epsilon produces the actual strict 2+2 facets.

For two same-block labels i<j with d=j−i>=8, use the same exact scaled half-angle quartic system of addendum-five.md, with limiting Hermite equations \(P(i)=P(j)=0\), \(P'(i)+B_i P'''(i)+C_i=0\), and the same at j. Write z=x-i and \(P=z(z-d)[z(z-d)+a z+b_0]\), where
\[
a=\frac{12d(B_i-B_j)-(C_i+C_j)}{d^2+6(B_i+B_j)},\qquad
b_0=\frac{6B_i(a-2d)+C_i}{d}.
\]
The denominator is at least \(d^2-6>0\), so the limiting 4-by-4 system is invertible and the finite-parameter exact contact/tangent system converges to this unique monic quartic. By \(|B_i-B_j|\le11/12\) and \(|C_i+C_j|\le4\),
\[
|a|\le\frac{11d+4}{d^2-6}\le\frac{92}{58}<1.59\quad(d\ge8).
\]
At both endpoints the adjustment \(L(z)=a z+b_0\) has magnitude at most
\(6+(3|a|+2)/d<6.85\), using the two respective derivative equations. Therefore at every interior integer z in (0,d) its magnitude is <6.85, strictly below \(d-1\ge7\). At every exterior integer with distance w>=1 from the nearer endpoint, its magnitude is <6.85+1.59w, strictly below \(9w\le w(d+w)\). Thus the bracket \(z(z-d)+L(z)\) has the same sign as \(z(z-d)\) at every other local integer, proving strict positivity of P. By the exact local coordinate system and continuity F_epsilon retains strict positivity at all remaining macros in this block; away from the block it tends to \(\sin^4((t-t_0)/2)>0\). The rank-three chord/tangent condition follows from invertibility as previously. The old supporting plane is strict at exactly these two macros and perpendicular to both split directions, so the binary split creates the actual strict 2+2 facet. This establishes all same-block pairs of distance at least eight.

## 4. Global count and actual instance

Let E be the number of empty macros in any independent subset and D the number of doubled macros. Section 2 gives \(E\ge2b(r-2)\). Section 3 implies all doubled macros are in a single block, with pairwise index distinction less than eight, so \(D\le8\). Therefore for \(m=8rb, N=2m\),
\[
\boxed{\alpha\le m-2b(r-2)+8.}
\]
Taking fixed r and then large b gives fraction at most \(3/8+1/(4r)\); letting r grow approaches 3/8. For b=r=4, K=32, m=128, N=256 the upper bound is 120. As before, these are rational inscribed constructions; actual specified strict facets survive arbitrary sufficiently small common rational sphere perturbations to full general position, if a simplicial final hull is required.

The accompanying replay implements the entire local gadget enumeration and exact rational geometric construction, including all far local lifted facets and all required cross-block/distance-eight double-double facets, at specified finite rational epsilon and eta. No numerical optimization is required to use this witness. Search over larger gadget sizes may improve the constant; no claim of optimality is made.
