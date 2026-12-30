# All-pairs-saturated order-3 words: sharp 4n−4, with explicit small-bit real cubics

**Theorem.** Let W be an adjacent-distinct DS3 word using n≥2 symbols, in which every unordered label pair has exactly four runs in its binary projection (equivalently contains a four-term alternation). Then |W|≤4n−4. This is sharp for every n, even among the actual complete strict winner words on the entire real line of rational degree-at-most-three polynomials. The sharp cubic construction has polynomially bounded rational heights/denominators (O(log n) bits per coefficient and prescribed rational sample). In such a saturated bank no isolated top tangency can add literal same-label strict-run fragments, because every pair difference already has three distinct sign-changing real roots.

This is a distinct structural subclass of the general cubic upper-envelope problem. It does not bound all cubic envelopes by 4n−4.

## 1. Pure combinatorial upper bound

Canonicalize the first occurrence order as 1,...,n. Every pair i<j then has binary projection i j i j, since it has four runs and begins i. In particular the last occurrences have the same order 1,...,n. The pair 1,n forces the first occurrence of n to precede the last occurrence of 1; thus **every first occurrence occurs strictly before every last occurrence**.

Cut W immediately after the last first occurrence (the first occurrence of n). The prefix includes every label's first appearance and no last appearance; the suffix includes every last appearance and no first appearance. Both portions are DS2 words: a four-run alternation X Y X Y in the prefix could be extended by the later X last appearance to a forbidden five-run alternation, and such an alternation in the suffix could be prepended by the earlier Y first appearance. Each portion still contains all n symbols.

An order-two word with q used labels and distinct first and last labels has length at most 2q−2. Indeed label spans from first through last occurrences are laminar (crossing produces ABAB). In each nonempty gap between consecutive copies of a label, choose the maximal proper earlier/later nested span covering any chosen intervening label: its immediate parent is the repeated outer span and it lies in that specific gap. This charges repeat entries injectively to nonroot spans (different parent or disjoint gap cannot charge the same span). A laminar forest with distinct first and last labels must have at least two roots; otherwise its sole root spans the whole word, making the first and last labels identical. Hence repeat entries≤q−2, total≤2q−2.

Our prefix starts 1 and ends n, distinct. The suffix starts with a different label from n (adjacent distinct at the cut), and ends n. Therefore both lengths≤2n−2, giving |W|≤4n−4.

The following word attains this combinatorially, for m=n−1:

1,2,...,m,m−1,...,2,1,n,1,n,2,n,...,m,n.

Among i<j≤m the first palindrome contributes i j i and the final ascending sweep contributes i j, which merge to i j i j. Pair i,n has projection i n i n. Length is (2m−1)+1+2m=4m, with no adjacent equal. For n=2 interpret the initial palindrome as just 1.

## 2. Physical sharp cubic construction over the rationals

Use label n as the zero polynomial. Set m=n−1, r=1, s=−1, c=−2m−5 and let j=0,...,m−1 index label j+1. Define

β_0=0,       β_j−β_{j−1}=−(m−j)^2 for j≥1,
Q_j(t)=j (t−c)^2+β_j.

In z=(t−c)^2≥0, these are lines of slopes j, with successive lower-envelope crossings strictly decreasing at z_j=(m−j)^2. More explicitly Q_j-Q_{j−1}=z−z_j, so as z decreases from >z_1 to zero the unique lower line labels progress 0,1,...,m−1. As z increases they reverse. Choose u_j=m−j−1/2 for 0≤j<m−1 and u_{m−1}=0; the negative sample list c−u_0,...,c−u_{m−1},c+u_{m−2},...,c+u_0 lies wholly below s and yields the strict lower-Q palindrome. At these rational samples the gaps in Q are at least 1/4 (for m≥2), because the Q values all have denominator dividing four.

Define

A_j=−j,      R_j=Q_j(r)/(2(r−s)),      U_j=Q_j(s)/(s−r).

Their values give the exact quadratic identity

Q_j(t)=−A_j(t−r)(t−s)+2R_j(t−s)+U_j(t−r),

