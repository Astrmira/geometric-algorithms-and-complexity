# A5: the exact first-gap asymptotic dimension-saving threshold is 5+2√6

## Theorem

In the sharp-margin equal-radius multipartite setting of the preceding packets, take c dominant parts of size M=K+1, one smaller part of size K, and old rigid dimension d₀=1+c(M−1). Let c_min(K) be the minimum c for which dimension ≤d₀+K−2 (a first saving of at least one free dimension) is possible. Then

    lim_{K→∞} c_min(K)/K = 5+2sqrt(6).

This closes the constant for the h=1 **asymptotic first-saving** problem. It uses the true Euclidean two-special upper construction proved earlier, and sharpens the previous necessary 9.898 numerical bound to the exact endpoint by a new local second-order certificate around the only equality parameter. Finite exact c_min(K) and arbitrary h or multiple-dimension savings are separate problems and are not asserted.

## 1. Limiting necessary inequalities

The previous refined-affine-deficit and concentration packets already proved the following finite necessary conditions for a first saving. In their notation, disjoint probability supports P,N have the same free barycenter, normalized s means p≤q, total-height parameter θ, maximum N weight ν, and α=c/K, ρ=1+1/K. The compact parameter domain is

    0≤θ≤1, 0≤p≤q, p+q≤1, 0≤ν≤1, q≤ν(1−p).

Put A=αθ²/4, g(ν)=min(ν,ν²+(1−ν)²), z=min(Apq,ρ g/(1+g)), d=max(0,Apq−z−2/K). Define

    X = max(0,[q−(1−ν)(1−p)]/(2ν−1)) when ν>1/2, and X=0 otherwise.

The true scalar z from the common free norm can be bounded above by this z, which only relaxes both inequalities. The finite necessary inequalities are

    F1=A q(1−q+p)−θp/2−2d+sqrt(z(1−θ)) >1,
    F2=A[q−(q−p)X]−θq/2+ρ(1−ν)+1/K−d+sqrt(z(1−θ)) >1.

They arise from two separate exact free-mean deficit aggregations and the sharper sum-of-squared-weights cap. The upper terms are nondecreasing in α and ρ and in the positive-error relaxations, as previously proved. We show that in the limiting form (ρ=1, 1/K=0), at

    α₀=5+2sqrt(6)

one always has min(F1,F2)≤1. Only one parameter tuple can attain equality. In the limiting form d=Apq−z≥0.

Define the convenient constants

    ζ=sqrt(3/2)−1,
    k=1/(4ζ),
    θ₀=4ζ=2sqrt(6)−4,
    α₀=1/(2ζ²),  1−θ₀=2ζ².

The equality tuple is p=q=1/2, ν=1, θ=θ₀. There A=2,z=1/2,d=0 and each F is exactly 1.

## 2. The exterior domain certificate

Outside a neighborhood specified below, a finite exact rational box audit closes the limiting necessary inequalities by the same upper-bounding formulas of the previous packet, now with rational α_upper=9.898979486>α₀ and ρ=1, no positive finite-K errors. This use of the slightly higher α is valid by the proven monotonicity. The exact inequality (α_upper−5)²>24 verifies the enclosure.

We postpone only boxes lying wholly in p≥.4, ν≥.9, |θ−θ₀|≤.1. Rational bounds .898979485566<θ₀<.898979485567 ensure only such boxes are postponed. All other boxes are split or closed by a strict upper F1<1 or F2<1 (or exact domain infeasibility). The run covers the whole closed domain in 35,103 boxes: 9,922 F1, 5,455 F2, 1,260 infeasible, 915 local boxes; maximum split depth 34. This is a fixed exact rational enclosure, not a floating search. The local region is handled next, including its equality point, so no undecided domain remains.

## 3. Analytic normalization at the exact endpoint

