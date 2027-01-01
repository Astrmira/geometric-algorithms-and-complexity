# ALL ordinary ball centers/radii on arbitrary subsets of the layered PT stock: high-threshold sublog

## Theorem

Use main49 or337 true ordinary 3D layered PT stock P_l, N=(l+3)2^l/4 distinct labels. Let S be ANY subset, M=|S|, including arbitrary positive-fraction pruning, sparse retention and deletion of every old guard. For fixed a>0 and N^a<=r<=M,

   tau_r(S, ALL ordinary Euclidean balls) <= O_a((M/r) log(2+l)).

Open/closed, no center/radius bound, no precision assumption beyond original stock. In particular if M/r grows as a fixed polynomial in N this is o((M/r)ln(M/r)). No free C1/C3 closure. Critical r=O(l) not covered by moderate-center transfer, hence no contradiction to known main49 hard critical traces. The high norm proof below itself works for arbitrary r.

Use345 with fixed L=2 for lambda=||b||<=B², where D=K8^l,B=4096D². Its O_a(R[1+lnln(4+R)]) bound <=O_a(R log(2+l)), R=M/r<=N. The new part handles EVERY lambda>=B² with O(R log(2+l)), avoiding guarded positivity, deletion bad labels, exponentially many digit types.

## 1. Exact geometry and proxy families

Rows (i,u), 0<=i<=l, u even aligned block start at i, marker x=a_u+theta_i m_i', theta_i=sigma B^(i-l), .7<=m'_i<=1, sigma<=1/4. Angular directions v_w on row are V_i⊂V_l, unit sorted short arc width<1, top separation >1.5/D. Leaf addresses a_s are base-B binary digits times 16sigma/B^l. Distinct row markers across levels differ by >.6 max(theta_i,theta_j) (341 §1).

For ball center (a0,b), lambda=||b||, radius s_ball, Delta=s_ball²−lambda², define
   A(x)=((x−a0)^2−Delta)/(lambda theta_i²)+theta_i²/(4lambda),
   C_w=(b/lambda)·v_w.
Actual hit iff C_w>A(x) (closed >=). Assume lambda>=B²>0, radial correction <=1/(64B²).

For any real e choose nearest full leaf a_s, d=e−a_s (ties arbitrary fixed). For u!=s let h be highest differing bit of u,s, eta=+1 if u>s and −1 otherwise; if equal h=−infinity. Exact address estimates:
- h>i: x−a_s=eta 16theta_h+E_x, |E_x|<=18theta_h/B. Lower digit tail <=16theta_h/(B−1), marker shift<=theta_i<=theta_h/B.
- h<=i: |x−a_s|<=18theta_i.
- h>=j implies |a_u−a_s|>15theta_j (different aligned j-block).
- nearest property |a_u−e|>=|d| for all u, hence |x−e|>=|d|−theta_i and sign cannot change from a_u−e whenever |d|>theta_i.
All exact consequences of base-B addresses.

Actual ball traces on a single original row are circular arcs. Purchase cyclic interval nets separately on every surviving row, total O(M/r) at threshold proportional r. For every fixed angle w, actual ball traces are affine halfspaces in artificial triple (x,theta_i²,x²+theta_i⁴/4), as341. Purchase standard strong R³ halfspace nets on these disjoint survivor carriers, total O(M/r). Thus any absolute number of exceptional row/angle carrier traces per query can be handled exactly. Selected labels are in S.

### 1.1 Angular exceptions

By341 at most two nearest-to-zero directions in V_l can be chosen so all others have |C_w|>=1/(3D). Call them zero exceptions. For ANY group of rows where |A−c|<=C_0/B for a common threshold c and absolute C_0, possible incorrect angles lie among |C_w−c|<=C_0/B in ENTIRE V_l. Inverse-cosine Hölder bounds this by at most two angular arcs of length O(sqrt(C_0/B)); top separation >1.5/D and sqrt B=64D yield O_{C_0}(1) distinct angles, including extremal, empty, outside and equality cases. Purchase real angle carrier nets as above: removing these angles makes cap {C_w>c} exactly correct on that group. A cap is at most two sorted-order intervals; removing boundedly many angles leaves constant intervals. On central groups with |A|<1/(3D), correct cap outside zero exceptions is C_w>0. No query-dependent false point purchases. All O(1/B) errors below have absolute constants; D>=8^l grows, so for sufficiently large l these are arbitrarily smaller than 1/D. Finitely many smaller l absorbed in absolute constants or trivial net.

### 1.2 Common fixed proxy union and shallow cell price

