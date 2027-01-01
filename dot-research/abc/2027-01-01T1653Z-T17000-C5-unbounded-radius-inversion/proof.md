# Any unbounded allowed-radius set has infinite heavy chromatic number for ordinary balls in R³

## Theorem

Let ℛ⊂(0,∞) be unbounded. For every c≥1 and k≥2 there is a finite set of distinct points in R³, and a finite family of ordinary balls with radii in ℛ, whose strict exact-k traces are not properly c-colourable. At most c different permitted radii are needed for any one such finite construction. The stock can be taken arbitrarily close to a fixed point on a fixed smooth surface. In particular χ_big is infinite even for arbitrarily sparse unbounded radius sets. The complement cases of infinite radius sets accumulating only at zero and/or only from above at finite positive values are not addressed.

The proof uses the separately frozen arbitrary sparse aspect-ratio theorem: any positive ratio set with infimum zero admits, for every c,k, a finite non-c-colourable exact-k strict axis-parallel ellipse trace hypergraph, using at most c distinct ratios. No ratio multiplication or density is required. See T16950 (arbitrary sparse aspect ratios), proof.md.

## 1. Nominal geometry

Fix a>0, put R_0=a/2 and o=(0,0,a). For every allowed target radius R>0 let
    t_0= a²R/(1+2aR),     ρ_R=(R_0-t_0)/(R_0+t_0)=1/(1+4aR).
Then 0<t_0<R_0, and R=t_0/(a²-2at_0). As R ranges through the unbounded permitted set, inf ρ_R=0. Apply the sparse aspect-ratio theorem to ℰ={ρ_R:R∈ℛ}. This selects a finite planar stock U and finitely many strict ellipse witnesses, at most c distinct ratios. Write each ellipse after normalisation as
    F(x,y)=A(x-u)^2+B(y-v)^2-K<0,
    A+B=2, A/B=ρ_R, A,B,K>0.
Its nominal centre height is R_0(B-A)/2=t_0. Let
    C_0=Au²+Bv²-K, D=A²u²+B²v²-C_0.
On the actual saddle define a common stock
    P_δ(x,y)=(δ x,δ y,δ²(x²-y²)/(2R_0)).
For each original ellipse and its prescribed target R we will construct a source ball with centre c_δ=(δ Au,δ Bv,t_δ) and squared radius s_δ²=t_δ²+δ²D. The actual source radius need not belong to ℛ. The inversion pole o must lie strictly outside this source ball, and its inverted ball must have target radius exactly R.

## 2. Exact equation for the source centre

The source ball's pole power is
    G_δ=||c_δ-o||²-s_δ²=a²-2at_δ+δ²C_0 .
It is strictly positive at δ=0, t=t_0, because t_0<a/2. The equation for exactly the desired inverted radius is
    H(t,δ)=t²+δ²D -R²(a²-2at+δ²C_0)²=0.
At (t_0,0) it holds, and
    ∂_t H(t_0,0)=2t_0+4aR²(a²-2at_0)>0.
The implicit function theorem, applied with the real parameter w=δ², gives a smooth local solution t(w) with t(0)=t_0. Thus t_δ=t_0+O(δ²). For sufficiently small positive δ both G_δ>0 and s_δ²>0. Moreover since R>0 and G_δ>0, the squared equation implies s_δ/G_δ=R with s_δ the positive square root. The fixed target R is never approximated. These local choices are made separately for the finitely many witnesses, so they all exist for one sufficiently small common positive δ.

The source power on the selected saddle stock expands to
    ||P_δ-c_δ||²-s_δ²
        = δ² F(x,y)
          + δ²(t_0-t_δ)(x²-y²)/R_0
          + δ^4(x²-y²)²/(4R_0²).
The last two terms are O(δ^4) uniformly over the finite stock and family. Therefore all original strict F-signs hold on actual ordinary source balls for sufficiently small common positive δ.

## 3. True ordinary-ball inversion, not exterior traces

Invert about o with unit inversion radius:
    I(p)=o+(p-o)/||p-o||².
The stock is disjoint from o for small δ (it tends to 0 distinct from o). The source ball has strictly positive pole power G_δ, hence is mapped to the ordinary bounded ball with centre
    C'=o+(c_δ-o)/G_δ,
and radius s_δ/G_δ=R exactly. For every p≠o, direct expansion gives the sign-preserving identity
    ||I(p)-C'||²-R²
       =(||p-c_δ||²-s_δ²)/(G_δ ||p-o||²).
Both denominator factors are strictly positive. In particular this is an ordinary interior ball, not the exterior of a sphere; every trace is strictly preserved, and I is injective on the stock. The non-c-colourable exactly k-uniform hypergraph thus lives on a genuine stock with allowed radii. As δ→0 the stock approaches I(0)=o+(0-o)/a² on the fixed image of the local saddle patch. This proves the claim.

This argument requires an unbounded permitted radius family, no lower bound on its spacing or growth. For example it also handles towers of powers with arbitrarily rapid growth, not just a geometric progression. Together with the preceding below-accumulation theorem, it covers every radius set having either unbounded supremum or a positive finite accumulation point approached from below. It does not establish unbounded colouring for arbitrary infinite sets: a bounded descending sequence tending to a positive value or to zero could evade both theorems. The stronger arbitrary infinite positive-radius conjecture remains genuinely open here. The result is a companion strengthening of the negative 2025 survey Problem 6.5/9.7 answer, not a distinct external problem.
