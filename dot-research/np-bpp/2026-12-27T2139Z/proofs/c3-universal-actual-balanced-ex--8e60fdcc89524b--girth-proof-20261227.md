# Universal balanced exact-five relaxed owner-law sampler: arbitrary-sign row compression, positive similarity, and log cycle truncation (NO girth assumption)

2026-12-27. Major strengthening of the preceding signed cycle-gas FPTAS/sampler. The universal actual balanced exact-five phase-relaxed owner chart has ordinary nonnegative Q with weighted spectral norm at most sqrt(3)/2. A positive rational diagonal similarity scales every actual outgoing arc weight to strict uniform row l1<0.9 while preserving EVERY directed cycle product. Adapt Barvinok's row-support compression argument to the arbitrary-signed, labeled DISJOINT CYCLE polynomial: it is affine in each actual outgoing row; compress that row to one arc preserving the full complex polynomial value and not increasing row l1. After all rows support functional, so exact gas factors into nonzero one-cycle factors. This proves uniform complex zero-free for ANY cycle signs and vertex-deletion restriction, with NO local return/girth/resolvent condition. For long-cycle truncation, original and short-cycle-restricted gas share all log coefficients through the cutoff; their uniform zero-free disks bound the difference of actual log normalizers, hence positive true-law discarded mass small. The already proved connected-subset coefficient approximation, sequential cycle inclusion/exclusion sign conditioning and exact residual acyclic determinant sampling then give universal polynomial true relaxed-law sampling on EVERY proper balanced exact-five ordinary source. No source or native girth, no Pólya, no p0 lower bound. This is a universal relaxed-law sampler, NOT a sampler for SAT assignments conditioned on zero phase mismatch. Useful inverse-polynomial true physical low-defect tail on YES remains unproved (earlier fixed-law counterfamily). No NP inclusion.

Primary credit: Alexander Barvinok, Computing permanents of complex diagonally dominant matrices and tensors, arXiv:1801.04191v2 (2018), https://arxiv.org/abs/1801.04191, Theorem 1.2 and §2.2 row compression proof. We adapt its elementary affine-row compression to labeled directed cycle activities with ARBITRARY cycle-specific signs, needed under conditioning; not assume arbitrary signed cycle sets factor into matrix edge signs. Standard logarithmic Taylor and bounded-degree connected-subset algorithmic background Patel–Regts, arXiv:1607.01167. Specific actual phase chart, cycle law, uniform conditioning/truncation and true sampling proof here and earlier C3 notes. No unsupported use of Barvinok on source pin constraints.

## 1. Actual universal chart and baseline matrix

Recall earlier proved deterministic actual sign-token matching: for proper balanced exact-five ordinary 3CNF, match all majority literal-sign tokens (degree3 each) to distinct rows by Hall, then augment to cover all rows preserving majority-matched tokens (all-row Hall since each sign token degree<=3). Each variable owns its majority row and possibly one opposite minority row, so every phase owes at most one actual row. At that phase b, if owed, each true witness candidate j=t gives one actual option (b,j,t), relaxed to XOR x_i XOR x_j=b XOR t preserving actual source label and row/literal provenance. If no owed row, terminal fixes b. All ordinary weights1, single-owner no-debt terminal weight2, each total4. Double owner 4 ordinary options, single 2 ordinary plus terminal. Every actual source root has owner. No paid in this universal law. Actual compatible relaxed policy word law uniform phases on its even XOR cycles, terminal bits fixed; original SAT equivalence ONLY to existence of zero source-label mismatch (and no paid). Any compatible pair with all choosing their actual phase labels satisfies source, but relaxed policy law can contain false actual source rows.

Let independent baseline p choose actual option IDs at each owner proportional to weights. Ordinary endpoint Q nonnegative with probabilities1/4 per actual witness option (aggregate multiplicities). Double owners row sums1/column sums3/4, single row1/2/column1 by exact 5 minus owned nonowner occurrences. Earlier weighted norm with weights w_i=1 double,2 single, gives ||Q||_w<=alpha=sqrt(3)/2<9/10 via weighted Cauchy and w_i r_i=1:

    ||Qz||_w² <= sum_j c_j z_j² <= (3/4)||z||_w².

