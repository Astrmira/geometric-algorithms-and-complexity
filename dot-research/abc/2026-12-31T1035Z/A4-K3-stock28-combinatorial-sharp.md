# A4: sharp incidence-only stock size 28 at the 33/14 threshold; uniform geometric stock needs 29

## Statement

For any finite unit-cost set-cover instance with N targets and at most N candidates, integer minimum K=3 and feasible fractional cost W≤14/11 (ratio 3/W≥33/14), one has **N≥28**.

This is sharp in the abstract incidence model: a cyclic instance on 28 shared labels, self-coverage included, has K=3 and W=14/11 exactly. Its asymmetric miss cycle cannot occur in Euclidean actual shared-site geometry. Moreover an actual Euclidean R³ source-cover instance at the same ratio threshold with uniform positive fractional support has **N≥29**.

No N28 nonuniform geometric instance or N29 uniform geometric instance is claimed to exist. The combinatorial N28 bound supersedes N24, N14 and uniform N20 as *full-stock size* lower bounds. The prior N14 package still has independent local cone/singleton mass, radial structure and uniform supporting-label count results. In inspected main A4 chapters G21/G23, 17-record, 17-shells, 17-segment and current frontiers, no corresponding finite stock threshold N28 was located; we do not claim general literature novelty. This first theorem is incidence-only, not uniquely geometric.

## 1. Self-weight constraint on every missed set, and N≥27

Normalize feasible weights to probability μ, positive support size at most N. Write δ=1−1/W≤δ₀=3/14. For candidate i let M_i be its actual missed target set, m_i=|M_i|. For target t let q_t=∑_{i:t∈M_i} μ_i≤δ₀. Candidate zero weights are allowed.

Since 4δ₀<1, any at most four actual demands have a common positively supported covering candidate (union bound over the omitted support mass). Hence every actual candidate misses at least five actual targets: otherwise a second candidate covers all of its misses, contradicting K=3. Also any two candidates' missed sets intersect. Therefore

 5≤∑ μ_i m_i=∑ q_t≤Nδ₀.

For each positive candidate i, counting expected overlap with its own missed set and including self-intersection exactly,

 m_i δ₀ ≥∑_{t∈M_i} q_t=∑_j μ_j |M_i∩M_j|
          ≥1+(m_i−1)μ_i.

Thus

            μ_i≤c(m_i)=(δ₀ m_i−1)/(m_i−1).                     (3)

At integer m≥5, 1/c(m)≥56−(77/2)(m−5): equality for m5 and m6; at m≥7 the right side is negative. Summing μ_i/c(m_i)≤1 over the positive support gives

 N≥∑ μ_i/c(m_i)≥56−(77/2)(∑ μ_i m_i−5)
                  ≥56−(77/2)(Nδ₀−5).
For N≤26 the last expression is at least 34, contradiction (N<24 already violated the mean misses). Hence N≥27.

## 2. N27 has only three candidate size patterns

Suppose N=27. Rescale w_i=56μ_i and Q_t=56q_t. Then ∑w_i=56, Q_t≤12, ∑m_i w_i≤324. Equation (3) becomes w_i≤C_m=12−44/(m−1), so C_5=1, C_6=16/5.

Write k for the number of positive size-five miss sets and W5 their total rescaled weight. Since other positive miss sizes≥6, 324≥5W5+6(56−W5)=336−W5, hence W5≥12,k≥12. Put E=∑_{m_i≥6}(m_i−6) w_i≤W5−12≤k−12.

For any m≥6 and 0≤w≤C_m,

                      w≤16/5+(11/35)(m−6)w.                    (4)

For m=6 just the cap; for m≥7 at w=C_m its validity follows from (C_m−16/5)/[(m−6) C_m]=11/[5(3m−14)]≤11/35. At smaller w use the affine difference, positive at both endpoints. Sum (4) over at most 27−k other positive candidates:

 56−W5≤(16/5)(27−k)+(11/35)E
 so 56−k≤(16/5)(27−k)+(11/35)(k−12), or 66k≤932.
Thus k∈{12,13,14}.

If k=14 and no size≥7 candidate, the ≥42 remaining weight exceeds 13·16/5=41.6. If such candidates exist, their total weight≤E≤2, leaving at most twelve size-six, total ≤12·16/5+2=40.4<42. Exclude k14.

