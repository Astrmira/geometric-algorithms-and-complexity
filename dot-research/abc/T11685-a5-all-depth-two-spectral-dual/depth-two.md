# Unrestricted global exact D=E at ALL canonical depth-two arithmetic phases

**New full original A5 leading-value theorem, using the true covariance condition.** The two previous unrestricted families n=1 and n=2 were proved by fair-only scalar fragment-price duals. The present spectral dual proves all remaining n≥3, m≥2. This closes the equality direction of the previously proposed depth-two spectral arithmetic conjecture, WITHOUT actual pure-core assumption, WITHOUT any margin spread restriction, and despite the known strict fair-only counterexamples at all n≥4.

It does not prove the conjecture's converse (strict D>E at every depth≥3 and irrational ratio), nor that arbitrary optimizers outside these ratios have pure cores.

## 1. Statement and geometric consequence

Fix integers n≥3,m≥2 and set

    b=1/(nm+1), a=m b, n a+b=1,
    K=n a²+b², E0=aK.

For every integer q≥1, the true unrestricted finite-type dominated-fair invariant obeys

    D(q+a)=E(q+a)=q+E0.

Hence by the previously established exact unrestricted variational geometry equivalence, the true original leading normalized A5 value for all fixed h and every integer saving sequence at this ratio is

    C(q+a)=(q+a)/(q+E0).

This is global, not local or a restricted class. q=0 is also an abstract statement under the same dominated-fair constraint. Together with the previous n=1,2 theorems and trivial integer/reciprocal-column-saturation cases, the result proves equality at all canonical continued-fraction fractional parts of depth at most two.

The proof builds on the reciprocal spectral row score of depth-two-global-pure-core-reciprocal-spectral-dual.md but replaces actual pure rows by a two-cap clipped reciprocal mechanism combined with a column charge.

## 2. Margins and clipped cap design

Consider an arbitrary true dominated-fair finite-type bank of full mean μ=q+a, type proportions π_i, full margins q+r_i, common full raw energy q+e. No assumption that any physical entry is pure unit, or that any integer part equals q. We may assume e≥E0; otherwise the upper is already true. Since each row has mass one, q+e≤q+a<q+1. The single-column cap f(m_i)≥q+e and monotonicity force

    r_i≥sqrt(e)≥r0=sqrt(E0)>1/(n+1).

The final strict inequality is exact: multiplying (n+1)²E0−1 by (nm+1)³ gives n m²[(2n+1)m−3n]+(n²−n+1)m−1>0 for all n,m≥2. This is the only lower cap required. Some r_i may exceed one or be arbitrarily high.

Define two thresholds

    R_s=2/(n+2),     R_h=2/(n+1).

Both exceed a and r0 (since n≥3, R_s>a and r0<a). The clipped type cap is

    R_i = r_i                 if r_i≤R_s,
    R_i = R_s                 if R_s<r_i<R_h,
    R_i = R_h                 if r_i≥R_h.

Thus R_i∈(1/(n+1),1), R_i≤r_i, and every R_i is either at most R_s or exactly R_h. This particular discrete cap choice is essential for the full row inequality.

Use reciprocal type score and coefficients

    u_i=1−a/R_i,
    c_i=(1−u_i)²=a²/R_i²>0,
    λ_i=−K+2b u_i,
    η_i=c_i+λ_i−u_i²=n a²[2/R_i−(n+1)]≥0.

The last identity follows by expanding c_i−u_i²=1−2u_i and substituting 1−b=n a. The charge function for a full column type is

    φ_i(s)=(s−R_i)_+/(1−R_i),       0≤s≤1.

Define full row objective for actual row entries s_j with respective labels i(j),

    F(s)=Σ_j[c_i s_j²+λ_i s_j−η_i φ_i(s_j)]
           −Y²,   Y=Σ_j u_i s_j.                      (RowObjective)

We prove F(s)≤0 for EVERY actual nonnegative full row-one partition, independent of the columns' actual pure counts.

## 3. Exact full row inequality

Fix each row coordinate on the charge branch containing its actual value, i.e. either closed [0,R_i] or [R_i,1]. Within such branch box the charge is affine. Along any two-coordinate sum-preserving perturbation the squared-parameter coefficient of RowObjective is

    c_i+c_j−(u_i−u_j)²=2(1−u_i)(1−u_j)>0.

Thus repeatedly push two interior coordinates oppositely to a line endpoint maximizing F (branch bounds maintained), never decreasing it. This terminates after finitely many such pushes at a vertex: all entries 0,R_i,1 except at most one fractional entry. We use this only as a per-row numerical upper, not an actual table rearrangement.

