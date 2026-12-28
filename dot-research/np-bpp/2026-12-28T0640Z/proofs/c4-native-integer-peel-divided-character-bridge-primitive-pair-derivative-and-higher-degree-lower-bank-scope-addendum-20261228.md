# Scope addendum to integer-peel divided character bridge: primitive pair derivatives and general degree h

Frozen C4 2026-12-28. Companion to `c4-native-actual-GF2-inhomogeneous-degree3-sparse-selected-lower-bank-saturation-N40320-192-gain-integer-2adic-parity-character-bridge-proof-20261228.md` (19,603B). No new raw or same-stock computation. Clarifies exactly why numerical equality of N40320 squarefree residual6235 does NOT follow from the once-divided bridge, and extends that bridge to higher degree. No generic equality or solver claim.

## 1. Primitive signed pair identities often land in ORIGINAL quadratic span

Assume verified integer reconstruction error x_v^B=x_v^R+2D_v with D_v integer combinations of actual δ functions, previous proof. In original Boolean material vars write chi_v=1−2x_v. A standard signed pair collision is chi_i chi_j = σ chi_k chi_l, σ∈{±1}, with constant/lower character included via * as appropriate. The primitive formal polynomial can be taken
      P=(chi_i chi_j−σ chi_k chi_l)/2
because its coefficients in x are integer (constant numerator 1−σ even, linear coeffs multiples2, degree2 multiples4 before /2). Standard square identity native P=x_v²−x_v. Both vanish on all parity-chart Boolean words when actual collision appropriate.

After once division of Boolean-reduced P(x^R) by2 as in earlier theorem, the mod2 image is sum_v (∂P/∂x_v)(x^R) mod2 times D_v mod2. For these standard primitive pair collisions, coefficients of distinct-index degree2 monomials in P even, and any square derivative has factor2. Thus every derivative modulo2 is CONSTANT (may be zero; repeated labels combine exactly). Native square derivative2x_v−1 likewise constant mod2. Consequently their once-divided images actually lie in ORIGINAL span{δ_r}, not necessarily NEW degree3 cancellation lower space. Using unnormalized chi-product difference can be even weaker (another factor2).

The earlier bridge for ANY integer-coefficient polynomial identity remains valid; integer saturated combinations of parity identities may have odd distinct-pair coefficients, giving affine nonconstant derivatives and possibly additional δ·affine consequences. But no assertion such combinations span full rational leading space with rank intact after ONE further division. If further divisions required, second-order products D_vD_w can survive after dividing and mod2; might need degree4+ proof and careful cancellation. Thus actual N40320 equality real squarefree rank320 vs GF2 lower320 is a numerical observation; even this primitive-identity nuance shows why one cannot simply match basis rows through first division. No stock scan to test stronger saturation.

## 2. General degree-h once-divided inclusion

Let P any integer polynomial of total degree<=h (h>=1) identically zero on ALL actual GF2 parity-chart words x^B, not just true exact targets. Expand P(x^R+2D) by binomial/Hasse coefficients. Modulo4 as integer-valued functions on Boolean free t,
      0 = P(x^B) ≡ P(x^R)+2 sum_v (∂P/∂x_v)(x^R) D_v   (mod4),
because every term with at least two selected error factors 2D divisible4. Ordinary first derivative has integer coefficients; higher terms do not require factorial division. P(x^R) integer polynomial degree<=h before Boolean reduction; even-valued on cube by equation, hence unique multilinear integer ANF coefficients even (Möbius differences). Divide Boolean-reduced P(x^R) by2 and reduce mod2:
      P(x^R)_Boolean /2 mod2
          = sum_v (∂P/∂x_v)(x^R) mod2 · D_v mod2.
Each derivative composed with integer affine real chart has degree<=h−1; each D_v mod2 linear combination actual quadratic δ. Thus RHS belongs selected proof span of δ multiplied by all squarefree monomials degree<=h−1 (Boolean product reduction), max degree h+1. LHS has degree<=h, so it lies intersection of that selected degree-(h+1) proof span with lower degree<=h. This is a rigorous one-sided inclusion for integer real peel/certified error identity, no generic rank preservation. It does not require computing full higher monomial grid if a selected sparse proof space already known; encoding proof coefficients and closure properties separate.

For h=2 reduces previous bridge. For higher character products, primitive coefficient 2-adic valuations may cause high top degrees to vanish on first reduction, further strengthening need for saturation analysis. No assertion of equality of real/GF2 graded symbols or full bounded-degree polynomial calculus. All actual source and rank measurements remain as prior frozen note.
