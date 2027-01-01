# Three-type spectral slack improves the right reciprocal coefficient for every n≥2

This extends the half-reciprocal three-type true construction uniformly to every reciprocal a0=1/n. In particular the exact two-type primary coefficient is NOT unrestricted for ANY n≥2. The established sharp unrestricted 3/2 exponent remains in force.

Let n≥2, q≥1, a0=1/n, C0=a0(1−a0), c=2a0(n−1). Define

    t_n=(sqrt((2n−1)²+8)−(2n−1))/4,
    L_n^* = max_(0≤t≤1) [1−(1−t)/(2n)] sqrt(C0(1−t²))
          = [1−(1−t_n)/(2n)] sqrt(C0(1−t_n²)).

Then

    liminf_(δ↓0) [D(q+a0+δ)−E(q+a0+δ)]/δ^(3/2) ≥ L_n^*.

And L_n^* > (1−1/(2n))sqrt(n−1)/n, the exact two-type primary coefficient, because the maximized function has strictly positive derivative at t=0. This is a full-real unrestricted lower, not a full coefficient equality theorem. The previous n=2 proof is recovered exactly by putting n=2. The construction below is actual row-one transport with uniform-in-q covariance slack.

## 1. Strict parameters and fixed margins

Take rational 0<s<1/n and 0<λ<1/(n−1) with λ>s. Put t=λ/s−1 and f=(n−1)λ. Choose rational h∈(0,1), P>0 satisfying

    c(λ/s)(1−h)<h²/P<2c(λ/s)(1−h),                    (Fair)
    1−h²/(P C0)>(λ/s−1)².                              (PSD)

For any desired rational t∈(0,1) one may take s sufficiently small, λ=s(1+t), satisfying both s and f bounds, so the preference never requires two S columns in the same row. The parameter interval for h,P is verified in section 5.

Let k→∞ through multiples of the denominator of f. Set

    p=P/k,    o=1−s−p,    δ=p/k=P/k²,    a=a0+δ,
    A=P(1−h)/s,     g0=c λ P A,
    x0=(1−s)g0/(c s),
    d_O=2 x0/k³,
    d_S=[δ−p(h/k)−o d_O]/s=A/k²−(o/s)d_O.

All nonnegative for sufficiently large k (strict positive where needed). Proportions p,s,o designate rare H, special S, and ordinary O. Their fixed residual margins

    r_H=a0+h/k,     r_S=a0+d_S,     r_O=a0+d_O

give exact full mean q+a. Each column has q actual pure rows as in all previous lower constructions.

## 2. Actual primary and mixed tail rows

For x=ξ/k³, where ξ is either x0/2 or 3x0/2, construct the following primary rows. The displayed normalized row count is per T columns.

- H-with-S: count f p. One H fragment z_S=a0−d_S−(n−2)d_O, one S fragment a0+d_S, and n−2 O fragments a0+d_O.
- H-no-S: count (1−f)p. One H fragment z_O=a0−(n−1)d_O, and n−1 O fragments a0+d_O.
- Ordinary S: count s−f p. One S fragment a0−(n−1)x, and n−1 O fragments a0+x.
- All O: count [1−n s−n(1−f)p]/n. Exactly n distinct O fragments a0.

All row counts and entries positive for sufficiently large k, and every row sums to n a0=1. The primary columns are distinct disjoint across rows, each appearing once. H count p; S count f p+s−f p=s; O count

    (n−2)f p+(n−1)(1−f)p+(n−1)(s−f p)+1−n s−n(1−f)p
       =1−s−p=o.

Hence the number of primary rows is exactly T/n. No row contains two H primaries or two S primaries.

Tail leftovers are:
- H-with-S high: h/k+d_S+(n−2)d_O;
- H-no-S high: h/k+(n−1)d_O;
- S in H-with-S: zero; S in ordinary S row: d_S+(n−1)x;
- O in either high row: zero; O in ordinary S row: d_O−x≥0; O in all-O row: d_O.

These are nonnegative, all low tails O(k^-2), and high tails h/k+O(k^-2).

Choose width T so all counts integral and pT divisible by 2k; possible with rational parameters, k multiple denominator f. Extra tail row count N=δT=pT/k. Exactly as in reciprocal-half-three-type-spectral-slack-strict-gain.md, make two high-tail variants:

- U: group high columns into groups of k, each with exactly f k previously H-with-S columns and (1−f)k previously H-no-S columns; each contributes its whole tail.
- S: two separate passes, each splitting high columns into groups of 2k in the same f proportion, each high column contributing half its tail in each pass.

Both yield precisely N distinct tail rows. Every row in both variants has same high mass

    Y_H=h+k[f(d_S+(n−2)d_O)+(1−f)(n−1)d_O]
       =h+O(k^-1)<1.

Distribute every low column's leftover equally among all N extra rows, in one entry per row and column. This is an actual nonnegative rational table and gives fixed per-type tail row masses Y_S,Y_O. Their sum equals 1−Y_H because the total actual tail mass is N by the fixed total column margin and row-one primary counts. Thus EVERY tail row sums to one. Its low-column raw tail square contributions are at most O(k^-4), uniformly in width. This is not hypothetical covariance design; every array is a feasible physical row/column partition.

## 3. Exact fairness for all three types

