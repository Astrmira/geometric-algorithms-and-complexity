# Actual target-free near-integral affine rounding on high-girth native systems: local fractional circle-metric growth, variance gap, and robust lattice rounding

Frozen 2026-12-28. C3. Pure analytic theorem, no raw run. Unlike the Hamming/skinny-tree corruption repair results, this requires no preexisting true target: any measured real feasible point whose distance to the integer lattice is sufficiently small rounds to an exact word. It does not prove how to find such a point on arbitrary YES.

## 1. Universal circle-metric fractional mass

Let A be the actual square 0/1 incidence matrix with every row three distinct materials and every material degree three. Denote incidence girth by g. Suppose x is ANY real affine solution of Ax=1 (not initially Boolean or necessarily in the unit box). For each actual material put

    delta_i = dist(x_i,Z) in [0,1/2].

The map dist(.,Z) satisfies the triangle inequality modulo the integers: for real a,b, dist(a+b,Z)<=dist(a,Z)+dist(b,Z) by choosing nearest integers and adding. Since every actual row sum is the integer 1, for any of its three materials i,j,k,

    delta_i=dist(-x_j-x_k,Z)<=delta_j+delta_k.              (1)

The same holds with any material of the row as the parent. Thus the nonnegative vector delta belongs to the row triangle cone, independently of any unknown target or homogeneous real difference.

Root an actual material v and take an integer k>=0 with 4k<g. The nonbacktracking incidence neighborhood through depth 2k is a tree, with all encountered actual material vertices distinct. Each forward row has two other material children whose delta sum is at least the parent delta by (1); the root has three forward rows, every subsequent material has two. Therefore the first material layer mass is >=3 delta_v, each subsequent layer >= twice its predecessor. Writing

    L_k=3*2^k-2,

we obtain the exact LOCAL bound

    sum_{material u in Ball_inc(v,2k)} delta_u >= L_k delta_v.   (2)

In particular if S=sum_i delta_i, then every delta_v<=S/L_k.

Choose k=floor((g-1)/4). If S<L_k/3, every delta_i<1/3. Round each x_i to its nearest integer z_i; there are no ties at this scale. For every actual row, Az is integer and

    |(Az)_r-1| = |(A(z-x))_r| <= sum_{i in r} delta_i < 1.

Hence Az=1 exactly over the integers. If in addition x belongs to the actual affine box [0,1]^N (as for the exact-one LP relaxation), then z is Boolean and every original physical row count equals one. Summing the degree-three incidence equations gives W=N/3. This constructive guarantee does not assume that any exact target existed before the rounding; successful verified rounding actually establishes it.

Even if the total S is large, the same conclusion holds if the left side of (2) is strictly below L_k/3 at EVERY actual material center v. Those local ball masses are directly measurable by graph neighborhoods and the supplied real point. For rational input all comparisons are exact, and rounding/verification are polynomial time.

## 2. Stronger row-root mass threshold

There is a sometimes sharper direct obstruction from any incorrectly rounded row. For arbitrary real affine x as above, use any deterministic nearest integer rounding tie convention. If an actual row has wrong integer rounded count, then

    1 <= |(Az)_r-1| <= sum_{i in r} delta_i.

Root the incidence tree at this actual ROW and choose j>=1 with 4j-2<g. Its first material layer consists of the three incident materials, with total delta mass at least 1 for this wrong row. Subsequent material layers, at distances 3,5,...,2j-1, have mass at least twice the preceding layer, since each material has two forward rows and (1) applies at each. The rooted neighborhood is a tree through this depth by 4j-2<g, so all these masses are on distinct actual coordinates. Summing yields

    S >= 2^j-1

whenever any rounded row is wrong. Set j=floor((g+1)/4) (for the actual simple cubic bipartite graph g>=4, this is at least one and satisfies the strict bound). Thus the target-free exact lattice rounding threshold is the larger of the two sufficient strict bounds

    S < max( L_k/3, 2^j-1 ),                                (3)

with k=floor((g-1)/4), j=floor((g+1)/4). This combines the two proved certificates: if the maximum is the first one use Section 1, otherwise use the row-root argument. The analogous local row-root condition is that for EVERY actual row r, the sum of delta on materials within incidence distance 2j-1 of r is strictly below 2^j-1; then no wrong rounded row can exist. No hidden true target is needed.

In particular at actual logarithmic incidence girth g>=c ln N, the certified fractional distance threshold grows as Omega(2^(g/4)), a positive power of N. No claim of optimality of this threshold.

## 3. Actual variance/norm-deficit gap and exact Boolean rounding

Now specialize to the actual feasible box Q={x:Ax=1,0<=x<=1}. Define the physical nonintegrality energy

    E(x)=sum_i x_i(1-x_i) = N/3-||x||_2^2.

The equality follows by summing all actual cubic row equations, so sum_i x_i=N/3. A true exact target has E=0. For a physical row with nonnegative entries x_i+x_j+x_k=1, put f_i=x_i(1-x_i). Then

    f_i=x_i x_j+x_i x_k,
    f_j+f_k=f_i+2 x_j x_k >= f_i.

