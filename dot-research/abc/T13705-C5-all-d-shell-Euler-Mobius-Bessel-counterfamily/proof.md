# Universal all-dimensional shell histogram Euler theory, partition-lattice cumulants, and an infinite actual counterfamily to the higher-dimensional Euler count upper

## 1. Definitions and universal exact theorem
Let N distinct labeled sites in R^d have prescribed colors; for ordinary balls use affine squared-distance scores H_i(c)=||p_i||²−2p_i·c (remove common ||c||²). The argument also applies to arbitrary real affine scores H_i(c). Use L strictly ordered concentric ball thresholds, or thresholds on the affine scores in their ordered gaps. A shell histogram records the numbers of each color in each of the L+1 categories. Its actual weak center domain D is the closure of centers realizing the histogram with strict threshold separation (for balls choose positive radii; empty categories allowed). The cumulative total label counts determine the weak cut ranks uniquely, so the collection of histogram domains already includes the global sum over every weak cut tuple. L=0 is allowed formally: one histogram of the total color counts, D=R^d, Euler sum one.

Assume generic relative forest rank: for each set partition sigma of labels with rank r(sigma)=N−|sigma|, write F_sigma for the common equality flat of the H_i within every block. If r(sigma)<=d, the equality gradients of any block forest are independent and F_sigma is a nonempty affine codimension-r(sigma) flat; if r(sigma)>d the equality constraints are inconsistent. These are open dense conditions for generic Euclidean stocks (and affine score stocks). For Euclidean roles, fix a forest and orient it from roots. The edge vectors can be assigned freely by recursively placing vertices. For a forest of <=d edges choose independent coordinate directions. For d+1 edges, remove a leaf edge, assign the other d edge vectors independently, then vary the omitted edge vector along one repeated direction; its norm-squared score intercept per unit length varies with its length while the other rows stay fixed. Avoid the unique offending intercept value, giving homogeneous augmented rank d+1 and hence no affine solution. This witnesses the finitely many nonzero determinant-polynomial conditions; any larger forest contains one of these inconsistent subforests. Distinctness is also generic.

For every nonempty block B of labels, let m_{B,a} be its color counts, b=|B|. Define the multiset Eulerian polynomial
 h_B(t)=(1−t)^{b+1} sum_{L>=0} [product_a binom(m_{B,a}+L,L)] t^L .
Equivalently h_B(t) is the descent generating polynomial of all distinct color words having these multiplicities (proof below). For every nonempty block define its partition-lattice cumulant
 w_B(t)=sum_{rho partition of B} (−1)^{|rho|−1}(|rho|−1)! product_{C in rho} h_C(t).
In particular a singleton has h=w=1.

**Universal exact Euler identity**
```
sum_{L>=0} [ sum_{histograms realized with L ordered thresholds} chi(D_hist) ] t^L
  = (1−t)^(-N−1) sum_{sigma partition of [N], r(sigma)<=d} product_{B in sigma} w_B(t).       (1)
```
The sum on the left uses ordinary Euler characteristics of the actual closed center domains, not components, not open strict domains, and not their number. Every term is finite. In particular the numerator is determined entirely by the dimensions and color-size vector under relative genericity, including unbounded center domains. The identity also applies formally when d>=N−1, with all partitions allowed. It is NOT an upper bound for the number of distinct histograms in general; Section 5 gives explicit physical counterexamples. The earlier planar conjectured upper (d=2) is not disproved here.

## 2. Local multiplicity generating function
At a given center c, let pi be its tie partition (sites with equal H values), ordered by the actual increasing value of its blocks. A compatible histogram is present in its weak domain precisely when it is obtainable by choosing an arbitrary ordering within every tied block, then assigning weak cut ranks. Indeed the relative rank genericity makes tied block score-difference gradients independent; arbitrary chosen strict order within each tie block can be obtained by sufficiently small center perturbation, preserving all cross-block strict order. Off the finite sites one can then choose positive strictly ordered radii occupying each desired gap, including any number of repeated ranks/empty shells. Conversely any strict-center sequence limiting to c respects the cross-block orders, so no other histogram touches c.

For a fixed weak cut tuple, the cuts inside each tie block B determine exactly how many labels of that block fall in each category. The local color choices from different blocks are independent and their counts multiply, because the affected cumulative cut ranks for distinct tied blocks are disjoint; at each affected cut the colors contributed by previous complete blocks are fixed. Distinct per-block choices therefore yield distinct global histograms for that tuple. Two different global weak cut tuples also represent distinct histograms, since total cumulative counts determine the tuple.

