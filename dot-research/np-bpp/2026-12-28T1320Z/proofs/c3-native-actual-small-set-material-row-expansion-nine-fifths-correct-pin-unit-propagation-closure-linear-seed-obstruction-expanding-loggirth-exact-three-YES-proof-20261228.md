# Actual exact-one correct-pin unit propagation growth barrier above measured neighborhood expansion 9/5, including expanding log-girth exact-three-target YES

Frozen 2026-12-28. C3. Pure analytic method boundary to acquiring partial exact seed bits by local row propagation, complementing the blind factor-of-iid predictor obstruction. No raw run, no lower bound for arbitrary global algorithms, Gaussian elimination, LP, or arbitrary branch/search procedures.

## 1. Actual unit propagation model and measured expansion

Let A be the actual proper square cubic incidence matrix. Fix ANY true exact-one Boolean target x*, which is not given to the propagation procedure. Grant an oracle that supplies k actual material bits all correct relative to this same target, with k_1 of them selected bits (equal to one), k_0=k-k_1 zero bits. The oracle may choose these pins by any means, even nonlocally with knowledge of the exact target. We bound how much further can be revealed by actual row unit propagation ALONE.

The usual exact-one row rules are:
* If one material is already known to be selected, every other unknown material in that actual row is zero.
* If two materials in the row are known zeros, any remaining unknown material in the row is selected.

All decisions remain target-correct by induction. Rows already fully known make no progress. Contradictions cannot occur on correct seeds. Group the first rule's simultaneous forced zeros on the same row into one firing event, so any firing sets ALL its currently unknown coordinates and the row becomes fully known. There are no more than two newly known coordinates in one event; each actual row can fire at most once. Standard sequential processing gives the same monotone closure, or one can simply take this batched form as the procedure being analyzed. No global equal-normal inference, parity Gaussian operation, LP propagation, or cross-row learned inequality is included in the rule.

Assume the measured small-set material-to-row neighborhood condition

    |Gamma(S)| >= c |S| for every actual material set |S|<=m,
    c > 9/5,

where Gamma(S) counts distinct actual rows touching S. This is stronger than the measured >3/2 expansion premise of the preceding adversarial l1 decoder. It is not ordinary edge expansion of the full incidence graph and is not assumed guaranteed for arbitrary high-girth instances.

## 2. Exact counting at every propagation prefix

Consider any prefix of the batched process after the initial k seeds, with s actual materials currently known. Partition the firing events in this prefix into the following mutually exclusive types:

    a  : known selected owner forces two previously unknown zeros;
    b0 : known selected owner forces its one previously unknown zero;
    b1 : two known zeros force their previously unknown selected owner.

Here the "owner" of an actual row means the unique selected material in that row for the actual true word x*. This is used only for counting; the propagator does not know the other target bits. Put b=b0+b1 and f=a+b the number of distinct fired rows. Exact event counting gives

    s = k+2a+b0+b1 = k+2a+b,
    2f = s-k+b.                                            (1)

Let S be the currently known material set. Since every fired row is fully known, it contributes two extra incidences to the difference between total known incidences and touched rows (three in that row rather than one). Every other touched row contributes a nonnegative amount. Cubic material degrees give

    2 f <= 3s-|Gamma(S)|.

Whenever s<=m, expansion and (1) imply

    s-k+b <= (3-c)s,
    b <= (2-c)s+k.                                         (2)

Now count selected owners as well. The only way a fresh selected material becomes known is type b1, so the current number O of known selected materials is exactly k_1+b1. Every fired actual row has its true owner currently known, and each such material owns exactly three actual rows (because it is selected in x* and has three incidences). Therefore

    a+b0+b1=f<=3 O=3(k_1+b1),
    a+b0<=3k_1+2b1.

Insert this into the exact new-material count:

    s=k+2a+b0+b1
      <=k+6k_1+5b1-b0
      <=7k+5b.

Combining with (2),

    s <= 7k + 5[(2-c)s+k] = 12k + 5(2-c)s,
    (5c-9) s <= 12k.

Since c>9/5, put C=12/(5c-9)>0. We have proved the prefix bound

    s <= C k whenever the current s<=m.                   (3)

All quantities count actual materials or distinct actual rows. In particular the bound does not assume independence of pins, random true owners, local tree structure, or absence of alternate exact targets. It holds for every prefix and any correct oracle pins, on any inventory meeting the measured neighborhood expansion.

## 3. Preventing a jump across the expansion scale; seed limitation

Assume Ck+2<=m. Because a firing adds at most two materials, if any prefix first surpassed Ck then its known-set size would be at most Ck+2<=m; this would contradict (3). The initial k is below Ck: on a nonempty cubic instance expansion c cannot exceed 3 for singleton sets when m>=1, so C>=2, and k=0 has trivial empty closure. Thus the TOTAL unit propagation closure satisfies

    s_final <= C k.

In particular a target-consistent partial assignment of o(N) pins cannot, on a measured family with fixed c>9/5 and m a fixed positive fraction of N, use these local row rules to reveal a positive fraction of all true material bits. Indeed C is fixed, so for large N the prefix condition holds and the closure is still o(N). The statement applies even if the initial k correct bits are optimally selected with a true-target oracle. This directly obstructs using only polylogarithmically many target guesses followed by elementary exact-one unit propagation to obtain the reliable observed fraction required by the pure-erasure decoder at independent erasure probability below 27/32 (observed fraction above 5/32).

