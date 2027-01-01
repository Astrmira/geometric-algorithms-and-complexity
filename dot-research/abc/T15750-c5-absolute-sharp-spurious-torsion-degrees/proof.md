# Sharp absolute torsion degree spectrum, with torsion-free covered unions

Status: full proof complete, independently audited before archival. Ordinary Euclidean balls, compact positive-reach sets, at or below the sharp center-dependent reach threshold. This closes the ABSOLUTE possible torsion degree question; it does not assert a classification of all possible torsion groups in the low-degree interval or solve unrestricted H(16,3).

## Main theorem

For a finite ordinary restricted-ball nerve on any closed subset of R^d of reach>=tau>0, under closed radii
 R_i²<=tau²+(tau−dist(c_i,A))²,
the possible absolute integral torsion degrees are EXACTLY
  [1,d−3] ∪ [6,2d−4]
with empty intervals omitted. More strongly every degree in the stated union can exhibit spurious torsion even when the actual covered union U is connected and has torsion-free integral homology. In the low-degree interval we explicitly realize Z/2 torsion in the chosen degree, and no other torsion; in the high-degree interval arbitrary prescribed finite abelian torsion group in the chosen degree is possible, by the earlier sharp hemisphere construction.

In particular absolute spurious torsion appears first in ambient dimension FOUR, in degree 1. This differs from the exact first dimension FIVE for torsion of the nerve-map HOMOTOPY COFIBER, proved previously. A nerve-map cofiber can have torsion-free homology while attaching one actual filled contact sphere creates torsion in the nerve itself. The present construction demonstrates this precisely.

## Upper bound and high-degree sharpness

The independently frozen absolute geometric filling theorem
 T15730 (absolute geometric filling)
proved this upper range: absolute nerve homotopy equals the actual embedded compact locally contractible U^+ (U with the full contact disks filled) with local hemisphere nerves attached at points; Alexander duality and universal coefficients allow torsion in the Euclidean U^+ only in degrees 1..d−3, and the prior sharp cofiber/local-nerve torsion bound allows the local contribution only in degrees 6..2d−4. Hence no other degree is possible.

For any d>=5 and j in 6..2d−4, choose contact normal rank k<=d with k+1<=j<=2k−4. The independently frozen theorem
 T15710 (complete cofiber torsion spectrum)
gives actual sharp-threshold ordinary hemispheres on the round sphere S^{k−1} whose restricted nerve's torsion subgroup is any given finite group G exactly in degree j. Their union is the entire connected round sphere, whose integral homology is torsion-free. Embed that sphere and those centers in R^d if necessary; for a set embedded in an affine subspace, orthogonal projection shows nearest points depend only on the in-plane coordinate and reach is unchanged. Thus every high-degree case is genuinely spurious torsion, and the R5 RP^2 packet supplies an explicit rational physical minimal-rank bank.

It remains to realize the entire low interval with torsion-free U. We give a new construction using punctured closed nonorientable manifolds and a single critical ball.

## 1. Explicit closed nonorientable n-manifold embedded in R^{n+2}

For n>=2, take the ordinary unit sphere bundle of a nonorientable rank-n real subbundle of the trivial normal rank-(n+1) bundle of a circle in R^{n+2}. Here is an explicit smooth embedding; it avoids any general embedding theorem.

Let γ(θ)=(3 cosθ,3 sinθ,0,...,0). Define its radial unit normal N_0(θ)=(cosθ,sinθ,0,...,0), and use the constant coordinate normals e_3,...,e_{n+2}. Put
  ell(θ)=cos(θ/2) N_0(θ)+sin(θ/2)e_3.
This unit normal flips sign after a full circuit. The line it spans is well-defined on the circle (a Möbius line), orthogonal to the n−1 trivial normal directions e_4,...,e_{n+2}. For y=(y_0,...,y_{n−1})∈S^{n−1}, set
  Phi(θ,y)=γ(θ)+y_0 ell(θ)+Σ_{j=1}^{n−1} y_j e_{j+3},
