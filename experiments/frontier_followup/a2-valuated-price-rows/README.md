# A2 exact dense rational price rows and bounded-size valuated representatives

Use the original strict three-row full Cartesian A2 geometry, its
owner/cut decomposition, and the all-port one-sided completion: for one
branch the ordinary offer matrix is rectangular with n−p rows and n
columns, and original hard options jointly consume exactly p distinct
outer actual column groups. Perfect matching of the remaining matrix
has exactly the branch's residual ordinary price. This note gives a
larger exact price class, plus a representation theorem for completely
unrestricted binary-rational ordinary offers.

## Arbitrary-precision prices on h ordinary rows

Suppose h specified ordinary rows can have fully arbitrary binary
rational prices (different on every incident edge, any multiplicity and
density), and the remaining ordinary offers admit the bounded-size
integer normalization of the rational-option-basis theorem. Then exact
randomized FPT holds in k+h, and the runtime is polynomial in rational
input bits and the normalized ordinary range. In particular for
polynomially bounded normalized range this is true bit-polynomial FPT.
Each original hard option may still have any rational price. The proof
does not enumerate n^h expensive edge choices.

Remove the h rows. For each removed row u add one further mandatory
hard block. Its options are (one literal adjacent column v, exact
ordinary edge price w(u,v)), one per allowed offer including ordinary
singleton/dummy offers if present. Their single deleted column is
allowed to be a dummy: the original p deletions must still be actual
outer groups, whereas these h new deletions stand for *matched* column
endpoints, including possible dummies. The quotient dimension is now
p+h. A successful original matching and original option choice yield
exactly this lifted option choice, with disjoint deletions, and leave a
matching on n−p−h ordinary rows. Conversely add the h chosen edges to
that residual matching; distinct columns and the distinct literal
removed rows make these edges an actual matching, with exactly the
original prescribed deletions. All costs agree, not merely optimum
values. No matching uses an absent edge. Apply rational-option-basis
to the new blocks: normalized ordinary matching edge count is fixed at
n−p−h, and arbitrary removed-row prices are side labels rather than
exponents. Per-group offsets, if used, are applied consistently before
the lift; subsequent original-option refund offsets are unchanged.
Verify reconstructed physical offers as previously.

This holds on each actual geometric branch satisfying the row-price
promise; for an overall exact optimum it suffices that the optimal
branch be included under that promise. Heavy rows need to be on the
nondeletable (middle/left) side of the already selected ordinary
completion. An arbitrary unbounded-price right column cannot simply
be transposed: old hard blocks already consume ordered outer columns.
No all-right-heavy or arbitrary full price algorithm is claimed.

A separate simple extension on either side: if all deviations from
bounded-size normalized ordinary prices on incident edges of h
identified vertices have the form c_u(label_u)+c_v(label_v), with at
most d possible exact rational labels per identified vertex (zero for
others), branch over d^h matched labels and keep only edges consistent
with those choices. Treat the chosen rational costs as vertex offsets;
if an actual outer vertex is deleted, the matched-cost offset is
properly refunded in its option. Vertices deleted by options require
no consistency on a matching edge. This handles dense variable rational
prices on both sides under the stated finite label condition and
retains bit-polynomial FPT in k+h+d at bounded normalized range.
Neither vertex label assignments nor h outlier discovery are assumed free
when their promise/input is absent.

## Fully arbitrary weights: small exact representatives exist

There is *no cardinality obstruction* to one representative per
exterior coordinate in the unrestricted class. Clear all price
denominators formally (the common multiplier has polynomial bit size,
not value). Work over the field of rational functions K(t) with K the
field of independent ordinary-edge indeterminates, and use its
valuation val(f) = smallest exponent at t=0, val(0)=+infinity. A
negative price can be a Laurent exponent. For fixed rank p quotient
columns C_v over K(t), carry a partial chain as
t^(actual scaled option price) times the exterior wedge of its consumed
columns. This absorbs arbitrary option prices into valuations. Any
future option chain induces a linear functional on the grade (wedge with
its vector, extract top, multiply by the common signed pivot determinant).
For a full chain this gives precisely the determinant of its ordinary
completion, including the price shifts. Original matching monomials
retain independent edge variables, hence no cancellation between distinct
physical matchings in that one completion.

At any grade, let V be the finite set of candidate partial vectors and
r its linear rank. Select r coordinate positions whose projection on
span(V) is injective. Of all independent r-tuples in V select one whose
projected determinant has least valuation. For any other v∈V, Cramer's
rule gives its coefficients in this basis as replacement determinants
divided by the selected determinant. Every nonzero such coefficient
has nonnegative valuation by minimality. Thus for every linear
functional f over K(t),

    val(f(v)) ≥ min over selected basis vectors b of val(f(b)).

The claim follows from the nonarchimedean triangle inequality, including
zero coordinates/dependent replacements. This yields existential
weighted extension representatives of size at most binom(p,grade),
holding for all future prices/completions simultaneously. Running the
basis definition at each block would preserve the exact optimum; no
interpolation count enters the bound. Rank zero can be discarded.
**This is not a bit-polynomial algorithm to find the basis.** Comparing
valuations of compound determinants of exterior coordinates is the
unresolved computational step; paying only for the bit length of an
exponent does not make rational-function elimination efficient.

A concrete structural cancellation: suppose two pivot rows and two
free columns in the reduction have

    A_J = [[u,0],[v,w]],       A_T = [[a,b],[c t^M,0]],        M>0.

The shared leading products in the determinant of the two quotient
columns cancel with the same ordinary edge monomial, leaving valuation
M. All six nonzero-edge labels are independent; random perturbations
per original edge do not distinguish the identical multiset in the
canceled term. Entrywise min-plus with tie breaking is therefore not
a correct valuation oracle even with generic original symbols. Add an
independent free coordinate and wedge both candidate columns with its
unit vector: the same example is a genuine minor of a grade-two
representative matrix. This only rules out the naive entrywise minimum;
in the displayed example the exact ordinary complement also proves
valuation M by an ordinary matching call. It is not hardness of
finding general compound determinant valuations or of exact A2.

Scope: synthetic exact offer-matrix controls confirm the new price/cost
correspondence; original geometric reliance is the published same-side
owner reduction. No extra geometric completeness or non-Cartesian
claim. Run python3 check.py. The underlying unweighted/determinantal
ancestry remains Eiben–Koana–Wahlström, ESA 2026 and the existing
rational-option-basis construction; do not attribute a general new
valuated algorithm to this note.
