# Rank five loses almost all rich line contacts, even with arbitrary fixed vertical degree

On the skinny grid [q]×[M], let q→∞ and B=floor(M/q)→∞. Take lines
y=c+jx with integer c and 1≤j≤B. Each retained line chooses its own
set of at least δq tested columns x, δ>0 fixed. At such a column its
contact p=c+jx must lie in [M]. Require one real score matrix, sites
as rows and retained lines as columns, with the following properties:

* Its rank is at most five.
* On each tested column of each line the score is zero at p and
  strictly positive on the other M−1 vertical labels.
* After a common positive rescaling per site, the scores at those M
  labels agree with a univariate polynomial of degree ≤D, for fixed D.
  Coefficients are arbitrary per line and tested column.

**Then only o(BM) lines can be retained.** Nothing at all is required
on untested columns; even their vertical score shape can be arbitrary.
The degree need not be quadratic; there is no bound on coefficients,
no conditioning or margin hypothesis, and no regularity in x.

This rules out a positive-density pre-pruning line-contact architecture
in ambient affine dimension four (rank ≤5), including any common
bounded-degree rational feature map **on each vertical fiber** with
no grid poles: clear denominators by a common positive squared product.
It applies also to planar parameter grids with wildly q-dependent
column maps. Rank six suffices on the entire roster via (y−c−jx)²,
using 1,x,y,x²,xy,y². For D≥2 the rank threshold is therefore sharp
for these incidences. Even allowing arbitrarily short tested sets,
the total number of tested column-line incidences is o(qBM), by
splitting at δq, observing there are ≤2BM lines meeting the grid,
and then letting δ decrease.

This is **not** a lower bound for arbitrary discrete sign encodings,
for scores tested only on sampled vertical labels, for general
Delaunay realizations or for dimension-four facet independence. It
extends the [four-fiber panel](../c6-four-fiber-nonlinear/README.md)
beyond its convex-plane and quadratic hypotheses by a multiscale
argument. In particular it addresses the full line menu behind
the [skinny-grid construction](../../../notes/107_polynomial_facet_decay.md),
not every possible new menu.

## 1. Four columns suffice after selecting a scale

Use six parameters (A_l,B_l) in the old panel:

    A=(19,−4,2,13,−19,9),    B_vec=(−5,−17,−10,−13,3,10),
    X=(−21/4,−319/120,−81/920,123/104).

At the four coordinates X_i the six values A_l+B_l X_i are distinct.
Their four increasing orders, read cyclically, include every sign
partition as a contiguous positive interval. Thus for any prescribed
± signs there is an i and a quadratic Q whose signs at the six
values realize the prescription strictly: take roots in the adjacent
gaps, or use the complement and change sign; constants also work.
The property persists on small neighborhoods.

For rational u,w with w>0 and [u,u+w] inside (0,1), set
t_i=u+w(X_i+6)/8. Choose positive integer H clearing denominators
so the six integer pairs

    U_l=H[A_l−(6+8u/w)B_l],   V_l=H(8/w)B_l

satisfy U_l+t_i V_l=H(A_l+X_i B_l). Choose disjoint open intervals
around the t_i with closures inside (0,1) preserving the orders,
including at their endpoints.

Suppose along a sequence at least εBM lines are retained. Each line
has ≥δq tested columns. There is a **finite** menu of the interval
quadruples just described and γ>0 such that for all large q each line
has ≥γq tested columns in each interval of some quadruple (use x/q).
Indeed all weak limit measures of the 1/q-weighted column counts
on [0,1] are dominated by Lebesgue measure and have mass ≥δ.
For any such measure, take a Lebesgue point of positive density.
A sufficiently short interval about it, with rational endpoints, has
positive mass in each of the four subintervals: their widths may be
fixed small positive fractions of the parent length, independently
of u,w by affine rescaling. The inequalities on open interval masses
are open in the weak topology. Compactness of the measures dominated
by Lebesgue measure with mass ≥δ gives a finite subcover with positive
lower thresholds, and subsequence compactness extends it to large q
(with thresholds decreased if needed).

Pigeonhole one quadruple and average over the ≤q⁴ actual column
choices. We get four common tested x_i and Ω(BM) lines with those
tests. Pass to a subsequence so x_i/q→t'_i in the chosen closures
and the integer pairs are fixed. Require all four contacts to be at
distance at least ηM from both vertical endpoints: at fixed x_i and
slope at most 2ηM+O(1) intercepts fail, so small fixed η>0 preserves
positive density.

## 2. Vertical blow-up selects an even power

Apply the allowed row scaling. At each of these tests write the
nonzero polynomial at its contact p as Σ_{k=1}^D a_k(y−p)^k.
Consider dyadic integer R with 1≤R≤√B and vertical length L=qR.
Call a test bad at R if two nonzero magnitudes |a_k|L^k have ratio
between 1/log B and log B. For each pair this happens on at most
O(log log B) scales since the logarithmic slope difference is a
nonzero integer. By averaging choose one R for which all but o(BM)
lines have all four tests good.

At a good test the dominant power e has positive coefficient and is
even: evaluate at the two labels p±L, which are available because
L/M→0, and the total relative error is ≤D/log B. In particular e≥2.
Pigeonhole the four powers to obtain Ω(BM) lines with common e_i at
the four tests. Pass to a subsequence to keep this vector fixed.

## 3. Select the six lines on precisely that scale

Split (c,j) by residues modulo (qR,R), respectively. Since the
intercept is between 1−M and M, a positive-density class remains
on a product of integer intervals of lengths comparable to B/R→∞
(after translation and division). Apply the finite multidimensional
Szemerédi theorem to the six pairs (U_l,V_l), obtaining lines

    c_l=c₀+qR h U_l,   j_l=j₀+R h V_l

with an integer dilation h≥1 bounded independently of q: subdivide
the residue rectangle into fixed large squares of positive retained
density on at least one square, discarding a negligible fringe.
For a source see [Polymath, density Hales–Jewett](https://annals.math.princeton.edu/2012/175-3/p06):
the finite grid consequence also follows by taking a random initial
site in an inner box and adding independent uniform alphabet letters
(the six pairs) for a fixed word length. Boundary loss is negligible
in a sufficiently large square, so some starting site has positive
word density above the theorem's threshold. A combinatorial line
gives the common dilation by its number of varying coordinates.
Pass to a subsequence with fixed h.

## 4. A column relation contradicts the four orders

Rank ≤5 gives a nonzero relation λ among these six score columns.
Pass to a subsequence with fixed signs (assign zeros either sign).
Choose i and Q(z)=b₀+b₁z+b₂z² strictly realizing those signs at
z_l=U_l+t'_i V_l. At column i the relation holds identically in y
since M>D. Use the variable v=(y−c₀−j₀x_i)/(Lh). Divide each
individual translated polynomial by its own positive dominant factor
a_e(Lh)^e, e=e_i. The results converge coefficientwise to (v−z_l)^e
because h is bounded, the centers converge, and all other power
ratios vanish. On polynomials apply the common linear functional

    b₀[v^e] − (b₁/e)[v^(e−1)] + (b₂/binom(e,2))[v^(e−2)].

Its values on the limits are Q(z_l), strictly of the prescribed signs.
Thus the original polynomials, before the individual positive
divisions, have the same strict functional signs for large q. In the
original relation every nonzero term now contributes positively, a
contradiction. This proves the theorem without a quantitative density
rate.

Run python3 check.py for all 64 sign masks, exact power functionals
through degree 16 and representative affine substitutions. The proof
above treats every fixed D; the check is only finite arithmetic.
