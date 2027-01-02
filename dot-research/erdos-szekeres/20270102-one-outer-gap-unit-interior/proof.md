# Arbitrarily many unit-cost interior points in one actual outer x-gap

Let P actual finite GP planar stock, all strict interior points lie consecutively in ordering between two adjacent convex hull vertices l and r (one outer x-order gap). Every actual interior point cost exactly1; each actual outer vertex arbitrary nonnegative integer cost. Then original main path_dual D(t) satisfies sum_i 2^(-t_i)<=D(t)+1. Any number of actual interiors in this single gap, no assumption on their own geometry/convex position. Not arbitrary costs in interior or several gaps. k=0 convex theorem, k=1 prior single-interior arbitrary theorem; assume k>=2 interior points h_1<...<h_k.

## 1. Actual level ordering and span

Let n0 outer hull count, compressed outer indices p_i=1..n0, left neighbors before block number k0 (so l has index k0, r k0+1). Use actual integer legal E_i,S_i,D(t). Outer a_i=E_i-p_i,b_i=S_i-p_i. For each actual inner h_j define
    K_j=E_hj-(k0+1)=S_hj-k0
by its cost1.

Every pair of outer endpoints may ignore all inner points, giving true H-1>=compressed index difference; hence ordered outer b_i<=a_j. Every pair left outer i and inner h_j may use all actual outer points from i to l plus h_j (h_j x-extreme), fully convex, H-1>=k0+1-p_i; thus actual b_i<=K_j. Every pair h_j and right outer i similarly using h_j plus actual outer suffix through i, fully convex, H-1>=p_i-k0, hence K_j<=a_i.

Any actual interior pair h_i<h_j has U>=1,C>=1, H>=2, giving E_hj-S_hi=K_j-K_i+1>=H-1>=1 so K_j>=K_i. For any three consecutive actual inner h_i,h_(i+1),h_(i+2), GP makes this true 3-point convex subset with x-extreme endpoints, H_(i,i+2)>=3. Thus K_(i+2)-K_i+1>=2, or K_(i+2)>=K_i+1. Integer nondecreasing levels, each level at most two actual interiors. Span M=K_k-K_1>=ceil(k/2)-1=floor((k-1)/2).

If M exactly minimum: for even k=2a, exactly a consecutive integer levels each occupied by two, so K_1=K_2 and K_(k-1)=K_k. For odd k=2a+1, a>=1, exactly a+1 consecutive available levels (no skipped level, else capacity <=2a<k); exactly one singleton, all others double. At least one of first/last pairs repeats. If span above minimum, M>=k/2 already (integer).

## 2. Two side basic charges and required compensation

Color actual outer hull L/U, leftmost L,rightmost U. Let U_left count upper before cluster, L_right lower after. Supporting-chain lower bounds for each actual inner u>=#left lower, v>=#right upper. Put
    A=-1-K_1, B=K_k+n0-D.
The first inner's E>=left lower count implies A<=U_left; last inner's S<=D-right upper count implies B<=L_right. A+B=n0-D-1+M.

For each outer left i, actual b_i<=K_1, individual a_i>=alpha_i=-1-U_before, so actual fee t_i>=(A-U_before)_+ (call this its side-basic exponent). Right i actual a_i>=K_k and b_i<=gamma_i=D-n0+L_after, so t_i>=(B-L_after)_+. Charged LEFT global first L and first A upper vertices (if A>=0, all actually left) one-sided weight total1/loss A. Charged RIGHT global last U and last B lower vertices one-sided weight total1/loss B. Physically disjoint, all other losses nonnegative. For negative A or B use charge zero; gains integer slack >=1 over A+B. Thus outer weight <=D+1-M. Interior total actual weight k/2, need extra outer loss >=k/2-M. If M>=k/2 done. If either threshold negative already at least1 extra, enough since minimum M gap <=1. Assume only A,B>=0 and M minimal.

