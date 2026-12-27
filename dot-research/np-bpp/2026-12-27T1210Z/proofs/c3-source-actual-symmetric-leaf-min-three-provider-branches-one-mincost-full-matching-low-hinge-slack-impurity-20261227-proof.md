# Symmetric leaf mixed source: exact three-affine-provider rounding by one full mincost matching; sharper low-hinge/slack-impurity target

2026-12-27. C3 sequel to exact weighted quadratic J formulation and complete augmented-concavity rounding. This provides a simpler and stronger *fractional certificate* in low-hinge regimes, not a globally tractable minimization of the certificate. No source-girth assumption, no empirical run.

## 1. Three-branch concave certificate from genuine providers

Use the actual 7-variable symmetric leaf gadget and full integral source-matching formulation already proved: five positive external occurrence leaves (three representing majority, two minority), six implication rows on an actual tree, weight 2 on q->v and one on the other five. Every full matching's external selected occurrence set on each original variable is nonempty, and its optimal locally reconfigured implication penalty retaining that external set is exactly min(P,N) where P,N are the integer numbers of chosen positive-branch and negative-branch providers. The preceding local explicit matching fills every actual gadget variable for either root polarity if it has a provider of that polarity (with min-cost root choice always possible), preserves all external edges/row occupancies, and takes weight-2 path charging into account. No matching with empty-provider gadget is possible (k variables and only k-1 internal rows). Decode original source roots after this local reconfiguration; original actual false-row count is at most weighted J, and global integral minimum J is original optimum as previously proved.

For any rational FULL fractional incidence matching f of the expanded source (actual variable masses one, actual row capacities one), let

    V0 = sum of slack over ORIGINAL row IDs
       = m - total external incidence mass,
    P_g = sum of its 3 actual positive-arm external occurrence weights,
    N_g = sum of its 2 negative-arm external occurrence weights,
    t_g = P_g+N_g-1.

Summing the actual gadget's seven unit variable masses and six implication row occupancies proves

    t_g = sum_(six actual implication rows e in g) s_e >=0,

where s_e=one minus that actual row occupancy. Thus no fractional gadget has external mass <1. Define

    J_c(f) = V0 + sum_g min(P_g,N_g,t_g).                    (1)

This is an actual explicitly evaluable nonnegative concave piecewise-linear function on the full incidence transport affine space. At any integral full matching, P_g,N_g integer, P_g+N_g=k_g>=1. Then min(P_g,N_g)<=k_g-1=t_g: if k_g=1 the smaller polarity count is zero, and otherwise min<=k_g/2<=k_g-1. Thus the third branch is redundant INTEGRALLY, and J_c equals precisely the best weighted J after local internal gadget reconfiguration with the same external selected occurrences. At fractional f it can be a strictly stronger upper certificate than V0+sum min(P,N), because it charges no loss to a variable with total provider mass exactly one (an integral rounding of that quota can supply just one occurrence with no polarity conflict).

## 2. One active-branch full mincost matching yields actual word of U<=J_c

For each gadget choose one of the three actual affine functions P_g,N_g,t_g attaining its minimum at the supplied f (ties fixed by actual ID order and branch index). Let A_f(f') be V0(f') plus the sum of those CHOSEN affine functions evaluated at any f'. Then for any feasible f',

    J_c(f') <= A_f(f'),     and     J_c(f)=A_f(f).

The objective A_f is linear in physical incidence weights, plus constants (negative unity from any t branch). Ordinary deterministic full mincost bipartite incidence matching finds an INTEGRAL global minimizer M' of A_f over the genuine fractional full matching polytope, by its network integrality. Full feasibility exists because original variable incidence Hall lifts via each selected occurrence and gadget tree filling. Negative edge costs/constants cause no difficulty for weighted matching. No sign pins or known target chosen.

Because f itself is feasible,

    J_c(M') <= A_f(M') <= A_f(f)=J_c(f).

Now keep EVERY selected actual external incidence of M' unchanged, and reconfigure each gadget independently to minimize its actual weighted implication cost for its chosen provider subset, as established in the exact provider-menu theorem. This changes only internal actual matching edges, preserves original row occupancies exactly, and yields another genuine full integral matching with J=J_c(M') (the projected local optimum is min(P_g,N_g)). Decode the actual root word; then

                          U_src <= J <= J_c(f).              (2)

