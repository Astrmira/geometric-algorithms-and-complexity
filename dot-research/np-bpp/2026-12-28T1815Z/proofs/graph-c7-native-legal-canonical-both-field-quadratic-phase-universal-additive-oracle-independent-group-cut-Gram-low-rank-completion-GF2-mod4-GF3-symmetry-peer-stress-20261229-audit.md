# Independent audit of the BOTH-field canonical legal quadratic additive phase oracle

Root/C7 theorem: deterministic additive approximation of the phase expectation for any verified pair of GF2 and GF3 quadratics on legal independent binary/ternary groups represented canonically in **both** fields. This note is independent conceptual and finite stress audit, not duplicate new theorem ownership. The approximation concerns arbitrary quadratic phase expectation, not arbitrary target existence unless a separately justified positive mass is available.

## 1. Domain and local mixed phase bound

A binary group has legal states 0,1 (one coordinate in each field); a ternary group has legal states 00,10,01 (two indicator coordinates in each field). Uniform independent groups. The same actual mode is encoded in both fields. Consider phase ζ(x)=(-1)^{Q_2(x_{F2})} ω^{Q_3(x_{F3})}, with verified field-specific ordinary quadratic polynomials and primitive cube root ω. Each group state's legal coordinate vectors affinely span its ambient dimension in both fields.

For any fixed local linear frequencies from the two fields, if a frequency in one field is nonzero, its character is nonconstant on the legal group. Multiplication by a foreign-field character cannot make all values equal: their ratios lie respectively in order2 and order3 roots, with trivial intersection. Mixed local values are sixth roots of unity. On a binary group two distinct sixth roots average magnitude≤√3/2. On a ternary group three not-all-equal sixth roots have average magnitude≤√7/3 (worst two equal and third adjacent root; if all three distinct no larger). Both are <0.9. This bound holds independently of the other-field coefficient.

## 2. Rank-s affine atom bound on legal groups

For either field, any system of s independent affine linear equations on legal group coordinates has point probability≤(2/3)^s, including probability zero of incompatible RHS. Process group images in the system's output linear span, building cumulative spans. The rank increments per group are 0,1,2 and sum s. Reveal group modes in reverse order. After later modes fixed, the image of the current group must hit a prescribed quotient of the earlier cumulative span. Rank1 nonzero local linear map has maximum atom≤2/3 (binary≤1/2); rank2 possible only ternary and injective on its 3 affinely independent legal points, atom≤1/3≤(2/3)^2. Rank0 no penalty. Conditional independence of untouched groups gives product bound. No assertion their output coordinates are independent random values.

## 3. High cross-cut rank gives small phase bias

Split groups into two shores A,B. Each field quadratic decomposes into self phases on each shore and a cross bilinear form. The self phases have unit magnitude, so bound the normalized cross kernel operator M between uniform legal product spaces; phase expectation is a bilinear inner product of unit vectors and has magnitude≤||M||. For fixed two left-mode words x,x', row Gram kernel E_y M(x,y)conj M(x',y) factors over right groups. If chosen-field cross frequency difference is nonzero on a right group, local mixed average abs≤0.9; foreign field cannot undo it.