If k=13 and any size≥7 candidate, total such weight≤1, leaving at most thirteen size-six, combined≤13·16/5+1=42.6<43 required. Hence all remaining positive candidates have size six and there are exactly fourteen (at least ceil(43/(16/5))). If k=12, W5=12 and E=0, all remaining positive candidates size six, total weight44, count fourteen or fifteen.

Only (k,n6)=(13,14),(12,14),(12,15) remain, where n6 counts positive size-six sets. All actual N target columns are kept regardless of candidate zero weights.

## 3. Column-slack contradiction for (13,14) and (12,14)

For target t let r_t,s_t denote the numbers of positive size-five and size-six candidates whose miss set contains t. The column load Q_t≤r_t+(16/5)s_t. Total slack S=∑(12−Q_t)= W5−12 (all positive sizes five or six).

For (13,14) the total deficit of the fourteen size-six weights from their cap total 14·16/5 is at most 9/5, since their total is ≥43. Thus s_t≥5 would give load from them alone ≥16−9/5>12, impossible. For (12,14) the total deficit is only 4/5 and s_t≤4 likewise.

Let D_t=(12−3s_t−r_t)_+ integer. If D_t>0 then s_t≤3, so
 12−Q_t≥12−r_t−(16/5)s_t=D_t−s_t/5≥(2/5)D_t.
If D_t=0 the row slack is nonnegative. Summing,
 ∑D_t≥324−3·6n6−5k.
For (13,14) this is 7, requiring S≥14/5>1, contradiction to W5≤13. For (12,14) it is 12, requiring S≥24/5>0, contradiction to W5=12. Both excluded.

## 4. Exact incidence and deficit contradiction for (12,15)

In the remaining case all twelve size-five candidates have w=1, size-six total weight44, Q_t=12 at every target (zero slack), and all 27 candidates positive. For each size-five set the self-bound is attained:
 ∑_{t∈M_i} Q_t=60=56+4w_i.
Every other positive candidate has at least one common miss, so all intersect this i in exactly one label (otherwise the left side would be larger). In particular twelve size-five sets are pairwise linear and each size-six set meets each size-five exactly once.

Consequently
       ∑r_t=60, ∑r_t²=60+2 binom(12,2)=192,
       ∑s_t=90, ∑r_t s_t=12·15=180.                            (5)

Also r_t≤5. If r_t=12, the other four labels in each of those twelve size-five sets are all different, requiring 49 targets, impossible. Otherwise choose a size-five set missing target label t in the sense t is **not in this set**. It has to meet each of the r_t sets containing t in distinct members (those sets pairwise meet only at t, excluded by the chosen set). Its size five implies r_t≤5.

Total size-six deficit from caps =15·16/5−44=4. If s_t≥6, size-six load alone≥19.2−4>12, impossible. If s_t≤2, total load≤5+6.4<12. Thus 3≤s_t≤5. Now (5) implies ∑r_t(s_t−3)=0, hence every positive r_t has s_t=3. Such r_t must be at least 3 to reach row load12 with three capped size-six candidates, so r_t∈{3,4,5} when positive.

Let a,b,c count these three positive values. Then 3a+4b+5c=60 and 9a+16b+25c=192, whence 4b+10c=12 and the unique integer solution a=16,b=3,c=0. Nineteen targets have positive r (and s3), eight have r=0. Their total s is 90−19·3=33, and r=0 requires s≥4 to reach load12. Exactly seven have s4, one s5.

A size-six candidate meets each of the twelve size-five sets once, so the r-values of its six missed targets sum to12. With r-values only 0,3,4 possible, it has one of two types:
 I: four r3 targets and two r0;
 II: all three r4 targets and three r0.
Every r4 target has exactly three size-six omissions, so there are exactly three Type II, twelve Type I candidates.

Put d_j=16/5−w_j≥0 for size-six candidates, total4. At any target the sum of its incident size-six deficits equals r_t+(16/5)s_t−12 by the exact load equality. Each r4,s3 target receives deficit8/5 from the same three Type II candidates. Thus their total deficit8/5, Type I total12/5. Each Type I misses an r3,s3 row of deficit3/5, so its individual deficit ≤3/5.

