# Actual material-to-row small-set expansion above half-degree gives uniform adversarial affine l1 recovery; closure iteration, support mincut certificate and separated high-girth lift control

Frozen 2026-12-28. C3. Pure mathematical result, no new raw run. This substantially strengthens the earlier conditional high-girth total-sparse and independent-noise exact recovery when a different measured structural premise holds. It is not implied by uniform edge expansion of the full incidence graph alone, and does not turn a low-defect legal seed into a Hamming-near seed.

## 1. The measured expansion premise

Let A be an actual square cubic binary incidence matrix with each row three distinct materials and each material three incidences. For a material set S write Gamma(S) for the set of actual rows touching S. Write Cl(S) for S together with all materials that occur in a row touching S. The actual material cooccurrence neighborhood has degree at most six, so

    |Cl(S)| <= 7 |S|.

Assume the following MEASURED material-to-row small-set vertex-neighborhood expansion:

    |Gamma(S)| >= c |S| for every actual material set |S|<=m,
    for some fixed c>3/2.                                  (1)

This is not the same measure as the edge expansion (cut divided by size) of the full bipartite incidence graph. We do not infer (1) from merely connectivity, logarithmic girth or ordinary edge expansion.

Define lambda=(2c-3)/3>0.

## 2. Weighted layer cake and mass expansion

Let d be any nonnegative vector on actual materials with the row triangle property

    d_i <= d_j+d_k

for every actual row and each choice of its parent material i. In particular d=|h| has this property for every h in the real kernel K=ker_R A. The fractional circle metric distance and box variance vectors from the separate near-integral point theorem also have this property where applicable, but only |h| is needed here.

For a material set S of size at most m, let d(S)=sum_{v in S} d_v. For each r in Gamma(S) put a_r=max_{v in S intersect r} d_v. Level sets S_t={v in S:d_v>=t} for t>0 are contained in S. By the finite layer-cake identity,

    sum_{r in Gamma(S)} a_r
      = integral_0^infinity |Gamma(S_t)| dt
      >= c integral_0^infinity |S_t| dt
      = c d(S).

Threshold endpoint conventions have no effect on the finite step-function integrals. Only the expansion premise for subsets of S is used here. The actual row triangle inequality applied to a maximizing parent gives

    2 a_r - sum_{v in S intersect r} d_v
          <= sum_{u in r outside S} d_u.

Sum this inequality over r in Gamma(S). Every material in S appears in exactly three such rows, so the inside term has total 3d(S). Every outside material appearing on the right lies in Cl(S) outside S and has at most three incidences there. Thus

    (2c-3)d(S) <= 3 d(Cl(S) outside S),
    d(Cl(S)) >= (1+lambda) d(S).                           (2)

This is a weighted NONNEGATIVE mass expansion from an unweighted, above-half-degree neighborhood condition. No sign pattern, random support, or hidden target is used.

Fix any integer J>=1 with (1+lambda)^J>2. Given a possible corrupt support B of size <=m/7^(J-1), iterate S_0=B and S_{j+1}=Cl(S_j) for j=0,...,J-1. Each of S_0,...,S_{J-1} has size at most m by the factor-seven bound. Use (2) successively:

    ||d||_1 >= d(S_J) >= (1+lambda)^J d(B).

Consequently for every h in K,

    ||h_B||_1 <= theta ||h||_1,
    theta=(1+lambda)^(-J)<1/2.                              (3)

This proves the strict l1 nullspace property simultaneously for ALL adversarial error supports within the above cardinality radius, no independence needed. For integer radii use floor(m/7^(J-1)). The factor in the denominator is a fixed constant depending only on c. In particular, if m is a fixed positive fraction of N, this is a positive CONSTANT FRACTION uniform adversarial support-correction radius. It does not claim optimal constants. Unlike the classical strongest lossless-expansion thresholds in direct one-step expander decoding arguments, this proof only uses the explicit above-half-degree margin, and permits a constant number of actual neighborhood-closure growth steps at the price of a smaller certified radius.

## 3. Exact affine recovery, mixed errors/erasures and measured support certificate

Suppose x* is any true real affine point, Ax*=1, and b=x*+e with error supported on B satisfying (3); error magnitudes and signs unrestricted. For any other affine x=x*+h,

    ||b-x||_1 >= ||b-x*||_1-||h_B||_1+||h_{B^c}||_1
                > ||b-x*||_1