Let U_B(l) be the total number of local histogram choices for exactly l weak cut ranks STRICTLY INTERNAL to the block (ranks 1,...,b−1), summing over all internal tuples. If both endpoint ranks 0,b are also allowed, any such local tuple is uniquely formed by its internal tuple and arbitrary counts of zero-rank and full-rank cuts. Inserting these endpoint cuts adds empty outer categories, does not alter the number of choices. On a single entirely tied block every color histogram of L+1 categories is obtainable by some order/cuts, so its unrestricted local series is
 G_B(t)=sum_{L>=0} product_a binom(m_{B,a}+L,L)t^L.
Consequently sum_l U_B(l)t^l=(1−t)^2 G_B(t). This includes b=1, where the internal series is 1. At a center with k blocks, the k+1 gap ranks between tied blocks (including the two global endpoints) allow arbitrary repeated cuts, each giving factor 1/(1−t). Thus the local multiplicity series over all histograms whose weak domains contain c is
 M_pi(t)=(1−t)^(-k−1) product_{B in pi} [(1−t)^2G_B(t)]
          = (1−t)^(-N−1) product_{B in pi} h_B(t).                        (2)
The expression does not depend on the order of the tied blocks, only their unordered partition.

For clarity the standard descent description of h_B has an elementary proof. Assign each of the m_{B,a} indistinguishable labels of color a a weakly increasing category sequence in {0,...,L}. Merge all these lists, breaking ties between colors in fixed increasing color order. The output consists of a color word w with multiplicities m_{B,a} and a weakly increasing length-b category sequence along w, strictly increasing at each descent of w. Conversely such a word/sequence uniquely determines the individual sorted color category lists. A word with e descents has binom(L+b−e,b) possible category sequences (zero for L<e), by subtracting the required cumulative strict increments. Their series is t^e/(1−t)^{b+1}. Summing over all color words yields exactly the claimed h_B polynomial, with constant term one.

## 3. Integrating closed flat indicators, including at infinity
Order the set partition lattice by refinement. The moment/cumulant relation, by its ordinary partition Möbius inversion, is
 h_B(t)=sum_{rho partition B} product_{C in rho} w_C(t).
The Möbius factor to the single-block partition is (−1)^{|rho|−1}(|rho|−1)!, giving exactly the definition above. Expanding (2) blockwise yields
 M_pi(t)=(1−t)^(-N−1) sum_{sigma<=pi} product_{B in sigma} w_B(t).
At center c with tie partition pi, sigma<=pi is exactly the closed-flat indicator c∈F_sigma.

We may integrate coefficientwise by ordinary Euler characteristic using a sufficiently large common closed convex clipping ball. To justify that ordinary Euler of each actual domain equals that of its clipped version, first note that every such domain is a finite union of closures of strict distance-order (affine order) chambers. These closures and every nonempty finite intersection are closed convex polyhedra. There are finitely many order chambers, independent of L, and finitely many nonempty intersections of their closures. Choose a common closed ball containing at least one point in each such intersection, and one point in every nonempty F_sigma. For each histogram cover the nerve is exactly preserved by clipping, hence the finite closed-polyhedral nerve theorem gives the same homotopy type (in particular ordinary Euler) before and after clipping. This avoids replacing ordinary Euler on an unbounded domain by compact-support Euler on all of R^d. All closed clipped flats and domains are measurable for a common finite cell triangulation; ordinary Euler on their compact sets is summed by alternating relative-open-cell Euler contributions. Therefore integrate each coefficient of the expanded multiplicity on this common ball. Each F_sigma contributes 1 iff nonempty, otherwise zero, since its nonempty clipping is convex compact. By the generic assumption this is iff r(sigma)<=d. This proves (1), including L=0.

In d=1 only pair blocks can contribute, w_{different pair}=t, w_{same pair}=0. Thus numerator 1+E t. In d=2 add rank-two partitions (two disjoint pairs or one triple); a rainbow triple has w=t+t², every non-rainbow triple has w=0. Thus numerator 1+(E+T)t+(T+D)t², exactly the earlier planar Euler polynomial where E is number of cross-color pairs, T of rainbow triples, D of disjoint cross-color pair-of-pairs. This direct specialization also shows the graded Euler sum over all subsets of r different internal ranks:
 [x^r] [(1+x)^{N−1}+(E+T)x(1+x)^{N−2}+(T+D)x²(1+x)^{N−3}],
 because a subset with r distinct internal cuts contributes binom(L+1,r+1) weak L-cut tuples, whose generating series is t^r/(1−t)^{r+2}.

## 4. Two colors: Bessel-series cumulants, alternating signs, and exact two-color numerator
For a block with a red and b blue labels the multiset descent polynomial is
 h_{a,b}(t)=sum_{j=0}^{min(a,b)} binom(a,j) binom(b,j) t^j.
