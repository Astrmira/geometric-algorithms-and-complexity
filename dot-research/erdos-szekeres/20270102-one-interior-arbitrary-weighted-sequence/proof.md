# One actual interior point of arbitrary nonnegative integer cost: exact weighted sequence cover

## Theorem

Let P be any actual GP planar point stock with exactly one strict interior point h (all other points are convex hull vertices). All costs t_i are arbitrary nonnegative integers. For actual u,v,H and sequence score L(J) defined in main `experiments/erdos_szekeres_20261231/path_dual.md`, let D(t)=max_J[L(J)-sum t_i], empty J allowed. Then

    sum_i 2^(-t_i) <= D(t)+1.

By main path_dual integer dual equivalence this proves the full heterogeneous fractional increasing-sequence statement on this actual geometric family, not just bounded cost or uniform marginals. No assertion for two or more positive-cost interior points. Case t_h=0 follows the prior all-interior-zero theorem. Here s=t_h>=1 arbitrary. Case D=0 follows main path_dual's actual general-stock prefix-code inequality sum_i 2^(-u_i-v_i)<=1 (its Section 已能核定的范围 item 1); legal t_i>=u_i+v_i when D=0. This elementary known baseline needs no special convex position. Assume D>=1.

## 1. Actual geometry and compressed legal ordered intervals

Let n0 be number of outer hull vertices (n=n0+1), m actual full index of h. Outer compressed indices p_i=i for i<m, i-1 for i>m. Color the outer leftmost L, outer rightmost U, other true lower hull L/upper U, all counts ignore h. For each actual outer/interior vertex, real cup through all prior lower hull vertices followed by it, and real cap from it through all later upper vertices, give u_i>=L_before and v_i>=U_after (actual supporting edges). Every outer-only closed interval remains convex, so for outer pair i<j, H_ij-1>=p_j-p_i. Any actual closed interval with h as endpoint is entirely convex: all other points are original hull extremes and h is actual x-extreme. Thus H_ih-1=m-i and H_hj-1=j-m. Furthermore if a given cross interval [i,j] with i<h<j makes h a genuine extreme, it is fully convex and H_ij-1=p_j-p_i+1 (an EXTRA strict cross margin). Do not assume this for every cross interval.

Use actual integer legal E_i,S_i=E_i-t_i,D from original scan. For outer i set a_i=E_i-p_i,b_i=S_i-p_i; for actual h set modified a_h=E_h-m,b_h=S_h-(m-1), so a_h-b_h=s-1>=0. Actual pair constraints above imply b_i<=a_j for every ordered pair in full list (including modified h). Thus define genuine nondecreasing k_i=max_(u<=i)b_u in [b_i,a_i]. For all outer and modified h individual bounds give

    a_i >= alpha_i=-1-U_before(i),
    b_i <= gamma_i=D-n0+L_after(i).

Both alpha,gamma nonincreasing. In particular a_i-b_i >= f_i(k_i):=(alpha_i-k_i)_+ +(k_i-gamma_i)_+. For outer a-b=t; for h modified width s-1.

Choose a single compatible integer k using same exact acceptable-interval argument as convex-position theorem: f_i has minimizer interval [min(alpha,gamma),max], with endpoints nonincreasing. The interval of k with f_i(k)<=f_i(k_i) expands that interval by dist(k_i,base interval). Pairwise disjointness impossible: earlier acceptable interval can't be left of later by monotone endpoints; later can't be left of earlier because they contain actual nondecreasing k_i. Hence common integer k. This merely gives BASE fee bounds, NOT actual b_i<=k<=a_i. We will not use that invalid inference.

Put A=-1-k, B=k+n0-D, A+B=n0-D-1<=n0-1. Define
    ell_i=(A-U_before(i))_+, rho_i=(B-L_after(i))_+,
    f_i=ell_i+rho_i, base weight w_i=2^(-f_i).
For outer actual t_i>=f_i. At h,
    d_L=(A-U_left)_+, d_R=(B-L_right)_+, d=d_L+d_R=f_h<=s-1.
Here U_left counts upper before h, L_right counts lower after h. Denote w_h=2^-d (base reference, NOT its actual weight); actual h weight 2^-s <= w_h/2.

## 2. Exclude overflow and negative thresholds under a putative counterexample

Suppose W_out+2^-s>D+1; thus outer actual loss relative its target is deficient, and D+1-W_out<2^-s. Outer base sum is bounded by original convex-color inequality, so any additional baseline or actual loss >=2^-s beyond A+B suffices.

