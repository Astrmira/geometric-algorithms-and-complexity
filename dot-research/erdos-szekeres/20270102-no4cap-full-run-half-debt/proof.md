# Sharp half-unit bound on genuine full-run debt

This is a new unconditional all-size/all-fee geometric result. In any consecutive full-fee-one run, the weight of all additional points in its rows is **strictly less than 1/2**, independent of run length and all fees. The factor 1/2 is sharp even with arbitrarily long full runs. It improves the former 1-2^{-length} capacity and is useful for genuine global defect compensation. It is not a complete proof of the original arbitrary-fee W inequality.

## 1. Stronger external half-bound

Suppose row b is guarded (zero anchor h_b, any fee, and fee-one p_b at offset1), and row b-1 has a fee-one point P=p_(b-1) at offset1. Let Q be ANY finite collection of actual points lying after p_b in x order with lambda<=b; they need not originate in the run. Edge from p_b to q in Q is type2 (nonincreasing lambda), so e_q>=b+2. The full-run propagation theorem ensures that its native extras meet this hypothesis whenever run length>=2.

For x<z in Q, the radial order from P has an **exact type dichotomy**: P,x,z cups iff x to z is type2, caps iff x to z is type1. One direction is the forced predecessor cup for every type2 edge. In the other direction, if x to z is type1, then lambda_x<lambda_z<=b, hence lambda_x<=b-1=lambda_P. Thus P to x is type2 with A_{P,x}>=e_P+1=b+1. A cup P,x,z would require A_xz>=b+2, impossible for type1 A_xz=lambda_z<=b. This proves both implications from actual geometry.

Define alpha_x=slope(P,x), I_x longest increasing-alpha subsequence ending at x, J_x longest decreasing-alpha subsequence starting at x, counting vertices. Alpha increasing forces type2 and e to increase by at least one; alpha decreasing forces type1 and lambda to increase by at least one. Since all e>=b+2 and lambda<=b,

    e_x>=b+I_x+1,    lambda_x<=b-J_x+1,
    t_x>=I_x+J_x.

If x is not a prefix record for alpha, an earlier greater-alpha q gives the actual cap P,q,x, so C_{P,x}>=2. There is also an actual cup from P through h_b,p_b and an increasing-alpha chain of I_x points ending x. Indeed P and h_b have equal absolute e=b and increasing lambda, so P precedes h_b; its incoming edge is type1, giving the turn P,h_b,p_b cup; p_b to the first chosen extra is type2, giving h_b,p_b,first cup; each subsequent increasing-alpha edge is type2 and forces its predecessor cup. Thus U_{P,x}>=I_x+2. With S_P=b-1, pair legality yields

    E_x>=(b-1)+(I_x+2)+2-1=b+I_x+2,
    t_x>=I_x+J_x+1  for nonrecords.

Fix I=i. Such points are strictly alpha-decreasing in x order (otherwise I increases), so their J values are strictly decreasing and distinct. At most the first is an alpha-prefix record. If it has J=K, its weight plus all other same-I weights is at most

    2^(-i-K) + sum_{j=1}^{K-1}2^(-i-j-1) = 2^(-i-1).

If none is a record the same bound uses the infinite sum. Let N=max I <=|Q|. Summing over i=1,...,N gives at most (1-2^-N)/2 <1/2. If Q empty weight zero. This is the same record-surcharge permutation mechanism as the earlier zero-anchor gap theorem, but the additional cup through actual h_b,p_b is crucial to pay the full extra factor 1/2 while allowing arbitrarily delayed points from any earlier row.

There is also a variant without the preceding p_(b-1) hypothesis if h_b is tight S_hb=b: take source P=h_b. Type2 into extras yields identical radial type dichotomy (if x to z type1 its A<=b, impossible after A_hb,x>=b+1 and cup). Cup through p_b and I extras has length I+1, S_hb=b gives exactly the same record surcharge. Thus the external half bound also holds at tight guarded anchors independently of prior peak.

