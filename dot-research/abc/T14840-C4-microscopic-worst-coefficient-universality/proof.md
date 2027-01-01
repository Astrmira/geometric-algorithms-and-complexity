# One worst microscopic generic palette coefficient across all analytic local jet types

The preceding exact local finite-jet classification shows that different affine curvature signs and first nonconic jet orders can produce genuinely different common-SPD pair incidence systems. Here we prove that their worst **quadratic leading palette coefficient** is nevertheless the same, in a precise fixed-stock microscopic generic sense.

## 1. The universal coefficient and scopes

Let P_gen(n) be the maximum minimum parabolic SPD pair palette size over real increasing n-stocks with all distinct four-index sums distinct. The stronger genericity conditions of any fixed finite jet can additionally be imposed without changing this maximum: the parabolic pair incidence system is locally constant in every such four-sum-generic stock, and the extra nonvanishing polynomial locus is dense open.

Let J(n) be the maximum minimum pair palette size in any fixed one of the local models from the preceding theorem:
- a finite jet line system u+S_I v=d h_k(T_I), any fixed integer k≥2, d≠0, with its fully generic stocks, in the full plane or open halfplane v>0;
- the homogeneous exact-conic line system u+S_I v=0 in either domain, with four-sum-generic stocks;
- the parabolic interval system itself (including the negative equiaffine curvature microscopic type).
For all such models and n≥4,
                         P_gen(n) ≤ J(n+2),       J(n) ≤ P_gen(n).       (1)
Consequently there is a single universal constant
C_gen=lim P_gen(n)/n² = lim J(n)/n².
It satisfies
11/162 ≤ C_gen ≤ C ≤ 3/25,
where C is the previous worst coefficient allowing *all* conic stocks, including nongeneric accidental four-sum ties. **Equality C_gen=C is not proved.** C_gen itself is effectively computable by a robust finite-block kernel (§2). For halfplane models with k even or with d<0, the stronger equality J(n)=P_gen(n) already holds at the same n, by the secondary zoom law (§4); there is no claim of such same-n equality for every model.

For any fixed nonflat real-analytic curve point, define the microscopic generic extremal at n as the maximal *eventual* optimum on stocks (ε t_i,f(ε t_i)) as ε→0 for fixed generic T in its normalized local coordinates. The exact finite-jet classification and (1) prove that this extremal divided by n² converges to C_gen independently of the analytic local curve germ. This is not an upper bound for all simultaneous stock-dependent shrinking scales, nor for arbitrary nongeneric stocks at finite scale or globally distributed oval stocks. It does give a quadratic lower in every arbitrarily small neighborhood of any such point.

## 2. Existence and effective approximation of C_gen

For a k0-site increasing pattern U (use k0 to distinguish block size from jet degree), define its k0−2 guard intervals A_i(U)=(u_{i−1}+u_i,u_i+u_{i+1}) for interior indices i. For two patterns U,V consider all real open sum windows A_i(U)+A_j(V), with distinct block labels even when U and V are numerically identical. Define b_rob(U,V) to be the maximum disjoint subfamily subject to the extra condition that every equality between an earlier window's upper endpoint and the next window's lower endpoint is structural: the later indices must be (i+1,j+1) relative to the earlier (i,j). This is precisely the equality of the two boundary expressions as symbolic sums of the same four labeled sites. All other consecutive separations in the selected list must be strict.

As in the earlier finite-block law, let D_{k0} be the supremum of E b_rob(U,V)/(2k0²) over independent U,V from any finite mixture of k0-site patterns.

Upper bound: take a four-sum-generic n-stock and a maximum disjoint parabolic interval pack (equal to its palette optimum). Partition all nonextreme indices into consecutive cores of length k0−2, with a short remainder, and pad each core by its immediate neighbors as guards. Discard all packed requests involving either extreme site, a remainder site, the same core, or two cores within two steps of each other. This costs only O(nk0) requests; the two padded patterns for every retained distinct core pair are disjoint as sets of site labels. For a fixed retained pair of cores, the true packed windows are translates of sums of the corresponding padded pattern guard intervals. An upper/lower contact between any two consecutive packed windows there is equality of two sums of four distinct physical sites. Four-sum genericity means the four index sets coincide. Since the padded patterns have disjoint labels, the successor boundary pair in each individual pattern must be the corresponding predecessor boundary pair of the next request, i.e. both indices advance by one. Thus the retained packing per core pair is at most b_rob(U,V). Use the empirical mixture of padded patterns, with nonnegative kernel, obtaining
limsup P_gen(n)/n²≤[k0/(k0−2)]² D_{k0}.

