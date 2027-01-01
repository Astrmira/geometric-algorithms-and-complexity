# Insertion saturation of ordinal-sum budget-two equality for an outer point

Status: PROVED. This is the strictly outer-to-all insertion branch of arbitrary ordinal-sum equality. The strictly inner-to-all branch is already covered by the separate ordinal-plus-one-inner mass theorem. General partially middle-comparable insertion is not claimed here.

## 1. Model and statement

An old stock of genuine GP above-chord interior points has anchors a=(0,0), b=(1,0), all 0<x<1, distinct x. Its middle strict order (r_i<r_j,s_i>s_j for r=x/y,s=(1-x)/y) is an ordinal sum X_0,...,X_{k-1} of nonempty antichains: every pair across X_r,X_s, r<s, is M in that direction, and no M pairs within one level. Let positive integer old fees t_i have G=2 and total mass exactly 2 in the ordinary pinned budget (H=U+C, max over old written subsequences, empty allowed). Insert a GP point p strictly above and between anchors whose anchor triangle a,p,b strictly contains every old interior point, i.e. r_p<r_i and s_p<s_i for all old i. The new p is unselectable in paid sequences but included in every actual H rank. Then the new old-paid maximum G^-=3.

If k=1 both old and augmented stocks are compatible; the prior compatible-order G2 mass bound already gives saturation (if G^-<=2, assign a sufficiently large positive fee to p to suppress all paths selecting it, contradict mass>2). We prove the result for k>=2.

## 2. Tight potentials forced by old mass equality under assumed nonsaturation

Suppose G^-<=2. Use the old-label pinned DP with recomputed actual H' (including p) to obtain
  A_i>=H'_ai-2, B_i>=H'_ib-2, B_i+A_j>=H'_ij, A_i+B_i=t_i+1.
Use the old restricted per-level rank alpha_i^r,beta_i^r,h_i^r computed in X_r with anchors, WITHOUT p. Set
  a_r=min_{i in X_r}(A_i-alpha_i^r), b_r=min_{i in X_r}(B_i-beta_i^r).
The previous ordinal-sum lower bounds remain true: a_r>=1 for r>0, b_r>=1 for r<k-1; b_r+a_s>=s-r+1 for all r<s, using actual old chains (rank monotonicity). The old compatible-level Kraft inequality gives the complete chain of mass inequalities
  sum_i2^-t_i <= sum_r [2^(1-a_r-b_r) sum_{i in X_r}2^-h_i^r]
             <= sum_r 2^(1-a_r-b_r) <= 2
by the residual lattice bound.

The left side is exactly 2. All intermediate inequalities are therefore equalities, including each positive level's Kraft equality and each individual potential lower bound. In particular for EVERY old i in X_r,
  sum_{j in X_r}2^-h_j^r=1,
  A_i=alpha_i^r+a_r, B_i=beta_i^r+b_r.
Indeed each residue A_i-alpha_i^r and B_i-beta_i^r is at least its minimum; equality of their sum forces both equal. In the residual lattice proof set a'_r=a_r-1_{r>0}, b'_r=b_r-1_{r<k-1}; choose z in the common intersection of intervals [r-a'_r-1/2,r+b'_r+1/2]. Equality at mass 2 forces a strict half-integer center z=h+1/2 and equality of every individual lower bound on a',b'. Thus a'_r=max(0,r-h-1), b'_r=max(0,h-r). In particular
  A_i=alpha_i^0 for every i in X_0,
  B_j=beta_j^{k-1} for every j in X_{k-1},
  B_i+A_j=beta_i^r+alpha_j^s+s-r+1
    for every r<=h<s, i in X_r, j in X_s.
The first two facts rule out any actual H'_ai-2>alpha_i^0 in the first level or H'_jb-2>beta_j^{k-1} in the last level. The third rules out any augmented cross-cut H'_ij above its old ordinal-sum lower bound. All these constraints follow under the hypothetical G^-<=2; we need not assume the augmented stock remains ordinal.

## 3. A genuine local cap gain in each compatible level