using the mapping-torus identification (2π,y)~(0,(-y_0,y_1,...,y_{n−1})). This formula is smooth across that identification, since ell and its derivatives flip signs while the remaining frames are periodic. It is a smooth embedding: the polar radius in the first two coordinates is 3+y_0 cos(θ/2)>=2, so those coordinates recover the angle θ modulo 2π, and the normal coordinates then recover y with exactly the stated seam identification. Fiber derivatives span the expected tangent space inside the normal fiber; the angle derivative has nonzero tangential component along the base circle, with coefficient the positive polar radius. Thus the differential is injective. Compactness makes this injective immersion an embedding.

Let M_0 be its image. It is the mapping torus of reflection of S^{n−1} in one coordinate, a connected smooth closed nonorientable n-manifold. Compute its homology by the standard mapping-torus (Wang) sequence. The monodromy is identity on H_0=Z and acts by −1 on H_{n−1}=Z. For n>=3 the only nonzero groups are H_0=Z, H_1=Z and H_{n−1}=Z/2, with H_n=0. For n=2, the same sequence gives H_1=Z⊕Z/2 and H_2=0 (the short extension by the free H_0 invariant splits). In all cases the sole torsion is exactly Z/2 in degree n−1. This is the familiar twisted sphere bundle, with n=2 giving a Klein bottle embedded in R^4.

## 2. Flatten a local disk patch while keeping positive reach

At any point p∈M_0, rotate and translate coordinates to identify its tangent n-plane with the first n coordinate directions and p with the origin. In a sufficiently small tubular coordinate neighborhood, the embedded manifold is a smooth graph f over an open n-disk in that plane, with f(0)=0 and Df(0)=0. Choose a smooth scalar cutoff φ equal to zero on a smaller centered disk and one outside a slightly larger disk still in the chart, with 0<=φ<=1. Replace the graph by φ f on this chart and leave the manifold unchanged elsewhere.

The modified piece remains a smooth graph and agrees with the old graph on an open collar of the patch boundary. Choose the chart cylinder so the original manifold has no other sheets there and the support of the modification lies strictly inside it; shrinking the chart if needed, multiplying the normal graph height by a number in [0,1] stays in this cylinder and cannot create intersections with the rest of the manifold. The result M is a compact smooth embedded manifold diffeomorphic to M_0, containing a genuinely planar open n-disk centered at p. In particular there exists δ>0 such that M∩B(p,δ) is exactly the centered open disk of radius δ in its tangent plane (take the ambient ball inside the flat graph neighborhood and away from every other sheet).

A compact smooth embedded manifold without boundary has positive reach: the compact tubular-neighborhood theorem gives a uniform small normal neighborhood in which the Euclidean nearest-point projection is unique. Equivalently use the standard positive-reach theorem for compact C² embedded submanifolds. Denote this positive reach of M by ρ.

Pick 0<r<min(ρ,δ/4), and REMOVE only the open planar n-disk of radius r centered at p from M. Let A be the remaining closed set. It is a compact smooth manifold with boundary, diffeomorphic to M with a single open n-disk removed. It remains connected, since n>=2 and paths crossing the disk can be detoured along its connected boundary sphere.

## 3. Exact reach and full critical contact sphere of the punctured manifold

We prove reach(A)=r, not just some unspecified small positive constant. The point p has distance exactly r to A and its contact set is the full round (n−1)-sphere of radius r in the flattened tangent plane. Every remaining point of M in B(p,δ) is planar outside the open disk and the other points of M lie at distance>=δ>r, proving this contact assertion.

Now let x be any ambient point with dist(x,A)<r. Since A⊂M, dist(x,M)<r<ρ, so the nearest point y=pi_M(x) is unique. If y∈A, it is also the unique nearest point in A. Otherwise y lies in the removed open flat disk. Because M is a smooth full local graph at y and y is a distance minimizer on M, x−y is orthogonal to the tangent plane, which is the same fixed flat plane throughout this disk. Moreover
 |x−p|<=|x−y|+|y−p|<2r.
Any point of A outside B(p,δ) is then at distance at least δ−|x−p|>2r from x, so cannot be a nearest point. Thus the nearest point in A must lie in the planar annulus inside that ball. In the plane its closest possible coordinate to y inside the annulus is the radial boundary point
  q=p+r(y−p)/|y−p|