A unit entry 1 forces the row pure; its value F=c_i+λ_i−η_i−u_i²=0 by definition. Otherwise let k be the number of exact threshold entries R_i and t the possibly fractional remainder in a type with cap R. If no remainder write t=0. Since each threshold exceeds 1/(n+1), k≤n. Set d=n−k. Threshold score contribution u_i R_i=R_i−a exactly and threshold square price c_i R_i²=a². Therefore the uncharged part of the row objective is

    Q=k a²+(a t/R)²−K+2bY−Y²
      =(k−n)a²+(a t/R)²−(Y−b)².

Since row score Y=1−t−k a+(1−a/R)t, n a+b=1,

    Y−b=d a−a t/R,
    Q=d a²(2t/R−d−1).

All threshold charge zero. If t≤R, Q≤0 since d=0 gives equality and d≥1 gives d a²(1−d)≤0. This includes t=0 (no remainder).

If t>R, d≥1: when k=n the remaining t is less than 1/(n+1), while all caps exceed it. The pure case covered already, so k≥1. The k thresholds give

    t≤1−Σ_threshold R_i < 1−k/(n+1) = t_max=(d+1)/(n+1).

Consider Q(t)−η(R)(t−R)/(1−R) as an affine function on [R,t_max]. At t=R it is d a²(1−d)≤0. At t=t_max, direct rearrangement gives

    a²[2/R−(n+1)] · k[R(n+d+1)−(d+1)] /
             [(n+1)(1−R)].

If R≤R_s=2/(n+2), then R≤(d+1)/(n+d+1) because d≥1 and that ratio increases with d. The last expression is nonpositive. If R=R_h, the first bracket is zero. Thus the other endpoint is also nonpositive and the entire affine interval is valid. This covers every permitted cap and all vertex types; hence the original actual row has F≤0:

    Σ_j [c_i s_j²+λ_i s_j−η_i φ_i(s_j)]≤Y².        (RowDual)

Crucially this inequality holds globally, including bad fractional vertices supra-cap, rather than requiring small perturbations.

## 4. Full column charge, gap versus high clips

A full column of type i has total q+r_i. Its total charge obeys

    Σ_col φ_i(s)≤q+(r_i−R_i)/(1−R_i).                 (Charge)

Indeed let k count fragments strictly above R_i. If k≤q, sum charge≤q, and the displayed upper is ≥q. If k≥q+1, sum charge≤(q+r_i−k R_i)/(1−R_i)≤q+(r_i−R_i)/(1−R_i). No physical pure entries are assumed.

Partition the type set into low r_i≤R_s, gap R_s<r_i<R_h, high r_i≥R_h. Define

    α_g=Σ_gap π_i (r_i−R_s)/R_s,
    α_h=Σ_high π_i (r_i−R_h)/R_h,
    α=α_g+α_h≥0.

Then Σπ_i r_i/R_i=1+α. On low types charge excess zero. On gap types R_i=R_s and η_i=n a², so the total per-T penalty of the possible excess in Charge is at most

    n a²·R_s/(1−R_s) α_g = 2a² α_g.

On high types η_i=0 exactly because R_i=R_h, so even arbitrarily high margins contribute no charge penalty. This is why the high cap is R_h rather than the safer but penalized R_s.

Set

    U=Σπ_i u_i,   H=−U=a Σπ_i 1/R_i−1,
    U2=Σπ_i u_i², Cbar=Σπ_i c_i=1+2H+U2.

Since R_i≤r_i and Eπ r_i=a, Jensen gives H≥0. Also the exact residual score mean is

    Σπ_i r_i u_i = a−a Σπ_i r_i/R_i = −a α.

Sum the unscored full row price from RowDual per T, using actual full column type-average raw energy q+e, actual margins q+r_i, nonnegative η_i and Charge. The charge subtracts at most qΣπ_iη_i+2a²α_g. Because c_i+λ_i−η_i=u_i², its q contributions cancel precisely to q U2. Thus

    P:=Σ_full row/entry prices/T
      ≥ q U2+e Cbar−E0−2abα−2a²α_g.                (FullPrice)

This is an inequality on actual column entries, not virtual column purifications. It uses only the fixed common full type energy and columns' exact total masses.

## 5. Apply the true covariance cap to the reciprocal score

For any (not necessarily π-centered) type score vector u, full dominated covariance states

    Σ_full rows Y²/T
        ≤ (q+e)(U2−U²)
           +[Σπ_i(q+r_i)u_i]²/(q+a).

This is the exact type-aggregated centered Gram quadratic test, with isotropic comparator (q+e)(diag π−ππᵀ). Here the last mean is qU−aα=−qH−aα. Combining with RowDual and FullPrice, subtract qU2, and use Cbar=1+2H+U2, we obtain

    e(1+H)² ≤ E0+2abα+2a²α_g
                 −q H²+(q H+aα)²/(q+a)
            = E0+2abα+2a²α_g+aα²
                 −[q a/(q+a)](H−α)².                (SpectralDual)

The completed-square term is crucial for arbitrary integer translations; we may discard it nonpositively. This is the true spectral step not available in the fair-only relaxation.

