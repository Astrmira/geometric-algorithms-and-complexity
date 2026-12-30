# Projective angular charts: precision-free low-codegree incidence for the common-anchor dispersed-direction class

The height-order theorem proved in `c2_precision_free_projected_order_entropy` may be used after a projective change of coordinates, not only the original affine physical chart. This observation gives a direct precision-free count for rows with enough dispersed directions about a common anchor, even when all physical radial scales are extremely different. It avoids the earlier lacunary radial angular-window conditioning completely. Angular collinearity and anchor coding remain explicit limitations.

## 1. True exclusive separation survives projective angular normalization

Fix a common geometric anchor o. Omit its actual label if present from all marked subsets. Split the other stock labels into the six signed coordinate charts according to a coordinate of largest absolute displacement from o, with deterministic ties. For one chart use its signed unit axis u and an orthonormal coordinate pair spanning \(u^\perp\). Every label in this chart has
\[
t=u\cdot(x-o)>0,\qquad
X=(x-o)_\perp/t\in[-1,1]^2,\quad Z=1/t>0.
\]
The inverse physical map is \(x=o+(u+X)/Z\), in vector coordinates. Thus for any original affine form \(A(x)=a\cdot(x-o)+b\), multiplying by positive Z gives
\[
\tag{1}
Z A(x)=a\cdot u+a_\perp\cdot X+bZ .
\]
This is exactly affine in the new three real coordinates, with identical strict signs. In particular exclusive parts of any two actual open-ball traces are strictly separated by the difference of their true powers (higher than zero on one exclusive side, lower than zero on the other), and this separation survives (1). The projective transform need not map the balls themselves to balls; the projected-order and codegree argument only uses their true exclusive separation, actual mark overlaps, and physical pair codegree, all of which are preserved on stock labels.

Crucially X depends only on the direction \((x-o)/\|x-o\|\), and arbitrary radial variation goes solely into the positive height Z. The precision-free projected-order theorem places no bound on that latter variation. The six chart split introduces only a constant group code. No generic angular dependence constant or exact ordered angular-window transfer is needed.

## 2. Precise dispersed-direction hypothesis and theorem

Let N≤n, M≤n^C distinct actual physical ball rows on the stock, point-pair codegree bounded by fixed λ. As in note 103, if each row size is \(\mathrm{polylog}(n)\), greedy thinning can first obtain a subfamily with pairwise intersection at most one: each row conflicts with at most \(\binom{|I|}{2}(\lambda-1)\) others sharing a pair. This loses at most a polylogarithmic factor. We state the conclusion for the resulting family with pairwise overlap at most one (or directly for overlaps at most a prescribed small fraction of mark count).

Choose any small fixed target exponent ε>0. Take constants K sufficiently large and η sufficiently small as required in the precision-free projected theorem, in particular \(\eta K\ge1\) for the row overlap. Choose fixed \(0<\beta<1/4\) and an initial K'≥2K large enough that at least K remains after discarding β fraction. The precise mark hypothesis is that each row has K' distinct marks in one of the six charts whose angular projections lie in some cube of side D>0, with:
* every coordinate cube of side \(D/F^A\) contains at most β K' of these marks, for fixed A;
* every line neighborhood of width \(12D F^{-12}\) contains at most \((\eta K)/2\) original K' marks.

We may adapt constants in the line width by any fixed factor with K,η controls adjusted. Here \(F=n^\delta\) (or comparable dyadic) is a sufficiently small positive power of n, chosen after the fixed K,η.

Apply the dyadic light-edge ownership theorem of `c2_precision_free_dyadic_scale_ownership` to the **angular projection stock** in this chart, treating each original label as a separate label even if angular positions coincide. Its adjacent-grid lemma works in two dimensions with 9 nested grids. Cubes with coincident projected labels may have large populations; the light-population proof remains valid counting labels, and the row dispersion assumption forbids too many coincident marks in the same tiny cube. Choose a cell C of side between 3D and 6D containing all K' marks; discard the globally heavy depth-\(L=O_A(\log F)\) descendant's marks, at most βK'. Retain exactly K of the others and assign common color numbers arbitrarily but consistently within each row. Given **any retained label**, there are at most \(9L\log_2 n\) possible cells C in that chart, by true whole-stock light ownership. This avoids coding arbitrary tiny angular scales.