We use a fixed finite family union on S, not a separate net for each shift. A level band (integer interval) can restrict all these families; O((l+1)^2) choices. On ANY m-label restriction count traces of size<=k:
(a) actual row/angular interval, or horizontal marker interval with all angles on fixed layer band. O(mk+1) distinct shallow traces.
(b) assign each label horizontal dyadic interval [L,R) in full leaf indices. Assignment examples: ancestor interval of height i+p+1 or 2i+q+1; opposite sibling interval of height i+p or 2i+q. Ancestors clamped at legitimate heights (at least original row block height, at most l); invalid siblings omitted. Optional fixed sign filter via row bit at assigned height. Query asks assigned interval contains leaf s and angle lies in order interval. For FIXED assignment/sign/band, sweep leaf position, at most 2m interval endpoint events. Maintain active labels in angular order; ties arbitrary fixed order (actual query includes tied groups). Any angular interval selects a contiguous active sublist. On insertion, new contiguous lists of length<=k must contain inserted label; O(k²). On deletion, new lists cross removed gap, O(k²). Process coincident endpoint events one at a time; true active configurations are among these. From empty, O(mk²+1) distinct shallow traces. Assignment shifts relevant only O(l) integer choices after clamping (q can be truncated to [−2l−2,l+1]); fixed single-level height also allowed, O(poly(l)) choices.
(c) full-angle core with just TWO numeric inequalities, left coordinate greater than lower cutoff, right smaller than upper cutoff. Each coordinate original start a_u/u, marker x, or endpoint L/R of one fixed ancestor assignment, possibly different assignments left/right. Fixed layer band. Two-dimensional dominance: sweep first inequality, insert labels, second takes prefix/suffix of other coordinate order. O(k) new size<=k lists per insertion, total O(mk+1).

Finite union over all these assignment/sign/band/pair choices has <=C(l+2)^C m k² shallow traces and <=C(l+2)^C m³ total traces; VC dimension d_v=O(log(l+2)) since shattered would satisfy 2^d_v<=C(l+2)^C d_v³. Apply N.H. Mustafa, Sampling in Combinatorics and Geometry, Theorem 6.2 (pp90,96–99), author manuscript https://www.lipn.univ-paris13.fr/~mustafa/Books/SCGSS/book-samplingincombinatorics.pdf . For normalized shallow complexity phi (Def4.4 #shallow<=m phi(m,k)) its bound is O(d_v/epsilon+(1/epsilon)log phi(16d_v/epsilon,48d_v)). Here phi<=C(l+2)^C k², a well-behaved function with fixed absolute parameters after increasing C (Def4.5). The stated proof constants uniform, d_v explicit. Gives ONE strong net O(R log(l+2)) for all proxies at threshold proportional r. No separate l-multiple price. If epsilon>=1/2 use epsilon=1/4. No novelty claim for shallow-cell theorem. Crucially not using unrestricted 4D orthants.

It remains to show each high-lambda ordinary ball decomposes into ABSOLUTE constant number of true proxy pieces plus bounded actual angle carrier/row traces, irrespective of l. We do this next.

## 2. Center-dominated levels

For Delta>0 put W=sqrt Delta, T_i=W/(sqrt(lambda)theta_i). This section handles all levels when Delta<=0, and levels T_i<=1 when Delta>0 (a suffix). Nearest a_s to a0, d=a0−a_s. Define z_i=max(|d|,sqrt(|Delta|))/(sqrt(lambda)theta_i), decreasing by B each level. If z_i>4 no hit: either nearest leaf |x−a0|/(sqrt(lambda)theta_i)>4−1/B, so A>1 after subtracting positive Delta/(lambda theta_i²)<=1, or sqrt(|Delta|) ratio>4 forces Delta<0 and A>16. At most two transition levels 1/B<z_i<=4. Active z_i<=1/B forms suffix in this section.

### 2.1 Active suffix

Here |d|/(sqrt(lambda)theta_i)<=1/B, |Delta|/(lambda theta_i²)<=1/B². For h<=i approximate normalized (x−a_s)/(sqrt(lambda)theta_i) by 0, error<=18/B. For h>i, p=h−i>=1, t_p=16 B^p/sqrt(lambda), approximate by eta t_p with relative error <=18/(16B). If t_p>3 no hits (distance >2); else A=t_p²+O(1/B), regardless sign; h<=i A=0+O(1/B).
For c_p=t_p²<=1/(12D) all regular nonzero-exception positive scores hit, negative excluded. Same h<=i. For c_p>=2 no hits (use error bound when t_p<=3). At most ONE partial p with 1/(12D)<c_p<2 (ratio B²≫D). Its fixed cap c_p accurate after O(1) direction exceptions. Full regular-positive group h<=i+p0, p0 largest p with c_p small or 0 if none, corresponds to row ancestor interval of height min(l,i+p0+1) containing s. Partial p is opposite sibling interval of height i+p containing s. Restrict to active band. Both are proxy(b) with angle intervals. Clamp if shifts beyond possible bits. Constant pieces.

