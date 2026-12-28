# Actual derivative rank versus normal-class multiplicity and incidence girth; stronger graphic-cut projection bound

2026-12-28, C3. Structural lower tradeoff on nonzero phase directions in native odd charts. Exploit changed-support cubic graph and exact unchanged-material derivative table; combine guard span cardinality with Moore bound, and strengthen cardinality quadratically if observed homogeneous normals have a verified linear graphic-cut projection. This explains limits of low individual derivative rank banks independently of their acquisition. No unconditional existence of low-multiplicity highgirth graphic raw class, no solver lower or NP inclusion, no raw. Credit standard Moore bound and graphic matroid rank, C3/NAV/C7 actual parity changed-support and true native derivative formula.

## 1. Exact changed-support graph and guard counting

Actual proper square cubic positive 3-uniform incidence A (distinct material IDs per row, every material degree3). Denote actual incidence bipartite girth g_inc (length in incidence vertices/edges, even; finite as cubic). Use a verified injective affine odd phase chart, true homogeneous phase direction v≠0 corresponds to nonempty material change support S (actual IDs). Direction is in ker_GF2 A, so every affected row contains exactly TWO distinct changed materials, all other rows no changes. Make multigraph on S with one edge per affected actual row joining its two changed materials, preserve row IDs. Every material in S degree3 (each of its three row incidences affected, exactly one partner); no loops, parallel allowed only if original incidence has 4-cycle. Let R actual affected rows. Exact incidence count

       3 |S| = 2 |R|.                                          (1)

Every simple cycle of length ell in this changed multigraph (including length2 parallel pair) gives actual incidence cycle length 2ell, because changed materials on cycle and affected row IDs distinct. Thus graph girth ≥ g_inc/2. Each nonempty connected component is finite 3-regular.

Let Q original actual row polynomial span in this chart, q_r the count-three indicator. For each affected row, native exact derivative D_v q_r is the actual affine selected-bit readout g of its single UNCHANGED material; other rows derivative0. Prior exact table: with row a+b+c=1, q=ab, direction bidegree changes δa,δb, possible derivative 0,b,a,c respectively. No hidden condition on actual selected word near/exact needed; true chart parity only. Let k=rank D_v(Q) as actual affine-function span, including constants.

In FULL true native odd chart choose allones selected word as affine origin (always odd): every actual affine selected readout takes1 at zero phase, hence none identically zero. Coordinate basis change preserves nonzero function identity. More general restricted chart may have identically zero readouts; denote μ0 actual number of material IDs with that constant-zero selected readout (full chart μ0=0). Let μ be maximum multiplicity, counting actual material IDs, of any DISTINCT NONZERO affine selected readout in current chart. Every affected guard readout belongs to derivative image U rank k. Number of distinct nonzero functions in U at most 2^k−1, each occurs on at most μ actual materials. Plus μ0 possible zero guard materials (when restricted phase fixes them zero). Therefore actual possible guard ID count≤μ(2^k−1)+μ0. Every affected row has exactly one actual unchanged guard, each such ID has degree3, so by (1)

       |R|≤3(μ(2^k−1)+μ0),
       |S|≤2(μ(2^k−1)+μ0).                                   (2)

All multiplicities actual, no row-type dedup in counting physical change support. This holds for any injective affine odd chart and any nonzero direction, irrespective whether target exists, actual exact-rank lift, or other mode structure. Since U from original q, adding further derivative equations/true consequences can only increase rank of corresponding map, not create direction with smaller rank than required here.

## 2. Moore lower bound and explicit tradeoff

Take one connected component of changed-support cubic graph. Set

       r = floor((g_inc−2)/4).

Since 2r < g_inc/2 (lower girth bound), all distinct nonbacktracking paths of length up to r from any fixed root material have distinct endpoint vertices (two distinct paths colliding give closed walk with cycle length at most2r; nonbacktracking walk itself revisiting gives cycle; tree branching count). If r=0 trivial root bound. For r≥1 root has three distinct first neighbors (since girth then >2), each further nonbacktracking step has two choices by cubicity, no collisions up to radius r. Thus usual elementary Moore ball lower

       |S| ≥ M_g := 1+3(2^r−1).                               (3)

