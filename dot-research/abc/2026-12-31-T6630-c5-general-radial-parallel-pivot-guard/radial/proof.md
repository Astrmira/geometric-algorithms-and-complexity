# Pivot guards on arbitrarily many common-origin rays: N-r>=8 in R^3, including all sixteen-site stocks on at most eight rays

This packet strengthens the previous common-origin radial results. For a finite stock, a safe set is a subset containing no strict exact ball trace of the target cardinality. The minimum three-trace transversal of an N-site stock is N minus the maximum size of a safe set. All sites are distinct.

**Theorem.** Let N distinct sites lie on r occupied rays from one common origin O, possibly with O itself as one additional physical label counted once among N. In R^3, if N-r>=8, then the stock has a safe five for ordinary size-three ball traces. In R^4 the analogous sufficient condition is N-r>=9. The result holds for arbitrary positions on the rays, arbitrary nonparallel/noncoplanar directions, arbitrary positive radii and product ties, with no general-position assumption. It also holds in the respective dimensions for traces of affine scores minus any one fixed height convex along the rays.

In particular every sixteen-site stock on at most eight common-origin rays in R^3 has a safe five, so the maximum minimum three-trace transversal in this restricted class is at most 11. The earlier literal eight-radial-pair sharp stock is contained in this class, has maximum safe-set size exactly five, and therefore proves **sharpness of this sixteen-site restricted bound**. No sharp smallest-N threshold for every r is inferred; for small r previously established sharper thresholds still apply. The new theorem also excludes all three former exceptional seven-ray profiles from the adjacent-pivot-only relaxation, and any broader eight-ray profile, from having zero actual safe fives. It does not settle free H(16,3).

## 1. Balanced few-point absence lemma

As proved in the preceding paired-ray packet, every six-point stock in R^3 has an absent size-three trace for any score f(p)=a·p+b-h(p) with one fixed height h; similarly every seven-point stock in R^4 has an absent size-three trace. For completeness, the affine-dependence space has dimension at least two in each instance. On its unit sphere, if every nonzero coefficient vector had at least four positives or at least four negatives, the two corresponding disjoint nonempty open sets would disconnect that sphere. Hence there is a dependence with at most three positive and at most three negative entries, both signs occurring since the coefficients sum to zero. Its weighted score sum is fixed, equal to minus the weighted height sum. One orientation selecting all entries of one sign and excluding all entries of the opposite sign is necessarily impossible. Extend that selected side to three by adding zero-coefficient labels if necessary: there are at least six labels and the excluded side has at most three. This proves the lemma without any assumption on the fixed height.

## 2. One excluded pivot guard per occupied ray

Translate O to zero. For ordinary balls write f(tu)=2 c·u t-t^2-R with R=||c||^2-r_ball^2 and unit u. On an occupied ray the positive-radius physical labels have ordered radii a_1<...<a_m. Each consecutive product a_i*a_(i+1) is positive and strictly increases with i on that ray. Choose a nonnegative scalar cut T and a pivot index p satisfying

    a_(p-1) a_p <= T <= a_p a_(p+1)

when the respective endpoint exists (use minus or plus infinity otherwise). The pivot label is **excluded from the final safe candidate set** and will be its guard.

Declare each label strictly before the pivot to be a near candidate and each strictly after to be a far candidate. If a true ball trace contains a near candidate of that ray and does not contain the guard, then the selected radius a_i<a_p and excluded radius a_p have weighted strict-score difference

    a_p f(a_i u)-a_i f(a_p u)=(a_p-a_i)(a_i a_p-R)>0.

Therefore R<a_i a_p<=a_(p-1)a_p<=T. If a true trace contains a far candidate a_j>a_p and excludes the guard, the reversed weighted sign requires

    R>a_p a_j>=a_p a_(p+1)>=T.

Both comparisons are strictly on the opposing sides of the single common scalar T, including when consecutive products equal T. Thus **no mixed near/far trace selecting candidates while excluding all guards is possible**. The selected candidates need not themselves occupy distinct rays; each uses its own ray's same guard, and the guards do not belong to the final candidate stock. A singleton ray simply contributes its one excluded guard and no candidates.

If the apex O is itself a physical label, place it in the near-candidate pool. Any ball trace selecting it satisfies R<0<=T, independent of other comparisons. The apex is never a pivot on a ray and is counted once. This includes the case in which the eventual near triple contains the apex. If it is not selected as part of a triple, its extra constraint is irrelevant to the necessary mixed-orientation contradiction.

## 3. All desired cut sizes and construction of the safe five

Initially choose T=0 (or any sufficiently small positive T below all adjacent products for ordinary balls). Every ray has its first label as guard, so no positive-radius near candidates exist. As T crosses the sorted adjacent-product thresholds, let the guard on the corresponding ray advance by one, from p to p+1. Its previous label becomes a near candidate and the former first far candidate becomes the new guard. Thus exactly one far candidate changes to the near count per event; the total number of candidates is always constant.

To handle equal adjacent products across different rays, order their events arbitrarily, retain T equal to their shared value, and perform any chosen prefix of their advances. The inequalities defining each pivot remain weakly true at both endpoints, while every selected/excluded score comparison is strict. Since each ray's adjacent products strictly increase for ordinary balls, no within-ray order conflict arises. At the end, every ray guard is its last label, all other positive-radius labels are near, and none are far. If the apex is present the near count starts at one and stays one larger throughout; otherwise it starts at zero. In either case the total candidate count is exactly N-r because one physical label per occupied positive-radius ray is excluded as guard, and the apex, if any, is counted in N and retained among candidates.

