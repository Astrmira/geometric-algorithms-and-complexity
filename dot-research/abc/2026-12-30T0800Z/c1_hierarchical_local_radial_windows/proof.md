
# Multiscale local radial hierarchies and a global exception budget

The grouped radial gap theorem allows arbitrary scales within one band's labels but exposes a free-ball cost on its few exceptional groups. Here we recurse through those groups in **independently chosen local spatial frames**, without multiplying successive half-threshold losses. This gives a useful obstruction for moderately deep multiscale constructions even when the top-level bands themselves are very large. The argument uses actual free balls throughout.

## 1. Definition and true pieces

Fix a finite rooted partition tree of a stock \(P\) with \(N\) labels. Internal nodes partition their own labels into nonempty children; leaves are arbitrary geometric sub-stocks. The maximum depth is \(H\), root depth zero. Assume that at each internal node there is some fixed Euclidean similarity frame, possibly depending on the node, in which its child sets are precisely the grouped radial bands of the preceding theorem. In particular the directional expansion bound \(T\), group locations and the frame itself may vary from node to node, and no common global radial axis is assumed. All conditions are checked only on that node's stock.

Every Euclidean similarity maps an arbitrary open ball to an arbitrary open ball. Hence for each literal query, an active internal node's hit set has the exact disjoint decomposition of the preceding theorem: at most \(p=8\) planar halfplane windows on that node's ordered label list, and actual ball subtraces on at most \(q=7\) exceptional children. Only those children need be made active. A leaf contributes its single actual ball subtrace.

The pieces resulting from recursing all the way down are pairwise disjoint, since the actual decomposition accounts for windows and exceptional child subtraces disjointly at each step. At depth \(\ell\) there are at most \(q^\ell\) active nodes (some may be leaves), and therefore at most \(p q^\ell\) terminal pieces at that depth. This bound does not count the empty pieces, and is valid regardless of the total number of tree nodes.

## 2. One allocation over the whole recursion

Put \(R=N/k\) at desired integer absolute threshold \(1\le k\le N\), and let \(M\) be the maximum size of a leaf stock. Use the common depth budget
\[
 S=\sum_{\ell=0}^H q^{\ell/2},\qquad
 \alpha_\ell=q^{\ell/2}/S,\qquad
 t_\ell=\frac{k\alpha_\ell}{p q^\ell}=\frac{k}{pS q^{\ell/2}} .
\]
For each internal node at depth \(\ell\) buy just one moving-planar-halfplane-window net on that node's whole ordered list, at threshold \(t_\ell\). At each leaf at that depth buy one ordinary free-ball net at threshold \(t_\ell\). A node below its threshold needs no net. For a threshold below one take its whole stock if necessary.

If an original ball has \(k\) or more hits, some terminal piece at some depth has at least \(t_\ell\) hits. Otherwise the disjoint decomposition would have strictly fewer than
\[
                  \sum_{\ell=0}^H (p q^\ell)t_\ell=k
\]
hits. That piece is hit by the appropriate node's window or ball net. The union of all chosen labels is therefore a genuine strong net for all free balls on \(P\). It is critical that the thresholds are allocated once across the complete prospective recursion, not halved afresh at every branch.

At each depth the total mass of the node stocks is at most \(N\), including possible terminal leaves. A node of \(n\) labels needing a window net pays at most \(C(n/t_\ell)(1+\ln\ln(4n/t_\ell))\); a leaf needing a ball net pays at most \(C(n/t_\ell)\ln(2+n/t_\ell)\). Also \(t_H\) is the smallest depth threshold, and the geometric sums give
\[
          S^2=O(q^H),\qquad
          pS q^{H/2}=O(q^H),\qquad
          \sum_{\ell=0}^H N/t_\ell=pR S^2=O(q^H R).
\]
Thus, with absolute constants,
\[
 \boxed{\displaystyle
 \tau_k(P)\le C7^H R\left[
 1+\ln\ln(4C7^H R)+\ln(2+C7^H M/k)\right].}                         \tag{1}
\]
The argument gives base seven rather than the base fourteen one would obtain by mechanically using a half-threshold at each internal node. There is also no additional multiplicative depth factor in (1). The formula covers \(H=0\) by the usual free-ball VC order.

## 3. All-threshold and storage consequences

On a fixed polynomial window \(N^a\le k\le N^b\), \(0<a<b<1\), suppose that every terminal stock has size at most \(N^a(\ln N)^C\) for some fixed \(C\). If the hierarchy satisfies
\[
              H\le(1-\varepsilon)\frac{\ln\ln N}{\ln7}
                       \quad(\varepsilon>0\text{ fixed}),
\]
then \(7^H\le(\ln N)^{1-\varepsilon}\), both logarithmic brackets in (1) are \(O_{a,C}(1+\ln\ln N)\), and therefore
\[
           \frac{\tau_k(P)}{(N/k)\ln N}
                  = O_{a,C}\!\left(\frac{1+\ln\ln N}{(\ln N)^\varepsilon}\right)
                          =o(1)
\]
uniformly over the entire window. The gap and directional precision can be arbitrarily large at every node, and local rotations and translations are unrestricted. This is a more flexible obstruction than a single global lacunary axis.

For storage against the unrestricted free-three-dimensional maximum, sum the dyadic costs \(k\tau_k/N\) over the window as in the preceding grouped-radial theorem. The free maximum sum is \(\Theta_{a,b}((\ln N)^2)\), whereas (1) gives at most \(C7^H\ln N(1+\ln\ln N)\) per such stored stock. At any fixed target fraction \(\eta>0\),
\[
       K_\eta\ \ge\
          c_{a,b,C,\eta}\frac{\ln N}{7^H(1+\ln\ln N)}
\]
when the indicated uniform hierarchy depth and leaf-size conditions hold. In particular our stated depth regime forces at least \(\Omega((\ln N)^\varepsilon/(1+\ln\ln N))\) stored samples.

This does not assert an arbitrary free spatial stock admits such a hierarchy. Deep hierarchies and large terminal groups remain outside the separation conclusion. It is a method obstruction to moderately deep nested radial-band constructions with independent local frames.

## 4. Exact hierarchical physical control

The companion replay constructs a single actual stock with 36 labels: four root radial bands, each containing a translated, scaled and differently coordinate-permuted copy of a local three-band construction, with three labels in each terminal band. The local sub-shapes are normalized before embedding, so a single rational directional expansion bound can be computed for all root rows before choosing the enormous root-band separation. It computes the bounds by clearing each direction row's denominators and using integer determinant/Cramer estimates. The local \(T\) is 290; the root \(T\) has 195 numerator bits and the root scale gap has 277 numerator bits. Every actual child and root radial-gap inequality is verified. The labels within a root group are genuinely high-dimensional local points, not artificial repeated weights.

The replay generates 432 positive-radius physical balls, including balls constructed directly at root scale and balls generated in each child frame then mapped back by the exact similarity. It independently recomputes actual signed powers at the root and each visited exceptional child in their respective frames, performs the exact grouped-window decomposition, passes only the exceptional child subtraces down, and verifies that the final union agrees label by label with the original global physical ball. It also checks no label is counted twice among the final hit pieces. There are 326 exceptional-child visits, so the recursive path is actually exercised. Across the bank it checks 18,486 literal signed powers, 14,628 window membership comparisons and 924 terminal leaf comparisons; 292 global traces are nonempty and the total number of reconstructed hit labels is 2,040.

These are exact controls of the hierarchical geometric decomposition and disjointness. Equation (1) and the growing-depth/storage inequalities are separate analytic results and are not fitted to empirical counts.