### 2.2 Individual transition levels

A hit implies |x−a0|/(sqrt(lambda)theta_i)<=sqrt(2), so |x−a_s| normalized <6, d0=d/(sqrt(lambda)theta_i) abs<=4. Approximate normalized x−a_s by 0 for h<=i or t_p<=1/B. At most two p with 1/B<t_p<=10, each sign eta approximate eta t_p; t_p>10 excluded. Constant thresholds
  c=(−d0)^2−Delta/(lambda theta_i²)   (central),
  c=(eta t_p−d0)^2−Delta/(lambda theta_i²) (others).
Absolute errors O(1/B) since bounded terms. Central ancestor group and <=4 signed sibling groups on this single level, all with true caps after angle exceptions. Allows arbitrary score signs. Transition count absolute.

## 3. Positive Delta, T_i>=1: endpoint geometry

The T_i=1 borderline may be assigned either section. Endpoints e_-=a0−W,e_+=a0+W. Define s_i=lambda theta_i²/W, u_i=theta_i/s_i=W/(lambda theta_i); s_i grows B², u_i decreases B. For signed y=(x−e)/s_i at chosen endpoint e, exact identity
  ((x−a0)^2−W²)/(lambda theta_i²)=y²/T_i²+k_e y,
  k_e=−2 at e_-, +2 at e_+.
If x inside J=(e_-,e_+) and distance to BOTH endpoints>=2s_i, negative product magnitude>=W*min distance>=2lambda theta_i², so ALL angles hit. If outside and distance>=2s_i to both, positive product>=2W*nearest distance, all excluded. Only near rows within 2s_i of some endpoint need refined geometry (we may use larger groups with correct cap approximation).

### 3.1 Thin and intermediate u bands

u_i>=16: 2s_i<=theta_i/8. Cross-layer marker separation implies at most one distinct near row per endpoint across whole band (two near markers distance<=sum theta/8<=max theta/4, contradiction). Everyone else exact nominal inside J or outside. Core marker interval J on band with those <=2 marker coordinates removed, split into at most3 intervals; exceptional row traces literal.
1/B<u_i<16: at most two levels. A near row |x−e|<=2s_i has |a_u−e|<=18s_i, nearest leaf |d|<=18s_i, |a_u−a_s|<=36s_i. If h>=i+2 then >15theta_(i+2)=15B²theta_i>15B s_i, impossible. Thus u in same (i+2)-block as s, at most2 eligible rows; if i+2>=l total <=2. Each endpoint <=2 near rows per such layer. Literal traces; others nominal inside/empty. Core again marker interval with near row coordinates removed.

### 3.2 Thick band

u_i<=1/B. For each endpoint choose its OWN nearest leaf s and d=e−a_s. Let z_e(i)=|d|/s_i, decreasing B². If z_e>4 (inactive), every row distance |x−e|>=|d|−theta_i>3s_i, sign(x−e)=sign(a_u−e). If z_e<=1/B active. Intermediate 1/B<z_e<=4 at most2 levels per endpoint. Also 1<=T_i<B at most2. Declare these special thick levels, <=6 total. Remaining thick levels have T_i>=B, endpoint statuses active or inactive; split into absolute number of contiguous bands of fixed statuses by monotonicity. For thick band and endpoint, if h<=i normalized (x−a_s)/s_i=O(1/B); if h>i approximate eta t(h,i) with relative O(1/B), where
  t(h,i)=16theta_h/s_i=C_query B^(h−2i),
  C_query=16 W B^l/(lambda sigma).
Thus endpoint scale depends on h−2i, not h−i, and the huge λ never increases number of shifts per query.

## 4. Regular large-T thick bands