For R^3 when N-r>=8, pick the stage with exactly six near candidates. At least two far candidates remain. From these six near candidates choose a triple Q absent in their six-point restriction by Section 1. Form S=Q together with any two far candidates. All the guards are outside S. The all-near triple Q cannot be a true triple of the enlarged stock, since such a trace would restrict to the very same three selected labels in the near bank. There are only two far labels in S. Every other triple contained in S is mixed and impossible by the two opposing strict inequalities in R. Hence S is a genuine safe five of the full stock.

For R^4 simply choose seven near candidates instead, use the seven-point balanced absence lemma, and two far candidates. This requires total candidate count at least nine. Nothing else changes.

## 4. Fixed convex height on the rays

Let h be fixed, convex along every segment of each ray from O. For radii 0<a<b on a ray u define the secant-intercept threshold

    W(a,b)=h(O)-[b h(a u)-a h(b u)]/(b-a).

By convexity W(a,b)>=0. Put R=-f(O) for f(p)=a_linear·p+b_intercept-h(p). Subtracting the weighted pair scores shows that selecting the earlier label and excluding the later requires R<W(a,b); the reverse requires R>W(a,b). The scalar W is monotone in each endpoint separately: for fixed b it equals h(O)-h(bu)+b times the secant slope from a to b, and that secant slope is nondecreasing in a; for fixed a it equals h(O)-h(au)+a times the secant slope from a to b, nondecreasing in b. Thus W(a_i,a_p)<=W(a_(p-1),a_p) before the pivot, and W(a_p,a_j)>=W(a_p,a_(p+1)) after it. Also the adjacent thresholds are nondecreasing along every ray, even if some are equal. This is all the proof needs.

At T=0 one may perform no zero-threshold advances initially. Sort all adjacent thresholds, preserving their own ray order whenever equal; when they tie, retain T at their common value and advance any prefix of the tied events consistent with those within-ray orders. Every pivot still satisfies the same weak endpoint conditions. The apex if selected still requires R<0<=T. All mixed guards and the count argument survive without change. No false strict inequality is asserted at a threshold: all strictness arises from the physical selected-versus-excluded score assumptions themselves.

## 5. General target-cardinality extension and additive safe unions

For reference the same argument applies to arbitrary target trace size k>=2 in dimension d<=2k-2. Choose a near bank of n_0=max(2k,d+3) labels; then 2k<=n_0<=2k+1 and its affine dependence space has dimension at least two. The connectedness argument with the two sets of vectors having at least k+1 positive or k+1 negative entries gives a nonzero dependence with each sign at most k. Because n_0>=2k, enlarge its forbidden selected side to exactly k using zero coefficient labels, preserving all opposite exclusions. This yields an absent size-k trace for a fixed affine-minus-height family. If N-r>=n_0+k-1, choose this near bank and k-1 far labels, obtaining a safe set of size 2k-1 by exactly the mixed-score argument. In particular k=3,d<=3 recovers N-r>=8 (using six near labels) and k=3,d=4 recovers N-r>=9.

More generally for each attainable near/far candidate split, any safe subset of the near bank for the target trace cardinality and any safe subset of the far bank for the same threshold combine to a safe subset of the full stock. All mixed traces are impossible, uniform over the permitted score class; all pure traces would imply a forbidden pure trace in one of the restrictions. This is an additive omission principle requiring just one guard per occupied ray and one global pivot threshold, not one distinct guard pair per selected candidate. We do not claim an unrestricted global safe-set bound from this composition.

## 6. Exact physical controls and replay

The solver-free Python checker verify.py implements the event sort and exact pivot indices directly; every adjacent product, threshold tie, candidate cardinality, guard exclusion, near/far comparison, and balanced null-vector sign and height identity are checked over rational arithmetic. It then computes the independent true ordinary-ball catalogue (score extreme rays and Gordan minimal signed circuits) on each real R^3 stock and directly verifies that the predicted five contains no actual three-trace. The controls explicitly include the two formerly unresolved seven-ray profiles (2,2,2,2,2,3,3) and (2,2,2,2,2,2,4) without an apex, and the profile (2,2,2,2,2,2,3) with apex; arbitrary eight-ray singleton/multilabel profiles; identical product ties with and without the apex; sharper fourteen-site six-ray and fifteen-site seven-ray stocks. The R^4 control independently computes support-minimal signed dependencies in six-dimensional score space and checks all ten protected triple signs are impossible. Actual coordinates are rational unit-direction multiples, not synthetic abstract patterns.

All output records include pivot guards, near-bank/far-pool labels, rational balanced dependence, actual predicted safe five, and exact underlying physical verification data. The earlier eight-pair sharp stock (in abc-c5-radial-pair-guards) proves the matching lower exemplar at sixteen sites on eight rays: 156 actual strict ball triples, 234 safe fives, zero safe sixes and exhaustive coverage of all 8,008 six-subsets. That prior stock and replay are unchanged and need not be duplicated here.

Run python verify.py using only the Python standard library. The certificate's manifest pins all inputs/sources and deterministic replay output. The broader sixteen-point unrestricted open problem still has its previous 11/12 status.
