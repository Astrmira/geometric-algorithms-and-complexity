# Quantized center and axis palettes: exact exclusion yields linear strong nets

**Scope.** C4, actual fixed positive axis-vector palette and common rectangular lattice of centers. The geometric classification in `c4-exact-nested-caustic-theorem.md` is now used for a finite-precision strong-net consequence, rather than only a pairwise count or random-phase estimate.

Let S be a finite or infinite palette of distinct shapes (a_i,b_i), ordered so that both semiaxes strictly increase with the order. Assume:
1. All horizontal semiaxes lie in one affine lattice a_*+h_x Z, for positive h_x. All ellipse centers belong to one translate of the rectangular lattice h_x Z × h_y Z, h_y>0.
2. For every ordered pair i<j, A=a_j/a_i>1, B=b_j/b_i>1 satisfy B<A². (Thus the only possible incompatible nesting cone is horizontal, A>B²; strictness avoids the other cone at its boundary.)
3. For each pair with A>B², set
```
D0=A−1,
Dmin=sqrt((B²−1)(A²/B²−1)),
k=A/B²,
Yc=(k^(2/3)−1)^(3/2)/sqrt(k²−B^(-2)).
```
Require the strict physically scaled inequalities
```
a_i (D0−Dmin) < h_x,
b_i Yc < h_y.
```

**Theorem.** Both primal and dual strong net costs in this quantized-center shape family are Θ(R), with absolute order constants. More precisely every finite comparison table can be strictified and represented by a pseudodisk family, preserving all of its incidence signs, even if the original table contains boundary ties. The upper theorem is independent of the palette cardinality and span. It uses only the source's planar pseudodisk support/linear strong-net theorem after a correctness-preserving perturbation. No claim is made that these sufficient finite-precision inequalities are necessary for linear nets.

## 1. Exact lattice geometry and the tangency issue

Any relative center difference is (m h_x,n h_y) for integers m,n. Normalize pair i<j by the smaller semiaxes. If A≤B², it is compatible by the log-cone theorem (since also B<A²). For A>B², the exact two-loop classification shows that any four-transverse intersection translation lies in the vertical strip |Y|<Yc. The second strict precision condition therefore forces n=0. On this horizontal line the exact four-crossing interval is Dmin<|X|<D0. In physical units its width is <h_x, and its upper endpoint a_i D0=a_j−a_i is an integer multiple of h_x. Consequently the whole open interval lies strictly between adjacent grid levels. No four transverse crossing translation occurs.

But pseudodisk families often require at most two distinct boundary intersection points, not merely at most two transverse crossings. The upper endpoint |X|=D0 can have one tangent contact and two transverse crossings, so the absence of four transverse crossings alone is not sufficient to invoke the precise pseudodisk theorem. We remove this issue in a controlled direction.

## 2. Strictification of both boundary conventions while retaining pseudodisks

Work first with any finite subpalette and finite set of incidence tests. For open ellipses shrink every shape by the common factor 1−τ, τ>0 small. Then its old boundary tests (false) become strictly false, and every true test, already strict, remains true for sufficiently small τ. For closed ellipses instead replace each axis by
```
a_i'=a_i+τ/a_i,   b_i'=b_i+τ/b_i.
```
Every original closed ellipse is strictly interior to its enlarged ellipse (with the same center), so old true tests, including boundary ties, become strict. Every false test remains false for sufficiently small τ. The finite collection of strict original comparisons therefore has the same incidence table after either operation.

Both operations preserve the strict ordering of semiaxes for sufficiently small τ and preserve the strict pair condition B'<A'^2 by continuity. In **both** operations the horizontal difference of any two distinct ordered semiaxes strictly shrinks:
```
a_j'−a_i' < a_j−a_i.
```
For closed ellipses this follows because 1/a_j<1/a_i for a_j>a_i. The order of enlarged axes is preserved for τ<min_i a_i²,b_i², for example.

Let D=a_j−a_i>0 be the old physical horizontal threshold (a grid multiple). For each originally incompatible pair, continuity of its exact nested caustic parameters preserves:
- the strict vertical halfwidth <h_y;
- its physical lower horizontal endpoint strictly above D−h_x (the previous grid level).
The new physical upper endpoint is strictly below D as just proved. Thus the **closed interval** of possible inner horizontal caustic endpoints and all four-crossing shifts lies in the open gap (D−h_x,D). No lattice translation lies in it. In particular neither triple-contact endpoint nor any four-crossing center is attainable.

