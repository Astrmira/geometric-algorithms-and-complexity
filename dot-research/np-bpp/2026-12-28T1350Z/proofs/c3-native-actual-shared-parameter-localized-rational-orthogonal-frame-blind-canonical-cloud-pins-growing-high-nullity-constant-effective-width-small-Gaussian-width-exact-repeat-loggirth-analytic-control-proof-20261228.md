# Strict actual shared-parameter cloud carrier: blind localized orthogonal frame, high nullity but constant effective width and small normalized Gaussian width after safe pins

Frozen 2026-12-28. C3. Analytic structured control, no raw run. Combines verified target-preserving actual pinning, deterministic rank-preserving log-girth lift, measured secant-frame and Gaussian support-width criteria. It is not a claim that these methods are necessary on the example, nor that arbitrary native graphs admit a good frame.

## 1. Positive logical source and actual proper cubic completion

Fix integer t>=1 and choose M=t^3 (or any M>=1; the larger multiplicity will make the normalized Gaussian width particularly small). Use distinct logical labels z,y0,a,abar and t_i,s_i,r_i for i=1,...,t. Let source equations be

    z+z+y0=1;
    a+abar+z=1, repeated M times;
    t_i+s_i+abar=1,  t_i+r_i+a=1  for i=1,...,t.

There are m=M+2t+1 logical rows. Repeated logical slots in the first row and duplicate logical rows in the second family are intermediate source data; all physical incidence entries will be 0/1, with distinct materials in each actual row and distinct actual row scopes.

Use the previously audited actual 21x occurrence-cloud construction. For each logical label v with multiplicity d_v occurrences, create 3d_v distinct actual clones and allocate them to exactly one payload incidence each by repeating every logical row three times with distinct clone slots. For each logical label partition its clones indexed (j,a), j modulo d_v,a in {0,1,2}, in two partitions of triples

    P0_j={(j,0),(j,1),(j,2)},
    P1_j={(j,0),(j,1),(j+1,2)}.

Their overlap graph connects all clones of the label. For every triple group create its own distinct private pair p_G,q_G and three physical rows, each consisting of one distinct group clone and p_G,q_G. Each clone has exactly one payload and two cloud incidences; each private material occurs in three group rows. There are 9m clones and 6m triple groups with 12m private materials, as sum_v d_v=3m, so actual base N0=21m rows and materials. Every row scope is proper: a repeated source label has distinct allocated physical clones; distinct payload rows use disjoint allocated clones, cloud groups have distinct private pair IDs, and within each group its three clone rows are distinct. All physical rows and materials are cubic. The whole graph is connected because every logical label's clones are connected via its overlapping groups and the logical source incidence is connected through a,abar,z.

In the full actual affine equations, subtract group rows to force clone equality on each group, hence through both partitions all clones of each logical label have equal real values, also equal homogeneous GF(2) values. Then every private pair satisfies p_G+q_G=1-v over the reals (homogeneous right side -v for kernel differences) and has one independent private degree of freedom. Every source equation is exactly recovered on the heavy clone values.

Logical affine free variables are z,a,t_i, with

    y0=1-2z,
    abar=1-a-z,
    s_i=a+z-t_i,
    r_i=1-a-t_i.

These equations use unique coefficient-one pivots y0,abar,s_i,r_i, over R and GF(2) (coefficient2 harmless even when zero mod2); duplicate source rows add no rank. Thus the actual base real and GF(2) nullities are both t+2+6m. Logical affine functions listed are all distinct as functions of the free parameters, and each distinct group private p,q pair has its separate independent parameter, so private affine functions are distinct from all others and from each other (except exact repeated physical fibers after lifting). The uniform 1/3 vector is feasible on all actual coordinates before pinning.

Every genuine Boolean source assignment has z=0 (twice z in first actual logical equation), y0=1 and abar=1-a. Then t_i+s_i=a and t_i+r_i=1-a imply t_i=0 for every i, with s_i=a and r_i=1-a. There are exactly two logical heavy Boolean modes corresponding to a=0 or 1; either extends to true actual physical exact assignment by any binary private pair summing to 1-v. This is a YES carrier.

