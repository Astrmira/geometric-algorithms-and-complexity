# Global approximate Minkowski width across the inner affine slope phase

This extends the near-3 sharp approximate-width theorem to every inner affine slope, and gives a genuine singularity at the one-fixed-axis law. By swapping axes and reflecting the parameter it is enough to consider 0≤λ<3. Let a=λ−1∈[−1,2), E=3−λ=2−a∈(0,3]. As before W(L,λ,δ) denotes the least number of Minkowski chains covering inscribed convex approximants V_s with (1−δ)K_s⊆V_s⊆K_s across parameter interval length L, possibly infinite.

**Small-clearance uniform theorem.** There is an absolute constant c_*>0 such that whenever 0<δ≤c_* E²,
    W(L,λ,δ) ≍ 1+(E²/δ) min{L, (1/(λ−1)) log(2+E²/δ)}    if 1<λ<3,
    W(L,λ,δ) ≍ 1+L/δ                                      if 0≤λ≤1.
In the first row the width saturates even on the full line, but its saturation scale diverges as λ↓1. In the second row the width is infinite on any unbounded interval.

**Fixed-clearance phase at λ=1.** Let δ_*=1−1/sqrt(2). For λ=1 the full-line width is one if δ≥δ_* and infinite if δ<δ_*. For λ≥1, δ≥δ_* always allows a one-chain replacement. For every fixed δ<δ_*, as λ approaches one from above,
    W(L,λ,δ) = Θ_δ(1+min(L,1/(λ−1))).
At λ<1 the full-line width is infinite for *every* δ<1, including δ≥δ_*. These are shape-approximation results, not a lower bound for the strong net cardinality.

## A sharper exact pair inequality without curvature-derivative blowup

Normalize the earlier ellipse to the unit disk K and the later to axes A=e^(a t), B=e^((a+2)t), where t>0. Put r=1−δ. Any increasing approximant comparison requires r L_t⊆K+(L_t⊖rK), by the previous proof. If A<r, the erosion is empty and increasing comparison is already impossible. Otherwise, once Br>A² and rB>1, compare long-tip supports as before, but square directly. Increasing comparison requires
    (r−1/B)² ≤ (1−A²/B²)(1−r²/A²).
Define the difference
    F_r=(r−1/B)²−(1−A²/B²)(1−r²/A²).
It has exact identities
    F_1=(1/A−A/B)²=A^(-2)(1−e^(−Et))²,
    dF_r/dr=2r(1+A^(-2)−B^(-2))−2/B.
Thus an exact rational sign F_r>0 proves pair impossibility. Reverse comparison is separately impossible when rB>1 by widths. Unlike an estimate on Y_r derivative, this squared inequality remains quantitatively useful as a→0 and even when A<1.

For t≤1, because −1≤a<2 and E≤3,
    F_1≥ E² t²/(16 e⁴).
Indeed A^(-2)≥e^(-4), and 1−e^(−Et)≥Et/4 on [0,3]. Also the derivative at any r≤1 is at most
    2[(1−1/B)+(A^(-2)−B^(-2))]
      ≤ 2(4t+4e²t) < 80t.
This uses A≤B and A^(-2)−B^(-2)=e^(−2at)(1−e^(−4t)). Therefore F_r≥F_1−80δt. Choose t0=2^20 δ/E², assuming δ/E²≤2^(-30) so t0<1. For all t≥t0 up to one, F_r>0. Also such t guarantee rB>1 and Br>A² because B=e^((λ+1)t), B/A²=e^(Et), E≤3 and −log r≤2δ. These comparisons hold in all the longer-distance regimes too.

For t≥1 and a≥0, the derivative bound is at most four, while F_1≥(E²/16)e^(−2at). If a>0, take
    T=(1/(2a)) log(E²/(128δ)).
Then T>1, and F_r≥8δ−4δ>0 on [1,T]. If a=0 the same argument holds for every t≥1, since E²/16≫δ. If a<0 and A≥r, the derivative bound is at most ten since A^(-2)≤r^(-2)≤4, while F_1≥E²/16 because A≤1. Again F_r>0 on all t≥1 under the same small-clearance hypothesis. If A<r it was already impossible. This establishes the forbidden interval [t0,T] when a>0 and [t0,∞) when a≤0. Equally spaced finite stocks with step t0 in the relevant interval have pairwise incomparable approximants in every possible choice, proving the two uniform lower orders.

