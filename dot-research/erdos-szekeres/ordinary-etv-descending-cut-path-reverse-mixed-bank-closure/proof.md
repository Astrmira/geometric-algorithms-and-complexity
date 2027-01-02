# Descending-width increasing-cut path: reverse-mixed dual banks and interior closure

## Statement and scope

Use the full-column ordinary ETV geometry: finite planar stock in general position with outgoing edge ranks U<=p,C<=q and no convex (p+q)-gon (cup/cap length counts edges). For a middle ideal D (width<=p-1,height<=q-1) write W(D)=(p,d_1+1,...,d_{q-1}+1), A_j(D)=first j rows W(D) followed by last q-j rows D, including A_0=D,A_q=W. An actual double has both D,W(D) as point labels; complete columns give their actual p-cup. A q-cap between these endpoints is forbidden. A row hole is an absent full-width, non-full-height label.

Suppose D_0,...,D_r, r>=1, are actual doubles, with strictly increasing cuts j_1<...<j_r in [1,q-1]. In contrast to the ascending path theorem, D_i now **decreases** just coordinate j_i from its original high h_j to low l_j<h_j, so each path shape is valid. The r holes H_i=A_{j_i}(D_{i-1})=A_{j_i}(D_i) are distinct and are exactly the canonical row holes incident to these doubles: each has only its one or two adjacent path holes, no extra holes at any cut.

Partition the cuts into maximal consecutive blocks [a,b], with no other active cut immediately outside a,b. For each block denote its actual consecutive doubles by E_0,...,E_t, t=b-a+1. For any middle ideal G formed by choosing the high or low value independently on these active coordinates and retaining the common outside widths of this block, put u=b+1 and ℓ=a-1. Assume the mixed boundary labels A_u(G),A_ℓ(G) needed in the bank paths of Section 2 are actually occupied; a convenient sufficient assumption is that **all** these mixed boundary labels are occupied, including at grid endpoints if relevant.

**Theorem.** Such a descending path is impossible. In particular if all active cuts avoid 1 and q-1 (all blocks lie in the grid interior), and there are no outside holes obstructing these mixed row badges, the stated actual availability is automatic. It is therefore an unconditional geometric obstruction for these interior path stocks when the only row holes in the stock are the given path holes. More generally the result holds if exterior holes do not coincide with the required mixed bank labels. At a=1 the A_ℓ(G) labels are inner preimages and at u=q the A_u(G) labels are outer preimages; they are NOT assumed occupied merely because other row holes are known. Those grid-boundary cases require the extra actual-label assumption and are otherwise unresolved here.

This is a separate descending result for arbitrary length, including nonconsecutive cut sets. Together with the earlier ascending theorem it does not automatically cover mixed directions or repeated cuts. We do not assert an unconditional local vacancy SDR in boundary cases with unavailable mixed preimages.

## 1. Real geometry and bank availability

If actual nested ideals X⊃Y label two points, X precedes Y in the x-order and the real first-edge cell (U,C) lies in X\Y. Thus any real chain of such edges with weakly nondecreasing successive U ranges is a strict cap; a cup turn requires strict decrease of U. Also the true edge A_j(D)→A_{j-1}(D) has U in [d_j+1,W(D)_j].

For two equal canonical row labels A_j(X)=A_k(Y), if j=k their middle ideals agree outside j. If j<k, they agree outside [j,k] and X>Y strictly in every coordinate of that interval. Indeed equality gives X_s=Y_{s-1}+1 for s=j+1,...,k, so monotonic X forces strict differences at j through k; the other rows agree. Thus distinct-cut sharing requires a strict difference at both participating coordinates. These elementary facts concern actual rank labels; they do not assert a point from an unoccupied shape.

In a consecutive descending block the validity of the intermediate double after lowering row j and before lowering row j+1 implies

    l_j >= h_{j+1}   (a<=j<b).

