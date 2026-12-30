# Smooth/tame common interval cloning of sphere contacts: exact coplanarity dichotomy

This is a precise bridge, and obstruction to a natural bridge, from C6 rich empty sphere contacts to C1 simultaneous prefix refinement. It is stronger than a first- or second-order jet obstruction: for fixed continuous clone paths with any finite leading sphere-power order (in particular analytic or continuous semialgebraic/Puiseux curves), noncoplanar contacts cannot support even a three-point common interior interval mask at arbitrarily small scale. No differentiability or convergence of the testing spheres is assumed. Conversely one coplanar contact row admits exact coherent interval cloning by straight tangent curves. Full multi-row compatibility is a separate requirement.

## 1. Noncoplanar obstruction

Let an actual sphere with center c0 and radius r0>0 contain on its boundary fixed distinct contact points p_i∈R³, including four affinely independent ones. For each contact take a fixed continuous path p_i(s), s≥0, with p_i(0)=p_i. We assume for each i that its original sphere power

    g_i(s)=||p_i(s)−c0||²−r0²

either is identically zero in some right neighborhood of zero, or has a finite nonzero leading power

    g_i(s)=a_i s^(ν_i)+o(s^(ν_i)),   a_i≠0, ν_i>0.

These assumptions hold in particular for real analytic paths with any finite order of contact, and for continuous semialgebraic paths by their one-variable leading Puiseux expansions. We require only that scalar power asymptotic and path continuity, not a smooth point derivative, and ν_i may be different for every contact.

**Theorem.** For all sufficiently small epsilon>0 there is no ordinary open ball B_epsilon such that simultaneously for all these contacts its actual clone p_i(epsilon) is hit and both p_i(0) and p_i(2epsilon) are missed. In fact the forbidden third endpoint can be p_i(t epsilon) for any fixed t>1. The hypothetical spheres need not converge to the original sphere, or be chosen by a smooth or algebraic rule. Hits are strict and misses may lie on the boundary.

### Proof

Suppose such a sequence of arbitrarily small epsilon exists. Write c_epsilon=c0+d for its center, r_epsilon its radius, and A_i=||p_i−c_epsilon||²−r_epsilon²≥0 for its power at the missed initial point. For any s,

    F_epsilon(p_i(s))
       = A_i + g_i(s) − 2d·(p_i(s)−p_i).

Let A=max_i A_i, G=max_i |g_i(epsilon)|, and
omega=max over i and s∈{epsilon,t epsilon} of ||p_i(s)−p_i||. All base points are on the original sphere, so for every i,j,

    A_i−A_j = −2d·(p_i−p_j).

The differences of four affinely independent base points span R³. Since each A_i lies in [0,A], these fixed three independent equations give ||d||≤C0 A. This crucial estimate does not assume a priori bounds on c_epsilon or r_epsilon.

The actual hit at p_i(epsilon) implies

    A_i < −g_i(epsilon)+2d·(p_i(epsilon)−p_i)
        ≤ G + 2 C0 A omega.

Continuity gives omega→0, so for sufficiently small epsilon, taking the maximum yields A≤2G and ||d||≤2C0 G. In particular the testing centers automatically converge to c0, and the actual radius squared converges to r0² (by the equations for A_i). This convergence was derived solely from the literal hit/miss comparisons.

If all the g_i vanish identically near zero, G=0 and these estimates force A=0,d=0. Then every tested clone lies exactly on the true sphere and cannot be a strict hit, contradiction.

Otherwise let ν=min_i ν_i over the nonzero functions and choose an i attaining this finite minimum. We have G=O(epsilon^ν) and d=O(epsilon^ν), so for each of the tested finite t values the extra term involving d and path displacement is o(epsilon^ν). If a_i>0, the middle power

    F_epsilon(p_i(epsilon)) = A_i + a_i epsilon^ν+o(epsilon^ν)

is strictly positive for small epsilon, since A_i≥0. If a_i<0, compare the right miss to the middle hit:

    F_epsilon(p_i(t epsilon))−F_epsilon(p_i(epsilon))
        = a_i(t^ν−1) epsilon^ν + o(epsilon^ν) < 0.

But a miss has nonnegative power and a strict hit negative power, so this difference must be positive. Both signs yield a contradiction. The proof is for arbitrarily small epsilon and gives an eventual exclusion; it does not require uniform estimates of leading orders across an independently varying sequence of base contact configurations.

This explains the nondegenerate C² jet obstruction as a special case, but also deals with arbitrary higher finite tangency orders, fractional powers, and nonsmooth testing sphere choices. Highly oscillatory *infinitely flat* radial power functions lacking a fixed leading order are not covered.