For an originally strictly compatible pair, both nesting cone inequalities are strict, except possibly A=B². Strict compatible pairs preserve their cone under sufficiently small perturbation. If A=B², a small perturbation could make A'>B'^2. In that case the vertical halfwidth tends to zero and both physical horizontal endpoints tend to D as τ→0, by the exact continuous formulas. The top endpoint nonetheless decreases strictly below D, so for sufficiently small τ its whole closed interval also lies in (D−h_x,D), and the vertical halfwidth is <h_y. This covers the exact cone boundary without requiring that the perturbation preserve the cone side.

Since the palette used is finite, one common τ>0 sufficiently small meets all of these strict bounds and all finite incidence sign constraints. The exact nested caustic theorem now shows no inner caustic translation (and no four-crossing translation) for any incompatible pair in the perturbed palette on the entire center grid. Outer tangencies touch at a single point, so they do not spoil the pseudodisk property. Compatible pairs are already pseudodisks by the log-cone criterion, and equal-shape translates are circles after a common affine rescaling, hence pseudodisks too. Repeated identical sets can be merged geometrically or represented by repeated labels. Thus this construction yields a true pseudodisk family preserving the finite comparison table, not just an assertion about transverse crossings.

## 3. Strong-net consequence

For primal nets choose one ellipse representative per realized point-incidence type on the finite input sample; there are finitely many such types even if the full palette and grid are infinite. Apply the perturbation to this finite table and use the source's linear pseudodisk strong-net theorem. The selected input point labels hit the same sets in the original table by strictified incidence equality.

For dual nets choose one witness point per realized ellipse-incidence type on the finite input ellipse list, strictify the resulting finite table, and apply the source's linear pseudodisk dual theorem. Original deep points have exactly the incidence types represented, so the same selected ellipse labels cover them. If different boundary conventions occur, split into the open and closed subfamilies: same threshold in the primal, and the appropriate common relative threshold in the dual via the usual averaging of depths. Linear bounds sum only a constant number of times. The source's pseudodisk net constants are uniform, not functions of the dimensions of the palette. A matching Ω(R) lower bound uses widely separated translates of just one fixed shape at lattice centers, which are unbounded in both axes and can be separated arbitrarily. Thus the quantized model has Θ(R) in both orientations.

This theorem applies, for example, to a sufficiently near-outer-slope finite nested palette with a_j−a_i aligned to the horizontal coordinate grid and measured pairwise geometric margins. It does not impose or solve full inner-affine asymptotic behavior under free centers.

## 4. Independent exact rational controls

`c4-grid-pseudodisk-replay.py` takes ten rational shapes a_i=i², b_i=i(1−η i), i=1,...,10, η=10^-4, with h_x=h_y=1. Every one of 45 pairs is strictly incompatible horizontally and satisfies both lattice gap conditions using exact rational square/cube-root bounds. With τ=10^-5, both open common shrinking and closed inverse-axis enlargement preserve all 45 gap constraints, strictly decreasing the physical upper endpoint from its original grid location while keeping the lower one above the preceding grid level.

It separately computes actual full conic intersection quartics and Sturm counts for 3,375 lattice translations near the horizontal endpoints:
- Original 1,125: 901 with two simple roots, 170 with zero, 54 algebraically tangent or endpoint cases, none with four.
- Open perturbed 1,125: 946 with two simple roots, 179 with zero, no tangent/uncertain or four.
- Closed perturbed 1,125: 955 with two simple roots, 170 with zero, no tangent/uncertain or four.

Two further exact failure controls verify that the geometric inequalities address independent precision directions. For the first/last pair choose a rational horizontal grid shift strictly inside its open forbidden width (with vertical shift zero), and actual Sturm count is four. Alternatively keep the original horizontal grid shift exactly D0 (aligned) but decrease the vertical step to a positive rational offset certified by the lower caustic branch at X=D0; this again has four actual roots. Thus coarse horizontal spacing alone without adequate vertical spacing does not guarantee the conclusion.

Run `python3 c4-grid-pseudodisk-replay.py`; exact output in `c4-grid-pseudodisk-replay.txt`.
