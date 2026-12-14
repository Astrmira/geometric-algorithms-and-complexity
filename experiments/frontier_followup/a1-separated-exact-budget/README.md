# A1: separated covering nets have a dimension break in exact calls

Use Euclidean scalar site-distance oracles and exact stored site
geometry as in the affine-rank result, but now require **both**
h-coverage of a bounded convex Ω and intersite distances ≥h.
For worst-case exact deterministic NN with unlimited
history-dependent relative calls and 0<ε≤1/100, the sharp hard
budgets at d=1,2,3,4,... are

    1, 2, 4, 5, ... .

In d≥3 the d+1 answer holds for every fixed 0<ε<1. No optimality
claim for larger errors in dimensions 1 and 2. These are worst-case
over variable finite inputs, not iid samples. The upper bounds need
only the existing relative search and its terminal survivor scores.

## Low dimensions: remove reflection with a third relative score

Write r for the true NN radius. In the terminal survivor set S
all distances lie in [r,ρ²r]⊂[r,1.1r], ρ=(1+ε)/(1−ε), and all NN
are retained. If r=0, the zero score identifies its site; a singleton
can also be returned. Distinct sites have separation ≥h≥r.

In one dimension at most one survivor is on each side of q.
One exact call at either of two survivors leaves at most the mirror
of q about that site. The other site's mirror distance increases
by twice the queried distance, incompatible with its relative
score (two feasible positive distances must have ratio ≤ρ).

In the plane, if |S|≤2 read those sites. Otherwise take the two
closest sites **to each other** in S and call them exactly. Let
a be their separation. Among any three survivor directions there
is an angular gap ≤120 degrees, hence

    r ≤ a ≤ √3 · 1.1r.

Place the pair at (±a/2,0) in local coordinates, q=(u,v). The
difference of its two squared distances gives |u|≤0.105r.
Their average gives

    v² ≥ r² − a²/4 − u² ≥ (1−3·1.1²/4−0.105²)r² > (0.28r)².

For any third survivor (w,z) both its distances to the pair are
at least a. If |z|≤0.4r then both |w±a/2|≥√(a²−0.16r²)>0.91r
and in fact each exceeds a/2. So w must be outside the segment,
|w|>a/2+0.91r. This contradicts |w−u|≤1.1r. Thus the two
possible query locations reflected in the pair's line give squared
distances to this third site differing by

    4|vz| > 0.448r² > (ρ²−1) · (1.1r)².

They cannot both fit the retained relative reading, so the two
exact calls fix all comparisons. All operations can be performed
in stored site coordinates; no query coordinates are an input.
A closest-pair scan costs constant work here by h-packing.

The one-dimensional lower example is ±1 and queries ±s for
s>0 sufficiently small, Ω=[−1,1], h=1. All relative calls can
return one. For d=2 take the three unit equilateral directions
p_i and Ω their convex hull, h=1. For each first exact choice
p_i, use the two queries (1−cos t)p_i ± sin(t)w with w a unit
perpendicular to p_i. For sufficiently small t>0 these are
interior, admit relative replies one, have exact distance one
to p_i and opposite unique winners among the two remaining sites.
The hull has covering radius ≤1 since the mean squared distance
from any x in it to a random vertex of mean x is 1−||x||².
Thus one exact call cannot suffice, even with adaptive first choice.

## Dimensions at least three: a flattened simplex adversary

The affine-basis identity gives d+1 calls. For sharpness take two
orthogonal equatorial groups in R^(d−1): ±e_1 and the d−1 unit
vertices of a centered regular simplex in its perpendicular
(d−2)-space. Scale these vectors by √(1−τ²), then append last
coordinate +τ on the pair and −τ on the other group. Denote the
resulting d+1 sites by p_l. For τ>0 small they are an affine
simplex containing 0 strictly inside (mass 1/2 uniformly assigned
to each group), with all norms 1 and separations tending to at
least √2. Each d of the equatorial vectors is affinely independent
in the equator: the intact group spans its own space affinely
including zero, and the other group minus one vertex is linearly
independent in its complementary space. Thus every lifted facet
plane tends to the equatorial plane; its reflection of zero tends
to zero. Each d lifted site vectors are linearly independent, since
their affine plane does not contain zero.

Fix b=ε/8, Ω=conv(P ∪ closed_ball(0,b)), h=1+b.
Choose τ so small that separation exceeds h and all facet
reflections of zero have norm <b/2. For coverage any x∈Ω is
within b of some y∈conv(P) (replace the central-ball term by
zero); by the hull variance identity above some vertex is within
one of y. All queries in the b-ball admit every approximate
reply equal to one.

Give exact reply one at the first d−1 distinct queried sites B.
Let i be the next exact choice and j the omitted site. For every
ordered pair i,j there is a common continuation with incompatible
NN outputs. To see this, define z(t) by the independent d equations

    z(t)·p_l = t for l in B,     z(t)·p_i = −1.

Its dot with p_j is strictly positive at t=0 by the strictly
positive barycentric relation for zero. Put x=2t z(t)/||z(t)||².
For sufficiently small t>0, x tends to zero, ||x−p_l||²=1
on B, ||x−p_i||²>1, and ||x−p_j||²<1 since z(t)·p_j>t.
Thus j uniquely wins. Reflect x through the facet of all sites
except j to get x'. Both queries are in the b-ball for small t,
and match **every** exact reply at B and i. At t=0 the facet
reflection of zero is strictly farther from p_j than zero was:
zero and p_j are strictly on the same side of that facet.
Hence for small positive t, j loses at x'. A fixed tie rule on B
does not affect the contradiction.

Repeated queries carry no additional information here. The first
d−1 exact replies and all relative replies precede the choice of
i, and every such finite prefix can be completed to a pair above.
Even a cap-d randomized policy cannot have zero error: fix one
pair per ordered i,j and use the uniform distribution over these
2d(d+1) inputs. Each deterministic policy fails on at least one
of them, padding early stops arbitrarily. A nonterminating
all-one prefix with fewer than d distinct calls already fails
on a compatible input. This does not bound expected reads at
an allowed nonzero error.

Run python3 check.py for exact Gram-matrix controls of all ordered
choices in d=3,...,10 and the planar separation constants.
