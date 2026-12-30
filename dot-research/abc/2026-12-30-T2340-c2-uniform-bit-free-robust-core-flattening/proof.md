# C2: bit-free robust-core packing and a uniform local flattening condition

A new necessary geometric restriction for actual ball trace families with small pairwise overlap, and for the exponential-overlap law of expensive traces. It requires no bound on coordinate or query precision. For almost every trace of a polynomially large low-overlap family, **every sufficiently large subset of its hits, selected at any physical scale**, can be made thin about some affine hyperplane by removing only O(d t) labels. This is a local relative-diameter statement, not a global fixed-plane or small-net theorem.

## 1. Robust cores, strict separation, and query winner points

Let F be a family of distinct actual open Euclidean ball traces on N distinct stock sites in R^d; choose one witnessing ball B_A per A. Assume any two distinct traces share at most t labels, where t is a nonnegative integer. Closed-ball traces also satisfy the comparison below, or finite witnesses can be made strict while preserving the trace.

For any subset S⊆A with |S|>(d+1)t, define its t-deletion robust core

  K_t(S)=intersection_{U⊆S, |U|<=t} conv(S\U).

This is a nonempty compact convex set: any d+1 participating convex hulls contain a common remaining stock label (the sum of their deleted sizes is <=(d+1)t), so Helly gives a nonempty total intersection. The core lies in conv(S).

