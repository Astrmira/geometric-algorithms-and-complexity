# A4: sharp left endpoint also for every even integer hyperbolic-circle plateau

## Exact conclusion

The preceding A4-fixed-hyperbolic-circle-even theorem establishes that for even integer R≥4,
    G_circle(r)=1+1/R, attained, when R−1/R≤r<R,
using the real fixed-radius shared-site strict hyperbolic circle model. It rules out the only arithmetic competitor at the left endpoint, the reduced price
    q=R+2, m=R²+R−1, W=m/q.
Its proof of the plateau on the interval is complete, but the left endpoint was not yet known sharp for even R.

Here we construct exactly that even-denominator price on 2m distinct actual sites for every r in a sufficiently small interval immediately to the LEFT of R−1/R. Specifically choose
    0<δ<1/(100R²), ζ=(1+δ)/R, r=R−ζ.
Then the new stock has W=m/q, K=ceil(W)=R and
    K/W = R(R+2)/(R²+R−1) > 1+1/R.
Every actual incidence is strict. Thus the plateau directly to the left of even R has true sharp lower endpoint R−1/R (included). Together with the preceding odd-R result, the sharp left plateaux for all integer R≥4 are
    [R−1/R, R)       for R even,
    [R−1/(R+1), R)   for R odd.
At r=R the same gap is an unattained supremum. No claim is made about disjoint remote intervals, the exact curve away from these established intervals and the previous r=k+1/j sequence, or the unrestricted plane. This is also a physical attainability-approach result for a specific coprime even-q span's strengthened modular endpoint, not a proof that all coprime even-q endpoints are sharp.

## 1. Parameters and actual angular geometry

Let b=q−1=R+1, h=q/2=R/2+1, m=Rb−1. Then gcd(m,q)=1 (m≡1 mod q), bR=m+1, and gcd(m,b)=1. The following integers are useful:
    H=hR, L=m−H=R²/2−1, H−L=b.
The normalized angular circle has circumference C=2r and open strict incidence half-width 1. As in previous packets, θ corresponds to the physical hyperboloid point
    (c,sqrt(c²−1) cos(πθ/r),sqrt(c²−1) sin(πθ/r)),
where c=cos(π/r)/(1−cos(π/r))>1. This fixes the actual radius while we choose labels.

Index the m primal labels by i∈Z/m; define a separate b-step coordinate j=R i mod m. Since bR≡1 mod m, one b-step in i adds one in j; one h-step in i adds H in j. The small parameter δ is as above. Define
    s = 4δ/(4L+1),       δ=(L+1/4)s,
    S = 2(bζ−1),        M=S−m s,
    σ_j=s+M·1_{j=0}.
All are positive. Indeed m=2L+b≤3L for R≥4, hence ms<3δ and
    1/R < 2/R−3δ ≤ M ≤ 2/R+3δ.
In all estimates below s<δ<1/(100R²) gives large strict margins whenever M/2 is compared to a constant multiple of s.

Assign the successive primal normalized angular gaps, as measured from i to i+1, by their b-coordinate j:
    G_j=2ζ−sum_{l=0}^{R−1} σ_{j+l}.
The sum is on periodic integer indices mod m. These gaps have exactly two values:
    G_j=s/2                    if j∈{−R+1,...,0} mod m,
    G_j=M+s/2                  otherwise.
To verify this, an R-window either contains zero once or not. In the containing case, the gap is 2ζ−Rs−M=2ζ−S+(m−R)s. Since 2ζ−S=−2δ, m−R=2L+1, this equals s/2. Both values are strictly positive. Their total is
    m·2ζ−R S = 2(R−ζ)=2r,
where Rb=m+1 was used. Therefore there are m distinct real points U_i, with periodic lifts θ_i satisfying θ_{i+m}=θ_i+2r and θ_{i+1}−θ_i=G_{Ri mod m}.

## 2. Exact primal support's angular advances

For any a positive consecutive steps in physical i, the R-window contributions of its gaps concatenate into one interval of length aR in b-coordinate, because i→i+1 sends j→j+R. Thus
    θ_{i+a}−θ_i=2aζ−sum_{l=0}^{aR−1}σ_{j+l}.
