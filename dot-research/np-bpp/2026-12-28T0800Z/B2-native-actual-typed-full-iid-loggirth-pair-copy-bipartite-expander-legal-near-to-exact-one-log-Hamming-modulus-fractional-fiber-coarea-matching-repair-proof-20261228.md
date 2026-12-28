# Typed full-IID logarithmic-girth paired bipartite expander lift: one-log legal-near-to-exact Hamming repair

2026-12-28 C7. Complement to C3's exact-rank repaired IID logarithmic-girth and simultaneous legal-only fiber entropy modulus, and to the direct paired expander legal-near-to-exact mother. The point is avoiding a second logarithm when transferring the direct matching repair to a high-raw-girth lift. First project actual fiber fractions, rather than prematurely majority round them. A fractional matching proximity argument then gives the one-log bound directly. Credit C3 for the actual paired carrier, IID entropy event and repaired-rank theorem; NAV for expander residual-flow entropy ideas and prior exact modular transport. No new random stock; no blind decoder or general native solver.

## 1. Actual typed setting and quantitative claim

Let H be a connected simple cubic bipartite graph with n vertices on each shore, h=2n vertices, edge expansion gamma>0:
    |boundary(S)| >= gamma min(|S|,h-|S|).
Use the actual direct paired cubic base B from C3: two physical materials per underlying edge, one declared majority at one endpoint and minority at the other, with roles swapped at opposite endpoints. At each v the three literal physical rows use the minority material in one slot and the majority in the other two slots. Thus actual base has N0=3h=6n rows and materials, all cubic, proper and distinct. Selecting both copies of each edge in a perfect matching makes every physical row sum1, weight N0/3. Bipartite Hall is standard; it also follows by degree counts.

Take the C3 independent uniform common-width-L typed incidence lift, followed by its actual type-preserving switches including rank compensation. N=N0 L. Retain the actual decoder's material and row fiber dictionary and majority/minority incidence role convention. Assume base expansion and these actual types are verified. Jointly-good exact-rank logarithmic-girth output from C3 is one scope; the quantitative proof below requires only the C3 pre-repair simultaneous entropy event, actual final typed incidence types and a measured number of switches. Exact-rank or girth checks alone do NOT certify that entropy event.

Let x be ANY physically legal Boolean word of final lift, W(x)<=N/3. Write D its number of even rows (count0 or count2), epsilon=D/N. Let s be a conservative upper bound on performed switches, each changes at most two physical rows. Put epsilon'=(D+2s)/N, Gamma_L=12 ln(L+1)/L. For epsilon'<=1/3 we prove deterministically on the simultaneous entropy event that polynomial-time weighted matching followed by ACTUAL typed repetition returns exact y with
    dist_Ham(x,y)/N <= C'_gamma epsilon ln(e/epsilon)
                            +80 epsilon' ln(e/epsilon')+10 Gamma_L,       (1)
where C'_gamma=12+16/gamma+4 C_gamma(1+1/gamma), C_gamma=4/ln(1+2gamma/3)+9. For epsilon=0 use the continuous convention. If epsilon'>1/3 trivial dist/N<=1 suffices. When exact rank is certified and D=0, one can recover x itself exactly by repetition. This is one logarithm, unlike naively applying a direct matching-distance entropy modulus after majority rounding and its own entropy error. In particular no extraneous Gamma_L ln(1/Gamma_L) factor.

The cited prior C3 entropy mother is
c3-native-actual-full-iid-uniform-legal-only-majority-trim-decoder-linear-log-entropy-stability-integer-near-exact-fixedgap-loggirth-addendum-20261228.md, §§1–4 (13,423 bytes).
It proves before repair the simultaneous all-words type event with probability >=1-(L+1)^(-N0), and conditional on the C3 accepted joint event of probability >=1/3 for sufficiently large base, failure probability <=3(L+1)^(-N0). There each actual fiber count p_m is unchanged by switches and
    hbar=(1/N0) sum_m min(p_m,1-p_m)
         <=40 epsilon' ln(e/epsilon')+5 Gamma_L                          (2)
