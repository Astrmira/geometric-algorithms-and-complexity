# C5 one-site nets and sharp high-threshold radial profile

Let P be n distinct Euclidean sites and for any p in P define its closed-halfspace Tukey depth
d_P(p)=min_{v!=0} #{q in P:v·(q-p)>=0}; put D(P)=max_p d_P(p). The maximum number of points that can lie in an unrestricted ball trace avoiding p is exactly n-d_P(p). If a ball avoids p, its trace's convex hull excludes p, by convexity, and strict separation from p puts every contained point on one side of a hyperplane avoiding p. Conversely take an orientation attaining the minimum closed side count, and use the labels on the other, strict side. Move the cutoff slightly toward those included labels to preserve all signs while keeping p excluded. Every such finite strict affine halfspace trace is realizable by a sufficiently large ball. Explicitly a halfspace v·q<theta can be realized by center -T v and squared radius T²||v||²+2T theta; its power condition is ||q||²+2T(v·q-theta)<0, which has the prescribed strict signs for large T. The finite value n-d_P(p) is therefore attainable. In particular tau_k(P)=1 iff k>n-D(P).

Now consider exactly m radial pairs through o with arbitrary positive asymmetric radii. The earlier common-centroid energy theorem shows the lowest-energy pair (energy r_i s_i for unit directions) is a strong m-net: any ball avoiding that pair cannot fully contain any other pair, so it has <=m-1 points. Thus tau_k<=2 for every k>=m. Combining with the one-site/depth criterion gives the exact paired high-threshold profile

   tau_k(P)=1 if k>2m-D(P), else 2,   m<=k<=2m.             (1)

If m>=d and every <=d radial directions are linearly independent, for an endpoint p on pair i choose d-1 other pair directions and a nonzero v perpendicular to them, selecting sign so v·(p-o)>0 (possible by independence). The closed halfspace through p on the side v·(q-p)>=0 excludes both endpoints of those d-1 pairs because their scores relative to origin are zero. For other pairs the positive cutoff permits at most one endpoint. Thus d_P(p)<=m-d+1 for every p and D(P)<=m-d+1. Consequently tau_k is exactly 2 throughout m<=k<=m+d-1. If instead all original sites are convex-position, D(P)=1 because each vertex is strictly exposed, so tau_k=2 for m<=k<=2m-1 and tau_{2m}=1. For the preceding centered tetrahedral equal-sphere example this gives together with the other radial theorems tau6=tau7=4, tau8,...,tau15=2, tau16=1.

## Sharp first possible one-site threshold

Choose integer radial directions u_i with every d independent. Set o=0, let p=u_1 be the short endpoint, q_1=-R u_1, and all other pairs plus/minus R u_i. For d-subsets J of {2,...,m}, let A_J be the matrix with those direction rows and B=max_J ||A_J^{-1}||_infty (row-sum matrix norm; finite and rational). If fewer than d other indices exist, at most d-1 of them could ever be missed, so no bound is needed. Otherwise take integer R>B||p||_1.

For any nonzero v, if v·p<=0, the closed halfspace v·q>=v·p contains at least one endpoint from every pair because one has nonnegative score. If v·p>0, p is included. Suppose another pair j misses this halfspace entirely. Then R|v·u_j|<v·p<=||v||_infty||p||_1. If d other pairs miss entirely, taking those rows A_J gives
    ||v||_infty <= B ||A_J v||_infty < (B||p||_1/R)||v||_infty,
a contradiction. At most d-1 other pairs may be entirely absent. Hence every closed halfspace through p contains >=m-d+1 labels, i.e. d_P(p)>=m-d+1. The earlier universal upper gives equality and D(P)=m-d+1. Formula (1) becomes

    tau_k=2 for m<=k<=m+d-1,
    tau_k=1 for m+d<=k<=2m.

Thus the generic paired interval where 2 is inevitable cannot be extended even one threshold. Construction uses only finite integer endpoints and exact inverse-norm bound.

## Exact controls

Take 3D m=8 direction rows (1,i,i²) for 1<=i<=8. Every triple is independent by Vandermonde. For the 35 triples of other directions used in the proof, exact adjugate-cofactor row sums give maximum inverse infinity norm B=194/2=97. Short endpoint p=(1,1,1), take R=293 >97*3. The resulting physical 16-site stock has d_P(p)=6. The general inequality proves all directions, not merely sampled directions. The replay verifies each cofactor inverse residual exactly, constructs a through-p halfspace attaining the depth six, and for each of the 16 sites exhibits an actual huge ball avoiding just the required site and containing at least ten others (the exact strict halfspace complement). This independently verifies lower bound tau>=2 up to k=10; the depth proof gives tau>=11 thresholds equal to one by p itself. In the same replay each centered equal-sphere stock site has an exact opposite large ball excluding only itself and containing all other 15, as a finite control of the extended exact profile there. Totals: 35 inverse triples, 315 exact inverse-row checks, 16 halfspace checks, 256 strict powers for the depth stock and 256 for centered sphere stock. Scope remains radial-pair subclass, not unrestricted H16 r3.