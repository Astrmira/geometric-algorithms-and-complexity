# A5 — complete multipartite same-radius coverage: sharp margins, dimension rigidity, and a sharp unbalanced phase

## 1. Model and exact margin

Use the actual shared-site Euclidean single-source model at source zero with every non-source site a unit vector. Site u covers distinct target v exactly when u dot v>1/2. A complete r-partite desired association on disjoint parts G_i of sizes m_i>=2 requires no within-part coverage, and all cross-part pairs to cover in both directions. We impose a symmetric angular slack gamma>=0:

u dot v <= s=1/2−gamma for distinct u,v in the same part,
u dot v >= c=1/2+gamma for every cross-part pair.

Positive gamma gives strict actual geometric coverage/noncoverage. The weak gamma=0 limiting inequalities are also useful upper bounds for strict coverage. All site vectors are actual shared candidates and targets, not separate row/column embeddings. Dimension is ordinary Euclidean ambient dimension.

For each part set A_i=s+(1−s)/m_i = 1−(1−1/m_i)c. Then the maximum possible slack over all dimensions is characterized exactly by

c² <= A_{(1)} A_{(2)},

where (1),(2) are the largest and second-largest part sizes (smallest A_i); all sizes >=2. Writing M=m_(1), J=m_(2), a=1−1/M, b=1−1/J, the maximal c is

c* = 2/[ a+b+sqrt((a−b)²+4) ], gamma*=c*−1/2.            (1)

It is attainable in real dimension 1+sum_i(m_i−1). For balanced parts m_i=m>=2, this simplifies to

gamma* = 1/(4m−2),  c* = m/(2m−1),

and the MINIMUM dimension at maximal slack is exactly 1+r(m−1). Thus the dimension statement is sharp for balanced complete multipartite shared-site relations, not a generic all-relations assertion.

Proof. With mean mu_i=M_i^{-1} sum_{u in G_i} u, summing within-part tests gives ||mu_i||²<=A_i. Cross summation gives mu_i dot mu_j>=c. Cauchy therefore requires c²<=A_i A_j for every pair, and the smallest product is the one stated. The unique positive root of (1−ab)c²+(a+b)c−1=0 is (1). Conversely choose one common unit axis e and mutually orthogonal subspaces perpendicular to it of dimensions m_i−1. In the i-th subspace place unit vertices w_{ij} of the regular simplex with pair dot −1/(m_i−1). Put

u_{ij}=sqrt(A_i)e+sqrt(1−A_i) w_{ij}.

They are distinct unit vectors. Within-part dot is exactly s, and cross-part dot equals sqrt(A_i A_j)>=c. This proves attainability. All square roots are real and residuals nonzero in the stated size/margin range.

At balanced maximal slack A_i=c for every i. All inequalities in the mean Cauchy bounds must be equalities, so every mean is the same vector of squared norm c, each within-part dot exactly s (from equality of the finite sum), and each cross-part dot exactly c. Subtracting the common mean makes each part a regular simplex contrast system spanning m−1 dimensions orthogonal to the mean. Cross contrast inner products are zero, because cross original dots and squared common mean both equal c. Hence the r contrast spaces are mutually orthogonal and dimension >=1+r(m−1), matching the construction. Equivalently the exact Gram matrix has eigenvalue 1−s on the r(m−1)-dimensional within-part contrast space, eigenvalue N c on the all-ones direction (N=rm), and r−1 zero eigenvalues on the remaining group-constant contrasts.

We require all sizes >=2 in the general formula to avoid the separate distinct-site issue when several singleton groups at equality have identical saturated means. We make no claim of minimum dimension at the unequal-size maximal margin here.

## 2. Quantitative dimension rigidity near balanced maximum

Fix r,m>=2, N=rm, and let gamma=(1−epsilon) gamma* where 0<=epsilon<=1. Every realization (even with strictly weaker comparison slack inequalities at gamma=0) has ambient dimension d satisfying

d >= r(m−1) /
     [1 + (m/(m−1))(r+1+4/(m+1)) epsilon].                 (2)

For a fixed number of parts r and epsilon tending to zero, this forces asymptotically the same linear contrast dimension as the maximal-slack embedding. Also for

epsilon <= 1/[16 r m (r+3)],                               (3)