for epsilon'<=1/3. The proof of (2) uses true singleton entropy stability and every word including adaptively produced legal x, not a guessed matching. It uses the original IID type count plus measured switch edit budget. At arbitrary accepted but pathological deterministic lifts it is not implied by the rank/girth tests. Equations below use final actual typed row sums and do not assume remaining random independence after switches.

## 2. Actual row averages give a much stronger fractional matching defect than majority rounding

For underlying edge e let p_{e0},p_{e1} be actual selected fractions of its two material fibers. Define
    q_e=(p_{e0}+p_{e1})/2 in [0,1].
At v write a_{v,e} for its majority-copy fraction and b_{v,e} for its minority-copy fraction. Let
    S_v=sum_{e incident v} a_{v,e},    c_v=1-S_v,
    d_{v,e}=b_{v,e}-a_{v,e}.
The average of the ACTUAL L physical rows of the base row whose minority slot is e has sum1+r_{v,e}, where
    r_{v,e}=S_v-a_{v,e}+b_{v,e}-1=d_{v,e}-c_v.
This identity follows because each type's actual incidence is still a bijection after every same-type switch. It does NOT require local copies at a raw vertex or ability to pair raw sheets.

Write R_abs=sum_{v,e}|r_{v,e}|, R_v=sum_e r_{v,e}. For raw counts n_i of rows with i selected materials, actual cubic legality gives n_2+2n_3<=n_0. Therefore
    L R_abs <= n_0+n_2+2n_3 <=2n_0<=2D.                                (3)
This uses Jensen for each actual row fiber and the exact legal incidence identity. Crucially this error is linear in the FINAL measured D, not the C3 fiber entropy radius.

Let sigma_v=+1 on the left and -1 on the right, z_v=sigma_v c_v. At opposite endpoints u,v of e, d_{u,e}=-d_{v,e} by the actual reversed majority convention. Hence
    |z_u-z_v|=|c_u+c_v|=|r_{u,e}+r_{v,e}|,
    sum_e |z_u-z_v|<=R_abs.
For a real median zeta of all h values z_v, apply edge expansion to superlevel sets of z-zeta and zeta-z. Each positive threshold has support at most h/2; integrating the threshold cut identity gives
    sum_v |z_v-zeta| <= R_abs/gamma.                                    (4)

The actual q degree at a vertex obeys
    deg_q(v)=sum_e q_e
       =S_v+(sum_e d_{v,e})/2
       =1+c_v/2+R_v/2.
Balanced bipartite shores and equal total q mass on the two shores imply sum_v sigma_v c_v = -sum_v sigma_v R_v. Thus |sum z_v|<=R_abs. Equation (4) gives h|zeta|<=R_abs+R_abs/gamma, and consequently
    sum_v |c_v|<= (1+2/gamma) R_abs.
This balanced-shore identity is essential: without it an arbitrary common z mode would not be eliminated by coarea. From the exact degree and difference formulas,
    E:=sum_v |deg_q(v)-1| <= (1+1/gamma)R_abs,
    A:=sum_e |p_{e0}-p_{e1}| = (1/2)sum_{v,e}|d_{v,e}|
                                <=(2+3/gamma)R_abs.                    (5)
Thus the fractional pair averages have small degree defect and small pair discrepancy uniformly over all legal raw words. Unlike rounded majority defect, both are O_gamma(D/L) without logarithm or fiber ambiguity.

## 3. Fractional submatching correction via true residual graph