## 2. Verified analytic high-girth transfer and blind target-preserving canonical pins

The deterministic C3 digitwise cyclic 3-power log-girth lift theorem (independently audited) applies to any proper connected square cubic base:

    dot-research/np-bpp/2026-12-28T0255Z/proofs/
    c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md

It gives actual connected proper covers of polynomial total width L and incidence girth Omega(log N), N=N0 L, with exact repeated GF(2) homogeneous kernel. Since the base real and binary nullities were proved equal, the real kernel also repeats exactly by rank_R>=rank_GF2 and the lower bound from repeated real modes. The whole real affine solution space repeats (add the uniform 1/3 vector). This is analytic transfer, not a sampled raw lift. No fixed-gap NO promise transfer is asserted.

Here is a mechanically verifiable blind canonicalization on the raw actual real chart of these images, before selecting the frame:

1. Compute the actual full rational real kernel and group physical coordinates having identical affine readouts (equivalently equal rows of a homogeneous kernel basis, since all offsets at uniform 1/3 are equal). Actual true targets must be constant on each such class. By the exact repeated kernel and distinct affine-function proof in Section 1, the classes consist exactly of a logical label's clones across the fibers, or a private base material's L repeated coordinates. Compress every ORIGINAL physical row to its multiset of these coordinate classes, retaining repeated class slots if any, and the actual provenance.
2. In the compressed row dictionary a private class p_G or q_G occurs in just ONE distinct row-pattern scope, with its mate and that group's heavy logical label. Every heavy logical class occurs in multiple distinct scopes (payload and distinct cloud groups). Thus the actual singleton-scope classes pair off mechanically into disjoint private pairs, which are verified in every actual row: whenever one pair label appears, both appear exactly once together. Swapping entire pair class values preserves all original physical row counts for every class-constant assignment. For any true exact word both cannot equal one. Hence one may safely pin one chosen class of each pair to zero: if previously one, swap with the zero mate. These swaps are simultaneous on disjoint pairs and do not alter the other coordinates. This is an existence-preserving canonical choice, not a necessary property of every original true word. We can choose either endpoint as p_G; the unpinned mate is named q_G.
3. Locate an actual compressed row with a repeated material class (two equal readout slots and a third distinct). Here the sole logical repeated type is z,z,y0; all payload and cloud rows otherwise use distinct classes. Since an exact physical row with two equal Boolean bit readouts cannot have that bit equal one, pin the repeated class to zero. This z pin is necessary for every true word. Together with the private pins it preserves both logical true modes.

All these checks are on the raw full affine normal classes and actual compressed row scopes, not supplied hidden lift labels. On arbitrary non-fitting instances this structural canonicalization is not presumed to work; the pins are imposed only after their actual scope safety is verified.

After these pins the exact actual real affine space has t+1 free parameters a,t_i with z=0,y0=1, abar=1-a, s_i=a-t_i, r_i=1-a-t_i, and every unpinned private q_G=1-v. The box projection is EXACTLY

    0<=a<=1, 0<=t_i<=min(a,1-a), all i.                     (1)

Every such choice extends, because the displayed derived values and private complements are in [0,1]. Its real nullity t+1 grows unboundedly and is not just polylogarithmic: with m=Theta(t^3), N=N0 L polynomial in t, we have t=N^{Omega(1)} for this growing rank-preserving cover family. The two logical exact endpoints a=0 or1 with every t_i=0 still extend to actual physical exact words in this canonical pinned space.

## 3. Exact physical metric and blind localization frame

For a logical label v with occurrence count d_v, after the canonical pins, variation of v changes all 3d_v L clones by its own signed increment and the 2d_v L unpinned mate coordinates by the opposite increment. All pinned private p coordinates remain fixed. Thus the physical squared-norm weight of a logical increment is exactly 5 d_v L, no surrogate weights.