For a proof regard a red letter as a horizontal step and blue as a vertical step of a lattice path. A descent (blue immediately followed by red) is a vertical-to-horizontal turn; for j such turns their x-coordinates are j increasing choices from {0,...,a−1}, their y-coordinates j increasing choices from {1,...,b}. Conversely these coordinates uniquely reconstruct the path by interposing its successive horizontal/vertical runs. This yields the binomial count.

The exponential generating function over the numbers of (distinguishable) red/blue labels in a block, with h_{0,0}=1, is therefore
 H(x,y;t)=sum_{a,b>=0} h_{a,b}(t) x^a y^b/(a!b!)
         = e^{x+y} F(txy),
 F(u)=sum_{j>=0} u^j/(j!)² = I_0(2 sqrt(u)).
Here the last expression is the standard modified Bessel series; only the elementary formal series is needed. Combinatorial labeled partition expansion (or direct log power-series expansion) gives the exponential generating function of w_{a,b} as log H. Indeed with k nonempty ordered blocks, the coefficient multinomial factors assign distinct labels; the log term (−1)^{k−1}/k, after dividing out block permutations, gives the factor (−1)^{k−1}(k−1)! for each unordered partition. It follows
- singletons w=1;
- every other block with a!=b has w=0;
- w_{r,r}(t)=kappa_r t^r, kappa_r=(r!)² [u^r] log F(u).

All kappa_r are nonzero integers (by the partition cumulant definition) and their signs alternate strictly, kappa_r having sign (−1)^{r−1}. To prove this without any special-function input, F satisfies u F''+F'=F coefficientwise. Set g=uF'/F=sum_{r>=1} a_r u^r. Then
 g'=1−g²/u,
 a_1=1, r a_r=−sum_{i=1}^{r−1} a_i a_{r−i} (r>=2).
All summands have the same sign by induction, giving strict alternating signs of a_r and hence of kappa_r=(r!)² a_r/r. First values kappa_1=1, kappa_2=−1, kappa_3=4, kappa_4=−33, kappa_5=456. Negative repeated-color cumulants are genuine, e.g. w_{2,2}=−t²; they cannot be replaced by a rainbow-only rule in higher dimension.

For total red/blue sizes a,b, (1) therefore has the explicit numerator
 sum_{n_r>=0, sum_r (2r−1)n_r<=d, R=sum_r r n_r<=min(a,b)}
     [a! b! / ((a−R)!(b−R)! product_r (r!)^(2n_r) n_r!)]
     product_r (kappa_r t^r)^(n_r).
Indeed every non-singleton contributing block is balanced with r labels of each color and rank 2r−1, and all remaining labels are singletons. This is a signed exact formula; the alternating rank truncation can have negative coefficients.

## 5. Infinite actual counterfamily to Euler-characteristic count domination in higher dimensions
For integer r>=2 let N=2r, d=N−2. Use the actual integer stock
 p_0=0, p_i=e_i (1<=i<=d), p_{d+1}=v=(v_1,...,v_d)
with integers v_i>=2; set S=sum_i v_i. Its unique affine dependence, with nonzero coefficients, is
 lambda=(S−1,−v_1,...,−v_d,1).
No nonempty proper subset of lambda sums to zero. Without positive coefficients the sum is negative; only the coefficient 1 cannot cancel any negatives of magnitude at least two; only S−1 cannot be canceled by negative subset sum since that would omit total 1; and both positive coefficients sum to S and require ALL negatives. The squared-norm intercept is K=lambda·(||p_i||²)=sum_i(v_i²−v_i)>0.

This stock is relative-forest generic exactly as required in (1). The affine dependence space has dimension one (the zero site and d unit axes affinely span). A gradient relation among rows for a forest of score equalities would give a nonzero label coefficient vector in the span of that forest's incidence rows, hence summing to zero within every forest component, and also in the affine dependence space spanned by lambda. If forest rank<=d, there are at least two components, contradicted by the strict proper-subset lambda property. Thus all required gradient ranks hold and these affine flats are nonempty. If rank>d, the rank is exactly N−1 and all labels must tie, inconsistent because K≠0. This also verifies the homogeneous augmented full rank for the all-label forest.

Color the labels into any two r-subsets each containing one of the positive lambda labels and r−1 negative labels. Every one of the binom(2r,r) distinct full color words is a strict physically attainable distance order after permuting the actual labels within colors. Indeed for a given color word choose its first label to be one with negative lambda, then complete a compatible label order o arbitrarily. For positive consecutive score gaps g_j let x_{o_1}=0 and x_{o_{j+1}}=x_{o_j}+g_j. Then
 lambda·x = −sum_{j=1}^{N−1} (sum_{l=1}^j lambda_{o_l}) g_j.