For a fixed old level X_r, consider the restricted physical stock X_r plus p plus anchors. It is compatible (old triangles nested within each other, all contained in p's). Its compatible product Kraft inequality still holds. Since the old restricted h_i^r gave equality sum2^-h_i^r=1 and the new p has strictly positive rank-weight 2^-h_p^{r+p}, at least one old anchor-rank sum h_i must increase in this restricted augmented stock (otherwise Kraft is violated). All individual cup/cap ranks are monotone.

Both anchored CUP maxima of every old i are in fact unchanged by adding this outer p locally. Every interior edge of a cup a-to-old-i in a compatible one-sided stock is L (r,s decreasing along it); because p is strictly outer to all old i (r_p,s_p smaller), a cup cannot pass through p and then continue by L to an old point. Every interior edge of a cup old-i-to-b is R (r,s increasing); again it cannot enter p from an old point. Thus all the strict gains guaranteed by local Kraft are CAP increases.

If the incoming cap a-to-old-i rises, its new longest cap must include p, and p must be the FIRST interior vertex (such a cap uses R, moving from outer to inner). Removing the anchor a gives a true strict R cap p-to-i of length at least (old incoming cap edge count) = (C_ai^r-1)+1.

If the outgoing cap old-i-to-b rises, its new longest cap must include p, and p must be the LAST interior vertex (such a cap uses L, moving from inner to outer). Removing b gives a true strict L cap i-to-p of length at least (old outgoing cap edge count) = (C_ib^r-1)+1.

The R/L restrictions on compatible horizontal anchor paths follow from the same weighted-average slope argument in the previous proofs: all interior edges of a cap from a must be below the preceding a-mean, excluding L, while M is absent; all interior edges of a cap toward b must be above the following b-mean, excluding R. The cup directions are the reverse comparisons.

## 4. First and last levels provide a tight cross-cut gain, or an anchor gain already contradicts

In the first old level X_0, no old incoming cap maximum may increase upon the restricted insertion, because A_i=alpha_i^0 from Section 2 and full actual H'_ai dominates that restricted H (cups do not decrease). Hence any strict local cap gain forced by Kraft in X_0 must be outgoing. Let it occur at old source i in X_0. By Section 3 there is a true L cap i-to-p of length at least c_i^0+1, where c_i^0=C_ib^0-1.

Dually in the last level X_{k-1}, B_j=beta_j^{k-1} rules out any outgoing cap gain under G^-<=2. Local Kraft forces some incoming cap increase at an old target j there. Obtain a true R cap p-to-j of length at least f_j^{k-1}+1, where f_j^{k-1}=C_aj^{k-1}-1.

This simultaneously covers every possible x placement of p. If p is before all the old points, no outgoing gain to p at X_0 is possible (the required cap must increase in x), so the first-level argument is already a contradiction. If p is after all old points the last-level contradiction applies. If p lies inside the first or last level, the unchanged-anchor constraints still force precisely the cap direction toward p; no hypothesis that p lies between whole levels was needed.

If both selected caps exist, they concatenate at p into a genuine decreasing-slope cap i-to-j: every incoming L edge at p lies above l_p, every following R edge below q_p, with l_p>q_p. Its length is at least c_i^0+f_j^{k-1}+2. All vertices increase in actual x because each leg does. Meanwhile the old ordinal-sum cross-level CUP lower bound persists: starting at i use the full local R cup of length d_i^0=U_ib^0-1, then one M edge across each successive old level (k-1 edges), then a local L cup ending j of length e_j^{k-1}=U_aj^{k-1}-1. Concatenation is strictly increasing by R<M<L at shared vertices and all M chains strict cups. Thus in the actual augmented stock
  H'_ij >= d_i^0+e_j^{k-1}+(k-1)+c_i^0+f_j^{k-1}+2
         = beta_i^0+alpha_j^{k-1}+k+1.
This first/last level pair crosses the central cut, so Section 2 gave B_i+A_j=beta_i^0+alpha_j^{k-1}+k, impossible. Thus G^->2.

Finally adding a single point changes the H rank of an old connector by at most one (opposite cup/cap sides; deleting the new interior vertex from a strict chain preserves type), and only one connector of a written old sequence can contain p in its open x interval. The empty path also has a single connector. Hence G^-<=G+1=3; the score is exactly 3.

## 5. Controls

The replay constructs actual ordinal-sum stocks with variable level sizes, both genuine compatible slope phases, and exact pinned mass-two fee vectors. For each stock it inserts a strictly outer point at every old x gap, including inside the first/last level and both x extremes, with rational height above every old triangle (and no collinearities). It independently checks the full pinned DP (new p unselected via sufficiently large fee), the old level Kraft equalities, locally augmented cup invariance and strict cap gain, and either the first/last anchor violation or the concatenated cross-cut H gain above the actual old tight potential. It also verifies that any old first/last pair used in the cross branch is indeed tight at the old lower bound. Finite controls do not replace the proof.

The proof addresses only outer-to-all placement, including p globally middle-isolated. Partial middle-comparability or a mixture of outer/inner across levels requires other arguments.