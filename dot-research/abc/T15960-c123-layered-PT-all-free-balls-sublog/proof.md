# ALL ordinary ball traces on the layered PT stock: high-threshold sublog upper, no radius cap

## Statement and relation to C1/C3

Let P be the full eligible even-block layered PT stock of main49 (ordinary unit-ball normalized construction) or its independent stock/center-scale variant packet337. Depth l>=1, N=(l+3)2^l/4 distinct labels. For every integer r>=C(l+1), r<=N, there is a strong net of size
     O((N/r)[1+ln ln(4+N/r)])
for **all ordinary Euclidean balls of arbitrary centers and arbitrarily large positive radii**, open or closed, on that exact SAME stock. Constants absolute. Thus this particular layered construction cannot give the full-log lower simultaneously over the upper polynomial threshold window, even letting every off-table ball of any radius be a query. This removes the whole radius cap left in338 and339.

This is a genuine restricted-stock obstruction, not a general C1 or C3 closure. Full rectangular rows, angular prefix nesting and actual marker geometry are used; arbitrary label-deletion substocks, weights, mixed scalings and alternative free3D embeddings not asserted. Main120–123 concern different digit stocks on a single cylindrical/polynomial support, not this multilayer radial PT stock. Main49/337 critical-r hardness remains fully consistent with our r>=C l hypothesis.

The proof uses positive vs negative radial score separately. Crucially, for negative scores a heavy portion can be transferred to lower-layer **true full-row labels** using an injective physical child map. This handles the arbitrarily large-radius branch not controlled by a finite horizontal-offset palette.

## 1. Exact coordinates and basic geometry (main49,337,338)

Let D=K8^l, B=4096D², K integer>=1. Horizontal binary addresses a_s=16sigma A_s/B^l, A_s read binary in base B. Let theta_i=sigma B^(i-l), 0<=i<=l, sigma<=1/4. Original49 uses sigma=1/(16D), while337 allows independent positive rational sigma. Every eligible horizontal block u of width 2^i has even block index (bit position i of u is 0, u aligned below i). Its row marker and points are
   x_{u,i}=a_u+theta_i m_i',
   p_{u,w,i}=(x_{u,i}, (theta_i²/2) v_w),
where v_w directions are unit rational vectors, even vertical labels give V_i={v_w: w prefix depth i−1 then zeros} for i>=1, and V_0={v_0}. Full row contains exactly these V_i labels, independently of u.