The first gap coefficient is strictly positive. Choose the other gaps positive (e.g. one), make the first gap large enough to make this expression positive, then multiply all gaps by positive K/(lambda·x) so the expression is exactly K. The affine map (c,b) -> (H_i(c)+b)_i has image exactly the hyperplane lambda·x=K, by the affine span rank d+1=N−1. Thus x occurs for a real center and common additive score shift; if rational gaps were chosen the center is rational, and the actual squared-distance order is exactly o. Small perturbation if necessary avoids a center coincident with a site, preserving all strict gaps. Hence every color word and consequently EVERY conceivable histogram of L+1 categories is genuinely realized by actual ordered positive radii, for every L. The full actual histogram generating function is h_{r,r}(t)/(1−t)^{N+1}.

The Euler numerator (1) in dimension N−2 contains every set partition EXCEPT the whole-label block (rank N−1). The sum of cumulant products over every partition is h_{r,r}. Thus this actual generic stock satisfies
 actual-count generating function − Euler-sum generating function = kappa_r t^r/(1−t)^{N+1},
 i.e. at each L>=r the deficit of Euler sum below actual count is kappa_r binom(N+L−r,L−r).
For every odd r>=3 this is STRICTLY POSITIVE (L>=r), giving an infinite sequence of genuine physical counterexamples to a proposed all-dimensional Euler count upper, at dimensions d=4,8,12,... . For even r the sign is reversed, illustrating the alternating correction. These examples do not refute the planar d=2 global upper conjecture.

The smallest exhibited deficit uses r=3, d=4, p_5=(2,3,5,7), colors {0,1,2} and {3,4,5}, lambda=(16,−2,−3,−5,−7,1), K=70. All 20 color words are physically realized. Its full histogram numerator is 1+9t+9t²+t³, Euler numerator 1+9t+9t²−3t³. For L=3 (four categories) it realizes 400 histograms whereas their weak-domain Euler sum is 396. Thus this is a concrete exact counterexample independent of asymptotics or abstract label profiles.

## 6. Independent exact controls
The native replay computes direct partition cumulants for every two-color (a,b) with 0<=a,b<=4, a+b>0, verifies the two-color descent polynomial and all vanished/unbalanced or balanced cumulants against the signed recurrence, and obtains kappa through r=12. For r=2,...,7 the actual integer stocks of Section 5 (special r=3 as above, otherwise v_i=i+1) pass every proper-subset lambda nonzero test. It constructs exact Fraction center witnesses for EVERY one of their 4,704 full color words by the positive-gap proof and independently recomputes all actual squared distances and strict consecutive gaps. Explicit sample witnesses and minimum verified margins appear in exact.json.

There is a second independent Euler calculation for the r=3,4 stocks, not using the partition-lattice local Euler formula as the counting oracle. In score coordinates modulo a common shift the actual center space is lambda·x=K. For an ordered set partition into m tie blocks, its positive interblock gap coordinates g_1,...,g_{m−1} satisfy A·g=K where A_j is minus the lambda prefix sum at that block boundary, every A_j nonzero. Clip by squared-score spread sum_j g_j<=R0=K+1. This is a compact convex clipping in the actual center chart (the score quotient map is injective, and bounded score differences imply bounded c). It preserves the intersection nerves of all order chamber closures, because any feasible weak-order cell has some positive A_j and can solve A·g=K with positive gap sum<R0 (use one positive coefficient, all other gaps sufficiently small; integer A_j>=1). Every finite positive-gap open cell with sum<R0 exists iff some A_j>0, and has dimension m−2. Its outer boundary open cell at sum=R0 exists iff the A_j have mixed signs (since K/R0 is strictly between 0 and 1), has dimension m−3. This directly exhausts all clipped cells.

For each ordered tie-block partition, the independent code enumerates actual color words within each block and all subsets of internal cut ranks, deduplicating cumulative profiles on those words. Its local graded histogram multiplicities multiply across blocks and the m−1 optional interblock internal ranks. Every contributing finite/outer-boundary open-cell term is added with sign of its dimension, thus integrating ordinary Euler in the clipped domain without computing or substituting the cumulant formula. The resulting graded Euler counts are converted to all weak L-cut tuples using binom(L+1,s+1) for s distinct internal ranks. The exact results match (1) and the deficit formula through L=N+3.
 r=3: 3601 nonempty finite open cells, 2520 boundary open cells; numerator 1+9t+9t²−3t³, physical/Euler counts 400/396 at L=3 and 1225/1197 at L=4.
 r=4: 451249 finite open cells, 356664 boundary open cells; numerator 1+16t+36t²+16t³+34t⁴, physical/Euler counts 4900/4933 at L=4, as the sign reverses.
This direct cell replay verifies the actual topological sum independently of partition cumulants. It is a universal ordinary geometry result plus exact physical counterfamily, not a claim of any unrestricted H16 result or a higher-dimensional histogram count characterization.