if h is nonzero. So ordinary l1 affine regression

    minimize sum_v z_v
    subject to Ax=1, z_v>=x_v-b_v, z_v>=b_v-x_v

has unique optimizer x*. For rational b, solve exactly by polynomial-time rational LP; for arbitrary real amplitudes uniqueness is the mathematical statement. When x* is Boolean, verify every original physical row count exactly one and all bits integral before returning YES. No verified solution means UNKNOWN globally. The decoder does not need the support B as input, only a supplied genuine corrupted reference for the guarantee. A legal D-small word not close in Hamming is not covered.

If some B coordinates are known erased rather than corrupted observations, let E and S denote disjoint erased and corrupted-observed supports, with union inside the stated radius. Minimize l1 mismatch only over observed coordinates. From (3),

    ||h_{(E union S)^c}||_1 > ||h_{E union S}||_1 >= ||h_S||_1

for nonzero h. This is exactly the strict objective comparison for correct observed versus corrupted observed coordinates, with erased coordinates ignored. Thus arbitrary mixtures of erasures and corrupted observations within this support radius are also exactly recovered. The more precise mixed weighted support condition appears in Section 5.

For PURE erasures with true observed values, the stronger size bound |E|<=m is sufficient for deterministic actual row peeling. Repeatedly solve an unknown coordinate from a row with exactly one unknown actual material. Every assignment remains equal to x* by the row equation. If peeling stops with nonempty unknown material set U contained in E, every row touching U has at least two of its materials in U. The actual three incidences per material then give 2|Gamma(U)|<=3|U|, contradicting (1) for nonempty U of size <=m. Hence peeling completes, requiring only polynomial exact operations, and physical verification remains mandatory. This is a deterministic adversarial erasure theorem under the measured neighborhood premise, distinct from the earlier independent random erasure threshold.

A robust arbitrary sparse plus dense l1 tail version follows from (3) exactly as in the previous l1 note. If b=x*+e+w with e supported on B, compare an optimizer x_hat to x*. Separating B and its complement and using (3) gives

    ||x_hat-x*||_1 <= 2||w_{B^c}||_1/(1-2theta).

When x* is Boolean, rounding x_hat at 1/2 differs from x* on at most twice this number of actual coordinates. If that lies within a verified uniform adversarial radius, a second l1 LP repairs it exactly. No claim of finding x* from arbitrary approximate data.

### Exact support-specific expansion certification by mincut

Although recognizing (1) for ALL sets up to a global growing cardinality m is not claimed polynomial, the proof only needs all-subset expansion separately inside each measured closure set S_j of the possible corruption support. If B is supplied as an error-containing mask, compute S_0,...,S_{J-1} by actual incidence adjacency. For each such FIXED S_j, one can check in polynomial time that

    |Gamma(Q)| >= c |Q| for every Q subset S_j.

Build a directed cut network with source-to-material capacities c for materials of S_j, material-to-incident-row edges of sufficiently large capacity (greater than c|S_j|+N+1 suffices), and each row-to-sink capacity 1. Take c rational for exact rational arithmetic (a smaller rational >3/2 suffices if the original bound is real). There is always the empty-source-material cut of value c|S_j|, so a minimum cut cannot sever a large arc. For any set Q of source-side materials, their incident rows must lie on the source side. An optimal cut for this Q includes exactly those rows, as extras only add capacity. Its cost is therefore

    c(|S_j|-|Q|)+|Gamma(Q)|.

The minimum cut equals c|S_j| if and only if all Q subsets satisfy the expansion inequality. Thus there is an exact polynomial support-specific sufficiency check requiring only the fixed closure masks, not solving a global cardinality-constrained expansion recognition problem. For a supplied upper mask any actual smaller error support inherits the mass inequality via the larger support. One can check the actual closure sequence for J constant even if its sizes do not obey a promised m; the repeated proof of (2) remains valid when these exact local all-subset checks succeed and the same growth factor crosses two.

## 4. Verified actual fixed-base random lift family after separated switches

The measured premise (1) with a fixed linear m actually occurs on connected proper logarithmic-girth native instances. We give a separate explicit verification in the same fixed-base full independent uniform lift setting used for the independently audited expanding D=2 counterfamily, not a claim about every graph.