## 2. Sharp coplanar positive construction for a single row

If at least three distinct contacts of a sphere are coplanar, they lie on a genuine circle. Let the circle have center o, radius R>0, plane normal unit n, and the original sphere center c=o+h n. Its radius squared is r_B²=R²+h². For each contact p_i define a straight clone direction

    v_i = n + (h/R²)(p_i−o).

Then (p_i−c)·v_i=0, n·v_i=1, and all norms squared agree at

    L=||v_i||²=1+h²/R².

Take the actual straight clone path p_i(t)=p_i+t v_i. For any desired small interval (T−W,T+W), W>0, choose an ordinary sphere with

    c_T=c+T L n,
    r_T²=r_B² + 2 T L h + T²(L²−L) + L W².

Direct expansion of its actual sphere power at any clone yields exactly

    ||p_i(t)−c_T||²−r_T² = L[(t−T)²−W²].

The radius remains positive for all sufficiently small T,W. This is an exact true ball construction, not an approximation. It simultaneously supports arbitrary intervals of the clone parameter, including disjoint prefix blocks on a finite digital line. If other original stock points are strict misses of the base sphere, arbitrary continuous local clone paths at those outsiders still remain misses for sufficiently small all offsets by the finite strict margin and continuity.

Thus among single base rows with at least three distinct boundary contacts, the coplanar condition is sufficient for this natural interval cloning, and noncoplanarity forbids it for all fixed finite-order paths. (Three sphere contacts are necessarily coplanar; noncoplanarity first occurs with at least four.)

For a whole base family one cannot choose clone directions separately for each row: each label must use one physical clone path across all rows. A sufficient shared straight-direction criterion is: for each incident row B there exist a vector d_B and number L_B>0,κ_B such that all its contacts obey

    (p_i−c_B)·v_i=0,  ||v_i||²=L_B,
    d_B·v_i=L_B,      d_B·(p_i−c_B)=κ_B.

Then moving the center by T d_B and using squared radius
r_B²−2Tκ_B+T²(||d_B||²−L_B)+L_B W² yields the same exact interval power L_B[(t−T)²−W²] at every contact of that row. These equations explain why common tangent directions and compatibility of the sphere pencils matter. They are not asserted automatically for arbitrary rich coplanar families.

The negative theorem is row-wise: if any designated base contact row is noncoplanar, that row cannot participate in such fixed finite-order shrinking interior-interval cloning even if all the other rows can. Consequently a large rich tetrahedral/noncoplanar Delaunay-contact construction in 3D does not by itself give the prefix refinement required for the original C1 all-scale lower by this natural finite-order mechanism. This does not prove that those constructions cannot be used by a different hierarchy, non-shrinking or epsilon-dependent point placement, or non-tame clone mechanism.

## 3. Exact finite controls and sharp examples

The standalone replay has two independent types of physical control.

For noncoplanar rows it takes four affinely independent rational unit-sphere contacts (the three positive coordinate unit vectors and the negative first one). In this specific tetrahedron the differences of the base powers give ||d||_1≤2A exactly whenever all missed base powers lie in [0,A]. With omega now the maximum coordinate displacement and omega≤1/8, the hit inequalities yield A≤2G as above and every perturbation term has absolute value ≤8G omega. Thus either a positive base-sphere power g_i(epsilon)>8G omega, or a negative difference g_i(t epsilon)−g_i(epsilon)<−16G omega, is an **exact finite inequality certificate** that no ordinary testing ball can have all requested signs. The all-spherical G=0 case is exact as well. The replay validates these certificates for radial leading powers of orders one/two, mixed orders, rational rotation paths staying precisely on the sphere, opposite fourth-order curvature departures, and finite fractional Puiseux paths (in the last controls choose t=4 so all evaluated offsets remain rational). There are 39 exact infeasible finite banks. The test uses actual squared Euclidean powers on real rational contact/clone points, not a sampled-center search to infer infeasibility.

For coplanar rows it constructs six rational contacts on the unit planar circle, five different original center heights h, and three clone-refinement scales. It computes the true ordinary sphere center/radius formula for varied intervals and verifies 1,890 exact power identities and strict interval signs on the actual clone points. Two additional off-circle original misses are cloned and checked as 270 genuine outsider exclusions. This independently validates the sharp positive case, including spheres whose centers do not lie in the circle plane.

The theorem concerns a common interior-interval refinement at an already identified base contact row. It does not rule out one-sided prefix tests, arbitrary row-specific clone allocation that is not fixed as epsilon→0, thick original traces, or unrestricted noncontact ball constructions for C1.