For a repeated first level K_1=K_2, we prove additional real LEFT loss >=1/2. Repeated last pair gives symmetric additional right loss >=1/2. These charges affect physically separate outer sides, no reuse. Then odd/even repeat classification supplies exactly required deficit (.5 or1).

## 3. Repeated first level pays half on left

Actual subinterval l,h_1,h_2 has exactly these three vertices, GP full convex, so E_h2-S_l>=2 ⇒ actual b_l<=K_2-1=K_1-1. The left neighbor basic exponent f_l=(A-U_before(l))_+ is either0 or1 since A<=U_left; 1 only when l U and A=U_left.

If f_l=0, actual slack propagation:
- Some earlier left b_i>=K_1 (actually =K_1 by incident bounds) gives ordered a_l>=K_1, so t_l>=1, extra loss>=1/2 at l.
- Otherwise all actual left b_i<=K_1-1, every charged LEFT has alpha_i>=K_1, so actual t_i>=alpha_i-b_i>=side-basic+1. Their total basic weight1 loses at least half. No duplicate counting of l.

If f_l=1 and an additional left lower hull vertex besides first endpoint exists, that uncharged L occurs before last upper l, U_before<=A-1, giving basic extra loss>=1/2. Otherwise all actual left vertices geometrically upper hull, including global first endpoint colored L, total basic left weight1. Here k0=U_left+1, K_1=-1-A=-k0. If h_1 below chord l,h_2, actual cup l,h_1,h_2 length2 ⇒ actual u_h2>=2. Thus actual K_2=E_h2-(k0+1)>=1-k0>K_1, contradict repeated level. GP excludes collinear. So h_1 above chord l,h_2.

Along actual consecutive upper hull vertices on left, slopes toward strictly interior h_1 strictly decrease (actual supporting upper edges). Hence every earlier left vertex i has slope(i,h_1)>=slope(l,h_1)>slope(h_1,h_2). For every interval [i,h_2], choose separating line through h_1 with slope strictly between slope(h_1,h_2) and those left slopes. All left outer and h_2 are strictly below this line, so h_1 actual exposed extreme. Every outer vertex remains extreme, h_2 is actual x-maximum. No other internal point (h_2 is second actual inner). Therefore whole actual interval [i,h_2] fully convex, H-1=actual full index difference k0+2-p_i. Thus actual E_h2-S_i>=k0+2-p_i, i.e. b_i<=K_2-1=K_1-1 for ALL left i. Each charged LEFT alpha>=K_1, actual fee at least basic+1, extra loss >=half total basic1. This proves repeated-first compensation even in hard boundary.

Repeated last symmetric via actual center inversion (x,y)→(-x,-y), swapping cup/cap and E/F and reversing order, preserves original D(t) and geometric intervals. Explicitly transformed block K'_j=D-n0-1-K_{k+1-j} (compressed outer positions reversed), so first repeat of reversal is last repeat and A'=B, B'=A. It charges actual right side only, independent of any left extra.

## 4. Conclusion and exact controls

If minimum-span even, both end repeats generate extra outer loss>=1, W_out+ k/2<=D+1. If minimum-span odd (k>=3), at least one end repeat generates extra >=1/2, same conclusion. If thresholds negative or M larger, already handled. This proves every integer heterogeneous outer-cost table in actual stated one-gap unit-interior family. Each compensation measured relative to its own one-sided charges, negative-threshold slack not reused, left/right disjoint.

`verify.js` generates actual strict convex parabolic hulls and 2..5 strict interior points by positive integer convex combinations, with all inside one actual outer x-gap (reject different gap, duplicate x, collinear triple). Outer sizes3..7, all outer color masks, seeded geometry; actual cup/cap endpoint subset enumeration, original D scan, BigInt exact dyadic sum. 248 actual GP clustered interior stocks and 119,296 heterogeneous outer cost vectors (0..3 exhaustive n0<=4, or 512 seeded 0..6 otherwise), all t_inner=1, all pass. Actual geometry and analytic proof independent of controls. Interior costs beyond1, multiple occupied gaps need additional span/compensation structure, not covered.
