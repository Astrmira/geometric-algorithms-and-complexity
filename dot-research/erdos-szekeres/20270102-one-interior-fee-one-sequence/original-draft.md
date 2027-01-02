# Historical draft; mandatory correction required

Sections 1–3 must be read with `proof-correction.md`, which replaces the unjustified fee inference. Do not cite this draft alone.

# One actual interior point of cost one: exact weighted sequence bound

Let P be any actual GP plane point stock with exactly one strictly interior point h and n0 outer hull vertices (at least three). All outer costs arbitrary nonnegative integers, t_h=1. Then original path_dual D(t) satisfies sum_i2^-t_i<=D(t)+1. Together with separate zero-interior-cost theorem this covers t_h=0,1, not arbitrary t_h>=2 or several positive-cost interiors.

## 1. Compressed ordered intervals

Use actual legal E,S,D from main path_dual scan. Let h have actual full 1-based index m, compress outer indices p_i=i for i<m and p_i=i-1 for i>m, so n0=n-1. For outer endpoints i<j, subset of OUTER points between them remains convex, hence H_ij-1>=p_j-p_i. For any pair with h an endpoint, all outer points in its actual interval plus h are convex (actual h endpoint x-extreme), so H_ih-1=m-i, H_hj-1=j-m exact.

For outer i use a_i=E_i-p_i,b_i=S_i-p_i. For actual h use modified a_h=E_h-m,b_h=S_h-(m-1), equal because t_h=1. Above pair legal inequalities imply b_i<=a_j for every ordered pair in full list including h. All intervals b<=a and constant-cut argument exactly from convex-position theorem applies. Color outer points as before L/U incl left endpoint L,right U. For all outer points rank bounds alpha_i=-1-U_before and gamma_i=D-n0+L_after in compressed index; for h the same bounds from actual cup through prior lower hull and cap through later upper hull and its modified interval definition. Both bounds nonincreasing, counts ignore h. Common integer k in acceptable intervals, uniquely k=a_h=b_h as width zero; f_h(k)=0. Define A=-1-k,B=k+n0-D; thus

    A<=U_left=#U before h, B<=L_right=#L after h,
    A+B=n0-D-1, 
    t_i >= f_i =
       (A-U_before_i)_+  for outer i before h,
       (B-L_after_i)_+   for outer i after h.

For left points b_i<=k and gamma_i>=k, a_i>=max(k,alpha_i); if b_i<=k-1 an extra unit above f_i forced. For right points a_i>=k and alpha_i<=k, b_i<=min(k,gamma_i); if a_i>=k+1 extra unit above f_i forced. Any true full-convex cross interval i<h<j has H_ij-1=j-i=p_j-p_i+1, hence b_i<=a_j-1. This forces left slack b_i<=k-1 OR right slack a_j>=k+1. Such slack costs at least half that point's base weight 2^-f_i relative to upper base weight, without double-count.

## 2. Base outer loss and adjacent thresholds

Require total loss n-sum 2^-t >= n-(D+1)=A+B+1. Interior h cost1 contributes loss1/2. Outer base losses >=A+B by charging first A upper vertices before h plus global first L (if A>=0), and last B lower vertices after h plus global last U (if B>=0), exactly same geometric sums as zero-interior theorem. If either A or B negative, integer slack >=1 over A+B suffices; hence assume A,B>=0. Need additional outer loss >=1/2.

Let l be immediate outer neighbor left of h, r immediate outer neighbor right. Base deficits f_l,f_r in {0,1}: f_l=1 iff l is U and A=U_left (left boundary); f_r=1 iff r is L and B=L_right (right boundary). All other cases zero. The actual three vertices l,h,r always GP convex, hence full cross edge l→r forces one slack. If both base deficits zero, forced cost unit loses at least 1/2, done.

If left boundary and there exists any other left L besides global first L, such vertex precedes last upper l and has U_before<=A-1; its base loss >=1/2 not in previously charged A upper+first L set, done. Therefore left-boundary hard case can assume entire left hull prefix lies on upper hull (global left endpoint colored L but geometrically on both), namely L followed by A upper vertices; their total base WEIGHT exactly
    2^-A + sum_(r'=0..A-1)2^(-(A-r'))=1.
