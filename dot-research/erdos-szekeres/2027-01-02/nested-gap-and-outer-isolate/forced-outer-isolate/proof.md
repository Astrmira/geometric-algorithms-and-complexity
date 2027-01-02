# Middle low q: p/r comparability and forced outer placement of isolated boundary low

In the genuine same-side expanded internal one-defect pin with low p,q,r fee1, nonempty high pockets, low margins H_pq,H_qr≤3,H_pr≤4, and G_ab≤2, suppose q is a middle vertex. This packet gives exact role/placement restrictions, not a mass bound.

From the established q-middle word lemma, W1_q=V,W2_q=H. For any earlier compatible point i<q its pair must be R; for any later compatible j>q its pair must be L. These statements include earlier/later low p,r, since they follow from the actual oriented event comparison against q's literal single-letter words.

## 1. At least one low neighbor is M-comparable to q

Suppose both p and r were compatible with q. Then p→q is R and q→r L. Since q has incoming and outgoing M edges, and p/r not M neighbors, choose actual left high s M q and actual right high q M t. At normalized above-side anchors a,b, write l_i=y_i/x_i and rho_i=−y_i/(1−x_i). The R edge p→q has slope below rho_q, while M edge s→q exceeds rho_q. The weighted mean m_pq of m_ps and m_sq then implies m_ps<m_pq<rho_p, so p→s is R (the three-type partition rules out M/L). Similarly q→r L has slope above l_q and l_r, whereas q→t M is below l_q. The weighted mean on q→r through t implies m_tr>m_qr>l_r, so t→r L. Thus p,s,q,t,r consists of R, M, M, L edges with strictly increasing slopes: initial/final joins by radial comparison; middle M chain is cup under H_ab≤4. It is a strict five-cup, contradicting low H_pr≤4.

Therefore q has an M comparison with p or r. In particular p and r cannot both be isolated.

## 2. If p is isolated, its true placement is forced outer

Suppose p has no M incident pair. Then p→q R, and Part1 forces q M r. Choose a real left high s M q (q has incoming M from somewhere, and p isolated). As in Part1 p→s R. The original sequence p,s,q,r is a strict cup by R-to-M and the M-chain cup lemma. Hence s lies below chord pq and both s,q below chord pr.

For any left high h:
* If h M q, then r_p<r_q and s_p<s_q (two-pole coordinates, since p→q R), while s_h>s_q from h M q. Because p and h are compatible and s_p<s_h, the only possibility is p→h R (both coordinates increase).
* If h is compatible q, h→q must R. If p→h were L, then p,h,q is a strict cap (L slope above the R slope), so h is above chord pq. Together with s strictly below pq this gives a convex four with extreme endpoints p,q, forbidden by H_pq≤3. Therefore p→h R.

For any right high t:
* If q M t, r_p<r_q<r_t, and p,t compatible; hence p→t R.
* Otherwise q→t compatible must L. Suppose p→t were L. If t→r L as well, transitivity of L gives q→r L from q→t L,t→r L, contrary to q M r. Thus t→r is M or R. Since p→t L exceeds l_t and t→r M/R is below l_t, p,t,r is a strict cap turn. Its upper vertex t and lower cup p,s,q,r form a true convex five with original extremes p,r, contradicting H_pr≤4. Thus p→t R.

Finally p→r must R: p→q R gives r_p<r_q, and q M r gives r_q<r_r, while p remains compatible r. Every interior label after p therefore has R edge from p. In two-pole coordinates this says both coordinates of p are strictly smaller than those of every other interior label: **p is coordinatewise outer**.

The mirror statement holds for an isolated r after reversing x order and swapping a,b,p,r: in that reflected orientation r is the forced strictly outer first isolate. This reversal preserves actual H and M relation (directions swap).

All reasoning uses the actual low margins and side/turn geometry; no finite signotope assumption. In particular a q-middle pin with p isolate,r nonisolated has automatically the stricter outer placement, but high-vertex roles beyond this statement are still open.
