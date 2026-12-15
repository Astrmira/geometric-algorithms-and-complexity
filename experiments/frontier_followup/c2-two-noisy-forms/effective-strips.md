# Moving Darboux pairs: inverse-Ackermann order for every fixed p>12/5

Under precisely the hypotheses of [the curved-strip theorem](uniform-strips.md)
(hereafter P), the same conclusion holds for **every fixed p>12/5**:

    δ ≤ K γ^p    ⇒    τ ≤ C_{K,p} min(N, R [1+α(R)]).

In particular the former open endpoint 17/7 is included. We do not
include 12/5, classify the remaining budgets or settle general
short-coordinate C2. As before, for budgets O(γ^p) for some such
fixed p but not O(γ³), the worst order is Θ(R α(R)) by the
[fixed-scroll transfer](guarded-scroll.md).

The changes are: choose the strip width after identifying the
dominant residual term, use the **entire row norm** of the cheap
coordinate, and eliminate the second parameter derivative by the
already present squared-radius coordinate. In the last step a
new coefficient enters the slab normal. We check explicitly that
it cannot cancel the large coefficient which pays for the slab.

## 1. Power estimates

Use rational p=5/2−ε with 0<ε<1/10. Keep P §§1–3 notation, including
the real power cuts a,b,c,q,f and k-defined rows Y,Z. The argument
through P (3) is unchanged since it only requires p>2. In I the
same first move has power at least 5/4−5ε/2>1. In II it has power
at least 3/2−3ε>1. Thus both parts of P (2) apply, and all estimates
through P (4) hold. The new strip power j is chosen as follows.

**I.** We claim 3(1/2−a)<f. If D=4a we have 3a≥3/2−ε by P (3)
and f≥1/4−ε/2>ε. For D=2a+b, we have b≥2a, a+b≥3/2−ε and
a≥1/2−ε. Thus r=b, and the first inequality of P (3) gives

    f ≥ 1/4−ε/2−a+b/2 ≥ 1−ε−3a/2,
    f−3(1/2−a) ≥ 3a/2−1/2−ε ≥ 1/4−5ε/2 > 0.

Choose rational 1/2−a<j<f/3. The strip approximation by the L row
in P §4 now works exactly as there: 2a+2j>1, 2a+f>1, and 3j<f.

**II.** Here b≥1−ε, f≥1/2−ε, c+f≤1, a≤c−f≤2ε and q≥1−2ε.
The only uses of small ε in P §3 are covered by

    2ε < f,       c+2f ≥ 3/2−3ε > 1,       q+f ≥ 3/2−3ε > 1.

So P §3 applies, including that when w is cheap we can assume
P (6), with g≤max(0,1−c−f)≤2ε. When d is cheap set g=0 as there.
Choose rational ε<j<f/3. Most importantly

    [u/‖Y‖] ≤ c+a ≤ 1/2+3ε < b,

since ‖Y‖=O(1/s). We therefore have **m=v/‖Z‖** and [‖Z‖]=q−b.
This lets us replace q by b in the error budget. The following
strict inequalities will account for all the terms:

    b−g+3j > 1,      b+j > 1,      b−g+f > 1,                         (1)
    b−g−2a ≥ 1−7ε > 0,       b−g−c−a ≥ 1/2−5ε > 0.                  (2)

Indeed the first two use 1−b≤ε, g≤2ε, j>ε, and the third uses
f≥1/2−ε>3ε. For the last inequality use b−a≥1−2ε from P (4).

## 2. A moving affine row with third-order contact in II