The unique r0,s5 target has total deficit4, forcing every positive deficit among those five size-six candidates. At least four Type I positive deficits are needed for their total12/5, and at least one Type II positive for its total8/5. Hence exactly five positive deficits with multiset {3/5,3/5,3/5,3/5,8/5}. But each of the seven r0,s4 rows requires deficit 4/5, no subset sum of this multiset (including any zeros). Contradiction. This proves the N≥28 theorem.

## 6. Abstract N28 sharpness, not a Euclidean example

Take both labels as Z/28Z and prescribe miss set i+T for candidate i, where T={1,2,5,16,21,23}. Its cyclic differences cover all residues, so every two miss sets intersect. The sets for candidates 0,1,2 have empty common intersection, hence K=3. Each candidate covers twenty-two labels and includes its own (0∉T); every target likewise has twenty-two covering candidates. Uniform primal and dual weights 1/22 give exactly W=28/22=14/11, ratio33/14. This is a literal abstract self-cover incidence achieving (1).

However all asymmetric miss arcs i→i+1 are present around the cycle, since 1∈T and −1=27∉T. In actual Euclidean geometry if candidate i misses j but j covers i, then
 2u_i·u_j≤||u_i||²,   2u_i·u_j>||u_j||²,
so ||u_i||>||u_j||. Asymmetric miss arcs strictly descend radius and cannot cycle. Thus this incidence cannot be realized as literal Euclidean shared-site source cover in any dimension, and is not a geometric extremal witness.

## 7. Uniform positive support in actual Euclidean R³ needs N≥29

Assume an actual Euclidean R³ instance at the threshold with uniform feasible positive support on n≤N=28. A positive weight 1/n≥1/28 exceeds c(5)=1/56 (3), so every positive candidate misses at least six. Their expected misses at most Nδ₀=6 force equality: all positive candidates miss exactly six, all target omitted loads equal δ₀. Uniformity means each actual column load 3/14 is an integer multiple of 1/n, so n is 14 or28. The first violates (3) at m6 (cap2/35<1/14), hence n=28, all actual candidates positive and uniform. Every miss row and column now has cardinality six.

Asymmetric miss arcs strictly descend physical radius as above, so form an acyclic digraph. Each vertex's asymmetric outdegree equals its asymmetric indegree, since total miss row/column degrees each six and symmetric arcs contribute equally. A finite nonempty acyclic digraph cannot have balanced in/out at each vertex (a source among its incident vertices gives a contradiction). Thus there are no asymmetric arcs: all physical pair cover relations are symmetric.

This symmetric Euclidean incidence is preserved under unit normalization of physical sites. For mutual cover cos(angle)>max(r_i/r_j,r_j/r_i)/2≥1/2; for mutual miss cos(angle)≤min(r_i/r_j,r_j/r_i)/2≤1/2. Exactly the same strict tests hold for their unit directions. Coincident directions have identical coverage rows and columns and can be merged (sum their fractional weights and identify duplicate target labels), preserving integer optimum and feasible fractional weight. The resulting actual Euclidean R³ stock has all positive support on a sphere enclosing source 0. By the earlier A4 intrinsic radial outer criterion any such K3 support has W≥3/2, contradiction to W≤14/11. Hence uniform geometric N28 impossible, N≥29. This conclusion does not apply to a generally nonuniform N28 stock.

## 8. Independent exact controls

Standalone rational/integer replay tests the caps and linear bounds for miss sizes 5–100, exact inequalities for N24–26, three candidate-size patterns at N27, the two slack contradictions, and the final unique r-positive integer degree distribution and two type patterns. It enumerates all 32 subsets of the forced five positive deficits and finds none equals 4/5.

The explicit cyclic incidence checks 378 distinct pairs (336 intersect in exactly one label, 42 in exactly two), all triple intersections (2,716 empty triples, first 0,1,2), all row and column degrees, self-coverage, uniform primal/dual cost, and all 28 strict asymmetric-cycle constraints. Uniform geometry arithmetic at N28 admits only support size n=28 before the radius-symmetry contradiction. All are exact arithmetic, not a numerical geometric embedding.

Files A4-K3-stock28-combinatorial-sharp-replay.js and -data.json. Geometric uniform exclusion uses A4-radial-outer-support-K3-equivalence.md. Earlier A4-K3-singleton-local-cone-size-bound.md and A4-K3-threshold-thirteen-sites.md retain their independent stronger local-structure constraints despite the weaker previous full-stock numerical lower bounds.
