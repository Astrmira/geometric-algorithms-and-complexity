# A4 — Exact single-site insertion corridor for downward cap pair depth

## 1. The insertion criterion

Let \(P\subset\mathbb R^3\) be a finite old weighted labeled support with nonnegative weights \(w_i\), let \(w_*\ge0\) be a prescribed weight for one new label \(X=(y,z)\), and fix a target unnormalized cap mass \(b\). (The probability formulation is obtained by dividing by total mass.) Assume every old pair has a downward cap of mass at most \(b\), a necessary condition for success after insertion. Let \(d_{ij}\) be the least old cap mass containing an old pair. Call \((i,j)\) **critical** if \(d_{ij}>b-w_*\), since an old witness of mass at most \(b-w_*\) survives even if the new site falls inside it.

For an old label \(q\) define the extended-real upper envelope
\[
 U_q(y)=\sup\{h(y): h\text{ is an affine cap plane with a strict old trace
 containing }q\text{ of mass }\le b-w_*\}.
\]
For each critical old pair \((i,j)\) define the extended-real lower envelope
\[
 L_{ij}(y)=\inf\{h(y): h\text{ is an affine cap plane with a strict old trace
 containing }i,j\text{ of mass }\le b\}.
\]
A strict old trace has no old label on its boundary; the cap is \(z'\le h(x')\). Empty upper families have supremum \(-\infty\); an absent set of critical constraints gives maximum lower envelope \(-\infty\).

**Exact criterion.** The new weighted stock has every pair of distinct labels in a cap of mass at most \(b\) if and only if
\[
                  \max_{(i,j)\ {\rm critical}} L_{ij}(y)
                        < z <
                  \min_{q\in P} U_q(y).                       \tag{1}
\]

For equally weighted old and new labels of weight one and integer threshold \(k\), this is the insertion problem for every pair in a cap of size at most \(k\). Old critical pairs are exactly those of minimum size \(k\); the upper families use at most \(k-1\) old labels.

**Proof.** A noncritical old pair has a witness of old mass at most \(b-w_*\), which survives regardless of whether the new label is included. A critical old pair cannot use a valid witness including the new label, since even its minimum old mass plus \(w_*\) exceeds \(b\). Thus it needs a cap of old mass at most \(b\) strictly excluding \(X\), equivalent to the existence of an allowed affine plane \(h\) with \(h(y)<z\). Make all old comparisons strict by a sufficiently small intercept increase preserving both the old trace and the strict exclusion of \(X\). This yields precisely \(L_{ij}(y)<z\). Conversely an infimum strictly less than \(z\) provides an actual such witness.

For a new pair \((q,X)\), its cap must contain \(q\) and old mass of at most \(b-w_*\), together with \(X\). Its intercept can be increased slightly to make \(X\) and all included old labels strictly included without adding any excluded label. Hence its existence is equivalent to \(z<U_q(y)\), and a supremum strictly greater than \(z\) provides a witness. These equivalences for all pairs give (1), including equality cases. They also work with repeated new or old projection coordinates.

This is an exact geometric reformulation for a fixed insertion step. It neither gives a universal numeric value of the depth constant nor asserts that the corridor is nonempty for any particular hard stock.

## 2. Finite exact representation by old triple planes and projection rays

For the following explicit inventory representation assume the old horizontal projections span dimension two, no three projected labels are collinear, and no four lifted old labels are coplanar. No such generic assumption on the new projection is necessary for (1). Degenerate old stocks also satisfy (1) as stated using actual strict trace families; the inventory would need to retain more boundary sign regions in that case.

Write an affine plane as \(h(x,y)=a x+b y+d\). For a fixed old trace \(B\), its strict parameter cell is the intersection of open linear inequalities \(h(p_i)>z_i\) for included labels and \(h(p_j)<z_j\) for excluded labels. If nonempty it is full-dimensional. Its closure is exactly the corresponding closed inequality polyhedron, since every nonstrict feasible point can be interpolated with a strictly feasible one to obtain a sequence of strict points. The closed polyhedron is pointed: a lineality direction \(g\) would satisfy \(g(p_i)=0\) at every projection, hence the affine function \(g\) is zero.

For any fixed \(y\), optimizing \(h(y)\) over such a polyhedron is a linear objective. A finite optimum is attained at a vertex; unboundedness is equivalent to a recession direction with the appropriate nonzero sign at \(y\). These standard elementary polyhedral facts follow, for example, by decomposing a pointed polyhedron as the convex hull of its vertices plus its finitely generated recession cone. Since the strict cell is dense in the closure, it has the same supremum/infimum; the strict criterion (1) does not require attainment at a boundary vertex.

### Vertex contributions

