# Convexity obstruction for additive template normals at collinear Hales–Jewett parent groups

This theorem treats a substantially wider model than the independent scalar-envelope obstruction in c6-hj-line-affine-functional-classification-no-go. It does NOT require each local label to be queried at a fixed scalar value, any local one-dimensional score restriction, or any polynomial form for the individual score functions. It directly excludes the two-parameter ordinary-affine-score LP with additive (fixed-word offset, wildcard step) normals, for all positive weights—not merely for the finite weights tested by numerical solvers. It also identifies why placing every template normal on one common convex curve cannot fix the problem in large lower dimension. None of these is a general nonembeddability theorem for Hales–Jewett in R⁴.

## 1. Model and general Jensen obstruction

Let the q≥3 macro parent positions c_r be pairwise distinct points on a line, with at least one group index a whose c_a lies strictly between the smallest and largest positions. Each group r has a finite set of local labels indexed by words sigma∈[q]^m. On a real finite-dimensional parameter space E (normal parameters) each label has its own fixed affine score, and F_r is the maximum of the group's scores, hence a convex function. Positive-homogeneous support functions are a special case.

For every lower Hales–Jewett template T (including those with no wildcard), suppose there is a common parameter theta_T∈E satisfying:
1. At theta_T the unique score-maximizing label in group r is the word sigma_T(r) obtained by substituting r for every wildcard.
2. The q-vector of these maximum support values F_r(theta_T) is affine in c_r. This is exactly the support-value compatibility needed to tie four selected labels from collinear macro parents, after the affine macro line contribution is removed.

This model allows each local affine score to depend on the ENTIRE parameter theta_T, as many independent query coordinates as E supplies, and different winning parameter values for the same label on different templates.

**Jensen lemma.** Fix a group index a with interior position c_a and a lower word sigma in group a. For every template T that selects sigma in group a, consider its parameter theta_T. Assume there is a subcollection of these templates such that one of their parameters theta_0 is a convex combination of the others, theta_0=sum_j lambda_j theta_j, with positive coefficients summing to one, and that the corresponding words selected in some other group b≠a differ from the word selected at T_0 for at least one positive-weight input template. Then the model is impossible.

Proof. For each group r define the convex Jensen gap
J_r=sum_j lambda_j F_r(theta_j)-F_r(theta_0)≥0.
By support compatibility for each individual template, J_r is affine in c_r. At group a every parameter in this subcollection has the same unique maximizing label sigma. Its single affine score agrees with F_a at all of them, so J_a=0. A real affine function nonnegative at all c_r and zero at an interior c_a must be identically zero: otherwise its nonzero slope gives a negative value on one extreme side. Thus J_b=0 too. But let L be the affine score of the unique winning label at theta_0 in group b. At any input theta_j, F_b(theta_j)≥L(theta_j), strictly if its unique winning label differs from L's label. Averaging gives F_b(theta_0)=L(theta_0)<sum_j lambda_j F_b(theta_j) if at least one positive-weight input label differs. This contradicts J_b=0. No differentiability, fixed query or strict convexity of F is assumed; strictness follows solely from distinct unique labels.

## 2. Additive-normal zonotope obstruction

Fix a lower word consisting entirely of digit a, where a is an interior macro position. For every subset W⊂[m], let T_W have wildcards at W and the fixed digit a everywhere else. Group a selects the SAME lower word a^m for all 2^m templates. Every other group b≠a selects the word with digit b exactly at W, digit a elsewhere, hence DIFFERENT words for different subsets W.

It follows from the Jensen lemma that the parameters theta_{T_W} must be pairwise distinct and every one must be a vertex of the convex hull of these 2^m points. If two parameters coincided, their different selected labels in any other group violate uniqueness. If one point were a nonvertex, express it as a convex combination of other distinct points, and apply the lemma; all other-group labels are distinct.

Suppose in addition the template normal parameter is additive in these wildcard changes:
theta_{T_W}=theta_base+sum_{i∈W} v_i
for some fixed vectors v_i. This includes any affine normal rule depending linearly on fixed-digit weighted sums and wildcard-direction weighted sums. It can even hold after choosing an additive positive representative for each normal ray, since positive rescaling is harmless for the winners and affine support compatibility across macro positions in the homogeneous support-function setting.

The convex hull of all these parameters is the translate of a zonotope, the Minkowski sum of the segments [0,v_i]. If the span of the v_i has dimension d<m, then not all 2^m subset points can be vertices. A short self-contained proof uses a nontrivial dependence among the v_i: choose nonzero coefficients z_i with sum_i z_i v_i=0, and multiply them by a small positive scalar so all |z_i|≤1. Let W be the set of indices with z_i<0. The Boolean indicator x=1_W satisfies x+z∈[0,1]^m, x+z≠x, and has the same image under the linear map sending the ith basis vector to v_i. The point x+z lies in the cube, hence is a convex combination of Boolean vertices; because it differs from x, this expression includes another Boolean vertex with positive weight. If subset images are all distinct, its image expresses theta_{T_W} as a nontrivial convex combination involving different other points. Remove any weight on theta_{T_W} itself and renormalize to express it in the convex hull of other points. If images are not distinct, uniqueness was already impossible. Thus some nonvertex exists whenever m>d. Equivalently one may use the usual zonotope vertex bound 2 sum_{j=0}^{d-1} binom(m-1,j)<2^m when m>d.

