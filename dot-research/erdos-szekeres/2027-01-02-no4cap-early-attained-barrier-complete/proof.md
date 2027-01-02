# Complete arbitrary-fee early-attained-barrier subclass, including all native rows

This supersedes and strictly broadens the earlier native-row/penultimate-tight result. It is a complete analytic weighted theorem for the stated actual subfamily, without a population or maximum-fee bound. The original unrestricted no-four-cap weighted conjecture remains open.

## 1. Hypotheses and result

Let P be any actual finite GP no-four-cap stock with legal heterogeneous integer E,F,t>=1,D, S=E-t=D-F and actual backward lambda,e,A. In every regular row y=0,...,D-1 assume there is a tight offset-zero point h_y, meaning e_h=lambda_h=y and S_h=y. For each such row define its tight-edge maximum

    L_y = max { A_rp : lambda_r=lambda_p=y, r<p, S_r=y },

with no value if there are no extra points in the row. The hypothesis is that whenever this maximum exists, it is attained by a pair (r,p) with p before h_(y+1), called early attainment. On the top regular row no extra point is possible: a later same-row point would make its tight h_(D-1) have a type2 outgoing edge and v>=2, contrary to F=1. Thus no h_D is required for this condition.

In particular every stock whose regular rows have tight zero anchors and whose points all lie in their native anchor gaps has early attainment, with no restriction on penultimate tightness. More generally, carried points may cross later anchors, provided a native pair still attains each row's actual tight-edge maximum.

We prove W_regular<=D, and therefore W<=D+1 by the established tail comb. D=0 is tail-only; D=1 follows from the top restriction.

## 2. Long-range cap surcharge and prefix budget

The anchors are in increasing x order (reverse order of two zero-offset rows would force type2 and e increase at the lower-row target). Every row point follows its zero anchor, and all triples of points in a single row are cup (every same-row edge is type2).

Suppose an earlier row k<y supplies an early-attained pair r0,p0 with S_r0=k and A_r0p0=B. Both are before h_y. For a point q in row y with e_q<=B, p0→q is type1 because type2 would require e_q>=e_p0+1>B (A_r0p0<=e_p0). Its A is lambda_q=y<=B. The turn r0,p0,q cannot cup: that would force A_p0q>=A_r0p0+1=B+1. Thus it is cap.

For any q in regular row y, let i be its position counted after the anchor in its row (h_y has position zero). The cup path r0,h_(k+1),...,h_y followed by the complete row-y prefix through q has y-k+i edges. Indeed every edge entering a zero anchor is type1, hence all successor turns cup, and subsequent same-row turns are cup. This remains true even when some of the row-y points lie after later anchors. Whenever r0,p0,q is cap, legality from S_r0=k gives

    E_q >= y+i+1.                                  (1)

Let B be the greatest previously attained L_k, with no value before the first such pair. Define b=max(0,B-y) (zero when no prior pair). For any offset d<=b with all slots 0,...,d occupied in row y, the corresponding q has e_q=y+d<=B and i=d; hence t_q>=d+1 by (1). Without a complete prefix, use only t>=d. The total mass from offsets 1,...,b nevertheless is at most

    P_b = sum_{d=1}^b 2^(-d-1) = 1/2-2^(-b-1).

If there is a first vacancy j<=b, the portion d<j obeys the surcharge while all later slots can use their maximal mass 2^-d. Thus the stronger bound in this case is

    sum_{d<j} 2^(-d-1) + sum_{j<d<=b}2^-d
      = 1/2-2^-b = P_b-2^(-b-1).

For b=0 the prefix is empty.

## 3. Potential and exact identification of the only difficult row

Define

    M=max(b, L_y-y)       (ignore missing L_y),
    b'=max(0,M-1),
    Phi(b)=1/2-2^(-b-1).

The next row's past maximum is max(B,L_y), so b' is exactly its relative barrier. We aim to show

    W_y <= 1+2^(-b-1)-2^-M     for M>=1.             (2)