Lower bound: any finite pattern mixture can be realized by many blocks in the corresponding proportions, separated by translations at suitably large Sidon centers D·2^a. Choose an optimal robust pack in each unordered block pair. Every local guard remains unchanged; all inter-block-pair packing regions are separated strictly by their differing translation sums. Now slightly perturb the *entire* finite stock, making it four-sum-generic. Every strict separation in the chosen pack stays strict by finite positive margins. Every structural contact remains equality because its two expressions use the same four labeled sites, independent of their values. The perturbation preserves the full point order. Fewer than k0 residual points can be appended outside the motif blocks for arbitrary n. This proves liminf P_gen(n)/n²≥D_{k0}.

Let k0→∞ to conclude existence of C_gen with (1−2/k0)² C_gen≤D_{k0}≤C_gen. Equal-weight finite mixtures of r0 patterns approximate D_{k0} with the same factor (1−1/r0) by independent sampling as in the preceding unrestricted block theorem. The resulting finite optimization is exactly computable by enumeration of compatible lists and rational linear feasibility: gaps are positive and all nonstructural consecutive separations must be strict; finitely many strict homogeneous inequalities can be scaled together to margin at least 1. Structural contacts need no inequality because they are literal identities. The same explicit convergence/approximation factors from the preceding padded-core law apply. Thus C_gen is a computable real, not just a limit existence statement.

The two previous rational 9-site motifs give b_rob(A,A)=9, b_rob(B,B)=9, b_rob(A,B)=b_rob(B,A)=13: the exact earliest-ending packs used there have respectively 4,3,4,4 touching consecutive endpoints, each of them structural diagonal advancement. Hence the same mixture proves C_gen≥11/162. The inequality C_gen≤C is immediate by restricting stocks; the latest diagonal-run square bound gives C≤3/25.

## 3. Universal upper and the distant sentinel embedding of any generic parabolic stock

The parabolic model can equivalently be written in terms of all four-set homogeneous guard lines u+S_I v=0 with v>0. For any parabolic-compatible finite family choose fixed z in its common open pair windows and put u=−zv. Every required homogeneous guard has a strict nonzero linear margin in v. In any finite jet model, the constants H_I=d h_k(T_I) are fixed finite numbers, so letting v→+∞ preserves all those required signs. The same is true in the homogeneous full-plane model trivially. Both prescribed domains include these positive v. Therefore every parabolic-compatible request family is compatible in the corresponding jet model, and any parabolic palette covers at least the same requests. This proves the upper J(n)≤P_gen(n).

Suppose first d>0, with any k≥2. Fix any four-sum-generic original n-stock X. Add a left sentinel L strictly below the minimum, held fixed, and a far right sentinel R→+∞. For any original nonadjacent request with endpoints p<q and an original interior point h, use the true negative guard with outsider L and the true positive guard with outsider R. Their four-set sums differ by R−L. Joint feasibility implies
v > [d h_k(p,q,h,R)−d h_k(p,q,h,L)]/(R−L).
The numerator has leading term d R^k; hence this lower bound tends to +∞ uniformly over all finitely many original nonadjacent requests. The same argument works for d<0 and even k by using a far left sentinel L→−∞ and a fixed right sentinel R: now d h_k(...,L) has leading term d L^k negative, giving again v→+∞.

Choose a sufficiently distant sentinel, so any one metric serving at least one of the original nonadjacent requests has v larger than a prescribed threshold. For z=−u/v, every original finite parabolic window bound differs from the corresponding required true jet bound by at most |H_I|/v. The H_I for four-sets of original sites are fixed. Consequently all pairs of original requests whose parabolic windows are strictly separated remain incompatible, by choosing the uniform threshold larger than the ratio of these finite constants to the minimum positive gap. If two open parabolic windows merely touch, their original four-sum-genericity forces structural interleaving diagonals of the same four-set, which require exactly opposite strict sides of that line and cannot be served jointly at any new parameter. Adjacent and extreme original requests have whole-line windows, harmless.

Thus any jet-metric family on the enlarged stock, restricted to original requests, is pairwise compatible in the original parabolic interval model. By finite one-dimensional Helly it has one common original parabolic metric. A family containing only originally whole-line requests is also automatically compatible. Therefore from any palette covering the enlarged stock, one can obtain a parabolic palette of no larger size covering all original requests. The enlarged optimum is at least the original optimum.

Finally perturb the enlarged stock slightly to ensure the full finite-jet genericity. The original four-sum-genericity and original parabolic hypergraph are locally stable: strict window separations/overlaps stay strict and structural contacts persist; finite Helly handles all families. The sentinel strict margin requirements also persist. Thus the lower J(n+2)≥P_gen(n) holds in these sign cases for the exact generic jet class, not just an abstract nongeneric arrangement. This proof excludes arbitrary unbounded/unusual metric choices via its mandatory sentinel guards.

