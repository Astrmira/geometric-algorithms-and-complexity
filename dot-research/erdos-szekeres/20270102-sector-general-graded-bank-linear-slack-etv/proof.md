# Graded mixed-slope bank: exact linear slack law for the full actual d1 sector, conditional on ETV

This strengthens the arbitrary d1 right-bank reduction. It achieves the exact linear slack expression known for our low-binary negative-clone subclass, now for the entire actual sector under a single ETV instance, and proves it unconditionally when one axis budget is at most two.

Let P be any finite plane stock in strict GP with distinct x,y. Let ordinary Xcup≤a edges, rotated cup under (-y,x)≤b, C-only cup≤1 (C denotes negative-slope edges), and true convex size≤K. Write N=a+b, K=N+c with c≥0 integer. The ordinary extra cap Xcap≤b+1 is imposed only where specifically stated.

**Theorem.** Without any decomposition hypothesis on P, the exact extremal count under these bounds and without ordinary Xcap is

    L(a,b,c)=C(a+b,a)+c C(a+b−2,a−1)                      (1)

conditional on the ETV upper for forbidden convex K+1 and forbidden cup a+2 (no separate cap constraint needed). For min(a,b)≤2 it is **unconditional** by Baek's 4-cup/4-cap theorem (or the elementary one-axis case), for every c≥0. If a≥3 and old ordinary Xcap≤b+1, the same upper instead follows from the narrower ETV case

    forbidden convex K+1, forbidden cap K, forbidden cup a+2.    (2)

At c=0, the earlier positive-bank construction also permits the still narrower three-term row with forbidden cap b+3. No sharp positive-slack lower is asserted after adding the ordinary Xcap bound. The no-cap lower of (1) was already physically attained by the full low Pascal all-negative-clone construction in sector-all-clone-integrated-etv-mixed-parents. The new work is an exact compensating bank for arbitrary d1 geometry and all slack, including the unconditional small-axis consequences.

## 1. Required interface of the appended bank

Let R be an arbitrary actual GP stock to be placed strictly to the right and above all old P points. Choose a translation giving every P→R slope positive and below all internal **positive** slopes in P or R, hence above all negative slopes. No internal orientations change; mixed triples are strict by the slope separation. The existence and GP proof are those of sector-general-d1-right-bank-etv-reduction, and do not require R itself to satisfy d1 or a rotated cup bound.

For old i, write v_B(i) for maximal outgoing pure positive cap, f_C(i) for the indicator of any outgoing negative edge. Reversing the positive cap and appending one C edge in rotated coordinates gives v_B(i)+f_C(i)≤b.

For a bank point j, let u_B(j) be its maximal incoming pure positive cup and w_C(j) its maximal incoming pure **negative cap**, all counted in edges. Before crossing, a cup can use only old negative edges, and d≤1 limits them to f_C(i). After crossing it can use only bank positive edges. A cap before crossing uses only old positive edges, after crossing only bank negative edges. Consequently the fixed endpoint crossed ranks satisfy

    U_ij ≤ 1+f_C(i)+u_B(j),
    C_ij ≤ v_B(i)+1+w_C(j),
    H_ij ≤ 2+b+u_B(j)+w_C(j).                           (3)

The first two bounds are attained when the maximal local paths are chosen (all slope turns across the crossing are strict). Crucially the same endpoint i controls f_C+v_B, so (3) is a true convex bound, not a split-polygon surrogate.

Set p=a−2, q=b+2, z=p+c=K−q. It suffices to build a bank R with ordinary Xcup≤a, convex size≤K, and at every bank point

    u_B(j)≤p,    u_B(j)+w_C(j)≤z.                         (4)

Then P∪R has ordinary Xcup≤a and true convex size≤K. We will construct a bank whose count is exactly the ETV complement needed for (1).

## 2. Full graded negative-child bank

First assume a≥2. Take the full ordinary low Pascal positive parent tree T(p,q), stopping each branch when either p R letters or q L letters have been reached. A leaf has r R letters, l L letters, and k initial consecutive R letters preceding its first L. For the final all-R leaf put k=p. When p=0 the sole leaf has r=l=k=0. At that parent insert a sufficiently small negative-slope stock which is an ordinary Pascal cup/cap extremizer with respective edge budgets

    α=k+min(2,q−l),     β=z−r.                           (5)

The child has C(α+β,α) points. To make such a stock all slopes negative, shear a finite ordinary Pascal stock by y→y−Mx for M greater than its maximum slope; this preserves every orientation and order. If one budget is zero use its one-point stock; a positive budget alone does not require extra points. Scale and translate each child into a tiny neighborhood of its positive parent. All inter-parent slopes remain strictly positive, and distinct-parent triple signs and low-join comparisons are preserved. A triple with two labels in one child has one negative and one positive slope, so is also noncollinear. Finite strict comparisons guarantee a common small scale; rational GP is possible. This realizes the bank physically.

