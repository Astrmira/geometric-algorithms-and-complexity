# The 87-point optimum is stable under explicit coordinate perturbations

For the [fixed 135-site integer sample](../c7-grid-strong-net-exact-87/README.md),
perturb each coordinate of each site by at most 2^-48 of the
listed grid unit, independently. The exact strong-net number
for bounded open three-dimensional balls at threshold three
**remains 87**. This conservative deterministic radius is not an
estimate of the maximal rounding tolerance. In particular, this is
not a certification of rounding to a coarser grid.

The lower certificate uses the same 6,793 strict witness balls.
If M bounds, coordinatewise, the distance of any site to the center
of a particular witness ball, then perturbing sites by ε≤1 changes
their squared distances by at most (6M+3)ε. The exact recomputed
minimum ball slack justifies the stated bound for every witness.

For the upper certificate we use the *same* 87 selected sites and
the *same* 1,006 four-row supports. A certificate uses rows (i,j)
with i unselected and j selected. In M the corresponding column is
(x_j−x_i,1); let b_j=||x_j||²−||x_i||² for that row, and let w solve
M w = (0,0,0,1). The exact checker finds all systems invertible,
all weights strictly positive and wᵀb<0. Thus all outside triples
are still ruled out if these properties persist for the perturbed
columns M′ and right sides b′.

Put K=||M⁻¹||∞ (induced max-row-sum norm), z=M⁻ᵀb, and let R bound
the largest absolute coordinate of an original site. For site
coordinate error ε, ||M′−M||∞≤8ε. If ε≤1/(16K), the Neumann bound
gives invertibility and ||w′−w||∞≤16Kε, since ||w||∞≤1.
Taking ε≤min(w)/(32K) preserves positivity and the last row keeps
sum w′=1. Without using any bound on the center of a prospective
ball,
~~~
  b'ᵀw' − bᵀw = [(b'−b)ᵀ − zᵀ(M'−M)]w'
                 ≤ ε(12R+6+2||z_{1:3}||₁).
~~~
Using half the computed negative margin protects the upper
certificate uniformly, including against centers arbitrarily far
away. Run `python3 -B verify.py | diff - CHECK.txt` to check both
sides in rational arithmetic. The proof is local to this example;
it does not address larger perturbations or the C5 equality case.