Randomly permute column labels independently inside each fixed type; primary roles and raw energies then have their actual type-average values. For either high-tail variant, the low residual energies from the exact primary entries obey

    E_S−a0² = [g0/s−c ξ] k^-3+O(k^-4),
    E_O−a0² = [c s ξ/(1−s)] k^-3+O(k^-4).

The special high-row contribution uses 2a0 f P A/s = c λ P A/s=g0/s; special ordinary-row loss is 2a0(n−1)x=c x. Ordinary S rows provide n−1 O primaries with gain 2a0 x each; high-row O and all tails contribute only the stated smaller order. Their leading difference vanishes exactly at ξ=x0. At the two specified endpoint choices it has strict opposite signs. Mix those actual arrays with exact rational weights for each high-tail variant separately to obtain E_S=E_O. The resulting low common residual energy is

    E_low,V=a0²+g0/k³+O(k^-4),

by summing the low energies (ordinary S row first-order deviations exactly cancel across low types), or directly by the displayed formulas and limiting repair weight.

High raw energies Y_U,Y_S are independent x, since high rows and high tail groups are unchanged by x. In U its type-average raw residual energy is

    E_H,U=f[z_S²+(h/k+d_S+(n−2)d_O)²]
          +(1−f)[z_O²+(h/k+(n−1)d_O)²],

and in S replace each squared tail by half. Their leading excesses above a0² are respectively

    [h²−2a0 f A] k^-2+O(k^-3),
    [h²/2−2a0 f A] k^-2+O(k^-3).

Since 2a0 f A=c(λ/s)P(1−h), (Fair) gives opposite strict signs compared with their respective common low energy. Mix the two already low-fair variants by exact rational affine repair to attain a common true residual energy

    e=a0²+g0/k³+O(k^-4)

for all three types. All array margins and row counts are fixed across both fairness repairs, so these actual convex mixtures are legal in the full variational invariant. Uniform errors independent of finite width permit exact repetition as required.

## 4. True three-type PSD

Let F be the actual symmetric type covariance deficit after all fairness repairs. As before it annihilates constants; inspect its H,S principal block. For each pair define

    C_ij=(q+r_i)(q+r_j)/(q+a)−q−e
        =r_i+r_j−a−e+(r_i−a)(r_j−a)/(q+a)→C0

uniformly q≥1. Exact high fairness means its diagonal primary raw energy difference from e is its actual tail squares, O(k^-2); hence

    F_HH=p O(k^-2)+p² C_HH−δ Y_H²,
    F_HH/p²→C0−h²/P.

No H-H primary interaction occurs. Similarly there is no S-S primary row and its leftover tail squares O(k^-4), so

    F_SS=s O(k^-4)+s² C_SS−δ Y_S²→C0 s².

The H-S cross Gram has main contribution f p z_S(a0+d_S), with tail contribution Oδ and no others. Since a0² f=a0²(n−1)λ=C0 λ, the actual off-diagonal deficit is

    F_HS=p s C_HS−f p z_S(a0+d_S)+Oδ,
    F_HS/p→C0(s−λ).

Therefore the determinant divided by p² tends to

    C0² s² [1−h²/(P C0)−(λ/s−1)²]>0

by (PSD). Both diagonal leading values are positive. The true full covariance matrix is PSD for all sufficiently large k. This is not merely diagonal checking: the off-diagonal preference cost is paid by the strict principal determinant. The argument uses exact full actual Gram, including multi-low primary rows of degree n and mixed tail rows with arbitrary numbers of columns. Replacing q by an arbitrarily large integer does not affect convergence because the C_ij identity is uniform.

## 5. Optimize the natural trade-off

From actual δ=P/k² and the common raw energy,

    (e−a0²)/δ^(3/2)→g0/P^(3/2)
                      = c(λ/s) sqrt(P)(1−h).

The uniform Euclidean baseline O_n(δ²) and monotonic D transfer this to an all-real liminf exactly as in the n=2 theorem (k ranges through multiples of a fixed denominator; adjacent δ ratios tend to one).

For any rational t∈(0,1), set λ=s(1+t), choose s sufficiently small as above, and put

    h0=1−(1−t)/(2n).
 
Because C0/c=1/(2n), the value c(1+t)(1−h0)=C0(1−t²). Select h>h0 arbitrarily close, then r=h²/P rational with

    c(1+t)(1−h)<r<min{2c(1+t)(1−h), C0(1−t²)}.

This is nonempty and gives (Fair)/(PSD); let h↓h0 and r↑C0(1−t²) within it, P=h²/r. The coefficient tends to the displayed function

    c(1+t)h0(1−h0)/sqrt(C0(1−t²))
       =h0 sqrt(C0(1−t²)).

For every fixed strict rational choice the feasible sequence is already proved, so taking a supremum of their limiting lower constants is legitimate (no simultaneous endpoint tuning inside finite width). Then optimize over t∈[0,1] by density of rationals. Writing A*=2n−1,

    L_n(t)=sqrt(C0) (A*+t)/(2n) sqrt(1−t²).

The derivative on (0,1) has the sign of 1−A*t−2t². Its unique maximum is at the displayed t_n. At t=0 its value is exactly (1−1/(2n))sqrt(n−1)/n; strict positive derivative shows L_n^* strictly larger for every n≥2. At n=2 this recovers the previous explicit (3+t)√(1−t²)/8 formula.

This gives a new unrestricted lower for the entire family, with an actual natural reason why the two-type coefficient is not universal. The full unrestricted coefficient and whether additional rare scales can improve this new bound remain open.
