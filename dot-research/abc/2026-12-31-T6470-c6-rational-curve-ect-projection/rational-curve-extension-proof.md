# Bounded-degree rational base curves also have near-linear independent sets

This is a direct extension of the preceding alternating-order projection obstruction. It allows base order types which are NOT globally cyclic. In base dimension d=3 or 4, suppose the stereographic base coordinates of an inscribed simplicial \((d+1)\)-polytope are contained in the image of a single real rational parametrization
\[
 x(t)=(a_1(t)/b(t),\ldots,a_d(t)/b(t))
\]
with common denominator nonzero at the sampled parameters, and all numerator/denominator polynomial degrees at most K. All N labels are distinct TRUE VERTICES of the original polytope; if a site has several preimages, choose one valid parameter. For inscribed stocks this is automatic from strict convexity of the sphere. The heights of an ordinary simplicial scalar lift can instead be arbitrary, but restrict its stock to actual extreme vertices first (nonextreme generating-site labels are not counted in N). We prove a lower bound
\[
 \alpha(Q)\ \ge\
 \frac{N}{[\,K(d+1)(d+2)+1\,]\,[\,8\binom{\lceil\log_2 N\rceil}{d-2}+1\,]}
\]
in the full-rank rational case. In the lower-rank case at least \(N-1\) labels can be chosen. This is \(\Omega_d(N/(K\log^{d-2} N))\) for positive K. A union of finitely many such curve stocks has the same near-linear bound with their class counts added, not multiplied, when applying to the entire original facet inventory. Fixed-degree rational curves therefore cannot provide a polynomial independence saving in the C6 four- or five-dimensional setting merely by allowing an arbitrary rational parameter curve instead of a standard twisted moment curve.

## 1. Lower-dimensional affine images

Put \(g_0=b,g_i=a_i\) for \(1\le i\le d\). If these homogeneous polynomial coordinate functions are linearly dependent over the reals, all evaluated base sites lie in some proper affine flat: divide the nonzero homogeneous coefficient identity by the nonzero \(b(t)\). Their lifted points, with arbitrary scalar heights, lie in a flat of dimension at most d, since the base affine dimension is at most \(d-1\). If the group has more than \(d+1\) labels, it cannot contain all \(d+1\) distinct affinely independent labels of an original simplicial facet of a full-dimensional \((d+1)\)-polytope. Otherwise the group's lift flat would be exactly that d-dimensional supporting hyperplane, so every point of the group would be a vertex on the original facet, contradicting simpliciality; here they are vertices of the original polytope by the stated counting convention, not arbitrary redundant generating labels. If the group contains at most \(d+1\) labels, discard at most one label. Thus in this case the indicated group has an independent subset of size at least its size minus one. If the entire base stock belongs to such a flat, a full-dimensional ordinary lift of dimension \(d+1\) cannot actually arise, but this argument is stated also for curve groups inside a larger full-dimensional stock.

For stereographically projected groups use the invertible homogeneous row map of the preceding proof: scaling each row by a nonzero number preserves homogeneous rank, and supporting signs are preserved by the positive denominator. The same dimension argument therefore holds for the original inscribed stock.

## 2. Polynomial Wronskians and the partition

Assume \(g_0,\ldots,g_d\) are real-linearly independent. For \(1\le j\le d+1\), form their prefix Wronskians
\[
 W_j(t)=\det\bigl(g_l^{(i)}(t)\bigr)_{0\le i,l<j}.
\]
Each is a polynomial of degree at most \(jK\) (indeed at most \(jK-j(j-1)/2\) whenever the determinant is nonzero). No prefix Wronskian vanishes identically. One elementary justification for independent polynomials is to perform a constant invertible change of basis in that prefix to obtain polynomials of distinct degrees. The highest possible nonzero Wronskian term is the product of their leading coefficients times the Vandermonde determinant of the distinct degrees, using falling factorials in the derivative rows. This leading coefficient is nonzero. A constant basis transformation multiplies the Wronskian by its nonzero determinant, so the original prefix Wronskian is nonzero as well.

The total number of distinct real roots of all these Wronskians is at most
\[
 T=K\sum_{j=1}^{d+1}j=K(d+1)(d+2)/2.
\]
Partition the parameter line at these roots into at most \(T+1\) nonempty open intervals and at most T singleton exceptional parameters. The denominator itself is \(W_1\), so its sign is constant and nonzero on every open interval. There may be no valid finite curve point at a denominator root; this does not increase the bound. The singleton exceptional groups have at most one original label each by the choice of preimage parameters and distinct sites.

## 3. Why every open interval is one alternating order type

