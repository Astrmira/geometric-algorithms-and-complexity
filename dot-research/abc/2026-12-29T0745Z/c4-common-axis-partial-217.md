# Common principal-axis consistency: genuine global coupling missing from independent angular bounds

This ordinary-geometry result gives a new necessary condition for all crossing owners and an exact **partial** exclusion at 217/100=2.17 (not a new global lower bound). It is motivated by the remaining difficulty in the class-29 direction charts of the seven-point problem. The currently verified global lower bound remains 107/50=2.14.

## 1. Simultaneous ordering by one direction ratio

At the proper crossing of chords e and f with crossing parameters λ,μ in (0,1), the linear interpolant of quadratic metric Q along e has height Q(P)+λ(1−λ)Q(e), and along f has height Q(P)+μ(1−μ)Q(f). If e wins in Q1 and f wins in Q2, strictness gives

    λ(1−λ)Q1(e) < μ(1−μ)Q1(f),
    λ(1−λ)Q2(e) > μ(1−μ)Q2(f).

Division (everything positive) forces ratio Q2(e)/Q1(e) > Q2(f)/Q1(f). This is necessary for every crossing at once, with the same pair of physical metrics. The previous relaxation emphasized independent angular distortion bounds, without this shared direction-order constraint.

In geometric-mean coordinates the two endpoint forms are diagonal in the same principal axes, with reciprocal anisotropies up to scale. Hence their ratio on direction θ is a strictly monotone function of cos(2(θ−φ)), maximized at a common principal axis angle φ. With normalized chart direction x_e=θ_e/π and A=2φ/π in [0,2], write S=x_e+x_f. The cosine difference identity says that the strict ratio inequality above requires

* sin(π(S−A))>0 if x_e<x_f;
* sin(π(S−A))<0 if x_e>x_f.

In the direct atlas class 29 both projection switches determine all nine crossing-chord comparisons via transitive closure of triangle orders (no additional choices of their direction order are required). Set j from {-2,0} in the first case, and from {-1,1} in the second case. Then S−A lies strictly between j and j+1. A common strictly positive margin ξ can be chosen small enough for all direction comparisons and all these finite signed phase gaps, as in the main chart. Thus each crossing produces lower/upper bounds on the **same** A:

    L=S−j−1+ξ,     U=S−j−ξ,     L≤A≤U.

Eliminate A by the exact interval-intersection test: all L≤2, all U≥0, and L_i≤U_h for every pair of constraints. These are linear rows in the original 67 chart variables. Enumerate the two allowed j values for every crossing, adding the interval rows recursively. This is a purely geometric constraint; no additional shape parameter estimation or numerical angular realization is assumed.

## 2. Exact partial result at G=2.17

Combine the above common-axis branching with the rationally reconstructed refined chart inequalities and the valid absolute-phase endpoint cuts in `c4-four-site-phase-cell.md`. At G=217/100, the complete independent rational replay `c4-common-axis-partial-217-check.py` gave the following exact pruning of the two direct switches of atlas type 29 (type 28 is its mirror):

| Switch | Certified excluded branch nodes | Surviving terminal branches not decided | Positive integer terms |
|---|---:|---:|---:|
| 29-0-0 | 39 | 4 | 275 |
| 29-0-1 | 28 | 3 | 267 |
| Total | 67 | 7 | 542 |

Notably all common-axis possibilities for mask (0,1,0) are excluded for both switches by exact leaf combinations. The surviving seven paths are explicitly listed by the checker. They are merely not decided by this proof; neither feasibility of this linear model nor physical realizability is claimed for them. No general 2.17 exclusion follows.

The checker pins and regenerates the original atlas; it uses rational trigonometric enclosures, exact integer rows and positive combinations, and recursively reconstructs both children for each common-axis choice unless an exact infeasibility certificate terminates the node. It verifies that all supplied duals and open terminal paths were reached exactly once. Run

    python3 c4-common-axis-partial-217-check.py /path/to/pinned/repository c4-common-axis-partial-217-certificates.json

The two JSON strings are zlib/base64 exact integer certificate banks.

## 3. Next geometric constraints: common displacement formulas (derived, not a completed higher-bound certificate)

Let b=√g, k=(b−1/b)/2, gamma=(b+1/b)/2. For the same ratio-maximizing axis φ, the unaligned endpoint displacements in radians satisfy the exact identities

    Dplus−Dminus = atan(k sin(2(θ−φ))),
    Dplus+Dminus = arg(cos(2(θ−φ))+i gamma sin(2(θ−φ)))−2(θ−φ),

with continuous lifts. The first identity comes by multiplying the complex direction factors for b and the conjugate factor for 1/b, the second by multiplying the two original factors. In normalized coordinates the differences are divided by π. For q=2x−A−j in [0,1], the difference has sign (−1)^j. The sum displacement has nonnegative sign when q≤1/2, nonpositive when q≥1/2.

For an upper ratio G=2.17 and using the newly proved global lower bound g>2.14, k has nontrivial positive lower and upper bounds. Take R_lower=14628/10000<√2.14, k_lower=(R_lower−1/R_lower)/2 and an analogous rational R_upper>√2.17. Since atan(k_lower)>k_lower−k_lower³/3 and π<355/113, one checks 2 atan(k_lower)/π>23/100. For every q in [0,1],

    (23/100) min(q,1−q) ≤ |Dplus−Dminus|/π
      ≤ k_upper min(q,1−q).

The upper bound uses atan x≤x and sin(πq)≤π min(q,1−q). The lower bound uses concavity of atan(k_lower sin πq) on [0,1], and its chord segments from 0 to 1/2 to 1. Splitting at the known half of q therefore yields both lower and upper linear interval constraints on the same A, plus the signed sum-displacement row. This connects actual deformation of each chord simultaneously to the common principal axis and is potentially much stronger than unrelated derivative bounds. The analytical conditions are valid; their full use for a greater global bound remains to be certified.

All new arguments are geometric necessary conditions. The partial result and exact open-path list must not be described as an upper bound, a general lower bound of 2.17, or an impossibility theorem for the entire order type.