Fix one of those contiguous bands, T_i>=B and fixed statuses. Inactive endpoint has no near group. For active endpoint z_e<=1/B set tau0=1/(24D), q0 largest integer q with C_query B^q<=tau0. At every level in band 16theta_i/s_i<=16/B<tau0, so q0>=−i.
For h<=i or h−2i<=q0, |y|<=tau0+O(1/B), A magnitude<1/(3D). Correct cap C_w>0 outside zero exceptions. This central group is exactly ancestor interval of height min(l,2i+q0+1) containing s.
At most ONE q* with tau0<C_query B^q<=4 (ratio96D<B), adjacent q0+1 if present. For it and sign eta, y=eta C_query B^q+O(1/B); using T_i>=B, square term negligible, A=k_e eta C_query B^q+O(1/B). Fixed cap after O(1) angle exceptions. Horizontal opposite sibling interval of height h=2i+q containing s with sign eta (valid h∈[i+1,l−1]).
Outside these groups t>4, so |y|>3 and sign(x−e)=sign(u−s). Put q_max=q* if present else q0. Union of groups precisely expanded ancestor interval [L_e,R_e) of height min(l,2i+q_max+1) containing s. On FAR rows outside union:
     x>e iff L_e>s, x<e iff R_e<=s.
Because s outside that dyadic interval, these are exact correct sides, since sign above. If ancestor saturates to whole domain then no far rows, as inequalities express.

For ALL rows outside BOTH endpoint group sets, distance >3s_i from both endpoints (active outer or inactive). Thus fully hit if inside J, otherwise empty. Full TRUE core exactly the two numeric inequalities:
- left active: L_left>s_left; left inactive: a_u>e_-;
- right active: R_right<=s_right; right inactive: a_u<e_+.
They automatically require outside each group's interval and correct side. Family(c) uses these two coordinates and band, all angles. Any genuine hit in either endpoint group is covered by its corresponding proxy cap or exceptional direction carrier; overlap harmless. This band uses one true full-angle core, up to two central and four partial signed groups and bounded carriers. Shift parameter same throughout a band; number of bands constant.

## 5. Exceptional thick individual levels

Fix one special level i, u_i<=1/B,T_i>=1. For each endpoint inactive z_e>4: no group, sign by a_u. Otherwise d0=d/s_i bounded 4. Low central class h<=i or h>i with t(h,i)<=1/B approximates normalized (x−a_s)/s_i by0 error O(1/B). At most two other h with 1/B<t(h,i)<=10, for each sign eta approximate eta t; higher t>10 implies |y|>5 and sign(x−e)=sign(u−s). Central and at most four signed sibling groups thus contain all potentially near rows; some farther rows may included harmlessly.
For any such group y differs O(1/B) from y0=−d0 or eta t−d0. |y0|<=14,T_i>=1, so exact threshold
    c=y0²/T_i²+k_e y0
approximates A(x) with O(1/B) error (uniform derivative over bounded domain, radial negligible). Use true angular cap outside O(1) global exception directions. This uses EXACT quadratic at endpoint even if near groups overlap or group includes far points; no reliance on disjointness.
Union groups = expanded ancestor interval containing s, height min(l,Hmax+1) where Hmax largest h with t<=10 (or i if none), fixed choice at this layer. Outside it correct far sign L>s or R<=s. Full true core outside both groups by two order inequalities exactly as §4 (a_u with inactive endpoint). Everyone else outside groups empty. At most constant pieces per fixed layer, six layers total.

## 6. Assembly and scope

In §§2–5 all classifications on original true stock, all artificial proxy pieces actually contained in ball after removing angular exceptions. Restricting to ANY S preserves this, without complete rows or fixed guard survival. Every hit is in one of absolute constant number of those contained proxy regions, or one of absolute constant number of actual exceptional carrier/row traces. Core all angles; cap order intervals split around removed angles; duplicates harmless. All proxies belong to family union §1.2 (opposite sibling/ancestor assignments, fixed layer bands, sign filters, two-coordinate dominance cores, nominal marker intervals). No variable shift overhead.

Purchase its single strong net at ceil(c r) for sufficiently small absolute c>0, cost O((M/r)log(l+2)), and row/carrier nets for all rows/carriers at same threshold, cost O(M/r). Every r-heavy actual high-lambda ball has >=cr labels in one piece; net hits it. High norm proof has NO additive O(l) loss and does not require r polynomial. Unite with fixed-L=2 moderate proof from345 valid r>=N^a. This proves theorem for ALL lambda, radii and arbitrary pruning. If M/r polynomially growing, log(l+2)/ln(M/r) tends to zero.

Novelty is geometry center/endpoint regimes (huge physical centers) and bounded global ANGLE exceptions, not error per row; together with shallow sweep over simultaneous variable shifts, not invoking unrestricted 4D orthant net. Original free C1/C2/C3 remain open, but arbitrary pruning cannot rescue this particular layered PT architecture on stated polynomial thresholds. Exact physical and shallow-cell replay separate.
