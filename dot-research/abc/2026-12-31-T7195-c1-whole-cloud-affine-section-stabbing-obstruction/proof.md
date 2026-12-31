# C1: an affine-section obstruction to clone-product amplification in three-dimensional balls

This is a geometry-agnostic obstruction to one natural all-scale mechanism. It applies to arbitrary free real three-dimensional ball realizations, including highly noncanonical interleaved clone arrangements and base banks with large physical pair codegree. The exact hypothesis is that the rows used for amplification select whole clone clouds and that the lifted clouds can be stabbed by a small collection of affine hyperplanes. It does not say all possible prefix constructions have that property.

## 1. Whole-cloud rows and a stabbing theorem

Let C_1,...,C_n be finite nonempty pairwise disjoint clouds of distinct physical sites in R^3. Give their labels positive weights w_i, with total W. (Equal clouds of s replicas have w_i=s if the physical threshold counts replicas.) A full-cloud row is an index set A such that some actual ordinary open ball contains **all** sites in each C_i for i in A and no site in C_i for i outside A. We count the transversal on cloud labels for a family F of such rows, restricted to rows of weight >=r>0. Equivalently selecting one actual site in a selected cloud hits every full-cloud query that includes that cloud, with the same cost in selected physical labels. Let R=W/r and assume r<=W.

Use the ordinary ball lift
\[
       v(p)=(p,\|p\|^2)\in{\mathbb R}^4,\qquad
       K_i=\operatorname{conv}\{v(p):p\in C_i\}.
\tag{1}
\]
Suppose L affine hyperplanes in R^4 intersect all but total cloud-label weight W_b of these convex hulls, with W_s=W-W_b the weight of intersected clouds. Then for every fixed 0<alpha<1,
\[
 \tau_r(F)\ \le\
 C_1\min\!\left(n_s,\,L\frac{W_s}{\alpha r}\right)
  + C_2\min\!\left(n_b,\,
       \frac{W_b}{(1-\alpha)r}
                    \ln\!\left(2+\frac{W_b}{(1-\alpha)r}\right)\right) .
\tag{2}
\]
Here n_s,n_b count the corresponding cloud labels. A term is omitted if its group cannot reach the indicated threshold (in particular if its weight is zero). Constants are absolute for this fixed geometry. Usual ceiling or unit additions can be absorbed for contributing groups since W_s/(alpha r)>=1 or W_b/((1-alpha)r)>=1 when the respective term is needed.

In particular taking alpha=1/2, eta=W_b/W gives
\[
          \tau_r(F)\le
                    O\big(R[L+\eta\ln(2+\eta R)]\big).
\tag{3}
\]
With perfect stabbing, one may instead use the direct r threshold and obtain O(LR). There is also the ordinary generic bound O(min(n,R ln(2+R))) for a whole-cloud family, obtained by choosing one arbitrary physical representative for each cloud. Thus when every cloud is intersected, the unweighted bound is
\[
                        O(R\min\{r,L,\ln(2+R)\}).
\tag{4}
\]
For weighted labels one retains the trivial n upper bound rather than replacing n by Rr=W unless the weights are integral >=1.

## 2. Proof: each affine section reduces the lifted dimension by one

An actual ball B(c,radius) has affine positive-inside power in the lift space:
\[
            f_B(x,t)=r_{\rm ball}^2-\|c\|^2+2c\cdot x-t .
\tag{5}
\]
For a full-cloud row A, if i in A, this power is strictly positive at every v(p), p in C_i, hence strictly positive on its entire convex hull K_i. If i not in A it is nonpositive throughout K_i. This also handles possible zero-margin misses exactly; for closed balls the weak/strict signs can be interchanged with the corresponding endpoint convention.

Assign each stabbed cloud i to one of the prescribed hyperplanes H_j that intersects K_i, once and for all, and choose a point q_i in K_i intersect H_j. It is not necessary that q_i lie on the paraboloid. On each such group the original full-cloud row restricted to it is exactly the open halfspace trace
\[
                    \{i:q_i\in H_j,\ f_B(q_i)>0\}.
\tag{6}
\]
Every affine H_j is a copy of R^3, and a restricted affine function may also be constant (full/empty trace). We use the classical linear strong epsilon-net theorem for halfspaces in R^3; a primary modern proof source is Har-Peled, Kaplan, Sharir and Smorodinsky, *Epsilon-Nets for Halfspaces Revisited*, arXiv:1410.3154, https://arxiv.org/abs/1410.3154. The corresponding generic VC bound for three-dimensional balls is O((1/epsilon) ln(2/epsilon)).