Thus f is itself a nonnegative row triangle-cone vector. It has exact opposite pair mass representation by weights x_i x_j inside each row; for the present bound just use the same tree triangle inequality. Applying (2) with f instead of delta gives E>=L_k max_i f_i. For x_i in [0,1], f_i=delta_i(1-delta_i), strictly increasing in delta_i on [0,1/2]. If E<2 L_k/9, every f_i<2/9 (the value at delta=1/3), hence every delta_i<1/3 and nearest integer rounding is exact as in Section 1.

There is also the row-root sharpening. A box row has sum1 and all entries nonnegative. If some x_i>1/2, the other two are strictly below 1/2 and nearest Boolean threshold chooses exactly one entry, so this row is correctly rounded. Therefore any wrong rounded row, including any possible pair or zero tie at exactly 1/2, has all three x values <=1/2. Then

    sum_{i in row} f_i = 1-sum_{i in row} x_i^2 >= 1/2,

since sum x_i^2 <=(1/2) sum x_i=1/2. Row-root tree growth from this initial mass yields E>=(2^j-1)/2 whenever any rounded row is wrong. Consequently either of the bounds combines into the explicit energy certificate

    E(x) < max( 2 L_k/9, (2^j-1)/2 )                       (4)

on the genuinely feasible box: nearest Boolean rounding yields exact native YES. Local material-ball or row-root-ball energy counterparts follow identically by measuring their actual sums of f.

This has an equivalent global necessary conclusion on an exact-NO actual high-girth inventory. Its real box is always nonempty (uniform 1/3), but EVERY x in that box has energy at least the right side of (4), since otherwise verified rounding would give an exact Boolean target. Thus the nonconvex variance objective has an explicit zero versus Omega(2^(g/4)) gap between exact YES and exact NO. This is a gap in the continuous energy objective N/3-||x||^2, not a claim about an efficient optimizer or the original arbitrary legal parity-gap promise. In particular an algorithm genuinely finding such a near-maximum-norm real feasible point to this additive energy threshold on YES would produce an exact target by simple rounding, with no Hamming-seed premise; no such general algorithm is established here.

## 4. Approximate affine equation robustness and lattice q-grid

The circle-metric argument also gives a measured exact rounding condition for approximate real affine data. Suppose x is any supplied real vector and r=Ax-1 its actual real row residual (not binary parity defect). Then for each row and parent i,

    delta_i <= delta_j+delta_k+|r_row|.

In the material-root incidence tree of Section 1 write H_l for delta mass on material level l (distance 2l), and R_l for the sum of |r| on its preceding row layer (distance 2l-1). All these are actual distinct coordinates through depth 2k. The triangle inequality gives

    H_1>=3 delta_v-R_1,
    H_l>=2 H_{l-1}-R_l for 2<=l<=k.

By induction H_l>=3*2^(l-1) delta_v - sum_{a=1}^l 2^(l-a) R_a. Sum levels, including H_0=delta_v, to obtain

    L_k delta_v <= sum_{u in Ball_inc(v,2k)} delta_u
                   + sum_{a=1}^k (2^(k-a+1)-1) R_a.       (5)

Thus globally every delta_v is at most

    [ S+(2^k-1)||r||_1 ]/L_k.

If ||r||_infty<1 and

    S+(2^k-1)||r||_1 < (L_k/3)(1-||r||_infty),             (6)

all delta_i < (1-||r||_infty)/3. For nearest integer z the actual integer residual on each row satisfies

    |(Az)_r-1| <= |r_r| + sum_{i in r} delta_i <1,

hence Az=1 exactly. If x was in the unit box, nearest integer z is binary and directly verified native YES. Condition (6) is sufficient, conservative, and uses true real residual norms; it is not a statement about a small number of binary parity-bad rows. A stronger measured local condition uses the right side of (5) directly at every material center instead of the global bound. The case k=0 leaves no residual layers and the stated bound is interpreted with weight 2^0-1=0.

The same exact certificate rounds a near rational grid of denominator q for any positive integer q. Instead of the original vector consider y=q x and the affine equations Ay=q 1. If exact, their row sums are again integers, and the fractional distance dist(y_i,Z) obeys the identical triangle cone. The strict thresholds above for total scaled fractional distance apply without any other change, yielding integer z approximately q x with Az=q1; divide by q to get exact grid-lattice affine solution z/q. Unscaled distance to (1/q)Z is delta(y_i)/q. For approximate data the residual is scaled to q r and the same measured condition applies with integer row target q. For unit box input and q=1 we recover exact Boolean native recovery; for q>1 grid integrality is not Boolean integrality and no such inference is made.

## 5. Scope and provenance

The elementary row triangle-cone / real sign-flow mass ideas are related to classical LP-decoding fundamental cone methods and the preceding C3 high-girth l1 and skinny-tree recovery proofs. What matters here is the actual fractional circle metric for a supplied affine (or explicitly near-affine) point, not a perturbation around a hypothesized hidden target. The stronger real feasible-box variance threshold is likewise an elementary use of the actual positive row products. No new raw run, no generic concave energy optimization, no claim that a near-integral point is automatically found on YES.

The expanding high-girth D=2 legal Hamming-far reference remains a valid boundary: an arbitrary legal Boolean seed with tiny parity defect may fail the actual real affine constraints and the quantitative residual condition (6), so cannot be substituted into this theorem. The work supplies a conditional exact constructive bridge whenever a genuinely near-integral feasible affine point is available, and the necessary continuous energy gap on exact-NO, not a general NP/QP/BPP solver.
