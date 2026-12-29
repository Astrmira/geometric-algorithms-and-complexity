# Sharp universal constants for connected shape-set scale spans

The self-contained argument in `c4-ellipse-finite-length-continuum.md` gave 3 H¹≤span_min≤24 H¹ for a compact connected determinant-one SPD shape set X with finite intrinsic one-dimensional Hausdorff measure H¹=H¹_d(X). Here the upper constant can be sharpened to **6**, and both 3 and 6 are optimal in this particular shape space. This uses a known continuum parametrization theorem for the upper bound; the geometric scale reduction and sharpness examples follow from our previous results.

## Upper bound by a published theorem

Giovanni Alberti and Martino Ottolini, *On the structure of continua with finite length and Gołąb's semicontinuity theorem*, Nonlinear Analysis 153 (2017), 35–55, [DOI 10.1016/j.na.2016.10.012](https://doi.org/10.1016/j.na.2016.10.012), [arXiv:1705.09941](https://arxiv.org/abs/1705.09941), Theorem 4.4, prove that a compact connected metric space with finite one-dimensional Hausdorff measure has a closed surjective Lipschitz parametrization of length exactly twice that measure. Their theorem applies to X equipped with the determinant-one SPD shape metric. Therefore its shortest ambient covering path length L(X) is at most 2 H¹. The previous exact free-scale/cover identity gives

    3 H¹_d(X) ≤ span_min(X)=3 L(X) ≤ 6 H¹_d(X).

The left inequality holds because any finite-length covering curve has length at least the Hausdorff measure of its image subset X. No continuity of the scale assignment is required; the previous continuous one-scale theorem still requires a simple rectifiable arc or a singleton. We credit the finite-length-continuum parametrization theorem to the above authors (who attribute an earlier Lipschitz-parametrization result in their remark). The companion self-contained net/tree bound remains a weaker proof of the qualitative equivalence without invoking that theorem.

## Both constants are sharp in the SPD shape space

For the lower constant 3, take X to be any nontrivial metric geodesic segment of length L. Its H¹ equals L and it itself is an admissible covering path, so span_min=3L.

For the upper constant 6, fix n≥3 and a large radial length L. In the shape space take n determinant-one radial geodesics from I, with respective principal-axis directions theta_j=j pi/n, ending at

    S_j(L)=R(theta_j) diag(exp(L),exp(−L)) R(theta_j)^T.

Each radial segment u↦S_j(u), 0≤u≤L, has metric length L by the explicit geodesic formula. Distinct segments meet only at I (at positive u their unordered principal-axis shape determines theta modulo pi and the larger eigenvalue), so the compact connected star X_n,L has H¹=nL. Its endpoint palette consists of n equal-aspect shapes at equal angular gaps with r=exp(L). The previous exact fixed-aspect formula, or simply the least pairwise endpoint distance, supplies

    H(endpoint palette) = (n−1)⋅2 asinh(sinh(L) sin(pi/n)).

By the free-scale characterization, span_min(X_n,L) is at least three times this endpoint-palette path cost. For each fixed n, as L→infinity the bracketed distance divided by L tends to 2. Therefore

    liminf_(L→infinity) span_min(X_n,L)/H¹(X_n,L) ≥ 6 (1−1/n).

Let n tend to infinity. The universal upper bound 6 proves the supremum of the ratio span_min/H¹ over all such nontrivial finite-length connected shape sets is exactly 6. The construction uses only ordinary hyperbolic radial geodesics and finite endpoint palettes; it allows the covering path to shortcut through the ambient shape space, so the sharpness does not depend on forbidding such shortcuts.

Thus the two sharp universal constants for **free single-scale assignments** on compact connected finite-length shape sets are 3 and 6. The exact value for a given set remains three times its shortest ambient covering-path length. Neither bound concerns the strong-net optimum outside the universal all-translates pseudodisk mechanism.
