# A4/A5 — sharp fractional price of the finite guard-class architecture

This result follows the exact physical spherical-guard transfer, but studies a different optimization: among all such guard-class incidence families with n original candidates and q guard classes, determine the minimum possible fractional price compatible with a true integer minimum of q+1. It is not a lower bound for arbitrary A4 navigation instances outside this architecture, nor a new unrestricted dimension extremum.

## 1. Exact architecture and the cap-class characterization

A shared-site stock consists of n distinct U sites and auxiliary T sites partitioned into q≥2 nonempty classes. Assume:
- Each U candidate serves every U target (including itself).
- No T candidate serves any U target or any T target of a different class.
- In each T class j there is an actual candidate t_j serving every T target of that class.
- Each T target represents some cap C⊂U: its U-serving candidates are exactly U\C. The cap is proper. No additional abstract candidate inhibition is imposed.

These are exact geometric relations in the preceding guard construction, with arbitrary oriented input halfspaces and guard vectors satisfying strict >60-degree angular separation. The following proof only uses the actual relations and therefore applies to any ordinary geometric stock possessing this structure. Assume n≥q+1, which is necessary for the integral minimum q+1 if all caps are proper.

For a nonempty U subset A of size m≤q, define B(A) to be the T classes with at least one actual target missed by every member of A, i.e. some class cap contains all of A.

**Integral exactness criterion:**

    K_phys=q+1   iff   |B(A)|≥q−m+1 for every nonempty A⊂U, |A|=m≤q.       (1)

One U plus all q class dominators always covers all targets. If |B(A)|≤q−m, select A plus the corresponding class dominators: classes outside B(A) are served by A, classes inside by their dominator, and U by A, producing a cover of size≤q. Conversely any selection of ≤q actual sites with no U misses all U. If it contains m≥1 U, at most q−m T classes are used, so (1) supplies an absent bad class and a real T target missed by all selected candidates. This proves equivalence. In particular it is the class coverage count for every subset size, not solely every pair.

## 2. Sharp uniform finite price lower bound

Write x_p≥0 for arbitrary feasible fractional weights on U, s=Σ x_p, and y_j for total fractional weight on all T candidates in class j. Every U row receives exactly s, so s≥1. Each T class can if desired move all its weight onto its actual dominator t_j, increasing coverage and preserving cost. Thus for a fixed cap family the exact fractional LP can be written without the other T columns as

    min_{x≥0, s≥1} s + Σ_j max(0, max_{C in class j}(1−Σ_{p∉C} x_p)).     (2)

We now use only the integral minimum q+1. For each m≤q choose the m heaviest U labels A (ties arbitrary). Their total fractional mass is at least m s/n, even if other weights vanish. By (1), at least q−m+1 classes contain a cap C⊃A. For every such class at least one target has U-covered weight at most s(1−m/n), and no T outside its class serves it. Its fractional constraint implies

    y_j ≥ [1−s(1−m/n)]_+.

Ordering weights y_(1)≤...≤y_(q), this is equivalent to

    y_(m) ≥ [1−s(1−m/n)]_+,          m=1,...,q.

It follows for every feasible fractional solution that

    W_phys ≥ min_{s≥1} {s+Σ_{m=1}^q [1−s(1−m/n)]_+}.                      (3)

The convex piecewise-linear objective is eventually s, so a minimum is attained at s=1 or some breakpoint n/(n−j), j=1,...,q. At s=n/(n−j), exactly the m>j terms are positive, equal to (m−j)/(n−j). Therefore the exact lower bound in (3) is

    F(n,q) = min_{0≤j≤q} [n+(q−j)(q−j+1)/2]/(n−j).                       (4)

This is a finite fractional lower bound with no assumptions about input halfspace orientations, sizes of cap banks, or actual weights.

**Sharp physical construction.** Make n affinely independent abstract U labels (e.g. a simplex in R^(n−1)). For class j=1,...,q, include exactly all j-element subsets of those labels as caps. Every such trace is a strict affine halfspace: assign affine score zero at its j labels and one at all others, and use threshold 1/2. For every U subset A of size m≤q, classes j≥m have caps containing it and classes j<m do not, so (1) holds with equality for every subset. Use the preceding spherical guard construction, but assign each cap only to its designated class, rather than making a copy in every class. The exact comparison properties still hold: homogeneous affine lifting controls all U→T relations, the orthogonal guard code prevents cross-class serving and T→U serving, and a shortest T dominates each class. This is a genuine same-site stock in R^(n+s), with s=O(log q) rational unit guard directions. If q≤n−2, one dimension can also be saved: use n labels in R^(n−1) consisting of the n−1 outer projected-simplex vertices at height zero and a point at their projected barycenter of height −1. Every j-subset for j≤q is a strict downward trace: if the center is included, assign the affine plane value +1 at each selected outer label and −1/4 at other outer labels; its center value exceeds −1. If the center is excluded, assign value +1 at selected outer labels and −2(n−1) at excluded outer labels; at least one excluded outer label exists, and the center plane value is below −1. Thus base dimension n−1 suffices the downward lifted form, plus s guard dims. There is no claim that this dimension is globally minimal.

For any s≥1, give every U weight s/n and class dominator t_j weight [1−s(1−j/n)]_+. It covers all U (total s) and every target of cap size exactly j. Hence the fractional objective is precisely the expression minimized in (3). Choose an optimal breakpoint and obtain **W_phys=F(n,q)**. All coordinates and certificates can be rational, and all necessary comparison signs have strict slack.