For a=b, the interval has length bR=m+1, so the sum is S+σ_j, and the advance is 2−σ_j.

For a=h, its b-coordinate window has length H<m. The advance is short precisely when that window contains zero; more explicitly:
    θ_{i+h}−θ_i = 1−s/4                if j=0 or j≥m−H+1,
                  1−s/4+M             otherwise.
Here and below j starts are taken in 0,...,m−1. The short value follows from qζ−S+Ls=2−Rζ+Ls=1−δ+Ls=1−s/4. There are exactly H short starts, and L long starts. The adjacent h-windows starting at j and j+H cover the entire index circle (2H>m), so they cannot both exclude zero. Therefore no two successive h-step edges along the h-cycle are long. Equivalently, for every U target at least one of the two h-th neighbors is strictly within angular half-width 1.

For a=h−1, aR=L+1<m; the maximum advance, when the window excludes zero, is
    Rζ−(L+1)s=1−3s/4 <1.
For a=h+1, aR=H+R<m (R≥4); the minimum advance, from a window containing zero, equals
    (R+4)ζ−S+(L−R)s = 2−(R−2)ζ+(L−R)s ≥1+2/R−δ >1.
In the inequality we used L−R≥0. Thus every U row sees at least q=2h U sites, including self; all U-U pair comparisons are strict. For the lower-distance count in either direction use h−1 guaranteed neighbors and at least one h-th neighbor. Because 2r>6, the two length-one side arcs are disjoint. There is no issue with wraparound: the advance formulas use periodic lifts.

## 3. Physical dual labels, and why every mixed row is exact

For the primal label with b-coordinate j, set the true angular center of dual label V_i to
    φ_i=θ_i+1−λ_j   (mod 2r), with
    λ_0=(M+s)/2,
    λ_j=2s/3       for j∈{−R,...,−1},
    λ_j=s/3        otherwise.
For every j,
    0<λ_j<σ_j,    λ_j<G_{j−R},    σ_j−λ_j<G_{j+1}.
Here j−R and j+1 are the b-coordinates of the immediately preceding primal gap and the gap following the last included label i+b. These inequalities can be checked by disjoint ranges:
* At j=0, both adjacent gaps are large (their starts are −R and 1, not in [−R+1,0]), and λ_j=σ_j/2<(M+s/2) by M/2.
* At j∈[−R,−1], only the following gap is small, so σ_j−λ_j=s/3<s/2. The preceding gap is large.
* At j∈[1,R], only the preceding gap is small, so λ_j=s/3<s/2.
* All other nonzero starts have both adjacent gaps large, so the baseline choices satisfy both bounds.
The ranges do not overlap because 2R<m for R≥4.

The lower endpoint of V_i's open unit-half-width interval is θ_i−λ_j and the upper endpoint θ_i+2−λ_j. The first desired primal label is θ_i; the last θ_{i+b}=θ_i+2−σ_j; both strictly lie inside because 0<λ_j<σ_j. The preceding primal gap exceeds λ_j and the following gap exceeds σ_j−λ_j, so both immediately excluded labels are strictly outside. Therefore each V_i sees exactly the q actual consecutive U labels i,...,i+b, with all mixed comparisons strict. Symmetry then gives exactly q V incidences at every U column.

Also V_i is strictly inside the unique U gap between U_{i+h−1} and U_{i+h}, so no same-position labels have been introduced. For j≠0, the shift 1−λ_j is strictly between the largest h−1 advance 1−3s/4 and smallest h advance 1−s/4. For j=0, the h−1 advance is 1−3s/4−M and h is 1−s/4. The heavy shift 1−(M+s)/2 is again strictly between them. Hence all V_i distinct from U and one V_i per distinct gap, with the same cyclic label order.

## 4. Dual row capacity, and the full even-parity obstruction overcome from below