We give a self-contained metric bound for fractional q in an actual cubic balanced bipartite edge expander. Let E_plus=sum_v max(deg_q(v)-1,0), E_minus=sum_v max(1-deg_q(v),0), E=E_plus+E_minus. Remove positive edge weight from overloaded vertices until all degrees <=1, choosing the removal amount as the lesser of remaining edge mass and that vertex's overload. Total removal <=E_plus: each removes at least this amount of current total positive overload, and cannot create new overload. The resulting rational fractional submatching q^- has deficiency
    K0=n-sum_e q^-_e
       =-(E_plus-E_minus)/2 + removed_mass <= E/2,   0<=K0<=n.
Its L1 distance from q is <=E_plus.

For ANY rational fractional submatching f with deficiency K>0, orient a residual arc left to right on each actual edge e with f_e<1, and right to left when f_e>0. Both arcs can occur if 0<f_e<1. Start all unsaturated left vertices (there are at least K because the sum of their deficits is K and each deficit<=1). Define S_j as actual left vertices reached by directed paths of length <=2j. Every right neighbor of S_j is reached within 2j+1: if its edge has f_e<1, the forward arc does it; if f_e=1, the left vertex is saturated and its only positive incoming reverse arc is from this right vertex, so it cannot be a start and that right vertex was reached earlier. There is no integrality assumption in this argument.

If any such neighbor is unsaturated, a simple augmenting directed path reaches it. Otherwise all T=N_H(S_j) right vertices are saturated, and all positive-weight reverse neighbors are reached left by the next step. Their total incident f mass from T is |T|; since each left degree<=1 there are at least |T| distinct such vertices. Therefore |S_{j+1}|>=|T|. By degree counts |T|>=|S_j|. If |S_j|<=n/2 and |S_j|+|T|<=n, the actual boundary from T to left outside S_j has size 3(|T|-|S_j|), so
    |T|>= (1+2gamma/3)|S_j|.
If |S_j|+|T|>n then |T|>n/2 already. In the latter case the next left set also has >n/2 unless an augmenting path already exists. The same argument applies in reverse to starts at unsaturated right vertices (swap shores and reverse arcs).

Let J=ceil[ln(n/K)/ln(1+2gamma/3)]+1. Within J two-step rounds, either an augmentation exists or we have >n/2 reached left and hence >n/2 reached right in the forward search within length <=2J+1. The reverse search either finds an augment or has >n/2 reached right within length <=2J. These reached right sets intersect. Concatenating the directed paths and deleting cycles gives a simple directed augment path length <=4J+1 <= C_gamma ln(e n/K). The argument remains valid for real K<1: the starting cardinality at least K is enough. Length overestimate in that range harmless.

Increase f on forward edges and decrease on reverse edges of this simple path by the minimum positive amount delta among both endpoint deficits, all forward 1-f_e and all reverse f_e on the path. Internal degrees are preserved, endpoint degrees increase delta, edge values remain in [0,1], deficiency becomes K-delta. Each augmented physical underlying edge incurs L1 change delta, so cost <=C_gamma delta ln(e n/K). Since f initially rational, choose a common integer denominator (for actual fiber averages one can take 2L); every reduction and augmentation is a positive rational multiple of its reciprocal, hence after finitely many steps deficiency zero. This is an existence/proximity proof, not claiming this particular augmentation loop polynomial in binary denominator.

As K decreases, ln(e n/K) grows; the left-endpoint sum in the decreasing-deficiency process is bounded by the integral:
    sum_steps delta ln(e n/K_before)
       <= integral_0^{K0} ln(e n/t) dt
        = K0 ln(e^2 n/K0).
At K0=0 use zero. A fractional perfect matching f* therefore exists with
    ||f*-q||_1 <= E_plus+C_gamma K0 ln(e^2 n/K0).                      (6)
This proves the entire entropy correction without invoking a min-cost flow approximation or assuming an integer near matching.

## 4. Polynomial exact matching on the actual paired fractions and Hamming objective

For any integral perfect matching M with indicator y_e, its actual type-repeated paired Boolean word has Hamming distance from the given x exactly
    L sum_e [p_{e0}+p_{e1}+2y_e-2y_e(p_{e0}+p_{e1})]
     = 2L sum_e [q_e+y_e-2q_e y_e].                                   (7)