At α=α₀ in the local region, write

    p=1/2−a,  q=1/2+b,  θ=θ₀+Δ,  ν=1−ε,
    d₀=a−b,  r=max(a,|Δ|,ε)≤1/10,
    ξ=1/2−z.

Here a≥0, |b|≤a, ε≥0, d₀≥0. Use d₀ as a deviation variable, distinct from the prior deficit d. Since ν≥.9, g=ν²+(1−ν)². The exact cap and product identities are

    ξ ≥ ξ_c = ε(1−ε)/[2(1−ε+ε²)],
    ξ ≥ A[(a−b)/2+ab] − K₀,
    K₀=A/4−1/2 = k Δ+ α₀ Δ²/16,
    ξ = max of these two bounds.

The second term follows from pq=1/4−(a−b)/2−ab. The last follows because z is the minimum of its two bounds. Also in this local region the numerator defining X is positive and ν>1/2; thus

    X−q= ε(1/2+2b−a)/(1−2ε) ≥0.

We will prove that if r>0, at least one of F1,F2 is strictly below one. The point r=0 is exactly the equality tuple.

The concave square-root term admits a *strictly sharpened tangent upper bound* rather than a first-order approximation. Let S=sqrt(z(1−θ)); then

    S = ζ z + k(1−θ) − L_AM,
    L_AM = (sqrt(ζ z)−sqrt(k(1−θ)))² ≥0,
    2L_AM ≥ (kΔ−ζξ)²/[ζ−ζξ−kΔ].

The identity uses ζk=1/4. The last inequality follows by rationalizing the square-root difference and using (sqrt(A)+sqrt(B))²≤2(A+B). This second-order loss is essential near the exact endpoint.

Because d=Apq−z, the two limiting expressions simplify without inequalities to

    F1 = A q(a−b) − θp/2 + 2z + S,
    F2 = A q(1−q) − A(a+b)(X−q) − θq/2 + ε + z + S.

Subtract one and insert the tangent formula; using K₀ and equality of the constants gives

    F1−1 = A q d₀ + θ a/2 − (2+ζ)ξ − (1/4+k)Δ − L_AM,

    F2−1 = −Δ/4 + α₀ Δ²/16 − A b² − θ b/2 + ε
            −(1+ζ)ξ − A(a+b)(X−q) − L_AM.

For an upper bound on either expression we may drop the last nonpositive loss term.

For the **sum**, retain that loss. The ξ product constraint says

    A d₀/2 ≤ ξ+K₀−Aab.

Use this in the expression for d₀(Aq+θ/2); separate (1+2ζ) A d₀/2 and the remainder. Since θ/2−ζA = −Δ/2−ζα₀Δ²/4 and 2ζk=1/2, the linear Δ terms cancel exactly. Straight algebra gives the crucial combined upper bound

    F1+F2−2 ≤ ε−2ξ
       +(1+ζ)k² Δ² − d₀Δ/2 −2A b² −2ζ A a b
       − A(a+b)(X−q) − ζα₀ d₀ Δ²/4 −2L_AM.

Finally ε−2ξ ≤ ε−2ξ_c=ε³/(1−ε+ε²). This combined expression has no uncontrolled first-order positive term. The shared equalities are not discarded as floating residuals.

## 4. Blow up the equality point and certify the entire local neighborhood

When r>0, define bounded normalized variables

    D=Δ/r, E=ε/r, P=a/r, Q=b/r,
    T=P−Q ≥0,  Ξ=ξ/r.

They satisfy D∈[-1,1], E,P∈[0,1], |Q|≤P, and **at least one of D=1, D=−1, E=1, P=1**. This is why the near-equality verification remains small. Define

    θ=θ₀+rD,  A=α₀θ²/4, q=1/2+rQ,

    Ξ_c = E(1−rE)/[2(1−rE+r²E²)],
    Ξ_x = A T/2 − k D + r(A P Q−α₀ D²/16),
    Ξ=max(Ξ_c,Ξ_x),

    J = A(P+Q) E(1/2+r(2Q−P))/(1−2rE).