Because B edges occur only between distinct parents and C edges only within each negative child, every actual bank label at this leaf has u_B=r and w_C≤β. Here r≤p and r+β=z, proving (4).

At a parent leaf i, the maximum outgoing pure B cup is p−k: a crossing cup at its earliest L ancestor can attain that value by following a maximal cup in the right sibling, and any later L ancestor has at least k preceding R letters and cannot improve it. The final all-R leaf has no outgoing parent edge, agreeing with p−k=0. An ordinary cup within the bank that crosses parents can use negative edges only in its first child, before the positive parent path. Thus its length is bounded by α_i+outcup_parent≤k+2+p−k=a.

For a fixed pair of distinct parents i<j, let d be the length of their common prefix, with r_0 R and l_0 L letters. At their low join, fixed-endpoint parent cup and cap lengths are

    U_parent(i,j)=r_j−r_0,   C_parent(i,j)=l_i−l_0.

Indeed a crossing cup uses only the right child's internal positive cup after the cross, and a crossing cap only the left child's cap before the cross. Therefore H_parent(i,j)+β_j=z+l_i−d. The first child can contribute at most α_i negative edges to the start of the maximal ordinary cup, and the terminal child at most β_j negative cap edges to the maximal ordinary cap; their projections are valid parent fixed-endpoint paths. No other child internal segment can occur after a positive cup has started, or before a positive cap ends. Hence the actual bank crossed convex size is at most

    α_i+H_parent(i,j)+β_j
       = α_i+z+l_i−d ≤ q+z=K,                         (6)

since d≥k_i and α_i≤k_i+q−l_i. Local convex sizes also fit: α_i+β_i≤k_i+2+z−r_i≤z+2≤K, and singleton children have size one. This proves the entire bank's ordinary cup and true convex bounds, completing the physical construction requirement.

## 3. Exact bank identity

We prove that the bank count B(p,q,c) given by (5) is exactly

    B(p,q,c)=sum_{j=0}^{p+2} C(p+q+c−1,j)
              −C(p+q,p+2)−c C(p+q−2,p+1).              (7)

q=b+2≥3; it is convenient to prove the arithmetic identity also for q=2. For p=0 the sole leaf has α=2,β=c, so B=C(c+2,2), agreeing with (7) by Pascal.

