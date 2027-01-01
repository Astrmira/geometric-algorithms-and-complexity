# Layered PT stock: all polynomial-radius actual balls are sublog at high thresholds (extension of338)

## Statement and scope

On the full distinct even-block layered PT stock of main49 or packet337, binary depth l, N=(l+3)2^l/4, arbitrary query centers, allow actual ordinary open/closed balls of every radius <=Lambda, where Lambda>=1 can grow with the stock. Define M*=Lambda+1 and integer J>=1 the least with B^(J-1)>=128 M*, using B=4096(K8^l)^2 of the stock. Then for an absolute constant C and integers
   r >= C 3^J (l+1+J),   r<=N,
all such r-heavy balls have a strong net of size
   O((N/r)[1+ln ln(4+N/r)+3^J+J 2^J]).                               (1)
No constants beyond absolute in (1). For any fixed power Lambda<=N^A, J=O_A(1), giving the same O_A((N/r)[1+ln ln(4+N/r)]) high-threshold bound as338 but for all polynomially large radii. Even for Lambda<=B^[(1-delta) log_3 l] with fixed delta>0, J<=(1-delta)log_3 l+O(1), all polynomial-window thresholds r in [N^a,N^b] for fixed 0<a<b<1 satisfy (1)=o((N/r)ln(N/r)). This is a genuine superpolynomial radius regime. It remains **not** a bound for all arbitrarily large unbounded-radius queries, arbitrary stock deletions, or free R³ samples.

The new ingredient relative to338 is that when horizontal radius becomes wide, each late layer may have many rows, but their offsets fall into a finite common type alphabet determined by at most J digits of one nearest query horizontal address. Each type's angular count still has uniform geometric refinement and a dominating largest active actual row. This bypasses a bound on center direction but preserves actual strict labels.

## 1. Common geometric inputs of338