If S⊆A and S'⊆A' for distinct original traces, then K_t(S)⊆conv(S\A') and K_t(S')⊆conv(S'\A) because at most t labels are removed in either case. Original ball power functions f_A(x)=R_A²-||x-c_A||² have affine difference f_A-f_A'. It is strictly positive on A\A' and strictly negative on A'\A, hence strictly separates these two convex cores. In particular all such chosen cores from distinct original traces are disjoint, even if the selected subsets are not themselves ball traces. This is crucial for arbitrary local subsets.

For S=A, the entire K_t(A) also lies strictly inside B_A (inside-ball convexity, compact finite hull) and satisfies f_A(x)>f_{A'}(x) for every A'≠A, simultaneously. Thus it lies in the actual strict power-winner cell of B_A. Every query of size >(d+1)t has a genuine winner point within its robust hit hull, not merely an exposed parameter unrelated to its hits and not necessarily a point private to just that ball.

In query-parameter notation z_A=(2c_A,R_A²-||c_A||²), this strict winning point yields a strictly exposed upper-hull vertex of the parameter set under a functional of the form (x,1). Equivalently, if c_A could be written as a convex combination of other centers with its height h_A=R_A²-||c_A||² at most the combined heights, choosing an LP maximizer of combined height at fixed c_A would use at most d+1 other centers. Then for every x, f_A(x)<=their weighted average power, so all its stock hits would lie in their union, contradicting |A|>(d+1)t. This is a coordinate-free query-side counterpart to the earlier primal convex-anchor condition. It does not imply a private stock label for every ball.

## 2. Fat robust cores across all local subsets: O_d(N rho^{-d}) count

Fix 0<rho<=1. Call an original trace A **locally fat** if it has at least one subset S⊆A with |S|>(d+1)t, diameter D_S>0, and K_t(S) containing a Euclidean d-ball of radius >=rho D_S. Select exactly one such witness subset and one such contained ball per locally fat trace. There is no preselected patch, location, or scale; each witness can be chosen after the whole family is known.

Use a standard constant-separation well-separated pair decomposition (WSPD) of the original stock P. We use only its existence with O_d(N) pairs of disjoint nonempty stock sets X,Y, covering every unordered pair of distinct labels, with max(diam X,diam Y)<=dist(X,Y)/4. The Callahan–Kosaraju theorem supplies this after choosing a fixed sufficiently large separation constant. No bit or spread assumption is needed.

For each chosen subset S select a diameter-realizing pair p,q∈S and assign it to a WSPD pair X,Y (oriented so p∈X). For any fixed WSPD pair write D_0=dist(X,Y)>0 and choose a fixed stock representative x_0∈X. Every assigned D_S=||p-q|| lies in [D_0,(3/2)D_0], since the two cluster diameters are each <=D_0/4. Every point in K_t(S)⊆conv(S) is at distance <=D_S from p by convexity of the closed ball around p of radius D_S. In particular the center of the contained robust ball lies within D_S+diam(X)<=2D_0 of x_0. Its radius is at least rho D_0. Replace it by the concentric ball of radius exactly rho D_0; these replacement balls from distinct assigned traces are disjoint by Section 1. All are contained in the ball about x_0 of radius (2+rho)D_0<=3D_0. Comparison of volumes gives at most (3/rho)^d traces assigned to this WSPD pair. Summing over the O_d(N) pairs establishes

  # {locally fat original traces} <= C_d N rho^{-d}.                  (1)

Using one selected witness per trace is what makes (1) simultaneous over **all** local subsets of each original trace: we did not union-bound over choices of subsets, scales, patches or orientations. If a trace outside the counted family has any subset of the specified cardinality, its robust core cannot contain a rho-relative ball.

Primary source for WSPD: P. Callahan and S. Kosaraju, *A Decomposition of Multidimensional Point Sets with Applications to k-Nearest-Neighbors and n-Body Potential Fields*, JACM 42 (1995), pp. 67–90. Primary paper PDF: https://graphics.stanford.edu/courses/cs468-03-winter/Papers/callahan_kosaraju.pdf . The fixed-separation linear number of pairs is the only external decomposition theorem used.

## 3. Thin core implies thin slab of almost all local hits

We use two elementary convex facts and give details to account for exact deletion counts.

**Width vs inradius.** For a full-dimensional compact convex K, John's ellipsoid theorem implies its minimum directional width is at most 2d times the inradius of K. Indeed if E⊆K⊆c+d(E-c), the shortest semi-axis of E is no larger than K's inradius, and the corresponding width of K is at most 2d times that semi-axis. For a completely elementary fixed-dimension constant, choose a maximum-volume inscribed simplex T. If an x∈K has barycentric coefficients λ_i relative to its vertices, replacing vertex i gives |λ_i|<=1 by maximality. Hence λ_i>=-1, and K⊆g+(d+2)(T-g) with g the centroid (write λ_i+1 as nonnegative weights summing to d+2). If h_min is the minimum simplex altitude, its inradius r_T=1/(Σ_i 1/h_i)>=h_min/(d+1). Choose that facet-normal direction. Then width(K)<=(d+2)h_min<=(d+1)(d+2)r_T<=(d+1)(d+2)inradius(K). We can use either constant C_d. If K is lower-dimensional some directional width is zero.

**Helly thinning.** Let S satisfy |S|>(d+1)t and K=K_t(S). In a unit direction u put H_max=max_{x∈K}u·x and H_min=min_{x∈K}u·x. The finite family of all deletion hulls conv(S\U), |U|<=t, together with the open halfspace {x:u·x>H_max}, has empty intersection. By Helly there is an empty subfamily of at most d+1 sets. It must contain the halfspace, because the hulls alone all contain K. Hence deleting the union of at most d of the corresponding U sets, at most dt labels, makes every remaining stock label satisfy u·x<=H_max (each lies in all selected hulls). Apply the same argument to the lower side, deleting at most another dt labels. Thus after deleting at most 2dt stock labels from S, every remaining label lies in the closed slab [H_min,H_max] in the chosen direction.

Combine these facts with (1). For every original trace outside the locally-fat exception count, and **every** subset S⊆A with |S|>(d+1)t, D_S>0, the inradius of K_t(S) is <rho D_S. Therefore there is a slab of width <=C_d rho D_S containing all but at most 2dt labels of that S. In R^3 this is a thin affine-planar slab; in general dimension it is near a hyperplane. The statement is uniform across arbitrary local selected subsets, not simply whole-trace diameters.

If M=|F|>=N^{1+epsilon}, take rho=N^{-epsilon/(2d)}. The number of exceptional original traces is O_d(N^{1+epsilon/2})=o(M). All remaining traces have the local flattening property just stated. This is bit-free. If a subset's diameter is carried by the few removed outliers, the slab width is still measured relative to that subset's original diameter; it is not claimed relative to the remaining subset diameter. The simultaneous statement allows one to inspect smaller subsets afresh, but not to assume a global common flattening direction or a finite bounded-scale decomposition.

## 4. Exponential overlap laws and pair-co-degree corollaries

Assume a law pi on actual size-k traces satisfies the main 11-concentration overlap bound

  Pr_{I~pi}(|I∩A|>=j) <= N^{-1}(ln N)^C exp(-lambda_0 j)

for every fixed trace A and integer 1<=j<=k. Fix t<k (so a trace has large enough subsets if k>(d+1)t). Define the bad family by existence of a locally fat witness at deletion budget t. Greedily extract bad traces, after each selected A discarding all remaining bad traces sharing >=t+1 labels. The selected actual family has pairwise overlap <=t and each member comes with a fat local witness, so its size is bounded by (1). Each discard step loses at most the stated overlap-tail mass for j=t+1 (including the selected trace itself). Thus

  pi(bad) <= C_d rho^{-d} (ln N)^C exp(-lambda_0(t+1)).             (2)

For k>=c0 ln N, choose a small fixed zeta>0 with zeta<1/(d+1), t=floor(zeta k), and rho=N^{-delta} with 0<delta<lambda_0 zeta c0/(2d). Then the exceptional law mass is polynomially small. Outside it, every local subset S of > (d+1)t labels has all but <=2dt of its labels in a slab of relative thickness C_d N^{-delta}. The fixed zeta can be chosen small compared with any intended retained proportion of the whole trace. This conclusion needs no coordinate-bit hypothesis. It can be combined with the earlier bit-free convex-depth and projected-zone restrictions; it is different from a uniform narrow-cone theorem and does not assert that every hit lies near a common plane.

For a bounded-pair-co-degree k-uniform family, let pair co-degree be <=L. Greedy extraction of a subfamily with pairwise intersections <=1 loses at most 1+binom(k,2)L members per selected trace. Apply (1) with t=1 to the locally-fat subfamily, whether or not all original pairs already have small overlaps. Thus that subfamily has size <=[1+binom(k,2)L] C_d N rho^{-d}. For k=Theta(ln N), bounded L, and polynomially large average degree, a vanishing fraction of traces can be locally fat at suitably small delta, and all other traces have the thin-slab characterization simultaneously on arbitrary local subsets. The *definition* of local fatness uses only the subset and deletion budget t=1, so the bound on the original fat count is valid even when the original family overlaps more than one. Any nonfat original trace then has the thin-slab property for all |S|>d+1 subsets, independent of overlap. This gives a strong geometric restriction on the unbounded-precision C2 candidate, but not a contradiction to its existence.

## 5. Remaining geometric gap

Flattening directions and subset diameters may depend on the query and the local chosen subset; arbitrary narrow near-planar stacks can still have many layers. To deduce the full near-linear low-co-degree bound without bit restrictions, one would additionally need a uniform inexpensive way to classify or order those projected stacks across all their scales (or another argument ruling them out). The present theorem is a strict local, simultaneous, relative-diameter condition and a global exception bound, not such a grouping theorem.

## 6. Exact replay

The companion replay constructs actual strict ball traces with rational separated tetrahedral hit clusters spanning tiny and huge scales, verifies robust fat-core balls by checking all relevant deletion choices and exact tetrahedral facet inequalities, checks a finite well-separated pair grouping and strict core separation, and provides literal thin-slab/Helly deletion certificates and a parent trace with a fat local subset hidden by a far outlier. These controls verify the mechanism and the strengthened local-subset distinction; the proofs establish the general result.
