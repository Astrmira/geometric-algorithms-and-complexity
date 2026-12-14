# A 44-triple plateau stable under perturbations and sphere reversal

For the given **21-site p=7 layout**, independently perturb each
spatial coordinate of every site by up to 2000 (original maximum
absolute coordinate 10⁶). Allow any family of rainbow triples with
no repeated site pair. Even with arbitrary sphere interiors,
sphere exteriors and affine halfspaces, independently per query,
at most 44 of these triples can be isolated. This includes all
Möbius changes of coordinates with no site at a pole: inverse
images of balls are generalized spherical regions, directly by
substitution in an inversion and clearing the positive denominator.
The statement is local, not a global 44 bound.

Within coordinate perturbations of 1, exactly 44 are possible even
with ordinary balls and the original cyclic roster: all the witness
balls below remain valid. Between 1 and 2000 only the upper bound
is claimed.

## Lower replay

The first 21 rows of cert.txt are XYZ for columns 0,2,1, with labels
0,…,6 in each. Each remaining c j d X Y Z r uses y=c+jx modulo seven,
center C/d with C=(X,Y,Z), squared radius r/d². For each site P the
absolute change of its cleared squared score under perturbations ≤1
is bounded by 2d‖dP−C‖₁+3d². All signs survive.

## Upper replay

For robust44.txt only, order the middle sites by doubled label: index
14+i means label 4i modulo seven. All indices start at zero. The first
44 rows list pairs. Exactly 61 of the 343 rainbow triples do not contain
one of these pairs; each is followed up with a row giving the triple
and six distinct sites in order.

Lift a site p to L(p)=(p,‖p‖²,1). For the six listed rows in order, form
the vector of alternating 5-row determinants, i.e. coefficient (−1)^i
times the determinant deleting index i from the six, starting at zero.
It annihilates the lift by determinant expansion. Up to overall reversal
its signs match selected vs excluded among the six, and every coefficient
is nonzero. Thus no strict affine separation of the lifts is possible.
This rules out all the stated query types. Ties on a designated closed
side can always be removed by changing the constant slightly on a finite
set with strict exclusion on the other side.

To verify the signs throughout the box, for each 5-row matrix M write
D=det M and A=adj M. Under a perturbation of p by δ with |δ_k|≤R=2000,
the affected row of (ΔM)A has ℓ₁ norm bounded by

    R ∑_{k=1}^3 ∑_j |A_{kj}+2p_k A_{4j}| + 3R² ∑_j |A_{4j}|.

Indices in this formula are one-based. Every bound is strictly below
|D| by integer arithmetic. Thus ‖ΔM M⁻¹‖∞<1, so the determinant cannot
vanish or change sign along the perturbation segment. This handles
simultaneous changes, not just successive single-site tests.

Therefore every isolatable triple must consume a listed pair, and no
pair can be reused. For discovery the 44 pairs were optimized to avoid
badly conditioned minors. The replay needs neither the search nor any
solver.

Run python3 check.py for 924 lower signs, 61 circuits and 366 signed
minor uses (344 distinct).