Put h_i=1/(K8^i). For original49 m_i'=1−h_i²/4, and radial norm correction theta_i²/4≤h_i²/1024; for337 the rational horizontal offset compensates the norm correction. In both cases
  .7<=m_i'<=1,
  .43 h_i² <= 1−(m_i'^2+theta_i²/4) <= .52 h_i².                     (1)
Also h_i>=1/D, theta_i<=sigma, all x_row in [0,2sigma].
For any actual query center (a,b), b∈R², radius s>0, set
  lambda=||b||, B_w=b·v_w, Delta=s²−lambda².
Actual signed inside power is
  q_inside = Delta−(x_{u,i}−a)^2 + theta_i² B_w−theta_i^4/4,
or divided by theta_i²:
  F = Delta/theta_i² + B_w−(m_i'−x)^2−theta_i²/4,
  x=(a−a_u)/theta_i.                                                 (2)
Open hit iff >0; closed iff >=0.

**Horizontal marker and ancestry facts.** Distinct aligned starts at level i differ by >15theta_i (first differing binary digit read in base B dominates tail). Distinct *even* starts at same level differ by >15B theta_i because their lowest active bit i is fixed zero. If i>j and u' on finer layer lies within coarse block u, a_{u'}−a_u in [0,16theta_i/(B−1)), theta_j<=theta_i/B, so marker x_{u',j}<=a_u+O(theta_i/B) <x_{u,i}−.6theta_i. If block different, address gap >15theta_i dominates offsets. Therefore for any two distinct row markers across all levels,
  |x_row−x'_row|>.6 max(theta_i,theta_j).                              (3)
Also for any full leaf address a_s, being outside aligned coarse block u at level i gives |a_s−a_u|>15theta_i; if inside, 0<=difference<16theta_i/(B−1).

**Angular facts.** All directions lie on a short arc (total angular spread <1 radian), in lexicographic order of binary addresses; each first differing rotation angle dominates the sum of later rotations (≥1/u_j vs ≤2/(7u_j), u_j=K8^j). V_i nested up to V_l; distinct level-i reps have chord separation >1.5 h_i. For i>=1 each prefix cell of depth i−1 has one rep in V_i, then two in V_{i+1}. For any circular interval I (intersection of the support arc with it is at most two intervals), at most O(1) prefix cells straddle its endpoints. Hence
 n_i(I)<=2^{-(j-i)}n_j(I)+16 (1<=i<=j),
 n_i(I)=#(V_i∩I).
For any chosen subsequence of layer indices ending at j, sum of n_i is <=2 n_j+16(l+1)+1 (level0 at most1). All of these were established in338 and depend on complete rows.

## 2. Four pre-purchased net systems, all on original labels

Fix a threshold t≥1 chosen at the end.

A. Every circular row: any ordinary ball restricts to a circular arc (possibly complete/empty), so purchasing indices 0,t,2t,... on a cyclic order of each row of size≥t hits all t-heavy row traces, at total O(N/t).

B. Every fixed-angle carrier P_w (all labels with same v_w across all valid layers and horizontal rows). These carriers partition the actual stock. On it B_w is a single constant for any query; (2) unnormalized shows every actual ball trace is affine-halfspace trace of three synthetic coordinates
   (x_row, theta_i², x_row²+theta_i^4/4).
Indeed inequality q_inside>0 is
   x_row²+theta_i^4/4−2a x_row−B_w theta_i² < Delta−a².
Known strong halfspace epsilon nets in R³ give O(|P_w|/t) original labels for that carrier if |P_w|>=t. Union O(N/t), skip smaller carriers. This holds for arbitrary radius and no angular-product regularity.

C. The **global true full-row inner halfspace**. On all labels use the same synthetic three coordinates; for a specific query define the strict synthetic halfspace
  H_in = { (x_row−a)^2 + lambda theta_i² + theta_i^4/4 < Delta }.      (4)
Every label of every row satisfying it is genuinely inside the given ordinary open ball, since B_w>=−lambda. Nets O(N/t) for all synthetic R³ halfspaces hit every t-heavy H_in. This is a uniform net on the fixed synthetic stock and does not need to compute query-specific w.

D. Synthetic 3D axis boxes of pair/angle features
   (i, x_row, index(w) in sorted full V_l).
Strong box nets O((N/t)[1+ln ln(4+N/t)]) on arbitrary 3D point sets, Aronov–Ezra–Sharir (SIAM 2010, DOI 10.1137/090762968). They cover any layer interval × horizontal marker interval × angular order interval, using actual labels. In proofs below, every box invoked is strictly contained in the real original ball as a label trace.

For B,C, use the established strong halfspace nets in R³ (Matousek–Seidel–Welzl 1990, e.g. Har-Peled et al. arXiv:1410.3154 Theorem2.1). Synthetic coordinate ties/duplicate points in C,D are harmless: every actual finite trace of an affine halfspace can be strictified by shifting its threshold, then all finitely many representative strict traces simultaneously survive a sufficiently small perturbation to distinct synthetic points. For boxes preserve the order of unequal coordinate groups per axis and choose endpoints around the complete equal-coordinate group. Project purchased identity labels back. This makes no weak-net or synthetic off-stock purchase claim.

In addition purchase the two angular extremes (or one if coincident because singleton V_l) of the TOP layer i=l, whose single horizontal row is u=0. We use these as fixed top guards.

## 3. Top guards bound positive angular score in true late layers

Let U=max_{w∈V_l} B_w. If U≥100 then one of the two top extreme angular labels has score >=U/2. Reason: maximum of cosine on the small supporting arc occurs at an endpoint unless an interior maximum direction of b lies in the arc; in that latter case both extreme directions within arc spread<1 radian of b direction have score ≥lambda cos(1)>lambda/2≥U/2. Interior minimum does not beat endpoints. If stock only one angle trivial.

Suppose query misses both guards (in particular top chosen extreme is not a strict hit), and has any actual hit on some lower layer i<l (positive or negative score). Let x_T top horizontal marker; |x_T−x_row|<=2sigma. At lower hit, by (2) unnormalized,
  (a−x_row)^2 <= Delta+theta_i² U
and RHS nonnegative. Triangle bound gives
 (a−x_T)^2 <= Delta+theta_i² U +4sigma sqrt(Delta+theta_i² U)+4sigma².
Guard miss implies
  Delta+sigma² U/2 <= (a−x_T)^2+sigma^4/4.
Subtract and divide by sigma², using theta_i<=sigma/B:
 U/2 <= U/B² +4 sqrt(Delta/sigma²+U/B²)+4+sigma²/4.                  (5)
For U>=100, B>=4096*64, sigma<=1/4, LHS minus first and last terms exceeds U/3. Thus sqrt>=U/12, whence
  Delta/sigma² >= U²/144−U/B² >= U²/400.
In particular Delta>0 and W=sqrt(Delta)>=sigma U/20. Consequently **all lower layers** obey
  theta_i <= W/(64 U)    (i<l),                                    (6)
since B>1280. If Delta<=0 the situation of lower hit with guard miss and U>=100 is impossible. If query has no lower hits, its true hits are just on single top row, already covered by A if heavy. So after guards, high-effective-positive-score queries either trivial top or all lower layers are in a fine prefix in sense used next. The crucial bound uses U actual angular max, not the possibly enormous lambda.

## 4. Entire nonnegative-score portion of any query, including arbitrarily large lambda

Nonnegative-score labels have B_w>=0; if none skip. Their angular restriction I_+ is at most two intervals in sorted V_l (including ties at zeros), since a cosine nonnegative set is one semicircle, intersect stock short arc. If b=0 all labels qualify. Put M=max(1,U) (U>=0 in this branch). All nonnegative B_w lie in [0,M].

Always account the top row separately. When Delta>0 let W=sqrt(Delta), fine lower prefix i<l with theta_i<=W/(64M). In unnormalized power (2), for these nonnegative-angle labels angular contribution magnitude <=2M theta_i². Set beta_i=8M theta_i²/W<=theta_i/8. If |x_row−a|<W−beta_i, every NONNEGATIVE label on row strictly inside; if >W+beta_i all such labels excluded even closed. As in338,339, (3) means at most one marker per endpoint a±W in its own beta_i band across ALL fine layers. If an exceptional row inside nominal interval [a−W,a+W], it is first/last marker there among all fine rows; any closer marker at distance <=theta_i/8 would contradict (3). Trim these endpoints. Thus all nonexceptional fine hits are exactly union of at most two genuine contained D-boxes (fine layer prefix × trimmed x interval × each I_+ component), plus at most two boundary rows. No assumption on negative labels in those rows is needed because the box angular component selects only nonnegative ones.

If U>=100 and guard misses, all lower layers fine by (6) (or no lower hits). Thus this completes the positive branch regardless of huge lambda in that case. Now U<100.

If Delta>0 and a nonfine lower layer remains, designate first such i0 and next i0+1 if present as transitions. There Delta/theta_i²<=4096 M², so possible aligned starts satisfy |a−a_u|/theta_i<=1+sqrt(4096M²+U)<66M<=6600. Same-layer start gap >15theta_i implies at most an absolute constant (e.g. 1000) candidate rows each of these two layers. After both steps, on every later lower layer
  0<Delta/theta_i²<=4096*100²/B^4 <= h_i²/4096. 
If Delta<=0 skip fine/transition, all lower layers late. If all lower layers already handled no late. Positive-hit row in late band then always has
 |a−a_u|/theta_i <=1+sqrt(U+max(Delta/theta_i²,0))<12
(using Delta<=0 or suppressed positive). Distinct even starts gap >15Btheta_i gives at most one candidate row per late layer. Let j be first late layer containing actual nonnegative hit (if none done). Count its whole row. Choose nearest full leaf address a_s to a. By first hit, |a−a_s|<=12theta_j. Every subsequent hit row i>j must be ancestor block u_i of this s, since |a_s−a_u|<=12theta_j+12theta_i<13theta_i<15theta_i. For every eligible such ancestor (even if no hit) normalized x offset satisfies
 |x|<=12/B+16/(B−1)<29/B <= h_i²/140.
If Delta<0, first hit also gives |Delta|/theta_j²<=U<100, hence later |Delta|/theta_i²<=100/B²<=h_i²/4096. Delta>=0 suppressed above (or zero). Thus by (1),(2), on every subsequent eligible ancestor row
  F=B_w−1+H_i,   h_i²/3 < H_i < 2h_i²/3,
since |2m_i'x−x²|<=h_i²/32.                                    (7)
No dependence on lambda's magnitude.

For lambda<1/3 there are no subsequent hits in (7) (B_w<=lambda). For lambda>=1/3 let fixed cap I={B_w>1}. All its reps genuinely hit at all eligible late ancestor rows. Any extra hit allowed by (7) satisfies |B_w−1|<=O(h_i²), hence after dividing by lambda its angle within O(h_i) of cap endpoints, including empty-cap/extremal threshold cases. Inverse-cosine Hölder bound follows
 cos a−cos b >=2 sin²((b−a)/2)>=2(b−a)²/pi² for 0<=a<=b<=pi.
Angular rep separation >1.5h_i ⇒ O(1) extras per layer. Fixed cap nested counts imply sum of I reps over arbitrary active eligible layers <=2 n_{j_last}(I)+O(l+1), largest active layer j_last; its I reps all genuine hits by (7). Thus late-after-first positive mass bounded by twice one true row hit count plus O(l+1). If no active layer zero.

Summing: for any query missing fixed top guards, the entire nonnegative portion has at most the total hits of at most two true synthetic D-boxes, a constant number of actual rows (top, fine boundary, transitions, first/last late; transition constant up to 2000), and O(l+1) debris. Radius and center norm completely arbitrary in this bound.

## 5. Negative-angle portion, where theta-dependent curvature cannot be discarded

If Delta<=0 there are no negative hits by (2) unnormalized (B_w<0 and theta>0 radial term). Assume Delta>0, W=sqrt(Delta), endpoints e_-=a−W, e_+=a+W. All negative hits have x strictly inside J=(e_-,e_+), even for closed queries. Let H(x)=W²−(x−a)^2=(x−e_-)(e_+−x).

### 5.1 Two zero-angle exceptions, and all other score magnitudes comparable

If lambda=0 no negative branch. On the unit circle b·v has two zero directions. For each select one closest direction in finite V_l in geodesic angular distance; at most two selected exceptional angle labels. Distinct top direction chord (hence angular distance) >1.5 h_l, so any other top direction has distance >=.75 h_l to BOTH zero directions: if it were closer, the chosen nearest to that zero also within .75h_l, violating separation by triangle inequality. As distance to nearest zero <=pi/2 and cos absolute equals sin of this distance,
 |B_w|>=lambda sin(.75 h_l)>=lambda (1.5/pi)h_l > lambda/(3D)
for every nonexceptional direction (all V_i subset V_l). Thus every regular negative label satisfies
    lambda/(3D) <= −B_w <= lambda.                                (8)
The total negative mass from the at most two exceptional angle values is contained in those two fixed-angle carrier traces, handled by B; no dependence on how small their scores are or how many layers they occur in.

All actual level0 labels have only angle v_0, so its hit mass can also be covered by that single angle carrier. We only need regular negative hits on i>=1.

### 5.2 Interior negative rows transfer injectively to true full child rows

Let E_in be the actual label set of global inner halfspace (4), all contained in the real ball. Any regular negative hit already in E_in count there. For a regular-negative-hit row p at level i>=1 not in E_in, first suppose both distances x−e_- and e_+−x are >=2theta_i. Take its **actual eligible finer row at level i−1 with the same horizontal start u**. This is valid because u multiple 2^i, hence even aligned block index at i−1. Its marker
 x'=a_u+theta_{i-1} m'_{i-1}
is to the left of current x=a_u+theta_i m'_i by a positive amount <theta_i (B huge, m'≥.7). It stays inside J, and its left distance decreases by at most half while right distance increases. Hence H(x')>=H(x)/2. Actual negative hit and (8) imply
 H(x)>=theta_i² lambda/(3D)+theta_i^4/4.
Consequently
 H(x') >= theta_i² lambda/(6D)+theta_i^4/8
         > theta_{i-1}² lambda+theta_{i-1}^4/4,
since B²>6D and B⁴>2, including if lambda extremely small (then radial part alone sufficient). Thus **all actual labels of that child row satisfy the TRUE inner halfspace (4)**, and lie strictly inside original ball independent of angular directions.

Its angular count |V_{i-1}|>=|V_i|/2 (true even i=1). Different parent rows map injectively to child row identifiers (i−1,u), across all layers. Hence total count of regular negative actual hits in all such interior non-inner rows <=sum parent row capacities <=2|E_in|. Including already-inner regular negatives adds <=|E_in|. We have not moved purchased labels or assumed retaining a particular parent angular representative: the actual finer full row provides sufficient real mass in the inner halfspace, which the common strong net C hits.

### 5.3 Endpoint-negative non-inner rows are only O(1) actual rows

Remaining regular negative non-inner rows lie inside J within 2theta_i of at least one endpoint e. Fix an endpoint e and consider such rows at any i>=1. At each i marker gap>15theta_i means at most one. If none done. Let j be first such layer and count that one row. Its aligned start satisfies |a_u−e|<=3theta_j, so nearest full leaf address a_s to e obeys same bound. Any subsequent such row at i>j also has |a_u−e|<=3theta_i, hence |a_u−a_s|<4theta_i<15theta_i; it must be its ancestor aligned block. Since tail and initial error shrink,
 x_row−e = theta_i m_i' + (a_u−a_s)+(a_s−e) ∈ [.6 theta_i,1.1 theta_i].
Thus for e=e_+ no subsequent such true row can be inside J at all. For e=e_-, let d=x_row−e_- in that range. Inside J means d<2W. If W<2theta_i, then W/2 < theta_i < (10/3)W, at most one layer by B spacing. Count that row separately.
For all other later-left candidates, W>=2theta_i and
 H(x)=d(2W−d) ∈ [.8 W theta_i, 3 W theta_i].
Since actual regular negative hit,
   H(x)>=theta_i² lambda/(3D),
so W/theta_i>=lambda/(9D).
Since row not in E_in,
   H(x)<=lambda theta_i²+theta_i^4/4,
so .8 W/theta_i <=lambda+theta_i²/4. But W/theta_i>=2 and theta_i²/4<=1/64, implying lambda>=1.5 and W/theta_i<2lambda.
Hence W/theta_i in [lambda/(9D),2lambda], a ratio 18D < B. There can be at most ONE further layer with this property, as theta_i grows by B at each step. This counts at most three near-left rows and one near-right row (double counting overlap harmless), each actual true hits handled by A. The argument is exact for closed balls as well (negative-hit inside J still strict because theta_i^4>0 and B_w negative; non-inner weak bound valid).

This completes the negative portion: its total count is at most 3|E_in|, plus actual hit counts in at most four endpoint rows and at most three angle carriers (two zero-nearest exceptions plus level0). Every term refers to an original-stock trace, not just an upper bound from arbitrary deleted points.

## 6. Combine, rigorous uniform all-radius conclusion

For any real ball query with r-heavy trace, either one of two fixed top guard labels hits, or §4+§5 give total hit count bounded by a constant times the sum of:
- count of at most two truly contained synthetic D-boxes;
- actual hit counts in an absolute constant number of original circular rows;
- count of at most three fixed-angle original carrier traces;
- |E_in| (true whole-row synthetic halfspace),
plus O(l+1) debris from the positive late path only. These constants independent of radii, lambda, Delta, sigma, K, depth, precision. Choose C so r>=C(l+1) makes debris <=r/2. Some one of these actual inner regions or row/carrier traces then has >=c r labels. Purchase A–D at integer t=ceil(c' r) for smaller fixed c'>0 (adjust bounded ceilings), and include top guards. This hits every r-heavy ordinary ball. A,B,C and guards cost O(N/r), D cost O((N/r)[1+lnln(4+N/r)]). This proves claimed all-radius bound.

For polynomial-window r between N^a,N^b, a>0,b<1, l=Theta(ln N), so normalized relative to (N/r)ln(N/r) tends to zero. We have now removed ALL query radius/center restrictions in this exact complete-layered PT stock, not merely polynomial precision, but still do not address arbitrary free ball stocks, arbitrary deletions or the original complete C1. Existing critical-scale hard paths remain because O(l) debris is not negligible there.

No new priority claim for halfspace/box nets or original PT construction. The distinct structural ingredients here are the guard-forcing positive-depth estimate, fixed-angle carrier lift, negative-regular child injection and endpoint-band budget, eliminating the huge-offset-type gap of339 without assuming bounded query precision.