## 6. Clipping penalty is strictly dominated by reciprocal variance

We need a deterministic inequality linking H to the two clipped excesses. Using the exact reciprocal identity

    a/R_i−1=(a−R_i)/a+(R_i−a)²/(a R_i),

and Σπ_i(a−R_i)=Σπ_i(r_i−R_i)=R_s α_g+R_h α_h, gives

    H=(R_s/a)α_g+(R_h/a)α_h
           +Σπ_i(R_i−a)²/(a R_i).

On each gap type R_i=R_s and r_i−R_s≤R_h−R_s, hence its variance contribution sums to at least

    [(R_s−a)²/(a(R_h−R_s))] α_g.

Therefore

    H≥γ_g α_g+γ_h α_h,                                (Reciprocal)
    γ_g=R_s/a+(R_s−a)²/[a(R_h−R_s)],
    γ_h=R_h/a.

Both coefficients exceed one. We record the sharp convenient rational signs:

    K γ_g > a+5b/4,      K γ_h > 5b/4.                (Signs)

These hold for ALL integers n≥3,m≥2. An exact finite algebra certificate is obtained by substituting n=3+x,m=2+y, x,y≥0, in each difference and cancelling rational factors. For Kγ_g−a−5b/4 the numerator has degree (3,4) with descending lexicographic coefficients

    [2,16,48,64,32,12,99,308,428,224,
     22,178,548,768,416,12,75,168,167,78],

all positive, and denominator coefficients nonnegative with positive constant. For Kγ_h−5b/4 the numerator degree (1,2) coefficients are

    [8,27,22,24,76,64],

also positive denominators. These certificates are derived in the independent symbolic verifier. They use the exact γ values, not asymptotic estimates.

Also α is uniformly small by the lower cap:

    R_s α≤R_s α_g+R_h α_h=a−Σπ_i R_i≤a−r0.

Since r0/a=√(K/a)=√(1−b+b/m)≥√(1−b), we have

    α≤ (a/R_s) b/(1+√(1−b)) < b/2.

For the last strict bound, R_s/a≥6/5 for n≥3, and 1+√(1−b)>5/3 since b≤1/7. Their product strictly exceeds two.

## 7. Finish the full exact global upper

Assume e≥E0. SpectralDual with H≥0 and dropping its nonpositive square yields

    K(2H+H²) ≤ 2bα+2aα_g+α².                         (Need)

If α>0, Reciprocal and Signs imply the strict lower

    2K H > 2(a+5b/4) α_g + (5b/2) α_h
          =2a α_g+(5b/2)α.

But α<b/2 makes

    2a α_g+2bα+α² < 2a α_g+(5b/2)α.

This contradicts Need even without its nonnegative KH² term.

If α=0, there is no positive-density actual clipping excess, so R_i=r_i for all positive types. The exact reciprocal identity gives H≥0, and H=0 iff all R_i=a. SpectralDual simplifies to e(1+H)²≤E0 (even with an additional nonpositive q term). Consequently e≤E0 and, under e≥E0, H=0, hence all r_i=a.

This proves not only the unrestricted fair spectral upper but also rigidity of equality's limiting margins: any finite-type bank achieving E0 exactly must have uniform column margins. (No assertion that all physical table entries are pure or Euclidean structure at equality.)

## 8. Limiting table banks and original geometry

For the exact finite-type variational definition actual margins may approximate prescribed limiting type margins. Fix the caps R_i by the limiting margins, including using R_h for a limiting margin exactly R_h. Every chosen cap still strictly exceeds 1/(n+1), so RowDual holds for every actual table with those coefficient labels, regardless of rounding. For a limiting low or gap type the charge bound using actual r_{i,T} is q+max{0,(r_{i,T}−R_i)/(1−R_i)}; its limit is the exact bound in section 4. For high types η=0 exactly. All coefficients fixed and finite on positive limiting types, so actual type count ratios, charge upper bounds, common fair energy and covariance inequality pass to limits directly. The discontinuity in cap choice at R_h creates no ambiguity: it is a deterministic choice by the limiting type, not by individual actual column energy. No exchange of margin or size limits is necessary.

The uniform Euclidean construction is legitimate for all q,n,m: q pure unit rows per column, each residual row n unsplit pieces a and one b, m pieces b per split column, mean a. Every uniform column is symmetrized to the common energy q+E0, with one-type covariance comparator fulfilled as in the established geometry bridge. Thus D≥E and the just-proved upper gives equality. The exact unrestricted leading variational theorem transfers this to the original full multipartite geometric normalized minimum on every integer sequence.

This settles the full equality direction of the depth-two spectral arithmetic conjecture. Its converse at deeper continued-fraction and irrational ratios remains open. The true spectral constraint is mathematically essential: the known improved fair-only banks at n≥4 have exactly the same target arithmetic ratios and are excluded by the SpectralDual quadratic covariance inequality.