For a-step advances between V labels, the corresponding U advance receives the correction λ_j−λ_{j+aR}. We need V rows to see at most q V labels, not at least q. In the primal list, both consecutive h-advances are short precisely when their b-coordinate start j is in [−R,0] modulo m. To see this, the short starts form {0}∪[m−H+1,m−1]={0}∪[L+1,m−1]. The h shift is H≡−L mod m. The intersection with its shift consists of j=0 and j∈[2L+1,m−1], the latter being exactly [−R,−1] because m=2L+R+1.

We make all these possible double-short first advances long in V:
* For j∈[−R,−1], λ_j=2s/3 and j+H is a positive ordinary start in [H−R,H−1], with λ_{j+H}=s/3. Hence the initially short length 1−s/4 becomes 1−s/4+s/3=1+s/12>1.
* For j=0 the huge λ_0 and ordinary λ_H also raise the initially short length strictly above one.
All initially long U h-advances remain long. Away from heavy λ, their length is 1−s/4+M with correction at least −s/3. The only originally long advance ending at the heavy λ start is at j=−H, whose corrected value is at least 1−s/4+M−(M+s)/2>1. Thus if two successive V h-advances were both short, the corresponding U advances would both be short, but their first was just flipped. Contradiction. All these h comparisons are strict: an ordinary short edge has correction in {−s/3,0,s/3}, none gives equality, and the heavy and long bounds are strict.

For V h+1 advances, the U minimum in §2 is at least 1+2/R−δ. The most negative possible correction has magnitude at most λ_0 <1/R+2δ, because M≤2/R+3δ and s<δ. Therefore all V h+1 advances are strictly greater than 1+1/R−3δ>1. All V h−1 advances remain <1: between baseline λ's the correction is at most s/3; ending at the heavy λ only reduces the advance; starting at it, the U h−1 advance already loses M, and the positive correction is at most (M+s)/2. In each case the strict bound persists. Consequently every V row includes self, the h−1 neighbors on each side, and at most one h-th neighbor. This gives at most 2(h−1)+1+1=q, as required. The characterization also verifies strict comparisons for every V-V pair, since farther steps until the reverse arc cannot cross the angular threshold without passing the strict h+1 advance.

## 5. Exact fractional and integral prices, and sharp interval

Assign x_i=1/q to each primal U label, zero elsewhere. The rows on U have at least q U by §2; the rows on V have exactly q U by §3. Assign y_i=1/q to each V label in the dual, zero elsewhere. The columns on U have exactly q V by §3; the columns on V have at most q V by §4. Thus the real shared stock has primal and dual optima both W=m/q, with no fictitious labels or separate stock assumption. The exact circular mass-rounding lemma gives K=ceil W=R, since m=(R−1)q+1. Then
    R q/m > (R+1)/R
because R²q−(R+1)m = (R−(R−1))q−(R+1)=1, after substituting m=(R−1)q+1. The construction works for every prescribed r=R−1/R−δ/R, 0<δ<1/(100R²), at fixed actual physical radius. The plateau theorem immediately to the right of and including R−1/R is already proved in the previous packet. Thus its contiguous lower endpoint is genuinely sharp from the left. In the odd-R case the previous construction already gives sharpness with a regular odd-q polygon, so both parity cases are now settled.

## 6. Independent exact controls

Run:
    node A4-fixed-hyperbolic-circle-even-left-replay.js

This constructs real fixed-radius hyperboloid stocks described by rational normalized angular coordinates, i.e. exact cosine/sine of rational multiples of π. An integer grid encodes actual circumference and angle unit. The checker directly recomputes all actual ordered minor angular distances, converts to exact real Lorentz comparison by the established identity, verifies all primal and dual row/column sums and explicit ceil cover, and inspects all angular advances, mixed boundary inequalities, and distinctness. All integral grid values are within JS's exact integer range; no floating trig. It is separate from the proof's algebra.

22 banks R=4,6,...,24, two rational small δ per R, 10,956 distinct real sites in total, 8,526,232 exact strict Lorentz-equivalent comparisons (452,672 successes, 8,073,560 failures, zero ties). All 330 double-short starts across the bank are flipped as required. The JSON includes fully materialized integer coordinate examples for R=4 and R=6 and summary data for all 22. This is a physical even-q construction, complementing the old interval-axis proof and not altering any unrestricted A4 claims.