This is on actual changed-support graph, not merely original real graph degree relaxation. Combining (2)–(3) gives

       M_g ≤ 2( μ(2^k−1)+μ0 ).

In full odd chart (μ0=0) explicitly

       k ≥ log2( 1+ M_g/(2μ) )                                (4)

(and k integer ceiling). Roughly k+log2 μ≥ g_inc/4−O(1). In a restricted chart the μ0 term weakens bound; if many material bits already pinned0, cannot omit it. If k fixed small and actual class multiplicities bounded, growing logarithmic incidence girth rules out such directions. Conversely this is only a lower bound, no existence of any direction or large bank. In an exact-repeat typed lift multiplicities typically multiply by width L; do NOT infer low μ merely from girth, exact rank, or distinct base readouts.

## 3. Verified graphic-cut projection sharpens exponential guard count to quadratic

Assume additionally a VERIFIED linear map P from actual homogeneous normal span of the current affine phase chart to the standard graphic cut-normal representation on some finite simple graph Γ: each actual material normal t_i projects to a nonzero edge label e_u+e_v corresponding to ONE underlying unordered edge (anchor representation equivalent) for distinct vertices u≠v. Different actual materials may project to same edge. It is sufficient to have this special linear projection, e.g. restriction to a verified graphic cut subchart with edge-indexed readout identities; no need full phase chart itself graphic, no claim such projection always exists. Require every actual material mapped to a nonloop edge for clean formula. If some project zero, separately count those guard-capable material IDs as extra additive multiplicity; do not use formula without assumption. Define μ_G actual maximum number of MATERIAL IDs projecting to any one underlying graph edge (not just distinct original normal labels). Even if actual affine signs differ, count all such occurrences.

For nonzero v of original derivative rank k, each affected guard's affine function is in U, hence its homogeneous normal in homogeneous projection of U (rank≤k), and its graphic edge label in P of that space (rank≤k). Thus set E' of DISTINCT underlying Γ edges serving as actual guards has binary graphic edge-span rank ≤k. For arbitrary simple graph edge set of graphic rank r'≤k, let nontrivial connected component vertex sizes n_j≥2. Actual binary incidence rank Σ(n_j−1)=r' (standard connected graph cut rank, isolate irrelevant). Number of distinct edges

       |E'|≤Σ_j binom(n_j,2)
            =Σ_j binom((n_j−1)+1,2)
            ≤ binom(r'+1,2) ≤ binom(k+1,2),

since nonnegative cross terms in binomial of sum dominate. Even if overall Γ disconnected, this argument applies. If projection supplied as parallel labelled edge versions, consolidate identical underlying endpoint labels and count all their actual material copies in μ_G. No hidden assumption that all edges in small span occur, only necessary upper.

Every actual guard material maps to one of these E' and thus count ≤μ_G binom(k+1,2). Each guard owns at most three actual affected rows, by (1)

       |S| ≤ 2 μ_G binom(k+1,2) = μ_G k(k+1).

Together with Moore lower:

       μ_G k(k+1) ≥ M_g,
       k ≥ ( sqrt(1+4 M_g/μ_G) −1 )/2.                         (5)

In order notation k≥Ω(2^(g_inc/8)/sqrt(μ_G)) when rhs growing. This is much stronger than generic logarithmic rank-multiplicity tradeoff (4) for verified low-multiplicity graphic projection. In hypothetical sufficiently low-multiplicity actual log-girth family within this graphic projection scope, even k=O(log N) directions may be ruled out, so no low-derivative-rank switch banks there. WE DO NOT assert existence of such family here: direct graphic triangle inventories may have further cycle/topology constraints; exact-repeat highgirth lifts of small graph can have large μ_G=L times base multiplicity, weakening bound. There is no generic graphic projection on arbitrary native B2.

If projection permits μ_zero actual materials mapping zero (e.g. constants or projection kills certain labels), modify count conservatively |S|≤μ_G k(k+1)+2μ_zero by counting their three incidence capacity; then use same Moore lower only if resulting inequality useful. Full clean bound requires zero-free projection. 

This is an actual structural obstruction to measured derivative-rank compression, not hardness, no assertion that no high-rank direction or alternative affine/nonlinear retraction works. No NP/QP/BPP claim or actual sampled lift.