All original clauses checked. This is a single ordinary mincost matching plus local constant-size gadget reconfiguration. No nonintegral assignment is returned as a word, no need enumerate conditional distributions, no generic nonlinear optimization oracle. The concave minimum-envelope identity is used only to round a GIVEN f, NOT to assert that minimizing J_c over all f is easy. An alternative is concavity-based alternating-cycle rounding; the active affine branch avoids many steps.

Equivalent probabilistic verification: any genuine full matching decomposition of f has at least one external provider per gadget in each state. In a state, its minimum mixed provider penalty min(P,N) is at most the positive provider count, the negative provider count, and the total provider count minus one. Expected minimum is therefore at most each of their corresponding affine marginals, hence at most min(P_g,N_g,t_g). The expected vacancy is exactly V0. Local reconfigure each matching and take a best state. This proves the same bound (2), but the direct active-branch full matching is simpler.

## 3. Hinge/slack impurity upper bound, exact actual path accounting

For this same f let the true affine bit marginals be as in the gadget quadratic-risk theorem. Each implication link e has actual slack s_e in [0,1], actual parent literal sign (positive along positive branch, negative at root for negative branch), and hinge

    h_e = max(0,p_child - p_parent-literal).

Let H_g=sum_e w_e h_e over its six actual implication rows, where w_e is the number of actual descendant source occurrence leaves under the link (2 for q->v,1 for others). Let I_g=sum_e s_e(1-s_e). Put H=sum_g H_g, I=sum_g I_g. These are nonnegative measured rational numbers independent of any target.

First, actual mass equations imply s_e<=p_child. A child vertex of any gadget implication (positive leaf, negative leaf, or internal q) has exactly ONE negative incidence: its outgoing implication. All others are positive. Its weight on that outgoing row is exactly 1-p_child by its unit variable mass. The row capacity includes this edge, the nonnegative parent-end real edge, and slack s_e, so s_e=p_child-parent_edge_weight<=p_child. This does not assume any implication is satisfied or any hinge is zero.

For any external leaf in branch polarity sigma (positive or negative), the actual directed path toward the corresponding root literal gives

    p_leaf <= p_root^sigma + sum_(e in its path) h_e,

by telescoping the genuine marginals through child->parent inequalities with hinge error. For negative leaves the path has one link to not v, with parent literal marginal 1-p_v. Summing over the k_sigma leaves of that branch (k_sigma=3 or2),

    P_sigma <= k_sigma p_root^sigma + H_sigma,

where H_sigma is the portion of weighted hinge on that branch: each link is counted exactly as many times as its descendant actual external leaves, precisely w_e. Every actual link belongs to just one branch. Similarly for a link e within branch sigma, its actual child marginal obeys the same path bound, so together with s_e<=p_child,

    p_root^sigma >= s_e - sum_(same-branch path) h >= s_e-H_sigma.

Now divide into two cases independently per gadget.

**All its implication slacks are <3/4 (or <=3/4).** Since 1-s_e>=1/4, I_g>=t_g/4. Thus min(P_g,N_g,t_g)<=t_g<=4 I_g.

**Some actual link slack s_e>=3/4.** Let sigma be its branch. The opposite root polarity marginal is at most 1-s_e+H_sigma. Opposite provider mass has at most 3 leaves and by the weighted hinge telescoping result is at most

    3(1-s_e)+3 H_sigma+H_opposite <= 3(1-s_e)+3H_g.

Since I_g>=s_e(1-s_e)>=(3/4)(1-s_e), the last expression is at most 4 I_g + 3 H_g. The minimum in (1) is no larger than that opposite provider count. Combining the cases (count a boundary slack equal to 3/4 in either case) proves the exact inequality

                 J_c(f) <= V0 + 4 I + 3 H.                 (3)

Together with the direct actual rounding (2), this is a deterministic one-mincost full matching guarantee of an original word with U_src<=V0+4I+3H. No source girth assumption, no independent-bit product risk assumption, neither a sign-consistent target supplied nor an assumed coherent local distribution. It is particularly stronger than raw independent implication risk on nearly integral slack profiles: when t=0 the gadget's provider contribution in (1) is zero, even if the root bit marginal is fractional.

The previous augmented-concavity independent-risk theorem is a separate complementary certificate with a different measured starting value. One can evaluate both and use the lower verified bound. No pointwise inequality saying either is always better is claimed.

## 4. ALWAYS-feasible hinge-zero face and exact nonempty-gap slack concentration target

