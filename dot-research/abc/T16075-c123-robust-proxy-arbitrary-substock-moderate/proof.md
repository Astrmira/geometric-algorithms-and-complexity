# A robust proxy transfer at polynomial thresholds, and arbitrary-substock moderate-center ball nets on the layered PT stock

## Independent finite range-space lemma

Let X be an n-label ground stock, H the true range family and G a proxy family on the same labels. Assume their finite trace-pair count is at most n^C, for a fixed C (fixed finite VC dimensions suffice). Suppose that at a threshold r>=n^a, every r-heavy H∈H has some G∈G such that |G|>=c r and |G\H|<=n^gamma, for fixed c>0 and 0<=gamma<a. Assume for all subsets Y⊂X a strong net for G restricted to Y at threshold z has size <=F(|Y|/z), with F monotone on ratios >=1. Then for all sufficiently large n,

     tau_r(X,H) <= O_{a,gamma,C}( F(O_c(n/r)) ).

A finite constant number of proxy families can be united if each has this bound or can be accounted by selecting exact nets separately. This does NOT require the errors to be known, independent, or the same for different queries; they can be arbitrarily adversarial and query-dependent. Nor does it ask every true query to approximate one proxy on all points. It suffices for one heavy proxy to have few false positives. Scope is polynomial thresholds/error separation, not critical r=O(log n).

Proof. Choose p=n^{-(a+gamma)/2}, and m independent Bernoulli p subsets Y_j of X, with m a fixed integer to be chosen. For a fixed admissible pair (H,G), failure on a given sample is the event either it contains any of the <=n^gamma false positives in G\H, or it retains fewer than pc r/2 points of G. Union bound and Chernoff give

   Pr(fail) <= p n^gamma + exp(-pc r/8)
            <= 2 n^{-(a-gamma)/2}

for sufficiently large n. Samples independent, so probability all m fail is <=2^m n^{-m(a-gamma)/2}. Choose m>2(C+2)/(a-gamma), union over all <=n^C admissible pairs to make probability o(1). Also |Y_j|<=2pn simultaneously with probability 1-o(1) by Chernoff; in the nontrivial case a<=1 and gamma<a this has pn growing polynomially. Thus a realization exists where each true/proxy pair has a good sample and every sample size is bounded. In each Y_j purchase a strong proxy net at integer z=ceil(pc r/2) (the event can be rounded upward by requiring count>=ceil(pc r/2), adjust constants; pc r grows polynomially). For its good sample, G has >=z labels, and each such retained G label is genuinely in H. Therefore the union of these proxy nets hits all heavy H. Ratios <=4n/(c r) and m fixed give the claim. If sample size<z no purchase there.

This is a deterministic existence theorem proved by finite independent sampling, not a claim that a single random geometric net is automatically robust. The union count and exponent gap are essential. E.g. one-sided error may be n^gamma where gamma is smaller than a even if much larger than epsilon-net size. No priority claim for the simple sampling technique; we use it to eliminate deletion-fragile containment in a real geometric architecture.

## Application: arbitrary survivor subset of the layered PT stock, medium or smaller transverse center norm

Let P_l be the full main49 or337 actual 3D layered PT stock, N=(l+3)2^l/4, D=K8^l, B=4096D². Let S⊂P_l be ANY subset with M=|S|. No lower bound on retention fraction, no protected labels. For fixed a>0, all r with N^a<=r<=M, and all ordinary balls whose center (a0,b) satisfies ||b||<=B (arbitrary positive radius, arbitrary horizontal center a0), open or closed,

  tau_r(S, these ordinary balls) = O_a((M/r)[1+lnln(4+M/r)]).

This is stronger than343 for these centers: even deleting a positive fraction, or keeping a sparse arbitrary subset, is allowed. It covers moderate positive AND negative transverse scores, with actual query radius unbounded. Center norm restriction is essential here; all arbitrary large norms for arbitrary pruning are not established. Main49/337 original lower only at critical k~l, outside the r>=N^a regime. No free C1/C3 closure.

### 1. Exact prefix/fine decomposition with both signs