We supply the Chebyshev/Rolle argument so that there is no hidden global convexity assumption about the curve. On any one of these intervals all prefix Wronskians are nonzero. The following elementary general fact applies to differentiable functions with the indicated number of derivatives. If all prefix Wronskians of a length-k list \(f_0,\ldots,f_{k-1}\) are nonzero on an interval, then any nontrivial linear combination of the list has at most k-1 distinct zeros on that interval.

Proof by induction on k: the length-one case is just nonvanishing of \(f_0\). Divide the combination by the nowhere-zero \(f_0\) and differentiate. Put \(u_l=(f_l/f_0)'\) for \(l\ge1\). For every \(j\ge1\),
\[
 W(f_0,f_1,\ldots,f_j)= f_0^{j+1} W(u_1,\ldots,u_j).
\]
Indeed the derivative matrix for functions multiplied by \(f_0\) is a lower-triangular derivative-product matrix with diagonal \(f_0\), times the original derivative matrix; expanding the Wronskian of \(1,f_1/f_0,\ldots,f_j/f_0\) along its first column then gives the stated derivative Wronskian. Hence the derivative list also has all nonzero prefix Wronskians. If some coefficient of \(f_l\), \(l\ge1\), is nonzero, the differentiated combination has at most k-2 distinct zeros by induction. The undifferentiated combination divided by \(f_0\) cannot have k distinct zeros by Rolle's theorem. If all of those coefficients vanish, the original combination is a nonzero multiple of \(f_0\) and has no zeros. This proves the fact.

Applying the fact to \(g_0,\ldots,g_d\), no nonzero linear combination vanishes at d+1 distinct ascending sampled parameters within a root-free interval. Consequently every such ordered evaluation determinant is nonzero. As the evaluation tuple ranges in the connected open space of strictly ascending parameters in this interval, its continuous determinant sign cannot change. The normalized homogeneous base point rows \((1,x(t))\) differ from \((g_0,\ldots,g_d)\) by division by the same nonvanishing-sign \(b(t)\), so the determinant sign after normalization is still constant on that interval. This is exactly the alternating affine order type, not necessarily the same common sign on different intervals.

## 4. Apply the cyclic cover to a class, not to a nonexistent generic global projection

Partition the distinct labels by these intervals and singleton roots. The number of groups is at most \(K(d+1)(d+2)+1\). A largest group has size \(M\ge N/[K(d+1)(d+2)+1]\).

For a group within a root-free interval, consider the family of ORIGINAL simplicial facets all of whose labels lie in that group. It is not necessary that the convex hull of the subset itself be full-dimensional or simplicial, and it is not necessary that the entire original base stock be in alternating order. A facet of this family has d+1 affine-independent base projection points because the group order type is alternating, hence it is not vertical and is assigned to its actual lower or upper hull family. All facets in either family project to a compatible geometric simplex inventory because they are part of the corresponding original lower/upper hull graph. The group thus satisfies the strong non-(d+2)-interlacing hypothesis separately for its two facet families. Apply the preceding graph-cover theorem on just these M labels, then union the two covers. This gives an independent subset avoiding all ORIGINAL entire facets contained in either family, with size at least
\[
              M/[8\binom{\lceil\log_2 M\rceil}{d-2}+1].
\]
Since the subset contains no labels outside the group, it also avoids every other original facet. For a singleton group its entire one label is safe. Replacing M's logarithm denominator by the larger N denominator gives the claimed estimate. The stereographic equivalence with actual inscribed hull signs is exactly the previous homogeneous row calculation, so any vertical original facets not contained in the chosen alternating class cannot be inadvertently selected.

For a finite union of curve charts in the same projection space, take a partition of the labels among them (assign duplicated sites once); apply their respective root-free partitions to each. Lower-rank groups can be used directly as in section 1. The total class count is the sum of their degree bounds (plus at most one class per lower-rank stock), and choosing the largest class yields the stated extension.

The result is a one-parameter bounded-degree obstruction. It is not a claim about arbitrary algebraic surfaces, curves of growing degree comparable to N, arbitrary discontinuous interpolating curves, or general four-dimensional inscribed configurations. It does not replace the original C6 problem with a rational-curve assumption.

## 5. Exact controls

The independent checker constructs actual rational base curves in dimensions three and four with globally changing sorted base chirotope signs. It checks every polynomial prefix Wronskian and exact rational root count between successive sample parameters, partitions the finite stock, verifies all sorted homogeneous base determinants within each nonexceptional class, and enumerates the original strict lifted facets. True physical inscribed stocks are obtained by the rational inverse stereographic formula; every sphere facet score is checked against the actual rational unit points. The local graph covers are constructed from the original facet membership, not from an assumption that each curve class is its own convex polytope. Arbitrary weighted ordinary lifts are also tested on the same real noncyclic base.