All denominators are positive on the locally feasible region. Divide the individual tangent bounds by r, omit their respective nonnegative losses, and use

    L1 = A q T+θP/2−(2+ζ)Ξ−(1/4+k)D,

    L2 = −D/4+α₀ r D²/16−A r Q²−θQ/2+E−(1+ζ)Ξ−r J.

If either L1<0 or L2<0 then the corresponding necessary inequality fails. The combined upper bound divided by r² gives

    Lsum = r E³/(1−rE+r²E²)
       +(1+ζ)k² D² − T D/2 −2A Q²−2ζ A P Q
       −J −ζα₀ r T D²/4
       −(kD−ζΞ)²/[ζ−r(ζΞ+kD)].

Here the last term is the lower bound on 2L_AM/r² with a minus sign. If Lsum<0 then F1+F2<2 and again at least one necessary inequality fails.

The exact verifier encloses the normalized boxes of these four cases with r∈[0,1/10], allowing r=0 in the normalized formulas by continuity. It uses generic outward fixed-point rational interval arithmetic at denominator 2^44, including exact square and positive-denominator quotient operations and the max operation for Ξ. Enclose ζ between 224744871391/10¹² and 224744871392/10¹², checking via squares of 1+ζ against 3/2; compute k,θ₀,α₀ by outward arithmetic from these bounds, without substituting a rounded floating value. Intersect |Q|≤P, split weighted-longest coordinates, and close a box if **any** of the upper bounds on L1,L2,Lsum is strictly negative.

Only 704 boxes are needed for the full local radius 1/10: 94 L1 closures, 44 L2 closures, 216 Lsum closures, no unchecked leaf; the other 350 nodes are splits after the four initial boxes. Maximum depth 13. The script throws if any necessary denominator is uncertified positive or any leaf is unresolved. At the equality point r=0 in the actual original variables F1=F2=1 as directly established. Every r>0 in the local region has a strict failing inequality. This solves the boundary issue by blowing up the equality point, rather than attempting to sample an ever-smaller punctured neighborhood in the original coordinates.

## 5. From limiting inequalities to the actual asymptotic theorem

Combine exterior and local certificates: at α₀, min(F1,F2)<1 except exactly at p=q=1/2,ν=1,θ=θ₀. For any fixed α<α₀, the nondecreasing-in-α property gives the same strict inequality away from that tuple; at the tuple, A<2, z=A/4<1/2, and both formulas strictly decrease from 1. Hence there is no limiting parameter tuple with both F1,F2≥1 at a smaller α.

If saving were possible for arbitrarily large K with c/K≤α<α₀, extract a convergent subsequence of the compact parameters. The finite errors 1/K, 2/K, and ρ−1 vanish. The only possible discontinuity in X is at ν=1/2, where X is defined to be zero; X is nonnegative and lower semicontinuous there. Its coefficient in F2 is nonpositive, so F2 is upper semicontinuous, while F1 is continuous. Thus the strict finite necessary inequalities imply both limiting upper expressions at the limit are ≥1, a contradiction. This proves liminf c_min/K≥α₀. The previous true Euclidean construction proves limsup≤α₀, so the limit exists and equals 5+2sqrt(6).

This is the exact asymptotic first-gap threshold, neither an assertion of equality c_min(K)=ceil(α₀K) at finite K nor a theorem about larger gaps or simultaneous multiple savings. The earlier explicit finite lower bounds remain valid; the blow-up certificate resolves the limiting constant rather than pretending those finite bounds were already exact.

## Reproduction

verify.mjs contains both rational audits, including exact square checks for the constant enclosures and α_upper. replay.json records their node and closure counts; both cover their full respective domains. The proof of the finite necessary inequalities and physical upper construction remains in the preceding A5 packets. Here the exterior audit and analytic normalized local inequalities are independent complete pieces of the proof.