For p≥1 group all paths other than the last all-R path by their initial R run k∈{0,...,p−1}, followed by L. The suffix has budgets p−k,q−1. For a path ending on the L boundary l=q, let r' be its suffix number of R letters; then 0≤r'≤p−k−1. Its multiplicity of path shapes is C(r'+q−2,r'), and α=k, β=p+c−k−r'. Thus the L-boundary contribution is

    L = sum_{k=0}^{p−1} sum_{r'=0}^{p−k−1}
             C(r'+q−2,r') C(p+c−r',k).                 (8)

For R-boundary paths, r=p and β=c. If the suffix has at most q−3 L letters, then total l≤q−2, α=k+2; the number of such suffixes is C(p−k+q−3,p−k) by hockey-stick. If the suffix has exactly q−2 L, then l=q−1, α=k+1, and the number is C(p−k+q−3,p−k−1). Therefore

    R1 = sum_{k=0}^{p−1} C(p−k+q−3,p−k) C(c+k+2,k+2),
    R2 = sum_{k=0}^{p−1} C(p−k+q−3,p−k−1) C(c+k+1,k+1).

The last all-R leaf contributes C(c+p+2,p+2). All binomial coefficients with top smaller than bottom are zero. In q=2 the R1 sum is zero and R2's first factor is always one.

By Pascal and reindexing r'→r'−1 for the difference in (8), and using Pascal in R1,R2, these sums give the exact recurrence

    B(p,q+1,c)−B(p,q,c)=B(p−1,q+1,c).                   (9)

To see its endpoint explicitly, the extra k=p−1 term in the R1 difference has count C(q−2,0)=1 and weight C(c+p+1,p+1), which supplies the last all-R leaf of the p−1 bank. Other terms reduce the upper k bound to p−2. The all-R leaf of the original p bank is unchanged. The same argument works at q=2.

At q=2, (8) reduces to sum_{r'=0}^{p−1} sum_{k=0}^{p−r'−1} C(p+c−r',k). Complement the bottom and apply hockey-stick in n=p+c−r' to obtain sum_{j=0}^{p−1} C(p+c+1,j). R2 equals C(p+c+1,p)−1, and the last all-R weight equals C(p+c+1,p+1)+C(p+c+1,p+2). The bank is therefore the whole truncated row sum_{j=0}^{p+2} C(p+c+1,j) minus one, precisely (7) at q=2.

The expression on the right side of (7) obeys (9) as well: increasing q by one and taking a binomial difference lowers the summation degree and each selected bottom by one, exactly the expression at p−1,q+1 with the same p+q. The p=0 and q=2 bases already agree, so induction proves (7) for all p≥0,q≥2.

## 4. ETV subtraction and unconditional cases

By Section 1 the actual enlarged P∪R avoids convex K+1 and cup a+2. Conditional on this ETV instance its total count is at most sum_{j=0}^{a} C(K−1,j) (use forbidden cap K+1, automatic from convex bound). Subtract the actual bank (7). Since p+2=a and p+q=N, this leaves exactly (1).

If a=2, p=0 and the bank is a single all-negative ordinary Pascal cup-cap stock with cup budget 2, cap budget c and size C(c+2,2). Its internal convex size≤c+2. The enlarged count is bounded unconditionally by C(K,2)+1 by Baek's 4-cup theorem. Subtracting C(c+2,2) gives

    C(b+2,2)+b c,

exactly (1). This proves the full arbitrary d1 sector positive-slack upper even without the original extra ordinary cap. If b=2, swap coordinates as established in the preceding bank theorem; d≤1 and the two cup budgets are interchanged, convexity invariant, and (1) is symmetric. If min(a,b)=1 the whole stock is convex in one of the two charts, so |P|≤K, also equal to (1).

The no-extra-cap sharp lower (1) is the earlier full low Pascal all-negative-clone bank with parent budgets a−1,b−1 and multiplicities K−h_i. Its exact layer histogram proof is independent of ETV upper, so the unconditional small-axis cases are true exact extremal equalities. No lower with ordinary extra cap at c>0 is inferred from that construction.

## 5. A narrower cap-window version of the graded bank

Assume a≥3 (p≥1) and original Xcap≤b+1. Use instead the full low positive parent tree T(p,q−1), but keep the α formula (5) with the ORIGINAL q, and β=z−r except for its first all-L parent, where reduce β from z to z−1. At that first parent α=1 (since l=q−1,k=0), so this truncation loses exactly one point. Since p≥1, z≥1 and the new cap budget is nonnegative. All other parent paths have r≥1 and hence β≤z−1 already. The inequalities of Section 2 still hold: the parent's B cap budget is now smaller, but exact fixed-endpoint rank formulas and the α upper by k+q−l are unchanged. All incoming pure Bcup and Ccap limits also still hold.

The untruncated T(p,q−1) bank with this original-q α formula has exactly the same B count (7). Indeed its L-boundary contribution is now

    L' = sum_{k=0}^{p−1} sum_{r'=0}^{p−k−1}
             C(r'+q−3,r') C(p+c−r'+1,k+1),

because the final L count is q−1 and α=k+1. Its R-boundary paths all have l≤q−2, hence use α=k+2, and their count and contribution are exactly the previous R1, plus the unchanged final all-R term. The same Pascal difference in q gives recurrence (9) for this untruncated bank as well (the L' first binomial difference shifts r' down by one and reduces p by one). At q=2 its parent tree is T(p,1): the L-boundary paths are R^k L, contributing sum_{j=1}^p C(p+c+1,j); the all-R path completes the truncated row minus one. The p=0 base is also unchanged. Thus by induction the untruncated count is B, and the indicated first child's cap truncation gives bank count B−1.

Its whole ordinary cap is now≤(q−1)+(z−1)=K−2: any cap crossing parents uses positive parent cap edges and a terminal negative child cap, and local caps are bounded by z−1. The old-to-bank cap in (3) likewise has length at most b+1+(z−1)=K−2, and the old ordinary cap≤b+1≤K−2. The enlarged stock therefore avoids convex K+1, cap K vertices and cup a+2. Conditional on this ETV instance its count is at most sum_{j=1}^a C(K−1,j), precisely one less than the previous upper row. Subtract bank B−1, yielding the same (1). At positive slack we do not assert this is the narrowest possible ETV window. At zero slack the earlier ordinary all-positive bank permits the three-term row with cap b+3; in the a=3 case this is the same narrower window. This includes the previously reported zero-slack a=b=3 consequence from Schroeder's exact external (7,5,6) reflected theorem.

## 6. Scope and attribution

External inputs are the classical ordinary cup–cap Pascal lower construction and Baek's proven 4-cap ETV result (Theorem 1.6, reflected): https://www.sciencedirect.com/science/article/abs/pii/S0195669824001707 . General ETV upper bounds invoked in Sections 4 and 5 remain hypotheses outside explicitly established parameters. The actual graded bank construction, full arithmetic identity, all-slack small-axis unconditional sector laws and the ETV reduction are new arguments here. They concern every actual d≤1 sector stock, not just positive parent/negative clone architectures. They do not claim the full unrestricted ES conjecture, general ETV, or arbitrary d>1 sharp laws are resolved. Native controls verify the exact row identities and actual GP gated parent/child and old/bank rank formulas independently.