## Upper constructions across the phases

For 1<λ<3 the exact local differential cap minorant exists with relative loss α_λ≤E², as shown earlier; over a block of length ell=δ/(16E²), its additional relative loss is at most δ/4. For the erosion reset, when t≥1 the exact maximum opening defect satisfies
    d(t)≤2E² e^(−a t).
To see this uniformly, if a≥1 use d≤2 E² t²e^(−2at) and t²e^(−at)≤1. If 0<a≤1 then E≥1 and use d≤2e^(−2at) from the exact formula. The previous-block support error contribution is at most δe^(−at). Choose
    G=max(2,(1/a) log(32E²/δ)).
Then every erosion jump t≥G resets a δ-relative prior error to less than δ/2, and the local block consumes at most δ/4. Cyclic block coloring with 1+ceil(G/ell) colors gives the asserted bound; if L is smaller, one color per block suffices. The same convergence from the negative infinite end is valid since both axes vanish there for a>0.

For 0≤λ≤1 simply use a constant ellipse on each parameter block of length ell=δ/4, its two semiaxes the respective minimum of the original semiaxes on the block. The ratios of each minimum to the corresponding original axis throughout its block are at least e^(−2ell)>1−δ; this ellipse is inscribed and contains the required shrink of each original ellipse. One constant-shape chain per block gives O(1+L/δ), matching the small-clearance lower above.

## Exact phase at δ_*=1−1/sqrt(2)

For λ≥1 both original semiaxes are nondecreasing. Replace each ellipse by its inscribed centered rectangle having half-axes a_s/sqrt(2), b_s/sqrt(2). Each rectangle contains the centered (1/sqrt(2))-shrink of its original ellipse. Rectangles in this profile are a Minkowski chain because axis lengths add componentwise. Hence δ≥δ_* gives W=1 in the whole λ≥1 region.

At λ=1, A=1 and B=e^(2t), so for any fixed r>1/sqrt(2),
    F_r=2r²−1−2r/B+(2−r²)/B² → 2r²−1>0
as t→∞. At all sufficiently large separations also Br>A² and rB>1. Hence every arbitrarily long stock spaced at that fixed distance is an antichain in any inscribed approximation with δ<δ_*. This proves exact infinite-width/one-chain transition. For finite interval L it also yields Θ_δ(1+L) at fixed δ<δ_* (use the constant block upper bound).

For λ<1 and any δ<1, A=e^((λ−1)t)→0 while B=e^((λ+1)t)→∞. At all sufficiently large separations A<r and rB>1, ruling out both comparison directions, so W=∞ on any unbounded interval for every such δ. No rectangle or other repair can prevent this opposite-axis width obstruction.

For a>0 small and δ<δ_* fixed, let r=1−δ>1/sqrt(2). Choose A0>1 sufficiently close to one so θ=r²−1+r²/A0²>0. For any t with A≤A0, the exact formula gives
    F_r=r²−1+r²/A²−2r/B+(1+A²−r²)/B² ≥ θ−2r/B.
Choose T0≥1 depending only on δ so B=e^((a+2)t) is sufficiently large for F_r>0, Br>A² and rB>1 for all t≥T0 and A≤A0. Then forbidden distances include [T0, log(A0)/a] for a sufficiently small. A finite stock with spacing T0 gives Ω_δ(1+min(L,1/a)) width (bounded shorter intervals by baseline). The same erosion-reset upper bound applies at fixed δ for a small, with ell a positive constant depending on δ and G=O_δ(1/a), giving matching upper scaling. This proves the divergence as λ↓1 from above for every fixed margin below the exact threshold.

As before, the best-width statement concerns a restricted robust-transfer strategy; no claim is made that actual strong net sizes must diverge with these width parameters. The upper transfer to robust strong nets follows from the finite-width theorem.

## Exact rational control

The standard-library Fraction script checks actual affine stocks at λ=3/2,5/4,9/8,1,2/3,5/6,0. All pair separations use rational normalized axes and test the exact squared obstruction or empty erosion plus reverse width; λ>1 large jumps independently verify exact opening loss and support ratio. At λ=1, four rational retained scales 3/4,5/7,7/10,2/3 on either side of 1/sqrt(2) give the predicted far-gap sign at B=10^6. No unverified numeric tolerance.
