# High-girth actual PM flip cube: exact mixed profile count and sparse linear-character support lower

Strict representation limitation, not a solver lower bound. Uses C3's independently verified connected true logarithmic-girth actual three-cover matching carrier with unconditional affine retraction. It does not transfer the earlier GF3 fresh-mode scheduling examples to high girth (that would require separate rank-repeat/schedule proof). Here the actual PM flip cube repeats literally under typed incidences. C3 independent conceptual PASS of sparse slope argument.

Exact prior structural source:
`repo-ready/c3-native-actual-rank-preserving-3power-loggirth-lift-U-clean-twoedgecut-anchor-full-domain-affine-retraction-degreezero-vs-highgirth-original-syndrome-isolator-polynomial-power-lower-bound-connected-cube-chain-20261229-proof.md` (28,013B).
In particular §§1–2 fixed actual N12 cube and binary rank-preserving 3power lift, §§3–4 unconditional retraction and chain, §5 independent actual PM flip cube. Root independently verified prior exact lift theorem T0255 and its scope. We conceptually checked local anchor/cut/physical girth arguments and read relevant literal source sections. No new raw lift execution.

## 1. Actual independent matching cube at growing logarithmic girth

C3's fixed proper connected cubic incidence cube has 12 material IDs, four row owners in each exact supplied dual class L,R,U. Bipartite L/R edges e=3l+c have right endpoint l+c+1 mod4; U rows (0,3,6),(1,4,9),(2,7,10),(5,8,11). The base physical exact masks 891,462,30c partition materials; raw GF2 kernel dimension2 with iso anchor projection on e0,e1 incident to one L row. The two actual L/R perfect matching masks 30c and 48c share anchor bits zero, with respective original U parity syndromes0 and hexadecimal a (two nonzero row bits).

Use C3's deterministic rank-preserving 3power typed lifts of this base, with block sheet count L→∞ along an infinite sequence and incidence girth Ω(log L), full raw GF2 kernel exactly fiber-constant. These preserve all three dual classes and every repeated material word's actual row counts by type. Connect m copies of one lifted block by alternating same-color R-end swaps of anchors, preserving proper connected cubic incidence and not decreasing girth (each new crossing cycle traverses both switches and old nonbridge endpoint detours). Actual global L/R matchings across each cut use both crossing anchor materials or neither by balanced shore vertex counts. That source proves unconditional local raw gain correction preserving anchors, giving exact physical target for every original L/R matching after re-glue: this family is easy, despite the representation lower below.

Within each block independently choose repeated 30c or 48c PM mask. All connector anchor bits zero, hence every such concatenated word is an actual global L/R perfect matching, 2^m distinct literal material sets. Let z_i binary flip choice. Its unmodified original U syndrome s(z)=Σ_i z_i d^(i), each d^(i) the repeated nonzero local syndrome supported on its own block U rows, exactly 2L nonzero positions. Every original material selected bit on this cube is either fixed0/1, z_i, or 1−z_i for one block, hence affine literal over any field; each syndrome bit is0 or z_i. Exact original literal target in the cube iff all z_i=0, because U count odd+total W gives target and all nonzero block syndromes disjoint. Near syndrome budget wt(s)≤τ corresponds to cube Hamming weight≤floor(τ/(2L)).

Take m=floor(L^a) for any fixed a>0. Total actual N=12mL, and m=Ω(N^{a/(a+1)}). Girth retained Ω(log L)=Ω(log N) for fixed a. These actual high-girth inventories come from verified C3 theorem; no fixed-gap NO transfer or new rank claim beyond that source.

## 2. Exact mixed polynomial profile-count lower in actual material coordinates

Suppose exact original physical target predicate on every actual L/R matching is represented by an arbitrary Boolean function of s=s2+s3 field-valued readouts, each a reduced polynomial of fixed degree≤D in actual material selected bits (over respective GF2 or GF3). The claim also applies if the readouts are degree≤D polynomials in unmodified actual U syndrome bits, since those too are affine literals on the flip cube. Readout coefficients may be entirely virtual and dense, not limited to original label span.

Restrict every readout to the actual independent flip cube above. Substitution of affine literals does not raise degree, so they become GF2/GF3 polynomials degree≤D in independent binary switches, with the same acceptance predicate. The cube's exact target set is singleton z=0, accepted. Thus this is an isolated binary edit cube of dimension m preserving all profile equations at zero only at zero (if any other point preserved exact same profile it would be accepted). C7's general coefficient-block isolation theorem (independently proved quadratic specialization in our previous actual mixed-density note) bounds isolated cube size K=O_D(s^{D+1}) for any such fixed-degree mixed canonical bank. Its proof builds disjoint profile-preserving blocks over first field via coefficient equations, exceeds second-field product indicator degree, and contradicts isolation; no generic rank assumptions. Consequently
 s=Ω_D(m^{1/(D+1)})=Ω_D(N^{a/((a+1)(D+1))}).
For quadratic D=2, s=Ω(N^{a/(3(a+1))}); pure field gives linear s=Ω_D(m) by ordinary singleton support indicator degree≤(p−1)Ds on binary cube. This is superpolylog for any fixed a>0,D fixed.

Scope strictly exact PM-level acceptance of original unmodified target predicate by bounded-degree readouts. It does not apply to arbitrary readouts of a *different* transformed word after the C3 unconditional retraction, which indeed has zero residual on all input matchings, nor to approximate risk predicates unless separately supported on a rare event. It does not lower computational complexity of finding an exact word. In particular this actual family is solved by verified all-domain affine retraction despite the strict count lower.

## 3. Exact sparse product-character support lower (mixed roots)

