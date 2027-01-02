# One positive-cost actual interior point, any number of zero-cost actual interiors

Let P be actual finite GP planar stock, every actual hull vertex of arbitrary nonnegative integer cost. Among actual strict interior points at most one h has positive fee s>=1; all other true interior costs 0. Then original main path_dual D(t) satisfies sum_i 2^(-t_i)<=D(t)+1. If no positive interior or no other zero interior, earlier exact all-interior-zero or one-interior-arbitrary theorems apply. This proves the weighted restricted-cost statement for arbitrary number of zero interiors plus one positive; does not alone give unrestricted fractional marginal cover when multiple positive interior costs allowed.

## 1. Compose through all zero interiors, compress only h

Retain outer L/U coloring, denote actual zero interior points X0, actual positive h separate. Let n0=n-1 (all actual points except h; includes X0), m actual index of h. For all i except h set compressed p_i=i-1_{i>h}, a_i=E_i-p_i,b_i=S_i-p_i from actual integer legal table D(t). Modified h a_h=E_h-m, b_h=S_h-(m-1), width s-1>=0.

For an actual non-h pair i<j, insert every actual strictly intermediate X0 index as a sequence of segment endpoints. Each closed subinterval with no h strictly inside is fully convex after excluding no points: its strictly intermediate points are original hull extremes, its endpoints (even X0) actual x-extremes. If a segment has h strictly inside, deleting h leaves a convex subset of all others, so H-1>=actual index difference minus1. Sum actual pair inequalities over segments; X0 have E=S and telescope. Thus E_j-S_i>=p_j-p_i. For a pair incident h insert all intermediate X0; each segment now has no positive interior strictly inside, so sum gives FULL actual index difference. Hence actual b_i<=a_j for all ordered pairs incl modified h. Full actual convex cross intervals still give strict margin b_i<=a_j-1.

Individual actual hull-chain bounds u_i>=L_before(i), v_i>=U_after(i) as prior proof. For all modified intervals
    alpha_i=-1-U_before(i)-X0_before(i)<=a_i,
    gamma_i=D-n0+L_after(i)+X0_after(i)>=b_i,
both nonincreasing. Use actual k_i=prefix max b and acceptable-interval intersection to obtain single integer k with t_i>=f_i(k) for every non-h, s-1>=f_h(k), as prior theorem. This only controls base fees; no arbitrary actual b_i<=k<=a_i claim. Put A=-1-k, B=k+n0-D so A+B=n0-D-1. Base deficits
    ell_i=(A-U_before-X0_before)_+,
    rho_i=(B-L_after-X0_after)_+,
    f_i=ell_i+rho_i.
At h d=d_L+d_R=f_h with d_L=(A-U_left-X0_left)_+, d_R=(B-L_right-X0_right)_+, so 2^-s<=2^-d/2.

## 2. Basic charges before first zero and after last zero

For every X0 actual t=0 forces f=0. At first X0, X0_before=0, so A<=U_before(first X0)<=U_total-1. At last X0, X0_after=0, so B<=L_after(last X0)<=L_total-1. This automatically excludes overflow thresholds. If either A or B negative, basic losses at least max(0,A)+max(0,B)>=A+B+1 suffice. Assume A,B>=0.

Charged LEFT: global first L and first A upper hull vertices, all strictly before first X0; X0_before=0 there, basic one-sided left weight sum1/loss A. Charged RIGHT: global final U and last B lower hull vertices, all strictly after last X0; X0_after=0, right basic weight1/loss B. Disjoint. All other point losses nonnegative. Need extra loss>=2^-s from the non-h stock to pay h actual weight; suppose contrary added loss <2^-s. Any base surplus or actual extra cost measured against these justified basic charges is sufficient if >=2^-s. Actual X0 points have loss0 and never claimed as paid outer loss; any inference forcing their t>=1 is impossible.

If a left neighbor l with f_l=0 has actual b_l<=k-1, either some prior b_i>=k so actual ordered a_l>=k forcing fee>=1, or all actual preceding/l b_i<=k-1. In the latter case need charged LEFT set within indices <=l; whenever used below, d=0 gives this if no X0 before h, and if X0 before h it follows from first-X0 location. Every charged LEFT alpha_i>=k (X0_before=0, first A U). All those costs gain >=1, half their basic total weight1. Similarly right f_r=0,a_r>=k+1 gives actual t_r>=1 if later a_j<=k, else all appropriate charged RIGHT (gamma<=k) extra unit. This is actual order propagation, not a common-k-in-actual-intervals assertion.

## 3. h between zero interiors: all simple