Coordinates, marker separation, angle nesting, actual rectangle/row nets exactly as338:
   p_{u,w,i}=(a_u+theta_i m_i', rho_i v_w), rho_i=theta_i²/2,
   theta_i=sigma B^(i-l), h_i=1/(K8^i).
For original49 sigma=1/(16D), 337 general 0<sigma<=1/4. m_i' in [.7,1]; compensated normal term m_i'^2+theta_i²/4 differs from (1-h_i²/4)² by <=h_i²/64 (and original corresponding error theta_i²/4<=h_i²/1024). Thus on every **nontop** level i<l, since theta_i²<=sigma²/B² and h_i²>=1/D², one also has
   |m_i'−1|<=h_i²,  theta_i²<=h_i².                                   (2)
Top level i=l has only one horizontal row and can be treated as one exceptional row regardless of its angular hits.

Every pair of distinct row markers x_{u,i}=a_u+theta_i m_i' has distance >0.6 max(theta_i,theta_j). Same-layer aligned start gap >15theta_i. More generally if two horizontal addresses (a_s full leaf, a_u aligned) differ in a bit position >=i+q, their distance >15 B^q theta_i: first differing high digit dominates lower digit sum <1/(B−1) of that digit's unit. Thus if all candidate aligned starts at layer i lie in an interval of length <15 B^q theta_i, they share all bits at positions >=i+q (low bit position numbering 0), and there are at most 2^q such aligned starts (bits below i all zero). This holds also q>l-i by zero padding, giving an innocuous looser bound. Even-block eligibility only reduces the count.

Angular rep sets V_i as in338, fixed circular interval I counts n_i(I) satisfy
   n_i(I)<=2^{-(j-i)} n_j(I)+16     (1<=i<=j),
and level0 at most one. Sum over any active level subset ending j is <=2 n_j(I)+16(l+1)+1. Angular chord separation >1.5h_i. Direction order follows first differing angle, since angle each ≥1/u_j and subsequent total≤2/(7u_j).

All rows' heavy circular interval traces at absolute threshold t hit using O(N/t) actual labels (choose every t-th angular label on each row of length>=t). Synthetic rectangles of pairs (i,x_row) at threshold t hit in O((N/t)[1+ln ln(4+N/t)]) original labels by AES planar box strong nets; repeated coordinates handled by tiny order-preserving perturbation of synthetic labels as338. We only use rectangles truly contained in actual ball traces.

## 2. Query-specific parameters and fine prefix rectangle

Take any nonempty real query with center (a,b), radius s<=Lambda, lambda=||b||. Actual hit implies lambda<=s+rho_max<=Lambda+1=M*. Put M=max(1,lambda), and define J_q smallest positive integer with B^(J_q-1)>=128M, so J_q<=J. This query-specific M, not global M*, will be used in small-error bounds divided by lambda.

Exact normalized power at row marker:
   F = Delta/theta_i² + b·v_w − (m_i'−x)^2 − theta_i²/4,
   Delta=s²−lambda², x=(a−a_u)/theta_i.                               (3)
If Delta>0, W=sqrt(Delta). Fine prefix levels are theta_i<=W/(64 M). Unnormalized power on a row is
 W²−(x_row−a)^2 + theta_i² b·v_w−theta_i^4/4
where correction magnitude <=2M theta_i². Put beta_i=8 M theta_i²/W<=theta_i/8. If distance |x_row−a|<W−beta_i, all angular labels strictly hit; if >W+beta_i all strictly excluded. Thus by marker separation, at most one row at each endpoint a±W can lie in its own boundary band (even across ALL fine levels), and if it is inside [a−W,a+W], no finer/coarser row can be between it and that endpoint (distance <=theta_i/8 would contradict 0.6max). So removing at most two inside boundary rows can be accomplished by trimming endpoints of this x interval. All remaining fine labels with these x coordinates form one TRUE contained synthetic rectangle (layer-prefix × x interval). Every other true fine label lies on at most two boundary rows. Same argument as338 with M-dependent fine threshold; constants cancel.

## 3. Broader horizontal rows during a finite transition, then bounded type alphabet

If Delta>0 and more levels remain, let i0 be first nonfine level. Then Delta/theta_i0²<(64M)^2. Designate the next J_q layers starting i0 as transition (or all remaining if fewer). On each such layer any hit in (3) satisfies
   |a−a_u|/theta_i <= m_i'+sqrt(lambda+max(Delta/theta_i²,0)) < 66 M.
Hence candidate a_u lie in one interval length<132M theta_i, much smaller than 15 B^J_q theta_i, so at most 2^J_q possible rows by high-digit fact of Section1. Thus transition hits covered by at most J_q 2^J_q actual rows. After these J_q steps, at every later i
   Delta/(M theta_i²) <=4096 M/B^(2J_q) <= 1/(4 M B²) <= h_i²/4096,    (4)
using B^(J_q-1)>=128M and B=4096D². If Delta<=0 there is no fine or transition part, and late band begins at 0. If all layers were fine or in transition, remainder unnecessary. Also remove top i=l from any still-late band as at most one exceptional row.

At every subsequent hit row, either Delta<=0 or positive obeys (4). Thus
   |a−a_u|/theta_i <=1+sqrt(lambda+max(Delta/theta_i²,0)) <=3 sqrt M.
Let j be first late layer with any hit (if none, skip). All hit rows in that layer contained in interval length<=6 sqrt M theta_j, hence at most 2^J_q rows; designate them exceptional. Pick nearest full horizontal leaf address a_s to a. Since one hit row start is a leaf address, |a−a_s|<=3sqrt M theta_j.

For any actual hit row at an i>j still late and below removed top, |a_s−a_u|<=3sqrt M(theta_j+theta_i)<=4sqrt M theta_i, so high bits at positions >=i+J_q agree, by Section1. Write
  x = (a−a_u)/theta_i = T + xi,
  T = 16 sum_{p=0}^{J_q−1} epsilon_p B^p,
  epsilon_p = s_bit(i+p) − u_bit(i+p) in {−1,0,1},
  xi = (a−a_s)/theta_i + low-tail(a_s)/theta_i.
Bits beyond l zero; u aligned, low bits 0. Low-tail absolute <=16/(B−1). Since i>j,
  |xi|<=3sqrt M/B +16/(B−1) <=20sqrt M/B.                              (5)
Thus possible offset types T form at most 3^J_q integers, fixed across all late levels; signed-digit expressions unique as B>=3. At a particular level for a given s and T there is at most one valid aligned eligible row u, since its higher digits and its J_q bits determined by s and the signed difference digits. Some types may be invalid at some levels (require bit outside {0,1}, even eligibility, or padding). Keep only types ever actually hitting a late row below top and after j; then |T|<=4sqrt M follows from that row's |x| bound and (5). For each kept type its **active levels** are all remaining late i>j below top where the corresponding row is valid, independently of whether it actually hits. Formula for x=T+xi holds at all its active levels, with same bounds.

If Delta<0, first late hit j implies |Delta|/theta_j²<lambda by (3), so at i>j we have |Delta|/(M theta_i²)<=1/B²<=h_i²/4096. Thus both signs of Delta and zero are handled in all remaining active levels.

## 4. Each type has one fixed angular cap up to O(1) label exceptions

For any active row and kept type T, (2),(5) imply
   F = lambda v·v_w − (1−T)^2 + E_i,
   |E_i| <= C_1 M h_i²,                                               (6)
where b=lambda v if lambda>0. Indeed Delta/theta_i² bounded in absolute value by M h_i²/4096 (positive by (4), negative by previous paragraph), radial theta_i²/4<=h_i², and substitute m_i'=1+delta_i with |delta_i|<=h_i². Squared horizontal difference from (1−T)^2 is
  2(1−T)(delta_i−xi)+(delta_i−xi)^2.
Its absolute value is O(sqrt M h_i² + M/B + h_i^4 + M/B²)=O(M h_i²), by |T|<=4sqrt M, (5), h_i<=1 and 1/B<=h_i²/4096. Constants universal, not depending on lambda, J or depth.

If lambda<1/4, then M=1, |xi|<=20/B tiny. For T=0, m'>=.7 so (m'−xi)^2>.48, while lambda+max(Delta_i,0)<=.25+1/(4B²)<.26; impossible hit. For nonzero T, |T|>=16 and the squared term much larger; impossible as well. Hence no actually hitting type in the remaining late band in this case (other exceptional rows/rectangle still accounted for).

For lambda>=1/4, M/lambda<=4. Divide (6) by lambda and compare to fixed angular cap
   I_T={ angle w : v·v_w > (1−T)^2/lambda }.
Actual sign can differ from this fixed cap only where
   |v·v_w − (1−T)^2/lambda| <=4 C_1 h_i².                              (7)
Such angular set is at most two endpoint bands of total angular length O(h_i), uniformly even if the threshold lies outside [-1,1] or near ±1. A direct proof: for 0<=a<=b<=pi, cos a−cos b =2 sin((a+b)/2)sin((b−a)/2) >=2 sin²((b−a)/2)>=2(b−a)^2/pi², since (a+b)/2 lies between (b−a)/2 and pi minus that number. Thus inverse cosine is globally Hölder-1/2; clip the interval of admissible cosines to [-1,1]. If it spans the full interval this still gives O(h_i) with a large absolute constant because then h_i bounded below. If empty no bands. Level-i angle reps have chord separation >1.5h_i, hence only O(1) possible disagreements in row trace. This includes closed ties and cap endpoint ties exactly.

For each type T, let j_T be its largest active level. By angular nesting (4), sum of actual row hit counts over its active levels is at most
   2 n_j_T(I_T) + C_2(l+1)
   <= 2 (actual hit count of its unique row at j_T) + C_3(l+1).        (8)
Last inequality uses same O(1) disagreement even if this last active row has zero hit. Empty active type omitted. This is why we retained **all valid active levels**, not only those with positive cap counts; no monotonicity of the horizontal eligibility bits is assumed. Sum (8) over at most 3^J_q types, and we have a bound by twice the hits in at most that many actual selected rows plus C_3 3^J_q(l+1) debris. Duplicate selected rows only improve upper counting, not hurt hitting.

## 5. Global net at threshold r

For any r-heavy true ball, actual trace covered/count bounded by:
 a) a single TRUE synthetic rectangle of fine full rows;
 b) at most 2 fine boundary rows;
 c) at most J_q 2^J_q coarse-transition rows;
 d) at most 2^J_q first-late rows and one top row;
 e) tail as in (8): <= twice the sum of hit counts in at most 3^J_q actual rows + C_3 3^J_q(l+1).