Independent algebraic lemma. On a binary cube b∈{0,1}^m, over complex numbers or a coefficient field containing a chosen finite set Z of q≥2 distinct **nonzero** scalars, consider a K-term sum
 G(b)=Σ_{j=1}^K c_j ∏_{i=1}^m z_{ji}^{b_i},
 z_{ji}∈Z.
Terms may coincide or cancel; counting them with multiplicity only weakens lower. Suppose G is nonzero and supported on singleton b=0. Then
 K≥(q/(q−1))^m.
Proof by induction on dimension. Base m0 needs at least one nonzero term. In first coordinate select a most frequent slope a∈Z among current nonzero terms, occurring at least K/q times. Apply linear functional in that coordinate F(b_1,...)=G(1,...)−a G(0,...). Since G supported singleton0, F is a nonzero scalar (−a) times singleton δ0 on remaining m−1 cube. Terms with first slope a disappear exactly; each surviving term remains of stated product form on remaining coords, with updated scalar coefficient. Thus at most K(1−1/q) surviving terms. By induction this is ≥(q/(q−1))^{m−1}. No positivity or norm assumptions, no expansion into ordinary binary Fourier needed. Works over GF7 as well (all chosen slopes nonzero). It is a nonsharp lower for q>2, exact for binary roots q=2 by usual Fourier independence.

Near exact-support variant: if nonzero G on the binary flip cube is supported within Hamming ball radius r around 0, choose a nonzero support point of maximal weight r'≤r. Fix its 1 positions to1. The remaining m−r' coordinates have a nonzero restricted value at all0; any additional1 would produce original weight>r', so every other restricted value is zero. Restriction preserves product-term count (multiply coefficients by the fixed slopes). Thus K≥(q/(q−1))^{m−r'}≥(q/(q−1))^{m−r}. This is an **exact support** condition, not small outside sum of squares, residue L1/L2, or approximate cancellation. No quantitative approximate version inferred.

Apply to a sparse sum of mixed **linear-character** phases in actual selected material bits or original syndrome coordinates, over complex numbers or GF7: each term χ_2(linear)χ_3(linear) after restriction to actual flip switches equals scalar times product of slopes (sixth roots, q≤6) because each actual bit an affine literal in one switch. Over GF7 use −1 and 2, exact respective orders2,3, combined slopes all six nonzero units. If the sparse function is supported on exact target matchings and is nonzero at this cube's reference target (e.g. depends on syndrome and normalized value at 0 nonzero), then restriction singleton0 and
 K≥(6/5)^m=exp(Ω(N^{a/(a+1)})).
Pure binary linear chars q=2 yield 2^m; pure ternary q=3 yield (3/2)^m. If the global certificate vanishes everywhere on this particular cube, no lower follows; require nonzero restriction explicitly. For exact support restricted to wt(original syndrome)≤τ and nonzero on cube, radius r=floor(τ/(2L)) yields exp(Ω(m)) whenever r≤(1−ε)m. This is independent of the low-degree profile-count argument. No claim for sparse *quadratic* phase dictionary (terms may not separate into one-coordinate products), arbitrary virtual nonlinear functions, or approximate Mahler residuals.

## 4. Independent exact algebraic controls

Small finite GF7 product dictionaries on binary cubes, slopes {±1} (q2), {1,2,4} (q3), all six nonzero GF7 units (q6), complete product atoms. Test linear span containment of singleton δ0 by exact GF7 Gaussian elimination for all subsets up to smallest found count/cap. q3,m3 all subsets through5 fail (101,583 subsets); explicit six-term upper is product of two-bit δ0 (three equal ternary chars, coefficients 1/3) and one-bit δ0 (two ternary chars with coefficients2,6), exact. Minimal counts sometimes exceed proved lower. Results:
[
  {
    "q": 2,
    "m": 1,
    "dictionary": 2,
    "lower": 2,
    "exactMinimum": 2,
    "exhaustedThrough": 2,
    "subsetTests": 3
  },
  {
    "q": 2,
    "m": 2,
    "dictionary": 4,
    "lower": 4,
    "exactMinimum": 4,
    "exhaustedThrough": 4,
    "subsetTests": 15
  },
  {
    "q": 2,
    "m": 3,
    "dictionary": 8,
    "lower": 8,
    "exactMinimum": 8,
    "exhaustedThrough": 8,
    "subsetTests": 255
  },
  {
    "q": 3,
    "m": 1,
    "dictionary": 3,
    "lower": 2,
    "exactMinimum": 2,
    "exhaustedThrough": 2,
    "subsetTests": 4
  },
  {
    "q": 3,
    "m": 2,
    "dictionary": 9,
    "lower": 3,
    "exactMinimum": 3,
    "exhaustedThrough": 3,
    "subsetTests": 67
  },
  {
    "q": 3,
    "m": 3,
    "dictionary": 27,
    "lower": 4,
    "exactMinimum": 6,
    "exhaustedThrough": 5,
    "subsetTests": 101583,
    "explicitSixTermUpper": true
  },
  {
    "q": 6,
    "m": 1,
    "dictionary": 6,
    "lower": 2,
    "exactMinimum": 2,
    "exhaustedThrough": 2,
    "subsetTests": 7
  },
  {
    "q": 6,
    "m": 2,
    "dictionary": 36,
    "lower": 2,
    "exactMinimum": 3,
    "exhaustedThrough": 3,
    "subsetTests": 862
  }
]

These finite controls are algebraic; actual high-girth physical lift and all-domain retraction controls belong to the cited C3 proof, not new lift execution. No raw external inventories accessed. Both exact representation lower bounds are compatible with polynomial-time exact solving of this strict high-girth family by its constructed retraction.
