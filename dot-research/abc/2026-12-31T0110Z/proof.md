# Exact triple-ball catalogue is locally constant near a generic-product tetrahedral-ray stock, with an explicit full-coordinate box

Let four distinct unit directions u_i span R³ and admit a strictly positive affine-direction dependence Σ lambda_i u_i=0 with lambda_i>0. Thus the origin lies strictly inside their tetrahedron. On each ray choose at least two strictly positive site distances and no selectable origin. Assume the products of two distinct positive distances in different rays are never equal (e.g. the integer-radius tetrahedron controls below). Then the complete exact-three Euclidean ball trace catalogue is identical on every sufficiently small arbitrary three-coordinate perturbation of all sites simultaneously. In particular the previously established four-ray true physical extremal stocks at 16 and 22 labels, with tau_3=10 and 14 respectively, have open neighborhoods with exactly those triple traces, including affine/lifted general-position realizations. The result is a local stability theorem and not an unrestricted H16 determination.

## 1. Extension from weak projective ball separations to strict true triples

Fix a candidate triple S of the original stock P. Suppose a nonzero monic-or-homogeneous score
\[
g(x)=Q\|x\|^2+a\cdot x+b,\quad Q\ge0
\]
weakly separates S: g<=0 on S and g>=0 on all other labels. We show S is already a true strict ordinary ball trace. A physical strict ball score is exactly Q>0 with negative selected and positive outside and positive squared radius, so extending possible weak limits suffices.

For Q>0 normalize Q=1. On ray i the score is t²−2c_i t+b. If two selected endpoints have an unselected site between them, strict convexity forces the intermediate site strictly negative, impossible. Thus each occupied selected ray block is contiguous. If b<=0, strict convexity between 0 and a selected positive t also forces all earlier positive labels strictly negative, so each occupied block is a prefix. Such prescribed prefixes have simultaneously nonempty open positive-b threshold intervals (take very small positive b).

If b>0, weak threshold separation for an occupied contiguous block j..l gives the closed product interval
\[
t_{j-1}t_l\le b\le t_jt_{l+1},
\]
with lower endpoint zero for absent predecessor and upper infinity for absent successor. The two finite endpoints on ONE ray are always strictly ordered (both factor inequalities strict). A common closed intersection across occupied rays can fail to contain a nonempty positive open interval only if a finite lower endpoint equals a finite upper endpoint belonging to different rays. Our distinct-cross-products hypothesis excludes this. Therefore there is a positive b' in the common open intervals, and we can strictly realize the requested blocks.

For completeness in any tetrahedral orientation (not just the regular tetrahedron), let d_i=(c dot u_i). The relation of four directions is precisely Σ lambda_i d_i=0, because the linear map c -> four dot products has rank three, image the indicated hyperplane. For chosen positive b' nonempty occupied-block thresholds are positive: choose each occupied d_i strictly separating its selected and rejected thresholds, then choose all remaining d_i negative to balance the positive weighted sum. There is at least one unoccupied ray because |S|=3. All unoccupied thresholds are positive. Thus the image condition gives an actual center, and R²=||c||²−b'>0 because at least one site has strictly negative power. This proves the finite-Q case including prefix traces.

For Q=0, the score is linear a dot x+b. If b>0, selected ray blocks can only be suffixes: any larger point on an occupied direction is strictly negative. Such suffix blocks have common nonempty positive product intervals by choosing large b' (all upper endpoints infinite). If b<0, occupied blocks are prefixes and use small b' as above.

The crucial remaining case is Q=b=0, a nonzero; some direction satisfies a dot u_i<0 (positive dependence and spanning rule out every direction nonnegative or all zero). Every point on each strictly negative ray must belong to S, so at least two of its labels are already in S. There cannot be two such full rays because each has >=2 labels. The only possibilities are one full three-site ray, or one full two-site ray plus one additional singleton label on a direction with zero score. The full block has positive-product interval (0,infty), and a singleton has a nonempty open positive interval. Thus these too admit a true strict ordinary ball by the same construction. If there are >3 compulsory negative-ray labels the weak separation was impossible. The assumption of at least two labels per ray is essential here; a short one-label ray permits additional boundary combinations not covered by this argument.

Thus any nonzero score weakly separating a triple with Q>=0 implies the triple was already a strict true ball trace.

## 2. Local stability and an explicit box for integer coordinates

Suppose a sequence of perturbed stocks converges to P and some previously false triple becomes true arbitrarily close. A finite-label subsequence can fix that triple S. Normalize each physical strict ball coefficient vector (1,a,b) by its positive sup norm. A convergent subsequence yields a nonzero weak coefficient vector with Q>=0 on the original stock. By Section 1 this would imply the triple is already true, contradiction. Old true triples are each preserved by their strict finite witness margins. Thus the complete trace catalogue is locally constant.