Use the notation of341 for horizontal addresses a_s, theta_i=sigma B^(i-l), original row (i,u), x_row=a_u+theta_i m'_i, |V_i|=2^(i-1) (i>=1), h_i>=1/D, sigma<=1/4. The exact power is
    F=Delta/theta_i²+B_w-(m'_i-x)^2-theta_i²/4,
    x=(a0−a_u)/theta_i, B_w=b·v_w, Delta=s_ball²−||b||².
Set lambda=||b||<=B and Mscore=max(1,lambda) (distinct from stock size M).

If Delta>0, W=sqrt(Delta), define the global fine prefix theta_i<=W/(64Mscore). The absolute power contribution of B_w and radial correction in unnormalized coordinates has magnitude <=2 Mscore theta_i², regardless of sign. Therefore all original row labels with |x_row−a0|<W−beta_i are genuine hits, all those with |x_row−a0|>W+beta_i excluded, where beta_i=8 Mscore theta_i²/W<=theta_i/8. By marker separation across all levels (341, |x−x'|>.6 max theta), at most one marker per endpoint is in its own beta_i band across the whole fine prefix. Trim exceptional endpoints from nominal horizontal interval; all nonexceptional fine labels are exactly one TRUE synthetic box (level prefix × trimmed x interval, with full angular dimension unconstrained), plus at most two genuine row traces. This argument is identical in geometric content to341 §4 but applies simultaneously to both score signs and all subsets.

At first nonfine layer i0 and next one, potential hits satisfy |a0−a_u|/theta_i<=1+sqrt(4096Mscore²+lambda)<66B (Mscore<=B). Distinct eligible even starts have gap >15Btheta_i. Thus at most ten rows per such layer; account as literal row traces. All later lower layers then satisfy
  0<=Delta/theta_i² <= 4096B²/B^4 =4096/B² <= h_i²/4096.
When Delta<=0, immediately treat all lower layers as late. Top row separately literal. All statements can be established on full P_l and then restricted to S, so no density or survivor guards needed.

### 2. Two late types, including actual absence of negatives

For ANY late hit (not just positive), |a0−a_u|/theta_i<=1+sqrt(lambda+(Delta/theta_i²)_+)<=65 D, since sqrt(B)=64D. At most one eligible hit row per level by even-start separation. Let j be first original late hit layer, if any; choose nearest full leaf address a_s. Then |a0−a_s|<=65D theta_j. Treat j and j+1 as literal rows if present. For any later layer i>=j+2, i<l, positivity of any hit forces its start u within 66D theta_i of a_s, hence in the same aligned (i+1)-block as s (different block has address gap >15Btheta_i). Exactly as343, candidate is the eligible left child row of that block, whether bit i of s is zero or one. Write b_i for this bit and, for every such level's actual candidate row, including no-hit ones,

   x=16 b_i+e_i, |e_i|<=65D/B²+16/(B−1)<=h_i²/200.

If Delta<0, the first hit gives |Delta|/theta_j²<=lambda<=B, so for i>=j+2 the absolute residual <=B/B^4<=h_i²/4096. If positive already suppressed. As in343 §3, exact expansion

   F=B_w−c_(b_i)+E_i, c_0=1,c_1=225,
   E_i=Delta/theta_i²+[1−m_i'^2−theta_i²/4]+32 b_i(m_i'−1)
                         +2(m_i'−16 b_i)e_i−e_i²,

gives |E_i|<=12 h_i² (i<l ensures theta_i small, and |m_i'−1|<=h_i²/3). Since i>=2, h_i<=1/64, so E_i magnitude <1/2; NO negative score label can hit in these subsequent late rows. The full actual row hit set differs from fixed angular cap I_(b)={w:B_w>c_b} by O(1) original labels. Indeed differences satisfy |B_w−c_b|<=12h_i², which forces lambda>=1/2, and inverse-cos Hölder plus angular separation bounds each of the at most two threshold neighborhoods by O(1), also for empty/extremal/tied caps. These conclusions hold simultaneously on S by restriction. No upward child transfer or deletion-bad labels needed.

### 3. EXACT synthetic 3D box encoding of each late type's cap proxy

For type b=0 or 1, take all original lower rows 1<=i<l, start u. For each identity label (i,u,w) define artificial coordinates

   (L_b,R_b,w),  L_b=u+b 2^i,  R_b=u+(b+1)2^i.

Intervals [L_b,R_b) are actual dyadic leaf blocks: left child for b=0, right sibling for b=1. These coordinates need not distinguish labels sharing them; preserve all identity labels.

For a given late path in §2, let i_min=j+2. If i_min>=l there is no such tail. Otherwise let [L*,R*) be the dyadic interval of width 2^i_min containing its leaf s. A label's interval [L_b,R_b) contains s and has height i>=i_min IF AND ONLY IF it contains all of [L*,R*). This is dyadic nesting, including equality. Thus the type-b candidate-row sequence at levels i>=i_min is precisely all labels satisfying

    L_b<=L*, R_b>=R*, w∈I_b.

At any eligible level i the right or left condition selects the unique row used in §2 if the bit matches, otherwise none. Each I_b in full angular order is union of at most two intervals (in fact on this short arc for c_b positive at most one, but no need sharpen). Therefore this cap proxy is union of at most two axis-aligned 3D boxes on the fixed artificial coordinates, using the SAME S labels; there are two fixed embeddings b=0,1. Not a 4D box: depth cutoff folded into horizontal containment of the whole dyadic interval.

On each candidate row the symmetric difference between actual cap proxy and real ball has at most constant labels, so over at most l levels TOTAL false-positive count is O(l). The proxy has no other rows, and for all other later rows the actual ball has no hit by §2. Each separate cap component likewise has O(l) false positives. All of this holds for every arbitrary S (can only reduce differences).

### 4. Final use of robust transfer

The genuine literal row traces have direct cyclic interval nets at threshold c r costing O(M/r) (on survivors). Fine/nominal true 3D boxes use standard strong box nets in R^3, O((M/r)[1+lnln(4+M/r)]), Aronov–Ezra–Sharir, SIAM J. Comput. 39 (2010), DOI 10.1137/090762968. On S these and row nets remain valid without original full-row assumptions. One may equivalently apply the independent transfer lemma to the fixed finite union of all literal proxy families and both late proxy embeddings. Label ties can be resolved as in341 by maintaining strict group order; all selected labels original S.

For any actual heavy query, mass consists of exact fine pieces, absolute constant actual row traces (<=20 transitions; first/next/top/boundary) and the two late cap proxies, plus O(l) actual labels missing from those proxies. Since r>=N^a and N grows exponentially in l, some one fixed proxy region has >=c r labels for absolute c>0, and <=O(l) false positives. Trace-pair count polynomial in M: actual ball traces via lifted halfspaces and synthetic boxes have fixed VC dimension (or enumerate at most M^5 and M^6 respectively); row ranges are O(M³) including row identifiers. Fixed finite union still polynomial. Since M>=r>=N^a, l=O_a(ln M), and r>=M^a. Thus false-positive count O(l)<=M^(a/4) for sufficiently large M. Apply lemma with gamma=a/4; all proxy families individually have O(R[1+lnln(4+R)]) nets on arbitrary restrictions (literal row intervals; 3D boxes), and take their fixed finite union. This proves claimed O_a sublog strong net for every survivor subset at this center-norm bound.

Important: the Bernoulli sample net used in proof is not claimed to contain an actual point of EVERY heavy cap proxy with high probability by itself. Multiple samples plus union over actual/proxy pairs guarantee SOME sampled proxy is error-free for each actual heavy query; then the strong proxy nets chosen on those stocks do certify actual hit. Critical thresholds lack exponent gap. General arbitrary-center case remains open for arbitrary pruning. For vanishing global pruning all center norms are already covered by343.

The abstract transfer lemma is independent of particular geometry, potentially useful wherever a fixed-complexity proxy misclassifies o(polynomial-threshold) labels but provable strict containment fails.
