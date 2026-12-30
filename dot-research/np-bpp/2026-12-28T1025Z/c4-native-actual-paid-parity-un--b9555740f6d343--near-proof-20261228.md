# Polynomial bicriteria unknown-anchor acquisition via exact pair-collision physical mass and rank-density SFM

2026-12-28 C4. Stronger addendum to actual paid parity anchor / outside-odd selected-pair 2SAT legal-near proof (15,614B). Prior §4 gave exact (not bicriteria) paid-tail acquisition for arbitrary unknown anchors and unknown rank-k spans in N^{O(k)} by enumerating actual pair-difference generators. This adds polynomial-time bicriteria acquisition with no supplied anchors, via a collision-mass identity. Credit standard prior rank-density SFM and actual physical trim; no new generic submodular optimization theorem. The output remains conditional on a measured weighted comparator, not all-input. No new native raw run.

## 1. Actual physical weighted anchor tail and surrogate pair-collision tail

Use the same verified actual line dictionary G, ANY fixed valid selected S (S=G always possible), omitted labels O, true original pair clauses retaining actual offsets and rank1 pins. For each omitted label h, the p_h distinct actual rank2 planes C_h containing it have two selected other labels per plane. Let u_P=e_{a_P}+e_{b_P} be the selected-pair GF₂ coefficient vector for plane P. Actual physical row owner weight w_P counts every physical row with that homogeneous plane, even differing actual offset patterns. M_h=Σ_{P∈C_h}w_P>0.

Given ANY subspace U≤F₂^S of enforced parity relations, partition C_h by u_P mod U. Each coset class has physical mass m_C, normalized p_C=m_C/M_h. If choose one anchor P0 and assign omitted homogeneous value y_h=u_{P0}(y), then all planes with u_P+u_{P0}∈U are retained; others paid. Therefore optimal actual ANCHOR PAID MASS in this class is exactly

   L1_h(U)=M_h−max_C m_C = M_h(1−p_max).

Choosing a plane from a heaviest coset realizes that retained row mass. This is the actual uniform owner-tail criterion from prior proof, not the optimal realized D of a satisfying provisional assignment. All-selected planes (no omitted labels) have actual triple relation r_P=e_a+e_b+e_c and paid mass w_P if r_P∉U. Write L1(U)=sum of these exact triple paid weights plus Σ_h L1_h(U).

Now for EACH ORDERED pair (P,Q) of actual planes in a single omitted class, including P=Q, assign actual selected-pair difference vector d_{PQ}=u_P+u_Q the nonnegative RATIONAL weight w_P w_Q/M_h. This ordered convention matters: the sum of all pair weights in C_h equals exactly M_h, not half M_h. A difference belongs to U EXACTLY when its two planes are in same quotient coset. Hence its class-specific missed-collision weight is

   L2_h(U) = Σ_{P,Q : d_{PQ}∉U} w_Pw_Q/M_h
           = M_h − (1/M_h) Σ_C m_C²
           = M_h (1−Σ_C p_C²).                                               (1)

Zero differences, including every P=Q and any coincident pair forms, are in EVERY span and NEVER paid. Keep them conceptually when deriving total M_h and captured mass; omit them from the finite payable dictionary because their cost always0. Aggregate all duplicate NONZERO difference labels by adding exact rational weights, including duplicates across different omitted classes or coincidence with a triple relation label. For all-selected planes add their actual integer weight directly to the corresponding triple relation label. Define L2(U) as the total weight of this aggregated finite nonzero dictionary lying OUTSIDE U. Formula (1) and the triple terms prove this is exactly the stated pair-collision surrogate, a modular omitted-weight sum on the finite labels, despite anchors unknown.

The key inequalities are elementary and sharp in general:

   p_max² ≤ Σ_C p_C² ≤ p_max Σ_C p_C = p_max.

Consequently

    L1_h(U) ≤ L2_h(U) ≤ M_h(1−p_max²)
       = 2L1_h(U)−L1_h(U)²/M_h ≤ 2L1_h(U).

Summing with all-selected triple paid mass (which appears identically in both) gives

                         L1(U) ≤ L2(U) ≤ 2 L1(U).                           (2)

In particular if physical class has two coset masses M−1 and1, its true best-anchor paid weight1 and pair surrogate2(M−1)/M approach the factor2; this is a finite algebra illustration, not a new native stock. Interpretation: pair-weighted missed mass is exactly expected paid mass of an anchor sampled proportional to actual plane owner weights; taking a heaviest coset can only improve it. No assumption of random physical targets or stochastic decoding.

## 2. Exact polynomial bicriteria rank-density acquisition