by equality of leading coefficients and values at distinct t=r,s. Because (r−c)^2>(m−j)^2 for all j, the R_j strictly increase, starting at zero. Similarly Q_j(s)≥0, so U_j≤0. For sufficiently small positive rational ε, put

p_j(t)=−(1+ε A_j)(t−r−ε R_j)^2(t−s−ε U_j)+ε^4.

At fixed negative t the common limit is P(t)=−(t−r)^2(t−s)>0, and by the displayed identity

p_j(t)=P(t)+ε(t−r)Q_j(t)+O(ε²).

Here t−r<0, so the strict lower-Q sample winners become strict upper-p sample winners at the original negative times. All still exceed the base zero polynomial. This realizes exactly the required negative palindrome of strict sample labels.

Now every new double-root center r_j=r+εR_j is strictly increasing, while s_j=s+εU_j<0. At t=r_j, p_j=ε⁴>0; every other polynomial has a strictly negative term of order ε² from its distinct shifted center, dominating ε⁴ for small ε. The base zero polynomial wins strictly at t=0 before these centers, after them at t=2, and at all consecutive-center midpoints (each such point at distance Ω_m(ε) from every center and separated positively from all s_j). This gives 0,j=0,0,j=1,0,...,j=m−1,0 as the subsequent strict samples (the zeros here mean label n, not index j). Combining with the negative palindrome gives the full length 4n−4 word of Section 1.

Every pair now has four alternating strict sampled wins. A cubic difference has at most three roots, so it has exactly those three distinct sign-changing roots and no tangencies. The full compressed actual winner word is DS3 and contains the given sampled word. Since all pairs are already saturated, the actual word is in the same subclass and its length is at most 4n−4. Hence it equals the sampled word exactly on the full real axis, not merely a subsequence. No hidden extra strict runs (even same-label isolated top splits) are possible.

## 3. Uniform polynomial bit bound

One concrete choice is ε=1/(10^8 m^12), with all parameters rational. Here |c|≤7m, |r−c|≤8m, |s−c|≤6m, |β_j|≤m³, |A_j|≤m, 0≤R_j≤17m³, and |U_j|≤19m³. The successive R_j gaps are at least 1/4, since their numerator differences are positive integers divided by four. At every negative sample |t|≤8m and |t−r|,|t−s|≤9m. In the product of the four linear-in-ε factors with constants bounded by 9m and ε-coefficients bounded by 20m³, the coefficient absolute sums of powers ε²,ε³,ε⁴ are at most 16(20m³)^4, plus one from the ε⁴ offset. Thus for ε≤1 the remainder in the first-order identity at any of these samples has magnitude ≤3,000,000 m^12 ε². Two remainders together are ≤0.06 ε with the displayed ε, smaller than the first-order winner gap ε/4. The sign p_j>0 follows directly since t<s_j at all these negative samples. 

Also 1+ε A_j≥1/2, 1≤r_j≤3/2, s_j≤−1. At t=r_j and at consecutive-center midpoints, every off-center competitor's distance from its center is at least ε/8; hence its negative product magnitude is at least ε²/128, greater than ε⁴. At t=0 and t=2, distances from every r_j are at least 1/2 and t−s_j≥1, so every p_j<0 there as well. All claimed strict comparisons therefore hold for the concrete rational choice. Each coefficient is a sum/product of a fixed number of rational quantities of O(log m) bits, as are all sample times; no infinitesimal representation or exponential bit-length is necessary.

## 4. Independent physical controls

The literal checker uses exact fractions, independently verifies each quadratic identity at four distinct times, the Q palindrome comparisons, all p_j strict physical sample values, all pair projections, and the full actual real-axis winners by rational factor/root isolation for n=2,3,4,5,8. Further true banks n=12,20,32 check all sample inequalities and pair saturation. These tests are independent of the analytical upper theorem. The fixed ε polynomial-bit bound is separately checked in exact arithmetic at the same n.

No claim is made for the minimum leading coefficient spacing or for unrestricted marked-pair complexity. In particular all-pairs-saturated is a genuine hypothesis, not guaranteed by a DS3 word's insertion-maximality.