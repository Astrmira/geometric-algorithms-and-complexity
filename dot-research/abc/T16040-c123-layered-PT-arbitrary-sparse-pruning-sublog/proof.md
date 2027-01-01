# Arbitrary sparse pruning cannot rescue the layered PT all-scale ball construction, even deleting every old guard

## Statement

Let P_l be the full layered even-block ordinary 3D PT construction of main49 or its independent scale variant337; exact geometry and notation in341. Let S_l be ANY surviving substock obtained by deleting d_l=o(N_l) labels, where N_l=(l+3)2^l/4. There is no requirement to keep either top guard, or any specific original label. For every fixed 0<a<=b<1, uniformly for integer thresholds N_l^a<=r<=N_l^b,

   tau_r(S_l, all ordinary Euclidean balls) = o((|S_l|/r) ln(|S_l|/r)).

All centers and all positive radii are allowed, open or closed. In fact put delta=d_l/N_l, rho=delta^(1/3)+l^(-1/2), t=ceil(rho l), R=N_l/r. For sufficiently large l and delta small enough that 1<=t<=l/2, and r>=C(l+1), r<=|S_l|, the upper bound is

   O(R[1+ln ln(4+R)] + rho R[1+ln(2+R)] + 2^t).

Constants are absolute. This extends342 (no fixed guard assumption and only sparsely many new guards); the quantitative overhead 2^t is harmless precisely on fixed polynomial windows. Does not cover arbitrary positive-fraction deletions or arbitrary free C1/C3 stocks.