For the exact-conic homogeneous full-plane model, add just two fixed exterior guard sites, one on either side. Every original nonadjacent request now has both types of outside/inside crossing guards. With v<0 its two required z interval bounds would be reversed and incompatible (the lower finite endpoint is strictly less than its upper finite endpoint); with v=0 both strict signs of u are required. Hence every metric serving such a request has v>0. Restriction to original requests is parabolically compatible, proving (1) there too. The homogeneous halfplane is itself exactly parabolic.

## 4. Exact secondary zoom law within jet models

Let h_k have four arguments and k≥2. For fixed t0≠0 and T=t0+δ X with a fixed generic ordered X and δ>0, its translation expansion is
h_k(t0+δ x_1,...,t0+δ x_4)
= Σ_{j=0}^k binom(k+3,k−j) t0^{k−j} δ^j h_j(X_I).
This follows by factoring (1−t0 z)^−4 out of the complete homogeneous generating function and collecting each geometric-series coefficient.

Set
H0=d binom(k+3,k)t0^k,
v0=d binom(k+3,k−1)t0^{k−1},
d2=d binom(k+3,k−2)t0^{k−2}≠0.
Since S_T=4t0+δ S_X, change parameters to
ũ=(u+4t0 v−H0)/δ²,    ṽ=(v−v0)/δ.
Then after positive scaling the exact guard lines on T are
ũ+S_X ṽ=d2 h_2(X_I)+O(δ),
where the error is a fixed finite family of constants, not slope-dependent. All distinct slopes and complete arrangement orientations converge to the h_2 model of X. The exact structural five-set triple concurrences persist (using the generating-function identity for the translated four-sets), while all nonstructural determinant signs are stable by h_2 genericity. Thus the full plane line-side system has exactly the same feasible families as the h_2 model for all sufficiently small δ, by the same planar Helly proof as the finite osculating-jet theorem. Moreover T is fully h_k-generic at sufficiently small δ: nonstructural triples converge after invertible row-column rescaling to the nonzero h_2 values; H_T differences are dominated by δv0 S_X differences (since v0≠0); four-sum distinctness is invariant under the affine parameter scaling.

If the original model allows the full plane, the transformed chart has no domain restriction, giving the exact full h_2 model. If the original model has v>0, its transformed domain is ṽ>−v0/δ.
- When v0>0, this exhausts every finite h_2 witness, so the same exact full-plane h_2 family system is obtained. Necessity uses full-plane arrangement stability, sufficiency uses fixed witnesses.
- When v0<0, the entire allowed chart lies in ṽ>−v0/δ→+∞. The pairwise intersections of the transformed finite guard lines remain bounded in ṽ since their slopes are fixed distinct and all constants bounded. For small δ the allowed domain therefore lies strictly to the right of all line intersections. In this region the order of all line heights in ũ is determined solely by the reverse slope order. Feasibility of any side family equals feasibility in the homogeneous positive-ṽ model, which is exactly the original parabolic interval system for X. This holds over the *entire* transformed domain, including unbounded coordinates, not just a selected representative scale.

So every full-plane h_k model contains the entire h_2 family system as a secondary blowup stock at any t0≠0. For halfplane h_k, its secondary type is full h_2 or parabolic depending on the sign of v0. This is an exact finite-family zoom theorem under stated genericity.

If k is even, one can choose t0 sign opposite d to get v0<0. If k is odd and d<0, any nonzero t0 has v0<0. Thus in all these halfplane cases any parabolic generic stock X can be reproduced on a same-size jet stock, after a dense generic h_2 refinement preserving the original parabolic family. This proves same-n equality J(n)=P_gen(n) in the listed cases.

The only sign case not directly handled by sentinel in §3 is d<0 and odd k. For the full-plane model choose t0<0, which makes d2>0 because k−2 is odd. That model reproduces the full h_2 model on any h_2-generic stock X. Apply the positive-d2 sentinel construction to a given original parabolic stock, then this secondary zoom; the same n+2 enlarged stock size proves J(n+2)≥P_gen(n). For the halfplane model the negative v0 case above is stronger. This finishes all finite models in (1).

## 5. Direct separated-triple lower without secondary zoom (independent physical construction)

Although dominated numerically by the common worst coefficient, it is illuminating to have a direct mechanism proving quadratic cost in every finite jet sign/domain. For any fixed M, take M triples of parameter sites centered at c_i=R^i>0, each with offsets (−δ,0,+δ). The requested pair connects the middle sites of each unordered pair of triples. As δ→0 for fixed centers p<q, the two opposite strict cross-guards (left outsider/right interior, right outsider/left interior) converge to the condition
u+2(p+q)v=d h_k(p,p,q,q).
The two same-triple guards converge to v at least
V_min(p,q)=max[d h_{k−1}(p,p,p,q,q), d h_{k−1}(p,p,q,q,q)].
Indeed the left and right neighboring four-set multiplicities are (3p,1q) and (1p,3q), with S differing by q−p and the respective H secants exactly the displayed complete homogeneous polynomials, by the replacement identity used previously.