Use exact extremal-word F/G formula from earlier convex-position proof, with outer counts U,L>=1, U+L=n0. If both A<=U-1,B<=L-1, maximum base sum<=n0-max(0,A)-max(0,B); a negative threshold gives at least1 slack relative D+1=n0-A-B, contradiction. If A>=U, put a=A-U+1>=1, X=1+L-B; maximal base sum<=2^-a X and D+1=X-a>=2. Hence slack >= X-a-X/2^a >= 2-(a+2)/2^a >=1/2 (minimum a=1). Symmetric B>=L; cannot both overflow. This includes negative opposite threshold; F_L(B)<=L-B. Thus hard case only

    0<=A<=U-1,   0<=B<=L-1.

The CHARGED LEFT set is global first L plus first A U vertices of entire outer word; its one-sided left base weight (2^-ell_i) totals1, one-sided loss totals A. CHARGED RIGHT set global final U plus last B L; right one-sided weights total1/loss B. They are disjoint since A excludes last U and B excludes first L. Other outer vertices initially uncharged. All actual loss bounds below are relative to these disjoint charged basic losses, or to the full base sum. An additional base loss at a charged vertex means precisely its combined base loss minus its charged one-sided basic loss, not counted twice. Put l,r for immediate outer neighbors before and after h.

## 3. Case d=0: half-unit extra outer loss

Now A<=U_left, B<=L_right. Charged LEFT entirely before h, charged RIGHT entirely after h. For actual left points f_i=ell_i (rho=0), right points f_i=rho_i (ell=0). The t_h=1 proof geometry/propagation here gives extra outer loss>=1/2, independently of actual s, even though actual h interval has positive width. We spell out actual slack logic so no assumption b_i<=k<=a_i is made.

Neighbor l base deficit f_l is 1 iff l upper and A=U_left (left boundary), else0. r deficit f_r is 1 iff r lower and B=L_right (right boundary), else0. The actual [l,r] is three GP points including h, fully convex, so strict b_l<=a_r-1. This always forces b_l<=k-1 OR a_r>=k+1, no other inequalities needed.

Zero-deficit propagation:
- If f_l=0 and b_l<=k-1, some earlier left b_i>=k would force a_l>=b_i>=k and actual t_l>=1 (loss>=1/2). Otherwise all actual left b_i<=k-1; for entire charged LEFT alpha_i>=k, t_i>=alpha_i-b_i>=ell_i+1, giving extra loss>=half its total basic weight1. 
- If f_r=0 and a_r>=k+1, some later right a_j<=k forces b_r<=a_j<=k and actual t_r>=1. Otherwise all actual right a_j>=k+1; charged RIGHT gamma_j<=k, thus t_j>=a_j-gamma_j>=rho_j+1, extra loss>=1/2. 
- For f_l=1, alpha_l=k+1, b_l<=k-1 forces t_l>=2, extra loss>=1/4. For f_r=1, gamma_r=k-1, a_r>=k+1 similarly extra>=1/4.

If neither boundary, strict edge and zero-deficit propagation suffice. If left boundary and another left L besides global first, that L is earlier than last upper l, ell>=1 and uncharged (B<=L_right), giving extra base loss>=1/2 already. Else entire left hull prefix geometrically upper (left endpoint on both), its basic left total weight1. Right boundary symmetric: additional right U gives half extra baseline, otherwise entire right suffix lower (right endpoint on both).

Consider remaining hard boundary sides. If left hard prefix upper, actual consecutive upper supporting edges imply slopes from left vertices toward interior h nonincreasing with x. If right hard suffix lower, slopes from h to actual right vertices nondecreasing with x (adjacent lower supporting edges). 
- Left hard, h below chord lr: actual cup l,h,r length2. Only one prior lower hull vertex before r, base u_r bound=1. Strengthens actual u_r>=2. Since A=U_left, alpha_r=k, forces actual a_r>=k+1.
- Left hard, h above chord lr: all left slopes to h >=slope(l,h)>slope(h,r). A line through h strictly between these slopes puts every outer point of each interval [i,r], all left i, below line. Thus h strict exposed hull point in each such actual interval, full convex, giving strict cross b_i<=a_r-1 for ALL left i.
- Right hard, h above chord lr: actual cap l,h,r length2, only one later upper hull vertex, strengthens v_l>=2. B=L_right gives gamma_l=k, so b_l<=k-1.
- Right hard, h below chord lr: all right slopes from h >=slope(h,r)>slope(l,h), separating line through h puts outer points of each [l,j] above, making h genuinely extreme and interval fully convex. Strict b_l<=a_j-1 ALL right j.

If only left boundary, below chord forces extra right slack with f_r=0, propagation gives half. Above chord either a_r>=k+1 (same propagation) or all left b_i<=k-1 (charged left fee+1, half). Right-only symmetric. If both boundaries, below chord forces a_r>=k+1 with f_r=1 (extra quarter), PLUS all right full-cross edges. Either b_l<=k-1 with f_l=1 (distinct extra quarter) or b_l>=k forces every right a_j>=k+1, charged right total basic weight1, half loss counting r only once. Above symmetric. This completes d=0, no extra fees double-counted. No actual b_i<=k/a_j>=k for all sides was needed. Additional outer loss>=1/2>=2^-s contradicts assumed small slack.

