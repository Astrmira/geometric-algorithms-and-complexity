# General actual d-sector: exact conditional ETV extremal law, with physical sharp lower

This generalizes the d1 graded-bank theorem to all finite negative-cup budgets, and gives a symmetric explicit polynomial slack law. The upper is conditional on the stated ordinary ETV instance in general, not an unconditional resolution of Erdős–Szekeres.

Let P be any finite GP plane stock with distinct x,y, B edges of positive slope and C edges of negative slope. Assume ordinary Xcup≤a edges, rotated cup under (-y,x)≤b edges, C-only cup≤d edges, true convex size≤K. Let a,b≥d≥1 and c≥0 be integers, and set the natural budget

    K=a+b+1−d+c.

No ordinary Xcap bound is imposed in this theorem. The exact extremal candidate is

    L_d(a,b,c) = sum_{j=0}^{d} C(K−1,j)
                 +sum_{x=1}^{a−d} sum_{y=1}^{b−d}
                     C(x+y−2,x−1) C(K−x−y,d).          (1)

**Theorem.** The upper L_d follows from the single ETV instance forbidding convex K+1, cup a+2 and cap K+1 vertices (the last cap condition is automatic). Its sharp lower is attained by an explicit rational GP construction without assuming ETV upper. Thus it is the exact answer conditional on that ETV case. Under axis swap the corresponding ETV instance with b in place of a also suffices. Where min(a,b)≤2, the eligible values are d=1 or2 (d=1 if the minimum is one), and the result is unconditional by the elementary one-axis argument or Baek's 4-cup theorem. For d=1 formula (1) reduces to the previous linear slack law. At c=0 it is precisely the consecutive row

    sum_{j=a−d}^{a} C(K−1,j).                            (2)

The formula (1) is symmetric in a,b because the double-sum coefficient is symmetric in x,y. We do not assert sharpness after imposing additional ordinary Xcap, nor any result for general unconstrained P without the two cup bounds and C-only cup budget.

## 1. General gated bank interface

The old-to-bank embedding of the d1 theorem extends directly. Append any actual GP bank R strictly to the right and above P, with all cross slopes positive and smaller than every internal positive slope of P or R. This is possible by a sufficiently large horizontal translation after fixing the vertical gap. Cross slopes are automatically above every internal negative slope; mixed triples remain strict. Rational geometry is preserved when both stocks are rational.

For an old endpoint i let v_B(i) be its outgoing pure positive cap maximum, and d_C(i) its outgoing pure negative-edge cup maximum. Then d_C(i)≤d. Also v_B(i)+d_C(i)≤b: reverse the pure B-cap under (-y,x), giving a negative-slope rotated cup ending at i, and append the chosen C-only cup, which is now positive-slope and retains its cup order. The two paths use disjoint labels aside from i since the B path has original y greater than i, and the C path has original y less. Their strict slope signs make their join a genuine rotated cup.

At a bank point j denote incoming pure positive cup rank by u_B(j) and incoming pure negative cap rank by w_C(j). A fixed-endpoint old-to-bank cup must use only old negative edges before the cross and only bank positive edges after it. A cap must use only old positive edges before, and only bank negative edges after. Thus both exact endpoint maxima obey

    U_ij≤1+d_C(i)+u_B(j),   C_ij≤1+v_B(i)+w_C(j),
    H_ij≤2+b+u_B(j)+w_C(j).                             (3)

The first two bounds are attained by the indicated maximal local paths because slopes across the join strictly separate in the appropriate directions. The convex sum is therefore bounded for common actual endpoints, not only for split polygons.

If a≥d+1 put

    D=d+1, p=a−D, q=b+2, z=p+c, so K=p+q+c=q+z.

Here p≥0 and q≥D+1. It suffices to construct a bank with ordinary Xcup≤a, convex size≤K, and pointwise

    u_B(j)≤p,       u_B(j)+w_C(j)≤z.                    (4)

The crossed cup bound is 1+d+p=a, and the crossed convex bound is 2+b+z=K. If a=d (so p would be −1), do not add a bank at all: the ETV upper stated above already gives sum_{j=0}^d C(K−1,j), exactly (1) with one vanishing dimension. The physical matching lower in this case is in Section 5.

## 2. Physical graded bank

