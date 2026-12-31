# C1: genuine free-3D level splitting of the mixed-radix digit path table by two tiny geometric guards

## 1. New realization and exact scope
Use the mixed-radix input/output path encoding of main notes/108_interval_switches.md, section 5, with b=1 (three-dimensional unit balls). For positive depth d and bases m_i>=2 let
\[
 A_z=3^z,\quad B_1=1,\quad B_{i+1}=16 A_{m_i-1}B_i,\quad
 H_h=1+\sum_i A_{h_i}B_i,\quad w_h=C^{-4H_h},\quad
 T(v)=\sum_i C^{-3 A_{v_i}B_i},
\]
where the encoding base C is now any rational power of two >=2^16. (This C is not the exterior constant of a ball.) The input words are h,a; v(h) is the output word of the chosen switch table (the geometry works for any output map). All digits and indices are as in the main encoding, with i=1 the lowest input position. On the original unit circular cylinder the mark with input h is p_h=(w_h,V(T(v(h)))) where V(t)=((1-t²)/(1+t²),2t/(1+t²)). For a query (a,t), use exactly the main unit ball with
\[
 u=w_a/16,\ A=2u/(1+u²),\ \rho=2u²/(1+u²),\quad
 c=(A,\rho V(T(t))),\quad S=1 .
\]
Here A>0 and ||c||²=A²+rho²=2rho<1, so every actual query strictly contains the common origin and has actual radius one (ball exterior constant ||c||²-1 is negative).

Instead of the original single label h, put a distinct true point for each active level j with h_j>0:
\[
 p_{h,j}=\left(w_h,\ (1+\eta_{h,j}) V(T(v(h))+\epsilon_{h,j})\right),
 \quad \eta_{h,j}=w_h^2 C^{B_j},\quad
 \epsilon_{h,j}=C^{-4 A_{h_j} B_j}.
\tag{1}
\]
Both guard offsets are positive and tiny. The sites live in actual R³; they no longer all lie on the exact unit cylinder. Arbitrary subsets or finite nearby distinct clones of these level labels may be used.

**Theorem.** The query (a,t) hits (h,j) precisely when h>a in high-digit lexicographic order, its highest differing input digit from a is i=j, and the original main table hits h. Equivalently, in the original switch-path rule, there is exactly one surviving copy at the intended collected level, not all copies of that input label. Every comparison is strict. When the output is from the allowed interval-switch permutations of the main table, the level-split physical ball trace is precisely the corresponding layer-labelled interval path. Independent finite clones of a given level label can preserve the entire incidence table by strictness, but the theorem does **not** provide a query-controlled fraction of clones; all such clones have that label's designated trace.

This is a new genuine physical level-split operation preserving the original unit-ball queries and common core. The earlier path priority and cylinder encodings realize particular dyadic tables but do not supply this same perturbative operation on all level occurrences of an arbitrary original mixed-radix path stock. The all-scale C1 conjecture remains open: the finite specified threshold profile below spans only the radix-dependent range, not a polynomial window with the full logarithm.