This is the literal count of mismatches in the actual material fibers. Compute the perfect matching minimizing (7), equivalently maximizing sum_e q_e y_e. Standard deterministic polynomial weighted bipartite assignment/min-cost flow suffices; weights are actual rational fractions. It uses neither unknown satisfying word nor the possibly many fractional augment steps in §3.

Every fractional perfect matching in bipartite H is a convex combination of integral perfect matchings. One direct proof: if fractional edges remain, each incident vertex has at least two fractional incident edges since its weighted degree is one. Find an even cycle in fractional support, perturb alternating edges up/down to their first boundary in either direction, and express the old vector as a convex combination of the two resulting vectors. Repeat to integral vertices, which are perfect matchings. Thus the minimum integral objective is no greater than its linear extension at f*.

For q itself that linear extension is 4L sum_e q_e(1-q_e); changing q to f* increases it by at most 2L||f*-q||_1 since |1-2q_e|<=1. The function m(t)=min(t,1-t) is 1-Lipschitz, and 2m(q_e)<=m(p_{e0})+m(p_{e1})+|p_{e0}-p_{e1}|. Hence from (5)-(7) the returned actual word satisfies
    dist_Ham(x,y)/N <= 2 hbar+(2/N0)[A+E_plus+
                                    C_gamma K0 ln(e^2 n/K0)].         (8)
Backfill BOTH actual material copies in every typed fiber of a selected underlying matching edge, all others zero. In each true base row the three material types are from its three incident underlying edges and the paired majority/minority values agree; matching degree1 makes every true final physical row exactly one, regardless of sheet switches. The actual word weight =L*2n=N/3; verify all N physical rows. This is exact even outside the entropy event: the event is only needed for quantitative proximity.

For fully explicit constants, R_abs<=2N0 epsilon, A+E_plus<=(3+4/gamma)R_abs, K0<=min(n,E/2)<=n a epsilon with a=6(1+1/gamma). The increasing function t ln(e^2 n/t) on [0,n] obeys
    K0 ln(e^2 n/K0) <= n a epsilon ln(e^2/epsilon).
Indeed if a epsilon<=1 use the bound at n a epsilon and a>=1; otherwise the maximum on [0,n] is 2n, itself no greater than the stated right side. Since N0=6n, (8) implies
    dist_Ham(x,y)/N <=2 hbar+C'_gamma epsilon ln(e/epsilon)
with C'_gamma as in §1, and (2) gives (1). When D=0 and exact rank holds, x is odd and hence repeated as a base odd word; legality implies all base rows exactly1. The base equations force only NORMAL equal-pair choice or SPECIAL all minority1/majority0 locally; SPECIAL impossible when every neighbor exact, hence actual x is already paired perfect matching and (7) optimum zero. Without exact-rank premise, the general entropy bound at D=0 need not give zero.

## 5. Scope and significance

For C3's arbitrary fixed large polynomial sheet width, type-preserving repair o(N) switches, fixed expansion gamma, and joint good entropy/rank/girth event, this is an actual high-raw-girth class with uniform legal-near-to-exact distance O_gamma(epsilon' ln(e/epsilon')+ln L/L). Unlike first rounding to repeated majority, then matching repair, there is no nested second entropy loss. It removes a real modulus degradation on this positive subclass. The expansion can be supplied by a certified underlying graph; the typed decoder retained by the reduction is part of the premise. Joint event and actual row dictionary verified separately as applicable. No claim blind raw type recovery, no assertion for nonbipartite H or arbitrary B2, no fixed-gap NO lower, no generic near solution algorithm. Actual matching existence is already polynomial; the new point is the uniform distance guarantee from arbitrary legal near words on accepted typed highgirth lifts. No new stock, no retuning; independent mathematical audit requested.
