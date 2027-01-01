# Universal linear upper bound by distance to the full arithmetic zero set

This extends the stability bound at a fixed isolated equality phase to all ratios simultaneously, with an absolute constant independent of the first two continued-fraction quotients and of the integer translation q. It complements the independent global polynomial strict-separation theorem. For q≥1 and 0≤a≤1 let

    Z={0,1} ∪ {1/n:n≥1} ∪ {m/(nm+1):n≥1,m≥2},
    d(a)=dist(a,Z),    G_q(a)=D(q+a)−E(q+a).

Then

    0 ≤ G_q(a) ≤ 10 d(a).

At every equality phase this is exact zero. The global lower theorem separately gives c_q d(a)^122≤G_q(a); no claim of a universally sharp lower exponent is made.

## 1. Adjacent arithmetic brackets

If a is not in Z, let n=floor(1/a), b'=1−n a, m=floor(a/b'), so n,m≥1, and define

    a_L=m/(nm+1),    a_U=(m+1)/(n(m+1)+1).

The strict inequalities a_L<a<a_U follow from m<a/(1−na)<m+1. These are adjacent points of Z: inside the interval (1/(n+1),1/n) any equality phase has first quotient n and a depth-two fraction m'/(nm'+1) with m'≥2, arranged strictly increasingly by m'. The possible lower endpoint a_L for m=1 is the reciprocal 1/(n+1). Thus d(a)=min(a−a_L,a_U−a). Their spacing is

    a_U−a_L=1/[(nm+1)(n(m+1)+1)].

If the closer endpoint is a_U, the already established monotonicity of D and 3-Lipschitz bound of E immediately give G_q(a)≤3(a_U−a)=3d(a).

It suffices to handle a=a0+δ where a0=a_L, δ=d(a), and

    0<δ≤(a_U−a_L)/2 < b²/2,   b=1/(nm+1).

Write K=n a0²+b², E0=a0 K. If m=1, the base a0=1/(n+1) has E0=a0²; the unrestricted single-column cap gives D(q+a)≤q+a², while E(a)≥E0 by monotonicity. Hence G≤a²−a0²≤2δ. Below take m≥2.

## 2. n=1,2: scalar dual with an absolute positive coefficient

Take any actual dominated-fair finite-type competitor of common full energy q+e. If e≤E0 then G contribution is nonpositive since E(a)≥E0; otherwise every full margin q+r_i has residual r_i>sqrt(E0), by the monotone single-column cap. Thus the scalar row-price/column-price duals at the FIXED BASE a0 apply with their original coefficients to these actual full margins even though their mean is q+a0+δ.

For n=1 use unrestricted-uniform-phases-m-over-mplus1.md and its independent coefficient estimate in pure-residual-uniform-phases-fragment-price-dual.md. Every coefficient c_i≥a0−b≥1/3, including the upper c_* = c(1). For n=2 use unrestricted-inverse-n2-uniform-phase-exact-dual.md: all c_i≥c_*>2a0²≥8/25, including the high, middle bridge and low branches (the latter have c_i>A_s>c_*). Both base slopes β=2b−3K lie in (−3,0), since K≤1. Summing the actual row/column dual, with its original fixed-type limiting convention, yields

    0≥β δ + (e−E0) Σπ_i c_i.

Consequently e−E0≤(75/8)δ<10δ, uniformly over both infinite families and q. Branch jumps and finite type limiting errors are handled exactly as in those full dual proofs.

## 3. n≥3: uniform perturbation estimate for the full clipped reciprocal covariance dual

Use the fixed base a0,b,K,E0 and R_s=2/(n+2), R_h=2/(n+1) of unrestricted-all-depth-two-clipped-reciprocal-spectral-dual.md. Assume e>E0 as above. All limiting residual margins r_i≥sqrt(e)>r0=sqrt(E0)>1/(n+1). Define the same clipped caps R_i, reciprocal score u_i, α_g,α_h,α, H from that proof. Its row and charge bounds do NOT depend on the actual mean being a0. With actual mean a'=a0+δ the exact shifted identities are

    Σπ_i r_i u_i=δ−a0 α,
    H'=H+δ/a0≥γ_g α_g+γ_h α_h≥0,
    γ_g=R_s/a0+(R_s−a0)²/[a0(R_h−R_s)],
    γ_h=R_h/a0.

The proof of the latter is the same reciprocal identity with mean error −δ/a0. Moreover R_s α≤a'−r0. We need the base strict bound α<b/2 to remain true throughout the entire nearest-lower half-gap; importantly, a uniform bound on δ/a0 is not assumed without proof.

Since r0/a0=sqrt(1−b+b/m), δ≤b²/2 and a0=m b,

    α/b≤(a0/R_s)[(1−1/m)/(1+sqrt(1−b+b/m))+1/(2m)].

For n≥3,m≥2, b≤1/7, a0/R_s≤5/6, and sqrt(1−b+b/m)≥sqrt(6/7)>9/10. The bracket is at most (1−1/m)(10/19)+1/(2m)≤10/19. Therefore

    α/b≤25/57 < 1/2.

This bound is uniform even for n,m→∞. Also 0<δ/a0≤b/(2m)≤1/28. Since every R_i>1/(n+1) and a0<1/n,

    0<1+H=a0 Σπ_i(1/R_i)<(n+1)/n≤4/3.

The true covariance upper combined with the full shifted row-price bound gives the exact inequality (the same calculation as the isolated cusp proof)

    e(1+H)² ≤ E0+(K−2b)δ+2a0 bα+2a0²α_g
                     −qH²+(qH+a0α−δ)²/(q+a').

Put v=a0α−δ. Completion of the square gives

    −qH²+(qH+v)²/(q+a') = v²/a'−[q a'/(q+a')](H−v/a')²
                         ≤ v²/a'.

Since α≥0 and δ>0,

    v²/a' ≤ a0 α²+δ²/a' ≤ a0 α²+δ.

Here K≤a0≤1, while e≤a' by row-square cap. Replacing H by H' changes the left side by

    e[(1+H')²−(1+H)²]
       = e(δ/a0)[2(1+H)+δ/a0]
       ≤ (29/28) δ (8/3+1/28) < 3δ.

Consequently

    e(1+H')² ≤ E0+2a0bα+2a0²α_g+a0 α²+5δ.

The original exact base Signs inequalities Kγ_g>a0+5b/4, Kγ_h>5b/4 and α<b/2 imply

    E0[(1+H')²−1] ≥ 2a0bα+2a0²α_g+a0 α²,

strict when α>0, nonstrict sufficient when α=0. Indeed H'≥γ_gα_g+γ_hα_h≥0 and the linear part 2E0H' already dominates by those Signs. Since e>E0, subtract the common penalty and conclude e−E0≤5δ. The actual type-limit convention (caps fixed by limiting type, not individual rounding) is unchanged.

Taking suprema over legitimate finite-type competitors gives D(q+a)≤q+E0+5δ. Since E(a)≥E0, G≤5δ in this branch. Together with the other branches proves the absolute universal bound 10d(a).

## 4. Scope

This distance estimate does not claim the lower power 122 is optimal; the previously proved isolated proper phases have genuine two-sided linear cusps with phase-dependent constants, while reciprocal accumulation has a much smaller cubic left envelope. The present result is simply a rigorous universal upper bound by the nearest arithmetic equality phase. It is uniform across all ratios and integer translations, as opposed to a generic Hölder estimate for D. The underlying covariance condition is essential in the n≥3 case; no uniform pure-core reduction is assumed.