If at least one X0 before and at least one after h, first/last X0 bounds imply d_L=d_R=0. Both immediate actual neighbors l,r of h (in full original order) have f=0: if X0 themselves, t=0; if outer and an X0 exists earlier/later on its relevant side, the corresponding deficit zero, and opposite side zero by threshold bounds (if neighbor itself is extremal X0, f=0 directly). The actual three l,h,r are GP convex; strict b_l<=a_r-1. Either b_l<=k-1 or a_r>=k+1. Zero-neighbor propagation above yields extra loss>=1/2, contradiction. Charged sets lie before first zero / after last zero and hence within appropriate neighbor side.

## 4. h strictly before all X0 (right-side symmetric by actual center inversion)

Here X0_left=0; first/last X0 bounds imply B<=L_right, hence d_R=0. Every actual left neighbor/point is original outer (no X0). Actual immediate right r may be outer or X0.

4a. d_L=0. Immediate right neighbor f_r=0: if X0, t=0; otherwise U_before_r=U_left and A<=U_left, and right deficit zero by last-X0 bound. Left neighbor f_l=1 iff it is U and A=U_left; otherwise0. If both zero, actual nearest full cross edge + propagation yields half. If left boundary, any extra left L besides initial before last upper l has left deficit>=1; its uncharged base loss at least1/2 (not right charged, all charged RIGHT strictly after last X0). Otherwise every left vertex geometrically upper hull (initial endpoint on both), basic left weight total1. If h below actual lr chord, real cup l,h,r length2 versus base u_r>=1 (only global first lower before r, no zero before h/r); actual u_r>=2 forces a_r>=k+1 since alpha_r=k. f_r=0 propagation yields half (if r X0, its own actual fee cannot increase, so propagation necessarily all later right alpha charges). If h above lr, actual supporting upper slopes of all left vertices give strict separating line for h against every interval [i,r] outer/interior endpoint set (no X0 strictly inside; r may itself X0 x-extreme), so all actual cross intervals i→r full, strict b_i<=a_r-1. Either a_r>=k+1, propagation right, or all left b_i<=k-1, charged left half loss. Thus contradiction.

4b. d_L>0. Any extra left L besides first has ell>=d_L>=1, uncharged because right charged set lies after last X0; its base loss>=1/2, enough. Therefore all actual left outer geometrically upper except colored first endpoint. If r is X0, no X0 before r, U_before_r=U_left, so f_r>=d_L>0, contradict t_r=0. If r outer lower, it is uncharged (before first X0, not right charged), ell>=d_L, gives extra>=1/2, contradiction. Thus r actual upper, l actual upper (left endpoint on both); adjacent actual upper hull edge lr, h inside strictly below, real cup l,h,r length2. Since prior true lower count=1, u_r>=2 gives actual a_r>=alpha_r+1=k+d_L+1. Base f_r=d_L=d (right deficit zero). Putative total slack <2^-s<=2^-d/2 forces t_r=f_r exactly, else extra loss relative basic exceeds bound. Consequently actual b_r=a_r-t_r>=k+1. Every later actual a_j>=b_r by ordered pair constraints. Entire charged RIGHT lies after last X0 (thus later than r), each gamma_j<=k (X0_after=0), actual t>=rho+1. Their extra loss half total basic weight1 contradicts. No claim actual k lies in all original intervals.

Thus extra 1/2 or at least 2^-s always paid. Symmetric h after all zeros by center inversion (-x,-y) exchanging E/F, cup/cap, counts and A/B as prior addendum; modified h interval transforms exactly as in single-positive theorem, X0 remain zero. This proves all placements of one positive relative to arbitrary zeros. Charged sets and extra losses never count a point twice beyond its own basic loss.

## Scope and controls

Proof uses actual zero-cost intermediate telescoping plus real geometry only in an interval between h and its immediate actual neighbor endpoints (possibly zero interior x-extreme); no claim all outer intervals with interior points themselves convex. Exact GP coordinate control in verify.js on multiple actual interior stock instances, all other interior costs zero and one varying 1..16, original actual H by endpoint enumeration and original scan. Further multiple positive interior fees remain open.

Expanded exact control: 248 actual GP stocks with outer n=3..7 and 2–3 actual interior points, both placements for each outer color mask by seeded positive integer convex combinations; each interior chosen as sole positive cost 1..16, all others zero, outer cost vectors 0..3 exhaustive n<=4 or 256 seeded 0..5 for larger stocks; 2,478,080 exact original heterogeneous tables, all pass. Seed start 123456789, final 2439939616.