More generally to reveal at least alpha N true bits by this mechanism, for any fixed alpha>0, the input pins must eventually have order N whenever the measured expansion scale m is order N. This follows from the above no-overshoot bound; it is NOT a claim of exponential search-tree size, nor does it preclude an efficient algorithm guessing a correct whole target nonlocally.

## 4. Verified actual expanding logarithmic-girth carrier with c>9/5

This measured premise is attainable on genuine connected proper high-girth actual native YES families. Use the independently audited expanding D=2 exact-three-target construction:

    c3-native-actual-expanding-full-iid-fixed-Latin-base-separated-switch-loggirth-sparse-syndrome-robust-entropy-D2-legal-linear-Hamming-distance-exact-three-targets-YES-obstruction-proof-20261228.md

Its base is the fixed connected square cubic N0=18 two-copy Latin class-C switched base. The construction starts with fully independent uniform L-sheet incidence matchings, then uses same-pool separated short-cycle removal switches and one final class-A cross-type switch. The resulting actual graph has incidence girth G=floor(.01 log_2 L), pairwise final switch clusters at distance greater than 4G, uniform positive edge expansion, and EXACTLY three actual global color-class true targets; the preceding proof establishes all these facts with positive probability tending to one over initial good events, without a full-rank assumption. We can intersect one further high-probability neighborhood expansion event as follows.

For the initial full independent lift, let c0=15/8. Fix a material set of size w<=delta L and any putative row neighborhood container of r=floor(c0 w) rows. Each independently sampled base incidence pool matches selected material endpoints into allowed row endpoints with probability at most (r/L) per selected endpoint (falling-factorial formula as before). Multiplying the three pools per material gives at most (r/L)^(3w). Union over all choices of the material and row sets gives

    binom(18L,w) binom(18L,r) (r/L)^(3w)
      <= [C0 (w/L)^(3-1-c0)]^w
       = [C0 (w/L)^(1/8)]^w,

for some fixed C0, using the same exact binomial/monotonicity bound as the preceding expansion NSP proof. Choose delta>0 fixed sufficiently small that c0 delta<1 and C0 delta^(1/8)<=1/2. Summing for w<=ln L gives a vanishing geometric bound with C0(ln L/L)^(1/8) and for w>ln L a vanishing tail of 2^-w. Thus with probability tending to one the initial actual graph has neighborhood expansion strictly above c0 for every nonempty material set of size at most delta L.

Follow the previously proved separated-switch construction without any new sampling claim. We explicitly check the stronger expansion constant after the modifications. For any selected material support S of size <=delta L, partition into components C of final selected materials joined by sharing a final touched row. Their final touched row sets are disjoint, and each component's connected selected-material/touched-row incidence subgraph has at most 4w vertices, w=|C|. Each switch cluster can delete at most two original touched rows from the final neighborhood of C, and can affect it only if some changed material in the cluster is selected in C. Let q be this number of relevant clusters, bounded by those touching its connected subgraph. Then

    |Gamma_final(C)| > (15/8)w - 2q.

 For q>=2, final pairwise cluster distance >4G and path-prefix packing in this connected incidence subgraph give q(2G+1)<=4w. Consequently 2q<=8w/(2G+1)<=4w/G <=w/16 for G>=64. If q=0 no loss; if q=1 and w>=32 then 2<=w/16. For small w<32, once G>128 the entire touched subgraph has fewer vertices than the actual girth and is a tree. It contains all 3w selected-material incidences, so tree edge counting gives |Gamma_final(C)|=2w+1. Thus in every case

    |Gamma_final(C)| >= (29/16) w.

Sum over components whose final row sets are disjoint, preserving this bound for every actual material support |S|<=delta L. This transfer includes the final A cross-type switch as a separated cluster, exactly as in the previously audited graph construction. We do not infer this neighborhood quantity from the ordinary full graph edge expansion. Intersect the initial neighborhood event with the previous initial spectral/short-cycle/sparse/entropy events via a union bound, all with probability tending to one; donor existence and cluster separation already proved. Therefore the strengthened expansion and the actual exact-three-target high-girth YES property coexist analytically. No new graph sampled.

Take c=29/16 and m=floor(delta L), while physical N=18L. Then

    C=12/(5c-9)=12/(145/16-144/16)=192.

For any initial correct k seeds with 192k+2<=m, the actual complete unit propagation closure has at most 192k material bits. In particular arbitrarily good oracle-chosen polylogarithmic pin sets cannot reveal the linear fraction of correct target coordinates needed by the pure-erasure threshold. Even though this family is globally very structured and has only three actual exact targets, the elementary propagation rule cannot exploit that global structure from a small local pin bank.

## 5. Scope and method distinction

This is a deterministic counting obstruction for the specific actual-row unit propagation rules with externally supplied correct pins, not for arbitrary local random predictions, and not for the measured nonlocal LP/affine partial seed acquisition theorem. The earlier factor-of-iid obstruction used identical rooted tree distributions and variance to show blind local predictors remain far from ALL three true targets. Here the initial pins may knowingly come from a real true target and be placed optimally, but elementary exact-one propagation alone still cannot supply enough of it. Global affine equations can reveal many equalities beyond these individual row firings; global LP or other inference, branching, or nonlocal reconstruction may solve these simple families. No generic algorithm lower bound, no assertion that all high-girth graphs have the measured expansion, no QP/BPP claim. No raw experiment.
