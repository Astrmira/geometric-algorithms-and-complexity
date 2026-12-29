# Exact physical ball-trace formula from the first nonzero g*-row
_C5 supplement to the one-step-below-neighborly sublevel theorem. Improves fixed higher-order cap constants and finite omission estimates. Does not determine H(16,3) or optimal leading constants._

## 1. Physical and signed trace counts

Let P be n distinct points in R^3, affine GP with no four coplanar and no five cospherical, and n>=6. Let b_k be the number of distinct size-k intersections of P with Euclidean balls, and h_k the number of strict size-k affine-halfspace traces. Include b_0=h_0=1 and b_n=h_n=1. Strict vs closed ball traces is immaterial for finite P: enlarge slightly to make boundary-included points strictly inside while preserving the strictly excluded ones.

Use homogeneous vector configurations
\[
 v(p)=(1,p_1,p_2,p_3,\|p\|^2),\quad
 V=\{v(p):p\in P\},\quad W=V\cup\{w\},\quad w=(0,0,0,0,1).
\]
These are rank 5, pointed by functional first+last coordinate, general position by the stated no-coplanar/no-cospherical conditions. Their positive affine charts are both in convex position. Indeed, the quadratic distance to each p interpreted as a linear functional on this lift is strictly positive at every other site and at w, and zero at that site. The first coordinate vanishes at w and is positive at all v(p). Consequently the prior one-step-below-neighborly theorem applies to both V and W.

For X=V,W let s_j(X) count strict size-j negative sets of nonzero linear functionals on X (all signs nonzero). For each missing pair T in X, use its dependency-section simple polytope L_T and classical g-vector gamma_{T,a}, as in the previous theorem. Put
\[
 X_a^-= \sum_{T\ {\rm missing\ in}\ V}\gamma_{T,a},
 \qquad X_a^+= \sum_{T\ {\rm missing\ in}\ W}\gamma_{T,a},
\]
with zero at indices outside the complete row range. Here superscripts indicate the stock (without / with north), not a sign division.

Any linear functional on V evaluates at p as a+b·p+c||p||². Its sign at w is the quadratic coefficient c. If c>0, the negative trace is a true ball (a completed square; a nonempty negative trace forces positive squared radius), or the empty trace, which also has an actual physical ball. If c<0 the negative trace is the complement of a true ball. If c=0, the negative trace is an affine halfspace (including the constant trace). In a finite strict sign condition, a zero c can be perturbed to either sign without changing the pattern. Conversely, when the same trace can be obtained for both signs of c, linearly interpolate the two functionals: each strict sign persists, and c passes through zero. This proves exactly, at the level of distinct subsets,
\[
 s_j(V)=b_j+b_{n-j}-h_j,\qquad
 s_j(W)=b_j+b_{n-j+1}.                       \tag{1}
\]
The second formula splits by whether the negative set includes w, so its two classes are disjoint. This counts no boundary pattern twice. Thus
\[
 b_{j+1}-b_j=s_{j+1}(W)-s_j(V)-h_j.
\]
Summing from j=0,...,k-1, with b_0=1, gives
\[
 b_k=\sum_{j=0}^{k}s_j(W)-\sum_{j=0}^{k-1}s_j(V)-\sum_{j=0}^{k-1}h_j.  \tag{2}
\]

## 2. Exact cyclic chamber and gap

The cyclic rank-5 configuration gives sign sequences of polynomials of degree <=4 on ordered real parameters. A strict sign word is possible iff its sign changes are at most 4: necessity by IVT, sufficiency by putting simple roots between successive changing labels. For 1<=j<=N-1, enumerate the alternating negative and positive runs. With a negative runs and b positive runs, |a-b|<=1, a+b<=5. The count is 2 C(j-1,a-1) C(N-j-1,b-1) if a=b and the same without 2 otherwise. The six cases (1,1),(1,2),(2,1),(2,2),(2,3),(3,2) simplify to
\[
 s_j(C_{N,5})=N+\tfrac{N}{2}(j-1)(N-j-1),
 \quad 1\le j\le N-1;\qquad s_0=s_N=1.            \tag{3}
\]

