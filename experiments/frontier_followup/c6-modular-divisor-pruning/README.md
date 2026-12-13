# Fixed degree complete residue contact can obstruct C6 modular pruning

Consider an attempted modular pruning sieve for a **designated** sparse
facet family. Let X/F_p be a smooth projective geometrically integral
curve of genus g≥1 with rational base point P0, and let a fixed line
bundle have degree d. Each proposed d-site edge has distinct rational
residue contacts, all d of which form the zero divisor of one section.
Multiple original sites may have the same residue, and carry arbitrary
nonnegative weights. This setup always leaves an independent set
carrying at least the fraction (1/(24d+d^{2g})) of the total weight.
It therefore cannot itself force a vanishing independent fraction at
fixed d,g. The statement uses neither embedding dimension nor polarity
of actual real sphere scores.

## Divisor group argument

In the finite abelian group Jac(X)(F_p), put v(P)=[P−P0].
Abel–Jacobi sends every edge to the same group equation
Σ v(P_i)=c, the fixed line-bundle class after subtracting dP0.
For a nonexceptional residue d v(P)≠c, select a uniform character
χ to the circle and a uniform center t. Keep the residue if
dist(χv(P),t)<1/(16d) and dist(dt,χc)>1/8. No full edge is kept:
the triangle inequality would put the edge sum within 1/16 of dt.
The character of d v(P)−c is uniform on the roots of unity of its
nontrivial finite order, so with probability at least 1/3 it has
circular distance at least 1/4 from zero. In that event every t
in an interval of measure 1/(8d) around χv(P) satisfies the
second cutoff. Expected nonexceptional weight retained is therefore
at least a 1/(24d) fraction. Every lift of a retained residue can
be kept, since edges have distinct residues.

The possible exceptional residues d v(P)=c number at most d^(2g):
the embedding of X into its Jacobian on points is injective
(a principal divisor P−Q with P≠Q would yield a degree-one map
to the projective line), and the multiplication-by-d isogeny has
degree d^(2g), giving that bound even if the kernel is not reduced.
Keep all lifts of one exceptional residue. Taking the larger
weight of the two strategies yields the claimed fraction.
Standard sources: [Milne's Abel–Jacobi notes](https://www.jmilne.org/math/xnotes/JVs.html)
and [Stacks Project, multiplication degree](https://stacks.math.columbia.edu/tag/0BF9).

## Allow one residual intersection

Change to degree d+1 and work on an elliptic curve with the complete
linear system. Given d distinct rational points, Riemann–Roch makes
the degree-one residual space one-dimensional, so a section exists
and is unique up to scale. Its remaining point is rational. If the
retained residue set forbids all **d+1 distinct** complete-intersection
tuples, the remaining point must either lie outside the set or
coincide with an already selected point. Thus every designated d-set
of retained residues is the full distinct contact trace of its
section on that set. This observation is a possible **sieve** for
a sparse real designated system, not a claim that this complete
finite-field contact hypergraph lifts to real sphere facets.
Doing so with a suitable low-dimensional real construction, sparse
designated count and improved rational exponent is still open.

An exact replay uses E:y²=x³+x+1 over F_127, the order-126 point
(100,105), the first 14 positive multiples and divisor 8O.
Every sum of eight distinct selected indices is between 36 and 84,
nonzero modulo 126, so no complete eight-point contact is possible.
The checker independently verifies all 3,432 seven-subsets by direct
linear algebra in the complete basis 1,x,y,x²,xy,x³,x²y,x⁴.

Replay: python -B check.py.