Take the full low positive Pascal parent tree T(p,q). Its paths stop at p R letters or q L letters. Write r,l for a leaf's actual R,L counts and k for its initial R run before the first L; for the last all-R leaf use k=p. For p=0 the sole leaf has zero counts. At the leaf insert a tiny negative-slope ordinary Pascal child with respective cup and cap budgets

    α=k+min(D,q−l),   β=z−r.                             (5)

Its point count is C(α+β,α). Produce the child by shearing its ordinary finite positive Pascal construction sufficiently to make all slopes negative, then shrink it into a tiny neighborhood of its parent. Distinct-parent orientation signs and positive slopes survive; triples with two labels in the same child have mixed signs, hence strict turns. Every child is actual GP. When one budget is zero the child is a singleton, consistent with its count and bounds.

Pure B edges only occur between parents and pure C edges only inside a child. Its actual incoming u_B is the parent's pure incoming cup rank r, and w_C≤β. This proves (4).

A parent's maximum outgoing Bcup rank is p−k: the crossing at its earliest L ancestor followed by a maximal cup in that right sibling attains it, and later L ancestors cannot exceed it; the all-R leaf has zero. Since α≤k+D, any ordinary cup crossing parents has length at most α+(p−k)≤p+D=a (its negative initial segment is only in the first child). Local cups also fit.

For parent labels i<j with LCA prefix length s and prefix R,L counts r_0,l_0, the low-join fixed endpoint ranks are U_parent=r_j−r_0, C_parent=l_i−l_0. Thus H_parent+β_j=z+l_i−s. An actual crossed cup can use at most α_i negative edges in the first child; a crossed cap can use at most β_j negative edges in the last child. Their positive projected paths are genuine parent paths, so actual crossed convex size is at most α_i+z+l_i−s≤q+z, since s≥k_i and α_i≤k_i+q−l_i. A local child's convex size is at most α_i+β_i≤z+D=a+c≤K, or one in the singleton case. This proves the full bank geometry. No extra Xcap bound on this bank is assumed.

## 3. Exact grouped bank count and its recurrence

Write B_D(p,q,c) for the resulting sum of child counts in (5). We evaluate it for q≥D, including q=D only as an arithmetic boundary, not a sector parameter. For p=0 the bank has count C(c+D,D).

For p≥1 classify paths other than the final all-R path by k initial R letters then L. The suffix is a full Pascal tree of budgets p−k,q−1.