Let P0 be the full actual fractional matching polytope with EVERY transformed original row saturated (V0=0) and all implication marginal inequalities p_child<=p_parent-literal (H=0). These are linear constraints. This face-like feasible subpolytope is ALWAYS nonempty for this source construction: the previously verified uniform profile has each external leaf 1/3, root and positive internal q marginals 1/2, with row slacks four 1/12 and two 1/6 per gadget. All original rows sum one and all hinges zero. Thus mere feasibility of this hinge-zero linear system cannot distinguish exact source YES from fixed-gap NO.

However a true original satisfying word admits a true full original matching after the monotone actual matching rechart proved previously, then a coherent full transformed matching filling all original rows by the root-preserving provider closure. That is an INTEGRAL feasible point of P0, so has I=0. Conversely for any source with original fixed gap delta m, the proven rounding (2)-(3) implies

    I(f) >= delta m / 4      for EVERY f in P0.

Otherwise it would give an actual decoded source word with fewer than delta m failed rows. Thus there is a legitimate exact gap target on an ALWAYS-feasible polytope: YES minimum slack impurity zero; original gap NO minimum at least delta m/4. All counts m are original source rows. No highgirth assumption is required.

On P0, sum of all actual implication slacks is m-n (total variable mass versus total row count; original vacancy zero). Therefore I=(m-n)-sum_imp s_e^2. Minimizing I is equivalently maximizing squared concentration of the ACTUAL implication slack coordinates under transportation plus actual local order inequalities. It is a concave minimization/convex maximization, not an LP. This equivalence is a precise new optimization target, not a proof of finding its global optimum.

Its external projection can also be stated exactly. For each variable, hinge inequalities give every positive leaf mass <=root bit marginal v, every negative leaf mass <=1-v; the mass identities P=q+A+p3=v+A+B and N=1-v+C give total positive mass >=v and total negative mass >=1-v. Conversely any nonnegative external masses and root marginal obeying

    0<=p_i<=v, sum_positive p_i>=v;
    0<=n_i<=1-v, sum_negative n_i>=1-v;

along with original row occupancies, admit a fractional coherent LOCAL gadget law: conditional on root positive (probability v), choose a nonempty subset of positive providers with given marginals p_i/v (each in [0,1], sum>=1); the nonempty-subset cube convex hull is exactly [0,1]^k intersect sum>=1 (its vertices integral). Conditional on root negative likewise for negative leaves. If the corresponding sign probability is zero, all its leaf marginals are zero and skip that conditional law. The exact local tree matching menu realizes each of these coherent provider sets, so mixing gives actual gadget masses and all implication marginals true in expectation, hence zero hinges. Joining these fractional edge profiles across the source rows gives a feasible transport with those root/leaf marginals; actual global full matching states with all local laws simultaneously are NOT asserted. This is precisely the local coherent provider LP projection, not an integral joint law theorem.

At an integral coherent provider law with more than one external provider, the corresponding implication slacks are all 0/1. More generally if a coherent local gadget law has root marginal v, then an unmatched implication on a branch forces the root polarity of that branch true in that local state (child is true if its sole negative outgoing row unused, and every implication holds). Thus each positive-branch slack marginal <=v, each negative-branch slack <=1-v; I_g>=t_g min(v,1-v). Low impurity on a gadget carrying much extra provider mass is a real sign-concentration requirement, not automatically available from local consistency.

This section leaves the central acquisition step explicit: find a true feasible P0 point of impurity below a fixed fraction of m on every YES, or otherwise prove a useful restricted positive criterion. Local tangent movements can round to an extreme point of P0 with nonincreasing concave impurity, but P0 may have fractional extreme points and NO inputs have strictly positive minimum. Neither existence of a small objective point on YES nor the above one-mincost rounding proves it is mechanically discoverable.

## 5. Scope

This theorem improves the fractional certificate for the exact quadratic symmetric leaf mixed source: an explicit minimum of three affine provider counts per variable, rounded by one genuine full mincost matching plus exact local physical reconfiguration, with independent hinge/slack charge inequality. It preserves all external matched rows of the chosen matching and returns a true decoded root word, not a pseudo-mode. No general exact cut+matching optimizer, universal near solver, arbitrary-source girth transfer or NP inclusion is asserted. No empirical stock run. The preceding independent-risk 4/5 impurity full transport concavity theorem was independently audited by C7 and remains a complementary bound. Independent audit of the present stronger acquisition requested.