the exact minimum dimension remains 1+r(m−1). This is a nontrivial finite near-extremal plateau, not merely an equality-case rank computation.

Proof. All group means have squared norm <=A=s+(1−s)/m; every cross mean inner product >=c. Their Cauchy lower also gives ||mu_i||²>=c²/A>=A−2delta, where

delta=A−c=epsilon/(2m).

Indeed c=A−delta and c²/A=A−2delta+delta²/A. Within each group, the sum over ordered distinct pairs of the deficit s−u dot v equals m²(A−||mu_i||²)<=2m²delta. For each ordered pair of different groups the sum of excess u dot v−c is m²(mu_i dot mu_j−c)<=m²delta.

We also need a pointwise bound on within-part deficit. For a different part's mean direction e_j=mu_j/||mu_j||, every vector u in the first part obeys u dot e_j>=c/||mu_j||>=c/sqrt A. Two such unit vectors have mutual dot >=2c²/A−1 by decomposing into parallel and perpendicular components (or the triangle inequality on their spherical angles). Throughout gamma>=0, c²/A>=m/[2(m+1)], so this lower bound is >=−1/(m+1). Thus the within-part deficit is at most 1/2+1/(m+1); the cross-part excess is at most 1−c<=1/2.

Let G be the actual Gram matrix (positive semidefinite), B_gamma the formal block matrix with diagonal one, within off-diagonal s and cross c, and E=G−B_gamma. Squaring each signed slack using its pointwise maximum and summing the absolute slacks above yields

||E||_F²
 <= (1/2+1/(m+1))·2r m² delta
    + (1/2)·r(r−1)m² delta
 = r m² delta[(r+1)/2+2/(m+1)].                           (4)

Let P be orthogonal projection onto the direct sum of the within-group sum-zero contrast subspaces, dimension D=r(m−1), and lambda=1−s>=1/2. Then P B_gamma P=lambda P. Put H=P G P positive semidefinite and T=trace(H). The group contribution to this trace is m−m||mu_i||²>=m(1−A)=(m−1)lambda, so T>=D lambda. Writing e=trace(P E P), use

||H||_F²
 =lambda²D+2lambda e+||P E P||_F²
 <= T²/D+||E||_F²,

since T=lambda D+e and the omitted e²/D is nonnegative. By Cauchy on the nonzero eigenvalues of H, rank H>=T²/||H||_F²; rank H<=rank G<=d. Hence

d >= D/[1+||E||_F²/(D lambda²)].

Substitute (4), delta=epsilon/(2m), lambda>=1/2, obtaining (2). This uses no upper bound on the rank of the actual realization other than its ambient dimension.

For the exact plateau, let G* be the canonical balanced Gram at gamma*. Its positive eigenvalues on a (D+1)-space are at least lambda*=1−s*>=1/2. Equation (4) implies

||E||_2 <= ||E||_F <= sqrt( r m epsilon[(r+1)/4+1/(m+1)] )
 <= sqrt(r m epsilon(r+3)/4).

Also ||B_gamma−G*||_2 <= (N−1)|gamma*−gamma| <= r epsilon/3 for m>=2, by the symmetric absolute-row-sum bound. Under (3), their sum is at most 1/8+1/[48m(r+3)]<1/2. Thus the actual G is strictly positive on the (D+1)-dimensional positive eigenspace of G*, by quadratic-form comparison, and has rank at least D+1. The canonical maximal-slack construction realizes every weaker margin in D+1 dimensions. This proves exact minimum dimension throughout (3). The displayed plateau width and the bound (2) are sufficient bounds, not claims of the optimal rigidity interval.

At gamma=0, (2) in particular yields for two equal parts a dimension lower asymptotic to m/2; we do not claim this is sharp at zero slack.

## 3. Elementary nonpositive and strictly negative code lemma

We will use two standard finite-dimensional facts, with elementary proofs. For nonzero unit vectors in R^p with all distinct-pair dot products <=0, their number n is at most 2p. If the graph linking pairs with strictly negative dot is connected, then n<=p+1 (in particular if all pairs strictly negative).

