# All radius-at-most-two ball traces on the layered tangent-line PT stock have sublog strong nets

## Statement

Use the full eligible even-block label stock of main note49's dyadic tangent-line unit-ball construction, or its independent data-scale compensated variant in packet337. Let l>=1 be binary depth, N=(l+3)2^l/4 original distinct labels; for clarity we write r for hitting threshold (not geometric radius). On this SAME stock, consider **all** ordinary Euclidean balls of geometric radius at most 2, centers arbitrary, not necessarily tangent or from the original table. Open and closed conventions both allowed.

There are absolute constants C,c such that for every integer r>=C(l+1) with r<=N, a strong net of size
   O((N/r)[1+ln ln(4+N/r)])
hits every such r-heavy ball. In particular at every fixed upper polynomial threshold band r>=N^alpha, alpha>0, this is sublog relative to (N/r)ln(N/r). Thus this particular layered PT stock, including the relative center/diameter decoupling of337, cannot realize full-polynomial-window C1 via unit balls, even allowing all off-table unit-ball centers. This is not a statement about arbitrary free stock, does not allow arbitrary deletion/collisions of labels in the full table, and does not cover unbounded-radius ordinary balls on this stock.

The full-layer product structure is crucial, but we do not assume doubling or arithmetic uniformity between its scales. Main120–123 concern different single-cylinder/digital support stocks; here the label stock has a different radial radius in each layer. We instead use marker separation and a cross-layer two-boundary argument, plus simple actual circular-interval nets and the known arbitrary rectangular strong net theorem.

## 1. Coordinates and two separation facts

Use k=l in main49/337. Let D=K8^l, B=4096D², K>=1. Put theta_i=sigma B^(i-l), 0<=i<=l, with sigma<=1/4, and a_s=16sigma A_s/B^l where A_s is binary address read base B. Original main49 after unit normalization has sigma=1/(16D). Row marker x_{u,i}=a_u+theta_i m_i' depends only on horizontal block start u (an even block index), and angular labels within that row have positions
   p_{u,w,i}=(x_{u,i}, rho_i v_w), rho_i=theta_i²/2.