Thus (4) is the exact minimum fractional price over **every** n-U,q-class architecture with K=q+1. It is attained by actual Euclidean shared-site geometry, not solely a formal incidence matrix. The output count of this particular bank can grow as Σ_{j≤q} binom(n,j); no compact-size or complexity promise is made.

For interpretation let ℓ=n−q and h=q−j. The formula becomes min_{0≤h≤q}(n+h(h+1)/2)/(ℓ+h). The continuous minimizer is h=−ℓ+sqrt(ℓ²−ℓ+2n), clipped to [0,q]; the integer optimum is one of the adjacent integers or endpoints. For fixed ℓ and n→∞ this gives F=√(2n)+O_ℓ(1), hence gap (q+1)/F∼√(n/2) in this architecture. For n>2q−1, derivative jumps show optimum j=q−1: on the preceding interval with two active terms the derivative is −1+(2q−1)/n<0, and with one active term q/n>0. In that regime F=(n+1)/(n−q+1). In particular F(n,2)=1+2/(n−1) for all n≥3 (n=3 the flat boundary gives 2).

## 3. Exact relation to the abstract LP and asymmetric price envelope

Forget guard classes for the moment and consider the abstract U-only complement cover on all its cap rows. Let its finite unit LP optimum be W_0≥1. Formula (2) is exact for the given actual grouped stock. It gives the general upper

    W_phys ≤ min{W_0,1+q(1−1/W_0)}                                     (5)

by either retaining an optimal abstract primal x or normalizing it to total one and adding 1−1/W_0 on every class dominator. The spherical-guard replicated construction was proved to attain (5) exactly for all W_0.

There is also an architecture-independent lower for any actual shared-site realization retaining the U→T relations and T→U noncoverage (even without class domination):

    W_phys ≥ 2−1/W_0.                                                   (6)

Indeed take an optimal abstract dual y_C and assign the corresponding T target rows normalized dual weights ν_C=y_C/W_0 of total one. Give one U target dual weight 1−1/W_0. Every U candidate has T-column load ≤1/W_0 and U load ≤1−1/W_0; every T candidate misses U and thus has load at most one from all T rows. Weak duality gives (6). Multiple indexed copies represented by one identical actual target row can have their dual masses added.

For W_0>1, **exact abstract price preservation** W_phys=W_0 in the class architecture holds iff there exists an optimal abstract dual with each class's dual-row mass at most one. Sufficiency: that dual, with zero mass on U rows, is physically feasible because T serves only its own class. Necessity: take an optimal physical dual at value W_0 and the original optimal U-only feasible physical primal at cost W_0. Each U row is covered by W_0>1, so all dual weights on U targets vanish by complementary slackness. The physical dual restricted to T rows then is an optimal abstract dual, and the class dominator's column constraint bounds each class's total dual weight by one. This is a sharp criterion, not a heuristic median judgment.

When q=2, an explicit two-budget fractional upper in (2) is useful for geometric slope splitting. If normalized μ on U gives maximum included cap masses b_-≤b_+ in the two respective classes, with b_-+b_+<1, choose s=1/(1−b_-), y_-=0, y_+=(b_+−b_-)/(1−b_-). This gives W_phys≤1+b_+/(1−b_-) rather than 1/(1−b_+). The cap rows must still satisfy the all-pair and both-sign probe condition (1); this algebra is not a claim such favorable geometry exists in dimension three.

Lower (6) is **asymptotically sharp across arbitrary geometric input dimensions** for q=2. Take n affinely independent labels, give one guard class all k-subset caps and the other class all singleton caps, 2≤k≤n−1. These are true halfspace traces on the simplex, with a two-direction orthogonal guard code in the actual stock. Condition (1) proves K=3. The U-only abstract price is W_0=n/(n−k) by symmetry (uniform primal and uniform dual on the k-caps). For any s the largest k-label mass is at least k s/n and the largest singleton at least s/n. Uniform U weights attain both, so the physical LP is exactly min_{s≥1} s+[1−s(1−1/n)]_++[1−s(1−k/n)]_+. Its minimum is 1+k/(n−1): if k=n−1 the initial slope is zero and the value is 2; otherwise the objective decreases until s=n/(n−1) then increases. Along n→∞ with k/n→β∈(0,1), W_0→1/(1−β) and W_phys→1+β=2−1/W_0 in the limiting sense. This shows no stronger universal lower than (6) can depend only on W_0 over all such dimensions and class groupings. A same-dimension A4 improvement still requires an actual favorable downward cap slope split, which is not established by this construction.

## 4. Controls and scope

The accompanying standard-library verifier uses actual rational halfspace/simplex and downward stocks, then builds the exact physical guard sites with only the designated cap class. All required ordered comparisons, explicit (q+1)-site cover, cap/class witness for every U subset, and brute small r-site failures are checked. It also constructs a direct equality-certifying physical dual for (4), using uniform row masses by class determined by complementary slackness (details in the verifier). The abstract LP criterion (5)-(6) is independently validated using the all-k plus singleton asymmetric class banks. None of this asserts the finite-dimensional unrestricted A4 δ_down numerical optimum or any result about a frozen complexity subline.