Every independently mixed shape G of high/low values in the block is therefore a valid middle ideal; fixed outside rows already fit both endpoint shapes. For interior block bounds, A_u(G) and A_ℓ(G) are row-only. They cannot be any of the block holes: A_u(G) has row u width G_b+1>=l_b+1>d_u, whereas every block hole (cut<=b) has unshifted width d_u at row u. A_ℓ(G) has row a width G_a<=h_a<d_{a-1}+1, whereas every block hole (cut>=a) has shifted width d_{a-1}+1 at row a. Here d denotes the common block-exterior widths.

They cannot equal a path hole at any cut c outside this block either. Because the block is maximal consecutive, c is neither ℓ nor u. Choose the endpoint of that path edge with coordinate c equal to G_c (all G have the common block-exterior context; before the block earlier active cuts were already lowered, after it later ones are still high). Distinct-cut sharing of A_u(G) or A_ℓ(G) with its A_c would require strict difference at c, contradiction. Same-cut sharing is impossible since the cut differs. Hence these are not any of the path holes, for every mixture G. If interior and no outside row-hole obstruction, they are real occupied labels. At a=1 or u=q this last implication does not apply: an inner or outer shape may lack its preimage for reasons other than row holes. Occupancy at such a boundary is the explicit conditional assumption, not an inference.

The two concrete connector endpoints R=A_u(E_t), L=A_ℓ(E_0) are always actual regardless of mixed-bank occupancy: at the block ends these cuts are outside the respective end double's incident holes (the previous/next block is separated) or the actual D/W at the grid endpoint.

## 2. One descending block: a cap through a rank-selected central double

Compare R to L. Before row a and after row u the labels agree. The changed rows and widths are as follows:

* row a: R has d_{a-1}+1 (p if a=1), L has h_a;
* each a<m<=b: R has l_{m-1}+1, L has h_m;
* row u=b+1: R has l_b+1, L has d_u (zero at u=q).

All differences are strictly positive, by validity and l_{m-1}>=h_m. Thus R⊃L, with a true connector edge whose rank row z lies in [a,u]. Its allowed U strip is precisely [L_z+1,R_z]. In particular for interior row a<z<=b it is [h_z+1,l_{z-1}+1]; use the listed exterior widths for boundary rows.

Choose the **actual existing double** E_i with i=z-a, i.e. earlier rows a,...,z-1 already low, later rows z,...,b still high. We will fill the entire block window A_u(E_i)→A_ℓ(E_i) by t+1 cap edges.

**Upper reverse-mixed bank.** Start at A_u(E_i). Change the remaining high coordinates b,b-1,...,z to their lows in that reverse order, using each corresponding A_u(G), ending at R=A_u(E_t). All mixed shapes are valid by Section 1. Actual occupancy holds by hypothesis, and is derived for interior blocks as above. The edge lowering coordinate m changes only row m+1 of A_u, with U interval

    [l_m+2,h_m+1].

In decreasing m these are nondecreasing because l_{m-1}>=h_m. This is an actual cap of b-z+1 edges (none when z=u). Its last edge, when present, has U<=h_z+1, the connector's lower bound.

**Lower reverse-mixed bank.** From L=A_ℓ(E_0) lower the earlier coordinates z-1,...,a in reverse order, ending at A_ℓ(E_i). These actual mixed A_ℓ(G) edges have U intervals

    [l_m+1,h_m],

again nondecreasing as m descends. There are z-a edges (none when z=a). The first, when present, has U>=l_{z-1}+1, the connector upper bound.

The true connector R→L therefore joins these two bank caps into one strict cap, with (b-z+1)+1+(z-a)=b-a+2=t+1 edges, correctly filling the entire window from A_u(E_i) to A_ℓ(E_i). Each step is a strict actual inclusion, hence no repeated vertices. In particular the construction does not assume that any mixed G itself is an actual double: only the specifically required actual bank labels are used.