Let r be rank of chosen-field cross matrix, or any independent rank-r selected minor. Choose r independent coordinate output linear forms (pivots) on left feature variables. At least half of the nonzero pivot coordinates are in distinct right groups (each group has at most2 coords). Set c'=√0.9<0.95. Gram absolute kernel≤(c')^{#nonzero pivot forms on difference}. For fixed x and uniform x', expand product over independent pivot forms as ∏[c'+(1−c')1[form difference=0]]. The rank-s atom bound applies to every subset of independent pivot forms, conditionally on this fixed RHS. Thus normalized absolute row sum ≤[c'+(1−c')·2/3]^r≤(59/60)^r. The normalized Gram is Hermitian, Schur bound gives operator norm≤max absolute row sum; hence ||M||≤(59/60)^{r/2}≤(199/200)^r. This last conservative 0.995 constant is valid; replacing by 0.99 would not follow from only the coarse 0.9 local bound (although sharper local constants may allow).

Choose deterministic integer threshold T such that (199/200)^T≤τ, e.g. compute repeated rational multiplication and compare exact τ. T=O(1+log(1/τ)), no floating threshold. If any field has found group-disjoint cross minor rank≥T, choose cut separating its row and column groups, omit the phase expectation with additive error≤τ. It is not an exact zero conclusion.

## 4. Greedy low-rank symmetric completion over both fields

For each field use polar matrix B (symmetric; GF2 alternating initially). Greedily select row indices I and column indices J, equal count r, all touched groups disjoint across shores, growing by any unused pair i,j from different groups whose Schur complement entry is nonzero, so M=B[I,J] remains invertible. Start empty. If reaches T, use high branch. Otherwise stop. Maximal under this greedy extension suffices, no globally maximum minor needed.

Remove all groups touching any selected row or column, at most 2r groups and at most4r feature coordinates. On remaining coordinates W put C=B[W,J] M^{-1} B[I,W] (zero if r=0), exact rank≤r. Greedy stop ensures C_ij=B_ij for every two unused coordinates in distinct groups (otherwise Schur entry would extend minor). Therefore C−C^T is block diagonal in remaining groups, since B symmetric offblock.

GF3: S_W=(C+C^T)/2 symmetric rank≤2r, agrees at every offblock position. Within-group changes allowed.

GF2: C+C^T is alternating block diagonal of rank≤2r. Each nonzero skew-defect block is 2×2 and rank2, so at most r such blocks. In each change ONE offdiagonal entry of original C to match the transpose counterpart. Other entries untouched. This adds matrix rank≤r directly to rank≤r C, hence symmetric patched S_W rank≤2r (no need an extra preliminary symmetrization or 3r bound). Restore original B entries in all touched rows/columns to form full symmetric S; difference to zero-padded S_W has support in rows or columns of at most4r coordinates, rank≤8r. Thus rank S≤10r in either field, and S differs from B only within groups. GF2 S may have nonzero diagonal, which the next mod4 lift handles. All ranks/identities exact.

## 5. Exact low-rank phase expansion and local correction

GF3: let Δ=S−B. Add local within-group ordinary quadratic (1/2)x^T Δ x to Q_3, so corrected Q'_3 polar S. On radical of S, its derivative is linear; subtract a linear extension of the radical derivative to get a quadratic function invariant under radical translations. Thus corrected phase is a fixed linear character times a function of rank(S) linear coordinates, with exact Fourier expansion on that finite quotient. Original phase obtained by multiplying back local correction phases (inverse sign), factoring per legal group.

GF2: work in Z/4 phase exponent
 P(x)=2 Q_2(x)+Σ_i Δ_ii x_i+2Σ_{i<j}Δ_ij x_i x_j mod4.
The correction indices lie within groups because Δ has zero cross-group entries. Interpret bits as integers for mod4 terms. Under XOR addition, diagonal linear correction derivative −2Δ_ii x_i h_i≡2Δ_ii x_i h_i mod4, offdiag terms give symmetric polar2Δ, and 2Q_2 gives polar2B. Thus P(x+h)-P(x)-P(h)+P(0)=2 x^T S h mod4, exact nonclassical quadratic identity. On radical of S, derivative P(h)-P(0) is an additive homomorphism from elementary 2-group to Z4, hence even (order divides2). Subtract 2 times a GF2 linear extension of it; remaining function invariant under radical translations. Its phase i^P expands exactly over the quotient of ≤rank(S) binary coordinates, coefficients in Q(i) plus the linear sign shift. Multiply inverse local mod4 corrections to recover original (-1)^Q2.

If both low-branch ranks r_2,r_3<T, enumerate exact quotient Fourier terms at total ≤2^{10r2}3^{10r3}. For each pair of linear frequency terms, multiply all phase correction and character factors inside each actual legal group; its average over 2 or3 modes computed exactly in Q(i,ω). Product across independent groups, sum quotient terms, gives exact phase expectation. No assumption field-specific encoded variables independent of each other within group. Algebraic number representation fixed degree cyclotomic field, coefficient bit sizes polynomial in N+log τ^-1 for low-branch enumeration. Time poly(N,τ^-1) since r<T=O(log1/τ). This is the exact low branch; high branch additive omission. Prefix concrete mode pin keeps same canonical class and rank argument. No nonnative PRG theorem.

## 6. Independent finite stress

Independent 120 small random verified quadratic pairs on legal 2/3-mode canonical groups. Exact GF2/GF3 greedy minor acquisition, symmetric completion checks (offblock equality, rank≤10r), exact radical derivative cocycle checks and GF2 even radical derivative, exact legal phase reconstruction by corrections. For each full legal product, direct original mixed phase expected norm² computed in Z[ω] using signed roots (integer coefficients a+bω has norm²=a²-ab+b²), checked exactly against (199/200)^{2r}. No floating norm comparison. Results:
{
  "banks": 120,
  "completionChecks": 240,
  "radicalChecks": 4160,
  "legalProfiles": 4964,
  "dampingChecks": 120,
  "maxMinor": 2,
  "maxCompletedRank": 10
}

Additional independent legal rank-atom checks and high rank product controls. Atom matrices independent actual output forms random over either field, exact full legal product count, compare integer inequality maxatom≤(2/3)^s. High-rank control: r disjoint pairings of ternary legal groups, both field cross forms use identity on the pair coordinates, so per pair 7 of9 assignments have cross dot0, two have dot1 and mixed phase −ω. Sum7−2ω, norm²67, mean norm²67/81. Full cross rank2r in each field, group-disjoint greedy minor r, exact product norm²(67/81)^r. All measured bounds checked by integer exponent comparison:
{
  "atom": {
    "cases": 197,
    "legalProfiles": 7962,
    "maxRank": 6,
    "tight": 9
  },
  "high": [
    {
      "r": 8,
      "groups": 16,
      "fieldCrossRank": 16,
      "greedyGroupDisjointMinor": 8,
      "exactNormSquared": "67^8/81^8",
      "numericMagnitude": 0.4681220899496621,
      "bound": 0.9606930435754368
    },
    {
      "r": 16,
      "groups": 32,
      "fieldCrossRank": 32,
      "greedyGroupDisjointMinor": 16,
      "exactNormSquared": "67^16/81^16",
      "numericMagnitude": 0.2191382910988395,
      "bound": 0.9229311239742362
    },
    {
      "r": 32,
      "groups": 64,
      "fieldCrossRank": 64,
      "greedyGroupDisjointMinor": 32,
      "exactNormSquared": "67^32/81^32",
      "numericMagnitude": 0.04802159062571973,
      "bound": 0.8518018596003469
    },
    {
      "r": 64,
      "groups": 128,
      "fieldCrossRank": 128,
      "greedyGroupDisjointMinor": 64,
      "exactNormSquared": "67^64/81^64",
      "numericMagnitude": 0.002306073166224213,
      "bound": 0.7255664080186092
    },
    {
      "r": 128,
      "groups": 256,
      "fieldCrossRank": 256,
      "greedyGroupDisjointMinor": 128,
      "exactNormSquared": "67^128/81^128",
      "numericMagnitude": 0.000005317973447979365,
      "bound": 0.5264466124450268
    }
  ]
}

No raw external inventories. Independent proof PASS including conservative damping threshold and GF2 rank10 restoration. Main new implication remains conditional profile feasibility only with separately justified positive density, addressed in the adjacent mixed-profile density and actual strict boundary proof.