For clarity D=K8^l below denotes the ANGULAR precision/spread quantity of341, not deletion count d_l, and B=4096D². Use theta_i=sigma B^(i-l), sigma<=1/4. As in341, rows (i,u) have marker a_u+theta_i m_i', angles V_i, with i>=1 angular prefix depth i-1 and |V_i|=2^(i-1), V_0 singleton. Ordinary physical hits obey exact signed power
   F=Delta/theta_i² + b·v_w −(m_i'−x)^2−theta_i²/4,
   x=(a−a_u)/theta_i, Delta=s²−||b||², lambda=||b||.
All synthetic net families A–D, basic horizontal separation, angular prefix nesting and fixed-angle zero-nearest exceptions are from341. We will use the deletion-robust negative branch of342 on a new regular stock. The new ideas are sparse macro guards and a two-cap late path that works for substantially larger lambda without ANY guards.

## 1. Sparse, disjoint macro guards with negligible exceptional mass

Partition full horizontal leaf addresses by their l binary bits. Pick the t consecutive bit levels j=l-t,...,l-1; put J0=l-t. At level j the eligible rows are exactly the dyadic blocks whose leaf bit j is zero; each such row/block has angular capacity 2^(j-1) and horizontal block width 2^j. A row is good if at most rho of its original angular labels were deleted. Each good row has surviving labels (rho<1). Its actual surviving extreme angular points will be eligible guards.

Call a full leaf uncovered when it is not in ANY good row block in this t-level band. Uniformly over all 2^l leaves, the count of eligible bits in the band is binomial(t,1/2), hence the fraction with fewer than t/4 eligible bits is <=exp(-c t) for absolute c>0 (standard Chernoff or direct binomial bound). Every other uncovered leaf is in >=t/4 bad row blocks. Each bad row with d_j deletions covers 2^j<=2d_j/rho leaves. Sum over all bad rows in the band: the number of bad leaf-level incidences is <=2d_l/rho. Therefore

   uncovered leaf fraction u <= exp(-c t)+8d_l/(rho t 2^l)
          <= exp(-c t)+O(delta l/(rho t))=O(rho),

using t>=rho l, delta<=rho³ and rho>=l^(-1/2). This is a deterministic counting argument over full binary addresses, not assumed random deletions.

Take all maximal-by-containment good blocks in the band. They are disjoint dyadic blocks and cover every covered leaf. There are at most 2^t, since each width >=2^J0. For EACH selected macro block of level j, purchase the two surviving angular extremes of its good row (one if coincident). These are actual S_l labels, possibly totally different from original341 top guards.

Now restrict to a regular stock S0 subset S_l by removing the following original labels (when already deleted do not double-count):
- all rows at levels i>=J0, including the macro guards themselves (still purchased separately);
- all finer rows whose aligned block is disjoint from every selected macro;
- in any finer row contained in macro j, all labels whose directions lie outside the closed angular order interval between that macro's purchased extremes.

Every finer aligned block is either contained in exactly one macro or disjoint, by nesting; no mixed block. The first removal costs O((t+1)2^l)=O(rho N_l), because each internal level contributes exactly 2^(l-2) labels and top contributes 2^(l-1). The second costs O(u l 2^l)=O(rho N_l), since finer row label count <=its block width and rows at a fixed level are disjoint; all their leaves are uncovered.

For angular removal, fix selected macro j. The number q_j of ORIGINAL V_j directions outside its surviving extreme span is <=deleted labels of that row <=rho*2^(j-1). For every fine i>=1 inside macro, by341 vertical prefix nesting the corresponding number in V_i is <=2^(-(j-i)) q_j+O(1), since the outside span is at most two end intervals. Number of fine rows at this i in the macro is 2^(j-i-1), so total removed there <=q_j/2+O(2^(j-i)). Sum over i<J0, also level0 at cost O(2^j), to get O(l q_j+2^j). Sum over disjoint macros, whose widths sum <=2^l, and get O(rho l 2^l+2^l)=O(rho N_l). Thus total original missing from S0 is

    d' = N_l−|S0| = O(rho N_l).                                      (1)

The removed-if-surviving set will be handled by a single ordinary VC net below. The main proxy nets are built on S0, not the original full rows.

## 2. High transverse center norm: all regular positive hits are globally fine

Fix an actual query missing ALL purchased macro guards. Put lambda=||b||. Consider first lambda>=300D. As in341 §5.1 choose up to two exceptional top directions closest to the two zeros of b·v in angle (when b!=0). Any other direction from any V_i obeys |b·v|>=lambda/(3D). The two exceptional angle carrier traces remain covered by A/B type individual carrier nets on S0, regardless of positive/negative sign.

Take any nonexception regular nonnegative hit, on level i<J0 in selected macro level j>=J0. Its direction lies in the selected macro's angular extreme span and has B_w=b·v_w>=lambda/(3D)>=100. Let U_j be maximum B_w over full V_j restricted to that closed span. It includes the two actual guard directions, and includes the hit's direction by vertical nesting. Since the directions lie in an arc of width<1 radian, some extreme has score >=U_j/2 (the cosine maximum is endpoint or interior maximum as341). The real hit marker and macro marker have horizontal distance <=2theta_j: aligned starts inside the same macro have spread <=16theta_j/(B-1), finer marker shift <=theta_i<=theta_j/B, macro shift <=theta_j. The exact guard-miss comparison of341 §3 with local scale theta_j in place of sigma now gives

    U_j/2 <= U_j/B² +4 sqrt(Delta/theta_j²+U_j/B²)+4+theta_j²/4.

Indeed lower hit gives (a−x_i)^2<=Delta+theta_i² U_j, and the guard miss gives Delta+theta_j²U_j/2<=(a−x_j)^2+theta_j^4/4. Subtract using the distance bound. Thus for U_j>=100 we have Delta>0 and W=sqrt(Delta)>=theta_j U_j/20 >=theta_j lambda/(60D). Since theta_i<=theta_j/B and B>3840D,

    theta_i <= W/(64 lambda).

In particular every nonexception, nonnegative hit in S0 is in the GLOBAL fine level prefix defined by parameter M=lambda and cutoff theta_i<=W/(64M); if Delta<=0 none exists. This conclusion does not use any common macro angular span or a common macro guard row.

By exact fine-band argument341 §4, on that global fine level prefix any nonnegative-score label lies in at most two truly contained synthetic D-boxes (layer prefix × trimmed horizontal interval × nonnegative angular intervals), at most two actual boundary rows, or is outside; B_w in [0,lambda] is all the argument requires. Restrict those boxes/rows to S0. Thus the entire positive portion for lambda>=300D is covered by those literal surviving proxy traces plus two exceptional angle carriers.

## 3. Moderate norm: single horizontal parent block, exactly TWO late caps

For lambda<300D use no guards. Choose M=max(1,lambda). If Delta>0, global fine prefix uses theta_i<=W/(64M), as above. At first nonfine layer i0 and the next one (if present), horizontal candidate starts satisfy
   |a−a_u|/theta_i <=1+sqrt(4096M²+lambda)<66M.
Distinct eligible even starts have gap >15Btheta_i, by341; since M<=300D and B=4096D², each such layer has at most one candidate row (certainly absolute constant). Count these as transition rows. Every later lower layer satisfies
   0<=Delta/theta_i² <=4096(300D)²/B^4 <=h_i²/4096,
where h_i>=1/D. If Delta<=0 use all lower layers as late immediately; no fine/transition. We only need layers i<l (top treated as actual row or already removed).

For a positive hit in any late layer there is an absolute bound
   |a−a_u|/theta_i <= 20 sqrt(D)
since 0<=lambda<300D, suppressed positive Delta, or Delta<=0. In the full original stock this implies at most one candidate eligible row per layer, by even start gap. If no original late hit, no surviving one. Let j be first original late layer with a nonnegative hit, and choose nearest full leaf a_s to a. Then |a−a_s|<=20sqrt(D)theta_j. Treat layer j and j+1 as at most one actual row each (if present).

For every subsequent later lower layer i>=j+2 containing a positive hit, its aligned start u is within 21sqrt(D)theta_i of a_s. If it were outside the aligned (i+1)-block containing s, binary marker separation would give |a_s−a_u|>15theta_(i+1)=15Btheta_i, impossible. Therefore the unique candidate is the eligible LEFT child of that (i+1)-block, with start u=floor(s/2^(i+1))*2^(i+1), regardless of whether bit i of s is zero or one. For every i>=j+2, i<l (including layers with no hits), write b_i∈{0,1} for bit i of s; the actual candidate row exists and exactly

   x=(a−a_u)/theta_i = 16 b_i + e_i,
   |e_i| <= 20sqrt(D)/B² +16/(B−1) <= h_i²/200.                      (2)

This uses base-B addresses from341; the bit-i contribution is 16theta_i and the lower digit tail is bounded by geometric series. Also if Delta<0, the first hit gives |Delta|/theta_j²<=lambda, hence for i>=j+2, |Delta|/theta_i²<=300D/B^4<=h_i²/4096. Positive Delta was already suppressed, or zero.

Write c_0=1, c_1=225. The exact ball inequality in these candidate rows reduces to

    F=B_w−c_(b_i)+E_i,
    E_i=Delta/theta_i² +[1−m_i'^2−theta_i²/4]
           +32b_i(m_i'−1)+2(m_i'−16b_i)e_i−e_i².                    (3)

The norm correction of341 is between .43h_i² and .52h_i². Since i<l, theta_i<=sigma/B, hence theta_i²/4<=h_i²/1024, so |m_i'−1|<=h_i²/3. Inserting (2) into (3) gives |E_i|<=12h_i². No approximation to the spatial stock is made; (3) is an exact identity with a bounded residual.

Thus actual nonnegative hit set in such a row differs in at most O(1) angle labels from the fixed cap I_b={w:B_w>c_b}, for its type b_i. In fact a symmetric-difference label has |B_w−c_b|<=12h_i². Here i>=2, so h_i<=1/64; if such label exists then lambda>=1/2. Divide by lambda and use the inverse cosine Hölder bound of341: it lies in an angular O(h_i) neighborhood of the at most two relevant threshold angles, including extremal/empty caps; level-i angular separation >1.5h_i bounds the number by an absolute constant. This includes ties for closed queries. The same symmetric difference bound holds upon arbitrary restriction to survivors. So the late path has only TWO cap types, the constant thresholds 1 and 225, from the two actual parent-child binary positions. It need not be a path of nested horizontal eligible blocks; the second type is crucial.

## 4. Two different upward relations, at most O(d') exceptional labels

We now repair deleted angular capacity in both late types. Use only original row identities, and count missing labels relative to S0 (d' in (1)). Type0: for any row i>=1 its nearest strictly coarser eligible ancestor is exactly342 §3. On the later type0 path in §3, consecutive type0 levels are consecutive such ancestors.

Type1: for a row start u at level i>=1, look at the binary bits of u ABOVE i. If there is a first larger index j with bit j equal 1, assign this row to the left child of that (j+1)-block, namely row (j,floor(u/2^(j+1))*2^(j+1)); otherwise it has no type1 successor. This definition is independent of query and s. Indeed a type1 source row is the left sibling of s's own block at i, so the bits above i agree with s; next bit one above i is its next larger type1 level. Thus on the later type1 list, consecutive type1 rows obey this successor relation. They need not be nested spatially.

For a fixed target type1 row at level j and fixed gap j-i, at most ONE original source row maps to it: source upper bits above j are target's, bit j is one, every intermediate bit i+1,...,j-1 is zero, bit i zero in source ROW START, and lower bits zero by alignment. (The corresponding leaf itself has bit i=1.) This is the exact counterpart of type0, where intermediate bits are ones and higher target bit zero. Both relations always have vertical prefix nesting V_i⊂V_j, and each original angle's descendant cell has 2^(j-i) representatives.

For EACH relation separately mark its source label bad if its descendant cell on its target has fewer than TWO S0 survivors. By the same count as342, for target with d_j' missing labels and gap h the marked count is <=2d_j'/2^h (disjoint bad cells each lose >=2^(h-1)), and only one assigned row per gap. Summing gaps and rows bounds each of these two bad label sets by 2d'. No marks when successor does not exist. This does not assume any target survives or lies in a retained macro.

On either of the two actual late subsequences, consider cap I_b and the count s_i of its S0 representatives on each candidate row. For any nonfinal row, remove its marked labels and O(1) boundary-prefix labels whose descendant cells straddle cap endpoints. Each remaining representative has at least two S0 descendants in that cap on the next row of the SAME type, in disjoint cells. Therefore
   s_i <= (1/2)s_next + bad_i + O(1).
As in342 sum to bound total cap survivors by twice final cap survivors, twice actual bad cap labels, and O(l+1). Some descendants/marked labels might NOT actually hit because the residual (3) has either sign; but by §3 actual row hit counts differ from cap by O(1) per row, so after summation the final cap count is <=true final row hits+O(1), and the total marked cap count is <=marked ACTUAL hit count+O(l+1). Hence the entire late positive portion is bounded by a constant sum of at most two final actual row traces and actual hit mass in the two bad sets, plus O(l+1). Single/empty lists are immediate. The first/next actual rows and transition/fine pieces were already handled. This proof remains valid when large candidate rows or whole macros have zero survivors.

## 5. Negative branch and total net price

For all lambda use original negative geometry341 and the fixed deletion-bad set of342 §2 with missing count d'. It has <=4d' original labels and bounds negative transfer by actual surviving H_in mass, its actual bad hit count, and a constant number of real endpoint rows and angle carriers. It did not require any guards. Already-inner and near/zero exceptions are literal as before.

Let T be the union of S_l\S0 with all surviving bad labels from §4 and negative transfer. It is fixed before any query and by (1) has |T|<=O(rho N_l). Purchase a generic ordinary ball strong VC net on T at threshold ceil(c r) (skip if |T| smaller), price O(rho R[1+ln(2+R)]), for absolute small c>0. Purchase A–D (real row/angle carrier traces, global true inner-halfspace and synthetic axis-box nets) on S0 with the same threshold, price O(R[1+lnln(4+R)]). Include the <=2^(t+1) actual macro guards. All purchased labels are original survivors, including every guard.

A real r-heavy query either hits a purchased guard, or its surviving mass decomposes as above: literal proxy pieces, actual T hit count, and O(l+1) debris. The proxy count is bounded absolutely (fine boxes/rows, transition and first/next and two final rows, negative endpoint/carrier and H_in). If r>=C(l+1), choose C sufficiently large so debris cannot carry half the mass and c sufficiently small for some purchased family to hit. This proves the quantitative theorem. For fixed polynomial window, R>=N_l^(1-b), rho=o(1), t=o(l), and N_l=Theta(l2^l), so 2^t=o(R); also logarithmic ratio from first term tends to zero, and rho term normalized by R ln R tends to zero. Since |S_l|~N_l, the claimed uniform sublog follows.

This proof supersedes sparse deletion protection of342 specifically in fixed polynomial windows; 342 still supplies the stronger overhead-free quantitative estimate when its original two guards are protected. The new result leaves positive-fraction deletions, other free ordinary stocks, and all original C1/C3 questions open. The exact sign/bit path proof is independent of native controls; they verify actual rational physical balls, protected and unprotected deletion patterns, two upward relations and macro guard/leaf bookkeeping.