For a native full run of length>=2, predecessor p_(b-1) exists and native extras after p_b by established propagation; hence this theorem applies. For a run of length one, each native extra belongs to row b and has distinct offsets >=2, giving weight sum <sum_{d>=2}2^-d=1/2 directly. This proves the headline for every run length. It strengthens also any external carry assigned after a run with preceding peak (length>=2) or its final h tight; no automatic claim for external carry after isolated weak full row without preceding peak.

## 2. Uniform high-fee threshold improvement

If all Q fees >=H>=3, then at fixed I=i, nonrecords have weight <=2^{-max(H,i+j+1)} for J=j, and the unique possible record at J=K has <=2^{-max(H,i+K)}. This latter term is at most the sum of the nonrecord bound over j>=K: if i+K>=H equality is the infinite geometric tail, otherwise at least one plateau term of 2^-H supplies it. Hence fixed-I mass <=sum_{j>=1}2^{-max(H,i+j+1)}. Sum over i>=1, grouping by k=i+j+1 with multiplicity k-2, to obtain

    B_H = sum_{k>=3}(k-2)2^{-max(H,k)}
        = (H^2-H+2)/2^(H+1).

For native length-one run direct offset sum gives H/2^H <= B_H. Examples H=4:7/16; H=5:11/32; H=6:1/4. These are safe bounds (not claimed actual sharp except H=3 in the unrestricted sense). They improve the earlier crude run envelope and can be integrated in high/low separation subfamilies.

## 3. Sharp true geometry for arbitrary run length and high-bank size

Take integers b>=1,n>=2, D=b+n+1, M=D+5, X=1000 M^4, H=100 M. Prefix groups i=0,...,b-1 consist of low h_i=(iX,i^2 X),p_i=(iX+1,i^2 X+H), fees1,1 and E=i,i+1. Source bank a_j=(bX+j,b^2 X+Hj+j^2), j=0,...,n, has E_(a0)=b+1,t=1; E_(a_j)=b+j,t=j for j>=1. Append low h_(b+r)=((b+r)X,(b+r)^2 X) for r=1,...,n, E=b+r+1,t1. Final point at (DX,1000 M^3 X^2) has E=D,t1.

All triples involving low distinct groups cup because long slopes within O(M^2 H / X) of the parabola slope, error tiny; each old prefix pair has local slope H much larger than any long slope to any later nonfinal low or source-bank point, so it caps to such targets, while earlier groups into same pair cup. Source bank's actual internal slopes H+j+k are increasing, incoming prior-group long slopes much lower and outgoing to later low anchors much lower; so any source-bank internal triple cups, prior low into two bank points cups, two bank points into later low caps, and three distinct groups or one bank into two later low cups. All turns to final high point cup by domination. These exhaust triples, strict GP/no4cap as in earlier source-bank sharp corridor.

Cup path count: in old prefix groups, one can use at most one point per group if subsequently entering any nonfinal later group; an old pair included together would cap. In source bank one may use all points, but at most one bank point before entering any subsequent low anchor. Thus from old group i to bank a_j U<=b-i+j, and from p_i no cap to bank exists (C1), from h_i C<=2. From old group i to later low h_(b+r), U<=b-i+r,C<=2. From bank a_j to h_(b+r), U<=r,C<=2. To final U<=D-i from old group i, <=D-b from bank, and C1. Within old groups/low later groups/source bank, individual and pair ranks obey the corresponding obvious one-per-group or contiguous cup bounds. These yield all labels legal, using S_old_h=i-1,S_old_p=i,S_bank=b,S_later=b+r and F>=v. Individual incoming ranks at bank <=b+j, at later low <=b+r, final <=D. No cap rank exceeds two; later low tails have v<=1 and final zero.

Backward state induction: later h_(b+r) and final are zero anchors with lambda=e equal to their row, because all their subsequent turns cup. Source bank a_j for any predecessor within the bank has A=b+j (E bound, cup terms to later bank, cap terms to later low anchors, final cup term D-1>=b+j). Incoming edges from earlier groups into bank a_j also have lower/equal appropriate values, with the same cup future bank min; hence e_(a_j)=b+j for j>=1 (predecessor bank), e_(a0)=b. All bank lambda=b due first later zero anchor row b+1. For old low pairs, outgoing cap to immediate next zero supplies value i+1 at p_i from h_i (fee1), earlier-group predecessor turns to next low cup and attain i, as does h_i itself; thus h_i lambda=e=i, p_i lambda=i,e=i+1. Therefore full run [0,b] has extra points a_2,...,a_n only in its last row, of weights 2^-2,...,2^-n. Their sum exactly 1/2-2^-n. Taking b and n arbitrarily large proves no uniform improvement below half for long full runs.