Thus spectral radius(Q)<9/10 for EVERY actual balanced source and every majority-saturating owner matching. No girth used. Principal submatrices inherit spectral bound by nonnegative domination (or same weighted norm deleting zero coordinates). This is stronger than simply positive acyclic probability.

For any actual owner subset U, keep each original owner option probability (outside successor treated exit for INTERNAL cycle counting). For a genuine simple directed ordinary cycle C with actual option IDs, p_C=4^-|C|. Its probability of occurrence in baseline p_U exact; intersecting distinct cycles incompatible, disjoint independent. Each compatible selected cycle must have even actual XOR. Let A designate ANY allowed set of even cycles inside U; odd and excluded cycles forbidden. The true restricted tilted normalization

    Z(U,A) = E_p_U[2^(#selected cycles) 1[all cycles allowed]] >0

(acyclic p0 positive since spectral radius(Q_U)<1). Full A all even gives original relaxed joint law normalization; unnormalized true partition =4^n Z(V,all even). For each actual cycle set S, phase count2 per compatible cycle, no extra free nonowner original bits. As proved earlier by expansion of cycle indicators, with s_C=+1 if allowed, -1 otherwise,

    Xi_U(z)=sum_(vertex-disjoint actual cycle collections S)
                  product_(C in S) s_C p_C z^|C|,
    Xi_U(1)=Z(U,A), Xi_U(0)=1, degree<=|U|.                    (1)

Every sign is associated to an actual LABELED cycle, not merely endpoint cycle: if actual options with same endpoints have different physical XOR labels, their distinct cycle polymers receive correct signs and conflict on owner vertices. For original all-even-allowed, sign is physical XOR parity and this is a signed permanent of I+B with B aggregated signed edge weights. After arbitrary cycle exclusions, signs need not factor by edges, so ordinary matrix permanent identity alone does not suffice. We prove zero-free for arbitrary such cycle signs.

## 2. Arbitrary-sign labeled cycle polynomial row compression (Barvinok adaptation)

Consider any finite directed potential graph with actual arc IDs (parallel arcs distinct), no need regularity, and for each directed simple LABELED cycle C an arbitrary complex coefficient s_C of modulus<=1 (in our use ±1). Keep cycle coefficients fixed throughout. On complex variables x_e for every actual potential ordinary arc, define

    F_U(x)=sum_(vertex-disjoint actual cycle collections S inside U)
                product_C [s_C product_(e in C) x_e].

Suppose for EVERY actual owner/source row i,

    sum_(e originating at i within U) |x_e| < 1.                (2)

Then F_U(x)!=0. Proof follows Barvinok's affine row-support compression argument, extended to any cycle-specific coefficients because disjoint cycles use at most one outgoing arc per actual vertex.

Fix all variables except those actual outgoing arcs of one row i. Since each collection uses at most one such arc, F affine in this row:

    F = a0 + sum_e a_e x_e

where complex coefficients depend on other rows and on fixed cycle coefficients. If all a_e zero, set every outgoing arc variable in this row to zero, value unchanged. Otherwise choose an arc e* of maximum |a_e|>0 and replace row by

    x'_e* = (sum_e a_e x_e)/a_e*,
    x'_e=0 for other arcs.

Then sum a_e x'_e=sum a_e x_e exactly, and |x'_e*|<=sum_e |x_e|<1 by triangle inequality and maximal coefficient magnitude. Thus preserves FULL complex polynomial VALUE and does not increase row l1. This compression is a mathematical proof, not an instruction to compute the possibly exponentially many coefficients a_e. Repeat for all actual rows, keeping already compressed rows sparse; later changes of other rows preserve sparsity and total F value at each compression. End with at most one nonzero actual outgoing labeled arc per vertex. This surviving support functional, so all its possible directed cycles are vertex-disjoint; any cycle collection exactly arbitrary subset of those actual nonzero support cycles. Thus

    F_U(x')= product_(surviving directed cycles C)
                 (1+s_C product_(e in C) x'_e).

Each nonempty cycle's product has absolute value<1 by (2) of compressed rows and |s_C|<=1; every factor nonzero, empty product1. Since F preserved, original F_U(x)!=0. This proof accommodates arbitrary cycle-specific signs, self-loop if present (length1 product still<1), parallel labeled arc IDs, and deletion of vertices. No need signs consistent with a matrix's edge products. It is the same row-compression mechanism as Barvinok §2.2/Theorem1.2 but verified on this more general cycle polynomial because each cycle collection affine in each outgoing row and functional compressed support factorizes.

## 3. Universal positive rational similarity and uniform zero-free disk

Universal actual Q spectral radius<lambda=9/10 by §1. Compute rational positive vector

    h=(I-Q/lambda)^(-1) 1.

Neumann nonnegative inverse, h_i>=1. Exact rational solve (matrix entries rational with small denominators, Gaussian/Bareiss polynomial-bit output). Verify equation exactly and h>0; indeed Qh=lambda(h-1). This is also a direct actual row-scaled strict contraction certificate. No target-dependent vector choices.

For each actual ordinary option e:i->j with probability p_e, define formal scaled arc weight p'_e=p_e h_j/h_i. For any actual directed cycle, product of h ratios telescopes1, so p'_C=p_C EXACTLY, including labeled parallel arcs. Thus every Xi_U(z) in (1) unchanged by replacing arc variables with x_e=z p'_e. Row sum of these scaled ordinary arc magnitudes, for any actual subset U, bounded by

    sum_(e:i->j in U) |z| p'_e
       <= |z| (Qh)_i/h_i
       = |z| lambda(1-1/h_i) <= |z| lambda.

Choose fixed rational radius R=21/20>1; R lambda=189/200<1. For all |z|<=R, condition (2) holds simultaneously for every row, under ANY vertex deletion. Then §2 proves Xi_U(z) nonzero on CLOSED disk of radius R, for EVERY choice of actual allowed even cycles (indeed arbitrary cycle signs). This is universal over balanced exact5 source charts, no girth/return threshold/resolvent D/Pólya/SCC assumption. The similarity h is a positive potential only for proof; the original actual probabilities p_e and cycle weights used in computation unchanged. Any choice of majority-saturating sign-token matching gives same contraction guarantee and valid h. More general actual owner charts with verified positive h and uniform row scaled sum<lambda<1 also qualify.

Bit details: Q entries multiples1/4, lambda9/10, matrix denominator bounded constant; solve h polynomial rational bits by determinant/minor bounds (e.g. O(n log n) bits after denominator clearing). Weighted norm also bounds h magnitude polynomial, but bit guarantee sufficient. For actual numeric computation of coefficients below need not even form scaled p'_e; exact original cycle weights 4^-|C| suffice after proving identity. Uniform zero-free radius does not change under arbitrary allowed cycle exclusions (sign flips) or included-cycle vertex removals. As before, arbitrary fixed owner option restrictions can increase row transitions to1, not claiming their zero-free; final residual acyclic conditioning uses ordinary determinant instead.

## 4. Universal deterministic FPTAS for true and restricted relaxed partition

Xi constant1, degree≤n and roots all outside R. Exact same analytic logarithm/canonical branch as previous signed cycle-gas proof gives at z=1 absolute log truncation error after L coefficients <= n R^-L/(R-1). Since Xi(1)=positive true restricted tilt (acyclic mass nonzero), this log is ordinary real log. L=O(log(n/epsilon)) exact rational selection. Compute coefficients by earlier connected-subset Möbius method, which depends only on bounded actual ordinary graph degree, not girth or signs:

- for any vertex subset T, Xi_T(z) induced cycles with same actual signs. f(T)=truncated formal log.
- g(W)=sum_(T⊂W)(-1)^(|W|-|T|) f(T), f(U)=sum_W g(W).
- disconnected W gives zero by multiplicative partition/additive log over disconnected pieces. |W|>L gives zero low-order coefficients since every degree≤L term in formal log expansion is a product of cycle collections whose union uses ≤L vertices; absent vertices cancel Möbius.
- enumerate connected W size≤L by bounded-degree DFS walks length≤2(L-1), record/dedup visited owner-ID sets. Max underlying degree<=8, at most n8^O(L).
- for each W and T⊂W, enumerate at most5^|T| patterns selecting no ordinary arc or one actual ordinary choice at each vertex, retain exactly disjoint cycle configurations (every vertex either 0/0 or1/1 selected incidence); weight sign per actual cycle and p_C, z length. Compute Xi_T exactly then formal truncated log and Möbius sum.

Time n const^L polynomial in n/epsilon. Exact rational bit bounds as earlier: original cycle term degree j denominator4^j, integer coefficients bounded by pattern counts; log truncated formal terms add denominators dividing L! and powers4; sum over polynomial count exact. No computing full exponential cycle family. For a supplied allowed cycle restriction with efficient membership test on actual cycle IDs, each local sign known; in sampler below allowed short list stored explicitly, all others forbidden. Real approximate log to additive epsilon from exact rational Taylor; exponentiate by standard certified rational series/range reduction to relative epsilon when desired. |log Z|=O(n) by root series, so bit lengths polynomial. This FPTAS for true RELAXED partition of arbitrary balanced exact5 source is not #SAT (absolute label matching missing).

## 5. New uniform log truncation controls actual long chosen cycles

Let A_all all physically even cycles. Let A_B all such cycles of length<=B, forbidding every longer one. Define

    Z_full=Xi_V(z=1; A_all),
    Z_short=Xi_V(z=1; A_B).

By actual independent-policy tilt interpretation, Z_short = Z_full * Pr_q[NO selected cycle longer than B], where q true compatible original relaxed policy law. Both positive, so Z_short<=Z_full. Changing signs of all long cycles only affects polynomial TERMS of total vertex length>B, even if many such cycles. Hence Xi_full and Xi_short share ALL Taylor coefficients through degree B (constant1 included), and their formal logarithm coefficients through B too. Both uniform zero-free radius R by §3 for arbitrary signs. Therefore their common degree-B log truncation approximates each with error n R^-B/(R-1), so

    0 <= log Z_full - log Z_short <= 2n R^-B/(R-1).

Thus actual discarded probability

    Pr_q[any selected cycle length>B]
       = 1-Z_short/Z_full
       = 1-exp(-(log Z_full-log Z_short))
       <= 2n R^-B/(R-1).                                      (3)

This is a new analytic tail proof: no measured resolvent-diagonal certificate, acyclic-mass lower bound or positive simple-cycle ratio needed. The underlying **sign-free positivity is of the true policy normalization**, not of arbitrary signed monomial weights. Conditioning away long cycles yields actual q_short law. Choose B by exact rational comparison RHS<=delta/3 for desired TV error delta. B=O(log(n/delta)); cap at n because longer cycles impossible. Enumerate actual labeled directed simple cycles length<=B by bounded-outdegree walks with actual option IDs, canonical rotate starting min owner ID to avoid multiplicity, dedup. Keep physically even ones. Number ≤n4^O(B) polynomial in n/delta. No need enumerate longer cycle family to evaluate partition: unlisted cycles forbidden by sign rule when actual small-subset coefficient enumeration encounters any. This logarithmic tail proof works for arbitrary low SOURCE girth too; not highgirth asymptotic.

## 6. Universal bounded-time true-law sampler by actual cycle decisions

We can now use exactly the earlier positive conditioning framework, restated to clarify sign changes/deletion and error.

Maintain remaining actual owner set U and allowed list A of not-forbidden short EVEN cycles contained in U. All cycles outside list forbidden. Previous included cycles' actual outgoing options fixed, their vertices removed. Previous excluded cycle events encoded by their signs changing from +p_C to -p_C in Xi (1). Since independent baseline draws disjoint root options independently and true cycle tilt factor2 per allowed cycle, the conditional probability to include a currently allowed cycle C is

    pi_C = 2p_C * Z(U minus V(C), A restricted there) / Z(U,A).

Both normalizers positive by acyclic event. This is exact even if previous decisions excluded cycles sharing some of these vertices; intersects chosen C impossible and dropped automatically. If include, record actual selected option IDs around C, remove vertices, discard intersecting candidates. If exclude, forbid only this exact actual labeled cycle. Each partition request changes only actual signs/deleted vertices, so uniform zero-free §3 valid. No arbitrary owner options fixed inside remaining U until final acyclic stage.

Sequentially process initial polynomial list of short allowed cycles (skip those no longer contained). For each use deterministic FPTAS log partitions §4 to absolute log precision gamma, compute rational approximation to 2p_C exp(log ratio) with relative numeric error <=gamma (standard certified exp), clip to [0,1]. For gamma<=1/10, resulting Bernoulli probability differs by at most 5gamma (safe use6 gamma) because true pi<=1, log diff error≤2gamma. Let H_c initial list size, choose gamma<=delta/(36 max(1,H_c)) (and cap1/10), so conditional decision mismatch probabilities sum <=delta/6. Couple approximate and ideal exact decisions with common random bit source/standard maximal Bernoulli coupling at each matched history; adaptive union valid because each step's error bound holds for EVERY reached history. Rational Bernoulli sampling bounded-bit rejection failures budget <=delta/6 over all these calls. Thus conditional cycle-set sample of truncated q has TV+failure <=delta/3. If no cycles eligible, skip all decisions. Number partition calls polynomial; gamma inverse-polynomial in n and1/delta, same runtime.

After all candidates processed, all remaining internal cycles forbidden. Conditional residual selected options are the original independent baseline on U conditioned on ordinary acyclic graph. Sample EXACT via ordinary acyclic determinant self-reduction, even if its probability exponentially small. For a fixed positive prefix of actual option IDs in residual U, matrix Q_prefix uses actual deterministic row (prob1 along chosen ordinary successor inside U or zero for exit/terminal) for each fixed owner, original probabilities for others. Exact acyclic probability =det(I-Q_prefix), by earlier finite inclusion-exclusion (no spectral assumption). For next actual option o,

    conditional prob(o | acyclic, prefix)
         = p_i(o) det(I-Q_(prefix+o))/det(I-Q_prefix).

Use exact rational determinant and Bayes; probabilities sum1, skip zero, select according to them. Only polynomially many actual option candidates, determinants polynomial bits. Important these fixed prefix rows need NOT preserve scaled l1 or zero-free of Xi; we are NOT evaluating true compatible general cycle partition then, only exact ordinary acyclic probability. Already included cycles recorded, ordinary arcs to their vertices are exits for residual cycle count but original constraints restored in complete selected policy.

Budget finite rational random-bit sampling caps across residual steps <=delta/3 (integer-weight range rejection success≥1/2, polynomial log caps). After true complete policy compatible by construction, draw actual independent even-cycle free phases, honor fixed terminals, reconstruct full owner bits. This is true conditional phase law; coupling preserves TV. Full joint output law (incl allowed UNKNOWN on sampling cap failure) differs from original q by <=delta: long-cycle truncation (3) delta/3, sequential decisions delta/3, final exact conditional sampling cap failures delta/3. Runtime polynomial in n and1/delta and input bits, for fixed constants, regardless original p0 or girth or signability.

Thus deterministic FPTAS and randomized polynomial sampling of the TRUE relaxed functional witness law for EVERY actual proper balanced exact-five source, with validated majority chart universal. This is a stronger universal law-acquisition theorem than earlier highgirth/resolvent, planar/minor and recursive rejection conditions. To solve source gap/SAT one still needs a useful actual low-defect tail under some acquired law; any event of inverse-polynomial true probability can be sampled and physically checked (RP conditional), but earlier fixed-law SAT carrier shows this cannot be simply presumed. No NP inclusion. No claim arbitrary phase-pinned/mismatch-tilted law retains row-affine PURE CYCLE polynomial: adding source-label mismatch weights introduces target/source unary terms and tree polymers, not covered.

## 7. Strict small actual low-girth resolvent-failure comparison

Actual proper balanced exact-five n=3,m=5 source on same scope with distinct signs:

    (+++), (-++), (+-+), (++-), (---),

variables indexed 1,2,3. Every variable positive3, negative2. Majority-token ownership respectively +1,+2,+3,-3,-1 (each actual owner literal in row, distinct tokens; all majority saturated). Double owners1,3; single2. All assignments with exactly two true satisfy source. This is a genuine low SOURCE-girth YES (Berge2), not a hard carrier.

The ordinary aggregated matrix in variable order (1,2,3) is

    Q = (1/4) [[0,2,2],[1,0,1],[2,2,0]].

Reordering doubles first gives rows (0,1/2,1/2), (1/2,0,1/2), (1/4,1/4,0). The previous resolvent-diagonal certificate fails on this specific chart for ANY rational D>=I,R>=1: at Q itself, (I-Q)^(-1) diagonal on both doubles is 7/3 (direct 3x3 inverse). For any nonnegative M=RQD with spectral radius<1, M>=Q, so its inverse diagonals on doubles >=7/3. Measured certificate would require both corresponding d>=7/3, but then double-double 2x2 principal submatrix has offdiagonal entries at least 7/6 and spectral radius>=7/6>1, contradiction by nonnegative spectral monotonicity. Thus this stricter certificate unavailable, while universal row compression/similarity succeeds. This is not a claim low-girth class generally hard.

Actual option sign aggregate (physical XOR signs sigma) in variable order1,2,3 is

    B = (1/4) [[0,-2,-2],[1,0,-1],[0,2,0]].

Original relaxed signed permanent per(I+B)=11/16: two nonzero length2 cycle sums -1/8,-1/8, length3 sum -1/16, constant1. Original truth/policy law normalization =4^3*(11/16)=44. Exact direct actual truth-word enumeration of all8 words (relaxed multiplicity vs original absolute pin multiplicity) verifies:
- word bits (0,1,0): actual D1, relaxed weight6, pin0;
- (1,1,0): D0, relaxed8, pin2;
- (0,0,1): D1, relaxed4, pin0;
- (1,0,1): D0, relaxed2, pin1;
- (0,1,1): D0, relaxed24, pin4;
- remaining three words actual D1, both weights0.
Totals relaxed44, exact original pin7. This independent actual low-girth tiny control verifies the universal source law differs from exact pin law. Prior resolvent certificate impossible on its actual chart as proven; new arbitrary-sign row compression handles it. No tuning: analytic five-row balanced source and verified fixed token ownership. Reproducible small JS companion.

## 8. Scope and next obstacle

The new mathematical ingredient is universal arbitrary-sign cycle zero-free from affine outgoing-row compression plus actual positive similarity, and then long-cycle mass control by shared Taylor coefficients. This removes even source highgirth/return conditions from the previous true-law sampler. Every balanced exact-five source now has universal mathematical chart, automatic short paths for independent repaired moments, and polynomial approximate sampling of true relaxed law. The remaining fundamental obstacle is acquire an inverse-polynomial mass of actually low-defect words on all intended YES images, or new law that provably boosts that mass while remaining sampleable. The exact pin law is not this relaxed law; source-phase mismatch tilt introduces additional tree interactions. Earlier fixed-law exponential tail obstruction still stands on disjoint SAT copies. No universal near-source algorithm or NP containment.
