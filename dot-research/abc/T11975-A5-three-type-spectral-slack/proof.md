# Three types strictly improve the sharp two-type right-hand 3/2 coefficient at a0=1/2

This resolves a natural potential universality trap after the sharp reciprocal 3/2 exponent and exact two-type primary coefficient were proved. At n=2 the two-type architecture's exact leading coefficient is 3/8. It is NOT the unrestricted coefficient: below is a true three-type bank with asymptotic coefficient strictly larger. More generally there is a natural one-parameter spectral slack family giving a stronger explicit unrestricted liminf lower. This does not compute the full unrestricted leading coefficient.

For every q≥1,

    liminf_(δ↓0) [D(q+1/2+δ)−E(q+1/2+δ)]/δ^(3/2)
       ≥ max_(0≤t≤1) (3+t)sqrt(1−t²)/8
       = (3+t*)sqrt(1−t*²)/8,
    t*=(sqrt(17)−3)/4.

This lower exceeds 3/8 strictly (even t=1/4 suffices). All arrays used below are actual row-one transport banks with exact margins, exact type-average fairness and the TRUE three-type covariance cap. The result is uniform over fixed integer q≥1 and in fact the covariance slack estimates are uniform q. No unrestricted upper coefficient is asserted.

## 1. Strict spectral slack parameters

Set a0=1/2 and C0=a0(1−a0)=1/4. Choose rational numbers

    0<s<1/2,    s<λ<1,    0<h<1,    P>0,

and write t=λ/s−1>0. We require the two strict conditions

    (λ/s)(1−h)<h²/P<2(λ/s)(1−h),                       (Fair)
    1−h²/(P C0) > (λ/s−1)².                           (PSD)

These are nonempty for many rational choices. For a particularly simple exact instance, take

    s=1/4,  λ=5/16,  h=33/40,  P=3.

Then h²/P=363/1600 lies strictly between (λ/s)(1−h)=350/1600 and twice it, and 1−h²/(P C0)=37/400>1/16=t². Its eventual leading coefficient equals 7 sqrt(3)/32>3/8, because the squared difference from (3/8)² is 3/1024>0. It suffices independently to refute the two-type coefficient as unrestricted.

The interpretation is that t measures preferential matching of rare high primary rows with a low subtype whose margin budget is larger. PSD slack allocated to this preference leaves less available for concentrated high-tail rows, and the strict inequalities express the exact trade-off.

## 2. Width, fixed margins, and three-type primary rows

Let k→∞ through integers divisible by the denominator of λ. Put

    p=P/k,     o=1−s−p,     δ=p/k=P/k²,    a=a0+δ.
    A=P(1−h)/s,
    g0=λ P A,   x0=(1−s)g0/s,
    d_O=2 x0/k³,
    d_S=[δ−p(h/k)−o d_O]/s=A/k²−(o/s)d_O.

For all sufficiently large k these are positive, with d_S=A/k²+O(k^-3). The fixed type proportions are p (rare H), s (special low S), o (ordinary low O). Their respective residual margins are

    r_H=a0+h/k,    r_S=a0+d_S,    r_O=a0+d_O.

The full mean is exactly q+a, by the equation defining d_S. Terms r_H,r_S,r_O are the same for all array variants and all fairness repairs. Append q actual unit rows per column as before.

For a parameter x in the small interval

    x_- = x0/(2 k³),    x_+ = 3 x0/(2 k³),

construct primary rows with exactly two columns in each row. For each row type the normalized number of rows per T and its two positive fragments are:

    H-S:      λ p                  (H: a0−d_S, S: a0+d_S)
    H-O:      (1−λ) p              (H: a0−d_O, O: a0+d_O)
    S-O:      s−λ p                (S: a0−x, O: a0+x)
    O-O:      [1−2s−2(1−λ)p]/2    (O: a0, O: a0).

All row counts are positive for large k because s<1/2 and p→0; all fragment masses positive and sum to1. Count each column once as a primary: H count p; S count λp+s−λp=s; O count (1−λ)p+s−λp+1−2s−2(1−λ)p=o. Thus the total number of primary rows is exactly T/2. Choose actual width T sufficiently divisible so every indicated count is integral; use distinct columns and disjoint primary assignments. In particular no S-S or H-H primary row appears.

These primary masses do not exceed their fixed margins, since x≤d_O and S-O's S piece is smaller than a0. The physical leftover tails are:
- H-S high leftover h/k+d_S, H-O high leftover h/k+d_O;
- S in H-S has no tail; S in S-O has d_S+x;
- O in H-O has no tail; O in S-O has d_O−x; O in O-O has d_O.

All tails nonnegative, as required. Low tails are O(k^-2) uniformly, while high tails are h/k+O(k^-2).

## 3. Exact mixed tail rows, no artificial fractional covariance

There must be exactly N=δT extra tail rows. Choose T also so pT divisible by 2k and all H-S/H-O column quotas admit groups with exactly λ k and (1−λ)k columns, respectively. This is possible by rational divisibility and k being a multiple of λ denominator. We make two actual high-tail variants, preserving all primary rows and type margins:

