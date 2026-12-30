# Extension: the metric-palette exponent for k-subset traces is k, for 2<=k<=d

Use precisely the guarded rational general-position stock P of the companion pair theorem, with n cores and N=(d+2)n total sites. For every fixed d>=2 and 2<=k<=d, the minimum number of unrestricted SPD metric shapes required to realize ALL k-element subsets as strict exact ellipsoid traces has worst-case order Theta_{d,k}(N^k). More precisely this stock needs at least binom(n,k)/binom(d,k) shapes, while binom(N,k) is a universal upper whenever every k-subset is feasible. Here every such subset really is feasible, including those using any guards. For d=k the per-shape lower-certificate cap is one designated core k-set. The case k=1 is instead trivial with a single Euclidean metric and small enough radii, and no assertion is made for k>d.

## Per-shape cap from the earlier forest proof

Fix a normalized SPD form Q. For every strict k-subset trace consisting entirely of cores, F(p_i)<0 and all of its local guards are strict outsiders, at every included core p_i. Thus the prior gradient estimate ||grad F(p_i)||<C delta holds at each of them. Join every pair of cores belonging to any one of these actual witnessed k-sets by an edge. For any edge, its two gradient inequalities hold under the same realizing quadratic power for that k-set, so subtraction yields ||Q(p_j-p_i)||<C delta. Different edges may originate from different translates/radii, which is immaterial because this inequality involves only their common Q.

The same d-forest determinant contradiction therefore applies to the entire union graph: the total forest rank is at most d-1. Every witnessed k-set belongs to one component, since it spans a clique in that graph. If component sizes are s_1,...,s_l, their positive ranks a_i=s_i-1 sum at most d-1. There are at most sum_i binom(a_i+1,k) distinct witnessed k-sets. For k>=2 this is at most binom(d,k). One elementary proof is to take disjoint sets of a_i vertices plus one shared anchor; the distinct k-subsets within each individual group (anchor plus its private vertices) are pairwise disjoint as k-subsets, since the groups intersect only in the anchor and k>=2. They inject into k-subsets of the union, whose size is 1+sum a_i<=d. Thus at least binom(n,k)/binom(d,k) metric shapes are necessary to cover all designated core k-sets.

## Every actual k-subset is a strict ellipsoid trace

Take any k-element subset T, 2<=k<=d. Full affine general position ensures its affine hull has dimension k-1 and contains no outsider of P (otherwise some at most d+1 stock points are affinely dependent, extend to a (d+1)-subset if needed). Let L be its direction subspace, let c be its centroid, and P_L/P_perp be the Euclidean orthogonal projections. Let D=max_{x in T}||x-c||^2>0 and beta=min_{y outside T}||P_perp(y-c)||^2>0. For any positive tau smaller than min(1/2,beta/(2D)), the SPD form

    Q_tau = tau P_L + P_perp

and squared radius 2 tau D about c have every member strictly inside and every outsider strictly outside. With rational sites the projections, center, suitable tau, and squared radius are all rational. These witnesses use no degeneracy and apply simultaneously to all k-subsets (one witness per subset suffices for the universal upper). As in the pair theorem all stock coordinates have O_d(log n) bits; the Gram determinant formula for P_L has polynomial-bit numerator/denominator, and the nonzero outsider's squared distance is at least inverse polynomial in n for fixed d. Thus the necessary shapes can even be chosen with polynomial-in-n eccentricity (the ratio largest/smallest axis is tau^(-1/2)); no uniform constant eccentricity is asserted.

## Independent controls

The companion higher-subset-replay.py reuses the already frozen rational guard-stock generator and exact determinant routine, then independently constructs each subset witness by the Gram matrix (no numerical fit). With common integer coordinate scale S, v=k x - sum_{a in T}a on the integer stock and W the matrix of k-1 difference vectors, write H=W^T W, D0=det(H)>0, t=W^T v, J=t^T adj(H)t. The squared distance to the direction-span complement, times k^2 S^2 D0, is exactly D0||v||^2-J. It vanishes for all selected sites and is strictly positive for every outsider. If V0=max_{x in T}||v||^2 and A/B=tau=min(1/2,min_outsider(D0||v||^2-J)/(4 D0 V0)), then an outsider's strict power test is

    B D0 ||v||^2 - (B-A) J > 2 A D0 V0.

Endpoints obey the reverse strict inequality since J=D0||v||^2 and V0>0. Thus all target and outsider signs can be checked as integers, including guard-bearing sets. This is a polynomial-bit exact physical control, not a merely abstract combinatorial trace family. Neither this extension nor the underlying pair theorem asserts anything about the two-coaxial-metric contrast threshold.