An L-boundary leaf has l=q,r=k+r' with 0≤r'≤p−k−1; its contribution summed over all k,r' is

    L = sum_{k=0}^{p−1} sum_{r'=0}^{p−k−1}
           C(r'+q−2,r') C(p+c−r',k).                   (6)

For R-boundary leaves r=p and β=c. When the L gap q−l=i with 1≤i≤D−1, their contribution is

    R_i = sum_{k=0}^{p−1}
            C(p−k+q−i−2,p−k−1) C(c+k+i,k+i).           (7)

Indeed the suffix ends R, has p−k R steps and exactly q−i−1 L steps. For the larger gap q−l≥D, its suffix has at most q−D−1 L steps; by hockey-stick the contribution is

    R_full = sum_{k=0}^{p−1}
              C(p−k+q−D−1,p−k) C(c+k+D,k+D).           (8)

The last all-R path contributes C(c+p+D,p+D). The complete count is L+sum_iR_i+R_full+that last term. Binomial coefficients with top smaller than bottom are zero; at q=D, R_full is identically zero.

Taking the q-increment and using Pascal gives

    B_D(p,q+1,c)−B_D(p,q,c)=B_D(p−1,q+1,c).             (9)

In (6) replace the difference C(r'+q−1,r')−C(r'+q−2,r') by C(r'+q−2,r'−1) and shift r' down one. The resulting sum is precisely the L contribution at p−1,q+1. Each (7) difference similarly reduces its lower index by one, with the k=p−1 term zero. In (8) the difference reduces its lower index by one; the k=p−1 term now has coefficient one and supplies the last all-R term of B_D(p−1,q+1,c). This accounts for all terms; the original last all-R term is constant in q.

### Base diagonal q=D

Put n=p+c+D−1. We show

    B_D(p,D,c)=sum_{j=D−1}^{p+D} C(n,j).                 (10)

For p≥1, extend the inner sum in (6) from r'=p−k−1 up to p+c−k. The full convolution

    sum_{r'=0}^{p+c-k} C(r'+D−2,D−2) C(p+c−r',k)
       = C(n,D+k−1)

is standard binomial Vandermonde (or count the middle chosen position). The subtracted tail r'=p−k+s, s=0,...,c, equals exactly the sum of (7) for that k. Indeed write m=p−k≥1 and expand

    C(m+s+D−2,D−2)
      = sum_{t=0}^{D−2} C(m+t−1,t) C(s+D−2−t,D−2−t).

This is the coefficient convolution of (1−x)^(-m) and (1−x)^(-s−1). Multiplying by C(c−s+k,k) and summing s=0,...,c gives, by the same binomial convolution,

    sum_{t=0}^{D−2} C(m+t−1,t) C(c+k+D−1−t,k+D−1−t).

With i=D−1−t this is exactly sum_i R_i's fixed-k term at q=D. R_full=0 here. Summing the extended L terms over k gives sum_{j=D−1}^{p+D−2} C(n,j). The last leaf C(c+p+D,p+D)=C(n+1,p+D) supplies the remaining two terms by Pascal, proving (10). For p=0 the two terms in (10) already give the one child C(c+D,D).

## 4. Identification of the ETV complement

Conditional ETV on the enlarged stock P∪R gives its count at most

    M(p,q,c)=sum_{j=0}^{p+D} C(p+q+c−1,j)

since the forbidden cup is a+2=p+D+2 and cap K+1 is automatic. These parameters are valid: K≥a+1 because b≥d. By Pascal M has the same difference recurrence (9); hence the complement F_D=M−B_D has that recurrence too.

We now identify F_D with (1). Write A=p+1=a−d, B=q−D−1=b−d (both nonnegative, here A≥1) and define

    W0(K)=sum_{j=0}^{d} C(K−1,j),
    T(A,B,K)=sum_{x=1}^A sum_{y=1}^B
                     C(x+y−2,x−1) C(K−x−y,d).

We claim F_D(p,q,c)=W0(K)+T(A,B,K) for all q≥D+1.

For p=0, A=1. The double sum is sum_{y=1}^B C(K−1−y,d)=C(K−1,d+1)−C(K−B−1,d+1). Since K−B−1=c+D, this gives M−C(c+D,D), exactly the p=0 bank complement.

At q=D+1, B=0, the candidate is W0(K). The diagonal q=D complement from (10) is sum_{j=0}^{D−2} C(p+D+c−1,j), whose top is K−2 for the adjacent q=D+1. The recurrence with p−1,q+1 adds W0(K−1). Their sum is W0(K) by Pascal, proving this boundary by induction on p from p=0.

Finally the candidate obeys the recurrence for every larger q. The key exact shift identity is

    T(A,B+1,K+1)−T(A−1,B+1,K)−T(A,B,K)
      = C(K−1,d).                                      (11)

Indeed shift x down one in the first T, leaving x=0,...,A−1, y=1,...,B+1, coefficient C(x+y−1,x) and binomial C(K−x−y,d). Subtract the second T; for x≥1 the coefficient difference is C(x+y−2,x) by Pascal. Its y=1 terms vanish, and after shifting y down one those terms give exactly the rows x=2,...,A of T(A,B,K). The x=0 terms give sum_{y=1}^{B+1} C(K−y,d), which is C(K−1,d) plus the x=1 row of T(A,B,K). This proves (11), including B=0. Meanwhile W0(K+1)−2W0(K)=−C(K−1,d) by Pascal. Therefore W0+T has difference recurrence (9), with A→A−1,B→B+1,K unchanged on the right. The verified boundaries prove the claim by induction.

This gives the conditional upper (1) for a≥d+1. When a=d no bank is needed and (1) is exactly the direct ETV row. At c=0, the bank formulas simplify to B_D(p,q,0)=sum_{j=0}^p C(p+q−1,j): this holds on the diagonal q=D by (10) and binomial reflection, at p=0 directly, and the same recurrence proves it everywhere. Thus (2) follows. For d=1, evaluating (1) or the earlier explicit D2 bank identity gives C(a+b,a)+c C(a+b−2,a−1).

## 5. Matching actual lower construction

This lower does not assume ETV upper, and is valid on the boundaries a=d or b=d as well. Take full low positive Pascal parents of pure A=a−d, B=b−d. The earliest parent is special. At every other parent i let h_i be the maximal true fixed-endpoint parent convex size from any earlier parent, and insert an all-negative ordinary Pascal child with pure cup budget d and pure cap budget

    β_i=K−d−h_i≥1+c.

Its count is C(K−h_i,d). The inequality uses h_i≤A+B=a+b−2d. At the earliest parent instead insert an all-negative stock of maximum cup≤d, convex≤K and count W0(K)=sum_{j=0}^d C(K−1,j), using the explicit classical ETV lower bank (full low Pascal on budgets d,K−1, h-threshold≤K, then shear to negative slopes). Its ordinary cap is not restricted beyond its own convex limit. This is legitimate because the first child never supplies the terminal negative cap of a crossed polygon.

As in Section 2, shrink all children into tiny neighborhoods of their strictly increasing positive parents. Every cross-parent edge remains positive and parent triple orientations survive. An ordinary cup crossing parents uses negative edges only in the start child, then a pure parent cup, so its length≤d+A=a. Similarly a rotated cup first reverses a positive parent cap and then can use negative edges only within its final child, which preserve cup order under rotation. Its length≤B+d=b. A C-only cup stays inside one child and has length≤d. A convex polygon across different parents i<j has crossed endpoints bounded by H_parent(i,j)+d+β_j≤K, because j is not the first parent and h_j bounds that true fixed-endpoint parent H. Inside any child its convex size is≤K. Thus this is actual GP geometry satisfying every stated sector condition.

To count it, the h histogram of full low Pascal parents is E(A,B,t) from the earlier explicit proof (with t=0 a single first parent), the ordinary ETV lower histogram, not a general upper. For every integer h≤K−d,

    C(K−h,d)=sum_{t=h}^{K−d} C(K−t−1,d−1)

by hockey-stick. Interpret E(A,B,t) as cumulative downsets in the A-by-B rectangle with bounding box side sum≤t. The empty downset contributes C(K,d); each nonempty exact bounding box x,y has C(x+y−2,x−1) ideals and contributes C(K−x−y,d). Therefore the total with the ordinary d-cup/dynamic cap child at every parent would be C(K,d)+T(A,B,K). Replacing just its first child replaces C(K,d) by W0(K) as above. The actual stock consequently has count (1). When A=0 or B=0 the parent stock is a singleton and only the special first child is used, again giving W0(K). This also verifies the symmetry of the lower formula.

## 6. Known-case status and attribution

When min(a,b)=1, d=1 and in one chart the entire stock is a cap, giving the elementary result K. When min(a,b)=2, d=1 or2. After swapping axes if needed, a=2 and ordinary Xcup≤2 means no 4-cup. Baek's proven ETV theorem supplies the necessary upper directly (d=2 uses the a=d direct case; d=1 uses the graded bank). Swapping preserves the C-only cup bound and interchanges the ordinary and rotated cup budgets, as proved in the preceding arbitrary d1 bank packet. All of these are therefore unconditional exact extremal results. For larger parameters the ETV upper remains a hypothesis.

The fully unrestricted all-d assertion would in fact include the original Erdős–Szekeres conjecture: choosing a=b=d=n−2 and c=0 gives K=n−1, and the three cup-cap constraints are automatic for any stock with convex size≤n−1. Formula (1) then reads 2^{n−2}. Thus the external ETV dependency is substantive, not an independently established all-d solution. The d1 reduction has a much narrower external dependency, as specified in the earlier capped packets.

The external results used are classical cup–cap Pascal and ETV lower constructions, and J. Baek, *On the Erdős–Tuza–Valtr conjecture*, Theorem 1.6, https://www.sciencedirect.com/science/article/abs/pii/S0195669824001707 (reflecting 4-caps to 4-cups). The graded gate bank construction, generalized count identity and matching sector lower are the new arguments. We have not assumed a stronger ETV or unrestricted ES result silently, have not imposed ordinary extra Xcap on the matching lower, and have not claimed a reduction of an arbitrary d-sector to a B-only parent geometry. The upper bank appends to the actual original geometry unchanged.