- Variant U: partition all pT high columns into groups of k, each with exactly λ k H-S and (1−λ)k H-O high columns. Each appears once, with its entire tail in a group. These pT/k=N groups are the physical high parts of the tail rows.
- Variant S: use two separate passes over the same high columns. In each pass group 2k columns with exactly 2λk H-S and 2(1−λ)k H-O columns, each contributing half its tail. There are again exactly N groups total, in distinct actual rows.

In both variants each extra row's high mass is exactly the same scalar

    Y_H=h+k[λ d_S+(1−λ)d_O]=h+O(k^-1)<1.

Each remaining low-tail column can be distributed equally over ALL N extra tail rows (one actual entry per such cell). This gives the exact required fixed low margins, and every extra row then has exactly the same S mass Y_S and O mass Y_O. Their sum equals 1−Y_H: total tail mass is δT by the fixed full mean and the already complete row-one primaries, and the constructed high tails use precisely NH_Y (with H_Y=Y_H). Thus every actual extra row sums to one. Nonnegative entries are real rational; no duplicated entries of a column in a row. This explicit equal spreading avoids any delicate integrality assumption for the various low-tail sizes.

The actual raw square energy from a low column's tail is its leftover mass squared divided by N, hence at most O(k^-4) uniformly (indeed O(k^-6) for O tails). The constants are independent of T and of x∈[x_-,x_+]. The high tail square energy is precisely its leftover squared in U and half this in S. This gives four exact actual variants (each of the two x endpoints and the two high-tail variants). Within each, randomly permute columns independently in each type, preserving the designated fixed margins. No cross-type random relabeling occurs.

## 4. Two exact fairness repairs

Write E_S(x,V), E_O(x,V) for the residual type-average raw energies in the actual variant V∈{U,S}, omitting their q pure squares. All expressions are rational for each fixed k,T,x.

The primary-square expansions, with 2a0=1, and the low-tail square bound yield uniformly for either variant, when x=ξ/k³ for fixed bounded ξ,

    E_S(x,V)−a0² = [g0/s−ξ] k^-3 + O(k^-4),
    E_O(x,V)−a0² = [s ξ/(1−s)] k^-3 + O(k^-4).

Indeed H-S contributes λp/s times d_S+d_S² to special energy; the S-O linear change is −x times (s−λp)/s. For ordinary low type the S-O linear gain is x times (s−λp)/o and H-O gain is O(p d_O)=O(k^-4). The quadratic primary terms and tails are at most the stated error. These estimates follow from the exact table, not a formal continuous relaxation.

By x0=(1−s)g0/s, their leading difference vanishes at ξ=x0, is strict positive at ξ=x0/2 and strict negative at ξ=3x0/2. Therefore for each high variant V independently there is a unique linear mixture over x_-,x_+ making E_S=E_O exactly (using the exact opposite-sign rational differences). Both probabilities strictly between zero and one for large k. Their common low residual energy E_low,V satisfies

    E_low,V=a0²+g0/k³+O(k^-4).

For clarity this last equality also follows by summing low energies weighted s,o: the S-O linear terms exactly cancel, H-S contributes λp d_S=g0/k³+O(k^-4), H-O lower-order, and all quadratic and tail errors are O(k^-4). Dividing by s+o=1−p introduces only the same order error.

The high type energy does NOT depend on x, since neither its primary nor its tails change in these two endpoints. Its U and S values are respectively

    E_H,U=λ[(a0−d_S)²+(h/k+d_S)²]
            +(1−λ)[(a0−d_O)²+(h/k+d_O)²],
    E_H,S=λ[(a0−d_S)²+(h/k+d_S)²/2]
            +(1−λ)[(a0−d_O)²+(h/k+d_O)²/2].

Their difference from a0² at leading k^-2 is h²−λ A and h²/2−λ A, respectively, with errors O(k^-3). Since λ A=(λ/s)P(1−h), (Fair) implies E_H,U>E_low,U and E_H,S<E_low,S for large k.

Choose the exact rational mixing weight over the already low-fair U and S mixtures so these two differences cancel. This makes all three types' average full raw energy equal q+e exactly, where

    e=a0²+g0/k³+O(k^-4).

The two fairness repairs never change any fixed type margin, row count ratio or column set size. Their probabilities are convex, positive and exact; they realize legitimate physical table mixtures. Uniform estimates over T ensure that repeating a bank to reach the large-size variational definition is also valid.

## 5. True three-type covariance

Let F be the covariance deficit of the final actual mixture: comparator minus actual Gram, with type means correctly accounted for. It is symmetric and annihilates the constant vector because every actual row sum is one and fixed margins and the mean match. Thus it is sufficient to check positive definiteness of the 2×2 principal block on H,S: for any score subtract its O value from all three coordinates, leaving quadratic form unchanged and only H,S coordinates.

