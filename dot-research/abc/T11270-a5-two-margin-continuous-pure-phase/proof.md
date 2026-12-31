# A continuous two-margin pure-row phase with strict A5 gain at every integer level

The previously strongest known physical nonuniform examples at μ=8/5 use three nearby margin types. This supplement proves a whole natural TWO-type family with strict nonuniform gain, realized by true local row/column fragments and satisfying the stronger spectral condition for ALL integer translations. Thus three distinct margins are not necessary to beat the historical uniform Euclidean formula. We do not claim this two-phase family's value optimal even among two-margin patterns, and the stronger known three-margin energy remains larger.

Fix any integer q≥1 and

    μ=q+3/5,  x∈[1/38,1/30],
    π_A=π_B=1/2,
    m_A=q+3/5−x,  m_B=q+3/5+x.

Define

    N(x)=4−115x+25x²,
    D(x)=40−100x−1000x²,
    u(x)=N(x)/D(x).

Here D(x) is only a temporary denominator polynomial, not the geometric transport invariant D(μ). We use a notation distinction by displaying its argument x.

**Theorem.** For every such x there is a genuine finite singleton dominant-fair limiting energy

    e(q,x)=q+37/125+
        x(8/5+24x−1480x²−1300x³)/(40−100x−1000x²)
        > E(q+3/5)=q+37/125.

For rational x it has an explicit finite fragment certificate with rational data, every real table containing q actual pure rows per column. For real x take rational limits of this continuous energy formula, yielding the same lower bound on the exact invariant D(μ). Consequently the true normalized unrestricted geometry cost is bounded above by μ/e(q,x) for every integer saving sequence of this ratio, fixed h≥1. At x=1/38, the exact strict gap is 81139/95592800≈0.0008488 and e(1,1/38)=619847039/477964000.

## 1. Exact seven column / seven residual row pattern construction

Write little residual masses

    a=3/5, b=2/5, c=1/5,
    r_A=a−x, r_B=a+x,
    L=b+x, A=c−2x, B=c,
    L_B=b−x, C=c+2x.

Use two margin types A,B. Every column has q pure unit entries equal 1 (contributing q energy), followed by one of the following ordered or unordered positive residual fragment lists. Frequencies are PER TOTAL T COLUMNS, not conditional probabilities within type.

    Type A:
      [r_A]               2/5−u
      [L,A]               1/10
      [L,A−x,x]            u

    Type B:
      [r_B]               1/5+u
      [L,B]               1/5−u
      [L,B−x,x]           1/10−u
      [L_B,C]              u

Every A residual column mass is r_A, every B residual mass r_B, because L+A=r_A, L+B=r_B, L_B+C=r_B. Exact type column counts both 1/2.

The pure rows are [A:1] with frequency q/2 and [B:1] with frequency q/2. The seven residual row patterns (entries labeled by their column type) are:

    [A:r_A, B:L]                      3/10−2u
    [A:L, A:r_A]                      1/10+u
    [B:B−x, B:B, B:r_B]               1/10−u
    [B:L_B, B:r_B]                     u
    [A:A−x, B:C, B:r_B]                u
    [A:x, A:A, B:B, B:r_B]             u
    [A:A, B:x, B:B, B:r_B]            1/10−u

Every row sums exactly one, all fragments positive on the indicated interval, and total residual row frequency 3/5. For clarity, A and B as scalar fragment names in these lists equal c−2x and c respectively; the displayed A:/B: prefix is the separate type label.

Slot equality holds symbolically for each (type,fragment value) (even if coincident values at some x merge categories). For A: r_A count 2/5−u equals first two row weights; L count1/10+u equals second; scalar A count1/10 equals last two; A−x and x both count u from their respective fifth/sixth row. For B: r_B count1/5+u equals total of last five relevant row weights; L count3/10−2u equals first row; scalar B count1/5−u equals third,sixth,seventh; B−x and x count1/10−u in third/seventh; L_B and C both count u in fourth/fifth. Pure slots match by type as well.

