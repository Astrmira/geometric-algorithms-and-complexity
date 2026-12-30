# Improved thin-ellipse commensurate transfer by an exact angular parametrization

Retain the precise scope and notation of the preceding conditional transfer: physical fixed ellipse semiaxes a≥b, aspect κ=a/b, first-axis normalization, periodic normalized stock P of density ρ, a real vertical period h>0, and all horizontal coordinates on a common grid x0+δ Z. Let T≥h/(2δ). The earlier approximation θ=t/κ is unnecessary. Instead take the actual orientation

    θ=arctan(t/κ),   −∞<t<∞.

This cancels the leading cubic shear error exactly. Define

    z(κ,T)= T sqrt(T²+1) / [κ sqrt(κ²+T²)],
    L(κ,T)=(sqrt(z(κ,T)²+4)+z(κ,T))/2.

Then simultaneous full-rotation weak piercing of the closed fixed ellipse by such a stock implies

    ρ ≥ 1/[2 L(κ,T)²].                               (1)

In particular the simpler bound

    ρ ≥ 1/[2(1+(T²+T)/κ²)²]

also holds. Thus the earlier conditional thin-limit conclusion improves from h/δ=o(κ^(2/3)) to **h/δ=o(κ)**. No assumption of such commensurability is made for unrestricted thin-ellipse stocks, so (1) is not an unconditional full-rotation asymptotic result.

For a finite local angle palette, if for every t∈[-T,T] some allowed orientation θ has u=κ tan θ with |u−t|≤γ and |u|≤T+γ, using representative θ∈(−π/2,π/2), then

    ρ ≥ 1/[2 L(κ,T+γ)² s(γ)²],     s(γ)=(γ+sqrt(γ²+4))/2.  (2)

The supporting normalized shear period is unchanged. Under h/δ=o(κ) and γ→0 this also yields conditional thin-limit normalized liminf ≥1/2. All bounds are valid for open source piercing as well.

## 1. Exact cancellation and singular value

Let c=cosθ=1/sqrt(1+(t/κ)²)>0, v=sinθ=(t/κ)c. With

    M=[[c,v/κ],[-κ v,c]],    S_t=[[1,0],[-t,1]],

direct multiply the inverse normalization:

    S_t M^(-1) = [[c,−v/κ], [κv−t c,c+tv/κ]]
               = [[c,−v/κ], [0,1/c]].

The lower-left entry is literally zero by the chosen actual angle, and both matrices have determinant one. For C=S_t M^(-1),

    tr(C^T C)−2 = c²+c^(-2)−2+v²/κ²
                 = [t⁴+t²]/[κ²(κ²+t²)].

For a determinant-one real 2×2 matrix with singular values s,s^(-1), its Frobenius-square minus two equals (s−s^(-1))². Therefore the exact operator norm of C is L(κ,|t|), and it is nondecreasing with |t|: the squared z expression is increasing with t². This proves the stated uniform inflation radius. The simpler estimate follows from |c−1|≤t²/(2κ²), |c^(-1)−1|≤t²/(2κ²), and |v/κ|≤|t|/κ².

We emphasize that the chosen actual angle exists for any finite t. It is not necessary to approximate sin and cos by a nonuniform Taylor truncation.

## 2. Periodicity and finite angle meshes

For each p∈P, p_x=x0+δk, so S_(t+h/δ)p=S_t p+(0,−(h/δ)x0−hk). Because vertical h is a real stock period, each column's vertical set is mapped bijectively to itself under the integer extra shifts. Hence the two sheared stocks differ by only a common vertical translation. The interval |t|≤T contains a representative of each shear equivalence condition.

The full-rotation source cover gives ||M(p−c0)||≤1 for a suitable actual p and every normalized center. The matrix of §1 gives ||S_t(p−c0)||≤L(κ,T) throughout the shear window. Thus by periodicity the stock covers disks of radius L(κ,T) after every real shear. Uniform downscaling by this radius commutes with the shears and raises density by the radius squared. The exact arbitrary-periodic all-shear optimum 1/2 yields (1).

For an allowed angle with u=κ tanθ close to t, use S_t=S_(t−u) S_u. Its first factor has exact singular norm s(|t−u|) because tr(S_d^T S_d)−2=d² and det=1. The second relative matrix against the actual M_κ(θ) is precisely the triangular matrix in §1 at u. Product norm is bounded by s(γ)L(κ,T+γ), giving (2) by the same periodic argument.

## 3. Exact controls and scope

This strictly improves the earlier linear-argument angle estimate while retaining the same commensurability restriction, and extends the finite local angle mesh statement. The condition involves actual normalized horizontal common spacing and actual vertical period; mere rational coordinates without a bound on their ratio do not imply it. The result is for periodic full-plane weak piercing, not finite-center all-shear piercing of a horizontal continuum. The exact algebraic replay checks literal matrix cancellation, determinant and trace/singular formulas for a range of aspect/shear pairs, monotonicity bounds, and compares the improved lower to the previous linear-angle error. The preceding transfer's independent actual stock-period identity controls apply unchanged.
