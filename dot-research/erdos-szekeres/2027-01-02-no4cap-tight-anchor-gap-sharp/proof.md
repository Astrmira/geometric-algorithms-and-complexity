# Sharp weighted corridor bound between consecutive zero-offset anchors

This is a new actual geometric local theorem at arbitrary fees: for any finite actual GP no-four-cap weighted stock, if consecutive backward rows k,k+1 have offset-zero points h,g and h is tight (S_h=k), then the n points strictly between h,g in x order have total mass at most 1-2^(-n). The bound is exact for every n>=1, even when every nonempty regular row contains a tight offset-zero point. It is not an unrestricted weighted theorem.

## 1. Actual geometry of the anchor gap

An offset-zero point is unique within its row. The higher-row zero-offset g cannot precede h: that would force the edge to the lower row type2 and e_h>=e_g+1, impossible. Any intervening point p satisfies lambda_p<=k. A point of row k+1 before its zero-offset point would contradict strict increasing e in that row; a point of higher row preceding g would force e_g>=e_p+1, equally impossible. The edge h→p is type2, so e_p>=k+1. The edge p→g must be type1 because its target lambda_g=e_g=k+1. Therefore h,p,g is cap: a cup turn would require A_pg>=A_hp+1>=k+2, but A_pg=k+1.

Consequently U_hg=1: any cup path from h to g with an internal vertex would make its first internal vertex form a cup with the endpoints (the remaining edge slopes in a cup are all strictly larger than its first edge slope, hence so is their weighted-average long slope). For two intervening points p<q, exactly one of h,p,q and p,q,g is cup: both cups would give forbidden U_hg>=3, while both caps give a forbidden four-point cap.

Define alpha_p=slope(h,p). If p<q and alpha_p<alpha_q, h,p,q is cup and p,q,g is cap, hence p→q is type2 (a type1 edge forces every successor turn cup), giving e_q>=e_p+1. Conversely alpha_p>alpha_q makes h,p,q cap, so p→q is type1 (type2 forces every preceding turn cup), giving lambda_q>=lambda_p+1.

## 2. Weighted permutation inequality with the crucial record surcharge

For p in the gap let I_p be the longest alpha-increasing subsequence ending at p, and J_p the longest alpha-decreasing subsequence starting at p. Their entries count vertices. Previous type inequalities give

    e_p >= k+I_p,
    lambda_p <= k-J_p+1.

The pair (I_p,J_p) is unique among gap points: comparison in x order forces either I to increase or J to decrease strictly. Hence t_p>=e_p-lambda_p>=I_p+J_p-1.

If p is not an alpha-prefix maximum, choose earlier q with alpha_q>alpha_p. The cap h,q,p proves C_hp>=2. Also U_hp>=I_p: prepend h to an alpha-increasing chain ending at p; its first turn is cup by alpha order, and each subsequent increasing-chain edge is type2, enforcing the preceding cup turn. Legality with S_h=k now gives the stronger E_p>=k+I_p+1, so

    t_p >= I_p+J_p    for any non-prefix-record.

Fix an I value i. The corresponding points are strictly alpha-decreasing in x order (otherwise I would increase), thus have strictly decreasing distinct J. At most the first is an alpha-prefix record, because every later point has its preceding same-I point with greater alpha. If the first is a record and its J=K, all other J<K; summing their weights with the surcharge gives

    2^(-(i+K-1)) + sum_{j=1}^{K-1}2^(-(i+j)) = 2^(-i).

If no record is present, sum the discounted weights over all j>=1, again at most 2^(-i). Since I<=n, the whole gap's mass is at most sum_{i=1}^n2^(-i)=1-2^(-n). This argument proves the pure permutation inequality for all sizes without enumeration; an increasing permutation attains the algebraic upper bound.

## 3. Exact actual geometry attains equality for every n

Set R=n+1. In increasing x order use the bank and low-tail points

    h_0=(0,0), p_i=(i,i^2), i=1,...,n;
    h_r=(n+r,r^2-R^2), r=1,...,R-1;

followed by q=(n+R,10(n+R)^3). All nonfinal triples have these strict types: three bank or three low-tail points cup, two bank and one low-tail cap, one bank and two low-tail cup. This is because bank and low-tail are each convex increasing sequences, every low-tail y is negative, and every bank y is nonnegative. Every triple ending at q is cup: the final y exceeds every extrapolated old pair line there (old |y|<=R^2, x spacing>=1, and total horizontal span n+R). Thus GP holds, and no 4-cap can occur: a relative change from bank to low-tail can create one cap turn only; every final-q turn is cup.

Set D=R and integer labels

    E_h0=t_h0=1;
    E_pi=t_pi=i;
    E_hr=r+1, t_hr=1;
    E_q=R, t_q=1;
    F_i=D+t_i-E_i.

For bank points S=0, F=R>=2; their incoming cup rank is their bank index. Low-tail h_r has incoming cup rank r, since a cup cannot include two bank vertices then enter low-tail; its outgoing cap rank is at most one. The final q has incoming cup rank at most R (a cup either uses contiguous bank plus q, or at most one bank and all low-tail plus q), and outgoing rank zero. These verify individual bounds. For bank-bank pairs C=1 and U equals bank index difference; for bank to low-tail h_r, U=r and C<=2; for bank to q, U<=R and C=1. For low-tail pairs and those ending at q, C=1 and U is their index difference. In each case E_j-S_i>=U+C-1 directly by the displayed labels. Thus the stock is genuinely legal.

The exact backward state recurrence gives lambda=e=r on every low-tail h_r, and lambda_q=e_q=R: every incoming edge into a low-tail point has only cup successor turns and its next-tail outgoing state is r+1 (or R at q). For the bank, every outgoing state to h_r is r, to q is R. Reverse induction on j among bank vertices shows A_ij=j for any earlier bank i and later bank p_j: later bank terms are >=j, low-tail cap terms are r-1+t_j>=j, and the final cup term R-1>=j; E_pj=j attains equality. Each bank singleton therefore has lambda=0 owing to outgoing state 1 to h_1 (and incoming maximum e_pj=j for j>=1); e_h0=0. The two consecutive anchors h_0,h_1 are both tight at offset zero. In fact all regular h_r are. Their x-gap is exactly p_1,...,p_n with weights 2^-i, summing to 1-2^-n.

This also illustrates why no uniform per-gap bound below one can prove the full weighted inequality: a gap can nearly consume a whole unit excluding its two anchors, but later gaps in this construction are empty and repay the excess globally.

## 4. Exact controls

The independent Node-compatible verify.js recomputes true GP determinants, cup/cap endpoint ranks, pair legality, backward states, each relevant corridor's I/J and record surcharge, and exact dyadic mass. It checks 2,356 random integer GP/no4cap stocks in three legal modes plus 40 explicit sharp constructions n=1,...,40 (7,108 tables), 2,345 actual adjacent-anchor gaps, 120 nonempty, 905 gap points, 10,665 pair type conditions. It observes two nonrecords in the random actual corridors and verifies their stronger bound. It additionally exhausts all permutations n=1,...,9 (including all 362,880 at n=9), reproducing exact sharp abstract maxima. Every explicit construction attains the stated sharp real bound. verified.json preserves the exact results. These are supplementary controls to a complete all-size proof.
