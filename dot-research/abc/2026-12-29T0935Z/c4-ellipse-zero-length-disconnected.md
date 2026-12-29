# Disconnected compact sets: zero Hausdorff length can still require infinite scale span

The connectedness hypothesis in `c4-ellipse-finite-length-continuum.md` and its sharp-constant refinement is necessary. For arbitrary compact sets the exact rectifiable-cover/finite-palette-supremum criterion of `c4-ellipse-rectifiable-cover.md` remains the correct free-assignment condition. Finite one-dimensional Hausdorff measure by itself is insufficient.

Here is a concrete countable compact counterexample in the determinant-one SPD shape space. In a small chart near the identity use

    S(x,y) = [[1+x, y], [y, (1+y²)/(1+x)]],    |x|,|y|<1/4.

It is SPD with determinant one. On a sufficiently small closed chart, the shape distance d is bi-Lipschitz equivalent to Euclidean distance in (x,y): its relative generalized eigenvalue bounds are comparable to operator-norm matrix differences while all eigenvalues stay uniformly bounded above and below, and the displayed parameterization and its coordinate inverse are Lipschitz on the chart.

For n≥4, place a square of side epsilon_n=2^(-n)/10 near (2^(-n),0), with x,y ranges chosen so that the squares are disjoint and approach (0,0). In each square take an m_n-by-m_n grid with m_n=2^(2n). Let X be the union of all these finite shape grids together with the identity. This is countable and compact (the only cross-cluster accumulation point is the identity), so its one-dimensional Hausdorff measure is zero.

On the n-th finite grid the m_n² distinct shapes have pairwise metric separation at least c epsilon_n/m_n for one chart constant c>0. Hence every ordering path of that grid has length at least

    (m_n²−1) c epsilon_n/m_n = Omega(2^n).

The supremum of the finite-palette minimum ordering lengths over subsets of X is therefore infinite. The exact free-scale/cover theorem shows that **no bounded log-area assignment can make all translated shapes pairwise pseudodisk-compatible**, despite H¹_d(X)=0. This is a shape-space obstruction even when the scale assignment is completely discontinuous. It does not assert a strong-net lower bound outside this compatibility mechanism.