Use P §§2,4's implicit patches, rational approximating k-scales
S,U₀,V₀ and rescaled coordinates ξ,ω,d̃, with D̃=L/S²,
|ω|≤B₀=γ^(−2η), l=γ^j. Use the same κ,σ for the differential
strip condition; 3j<f suffices. Take the approximation tolerance
η>0 rational smaller than 1/200 of every positive gap in (1),(2),
f−3j and the other strict power comparisons. As there, let J₀=1 if
d is cheap and J₀=γ^(g'+4η) with |g'−g|<η if w is cheap, imposing
|d̃_ω(ξ,0)|≥J₀ in the latter case.

At the current ξ, along ω=0, impose the bounds

    |d̃_ω|, |d̃_{ξξ}|, |d̃_{ξξξ}|, |D̃_{ξξξ}| ≤ γ^(−6η),
    |D̃_{ξξ}| ≥ γ^(6η),        |d̃_{ξω}| ≤ γ^(g'−6η),

taking g'=0 for d cheap. These hold by the bounded-w derivatives
of P §2, P (6) and the limiting identity D₀=T₁² with second
derivative 2. The losses under the diagonal changes are at most
γ^(−5η) in either direction. Uniformly in ω impose also

    |D̃_ω|, |d̃_{ωω}| ≤ γ^(f'−6η)

for rational |f'−f|<η, valid by P (5). All are ordered-field
conditions over k, so they hold on a k-defined open interval
containing ξ after the same restriction as in P §4.

Take any subinterval of length ≤l there. At (ξ₀,0), ξ₀ in that
subinterval, set λ=d̃_{ξξ}/D̃_{ξξ}, so |λ|≤γ^(−12η). With a star
for evaluation at that center, use the affine row

    P₀ = d̃ − d̃* − d̃_ξ* (ξ−ξ₀) − d̃_ω* ω
          − λ [ D̃ − D̃* − D̃_ξ* (ξ−ξ₀) ].

Note the absence of D̃_ω* in this formula: we bound the entire
vertical change of D̃ as an error. On ω=0 the row vanishes through
order two at ξ₀, costing O(l³ γ^(−18η)) by Taylor. The vertical
variation contributes at most a constant times

    l B₀ γ^(g'−6η) + B₀² γ^(f'−6η) + γ^(−12η) B₀ γ^(f'−6η),

using respectively the variation of d̃_ω(ξ,0), vertical curvature
of d̃ and the change of D̃. Multiply by V₀ if d is cheap, and by
−V₀/d̃_ω* if w is cheap. The resulting row has Z coefficient one
in the unscaled basis 1,t,L,Y,Z. After dividing its evaluations
by ‖Z‖, the powers of the errors are at least

    b−g+3j−40η,       b+j−40η,       b−g+f−40η,

with the last covering both terms involving f'. This follows from
[V₀/‖Z‖]≥b−η and [1/J₀]≥−g−5η. They exceed one by (1).

We check the norm in the **original** chart H, not in this basis.
Write π for the coefficient projection discarding 1 and t. Then
‖πZ‖≥c₁‖Z‖ with a positive standard c₁: the 1,t coefficients
are bounded from A §2 of [the five-scale proof](uniform-seven-halves.md)
and the y,z part has norm bounded below. After the same division
by ‖Z‖, the projected contributions from the other rows have norms
bounded by a constant times

    (V₀/(J₀ ‖Z‖)) [ γ^(−12η)/S² + γ^(−6η) ‖Y‖/U₀ ].

This includes both orientations: with w cheap the Y coefficient
before the common multiplier is just 1/U₀, with d cheap it has
the extra factor −d̃_ω*. The two powers are at least
b−g−2a−30η and b−g−c−a−30η since ‖Y‖=O(1/s). Both are strictly
positive by (2). Thus neither the new L contribution nor the Y
contribution can cancel πZ. The normalized row has norm bounded
below and evaluations o(γ) on the entire strip. As at the end
of P §4 this gives a physical 3-flat to error O(γ).

All other requirements of [the strip criterion](exceptional-strips.md)
are unchanged. This contradicts escape also in II and proves the
stated bound.

Run `python3 -B effective_strips.py | diff -u EFFECTIVE-CHECK.txt -`
alongside P's tests. The script checks the new power bounds on
rational polytope vertices and the second-order cancellation
algebra. It is not a formal proof.