The Jensen lemma now yields a contradiction. In particular no fixed-dimensional additive-normal model of this kind can realize every highest-wildcard template in arbitrary lower dimension. This extends beyond two-dimensional ordinary affine queries to any fixed number of additive normal coordinates.

## 3. The exact two-parameter escape LP is impossible for all positive weights

The specific wider model considered after the scalar-envelope obstruction uses lower-digit weights w_i>0, template parameters
A_T=sum_{i fixed} w_i sigma_i,
D_T=sum_{i wildcard} w_i,
and arbitrary local affine scores L_{r,sigma}(A,D)=P_{r,sigma}+A Q_{r,sigma}+D R_{r,sigma}.
The requirement is that the selected label in each group be the unique maximizer at (A_T,D_T), and that the resulting four support values be affine in the macro positions, e.g. c_r=r. Here the local scores may freely depend on BOTH parameters separately; this is not the earlier scalar-envelope hypothesis.

For the all-a fixed word and wildcard sets W,
(A_{T_W},D_{T_W})=(a sum_i w_i,0)+sum_{i∈W} w_i(-a,1).
The changes have span dimension one. Thus already m=2 violates Section 2. More explicitly, take any two positive weights and consider only templates with W=empty, W={first}, W={first,second}. Their normal parameters are three distinct collinear points, the middle a strict convex combination of the endpoints with weights determined by the positive w values. At interior group a they select the same word, at every other group different words. The Jensen lemma alone proves infeasibility for arbitrary positive weights. This also works for any m≥2 by choosing these three subsets and fixing all others to a.

In homogeneous inequalities form, the contradiction can be read as a general analytic positive combination of the two extreme-group winner Jensen inequalities and the affine-score equalities. It does not require numerical LP status or an approximated Farkas vector. Independent numerical LP replay at specific weights and exact finite certificates are complementary controls, not the proof of the general obstruction.

## 4. A separate obstacle to making all normal directions one convex curve

The preceding necessary condition only says the template normals within EACH SAME-WORD interior block must be convex-position points. One might try to satisfy all such requirements at once by placing every template normal on one common strictly convex planar polygonal curve. This is also impossible in large enough lower dimension, by a different pair-partition argument.

Assume for this paragraph that all template parameters can be regarded as points in a common affine plane, and all are distinct vertices of their convex hull. Fix two distinct group indices a,b, not necessarily interior for this argument. Partition the template points by their winning local word in group a, and independently by their winning word in group b. The winner region of each local label is convex (intersection of affine strict dominance halfplanes), and the convex hull of its assigned points lies entirely in that strict region because all defining differences are strict at every point. In either individual partition, different blocks therefore have disjoint convex hulls. For vertices of one convex polygon this implies a noncrossing partition: two distinct blocks cannot have four alternating members in the polygon boundary order, since their chords would cross.

As proved in c6-polar-edge-port-overlay-planarity, the bipartite incidence graph of blocks in two noncrossing partitions of a single circle order is planar: draw one partition's block stars in a disk, the other partition's stars in the opposite disk, glue at the cyclic positions, then suppress degree-two positions and parallel edges. Here each template point yields the edge between its selected group-a and group-b words.

Restrict the templates to digits a,b and wildcard only. Encode a left word by the subset B of coordinates fixed to b and a right word by the subset A of coordinates fixed to a. Every disjoint pair of subsets A,B⊂[m] occurs (take all remaining coordinates wildcard), and they are distinct local words. Their incidence graph therefore contains the full bipartite disjointness graph. For m≥4, choose three different subsets of the first two coordinates for A and three different subsets of the next two coordinates for B. All are disjoint across classes and yield K_{3,3}, nonplanar. Contradiction.

Thus a common globally convex template-normal curve is not a viable escape either. More quantitatively, if the binary-restricted 3^m template parameters are in the plane and separated into ordinary convex-position layers, each layer can have at most 2(2^m+2^m)-4 distinct template incidences by the same planar argument; because each disjoint pair determines exactly one restricted template, any such convex layering needs Omega((3/2)^m) layers. This is a necessary geometry of the normals, not an impossibility of arbitrary deeply layered normal sets. Individual blocks can in principle be convex-position subsets of a globally nonconvex, deeply layered point configuration.

## 5. Scope and meaningful escape

The result obstructs an entire family of natural collinear-parent constructions, substantially beyond fixed scalar or quadratic dictionaries:
- exact all-template additive normal parameterizations of any fixed dimension (including projectively additive positive ray representatives in homogeneous support models) fail for enough lower coordinates;
- two-parameter all-label affine envelopes with positive additive weights fail already at m=2;
- placing all template normals in one global convex-position order also fails by noncrossing partition incidence.

But no assertion is made that every actual four-dimensional Hales–Jewett facet realization has collinear parents, additive normals, or a globally convex normal order. A possible escape is a genuinely nonlinear normal parameter configuration in which each interior same-word block is individually in convex position while the whole template family has exponentially many convex layers. Another is a higher-order model in which different coarse blocks and support equalities do not reduce to four collinear macro-position affine scores. These are precise structural requirements rather than a generic demand for more parameters. Dobbins–Lee's dimension-four conjecture remains open.