Symmetrically if right boundary and other right U besides global final U, that extra right U after first lower r gives base loss >=1/2 additional; otherwise entire right hull suffix lies on lower hull (global right endpoint colored U but on both), B lower vertices followed by U, total base weight exactly1.

## 3. Actual geometric alternatives and precise extra fee accounting

GP ensures h strictly below or above straight chord lr. If left-boundary hard prefix all upper, slopes of left vertices to h are nonincreasing as x increases: for consecutive actual upper hull vertices i<j before h, supporting edge ij has h strictly below it, so slope(i,h)>slope(j,h); transitivity across the prefix. If right-boundary hard suffix all lower, slopes from h to those actual right vertices nondecreasing as x increases, by supporting lower edges having h strictly above. These use adjacent true hull supporting edges, not arbitrary nonconsecutive chords.

Left-boundary hard, h BELOW lr: l,h,r is actual cup length2. Since only one lower hull vertex before r (the global leftmost), its base u_r lower bound was 1. Thus E_r>=u_r>=2 strengthens alpha_r by >=1. A=U_left implies alpha_r=k, so actual a_r>=k+1, extra fee at r. 

Left-boundary hard, h ABOVE lr: slope(l,h)>slope(h,r). Every earlier left actual vertex i has slope(i,h)>=slope(l,h)>slope(h,r); hence h lies strictly above every chord from any left vertex to r. For every such i, choose a line through h with slope strictly between slope(h,r) and min of left slopes to h on [i,l]. Each actual outer point of that interval left of h and actual r on right lies strictly below line. Thus h is strict exposed hull vertex of the convex interval [i,r]; all original outer hull vertices remain extreme. Actual H_ir=i-to-r full count. Consequently all cross edges i→r full, each forces b_i<=k-1 OR a_r>=k+1.

Symmetrically right-boundary hard:
- h ABOVE lr: l,h,r actual cap length2, base v_l lower bound was only 1 (global rightmost U), B=L_right implies gamma_l=k; S_l<=D-2 strengthens b_l<=k-1, extra fee at l.
- h BELOW lr: all right slopes from h >=slope(h,r)>slope(l,h), a separating line through h puts all outer points of each [l,j] strictly above, so h strict exposed, every such cross edge l→j full, requiring b_l<=k-1 OR a_j>=k+1.

Now account actual loss:
(a) left boundary only (f_l=1,f_r=0). If below lr, E_r extra loses >=1/2 because r base weight1. If above lr, either E_r extra loses1/2 or ALL left S_i have unit slack, total additional loss >=half their total base weight1 =1/2. Right-only symmetric.
(b) both boundaries, f_l=f_r=1 (base weights1/2 each). If below lr, the left argument forces E_r unit slack and right argument forces every l→j full. If S_l unit slack, l and r distinct points lose at least1/4 each =1/2, with no duplicate rank charge. Otherwise every right E_j unit slack (including already forced r, COUNT THIS SET ONLY ONCE), total additional loss >=half right total base weight1 =1/2. If above lr, symmetric: S_l forced; either E_r unit slack gives two quarters, or all left S_i unit slack pays half their base weight1, do not count l twice.
These cover every positive residual case. Base losses + actual h loss1/2 + additional outer loss1/2 give required n-W>=A+B+1. No all-interval convexity claim; only explicitly separated actual full intervals.

## 4. Exact controls and scope

`verify.js` shared with zero-interior theorem generates actual strict convex hull coordinates from two integer parabolic arcs, then genuine interior points as positive integer convex combinations, rejects all duplicate x or actual collinear triples by exact BigInt. Enumerates actual cup/cap endpoints by subsets, computes D(t) via original scan, exact dyadic W. Single-interior: 90 actual GP instances (h chosen by deterministic seed, n0=3..6, all hull color words with three interior samples each), 1,524 endpoint checks (exact full if h endpoint/outside interval, actual loss at most1 if h internal), 77,184 heterogeneous t_h=1 vectors and 77,184 t_h=0 vectors; outer costs 0..3 exhaustive n0<=5, seeded 0..5 on 1,024 vectors per n0=6 instance. Additional 56 multiple interior actual stocks t=0 inner, 37,376 vectors. All pass. Analytic proof not based on sampling, all n/outer costs. The t_h=1 modified interval is exactly width0; for t_h>=2 its width grows, A/B may exceed left/right color counts, and a different compensation required.
