# Sharp downward-pair depth 1/3 on the union of two projected lines

## Statement and scope

A finite labeled support in three dimensions has positive weights with total mass 1; a downward cap is z <= a x + b y + c. For a substock S, let w(S) be its total mass, s(S) the maximum over its labels of the minimum cap mass in S containing that single label, and d(S) the analogous maximum minimum mass for a pair (repeated pair allowed for a singleton). The cap mass counts only labels in S.

If S projects into one affine line (possibly a single projected point), let omega(S)>0 denote the least total weight of its labels at any one distinct projected coordinate. Then
                         s(S)+d(S) >= w(S)+omega(S).            (1)
In particular for any disjoint partition of a full stock P into two nonempty parts A,B, each of whose projections is collinear, even if the two projection lines intersect or are nonparallel,
                 d(P) >= [1+omega(A)+omega(B)]/3.              (2)
For uniform N distinct projection coordinates (within each group suffices), the maximum pair depth in integer labels is at least ceil((N+2)/3).

The asymptotic constant 1/3 is sharp in this restricted geometric subclass. For every m>=1 a finite stock of 3m equally weighted distinct labels, all projected onto two parallel lines, has maximum pair mass exactly (m+1)/(3m). Neither this nor (1) proves any improvement of the unrestricted delta_down infimum, whose upper bound 3/14 is lower. The improvement is the complete sharp solution of the two-line projection subclass, including an optimal finite sequence.

## 1. One-line upper-chain inequality (1)

Choose a real affine coordinate x along the projected line. Downward cap restrictions are exactly z <= a x + c. At each projected x keep its highest label for purposes of building the upper convex hull chain; all labels, including the lower ones with the same projection, retain their original mass in cap counts. For any actual upper-chain vertex p put
 L_p=mass{x_i<=x_p}, R_p=mass{x_i>=x_p}.
Thus L_p+R_p=w+mass{x_i=x_p}>=w+omega. For a supporting upper-chain slope h at p, the line of slope h through p lies at or above every support label. Any downward cap containing p with slope a<=h contains every label with x<=x_p, by comparing the cap to the supporting line on that half-axis. If a>=h it contains every label with x>=x_p. Consequently s>=min(L_p,R_p).

For adjacent upper-chain vertices p,q in ascending x, the common upper supporting line passes through both. A downward cap containing them both with slope a<=h contains all labels x<=x_q; a>=h contains all labels x>=x_p. Hence
                  d >= min(L_q,R_p).                            (3)
The two caps of sufficiently steep positive and negative slope also give the corresponding extreme prefix/suffix traces on a finite support, but only the lower inequality is needed.

If all projection coordinates coincide, a cap containing the highest label contains all w, so s=d=w and (1) follows. Otherwise assume for contradiction s+d<w+omega. Since s<=d (pair containing a maximizer of s cannot be shallower than that singleton), no upper vertex can have both L_p,R_p<=s. Each does have one <=s, and at the leftmost vertex only L_p can be <=s (the other is w), while at the rightmost only R_p can be <=s. The assumption precludes s=w as well, since d>=s and omega<=w. Choose adjacent upper vertices p,q where the classification changes from L_p<=s to R_q<=s; intermediate collinear redundant upper vertices can be omitted. Then R_p>=w+omega-s and L_q>=w+omega-s. Equation (3) contradicts d<w+omega-s. This proves (1), entirely with actual labels and exact closed inequalities; repeated projected coordinates and nonuniform masses are included.

## 2. Two-line transfer and additional weight condition

For any partition into line-projection groups S_i, every cap containing an actual maximizer of s_i and of s_j in a different group has mass at least s_i+s_j. Every local d_i is at most the global d (for a singleton use a pair with another group). By (1),
 d>=s_i+s_j>=w_i+w_j+omega_i+omega_j-d_i-d_j
             >=w_i+w_j+omega_i+omega_j-2d.