Both bounds apply to the weighted cloud labels and possible coinciding q_i. Indeed if two q_i coincide, their membership in every represented full-cloud row is identical by (6); weights can be combined and selecting one representative label suffices. Alternatively, since the represented family is finite, each restricted halfspace query can be strictified by slightly decreasing its constant term to preserve all its open hits and make even its boundary misses strict. Then arbitrarily small distinct perturbations of q_i in the same H_j preserve the finite sign table. For real positive weights, approximate them by integer multiplicities after a sufficiently fine common rescaling, with relative error at most a fixed small number. Tiny replicated perturbations preserve membership in all these finite strict halfspace traces. The unweighted epsilon-net theorem with a slightly smaller relative threshold gives O(W_group/threshold) chosen replicas. Project them back to cloud labels, never increasing the cost. The same rational-replication argument applies to the generic ball bound on chosen physical representatives, after strictifying the finite query set if needed. This explains both duplicate-label and arbitrary extreme-weight cases, not only uniformly weighted distinct section points.

Now any original row of weight >=r either has stabbed-label mass >=alpha r or unstabbed-label mass >=(1-alpha)r. Let W_j be the stabbed weight assigned to H_j. In the first case at least one nonempty H_j group has hit weight >=alpha r W_j/W_s; otherwise their total hit weight would be <alpha r. For every nonempty H_j use the linear halfspace net of threshold alpha r W_j/W_s. Each costs at most C_1 W_s/(alpha r), or the number of group labels if smaller; summing gives the first term of (2). In the second case pick one actual physical site from each unstabbed cloud, with its weight w_i. Their original row restrictions are actual three-dimensional ball traces, because the rows are full-cloud. The generic weighted VC net of threshold (1-alpha)r gives the second term. Union of these two nets proves (2). The group assignment is disjoint, proportional thresholds are real and require no integer divisibility. If no row can reach one threshold that branch can simply be skipped.

## 3. Slice separation as a special obstruction

Suppose an intended clone-product construction has paired clouds {p_i0,p_i1}. Its full-product rows include all pairs belonging to a base index set A, and exclude all pairs outside A. If a single actual ball realizes the global slice {p_i0:1<=i<=n} while excluding all p_i1, its lifted boundary hyperplane intersects every corresponding segment [v(p_i0),v(p_i1)] by the affine sign change. It need not have strict negative slack at the missed endpoint; a boundary equality also supplies a valid intersection point. Any pairing-dependent orientation of the split is equally acceptable. Thus L=1,W_b=0, and the base index family is realized by ordinary halfspace traces in a common R^3 hyperplane. In particular its strong transversal is O(n/k) at unweighted threshold k. This rules out full-logarithmic base hardness even for a noncanonical, high-overlap, arbitrarily precise 3D realization of this kind of separable product.

The same conclusion is robust: if L affinely lifted hyperplanes (for example L arbitrary slice ball boundaries) intersect all but an eta fraction of the total cloud weight, then (3) applies. For a family requiring >=c_0 R ln R as R->infinity, the necessary lower bound is
\[
                   L+\eta\ln(2+\eta R)\ge c'_0\ln R .
\tag{7}
\]
Thus any such whole-cloud amplification with eta=o(1) must require Omega(ln R) different affine section hyperplanes to cover almost all its cloud mass; a constant-size or sublogarithmic section palette cannot suffice. In the slice-ball case that does not correctly split an individual clone pair, one counts the **unsplit pairs' physical total weight**, not the number of erroneous query signs separately. Reversed orientation still splits a pair. We do not assume that every arbitrary prefix-product table comes with a global slice ball; upper bound (7) is conditional on the actual section palette (or any other proof of its small stabbing number).

## 4. Sharp dependence on the number of section planes in the pair-cloud model

For the unweighted base threshold k, define the class allowing n distinct pairs of physical clones and designate all true ball rows that are unions of whole pairs. Require that L affine hyperplanes in the lifted space stab all pair segments. The worst transversal at base threshold k is of order
\[
             \Theta\!\left(R\min\{k,L,\ln(2+R)\}\right),
                         \qquad R=n/k,\quad L>=1 .              \tag{8}
\]
The upper bound is (4). For the matching lower bound one may use the existing monograph's R02F theorem (paper/geometric-transversals/chapters/02-flats.tex): for a stock of n physical 3D points on L planes, the worst ball transversal at threshold k is Omega(R min{k,ln(2+R),L}). This source theorem is used exactly in its data-on-planes direction, not the different center-on-planes direction. We do not reprove that lower bound here.