If M=0, there is no extra point (h_y→any extra would be type2 with A>=y+1), and W_y<=1/2.

Ignoring points beyond offset M, the anchor contributes at most 1/2, offsets 1..b at most P_b, and offsets b+1..M at most their distinct-slot envelope sum 2^-d=2^-b-2^-M. Their total envelope is precisely the right side of (2). We must absorb the remaining tail T of this row, namely points with d>M, using slack from this envelope or a strengthened bound.

If T is nonempty, all its points except the last are non-tight: a tight point r with e_r>y+M followed by any same-row point p would give A_rp>=e_r+1>y+M, contradicting definition of L_y and M. Distinct offsets then give tail mass at most 2^(-M-1): all but the last have t>=d+1, and the last has t>=d. Sum up to its final occupied offset K to get sum_{d=M+1}^{K-1}2^(-d-1)+2^-K=2^(-M-1).

Let q be the row predecessor of the first tail point, with offset a<=M. If q is tight then a<M (otherwise the next same-row type2 edge gives A>L_y). Thus slot M is vacant. For M>b its unused upper-band capacity >=2^-M pays the tail; for M=b the stronger vacancy-prefix gap from Section 2 is >=2^(-M-1), also enough.

If q is non-tight and a>b, its fee>=a+1 gives slack>=2^(-a-1)>=2^(-M-1) in the upper-band envelope. If a<=b<M, the entire upper band is vacant and again pays the tail. If a<b=M or any prefix slot<=b is absent, the Section 2 stronger vacancy bound pays it. So only consider a=b=M>=1 and all prefix 0..b occupied, with q at b non-tight. If h_y has fee>=2, its anchor slack>=1/4 pays the tail. If any offset 1<=d<b has fee>=d+2, its slack relative to the surcharged envelope is at least 2^(-d-2)>=2^(-b-1), enough. Therefore the only unresolved pattern (“bad decay”) is:

- M=b>=1 and every prefix slot 0..b is occupied;
- the anchor is tight fee one;
- offsets 1..b-1 are tight one-gap of fee d+1 (the prefix surcharge plus equality forces E=e+1,S=y);
- the slot b point is non-tight fee>=b+2;
- at least one tail point beyond b exists.

The slot b point already gives slack at least 2^(-b-2), half of the coarse tail envelope. We now prove the entire tail mass is actually <=2^(-b-2), discharging the bad decay.

## 4. Geometric escape and repair of bad decay — no rank-tight witness needed

Choose r at offset b-1, tight (if b=1, r=h_y). For any tail point p we have A_rp>=e_r+1=y+b=B by same-row type2, while A_rp<=L_y<=y+M=B by M=b. Thus A_rp=B. Since e_p>B and t_p>=e_p-y, the recurrence minimum defining A_rp cannot be E_p>=e_p>B, nor any cap successor term A_pz-1+t_p>=lambda_p+t_p=E_p>=e_p>B (singleton recurrence gives A_pz>=lambda_p+1). Therefore it is attained by some cup successor z with

    r,p,z cup and A_pz=B+1.

The edge p→z cannot be type2 because e_p>=B+1 would force A_pz>=e_p+1>=B+2. It is type1, hence lambda_z=B+1. This is a real far-row escape witness.

The previous maximum B exists because b>=1; choose its early-attained source r0,p0 with S_r0=k<y and A_r0p0=B. In particular p0 precedes h_y. Consequently the edge p0→h_y is type1, so p0,h_y,p is cup and its long slope satisfies

    slope(p0,p) < slope(h_y,p) <= slope(r,p) < slope(p,z).

The middle inequality comes from the same row cup turn or r=h_y. It follows that p0,p,z is cup. If r0,p0,p were also cup, two successive cup extensions in the actual recurrence would force A_p0p>=B+1 and then A_pz>=B+2, contradicting the escape state B+1. Therefore r0,p0,p is cap. We can now apply the cup path used in (1), despite p itself having e_p>B: the cap has been established by this separate escape argument. If p has row position i after the anchor, then

    E_p>=y+i+1.