Let H be their Gram, positive semidefinite with positive diagonal and nonpositive off-diagonal. On a connected negative-edge component, if a nonzero z is in its kernel, replacing by |z| cannot increase the quadratic form. Positive semidefiniteness forces the resulting form to be zero, hence |z| is a nonnegative kernel vector. It is actually strictly positive: if a coordinate is zero with a positive negative-edge neighbor, the corresponding row of H|z| would be strictly negative, a contradiction; connectivity propagates. Consequently every nonzero kernel vector on a connected component must have all coordinates nonzero, and a nullspace of dimension two would have a nonzero linear combination vanishing in one specified coordinate. This is impossible. Thus each connected component of size k>=2 has rank >=k−1>=k/2. A singleton has rank one. Different components are orthogonal, so total rank >=n/2. A connected whole configuration has rank >=n−1. The two asserted bounds follow, and the first is attained by subsets of the orthoplex ±standard basis.

## 4. Sharp intermediate-margin dimension phase for unbalanced bipartite graphs

Now take exactly two parts U,V of sizes m,n>=2. Let m<=n. Define a distinguished intermediate slack

gamma_o(m)=sqrt(m²+1/4)−m,                                  (5)

the positive root gamma²+2m gamma−1/4=0. It is smaller than the unconstrained maximal slack (1) for finite n. Put A=s+(1−s)/m as before for U. Identity (5) says exactly c²=A s, with s>0.

The following holds:
- At any gamma>gamma_o(m), every realization in R^d has d>=n.
- At gamma=gamma_o(m), every realization either has d>=n, or has d>=m+ceil(n/2).
- There is an exact realization at gamma_o(m) in dimension m+ceil(n/2), by a regular simplex for U and an orthoplex residual code for V.
Consequently whenever n>=2m, the MINIMUM dimension at gamma_o(m) is exactly m+ceil(n/2). For every integer d with m+ceil(n/2)<=d<n, the MAXIMUM possible margin is exactly gamma_o(m). This range is nonempty for n>=2m+2, and increasing gamma by any positive amount forces dimension to jump to at least n. This is a sharp phase statement for actual symmetric complete bipartite shared-site associations, not only independent candidate/target row embeddings.

Proof. The U mean mu is nonzero since all cross inner products are >=c>0, and ||mu||²<=A. Use unit e=mu/||mu||. Every v in V satisfies v dot e=a_v>=c/||mu||>=c/sqrt A. Its normalized residual is

w_v = (v−a_v e)/sqrt(1−a_v²)  in dimension d−1.

These residuals are well-defined when V has at least two sites: if some v=e then every other v' has dot with it >=c/sqrt A, larger than s whenever c²>=A s (and s between 0 and 1 here), violating its within-part bound. If s<=0 at a larger gamma the same conclusion follows from positivity; if c/sqrt A>1 no feasible realization exists anyway.

For two residuals,