Thus 3d>=w_i+w_j+omega_i+omega_j for every i!=j, proving (2) when there are two groups. The argument does not require a common parallel slope parameter or any assumption on other groups.

## 3. Explicit sharp geometry on two parallel lines

Work in integer coordinates using L=100m. Define three m-label clusters (indices k=0,...,m-1):
 A_k=(-2L+k,0,Lk+k^2),
 B_k=( 2L+k,0,Lk+k^2),
 C_k=(     k,1,-Lk+k^2).
The two projection lines are y=0 and y=1. For a cap of slope sigma along x, the two intercepts at y=0 and y=1 can be chosen independently, since a single affine plane has form z<=sigma x + c0 + (c1-c0)y.

To isolate a prescribed label k0 in a cluster, choose sigma=L+2k0 for A or B, or sigma=-L+2k0 for C, and put the relevant line intercept at its score z-sigma x plus 1/2. The exact score difference in that same cluster is (k-k0)^2. Thus precisely the selected copy of that cluster enters. For sigma>0 in the specified range near +L, every B score is strictly negative and every A score strictly positive; the score ranges are disjoint in that order. For sigma near -L the signs reverse. This follows by x shifts of 2L and k<L/100, or directly from the displayed scores. Intercepts +10L^2 and -10L^2 include or exclude all labels on the relevant line; all scores have magnitude <3L^2 in the slopes used.

* An A/B cross-cluster pair: isolate its A endpoint at sigma=L+2k0. All B scores are below the A threshold, and the y=1 intercept excludes C. Exactly m+1 labels.
* An A/C pair: isolate its C endpoint at sigma=-L+2k0. Intercept zero on y=0 takes all A and no B. Exactly m+1 labels.
* A B/C pair: isolate its B endpoint at sigma=L+2k0, hence excludes A; take all of C with the high intercept. Exactly m+1 labels.
* Two labels within A: sigma=-L, y=0 intercept zero and y=1 low yield all and only A. Within B use sigma=L. Within C use sigma=0, the y=0 low and y=1 high intercept. Exactly m labels in each nonvacuous case.

All these traces are strict, even the half-unit isolation intercept. The lower bound (2), with omega(A union B)=omega(C)=1/(3m), forces an integer maximum at least ceil((3m+2)/3)=m+1. Thus the actual maximum is exactly m+1. In particular the geometric construction is not merely a finite trace catalogue without coordinates.

## 4. Independent exact replay

Files A4-two-projection-lines-sharp-third-replay.js and A4-two-projection-lines-sharp-third-data.json. Node replay computes all explicit physical pair witnesses at m=1,2,5,11,33,64: 23,838 pair witnesses and 4,019,859 strictly signed stock comparisons. Every mask equals the intended full cluster plus isolated label (or same-cluster full mask). At m=1,2,5,11 an independent exact rational slope arrangement enumerates true pair minima (both intercepts free); ranks on each line group are computed from all signed score comparisons. The within-line pair depth for a slope is the larger rank; across the lines it is the sum of the two ranks. Between consecutive crossing event slopes the ranks are constant, and at an event a coincident score's inclusive rank is not smaller than on a neighboring slope interval. Midpoint mediants and the two unbounded intervals therefore cover all minima, allowing repeated projection coordinates, equal scores, and simultaneous events. In 40 additional independently weighted stocks with repeated projection coordinates and some one-coordinate groups, all one-line inequality and two-line inequality tests pass. Total exact oracle rank comparisons: 222,165. The proof of (1)–(3) and physical trace construction do not depend on empirical optimization or approximate numerics.

The preceding upper-face concentration proof yields a weaker non-sharp finite lower 1/3 when projected support lies entirely on the boundary of its planar hull. The present one-line inequality applies also to two intersecting lines (support can project into the hull interior), gives the exact +2/N finite correction, and realizes sharpness on infinitely many real stocks. It does not answer the regime of three or more lines, nor the unrestricted depth constant.