The occurrence counts of a,abar are both M+t; each t_i has count2; each s_i,r_i count1. The z,y0 coordinates are fixed. Define the following rational physical homogeneous directions in the canonical pinned affine space:
* g_a corresponds to increasing a at rate1 and decreasing abar at rate1, holding all t_i fixed: s_i increases1, r_i decreases1, with the corresponding clone/private complement increments.
* g_i corresponds to increasing t_i at rate1 while holding a and other t_j fixed: s_i and r_i each decrease1, with corresponding physical increments.

The exact physical norm and inner-product calculations are

    ||g_a||^2 = 5 L [ (M+t)+(M+t)+t+t ] = 10 L(M+2t);
    ||g_i||^2 = 5 L [2+1+1] = 20 L;
    g_a dot g_i = 5 L [ (+1)(-1)+(-1)(-1) ] = 0;
    g_i dot g_j =0 for distinct i,j, by disjoint nuisance supports.

These t+1 nonzero orthogonal directions span the entire actual canonical homogeneous K'. Thus they define a rational tight frame a_l=g_l,w_l=1/||g_l||^2 for K' (no irrational normalization).

The frame can also be ACQUIRED blindly on these raw images by actual localization, rather than supplied from source IDs. After the verified pins in Section 2 recompute actual affine normal equality classes and discard constant ones. The maximum-frequency remaining classes are a and abar: each includes its own 3d_a L clones and the opposite label's 2d_abar L private complement mates, for total 5(M+t)L per class. Other nonconstant classes depend on some separate t_i and have only O(L) coordinates per local module. For instance t_i,s_i,r_i and their complements have distinct nonconstant affine functions on the unrestricted real a,t variables, with no cross-module equality since each uses its own t_i. Thus for M=t^3 and sufficiently large t a maximum-frequency nonconstant class is exactly a or abar. Choose one actual material v from this class. Let P_K' be the exact rational projector after pins. Since g_i(v)=0 for every nuisance direction and g_a(v) is nonzero, P_K' e_v spans precisely the g_a line (up to sign). This is an actual measured coordinate-normal construction, not knowledge of a's logical name.

Let W=K' intersect {h:h_v=0}; it is the orthogonal sum of nuisance lines span(g_i). Compute its actual rational projector P_W. On the nonzero diagonal support of P_W form a graph joining coordinates with nonzero off-diagonal projector entry. Because the nuisance lines have disjoint actual supports and every coordinate in a rank-one line's support has nonzero coefficient, these graph components are exactly those disjoint rank-one physical support blocks. Select any nonzero column of P_W in each component; this spans the corresponding line. On these raw images this produces the entire rational orthogonal frame above, up to vector scaling and sign. All membership, ranks, orthogonality and projector identity checks are actual exact rational linear algebra; on non-fitting data the claimed frame structure is not inferred from frequency alone. The resulting normalized widths are invariant under nonzero scaling/sign of a basis direction.

## 4. Constant measured effective width cap despite growing nullity

We apply the earlier exact rational secant-frame solver to the canonical pinned affine box. For an affine restriction of the centered kernel, write h=h0+h' with h0 the fixed orthogonal-to-K' offset, computed from any particular pinned affine solution, and h' in K'. The energy identity becomes

    E(x) = (2N/9 - ||h0||_2^2) - ||h'||_2^2.

Thus the same frame secant lower relaxation works with this known changed constant and frame representing P_K'; no requirement that the new pinned origin be the uniform feasible point. The actual target-free energy rounding threshold itself still applies to feasible original physical x.

In a measurement cell where the allowed interval of a has width w, the normalized squared width term of the global direction g_a is exactly ||g_a||^2 w^2. Indeed its measurement g_a dot h changes by ||g_a||^2 times a's increment; all nuisance increments are orthogonal. The corresponding nuisance terms are ||g_i||^2 times squared interval widths of t_i.

At the root box (1), a ranges across [0,1] and each t_i across [0,1/2]. For an interval of a touching either binary endpoint, namely [0,w] or [1-w,1], each t_i has range contained in [0,min(w,1/2)], and its exact width is at most w. The global a width remains exactly w because all choices t_i=0 are feasible throughout. Thus the frame width potential satisfies

    Phi >= 10 L (M+2t) w^2,
    Phi <= 10 L (M+2t) w^2 + 20 L t w^2.