We can make this full arbitrary-coordinate neighborhood explicit. Suppose original P has integer coordinates bounded in magnitude by B>=1. Set M=3B²+1 and
\[
D=2(6B+6)\,6!\,M^6.
\]
For a false triple and a fixed sup-normalization facet (one coefficient of v=(Q,a_1,a_2,a_3,b) is prescribed ±1), consider all v in [-1,1]^5 with Q>=0 and that facet condition. Skip the infeasible facet Q=-1. Maximize the common signed margin h subject to g_i(v)>=h for outside labels and -g_i(v)>=h for selected labels. This is a bounded-variable linear program after harmless bounds -5M-1<=h<=5M+1, which do not remove an optimum. It is nonempty for each permitted facet by choosing h sufficiently negative. Section 1 shows the optimum is strictly negative. A maximizing vertex is determined by six independent active integer constraints in the six variables (the fixed facet equality included), whose coefficient magnitudes are <=M; by Cramer and the determinant expansion bound its denominator is <=6! M^6. Thus every such normalized score has some required signed margin <=-1/(6! M^6).

If each coordinate of each site is independently perturbed by at most epsilon<=1, any normalized score changes by at most 6B epsilon+3 epsilon²+3 epsilon <=(6B+6)epsilon, since the squared-norm error and the three linear coordinate errors have these bounds. Set epsilon<=1/D. This is less than half the above negative margin, so no false triple can become true in the entire coordinate box. This explicit exclusion is independent of the number of sites or perturbed sphere coefficient magnitudes.

For old triples take the minimum absolute normalized score margin of one strict witness for each. The same Lipschitz bound shows every witness remains strict once epsilon is no larger than that positive rational minimum divided by 2(6B+6). Thus the min of this value and 1/D is an explicit closed box retaining all triples. For the two recorded stocks the literal old witness margins independently exceed 1/(6! M^6), so the simpler epsilon=1/D is enough in both directions.

## 3. Explicit actual GP realizations and independent exact replay

Use the exact integer tetrahedral-ray stocks from abc-c5-concurrent-rays-exact16 and abc-c5-four-ray-sharp-leading, with four rays of lengths (4,4,4,4) and (6,6,5,5) respectively. Their regular tetrahedron unnormalized directions have the same length sqrt(3), so the distinct cross-ray distance product hypothesis is checked with the given scalar integer radii; there are respectively 24 and 50 distinct within-ray pair products, all cross-ray distinct.

Let E=10 n³ D and take positive coordinate scale E of the perturbed stock:
\[
P'_i= E P_i + (i+1,(i+1)^2,(i+1)^3),\quad i=0,\dots,n-1.
\]
In original units its coordinate perturbations have size <=1/(10 D). The integer points are explicitly generated by the code. The perturbation is affine/lifted GP, independently verified by every four- and five-minor. Indeed the exact replay uses literal monic sphere Cramer equations for every four-site contact, enumerates the true triple masks and constructs explicit strict ball witnesses for each; independent local five-site Helly forbidden masks then verify the complete catalogue. Every valid triple mask matches the original ray stock's literal rational-ball witnesses, and no additional triple occurs. There is no reliance on assigning general-position behavior to collinear contacts.

For n=16 the exact counts are 24 distinct cross-ray products, 120 original strict ball margins and 1,920 original memberships, 1,820 physical affine minors, 4,368 lifted minors, 21,840 strict physical powers and 7,280 exact contact zeroes, 120 reconstructed strict witnesses and 1,920 memberships, 560 full Helly comparisons. The integer coordinates have at most 339 bits and the least old normalized margin is exactly 76220/48556437923573829.

For n=22: 50 products, 180 old strict witnesses and 3,960 memberships, 7,315 physical affine minors, 26,334 lifted minors, 131,670 strict physical powers and 29,260 contact zeros, 180 reconstructed strict witnesses/3,960 memberships, 1,540 full Helly comparisons. Coordinate bit length is at most 496; least old normalized margin is exactly 68414599/71150565190972794249494245416.

The original witness-center and beta coefficients, box radii, precise physical integer generator and trace sets are included. Since every finite ball trace with at least three labels contains a true exact triple (strictify, generic tiny center displacement, shrink), the retained catalogues keep the strong hitting values exactly 10 and 14. These actual generic realizations are a stability followup to the ray bounds, not a claim that all nearby perturbations still lie on four rays.