If fine rectangle has >=r/2 actual labels, a rectangle strong net at threshold ceil(r/3) already hits. Otherwise if r>=C 3^J(l+1+J), the additive debris <=r/4 after choosing C large, and one of O(3^J+J2^J) exceptional/dominating rows has >=c r/(3^J+J2^J) actual hit labels. Threshold ceil(c' r/(3^J+J2^J)) with small fixed c' is enough; r assumption avoids degenerate rounding issues. Use row net on every actual row at this lower threshold. Rectangle purchase cost O((N/r)[1+lnln(4+N/r)]) and all-row purchase cost O((N/r)(3^J+J2^J)). This proves (1) uniformly over all queries ≤Lambda. No need to find actual decomposition to construct these universal nets.

At fixed Lambda<=N^A and B>=4096*64^l, N=Theta(l2^l), so J=O_A(1). If Lambda<=B^[(1-delta)log_3 l], J<=(1-delta)log_3 l+O(1), 3^J=o(l), J2^J=o(l), and threshold requirement is polylog N. For any fixed polynomial window N^a<=r<=N^b, ln(N/r)=Theta(l), RHS (1) normalized by (N/r)ln(N/r) then tends to zero.

## 6. Scope and remaining gap

The improvement handles all polynomially large and some superpolynomially large actual radii on the exact complete layered stock, not just unit/tangent queries; this is distinct from main120 (single-cylinder digit stock). It leaves arbitrarily large radii for which J comparable to l (type palette too big), arbitrary deletions/weights, free3D C1/C3, and true same-stock alternative constructions open. For extraordinarily large radii, our earlier fixed-stock lexicographic halfspace+disk theorem eventually applies but its geometry-dependent threshold does not automatically bridge the full gap left by (1). No implication that all 3D ball families have sublog nets, and the known k~ln N hard critical table remains consistent with the threshold requirement.