Use its fixed connected proper square cubic base of n0=18 actual rows/materials (two Latin copies with class-C switch), and independent uniform L-sheet matchings per actual base incidence. Let N=n0 L. For any material set of w<=delta L and row set R of size r0=floor(c0 w) with c0=7/4, the probability that all 3w incident edges land in R is at most (r0/L)^(3w): each actual matching pool sampled independently has the falling-factorial probability of placing its specified selected endpoints in the specified allowed row endpoints, bounded by (r0/L)^w_v. Multiply the three pools per material. A union bound over material and row set choices yields

    binom(n0 L,w) binom(n0 L,r0) (r0/L)^(3w)
       <= [ C (w/L)^(3-1-c0) ]^w
        = [ C (w/L)^(1/4) ]^w,

for fixed constant C, by the same binomial estimate as the original sparse-syndrome proof. Take delta>0 small and fixed so that c0 delta<1 and C delta^(1/4)<=1/2. For w<=ln L the sum tends to zero by geometric bound with C(ln L/L)^(1/4), and for w>ln L to delta L it is bounded by the tail of sum 2^-w. Therefore with probability tending to one, the initial graph has

    |Gamma_initial(S)| > (7/4)|S| for all nonempty |S|<=delta L.

This follows directly by excluding a small row neighborhood of floor((7/4)|S|); no assumed parity syndrome statement is used and no tuning of a raw sample.

Independently (by simultaneous high-probability events and a union bound) the earlier analytic construction provides the separated short-cycle property, few cycles, choice of same-pool far donor edges, and optional final single cross-type class-A switch. Its fully proved pairwise switch-cluster endpoint separation is greater than 4G in the FINAL graph, with G=floor(.01 log_2 L) tending to infinity; the final incidence girth is at least G. The previous proof explicitly bounds fresh matching collisions, short-cycle count, disjoint donor availability, and new-cycle cases. We use these established graph facts and now check that the material neighborhood expansion is preserved, not just edge expansion or parity syndrome weight. For this coexistence with the preceding expanding D=2 family, one may also intersect its independently proved initial spectral expansion and robust entropy exclusion events, all with probability tending to one. No full GF(2) rank assertion required.

For any material support S with |S|<=delta L, divide into connected components C of final selected materials joined when sharing a final row. Their touched *final* row sets are disjoint by construction. For each such C of size w, its connected incidence subgraph of selected materials and all touched rows has at most 4w vertices (three incidences per selected material). Let q be the number of switch clusters meeting those selected coordinates, or upper bound by clusters touching the connected incidence subgraph. Each switch can remove at most two initial touched rows from the final neighborhood of C, and can make a difference only if a switched material lies in C; a cluster not touching the selected support cannot change any of its incidences. Thus

    |Gamma_final(C)| >= |Gamma_initial(C)|-2q
                     > (7/4)w-2q.

If q>=2, representatives of the touching clusters in the connected incidence subgraph have final pairwise distances greater than 4G. The initial 2G steps of a simple path from each to another representative inside that subgraph yield disjoint sets of 2G+1 vertices. Hence q(2G+1)<=4w, and 2q<=8w/(2G+1)<=4w/G. For G>=32 this is at most w/8. If q=0 no loss. If q=1 and w>=16, the loss at most 2 is likewise at most w/8. Finally if w<16, for sufficiently large G>64 the connected touched subgraph has fewer vertices than the girth and is a tree. Exactly all 3w selected-material incident edges are present: if r is its touched row count, 3w=w+r-1, so r=2w+1. Thus in all cases

    |Gamma_final(C)| >= (13/8) w.

Summing over selected support components (their final row sets disjoint) gives (1) in the final actual graph with c=13/8 and m=floor(delta L). In particular the loss bound accounts for the genuine touched rows, not just a parity count. The final extra A cross-switch was included as one separated cluster in the earlier proof, so nothing changes in this argument.

For this c, lambda=(2c-3)/3=1/12. Take J=12 since (13/12)^12>1+12*(1/12)=2 by the binomial expansion with positive higher terms. Therefore all actual adversarial support sizes

    |B| <= floor(m/7^11)