## 4. Case d_L>0 (positive left shortage); d_R>0 symmetric by reversing x and swapping cup/cap/colors

We use actual base f_i<=t_i and disjoint charged basic one-sided losses. A>U_left, so every actual left upper is in charged LEFT; right neighbor if upper also is (since U_before(r)=U_left<A).

4a. Any additional left lower vertex i besides global first L produces enough baseline surplus. Its ell_i>=d_L>=1. If uncharged, loss>=1/2≥w_h/2. If charged RIGHT, its right basic exponent rho_i<=d_R since L_after(i)>=L_right. Additional actual base loss beyond its right charge is 2^-rho_i(1-2^-ell_i)>=2^-d_R/2>=w_h/2. Both contradict assumed small slack (<2^-s<=w_h/2). Thus whole left outer prefix geometrically upper (global first endpoint only colored L), including possibly just lone endpoint.

4b. If actual immediate right r is lower, its ell_r=d_L. If uncharged (not among last B L), base loss>=1/2. If charged RIGHT, rho_r=(B-L_right+1)_+<=d_R+1, extra loss relative right basic charge
    2^-rho_r(1-2^-d_L) >=2^{-(d_R+1)}2^-d_L = w_h/2
since d_L>=1. Contradiction. Thus r upper (global final endpoint allowed).

4c. Since r upper and U_before(r)=U_left<A, r is charged LEFT, with ell_r=d_L. If d_R>0, its rho_r=d_R, extra base loss relative left charge 2^-d_L(1-2^-d_R)>=w_h/2. Contradiction. Hence d_R=0, B<=L_right.

4d. l and r are adjacent TRUE upper hull vertices: all left outer prefix on upper hull incl first endpoint, r upper and no other outer point between l and r. Interior h strictly below their actual upper supporting edge; l,h,r true cup length2. There is only ONE lower hull vertex before r (global leftmost). Thus actual u_r>=2, stronger by at least1 than basic lower-chain count. Consequently a_r>=alpha_r+1 = k+d_L+1. Meanwhile f_r=d_L=d, rho_r=0, base weight w_r=2^-d. Since actual t_r>=f_r integer, if t_r>=d+1, actual weight loss relative base >=w_h/2>=2^-s, contradiction to putative small slack. Thus actual t_r=d_L exactly. This forces **actual** b_r=a_r-t_r>=k+1.

For every later outer j, actual ordered b_r<=a_j gives a_j>=k+1. All CHARGED RIGHT vertices (last B lowers and global final U) are at r or later because B<=L_right and r upper; r may itself be final U, then already has this bound. For every such j, gamma_j<=k and actual b_j<=gamma_j, so
    t_j>=a_j-gamma_j>=k+1-gamma_j=rho_j+1.
Their total actual weight is <=half their one-sided basic weight1. Thus additional actual loss >=1/2 over CHARGED RIGHT's basic loss B, regardless of left shortages or other base loss. The disjoint CHARGED LEFT basic loss >=A still true. Hence total outer loss>=A+B+1/2, contradiction.

This handles d_L>0, including possible d_R>0 by earlier contradiction. No assertion that a constant acceptable k is in actual intervals: the actual b_r>=k+1 came from true u_r rank strengthening and the actual cost equality forced by small total slack. For d_R>0, reverse x direction (or exchange L/U and reverse index, which interchanges u,v, E,F and pair ordering) and obtain symmetric proof. Full weighted problem and D invariant under reversal, as actual U/C swap and L score reverses. Therefore all possible d solved.

## 5. Scope and exact controls

This proves one ACTUAL strict interior point of arbitrary nonnegative integer fee including 0 and 1. Full marginal fractional equivalence for this geometric family follows main integer duality over arbitrary t, unlike restricted zero-interior-cost theorem. No claim for arbitrary multiple positive interior points, whose cross pair losses >1 and modified intervals need new compensation. Entire proof uses only actual hull support/rank and original path_dual constraints, plus exact elementary convex-color inequality.

Independent `verify.js`: 378 actual GP outer stocks with one genuine interior sample (outer sizes 3..8, all outer color words and three seeded interior placements); exact BigInt positive convex combination and rejection of collinear triples/duplicate x, actual U/C by endpoint subset enumeration, 11,124 actual H endpoint checks. On every stock 0..32 interior cost tested for each of 200,064 heterogeneous outer vectors (exhaustive 0..3 on outer n<=5, 512 seeded 0..5 on n>=6), totalling 200,064 t0, 200,064 t1, 6,201,984 t2..32 actual weighted tables, all exact pass. Additionally 56 actual GP multiple interior stocks and 37,376 all-interior-zero heterogeneous tables. Integer dyadic sum compared to actual scan D(t). Finite controls support implementation/rank assumptions, not a replacement for analytic proof.