Take such a finite base stock and a finite collection of actual witness ball traces realizing its transversal (all distinct trace sets are finite). Strictify their misses by slightly shrinking the respective radii while preserving the original strict hits, so every witness score has positive absolute margin on the finite stock. The radii are now arbitrary positive real radii; the present lower-bound class is not restricted to unit balls. For every base label choose a physical supporting plane containing it from the L-plane list. Replace the base point p_i by two genuine distinct neighbors p_i+epsilon_i n_i and p_i-epsilon_i n_i on opposite sides of its assigned plane, where n_i is a unit physical normal. Choose positive epsilon_i sufficiently small to preserve *all* finite witness signs and to keep all physical clones distinct. The corresponding lifted segment intersects the vertical hyperplane over its assigned physical plane because its ordinary physical coordinate segment does. All original witness rows become true full-pair rows with both clones selected or missed according to the original base row. A hitting set on the expanded stock projects to a hitting set on base labels without increasing cardinality. The lower bound follows. Threshold k here counts cloud pairs; for the physical threshold 2k and uniform pair size two, W=2n so R is the same. If L exceeds the available useful number of planes, use any smaller number up to L in the source lower-bound theorem, which gives the same asymptotic order (8).

Thus a dependence on the section palette linear in L until the full logarithm scale really is necessary, even for actual tiny geometric clone pairs rather than an arbitrary affine sign table. The obstruction in §3 is not an artifact of assuming one canonical lift other than the unavoidable ordinary-ball paraboloid.

## 5. A limited approximate-product robustness result

There is a further useful variant for a single affine section H covering every cloud, unweighted base labels. Suppose instead of exact full-cloud rows that for each intended base row A of size >=k there exists an actual ball B_A whose physical hit/miss classification agrees with the full-cloud A classification on all but at most e base clouds. An erroneous cloud is one on which at least one physical site has the wrong classification. There is no assumption on those clouds' margins or signs. Choose q_i in K_i intersect H once for each cloud. For every nonerroneous cloud the convex-affine argument of §2 remains exact. Consequently the actual restricted halfspace trace B'_A={i:f_{B_A}(q_i)>0} on H differs from A in at most e labels. In particular |B'_A|>=k-e and |B'_A minus A|<=e.

If 2e<k, build e+1 successive strong halfspace nets on the remaining section label stock at the fixed absolute threshold k-2e. In any round a trace B'_A that has so far received at most e selected labels still has at least k-2e remaining labels, hence the new net hits another of its remaining labels. This shrinks the stock between rounds, so labels counted in different rounds are distinct. After e+1 rounds every B'_A has at least e+1 selected labels, of which at least one must lie in A. Each round costs O(n/(k-2e)), by the same linear halfspace theorem (or take all remaining labels if smaller). Therefore
\[
            \tau_k(\text{intended base family})
                 \le O\!\left(\frac{(e+1)n}{k-2e}\right).       \tag{9}
\]
Coincident q_i are retained as distinct label multiplicities, so the multi-hit guarantee concerns distinct base labels. It can be justified by the finite strictification and separate-copy perturbations of §2, which preserve each halfspace label trace. If a trace's actual section misses are on a boundary, strictification makes them negative without changing the label trace. No robust metric approximation is inferred on erroneous clouds.

At the critical base regime k~ln R, e=o(ln R) excludes full log hardness under a single section. Even e<=xi k with small fixed xi allows at most O(xi n+R) in that regime, so sufficiently small xi contradicts a fixed positive full-log fraction. At thresholds much larger than ln R the bound (9) requires correspondingly stronger control of e to beat R ln R; we do not claim arbitrary fixed relative sign error suffices there. This robustness result concerns intended set-system rows with actual geometric representatives and per-row erroneous-cloud count, not arbitrary full-ball families or errors measured only on selected witnesses.

All statements above are barriers for whole-cloud or approximate product amplification in the specified section-accessible class. They neither rule out nonproduct 3D all-threshold constructions nor establish that a hard high-overlap prefix table must have a small affine stabbing palette; that latter property is exactly the additional geometric premise to check in proposed constructions.


The companion exact homogeneous-integer replay constructs 63 physical paired clouds with one actual strict global slice sphere, 4,560 full-query rows and 287,280 exact section signs (including tests with 1,672 true boundary misses overall). It checks 317,520 physical pair/error classifications and 1,456 approximate intended rows, with a verified four-round multi-hit procedure and 4,796 round obligations. Three distinct lifted pair segments are made to intersect one section at the identical point, together with a weak endpoint crossing and extreme duplicate weights, giving 675 full-row and 2,700 sign/weight checks. A separate 100-cloud physical plane union has three stabbed groups and a very heavy unstabbed weight group, 3,545 actual finite base-witness-preserving rows, 265,875 portfolio section signs, and 14,497 proportional-threshold branch checks. The replay tests the exact geometry, boundary, duplicate, weight and robust error interfaces; tight asymptotics use the independent cited incidence/net theorems, not finite numerical fits.