At the upper boundary of the window, if a canonical prefix exists its last U<=d_u+1; if the upper bank is nonempty its first U>=l_b+2>d_u+1, otherwise the connector starts at row u with U>=d_u+1. At the lower boundary, if a canonical suffix exists its first U>=d_{a-1}+1; if the lower bank is nonempty its last U<=h_a<=d_{a-1}, otherwise the connector at row a has U<=d_{a-1}+1. Thus these window repairs splice to any available respective canonical paths, including exact equality at the joins. At u=q or ℓ=0 the respective outside join is absent, not hypothetical.

If a<z<=b the selected E_i is internal to the block, with both its incident holes inside. Its outside canonical prefix and suffix are real by the incidence hypothesis. Hence this case gives a full q-cap between its actual W and D, contrary to the column p-cup. Thus in an admissible no-convex stock every block connector can only have endpoint row z=a or z=u. The first choice repairs the block-window at the high endpoint E_0 (direction LEFT), the second at the low endpoint E_t (direction RIGHT). These repairs are actual partial caps even when the selected endpoint also has its other path hole outside the block.

## 3. Complete separated-block gluing

For the first block, direction LEFT would immediately complete the canonical cap of D_0 (its only incident hole is inside the window, no earlier block). Hence it must be RIGHT. The last block cannot be RIGHT for the same reason at D_r, so it must be LEFT. If there is only one block these requirements already contradict. Otherwise choose adjacent blocks whose directions are RIGHT then LEFT in increasing cut order.

Write them as lower [a,b], upper [c,d], with c>=b+2 because they are maximal consecutive blocks. They share the actual central double D (low endpoint of the lower block and high endpoint of the upper block). The upper LEFT repaired cap runs from A_{d+1}(D) to A_{c-1}(D), the lower RIGHT repaired cap from A_{b+1}(D) to A_{a-1}(D). Between them insert the actual canonical chain A_{c-1}(D)→...→A_{b+1}(D). No intermediate hole occurs: D's two incident holes are b,c, inside the already repaired windows. If c=b+2 the two paths meet in the same actual boundary label and it is used once.

The upper window ends with U<=d_{c-1}(D)+1, fitting the next canonical edge's lower bound. The lower window begins with U>=d_{b+1}(D)+1, fitting the preceding canonical upper bound. If the windows meet in one label, the upper last bound and lower first bound are exactly this same shared threshold. Thus every join is a true cap turn, also with an empty intervening path. The actual canonical prefix above A_{d+1} and suffix below A_{a-1} are available and splice by Section 2. Every segment fills its exact number of original canonical intervals; the concatenation is a q-edge cap W(D)→D, with no repetition by strict inclusion order. Complete columns supply the p-cup, contradiction.

This completes the proof. For reference, the valid widths along each consecutive descending block obey h_j>l_j>=h_{j+1}, so its length is bounded by p-1, but no such finite bound is required in the argument. Nonconsecutive block sets are handled without a bound on their number.

## Reproducible exact controls

The verifier enumerates all descending increasing-cut paths in 25 grids p,q=2..6 and checks exact path incidence. Every mixed bank label in the indicated blocks is checked against every marked path hole. All possible connector rows, both bank paths and their exact U intervals are checked; for each interior connector, both possible extremal leaf repairs, and each possible adjacent-block RIGHT/LEFT collision it checks the completed q-cap, true inclusion and endpoints, nondecreasing rank ranges and absence of marked path holes. These symbolic checks include grid boundaries only under the explicit actual-label assumption.

The physical controls use 60 genuine integral full Pascal banks (p=2..4,q=2..5, several recursive separated-slope modes), recompute all actual edge ranks and determinant signs by BigInt, select the real connector row, and verify the resulting q-cap and p-cup with p+q distinct convex labels. In this particular physical bank collection all selected cases were endpoint leaf branches (825 left,650 right); no interior-rank or inter-block collision happened. Those other branches are independently covered by the exact rank-cell checks and the analytic proof, not claimed observed physically. Complete stocks deliberately admit convex p+q; these are real controls of the conditional implication, not no-convex stocks with inferred missing preimages.

Run `node verify.js`, compare stdout with `results.json`.