Because the prefix 0..b is complete, tail positions run i=b+1,...,m. All except the last are non-tight, giving t_p>=i+2; the last gives t_p>=i+1. Hence total repaired tail mass

    sum_{i=b+1}^{m-1}2^(-i-2)+2^(-m-1)=2^(-b-2).

This exactly fits the already established unused prefix capacity from non-tight slot b. Thus (2) holds also in every bad decay. This step does not require the old barrier to be generated by a cup chain of length B-k; it uses actual A states directly.

## 5. Telescope

For M>=1 the right side of (2) is 1+Phi(b')-Phi(b); M=0 also satisfies this potential inequality. At row zero the prior b=0 so Phi=0. Sum through y=0,...,D-2, giving mass at most D-1+Phi(b_top)<D-1/2. The top regular row has its lone tight anchor of weight<=1/2. Thus regular mass<=D. Tail mass<=1 proves the claimed weighted inequality.

## 6. Actual carried example and strict boundary of the hypothesis

The following actual integer GP no-four-cap stock has a genuine cross-gap carried point and satisfies early attainment:

    P=((0,0),(1,1),(2,4),(3,-100),(4,1000),(5,-99),
       (6,-110),(7,2200),(8,100000))
    E=(1,1,2,2,3,3,3,4,4)
    t=(1,1,3,1,3,2,1,1,1)
    D=4
    lambda=(0,0,0,1,0,1,2,3,4)
    e=(0,1,2,1,3,2,2,3,4).

Row-zero point index 4 physically follows h_1 at index 3. Its actual incoming states from the two earlier tight row-zero points are both 2, while the native point index 2 realizes row-zero maximum tight-edge A=2. Thus the carried point is allowed. Changing only index 2's fee from 3 to 2 keeps actual geometry, all legal inequalities and the same A/lambda/e table, but makes index 2 tight. Its edge to carried index 4 has A=3, and no native pair realizes this greater maximum. Therefore early attainment does not follow automatically even from all tight-zero anchors. This is the exact limitation of the theorem, not a weighted counterexample.

## 7. Independent exact controls (including genuine bad-decay equality families)

The replay verifies true integer GP, no-four-cap, cup/cap endpoint ranks, E/F/t legality, all backward states, early attainment, each prefix surcharge, exact dyadic potential, all far-row escape witnesses and cap repair. In addition to previous geometric families and the carried/boundary pair, it includes 29 explicit bad-decay constructions n=2,...,30 (D=n+1). Parameters G=n+2,M=100G^3,C=10G^2,X=100Mn. First bank (i,i^2), i=0,...,n, E=t=max(1,i). Second low bank (n+1+j,-M+j^2), j=0,...,n-1, E=j+2,t=j+1 plus one for j=n-1. Its final point p=(2n+1,0) has E=n+2,t=n+1. Later low-tail anchors (X+r,-M-C+(r-2)^2), r=2,...,n, E=r+1,t=1; final z=(X+n+1,(X+n+1-(2n+1))*3M/4), E=n+1,t=1. Replay proves every member actual and legal. Row 1 has b=M_rel=n-1, full surcharged prefix, non-tight slot b and a tail point at offset b+2; it genuinely satisfies the bad-decay conditions, has the specified escape, and attains the repaired potential decrement exactly. Here M_rel denotes the relative barrier, not the coordinate-scale M.

Exact final replay: 1,879 random actual GP/no-four-cap stocks with three legal modes, plus targeted families and boundary fixture, 5,829 total tables. 1,341 contain tight zero anchors in every regular row; 1,340 meet early attainment; exactly the explicit changed-fee boundary does not. 191 targeted constructions meet the hypothesis. There are 3,367 eligible rows, 441 barrier updates, 872 real prefix surcharge checks, 29 genuine bad-decay rows/escape checks/cap repairs. One eligible carried-point table is explicitly exercised. Maximum tested fee 31, budget 32. The analytic proof is arbitrary-size and independent of these counts. Native-compatible verify.js and exact replay outputs verified.json accompany this proof.