The largest individual term is always the global a measurement when w>0, since its norm weight exceeds each nuisance norm weight and its interval is at least as wide. In particular the measured effective width rank is

    R_eff <= 1 + 2t/(M+2t) < 2.                            (2)

At the root the same upper bound holds, or the sharper root use t_i width1/2 is immediate. If the secant algorithm splits the widest normalized measurement interval, it therefore splits a exactly at its midpoint (a sign/scale change of the acquired global frame vector has the same midpoint). Starting at [0,1] the children [0,1/2] and [1/2,1] each contain a true binary endpoint. For any subsequent endpoint-containing interval, one of its midpoint children still contains that endpoint and the other excludes BOTH 0 and1. The latter cell can be rejected by the elementary target-safe binary endpoint test on this actual material coordinate (its exact LP interval contains no Boolean value). Every remaining OPEN cell thus has the endpoint form above, and (2) holds throughout. Zero width is already a terminal case. No assumption about arbitrary branching directions.

This gives a strict actual high-dimensional measured constant-effective-width control, and the earlier secant solver with exact high-girth variance threshold terminates in polynomial time (indeed each retained endpoint chain is O(log N) depth). The analogous linear fixed-gap threshold also works, though this carrier is YES and no NO test is run. It is partly easy by other logic: global LP endpoint exclusion on t_i (range <=1/2) also gives t_i=0 for true targets, so we do not claim this example specifically requires secant branching. Its purpose is to show **measured small effective width rank on a genuinely growing actual nullity, via blind mechanical localized frame extraction and valid target-preserving pins**, not merely a low-dimensional source example.

## 5. Small normalized Gaussian width on the same actual high-nullity box

The preceding Gaussian support-width near-witness theorem uses the centered physical radius R=sqrt(2N/9), and on YES needs width w_G no larger than a fixed gap-dependent constant times R sqrt(ln N). The canonical pinned box here preserves true exact targets. Its fixed affine offset h0 contributes zero Gaussian mean; using the acquired orthogonal frame of K', the proved interval certificate gives

    w_G <= (1/sqrt(2 pi)) [ ||g_a|| *1
                           + sum_i ||g_i|| *(1/2) ]
        = (1/sqrt(2 pi)) [sqrt(10 L(M+2t))+(t/2)sqrt(20 L)].

Indeed the a range width is one and every nuisance t_i width 1/2. This is a fully measured actual support-width upper bound not requiring Gaussian evaluation of the target. Since N=21 L(M+2t+1),

    R^2=(2N/9)=(14/3) L(M+2t+1).

For M=t^3 the ratio of the width upper bound to R is bounded by an absolute constant uniformly in growing t: the first term is a constant multiple of R, the second has relative factor O(t/sqrt(M))=O(1/sqrt(t)). Thus the measured small-width promise holds for this analytic high-real-nullity family for all sufficiently large t and every fixed positive native gap parameter, since sqrt(ln N) grows and that gap-dependent coefficient is fixed. One may use outward rational norm approximations in the certificate without changing this conclusion. The width theorem's independent Gaussian LP probes can then acquire a verified legal near witness in polynomial time on these data, even though real nullity is not polylogarithmic. This remains a conditional YES example, not an assertion of a general width cap or a new fixed-gap NO construction.

## 6. Scope and attribution

The 21x cloud, rank-preserving cyclic lift, actual normal equality grouping, and private symmetry pins are prior verified machinery. The new joint measured control is the shared parameter plus bounded nuisance intervals, exact orthogonal physical metric and blind projector-localized frame, proving small effective-width rank across the specified endpoint cells and small normalized Gaussian width with growing nullity. The preceding Graph conditional cells and NAV spectral/normal decomposition methods are adjacent; neither is claimed new in general. No new raw sampling, no universal localization or good-frame acquisition theorem, and no NP/QP/BPP inclusion.

All affirmative output in the exact branch solver is still an actual Boolean word verified against original physical rows. The independent Gaussian route instead returns only a verified legal near word certifying YES under the fixed-gap promise, not necessarily an exact target. The scope distinction is essential.
