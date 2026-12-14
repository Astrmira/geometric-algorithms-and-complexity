# A sharp column symmetry cap for the full three-column modular menu

Take three columns x=0,1,2 of distinct sites indexed by y in F_p (odd prime).
Every affine query must be an exact trace of a closed Euclidean 3-ball:
it selects the three sites with y=c+jx, no others. No constraints on
witness centers or symmetry of the witnesses. Let G be the group of
permutations of the sites induced by Euclidean isometries that preserve
this *family of requested triples*. Then:

* The kernel K of the action on columns has order at most two. A nonidentity
  kernel element must be a half-turn fixing exactly three collinear sites
  (one per column). The other sites form 3(p−1)/2 swapped pairs. The
  requested triples have one fixed orbit of size one and (p²−1)/2 pairs.
  Thus symmetric witness choice needs only (p²+1)/2 representatives.
* If K is nontrivial then |G|≤4, otherwise |G|≤6. If the selected sites
  must all lie on each witness boundary, K is necessarily trivial.
* The strict p=5 ball example in the companion full.txt has |G|=|K|=2,
  attaining the kernel bound. It is not a simultaneous boundary construction.

## Proof

Two distinct sites share a column exactly if no requested triple contains
them both, so G permutes the columns. Write z=(y,−2y,y) by column,
so triples have z labels summing to zero. For given column permutation
π the label maps f_x satisfy f_0(u)+f_1(v)+f_2(−u−v)=0. Subtract the
values b_x=f_x(0) (summing to zero), set alternately u=0 and v=0, and
obtain a common additive function for columns 0 and 1. As p is prime it
is multiplication by a nonzero scalar a, and the same holds for column 2.
Thus the full combinatorial group is (x,z)↦(π(x),az+b_x).

Work in the affine span around the centroid, extending its isometries
by identity orthogonally, so that this finite group acts faithfully in O(3).
In K an element with a=1 other than the identity acts on at least two
columns in p-cycles, and must be a proper rotation of order p. More
generally no proper rotation of order m≥3 can move sites in two different
columns: two nonfixed orbits give regular m-gons perpendicular to the
same axis. A ball isolating one vertex per polygon has center projecting
to a nonzero transverse direction strictly nearer in angle to that vertex
than to any other of its polygon (selected vs excluded distances are
strictly ordered). Sweeping the direction past the ≤2m boundary rays
of these two nearest-sector diagrams realizes at most 2m pairs, fewer
than the m² required; on a ray there is a tie.

For a≠1 the three fixed sites rule out an improper orthogonal map except
a plane reflection. Two swapped pairs in different columns already exclude
reflection: the center must lie on the side of the selected site for each
pair, so opposite choices are incompatible. Thus only proper half-turns
remain, with a=−1. The multiplier homomorphism is injective on K since
its kernel is trivial. The three fixed sites are collinear on the rotation
axis, and form the unique invariant triple since a triple has just one
site per column. An invariant ball can be chosen for it: average the two
monic squared-distance-minus-squared-radius polynomials and complete
the square (nonempty selected set). No sphere can have three distinct
collinear boundary sites. If K is nontrivial, normality forces G to
preserve the fixed-site set; its action there is its column action.
Three collinear points admit at most two isometries as permutations.
This proves the bounds.

## Why transverse sign tests alone do not obstruct larger p

Shift z labels by their fixed values (summing to zero), and call the
endpoint labels i,j and the negative middle label k=i+j. Half-turn mates
have opposite transverse vectors at equal height. For each triple all
nonaxial selected vectors must lie in an open half-plane through the
origin, by comparison with their respective mates. This angular condition
is feasible simultaneously for *every* odd modulus. Use signed residues
from −n to n, n=(p−1)/2. Assign nonzero labels s the vectors

    sign(s) (1,4|s|+d),   d = −1 (i), +1 (j), 8p (k).

All projective directions are distinct. With i,j of the same sign, the
middle vector either agrees or has higher slope than both and opposite
sign. With opposite signs and unequal sizes, k has the sign of the
larger magnitude and that endpoint has strictly higher slope than the
other. For a zero label only two nonparallel vectors remain (or none).
Hence the signs in slope order change at most once, giving the desired
strict separating functional ±(−t,1). This is a necessary-test escape,
not a simultaneous solution of the actual ball inequalities for p>5.

Run python3 check.py [path/to/full.txt] for the finite group enumeration
(600 candidate permutations) and angular controls through odd modulus 101.