From the previous g* proof with r=5,m=2, the cumulative gap polynomial's constant x coefficient is exactly y² times the full row G_{2,*}(y). This follows from U_m(x,y)=(x+y)^2(1+x)^2. It is exact through all levels, not just the lower middle. Therefore
\[
 s_j(V)=s_j(C_{n,5})-X^-_{j-2}+X^-_{j-3},
 \quad s_j(W)=s_j(C_{n+1,5})-X^+_{j-2}+X^+_{j-3}.       \tag{4}
\]
The cumulative difference of cyclic counts needed in (2) simplifies using (3), for 1<=k<=n:
\[
 \sum_{j=0}^{k}s_j(C_{n+1,5})-
 \sum_{j=0}^{k-1}s_j(C_{n,5})
 =n+k+(k-1)\binom n2-\binom{k+1}{3}.                    \tag{5}
\]
For example for j>=1, s_j(C_{n+1,5})-s_j(C_{n,5})=1+(j-1)(2n-j)/2, and sum j=1,...,k-1 gives k-1+n C(k-1,2)-C(k,3). Add s_k(C_{n+1,5}) and simplify.

We obtain the exact real physical-ball formula
\[
 \boxed{b_k=n+k+(k-1)\binom n2-\binom{k+1}{3}
       -\sum_{j=0}^{k-1}h_j-X^+_{k-2}+X^-_{k-3}.}        \tag{6}
\]
For k=0 the evident b_0=1 applies. For k=1 this gives b_1=n, and for k=2 it gives b_2=C(n,2)+n-h_1-X^+_0, i.e. the edge count of the augmented lift minus the edges from north. Formula (6) derives genuinely one-sided physical balls from the cumulative signed arrangement theorem. It is not a claim that both sides of a hyperplane are balls.

## 3. Fixed higher cap count and omission bounds

For k>=3 and n>=2k+1 the term X^+_{k-2} is nonnegative by the g-theorem, since dim L_T(W)=n-5. For each of the R0 missing pairs in V, L_T(V) has dimension n-6 and at most n-2 facets, so its simplicial polar has g_1<=3. The M-vector part of the g-theorem gives gamma_{T,k-3}<=C(k-1,2), since it is a quotient Hilbert function in at most three variables and k-3 is in the lower middle range. Thus
\[
 b_k\le n+k+(k-1)\binom n2-\binom{k+1}{3}
       -\sum_{j=0}^{k-1}h_j+\binom{k-1}{2}R_0.          \tag{7}
\]
The simplicial 4-polytope edge lower bound gives R0<=C(n,2)-4n+10. This also applies without physical convex position: the paraboloid lift is convex. As a consequence, for every fixed k>=5,
\[
 b_k\le \frac{k(k-1)}4 n^2+O_k(n).
\]
For comparison the earlier 2-simplicial LBT method gave k(3k-1)/12 n²; the new leading coefficient is lower by k/6. The earlier k=3 bound (7/6) n² and k=4 bound 3 n² are retained: (7) is weaker for k=3 and has the same leading coefficient for k=4. The general fixed-k bound extends to degenerate P by perturbing: for each of the finitely many strict actual balls witnessing a trace, retain all strict inclusions/exclusions during a sufficiently small common GP perturbation. We do not claim the exact g identity for degeneracies.

For finite estimates, let h=h_1 be the number of vertices of the physical 3D hull. Then h_0=1, h_1=h>=4, and h_j>=2j for 1<=j<n/2. To see the latter, use a generic two-dimensional plane of projection directions. Rotate the direction along its unit circle from theta to theta+pi, with both directions generic. The top-j sets at these two directions are disjoint; each single event changes at most one member (generic direction plane avoids simultaneous ties), so at least j changes occur on each halfcircle. The feasible direction set of a fixed strict top-j set is an intersection of open semicircles, hence a connected arc (each pair inequality gives an open semicircle). No set is counted again after leaving its arc on a full rotation. This proves h_j>=2j. For the range n>=2k+1,
\[
 \sum_{j=0}^{k-1}h_j\ge 1+h+\sum_{j=2}^{k-1}2j
                        = h+k(k-1)-1.
\]
Substitute into (7) with h>=4 or with h=n for all-convex physical stocks. In all cases this is an upper bound on the integer number of distinct real ball traces, not a grid of candidate centers.