meet the strict nullspace bound. Since N=18L and m=floor(delta L), this is asymptotically a fixed positive fraction delta/(18*7^11) of all actual materials (or any strictly smaller fixed fraction for all large L to avoid floors). The corresponding exact affine regression handles arbitrary corruption magnitudes, not merely independent noise. This construction can simultaneously be taken expanding in the full incidence graph, logarithmic girth, and YES with the D=2 Hamming-far reference and exactly three true targets from the preceding analytic proof. These statements are consistent: that legal reference is distance N/3, far beyond the small certified corruption radius. It illustrates the distinction between uniform sparse-error correction and acquiring a nearby seed from tiny syndrome.

This proof establishes genuine analytic existence under the initial random lift and deterministic separated repairs; it is not a report of an actual sampled raw large inventory or of efficiently checking the global size-constrained expansion property on arbitrary input.

## 5. Additional deterministic mixed erasure + unknown error bound from coordinate caps

For arbitrary actual native matrices, the earlier l1 tree/coordinate-cap theorem gave uniform bounds |h_i|<=c_i||h||_1 for all real homogeneous h. Here c_i may be computed from N exact LPs c_i=1/min{||h||_1:Ah=0,h_i=1}, with c_i=0 when infeasible, or conservatively c_i=1/L_g from logarithmic-girth tree growth L_g=3*2^floor((g-1)/4)-2. This gives a more general weighted error-erasure condition without any new expansion premise.

Let E be a known erasure mask, and S an unknown corrupted-observed support disjoint from E. The correctly observed mass minus corrupted observed mass for any nonzero h is exactly

    ||h_{(E union S)^c}||_1-||h_S||_1
       = ||h||_1-||h_E||_1-2||h_S||_1.

If sum_{i in E} c_i + 2 sum_{i in S} c_i < 1, this quantity is strictly positive. Therefore observed-only l1 regression uniquely recovers any true affine point, even when the erasure mask and error support union do not fit the stricter uniform minority bound. For unknown S of cardinality at most s, use the sum of the s largest c_i outside the known E; the mask-dependent bound is computable by sorting. With the uniform tree cap the explicit sufficient condition is |E|+2|S|<L_g. A known true error support is not needed to run the decoder. These are deterministic adversarial bounds, distinct from the earlier independent mixed 5 percent errors / 20 percent erasures theorem.

Strictness of the measured weighted inequality really matters. On the fixed nine-material Latin base with materials indexed A_0,A_1,A_2,B_0,B_1,B_2,C_0,C_1,C_2, the true affine space is constant a,b,c on these classes with a+b+c=1, as proved earlier. Its homogeneous coordinate LP values are all M_i=6: fixing any class coefficient at 1 forces the other two to sum to -1, giving 3(|a|+|b|+|c|)>=6, attainable. Thus c_i=1/6. Take the true target selecting all A. Erase A_0,B_0; flip the observed A_1 bit to zero and B_1 bit to one; all other observed bits unchanged. Then |E|=2, |S|=2 and sum_E c+2 sum_S c=1 exactly. The distinct true A and B words each have observed mismatch count 2. Indeed the affine observed-only l1 objective is

    |a|+|a-1|+|b-1|+|b|+3|c| >= 2,

and each attains equality. So the optimizer is not unique, and recovery of the original target cannot be guaranteed by the strict-inequality proof at the equality boundary. This is an analytic finite control of the measured per-coordinate condition, not a high-girth sharpness claim for the conservative uniform tree radius. Credit root for identifying the finite mixed control and weighted cap extension.

## 6. Provenance and boundary

Conventional expander-based compressed-sensing recovery and LDPC local-optimality are adjacent standard principles; the l1 nullspace recovery implication is not new in general. The present exact native proof is the simple layer-cake weighted mass growth from above-half-degree material neighborhood expansion, iterating a fixed number of actual cooccurrence closure steps, with explicit adversarial radius, support-specific mincut and actual separated-switch high-girth control. Earlier C3/NAV initial lift counting and switch separation are credited and independently proved; the stronger neighborhood expansion statement here has its own union and touched-row proof. C7's prior matching expander source repair is a different structural backend.

There is no claim that arbitrary actual edge expanders automatically satisfy (1) at linear scale, or that one can certify (1) for all globally size-bounded sets in polynomial time. Nor does arbitrary D-small legal data imply this Hamming/erasure support condition. The exact measured decoder improves the conditional recovery phase, not a generic target acquisition, NP⊆BPP or quasipolynomial proof.
