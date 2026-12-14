# C7: a global common-affine deformation barrier and sharp scope controls

For this fixed exact 550-trace reference layout (135 labeled sites,
621 prescribed triples), **no single nonsingular affine map with
singular-value condition number at most 8,261** introduces even
one of its 71 absent strict ball traces. The map may act on every
site and need not be close to the identity in position; all ball
centers and radii can be chosen afresh. This is not a global 550
upper bound under arbitrary repositioning or unbounded affine
anisotropy.

Conversely, for **each of the 71 absent triples separately**, an
explicit integer linear map makes that triple a strict Euclidean
ball trace of the transformed 135-site layout. These are different
maps, typically very anisotropic. The controls are not a single
551-trace arrangement and do not assert that old traces survive.

## Affine obstruction

An affine map with linear part L amounts to one common positive
definite quadratic metric Q=LᵀL, followed by arbitrary centers
and radii. For each absent triple use one of its exact signed
five-site affine dependencies from the reference local-barrier
packet. Signs are positive on required insiders and negative on
required outsiders; coefficients c have zero sum and zero weighted
point sum. In translated integer reference units let
C=Σ c_i P_i P_iᵀ. A strict ball in metric Q would require
tr(CQ)<0, because its affine-in-P terms cancel in the signed
sum. All checked old gaps t=tr(C) are strictly positive.

Let N(C) sum the magnitudes of the negative eigenvalues of C.
Since `mI≼Q≼MI` for positive m, we have

    tr(CQ) ≥ m t − (M−m) N(C).

Indeed the positive and negative spectral parts of C are PSD
and 0≼Q−mI≼(M−m)I. Also M/m=κ(L)^2.
To bound N(C) exactly, whenever h=vᵀCv>0 subtract the PSD
rank-one matrix (Cv)(Cv)ᵀ/h. The residual K has v in its
kernel and N(C)≤N(K), as follows from
`N(H)=max_{0≼P≼I}−tr(PH)`. For the rank-at-most-two
residual, its potentially nonzero eigenvalues have sum s=tr(K)
and squared sum f=tr(K²). If f≤s² they have the same weak sign,
so N(K)=max(0,−s); otherwise
N(K)=(√(2f−s²)−s)/2. We take the square root **upward** by
integer comparison, and choose the best bound over three
coordinate starts and two steps of C-power iteration.
The limiting chosen certificate has target (37,64,119);
the minimum guaranteed squared-condition threshold lies between
68,246,159 and 68,246,160, strictly greater than 8,261².
No optimality of that threshold is claimed.

## Exact constructive controls beyond the bounded class

Every absent triple is noncollinear and has no coplanar outsider,
checked directly on integer sites. For a triple with plane normal n,
N=n·n, use its rational in-plane circumcenter. The integer map

    L = N I + k n nᵀ

scales in-plane distances uniformly by N and normal displacement
by N(1+k). The metric therefore adds (k²+2k) times squared
normal distance after the common in-plane scaling is removed.
Each required insider has zero normal distance; every outsider
has positive squared normal distance. At finite explicitly
computed integer k the circumradius comparison becomes strict
against all outsiders. The checker forms the rational Euclidean
center and verifies literal transformed squared-distance signs
on all 135 sites for each separate map. These are geometric
positive controls even though the single-layout record remains 550.

Replay: `python -B verify.py ../c7-550-full-both/FAST.jsonl | diff - CHECK.txt`.
The packet checks the exact reference FAST SHA, reconstructs the
blocker signs and weights, and performs all matrix and Euclidean
decisions with integers or rational arithmetic. No coordinate
solver or fixed old ball centers are used in the obstruction.