The ordinary omission argument for a k-uniform hypergraph of actual size-k traces (a random priority keeps a vertex if no incident k-edge has all others earlier) gives expected independent-set size at least
\[
 n\int_0^1(1-x^{k-1})^{k b_k/n}\,dx
\]
by conditional Harris correlation and Jensen across vertex degrees, as in our earlier C5 proof. Meeting every size-k ball trace is equivalent to meeting every ball with at least k vertices: inside any such strict ball, perturb its center slightly to distinct distances while preserving inclusion/exclusion, then shrink within those distances to exactly k. The omitted independent set therefore gives liminf
\[
 \frac{n-H(n,k)}{n^{(k-2)/(k-1)}}\ \text{at least}\
 \frac{\Gamma(1+1/(k-1))}
 {[k^2(k-1)/4]^{1/(k-1)}}\qquad(k\ge5\ {\rm fixed}).
\]
This improves the earlier denominator [k²(3k-1)/12]^(1/(k-1)) in the same method, not claiming optimal constants. For k=3,4 use the older sharper/equal asymptotic result. No finite H(16,3) claim follows.

The finite replay compares the exact integer upper cap bounds for n=45,...,95 and k=5,6,8. It uses the exact product integral I(M)=prod_{j=1}^M ((k-1)j)/((k-1)j+1), M=ceil(k cap_upper/n), with downward/upward integer interval arithmetic at scale 10^30. For all 153 entries the new universal cap upper is strictly lower than the prior signed bound; the convex-stock-specific bound is also strictly lower than the prior physical hull-relative LBT bound. The derived integer H upper improves by 1 in 38 universal entries and 29 all-convex entries, otherwise ties, and no worsening. No actual sharp H is asserted. In particular n=95 ties earlier H upper 82/78/71 for k=5/6/8 despite improved cap bounds.

## 4. Exact controls and comparison to literature

The attached 15 actual integer 3D stocks include the 16-point 209-trace/13-hole stock, others, and sharply neighborly D-lex controls. For each stock:
* Independent Cramer's-rule rational sphere solves through each set of four points, exact signed powers at every site, and all local boundary inclusion choices give the actual ball trace inventory. Completeness: in the four-parameter space of monic sphere equations, every strict sign region has a vertex in its closure since the normals [1,p] span four-space and the closed polyhedron has no lines. Under GP exactly four hyperplanes meet there; every local sign replacement is possible by their independence. A chamber with a nonempty negative trace has a genuine positive-radius sphere/ball. The empty trace is physically possible separately.
* Independently enumerate strict affine-halfspace traces from 3-contact planes and all signed cap traces of V,W from their 4-contact planes. Check (1) for every subset, including h=intersection, ball inclusion/exclusion of w, signed union.
* Independently use cofactor circuits of V,W, verify all residuals, group minimal negative pairs, and compute the simplicial polar f/h/g vectors from their active-zero inventories. Check both signed identities (4), the physical (6), and the nonnegative-g upper bounds (7).

Counts: 17,891 exact sphere solves, 204,540 strict sphere-power checks and 71,564 zero-contact checks; 117,598 determinant nonzero checks, 570,099 plane side tests, 1,092,402 exact circuit residuals; 572,928 literal subset inventory comparisons, 801 missing-pair duals across both lifts, 444 signed level formulas and 207 physical ball formulas, 60 upper-bound tests. All passed. The exact proofs are independent of these controls.

The true ball-trace count is equivalently the number of full-dimensional order-k Euclidean Voronoi regions, because a strict ball is precisely a set of k nearest sites for some center. Existing related exact count formulas include A. Biswas, S. Cultrera di Montesano, H. Edelsbrunner, M. Saghafian, *Counting Cells of Order-k Voronoi Tessellations in R³ with Morse Theory*, SoCG 2021, https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2021.16 and their subsequent *Depth in arrangements: Dehn–Sommerville–Euler relations with applications*, https://link.springer.com/article/10.1007/s41468-024-00173-w . These employ depth/Euler counts; this note uses a different exact nonnegative-g-row representation. The coefficient improvement is relative to our monograph's earlier stated bounds, not a comprehensive claim of the best constant in all literature. The linear g* identities themselves come from Streltsova-Wagner SoCG2025 as cited in the base theorem. No priority claim is made.

C5 scope: general finite balls in R³ for the cap upper bound and omission bound; exact identity only GP. Not an unrestricted solution of the generalized upper bound conjecture, not a determination of H(16,3), and not a lower bound construction achieving the new coefficient.
