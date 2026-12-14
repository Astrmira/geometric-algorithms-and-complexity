# A 44-triple plateau even after arbitrary balanced recolouring

For the given **21-site p=7 layout**, independently perturb each
spatial coordinate of every site by up to 2000 (original maximum
absolute coordinate 10⁶). Repartition the perturbed sites arbitrarily into three groups of seven. Allow any family of rainbow triples with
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

For the upper-bound files only, order the middle sites by doubled label: index
14+i means label 4i modulo seven. All indices start at zero. Each row in circuits.txt gives six distinct sites in order.

Lift a site p to L(p)=(p,‖p‖²,1). For the six listed rows in order, form
the vector of alternating 5-row determinants, i.e. coefficient (−1)^i
times the determinant deleting index i from the six, starting at zero.
It annihilates the lift by determinant expansion. Every coefficient is nonzero. Whenever a candidate triple includes
all the positive sites and none of the negative sites, or vice versa,
no strict affine separation of the lifts is possible.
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

## Exhausting all balanced colourings

These 648 signed circuits exclude 804 of the 1330 uncoloured triples.
We grant all 526 others without any geometric condition. For each
balanced partition A,B,C, retain only triples meeting all three groups.
The C++ replay represents a group as a bitmask; A contains the least
index, B the least remaining index, and C is forced. This lists all
66,512,160 unordered balanced partitions exactly once.

1. Every triple in a linear family consumes a different AB pair. Reject
   if five or more of the 49 AB pairs have no possible completion in
   C; also test BC and CA. This leaves 30,133 partitions.
2. For each a in A, triples containing a give a matching between B,C,
   because neither ab nor ac can be repeated. Sum the seven maximum
   matching sizes computed by augmenting paths. Reject a sum ≤44,
   repeating with the roles cycled. This leaves 22 partitions.
3. For each residual partition, pairs.txt gives its three masks followed
   by at most 44 indices in the zero-based lexicographic list of all
   unordered site pairs. The interpreter verifies that each eligible
   triple contains one of these pairs. A linear family cannot reuse a
   pair and hence has size at most 44.

The exclusion step is independent of the partition. There is no need
for an assumption that the six sites in a circuit all meet different
colours, or that the family extends to a Latin square.

Run python3 check.py with g++ available and assertions enabled. The
only compiled code enumerates finite sets of triples, not geometry.