## 2. Exact power and the three differing-level cases
Put y=T(v(h)), s=T(t), y'=y+epsilon_{h,j}, eta=eta_{h,j}, r=w_h/A>0. The actual guarded point's squared distance minus one is exactly
\[
 {\cal P}=w_h^2-2Aw_h+2\rho(1-V(y')\cdot V(s))
       +2\eta(1-\rho V(y')\cdot V(s))+\eta^2 .
\tag{2}
\]
This follows by expanding the real Euclidean norm and using A²+rho²=2rho. Define
\[
 U'=(1+u²)(1-V(y')\cdot V(s)).
\]
Then the first three terms of (2), divided by A², equal r²-2r+U'. For these tiny positive angle parameters y',s (all <1), the main elementary estimates remain valid:
\[
 \tfrac12 |y'-s|²\le U'\le4|y'-s|²,\qquad
 8 C^{-4\Delta}\le r\le16 C^{-4\Delta},\quad \Delta=H_h-H_a.
\tag{3}
\]
Indeed 1-V(x)·V(z)=2(x-z)²/((1+x²)(1+z²)), and 2rho/A²=1+u². The sums T are <2 C^{-3}, the added epsilon<=C^{-12} since h_j>=1, and u<1. Also eta=C^{-8H_h+B_j}<1 and rho<1/2. Thus the additional radial power in (2) is always positive and lies between eta and 4eta.

If h<=a then Delta<=0 and r>=8, so w_h²-2Aw_h>0; all angular and guard terms are nonnegative. This remains a strict miss for every level copy.

Otherwise take i the highest differing input position and z=h_i>a_i, hence z>=1. The main digit separation estimate, unchanged, is
\[
 0.6 A_z B_i<\Delta<1.1 A_z B_i .
\tag{4}
\]
It follows by summing all lower terms using B_{i+1}=16 A_{m_i-1} B_i, while A_{a_i}<=A_z/3. If the original output words differ, let l be their lowest differing output position and E=A_{\min(v_l(h),t_l)}B_l. The same main estimate is
\[
 \frac12 C^{-3E}\le |y-s|\le 2 C^{-3E}.
\tag{5}
\]
If output words coincide, y-s=0. When i is the intended collection position, a genuine original hit has both output low prefix match and either output equality at i or the allowed digit minimum condition, so when the output words differ its E is >=A_zB_i. For an original miss with h>a, its lowest output difference gives 3E<=A_zB_i (if l<i then 3E<=3B_i/16, if l=i incorrect digit minimum gives <=A_zB_i).

### Case i<j: radial guard alone excludes
Here 4Delta<4.4 A_{m_{j-1}-1} B_{j-1}=0.275 B_j, or a smaller value if i<j-1. Thus
\[
 \eta/(A w_h)=r C^{B_j}\ge8C^{B_j-4\Delta}
       >8C^{0.725 B_j}.
\]
Since the guard power is >=eta and the other nonconstant angular term is nonnegative, (2) is >=-2Aw_h+eta>0. The clone with a deeper intended level cannot hit.

### Case i>j: angular guard alone excludes, with no cancellation
The added exponent 4 A_{h_j} B_j is separated from **every** possible original lowest output-difference exponent 3 A_q B_l. If l<j, the latter is <=3 B_j/16; if l>j it is >=48 A_{m_j-1}B_j; if l=j, the ratio of A_q to A_{h_j} is an integral power of three and 3 A_q cannot equal 4 A_{h_j}. In the same-level case their absolute difference is at least A_{h_j} (if q<=h_j it is >=A_{h_j}, and if q>h_j it is >=5 A_{h_j}). Hence these integer exponents always differ by at least one. This is independent of the output map and sign of the original angular difference. From (5), if y-s is nonzero, its magnitude and epsilon then differ by a factor >=C/2. They cannot nearly cancel. If y=s only the guard remains. In all cases
\[
 |y'-s|\ge \epsilon/2,\quad U'\ge \epsilon^2/8=C^{-8A_{h_j}B_j}/8.
\]
Meanwhile i>j gives 4Delta>2.4 B_i>=38.4 A_{m_j-1}B_j. Combining with (3), U'>2r by an enormous strict factor. Therefore r²-2r+U'>0, and the positive radial guard only strengthens the miss.

### Case i=j: all original signs are retained
Write H=A_z B_i. Then r lies in (8 C^{-4.4H},16 C^{-2.4H}), eta/(Aw_h)=r C^{B_i}, epsilon=C^{-4H}, and H>=3 B_i.

For an original hit, (5) and the correct output rule give |y'-s|<=3C^{-3H} (including identical output words), hence U'<=36C^{-6H}. With C>=2^16 the bounds imply r<1/4 and U'/r<1/4. Thus r²-2r+U'<-3r/2. The normalized radial correction relative to Aw_h is at most
\[
 4\eta/(Aw_h)=4r C^{B_i}
       \le64 C^{-2.4H+B_i}\ll1 .
\]
It is strictly less than one, so (2) remains negative.

For an original miss at i, we have 3E<=H, hence |y-s|>=C^{-H}/2. The perturbation epsilon=C^{-4H} is negligible; |y'-s|>=C^{-H}/4 and U'>=C^{-2H}/32. From (3),
\[
 U'/r\ge C^{0.4H}/512>2
\]
as H>=3 and C>=2^16. Thus (2) remains strictly positive. This uses the deliberately enlarged base C to absorb the conservative constants in (3)--(5).

These cases prove the exact table. The coordinates are all distinct: different h have distinct w_h by the high-digit separation, and for the same h two intended levels have distinct eta offsets because the B_j are strictly increasing. The unit-ball centers/radii are the original ones, with positive actual A and common origin interior. Every finite incidence is strict, so arbitrary finite nearby faithful copies of a level point exist under a sufficiently small perturbation, with independent choices at distinct points. This is ordinary fixed-table robustness, not arbitrary query-dependent prefix control.

## 3. Deterministic specified-table threshold law in the identity-switch subcase
The split is especially transparent for identity switches, with all m_i=m. Let n=m^d, so our physical stock has
\[
  N'=nd(1-1/m)
\]
distinct active level points (one for each h with h_j>0). At layer i, for each line context (a_{>i},t_{<i}), positions z=0,...,m-1 are connected in increasing order by m-1 active labels, one for each z=1,...,m-1 (with the corresponding full h). A transition from input digit alpha to output digit beta on an identity line collects precisely the active labels z in (alpha,beta] if beta>alpha, and none if beta<=alpha. The exact geometry above keeps only their intended layer label.

For every mark set of size M among these active points, declare a line edge z blocked if its level label is marked. Break the m positions into consecutive runs separated by blocked edges. Inside each run choose reversal of its position ordering as the output-digit permutation (one singleton if necessary). Every transition stays inside its own run, so every routed query avoids all marked labels. These permutations are chosen independently across all line contexts and levels, after the mark set is known. The overall layer map from (a_{\ge i},t_{<i}) to (a_{>i},t_{\le i}) is a bijection. Hence routing all n possible start words a through the chosen permutations visits every state exactly once at each layer. Each routed query (a,t) is one of the designated actual unit balls.

For a run with s positions, reversal gives total upward transition count \lfloor s²/4\rfloor over its s possible inputs (each upward step collects s-1-2j labels). Downward steps give zero. Thus the sum of actual unmarked hit counts over all n routed queries is exactly the sum of \lfloor s²/4\rfloor over all runs of all lines at all layers. Across the entire roster there are nd positions summed and
\[
 B=dn/m+M
\]
runs (one per line plus one per blocked edge). Cauchy and floor(s²/4)>=(s²-1)/4 give average hit count at least
\[
 \frac1{4n}\left(\frac{n^2d^2}{B}-B\right)
   =\frac d4\left(\frac1\beta-\beta\right),\qquad
 \beta=\frac1m+\frac{M}{nd}.
\tag{6}
\]
This is a count on the **actual physical incidence table**, not a weighted objective with virtual marks.

In particular, for integer thresholds 1<=k<=dm/16 (where the interval is nonempty), any mark set of size
\[
 M\le\min\{N'/8,\;nd^2/(32k)\}
\]
still misses a designated query with >=k hits. Indeed beta<=1/m+(1-1/m)/8<=9/16, so 1/beta-beta>=1/(2beta). The threshold condition gives 1/m<=d/(16k), whence beta<=3d/(32k); (6) is >=4k/3. Therefore
\[
 \tau_k(\text{specified actual unit-ball traces})=
 \Omega\bigl(\min\{N',nd^2/k\}\bigr) .
\]
The matching order upper bound for **these designated traces only** uses at every line the active labels z divisible by Q=max(1,ceil(k/d)). Any transition avoiding these marks collects at most Q-1 per layer, so <k total since d(Q-1)<k. At most nd/Q<=nd²/k marks are bought; also at most N'. Thus the displayed threshold profile is tight to constants for the specified family on that interval. The freely varying other balls on the same stock can only increase strong cost; the specified upper does not apply to them.

For the binary case one can use the sharper simple statement without (6): each line has just one potential active edge. If unmarked, swap its two positions, else use identity. Every path avoids marks and the sum of unmarked hits across the n routed queries is N'-M exactly. With M<=N'/2, some actual query hits >=d/4 labels. So k=floor(d/4) forces Omega(N') marks on this true 3D unit-ball stock, N'=d 2^{d-1}. This proves a full-log order at that fixed threshold with an elementary deterministic level-copy argument, not the asymptotic sharp leading constant of the main paper.

For general fixed m the lower price on the specified interval is of order (N'/k)d in its unsaturated part, and log R (R=N'/k) is asymptotic to d ln m in the relevant ranges as d grows. Thus this gives a fixed-radix full-log constant factor over a limited threshold band, not over a polynomial interval with growing radix and uniform leading factor. Increasing m to span a polynomial threshold ratio loses the 1/ln m factor. The original all-threshold C1 challenge still needs a mechanism forcing many independent scale layers on one free 3D stock, such as a genuinely query-controlled common partial-clone prefix; (1) alone does not produce it.

## 4. Independent exact control
The companion replay implements exact sparse dyadic polynomial arithmetic (powers of two with arbitrary nonnegative integer exponents) to evaluate actual squared Euclidean ball power directly from the rational coordinates in (1). It also checks the separately simplified identity (2), digit-rule incidence for identity and nonidentity mixed-radix switches, and the angular/radial guards for all differing-level cases. Exact integer signs are obtained by clearing positive denominators; huge gaps use a rigorous leading-prefix sign bound, not floating logarithms. It includes exhaustive small physical tables plus selected larger mixed-radix word pairs. A separate small exhaustive/routed mask checker verifies the reversal permutation counts and specified-net upper on actual level incidence. These controls support the strict analytic proof, not an assertion about unknown additional ball traces.