Each parameter vertex is the plane \(h_T\) through exactly three noncollinear projected old labels \(T\). All other old comparisons are strict by the generic assumptions. Let \(A_T\) be the labels strictly below that plane. Every trace of the form \(A_T\cup S\) for \(S\subseteq T\) is realized in an adjacent strict cell, because perturbations of \(a,b,d\) can prescribe the signs independently at the three projected noncollinear labels, while preserving all other comparisons.

Therefore the finite upper vertex candidates for label \(q\) are exactly the planes \(h_T\) for which \(q\in A_T\cup T\) and
\[
                     w(A_T)+[q\in T]w_q\le b-w_*.
\]
The finite lower candidates for a critical pair \((i,j)\) are the planes \(h_T\) for which both belong to \(A_T\cup T\) and
\[
                    w(A_T)+[i\in T]w_i+[j\in T]w_j\le b.
\]
Take their maximum and minimum values at \(y\), respectively, if not unbounded as below. In the unit-weight setting these are simply cardinality tests. Including additional tied labels is never necessary to qualify for these tests, because weights are nonnegative.

### Unbounded contributions

A recession direction is an affine function \(g\) with \(g(p_i)\ge0\) on included labels and \(g(p_j)\le0\) on excluded labels. The cone is pointed. Its nonzero extreme rays have at least two independent active equalities \(g(p_i)=g(p_j)=0\); after identifying an affine function with its three coefficients, two independent zero constraints leave a one-dimensional line. Generic projections imply no three distinct labels on a nonzero zero line. Thus it is enough to inspect the two orientations of every affine line through two projected old labels.

Let \(A_g\) be the strictly positive projected labels of such a ray \(g\), and \(T_g\) its two zero labels. The strict cap traces compatible with this recession ray are exactly \(A_g\cup S\) for \(S\subseteq T_g\). Necessity is the sign rule for recession directions. For sufficiency, select a finite affine function \(h_0\) prescribing strict signs relative to the two labels of \(T_g\), and then the plane \(h_0+t g\) for sufficiently large positive \(t\). Its strict signs at every other old label are determined by \(g\), and the two boundary signs are prescribed by \(h_0\). Thus the trace is an actual nonempty strict cell with recession ray \(g\).

An upper family for \(q\) can be unbounded at a candidate \(y\) iff some such ray with \(g(y)>0\) satisfies the same requested-label and mass conditions as the vertex test (using \(A_g,T_g\) instead of \(A_T,T\)). In that case set \(U_q(y)=+\infty\). Similarly a compatible ray with \(g(y)<0\) sets the lower envelope \(L_{ij}(y)=-\infty\). If no compatible extreme ray has the required strict sign, the finite extrema above suffice. Rays with \(g(y)=0\) do not give strict unboundedness and are correctly handled by the finite vertex values.

Consequently (1) is an explicit finite comparison of piecewise-affine envelopes and classified half-plane regions, computable exactly on rational candidates by determinants and rational comparisons. Alternatively the existence of a feasible new projection and height is itself a finite arrangement problem in three dimensions using the old triple planes and vertical projection-ray boundaries; this observation asserts no efficient universal search for a large inventory.

## 3. Reproducible exact controls

The companion Node replay implements all of the above unit-weight inventory tests with BigInt signed determinants, affine plane evaluations, rational extrema, and compatible projection-ray sign tests. Its independent oracle directly constructs **every** strict cap trace near all supporting triples of each augmented generic stock, and recomputes its maximum pair minimum cardinality without using the insertion envelopes. The 20 deterministic random old stocks have 4–9 labels and varied thresholds chosen at or just above their old exact maximum. For each it samples integer candidate spatial points, discarding nongeneric augmented stocks, and compares (1) with the direct oracle.

There are 1,913 augmented generic controls, of which 1,314 are feasible insertions and 599 infeasible. Every comparison agrees. In **407 successful cases** the finite-vertex-only corridor would incorrectly reject the candidate; a compatible projection ray is essential. This confirms that ignoring unboundedness would give an invalid exact criterion. The augmented independent oracle makes 527,144 actual strict tetrahedron sign checks.

A separate control takes an actual 18-site hierarchical microscopic realization of the nine-macro, two-paid-label recipe, with exact integer coordinates at a common scale. Every old pair has a cap of size at most five, and exactly 33 old pairs are critical at threshold five. Four explicit attempted new points have independent exact augmented maximum depths \(8,7,6,6\), respectively; (1) rejects each. These tests do not establish nonexistence of a feasible nineteenth insertion elsewhere. The finite corridor construction is the rigorous outcome; the search for a nineteen-site stock with all full pairs of cap size at most five, then a valid four-paid-label tangent recipe, remains open.