Let C_ij denote the scalar

    [(q+r_i)(q+r_j)]/(q+a)−q−e
       = r_i+r_j−a−e+(r_i−a)(r_j−a)/(q+a).

For i,j arbitrary among the three types, this tends to C0=1/4, with errors O(k^-1) uniformly over q≥1. This identity is useful to avoid unproved uniform-in-q expansions. Write π_H=p, π_S=s.

**High diagonal.** Its actual Gram includes qp from unit rows, p times the mean high primary square, and δ Y_H² from tail rows. Exact fairness says the difference between e and high primary average is exactly its average tail squares, O(k^-2). Therefore

    F_HH=p O(k^-2)+p² C_HH−δ Y_H².

Using p=P/k, δ=P/k² and Y_H=h+O(k^-1), this gives

    F_HH/p² → C0−h²/P.

The same leading term holds after all mixtures; indeed Y_H is independent of x and variant. It is positive by (PSD).

**H-S cross.** The actual primary cross Gram receives λp (a0−d_S)(a0+d_S) from H-S primary rows, and zero from other primaries. Tail cross Gram is bounded by δ=O(k^-2), and pure units have no cross. Thus

    F_HS=p s C_HS−λp(a0²−d_S²)+O(k^-2),
    F_HS/p → C0(s−λ),

where a0²=C0 at n=2.

**Special diagonal.** No S-S primary row occurs. Its normalized full actual Gram is qs+s times the mean S primary square, plus δ Y_S² on tails. The difference between common e and its primary mean is its average actual tail squares, nonnegative and O(k^-4). Hence

    F_SS=s O(k^-4)+s² C_SS−δ Y_S² → C0 s².

All these statements use the actual physical row masses and exact fairness after the two repairs. The error bounds are uniform in T and q because row score masses lie in [0,1] and the exact identity for C_ij has denominator q+a≥1.

Consequently the principal determinant divided by p² tends to

    (C0−h²/P) C0 s²−C0²(s−λ)²
       = C0² s² [1−h²/(P C0)−(λ/s−1)²]>0

by (PSD). With positive high and special diagonals the whole 2×2 block is strictly positive for sufficiently large k, so F is PSD on all scores. This proves true dominated-fair feasibility of the actual three-type bank. The off-diagonal limit is not ignored: it is precisely the spectral cost of preferential primary matching.

## 6. Exact coefficient lower and optimize the slack trade-off

For δ=P/k² and the resulting exact e,

    (e−a0²)/δ^(3/2) → g0/P^(3/2)
                       = (λ/s) sqrt(P) (1−h).

The uniform Euclidean baseline differs from a0² by O(δ²) to the right of a reciprocal (previous sharp theorem), so this is also a lower on the normalized D−E liminf along the bank sequence. Since k ranges through multiples of a fixed denominator, consecutive δ ratios tend to one; monotonic D and the same baseline estimate transfer this lower to ALL real δ→0 from the right.

For any rational t∈(0,1), choose rational s<min{1/2,1/(1+t)} and set λ=s(1+t). Let

    h0=1−C0+C0 t=(3+t)/4.
 
Choose rational h>h0 arbitrarily close to it, and r=h²/P rational in the nonempty strict interval

    (1+t)(1−h) < r < min{2(1+t)(1−h), C0(1−t²)}.

Then Fair/PSD both hold; choose P=h²/r rational. As h→h0 from above and r→C0(1−t²) from below within this interval, our coefficient lower tends to

    (1+t)(1−h0) h0/sqrt(C0(1−t²))
        = h0 sqrt(C0(1−t²))
        = (3+t)sqrt(1−t²)/8.

For each fixed strict rational choice the independent feasible sequence is proved before taking a supremum of resulting limit constants; no uniform-in-parameter sign at the boundary is assumed. Rational t dense yields the maximum over [0,1]. The square is (3+t)²(1−t²)/64, whose derivative has the sign of 1−3t−2t², so its unique maximizer is t*=(sqrt(17)−3)/4. At t=1/4 already the squared value is 2535/16384>9/64. Thus the unrestricted liminf coefficient is strictly above the precise two-type coefficient 3/8.

## 7. Significance and scope

The sharp 3/2 exponent is unchanged, but the coefficient depends on what a tuple of actual type covariances can achieve. The low uniform two-type model allocates essentially all rare high-type covariance capacity to the tail storage. A third type instead puts a little of that capacity into preferential high-to-special-low primary matches, concentrating the low margin budget on a subset, then redistributes primary energy by ordinary S-O matches. The resulting gain outweighs the sacrificed tail capacity. This establishes a genuine reason that the full coefficient cannot be inferred from the two-type optimum or only from diagonal PSD inequalities.

The formula optimized here is a **proved unrestricted lower**, not a claimed full unrestricted coefficient. There may be further gain from several rare scales, more elaborate primary architectures or different covariance allocations. Determining the exact unrestricted coefficient remains a distinct natural question; the present explicit strict result shows why that question is not vacuous.