## 4. Exact controls

verify.js uses actual integer determinant, cup/cap ranks, all legal inequalities, complete backward states, actual radial type dichotomy, I/J, record surcharge, and dyadic total bound. 10,309 actual legal tables, 737 full runs, 41 nonempty runs, 860 extra points; 11,479 actual radial pair comparisons, 39 records and 819 nonrecords. Includes 39 long delayed-bank carry fixtures from the full-extra-deletion counterfamily, allowing many origin rows and many real nonrecords. Sharp-family replay is separately in sharp.js/JSON, uses b,n varied independently, and checks its exact mass equality to the analytic optimum limit.

This half-unit theorem directly pays a concentrated block of any m>=2 consecutive rows with no fee-one (surrounded by full runs and saturated tail) because its last two rows each have deficit >=1/4 regardless missing zero count; even zero missing is now covered. The general nofee1 multi-block proof can similarly use the half incoming bound whenever preceded by two full rows/appropriate prior peak, requiring only half-unit rather than unit local deficit. For arbitrary isolated weak run with carried external points, the original unit bound remains the safe fallback. These applications use previously verified row and locality conditions, not a claim of unrestricted W.

## General saturated-prefix/pivot version of the same Kraft argument

Let v be any actual pivot of lambda=B,e=B+d (d>=0). Suppose source P at or before v has lambda_P>=B-1,e_P>=B, and there is an actual cup prefix from P to v of L edges (L=0 means P=v), with integer g=S_P+L-e_v>=0. For any finite actual set Q after v with lambda<=B, the weight satisfies

    W_Q <= 2^{-(d+g)}(1-2^{-N}) < 2^{-(d+g)},

where N is the largest radial increasing-subsequence rank in Q. Empty Q weight zero. This uses no full-run or low-fee hypothesis.

Indeed v→q is type2, so e_q>=B+d+1. For x<z in Q, type2 x→z forces P,x,z cup; if type1, lambda_x<lambda_z<=B ⇒lambda_x<=B-1<=lambda_P, thus P→x type2 with A>=e_P+1>=B+1, incompatible with cup to type1 state lambda_z<=B. Hence exact radial cup/type2, cap/type1 equivalence about P. The increasing/decreasing ranks give e>=B+d+I, lambda<=B-J+1. The actual cup from P along its prefix to v and then I radial-increasing extras has L+I edges: v→first extra type2 ensures the joining predecessor turn cups, and following type2 edges similarly ensure cup. Thus E_x>=S_P+L+I=B+d+g+I, with one more if x nonrecord (cap via an earlier greater radial point). The weight exponent is at least d+g+I+J-1, plus the record surcharge for nonrecords. Fixed-I dyadic summation from the preceding proof gives 2^{-(d+g+i)}, and summing i gives the claim. If g<0 one can discard the cup surcharge and use only distinct radial I,J to obtain the safe raw upper bound <2^{1-d}. More generally a minimum fee H gives the shifted threshold bound sum_{k>=2}(k-1)2^{-max(H,d+g+k)} using the nonrecord-tail domination argument; no sharpness asserted for that threshold.

Examples: a tight zero h of row B with complete occupied prefix offsets0,...,d, pivot the offset-d point, has P=h,L=d,g=0, since all same-row triples cup. Thus any subsequent low-lambda carry after that pivot weighs <2^-d, regardless its originating rows. If the preceding row has fee-one p_(B-1) at offset1 and the current row has actual zero and complete occupied prefix through d, take P=p_(B-1), cup via the zero and same-row chain, L=d+1,g=0. The previous guarded-run half lemma is the d=1 instance. These are actual structural capacity envelopes, not a claim that every arbitrary row admits such a saturated prefix or that masses can already be globally assigned.
