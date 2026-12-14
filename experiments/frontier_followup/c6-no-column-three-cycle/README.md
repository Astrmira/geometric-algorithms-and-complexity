# No column 3-cycle in the full modular menu

Keep the previous full three-column Euclidean ball hypotheses, p≥5 prime.
Then **the induced isometry group G has order ≤4**. In particular if all
hits must lie on their respective sphere boundaries, |G|≤2. These are
obstructions, not assertions of existence of an order-four example.

Use the previous result: G acts by (x,z)↦(π(x),az+b_x), with z=y
at the endpoints, z=−2y in the middle and ∑b_x=0. Its kernel on columns
is trivial or one half-turn. As before take the faithful orthogonal action
about the centroid, extended trivially off the affine span.

## Three columns in a cycle are impossible

If the image in S₃ contains a 3-cycle, there is a lift g of order three:
square a lift of order six if necessary. Reindex columns in cycle order.
The isometry is a rotation through 120 degrees (orient the axis accordingly).
The average of the three iterates of the zero-label triple in label space
is an invariant triple, since 3 is invertible and the action affine.
Subtract its labels. Now the orbits are

    O_u = ((0,u),(1,a u),(2,a² u)),    a³=1.

Each is a regular triangle; denote the transverse angle of its first
vertex by θ_u. The three indices 0,1,−1 have this property: for every
ordered pair u,v of distinct indices among them there exists a query
touching O_u in column 0 and O_v in column 1 whose column 2 belongs
to a third orbit. Indeed solve u+a v+a² w=0. For a=1, w is the remaining
index; for a≠1, 1+a+a²=0 forces w distinct from both u,v.

To select only one point of each orbit, the center's transverse direction
must make angles strictly below 60 degrees with both selected vectors.
Thus θ_u and θ_v+120° have circular distance <120°, and the same holds
with u,v reversed. These inequalities put θ_u−θ_v mod 360° strictly
between 120° and 240°. Three directions cannot all have pairwise circular
distance strictly above 120°. This proves the exclusion.

## An extension of the half-turn kernel

Now the image has size at most two. For |G|>2 the column kernel must be
the half-turn, whose three fixed sites give an invariant origin in label
space after a shift as above. The nonidentity column action swaps the
two extreme fixed sites on the axis. Let g be a lift with multiplier a.
If its square is the kernel generator, a²=−1, forcing p≡1 mod 4.
In this case G is cyclic of order four. Otherwise a=±1, so after
multiplying by the kernel generator if necessary there is a lift with
multiplier 1. This involution fixes the remaining column pointwise and
swaps the extremes label for label. If it is a reflection, choose two
different labels i,j whose sites in the first extreme column lie on
the same side of the mirror (there are p sites, all strictly off it).
The query selecting i from the first extreme and j from the second
requires a center on both sides, impossible. A central inversion fixes
only one point, so the lift must be a half-turn. The remaining column
therefore lies on a line, namely its axis, perpendicular to the first
axis since the new half-turn swaps the extremes. Thus the order-four
Klein case requires a collinear column. In particular p≡3 mod 4 with
no collinear column implies |G|≤2. This last paragraph is conditional;
it does not decide either residual order-four case.