Normalize the angular X by cell C's translation and side length into \([0,1]^2\), leaving the unconstrained real Z unchanged. This common affine postcomposition preserves the strict separability from (1). Round each of the K actual normalized angular projections to a grid of step at most \(c F^{-60}\), giving a fixed q-vector list as a group code. All normalized projections lie within \(F^{-60}\) of their rounded centers. Any \(F^{-12}\)-line neighborhood after quantization pulls back to a width at most \(12D F^{-12}\) original line neighborhood (small rounding enlargement included); hence it contains ≤η K rounded centers by the mark hypothesis. The K color overlap condition is inherited because we have thinned row overlap to at most one. The resulting group J encodes the chart, the chosen angular cell C, and all K rounded q-centers. It uses no physical coordinate or height bit information.

The q-list has at most \(O(F^{120K})\) choices (constant-factor enlargement changes only O(K) bits). Conditional on any selected mark p, its chart is known or has at most six possible labels, and its cell code has only \(O_A(\log F\log n)\) choices. Consequently
\[
\tag{2}
H_2(J\mid P)\le O_A(K\log F+\log\log n).
\]
This is true for any final selection of a common-size subset of these K marks, in particular the row-wise selected novel-marker subset used internally by the projected entropy theorem.

Within each group, use exactly that theorem and its final uniform number of selected marks per row. Its entropy conclusion before subtracting H(P,G) is
\[
H_2(I\mid P,G,J=j)\le
\zeta\log_2 M_j+O_{\eta,K,\lambda}(1+\log_2(2+\log M_j+\log F))
\]
where \(M_j\) is the group population. The condition \(F^8\gg\log M_j\) holds by the polynomial total M bound and fixed δ>0. Tiny groups are harmless (the same inequality, or trivial constant-size entropy). Choosing the original row uniformly and then a final selected color uniformly keeps the row uniform within each group, since the selected count is fixed. Using (2),
\[
\begin{aligned}
\log_2 M&=H_2(I)\\
&\le H_2(P,G)+H_2(J\mid P,G)+H_2(I\mid P,G,J)\\
&\le\log_2(NK)+O_A(K\log F+\log\log n)+\zeta\log_2 M .
\end{aligned}
\]
Thus choose \(\zeta\) sufficiently small in ε first, then fixed η,K from the projected-order theorem, then \(\delta\) sufficiently small relative to ε/K. We get
\[
\tag{3}
M\le n^{1+\varepsilon}
\]
for sufficiently large n whenever the stated dispersed-angle mark condition holds with these choices (allow the prior polylog thinning loss by choosing smaller intermediate exponents). No limit on radial spread, angular coordinate bit length, physical query radius, or amount of vertical precision is used.

The same grouping argument applies if each row may choose its anchor from a fixed set of \(n^{o(1)}\) possible anchors (encode its ID), or more generally if the possible anchor IDs **given any final selected marker** number \(n^{o(1)}\) and the ensuing stock charts/cells are fixed once the anchor is given. That conditional anchor bound is a separate hypothesis; arbitrary row-specific anchors are not authorized by the common-anchor proof.

## 3. Relation to the radially lacunary alternative

This theorem applies in particular when a row's extracted actual radial comb markers about the common anchor have an angular distribution meeting the mark hypotheses. All their extremely separated radii are now heights in the projective chart, which are exactly handled by the new depth-independent projected entropy. No reduction into finitely many angular windows or numerical angle-dependence constant is needed, and the earlier T2405 gap-only counterexample is not contradicted: its angular points can be near a line at precision much finer than the stated dispersion scale, and such rows need not meet the hypotheses.

If the angular points of a row are concentrated in an arbitrarily narrow line band even after allowed local normalization, or cannot furnish a dispersed 2D subset of directions, this theorem has not settled that row. A different thin-angle chart/scale/slope mechanism is required. Also the radius-scale ownership result for physical locations did not bound the conditional anchor IDs of arbitrary row-specific combs; that remains genuinely separate. Therefore (3) is a precision-free conditional low-codegree incidence theorem, not a proof of the whole free three-dimensional conjecture.

## 4. Physical replay

The replay constructs actual rational open-ball rows containing planar direction patches at extremely separated physical radial scales, with ordinary physical power and exclusive separator inequalities. It applies (1) exactly to each physical label and checks the unchanged real signs and the actual projected angular coordinates. Some direction patches have tiny angular scales compared with others, despite the disparate physical radial heights. The selected normalization cells and angular ownership are verified at true rational projected locations. The three exact banks with scale-gap exponents 12, 120 and 400 have 18 true ball rows, 1,728 actual labels, 10,368 actual ball powers, 8,640 exact projective affine identities and separator signs, 45 nonvertical separators, 18 angular cube containments, 31,517 nested angular-cell checks, 1,494 heavy steps, and 1,713 retained angular ownership marks. The projected entropy companion packet provides independent mixed-heavy-path controls; the present replay is a new physical/projective transfer audit, not an experimental substitute for the entropy proof.