Here w is an even vertical block index start, direction v_w from main49. The actual q-dependent normalized power for a ball center (a,b) (b∈R²), radius s (0<s<=2), is
   F_{u,w,i}= (s²−||p−(a,b)||²)/theta_i²
      = Delta/theta_i² + b·v_w − (m_i'−x)^2 − theta_i²/4,
   Delta=s²−||b||², x=(a−a_u)/theta_i.                                (1)

Write h_i=1/(K8^i). For compensated stock337, m_i'∈[0.7,1] and
   7h_i²/16 <= 1−(m_i'^2+theta_i²/4) <= (1/2+1/64)h_i².
For original49, m_i'=1−h_i²/4 and theta_i²/4<=h_i²/1024, hence same bound with lower (7/16−1/1024)h_i². We may use common bounds
   0.43 h_i² <= 1−(m_i'^2+theta_i²/4) <=0.52 h_i².                    (2)
All inequalities are absolute and true for every i. Also h_i²>=1/D².

### Marker separation across ALL layers

At fixed i, distinct a_u from aligned blocks are separated by >15theta_i (same horizontal base estimate as note49); same offset m_i' means row markers likewise. If i>j and fine u' lies inside coarse horizontal block u (width 2^i), then 0<=a_{u'}−a_u<16theta_i/(B−1) and theta_j<=theta_i/B. Hence
   x_{u',j}<=a_u+16theta_i/(B−1)+theta_i/B,
   x_{u,i}>=a_u+0.7theta_i,
so their separation exceeds 0.6theta_i. If u' outside that coarse block, |a_{u'}−a_u|>15theta_i and offsets cost at most theta_i+theta_j, also >0.6theta_i. Thus for any two distinct row markers, even across different layers,
   |x−x'|>0.6 max(theta_i,theta_j)                                     (3)
where same-layer bound is stronger.

### Angular representatives refine with depth

At layer i the even vertical labels are prefixes of length i−1 padded by zeros (when i>=1), so V_i subset V_{i+1}: each fixed prefix cell of depth i−1 has one representative; in V_{i+1} it has exactly two, one equal old representative and one in the other half-prefix. Level0 has one representative, level1 likewise. The directions all lie in a short circular arc, in increasing lexicographic address order (successive angle rotations positive and first different digit dominates the sum of later digits by the same geometric series as note49; indeed the angle of each zeta_j is 2 arctan(1/u_j)≥1/u_j and the sum of subsequent angles ≤2/(7u_j), so lexicographic ordering; total spread <1 radian, no wrap problem). Thus each prefix cell is a contiguous interval, disjoint from other cells of that depth. Distinct level-i angular reps have chord separation >1.5h_i (if prefix different by some digit <=i, use note49 separation; even restriction only increases separation).

For any circular cap interval I (intersection with the stock short arc is at most two ordinary intervals, at most four boundaries), let n_i(I)=|V_i∩I|. At each i>=1, every old representative inside I has BOTH new child reps still inside, except when its prefix cell meets one of the at most four boundaries. At most a constant number (<=8) of disjoint ordered parent cells can straddle a fixed finite list of boundaries; even counting adjacent endpoints multiply by 2. Therefore
   n_{i+1}(I)>=2 n_i(I)−16.
Iterate, for i<=j with i>=1:
   n_i(I)<=2^{-(j-i)}n_j(I)+16.                                       (4)
Level0 contributes at most1. For any set of active levels with largest index j, sum of counts over that set is <=2 n_j(I)+16(l+1)+1. This uses full angular rows; arbitrary deletion may destroy it.

## 2. Two inexpensive global nets on actual labels

A ball's restriction to a fixed circular row is an affine cosine threshold, hence an interval of that cyclic order (full/empty also; for strict/closed boundaries no difference to consecutive labels). For each row of length >=t choose every t-th label around its cyclic order (indices 0,t,2t,... until the end; cyclic gaps<=t). If row length<t choose none. Union at most 2N/t actual labels hits every t-heavy ordinary ball trace in any particular row.

Also associate every actual label with its synthetic pair (i,x_{u,i}) in R². Arbitrary axis-aligned rectangle traces of these pairs can be hit by O((N/t)[1+ln ln(4+N/t)]) actual labels using Aronov–Ezra–Sharir, *Small-Size epsilon-Nets for Axis-Parallel Rectangles and Boxes*, SIAM 2010, DOI 10.1137/090762968. This is a standard arbitrary planar point strong-net bound. Repeated pair coordinates merely represent multiple labels per row; perturb synthetic coordinates slightly to distinct labels preserving order of unequal coordinate values, and choose rectangle endpoints to include all or none of each equal-coordinate group. Every original rectangle trace has a perturbed rectangle trace exactly equal by label identity (finite stock and arbitrary endpoint conventions), so net projects back. No off-stock labels purchased. Synthetic rectangles used below are always certified contained in the TRUE ORIGINAL ball as a label trace.

We show any r-heavy ball with r≥C(l+1) either contains a true rectangle of synthetic pairs with >=c r labels, or contains >=c r labels in a single row. Then pick t=ceil(c' r) small enough and combine the nets.

## 3. Fine prefix layers: one true rectangle and at most two exceptional rows

Write lambda=||b||. If ball has any actual hit, then lambda<=s+rho_max<=2+1/32<3 (radial component separation gives this irrespective of x), so always assume lambda<=3. Delta may have either sign. If Delta>0, W=sqrt(Delta)>0. Define fine layers by theta_i<=W/64, a (possibly empty or entire) prefix of layer indices, last one ell when nonempty. In (1) before normalization,
    s²−||p−center||² = W²−(x_{u,i}−a)^2 + theta_i² b·v_w−theta_i^4/4.
Angular term plus final correction has absolute value <4theta_i². Let beta_i=8theta_i²/W <=theta_i/8. Whenever
    |x_{u,i}−a| < W−beta_i,
the radial-slack part W²−(x−a)^2 exceeds 4theta_i², so every angular label of that row genuinely lies in the open ball (hence also closed). Whenever |x−a| > W+beta_i, that part is less than −4theta_i², so all angular labels excluded even closed. The only possibly mixed or otherwise exceptional rows are within beta_i of the two endpoints a±W (closed bands). At each endpoint, no two different fine row markers can be in their respective bands: their separation would be at most (theta_i+theta_j)/8<=0.25 max theta, contradicting (3). Thus at most TWO boundary rows across ALL fine layers combined, not per layer.

All other fine rows with marker in the interval J=[a−W,a+W] are fully included, and all outside excluded. If an exceptional row lies inside J near one endpoint, it is the first or last marker in J among *all fine rows*: a marker strictly between that boundary and the exceptional row would be at distance <=beta_i<=theta_i/8 and violate (3), regardless of its layer. Hence trim at most the first and last marker of J to exclude any inside exceptional rows, obtaining an interval J' (possibly empty) so **exactly all nonexceptional fine rows inside J** lie in this interval. If exceptional row outside J no trim for it. The set of all labels with i<=ell and x∈J' is literally one synthetic axis rectangle and contained in the real ball. All other true fine labels lie in the at most two exceptional rows, whether those rows are outside or inside J. This avoids a false proxy hit at a partial row. If no fine layer or Delta<=0 skip fine section.

## 4. At most one coarse transition row group, then single horizontal paths

After nonempty fine prefix and if more layers exist, designate i0=ell+1 as coarse transition. If Delta>0 but no fine layer, designate i0=0. Here Delta/theta_i0² <4096 by definition, so any included row from (1) satisfies
   |a−a_u|/theta_i0 <= m_i'+sqrt(4096+lambda)<66.
Markers a_u separated >15theta_i0, hence at most 10 (use 12 for slack) rows in this transition can contain hits. For each subsequent i>i0, theta grows by B each step, so
   0<Delta/theta_i² <=4096/B² <= h_i²/4096.
Now call these later layers the late band. If Delta=0 or negative, no designated coarse transition: all layers late, with negative Delta handled below.

In late band with Delta>=0 now tiny, or Delta<=0, any hit row satisfies
   |a−a_u|/theta_i <= m_i'+sqrt(lambda+max(Delta/theta_i²,0)) <=3.
Thus at most one hit row in each such layer. If no late-layer hit, skip remainder. Let j be first hit layer of late band. Count its entire hit as one more exceptional row. Choose s_addr a horizontal leaf address minimizing |a−a_s| over all full addresses (not just even retained rows). Since a_u of that first hit row is itself a leaf address, |a−a_s_addr|<=3theta_j.

For every subsequent i>j whose ancestor-aligned horizontal block of this s_addr has an eligible even block index, let u_i denote its start. For ANY hit row at i>j, its start must be exactly u_i: by row-hit bound,
 |a_s_addr−a_u|<=3theta_j+3theta_i<4theta_i,
which is incompatible with s_addr outside that u block by the >15theta_i gap. For every eligible u_i (even if not actually hit), the normalized offset satisfies
   |x_i|=|(a−a_{u_i})/theta_i|
        <=3/B+16/(B−1)<20/B <= h_i²/200
(with B huge; 20/4096<1/200). Here low-bit tail from s_addr to its ancestor start gives the second term. Thus after the first hit layer, all possible rows on all subsequent levels follow the same horizontal address path with tiny normalized x drift.

If Delta<0, first hit j itself implies Delta/theta_j² > −lambda >=−3 by (1). Therefore for i>j, |Delta|/theta_i²<=3/B²<=h_i²/4096. If Delta>=0 this smallness already holds in late band, including Delta=0. Combining (1),(2), and |2m'x_i−x_i²|<=h_i²/64, we have at every eligible ancestor row i>j
   F_{u_i,w,i} = lambda v·v_w − 1 + H_i,
   (1/3)h_i² < H_i < (2/3)h_i²,                                    (5)
where v=b/lambda for lambda>0; lambda=0 implies angular product term zero. Importantly (5) applies whether such ancestor row is hit or not, since it only uses the known first hit and s_addr ancestry.

## 5. The late path: O(l) debris or one dominating true row

If lambda<=1, equation (5) requires any hit to have v·v_w>(1−(2/3)h_i²)/lambda when lambda>0, hence cos(angle difference)>1−(2/3)h_i². The angular halfwidth is O(h_i), since 1−cos x>=2x²/pi² on |x|<=pi. Level-i reps separated by >1.5h_i, so only O(1) hits per eligible row. Lambda=0 gives no hits in (5). Total late-after-first hits O(l+1).

If lambda>1, put fixed circular cap
   I={angle w : lambda v·v_w>1}.
Every rep in I at every eligible ancestor row i>j is a genuine open hit by positive H_i in (5). Any extra hit (including closed boundary choices) is within an angular endpoint band of width O(h_i). Indeed cap halfangle psi=acos(1/lambda) and possible enlarged cap has halfangle <=acos((1−(2/3)h_i²)/lambda). For 0<=a<=b<=pi, with a,b in [0,pi/2] here (threshold positive),
   cos a−cos b = 2 sin((a+b)/2) sin((b−a)/2)
              >=2 sin²((b−a)/2)>=2(b−a)²/pi².
Hence angular excess <=C h_i, so O(1) additional reps per row by separation. Count O(l+1) debris across levels.

The active levels now are all i>j where u_i is eligible, irrespective of whether there are actually any hits. If none, no late mass. Otherwise let j_last largest active. By (4), total core I count across ALL active levels <=2 n_j_last(I)+O(l+1). This is at most twice the genuine hit count of that single largest-active row plus O(l+1), because that entire row's I reps truly in the ball by (5). Therefore total late-after-first hit count satisfies same bound (possibly zero true core). This does not mistakenly require all eligible horizontal bits active simultaneously; only use largest among chosen subsequence.

## 6. Finish

Any actual trace is covered by:
- a single synthetic rectangle of TRUE full fine rows (if any),
- <=2 fine boundary actual rows,
- <=12 transition actual rows (Delta>0 with coarse band only),
- at most one first late-hit row,
- tail mass bounded by twice one additional true row's hit count plus O(l+1), or O(l+1) alone.

All rows here count their actual hits, never all unused labels unless proven full. Thus if total r≥C(l+1) for a sufficiently large absolute C, either the true synthetic rectangle has at least c r labels or some actual circular row contains at least c r hits. Apply the two global nets of §2 with t=ceil(c' r) smaller than these thresholds. This proves the sublog upper simultaneously as an existence statement for every r-high threshold; different r may use different nets. At low r (e.g. original hard r~l) debris is not negligible, consistent with the known critical single-log hardness and near-all-selected small threshold behavior.

No contradiction to main49/337: those establish critical hard traces, whereas this theorem excludes high-threshold full log on this exact stock even with all bounded-radius off-table queries. No conclusions for larger radius>2, arbitrary correlated deletions/weights, arbitrary free P, or a different product embedding. The synthetic rectangles use only known planar box nets; no new result about free arbitrary product marginals (T9890 needs doubling for geometric inner boxes and is not assumed in this proof). Ordinary halfspace or disk generalization not needed here.