when y≠p. This point is uniquely minimizing by the ordinary Euclidean radial nearest-point inequality for the outside of a round disk; the additional normal offset x−y has a constant squared norm and does not affect that uniqueness. If y=p, every point of the planar annulus has distance at least r to x, and all nonplanar points are farther than r, contradicting dist(x,A)<r. Hence y≠p and the nearest point q is unique. This proves reach(A)>=r. The full contact sphere at p proves equality.

This argument also proves the same reach lower bound if A is embedded into any higher ambient space by adding zero coordinates: for x=(x_parallel,x_perp) the squared distance to that set is dist(x_parallel,A)^2+||x_perp||², and nearest points depend only on x_parallel. Thus uniqueness below r is unchanged.

## 4. Covered union torsion-free, nerve gains exactly Z/2

The punctured manifold A has torsion-free integral homology. To check this, (M,A) is the relative disk/boundary pair by excision (or collapsing A to a point), with relative integral homology Z in degree n and zero elsewhere. For every i<=n−2 the long exact sequence identifies H_i(A) with H_i(M), which is torsion-free in that range by the mapping-torus calculation. In top possible degree n−1, the manifold with nonempty boundary has H^n(A;Z)=0: for example triangulate it and successively collapse top-dimensional simplices along a spanning tree in their dual adjacency graph rooted at a boundary simplex, giving a homotopy model of dimension at most n−1 (the connected interior gives a connected dual graph), or use the standard top cohomology vanishing for compact connected manifolds with nonempty boundary. Its finitely generated H_{n−1} is therefore torsion-free by universal coefficients. Higher homology vanishes. This covers n=2 as well (the punctured Klein bottle is homotopy equivalent to a graph).

Cover A by finitely many closed balls of radius r/2 centered at points in A (compactness supplies a finite subcover of the open balls, which remain a cover when closed). Add the ONE actual closed ball B(p,r) centered at the puncture. The covered union is exactly U=A. The small balls have strict-below-threshold radii; any intersection containing one of them is an absolute retract. The extra central ball is an actual critical contact ball:
  A∩B(p,r)=the full round S^{n−1} of radius r,
  reach(A)=r, dist(p,A)=r, threshold radius exactly r.
It creates the only exceptional center p. No radius-r/2 ball contains p in the convex hull of its actual section, since it is centered in A and every point of the ball is at distance at most r/2 from A. Thus active I_p consists only of the central ball, and its local nerve is a point.

The absolute geometric filling theorem therefore identifies the actual restricted ordinary nerve up to homotopy with
  A ∪ conv(S^{n−1}) = M,
while the covered union U is the torsion-free punctured manifold. As calculated above, M has precisely Z/2 torsion in degree n−1. This is actual spurious absolute nerve torsion caused by one full critical contact sphere filling. The corresponding mapping cone is merely S^n (its local nerve is a point), hence has completely torsion-free homology. This also directly illustrates the difference between absolute and cofiber torsion.

Given any desired low degree i with 1<=i<=d−3, choose n=i+1>=2, so n+2<=d. The explicit embedding in R^{n+2} can be embedded into R^d as above (and if desired scale A and the balls by 1/r so the reach is exactly1). The construction gives that spurious Z/2 in degree i and no other torsion. Together with the high-degree sharpness, this proves every degree of the absolute range is attained with connected torsion-free U.

## Scope

The low range proof uses one explicit Z/2 group per selected degree and does not assert arbitrary finite abelian torsion groups in this range, unlike the high-range full-rank/cofiber constructions. It also does not require the underlying A to be full-dimensional; its compact smooth punctured manifold embeds in the claimed ambient dimension and has exact reach. The interval exclusion is valid for arbitrary finite closed ball families at the larger sharp threshold, while the low example already uses the simpler R_i<=reach regime. Thus ambient dimension FOUR is indeed the first possible absolute (and first spurious) torsion dimension, whereas the nerve-map cofiber's first torsion dimension is FIVE. No assertion about unrestricted ordinary finite point-stock nerves outside the reach threshold, no H(16,3) closure and no priority claim.