Suppose there exists an arbitrary unknown span U* of rank≤k with some anchors giving actual unretained plane mass≤η. Best-anchor L1(U*)≤η. Equation (2) gives L2(U*)≤2η, no hidden anchors needed. The pair label dictionary has O(p²+p) entries before aggregation for p distinct physical plane types, actual vectors support≤4 in selected label coordinates. Weights w_Pw_Q/M_h have denominators ≤N, all numerator/multiplication and sum bit complexity polynomial in actual inventory size (aggregated rational denominators can grow in value but their logarithms are bounded by the polynomial number of terms times logN). All calculations exact; if needed scale to integer by product/common denominator of polynomial bit length. No floating rank/weight tests.

Work on the finite nonzero label dictionary L with aggregated positive weights c_ℓ. For subset J⊂L minimize

                   F(J)=λ rank_GF2(J)+Σ_{ℓ∉J} c_ℓ.

This is a standard integer/rational SFM instance: linear matroid rank submodular, weighted complement modular, exact Gaussian oracle and rational λ>0. Prior exact rank-density SFM theorem applies. Saturate J by every dictionary label in span J: no rank increase, cost nonincrease, giving U=span J and F=λ dimU+L2(U). A hidden arbitrary U* can be replaced by span of dictionary labels contained in it, same L2 and rank≤k, so it is a valid comparator in this finite submodular problem (no arbitrary subspace-lattice SFM invocation).

For k>0 and η>0 choose λ=η/k. Hidden comparator gives F≤λ k+2η=3η. The acquired span U then satisfies

                   dim U ≤ 3k,   L2(U) ≤ 3η.

Choose each actual anchor mechanically as a plane in its heaviest quotient coset (compute cosets via Gaussian quotient and exact integer owner sums). Actual paid mass therefore

                             L1(U) ≤ 3η.                                   (3)

This gives balanced bicriteria rank factor3 and paid mass factor3. Alternatively λ=2η/k gives rank≤2k and L1≤L2≤4η (use whichever declared tradeoff helps). More generally any rational λ gives bound dim U ≤ k+2η/λ and L1≤λk+2η. We do not claim exact optimal L1 by SFM; previous N^{O(k)} span enumeration gives exact measured rank/paid tail if desired. For k=0 directly use U=0 and compute each heaviest coset, since only rank0 comparator. For η=0, equation (2) implies all positive nonzero pair/triple labels retained by comparator; take their span and verify rank≤k, L1=0. No divide-by-zero. If comparator absent, acquired span can still be checked for actual budget, but no generic promised rank/paid mass. This method acquires unknown anchors and unknown low-rank span in POLYNOMIAL time, conditional on the arbitrary-anchor weighted comparator, not merely QP.

## 3. Actual sparse parity + all original binary clauses, physical legal near

After mechanically choosing anchors, retain each all-selected triple plane whose relation lies in U, and each omitted-class plane in the chosen heaviest coset (its u_P+u_anchor lies in U). All anchors free. The exact actual retained linear homogeneous relation bank has rank≤dim U; select a basis from actual retained triple/pair-difference rows, hence support≤4 per basis vector. Pin/enumerate at most 4 dim U provisional selected bits, enforce retained parity equations, solve all ACTUAL binary pair clauses and rank1 pins by ordinary 2SAT with the true physical offsets. All original clause rows kept. By the mother proof, backfill omitted h from its actual anchor selected-pair XOR, assign every actual material consistently by its label and offset, intentionally allow departure from full affine chart. Chosen pair clause implies actual count3 impossible in every rank2 physical row even if parity violated; rank0/1 exact. D_pre≤actual paid L1(U), and arbitrary selected removals down to W≤floor(N/3) give D_legal≤2L1(U)+Nmod3. Verify all original actual physical counts, W and D, no extra physical row owners or ghost values. For (3),

                      D_legal ≤ 6η+(N mod3),
                      solve time 2^{O(k)} poly(N).

For k=O(logN) deterministic polynomial, now with complete polynomial UNKNOWN-ANCHOR acquisition at the stated bicriteria mass; before arbitrary-anchor exact rank scan cost N^{O(k)}. For fixedgap near target need measured η/N sufficiently small to certify D below promised NO gap. The λ=2η/k alternative gives D≤8η+Nmod3 at lower rank bound.

The true target necessity logic unchanged: on a verified necessary or existence-equivalent chart any exact target satisfies all actual pair clauses, unary constraints, and ANY of these selected parity relations (all anchor identities true actual line relations). Contradiction of exact pinned 2SAT+parity solver proves chart exact target NO under that scope. Nonexistence of favorable span/mass comparator, failure to complete a structural solve, or merely a larger found legal D are UNKNOWN rather than NO. A verified actual legal D below promised fixedgap bound genuine YES even if physical word outside starting odd chart. No claim arbitrary legal minimum D or all-input low k,η. The chosen S is fixed valid dictionary, not newly optimized across all label omissions (S=G always valid; anchor compression optional). No generic universal structural comparator or NP⊆BPTIME(n^{O(log n)})/NP⊆BPP result.