A line serving two different triple-pair targets would have to pass through both distinct (S,H) centers, and its slope would be their secant, at least both V_min values. It cannot escape to infinity as δ→0: if (u,v) diverges, normalize by its Euclidean norm; the two pairs' opposite cross guards force the resulting nonzero limiting direction to satisfy u_0+S_1 v_0=u_0+S_2 v_0=0 with distinct S_1,S_2, impossible.

Choose R sufficiently large. For pairs with the same larger center q but smaller centers p<p', the H-versus-S secant is the average of d h_{k−1}(t,t,t,q,q) over t∈[p,p'], because differentiating h_k(t,t,q,q) yields twice this expression and S changes at speed 2. For d>0 this average is strictly below d h_{k−1}(p',p',q,q,q)=V_min(p',q), using 0<p'<q. For d<0 the average is strictly below d h_{k−1}(p,p,p,q,q)=V_min(p,q), since the underlying positive polynomial is strictly increasing in p. These arguments use k−1≥1.

For pairs with different largest center, let q' be the larger of those largest centers. As R→∞, all three other center values divided by q' tend to zero. The secant divided by (q')^(k−1) tends to d(k+1)/2, since h_k(0,0,1,1)=k+1 and the S difference divided by q' tends to 2. For d>0, the V_min of the pair with q', in the same normalization, tends to d h_{k−1}(0,0,1,1,1)=d k(k+1)/2, strictly larger. For d<0, the V_min of the smaller pair has normalized limit zero, again strictly larger than the negative secant. For finitely many pairs choose one R so all these strict obstructions hold, with distinct pair sums as well. By the bounded/unbounded argument, all pairwise incompatibilities persist for sufficiently small δ. Small generic perturbation preserves them (same finite strict contradiction argument, or full exact halfplane inequalities). The model-to-curve theorem transfers all these mutually incompatible requests to genuine physical stocks at another sufficiently small scale. Thus n=3M requires at least binom(M,2) distinct metrics, even allowing the full plane for either sign. This direct construction is separate from the optimal common-coefficient argument and makes the geometric mechanism explicit.

## 6. Exact controls

The independent standard-library replay includes:
- four superseparated triple banks through n=15, covering finite jets r=5,6,7,8, both signs/curvatures, with 29 individually verified actual pair supports and 108 pair-pair impossibilities by exact eliminated strict v bounds in both jet model and actual SPD affine chart (indeed infeasible in full plane);
- three distant-sentinel rational mixed motif banks through n=37, totaling 96 packed requests, 2,540 strict-gap exclusions and 31 structural crossing exclusions, using actual full-stock guard coefficients;
- two additional arbitrary generic original stocks n=6,7 plus exterior sentinels, checking **every** originally incompatible request pair (60 strict-gap plus 16 structural crossing cases);
- four secondary zoom banks, comparing all relevant structural/nonstructural triple determinants (14,000 comparisons); two full-h2 cases replay 590 topes / 18,950 actual line signs, two v0<0 halfplane cases verify every pair intersection lies strictly below the entire allowed chart threshold, proving the predicted parabolic order there.
These controls rely on direct integer/rational arithmetic throughout. The analytic proof covers all fixed generic stocks as stated.

Dependencies: earlier noncompact finite-block variational, circle universality, diagonal-run square upper, local equiaffine phase theorem and full finite osculating jet theorem. The newly universal C_gen is kept distinct from C. No assertion of novelty relative to external literature or unrestricted global curve extremal coefficient is made.

## Separate ambitious conjecture (not used in any proof)

**Affine worst-palette universality conjecture.** For every nondegenerate real-analytic strictly convex closed oval Γ, the maximum over all n distinct points on Γ of the minimum common-SPD pair palette size has the same quadratic leading constant C as the circle (with arbitrary nongeneric stocks included). Moreover this common constant is stable under passage to generic stocks, i.e. C_gen=C. In contrast to typical random-stock exponents, the deterministic extreme would retain no global affine curvature information. This is far stronger than the proved microscopic generic classification: it concerns globally separated arcs, arbitrary stock-dependent scales, and accidental additive resonances. No argument here establishes any of those three missing bridges. Its significance is an invariant linking local jet-sensitive triangulation fans to a universal extremal covering law, despite the known order-sensitive compatibility differences.