The frequencies are all nonnegative. On x∈[1/38,1/30], N is positive decreasing with upper <1, D>35, so 0<u<1/35<1/10. The stronger weights 3/10−2u also positive. Thus this is a true finite fragment-pattern vector, not signed moments. For rational x all entries and frequencies rational; choose any common value grid denominator and use the proved exact colored-slot matching to obtain actual nonnegative row-one tables at arbitrarily large counts (multiply all frequencies by suitable common T and eliminate repeated cells). Labeling types and symmetrizing yields genuine same-fixed-margin banks.

## 2. Exact fair diagonal energy

The A residual pattern square energies are

    r_A² = 9/25 −(6/5)x+x²,
    L²+A² = 1/5+5x²,
    L²+(A−x)²+x² = 1/5−(2/5)x+11x².

The B residual energies are

    r_B² = 9/25+(6/5)x+x²,
    L²+B² = 1/5+(4/5)x+x²,
    L²+(B−x)²+x² = 1/5+(2/5)x+3x²,
    L_B²+C² =1/5+5x².

Their residual energy sums PER TOTAL T columns are

    R_A = 41/250 −(12/25)x+(9/10)x²
              +u[−4/25+(4/5)x+10x²],
    R_B = 33/250 +(11/25)x+(7/10)x²
              +u[4/25+2x²].

Equality R_A=R_B is exactly

    u(40−100x−1000x²) = 4−115x+25x²,

by multiplying both sides by 125. Thus the prescribed u makes all type-averaged raw energies exactly fair, with common e=q+2R_A (type proportion1/2). Direct substitution gives

    e−[q+37/125] = x(8/5+24x−1480x²−1300x³)/D(x).

To see positivity uniformly on the interval, its bracket is at least

    8/5 + 24/38 − 1480/30² − 1300/30³ >0

by monotonic bounds on the separate terms (exact rational inequality). The denominator D>0. Uniform Euclidean residual energy at a=3/5 is 37/125, by its exact recursion. Thus strict improvement holds for the entire interval, not just one isolated rational grid.

## 3. Exact spectral domination for ALL integer q

For two types with counts 1/2 each, the type PSD difference is a single Laplacian contrast. It is nonnegative iff raw cross overlap per T satisfies

    B_AB ≥ (1/4)(m_A m_B/μ−e).

Here m_A m_B/μ=μ−x²/μ; consequently it SUFFICES for ALL q≥1 to show the stronger, q-independent inequality

    B_AB ≥ (1/4)(3/5−(e−q)).

This is exactly the infinite-integer-translation cap: it leaves margin-deviation rank-one slack for every q.

By the seven residual rows, pure rows contribute zero cross. The exact overlapping row products in cross-containing cases give

    B_AB = 11/125 −(3/50)x−(7/10)x²
           +u[−8/25−(8/5)x−4x²].

Subtract the stronger threshold using e−q=2R_A:

    G(x)=B_AB−(3/5−2R_A)/4
         =1/50−(3/10)x−x²/4−u[2/5+(6/5)x−x²].

We show G>0 on the entire interval, so spectral admissibility is strict even in the q→∞ translation limit.

Since N>0,N<1,D∈(35,40], D' negative with |D'|<167, and N'<−113,

    u'=(N'D−ND')/D² < (−113·35+167)/40² <−2.

All bounds hold for x∈[1/38,1/30]. Thus, using 0<u<1/35 and 2/5+(6/5)x−x²≥2/5,

    G' = −3/10−x/2−u'[2/5+(6/5)x−x²]−u[6/5−2x]
        > −3/10−1/60+4/5−(1/35)(6/5) >0.

At the lower endpoint x=1/38, exact substitution gives

    u=1431/52960,
    G=110663/382371200>0,
    e(1,1/38)=619847039/477964000,
    e−[q+37/125]=81139/95592800.

Therefore G is strictly positive throughout. This explicitly proves type PSD domination for every integer q, not just a sampled finite level. The exact geometry follows from the proved dominated-fair physical construction and unrestricted value theorem. At real x, rational members of the interval approach x and the energy lower is continuous, so the same bound on D(μ) is valid.

This is a genuine two-phase continuous competitor satisfying the proposed pure integer architecture, and it is robust to all integer levels. The best previously known three-margin certificate remains strictly larger at a=3/5 (its additive gap is approximately 0.00160478), hence this does not prove or refute the bolder claim about at most three margin phases. No optimality of the present one-parameter seven-pattern family among all candidates is asserted.