w_v dot w_{v'} <= (s−a_v a_{v'}) / sqrt[(1−a_v²)(1−a_{v'}²)].

Now c²−A s = (gamma²+2m gamma−1/4)/m. Above gamma_o it is positive, making all residual dot products STRICTLY negative, so Section 3 gives n<=(d−1)+1=d.

At gamma_o, all a_v>=sqrt s, hence all residual dots nonpositive. If any a_v>sqrt s, its residual has strictly negative product with every other residual, making the negative-edge graph connected. By Section 3 this again forces n<=d. Therefore when n>d EVERY projection equals sqrt s. Then v dot mu=||mu||sqrt s<=sqrt A sqrt s=c, whereas the cross average is >=c. Equality forces ||mu||²=A, every within-U distinct dot exactly s, and every cross dot exactly c for each v. Thus U's centered regular-simplex contrasts span m−1 dimensions perpendicular to e. Every V residual is orthogonal to all those contrasts (subtract the common U mean in its cross products) and to e, so it lies in dimension d−m. The residuals remain pairwise nonpositive, hence n<=2(d−m) by Section 3. The exact lower statement follows.

For attainment, choose one axis e. U has center sqrt A e, and unit regular-simplex residuals w_i in an (m−1)-dimensional subspace, scaled by sqrt(1−A). V has center sqrt s e and choose any n vectors from the orthoplex in a disjoint ceil(n/2)-dimensional subspace, scaled by sqrt(1−s). Every within-U dot equals s, every within-V dot <=s, cross dot equals sqrt(A s)=c. All are distinct unit sites, total dimension 1+(m−1)+ceil(n/2)=m+ceil(n/2). If n>=2m then this is <=n, so both alternatives in the lower bound imply optimality of this dimension. If m+ceil(n/2)<=d<n, this embedding fits and the first bullet excludes any larger gamma, giving the stated exact margin. For n=2m or 2m+1 the strict d<n range is empty; no false jump assertion is made there.

For comparison, an exact maximum margin of two unequal groups over all dimensions is still (1), which is strictly larger than gamma_o since at gamma_o one has A_n=s+(1−s)/n>s. Thus there is an actual geometric margin/dimension tradeoff, not merely an upper bound vacuous against unconstrained maximum.

## 5. Optional necessary bound from spherical code projection below the phase

At zero slack, for any bipartite instance with m U sites and n>=2 V sites, the same residual projection bound gives

w_v dot w_{v'} <= 1/(m+2),

because a_v>=sqrt[m/(2(m+1))]>=1/2 and (1/2−a a')/sqrt[(1−a²)(1−a'²)] is nonincreasing in either argument in this range (derivative sign is a/2−a'<=0); evaluate at the common lower bound. Thus V yields an ordinary unit spherical code in dimension d−1 with pair dot <=1/(m+2). For a simple explicit numerical consequence, if p=d−1<m+2, use the polynomial (t+1)(t−rho) with rho=1/(m+2), nonpositive on all off-diagonal t in [−1,rho]. The sums of squared inner products and of inner products of n unit vectors satisfy sum t²>=n²/p (trace-rank Cauchy) and sum t>=0. Therefore n²(1/p−rho)<=n*2(1−rho), so

n <= 2(d−1)(m+1)/(m+3−d).

This auxiliary bound is valid in its given range and not asserted sharp. It also explains the code constraint for general m at weak margin.

## 6. Exact controls and rational realization qualifications

The replay certifies 12 canonical balanced Gram matrices at maximal rational margin, r=2,3,4 and m=2,3,5,8, with exact rational Gaussian rank and 2,796 eigenvector/eigenvalue checks. It verifies 15 near-max rational unit-vector banks using rational stereographic coordinates (all exact unit norms, all 1,434 pair comparisons, exact coordinate rank, exact finite slack sums, trace and Frobenius inequality (4), rank lower (2)); three of these are in the exact near-max rigidity window (3). Six unequal-size banks use 100 exact rational bisections bracketing the algebraic root (1), squared product checks and rational unit realizations at slightly reduced margin, with 380 exact pair checks. Five supplementary lower-margin simplex/orthoplex rational constructions certify 914 strict pair comparisons in dimension m+ceil(n/2).

The sharp intermediate phase is independently verified in six exact algebraic Gram banks m,n=(2,4),(2,7),(3,9),(4,11),(5,16),(8,19). The exact quadratic field is represented by a+b gamma_o with relation gamma_o²+2m gamma_o=1/4; elementary conjugation gives exact division, and comparison reduces to rational sign/squaring using gamma_o=sqrt(m²+1/4)−m. Full exact algebraic row reduction verifies rank m+ceil(n/2), residual orthoplex rank ceil(n/2), 783 all-pair margin tests, and strict distinctness. This is not a merely floating eigenvalue check. The canonical constructions have direct real factors as proved. In the rational near-margin controls floating calculations propose a stereographic coordinate vector, but exact rational normalization, rank and every claimed comparison are independently checked. Rational unit vectors are dense on each sphere (via stereographic rational parametrization), so for any strictly smaller margin the real constructions may be approximated by rational unit sites preserving the comparisons. At the exact intermediate algebraic threshold the claim is real attainability (with explicitly algebraic coordinates), not uniformly rational attainability at equality.

Files: A5-multipartite-unit-margin-dimension-phase-replay.js; compact data metadata object and near-bank arrays under -data-meta.json, -data-1.json, -data-2.json, -data-3.json. Replace the metadata's nearBanks count by concatenated arrays to reproduce Node JSON. The work is a specified truthful shared-site geometric incidence dimension result, no complexity-class algorithm or universal graph-dimension claim.
