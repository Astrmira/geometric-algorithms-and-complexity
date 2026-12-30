# C1: robust-interior and finite-anchor linear nets for full planar ball traces

This note extends the signed-power argument for unrestricted full-collinear ball traces to two genuine subclasses of full planar traces. A query's **entire** actual stock trace must be contained in one affine plane; no restriction on its orientation, physical scale, or precision is imposed. The result does not assert that all full planar traces have linear nets.

## 1. Convex-variance witness identity

For a ball B(c,R), let f_B(x)=R^2-||x-c||^2 be its power margin. Fix any point p and a finite convex combination p=Σ_j λ_j q_j (λ_j>=0, Σλ_j=1). Then

  Σ_j λ_j f_B(q_j) = f_B(p)-Σ_j λ_j ||q_j-p||^2.             (1)

This follows by expanding f_B(q_j) around p: the linear term averages to zero. Write v=Σ_j λ_j||q_j-p||^2 for the witness variance. If all witness points are hits of an open ball, then f_B(p)>v; if all are nonhits, then f_B(p)<=v. For closed balls these inequalities become >= and <, respectively. Consequently, for a fixed ball, if it hits all the points of one convex witness for p and misses all the points of another, the first witness variance is strictly smaller than the second.

## 2. Robust-interior owner and scale-free linear net

Let A=B∩P be a full planar trace of affine dimension two and H=aff(A). Call p∈A **robust-interior in A** if for every affine line l⊆H through p we have

  p ∈ conv(A \ l).

The line removes p itself as well as all other labels on it. Relative-interior assumptions alone are not enough to infer this condition; we expressly require the deletion condition. Since a finite stock supplies only finitely many lines through p carrying another label, it is equivalent to checking those lines and the deletion of p alone.

Suppose p is robust-interior in full traces A=B∩P and A'=B'∩P on distinct affine planes H,H'. Both planes contain p. If H∩H' is a line l, obtain convex witnesses for p supported in A\l and A'\l, respectively. These sets are disjoint from the other carrier and hence from the other trace. If H∩H'={p} (possible in ambient dimension >=4), choose any line through p in each plane; the corresponding witness also avoids the other carrier. Write their variances v,v'. The original ball hits all first witness points and misses all second witness points, so v<v'. The second ball implies v'<v, impossible. Thus a stock label is robust-interior in at most one actual full planar carrier plane. No condition on how many different planes or traces exist is needed.

For each plane H let G_H be all stock labels that are robust-interior in some actual full planar trace on H. These sets are mutually disjoint by the owner argument, hence Σ_H |G_H|<=N. Every nonempty such family uses only finitely many planes, since the affine dimension-two traces each contain three noncollinear stock labels. A ball restricted to H is a planar disk (or, for closed balls, possibly a point; a point cannot have a dimension-two trace). For absolute threshold k and fixed 0<eta<=1, assume a query B has at least k total hits and at least eta k robust-interior labels. On each G_H put a planar strong disk net of absolute threshold t=ceil(eta k), using O(|G_H|/t) labels and none if |G_H|<t. Such linear-size disk epsilon-nets are classical, via the 3D halfspace paraboloid lift. The query has t or more hits on its actual carrier's G_H, so is hit. The total is O(N/(eta k)), independent of scale, precision, and the number of carriers.

Weighted version: if a query has at least weight r and at least eta r of robust-interior labels, use weighted planar disk nets on G_H of absolute weight eta r, with total O(W/(eta r)). The ordinary finite planar disk theorem extends to arbitrary nonnegative weights by approximating weights by rational multiples, preserving every heavy range at half threshold, using the multiset version of the same theorem, and replacing repeated chosen labels by their sites. Equivalently the theorem is usually stated directly for a finite weighted measure. For any finite dyadic threshold family, union the nets from the coarser thresholds to obtain nested nets with the same constant-order bound. This nested statement presumes the same fixed eta.

## 3. A wider static finite-anchor criterion

Robustness is sufficient but can be stronger than necessary. Here is another exact mechanism with bounded plane multiplicity even without uniqueness.

For any site p and allowed stock T⊆P\{p}, if p∈conv(T), minimize

  V(p;T)=min{Σ_{q∈T} λ_q||q-p||^2 : Σλ_q=1, Σλ_q q=p, λ_q>=0}.

The feasible region is a compact polytope, and the objective is linear. An extreme minimizer uses at most d+1 labels in ambient R^d: if more than d+1 have positive coefficients, their vectors (1,q) are linearly dependent, and a sufficiently small signed change preserves feasibility in both directions, contradicting extremality. Fix any such minimizer once for each T we use and denote its support by S(p;T). If the LP is infeasible, its support is empty.

**Anchor witness lemma.** Whenever p∈conv(B∩T), the ball B must contain at least one label of S(p;T). Indeed a convex witness on B∩T has variance at least V(p;T), while its hit powers imply f_B(p)>V(p;T). If B misses the fixed minimizer's entire support its variance gives f_B(p)<=V(p;T), a contradiction by (1). Closed balls interchange strictness. The fixed support is independent of any query.

Now fix S_p=S(p;P\{p}) (at most d+1 labels). For every q∈S_p define the actual line l_{p,q} through p and q and fix S_{p,q}=S(p;P\l_{p,q}) (at most d+1 labels). For ambient R^3, preassign to p the at most 16 affine planes

  H(p,q,z)=aff{p,q,z},   q∈S_p, z∈S_{p,q}.

Each is genuinely a plane, because z is outside l_{p,q}; repeated planes can be deduplicated. In ambient R^d there are instead at most (d+1)^2 planes. For an actual full planar trace A=B∩P on H, call p∈A **anchor-interior** if there exists q∈S_p∩A such that p∈conv(A\l_{p,q}). The second anchor witness lemma forces some z∈S_{p,q}∩A. Then p,q,z are three noncollinear actual hits in H, so H is preassigned to p. In particular every robust-interior label is anchor-interior: robust deletion implies p∈conv(A\{p}), so the first witness ensures S_p∩A nonempty, and all its line deletions leave p in the convex hull.

Let K_H be every stock label p with H in its preassigned candidate plane bank, regardless of which query may later certify it. Σ_H |K_H|<=16N in R^3 (or (d+1)^2 N in general). Apply an ordinary disk net to each K_H with absolute threshold ceil(eta k). Every full planar query containing at least eta k anchor-interior labels on H is hit, because those actual labels all belong to K_H and lie in its disk. Total O(N/(eta k)) in R^3. Weighted and nested versions follow exactly as in Section 2.

This criterion handles some p that fail the all-line robust deletion test. It deliberately makes no claim for labels p that are convex-interior but for which every available first anchor q∈S_p∩A has its line essential to the convex containment. Nor does it control arbitrary hull-vertex-heavy planar traces.

## 4. Independent controls and external theorem

The companion replay constructs two genuine intersecting planar carrier stocks and actual balls with large out-of-plane center displacement, recomputes all strict ball powers, enumerates every nontrivial line deletion and exact rational barycentric witnesses for the robust-interior criterion, and checks unique carrier assignment. It also checks actual disk section powers and the finite-anchor LP criterion on small exact stocks, with positive and negative controls. Such controls verify the mechanism and boundary cases, not the unrestricted planar question.

The only net-size theorem imported is the classical O(1/epsilon) planar disk strong-net bound (Matoušek, Seidel and Welzl, *How to net a lot with little: small epsilon-nets for disks and halfspaces*, 1990). The convex witness identity, uniqueness, and finite plane assignment are independent elementary arguments.
