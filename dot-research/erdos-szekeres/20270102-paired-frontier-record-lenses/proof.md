# Exact adjacent-extreme-frontier record lenses

Use additive distinct stage scores in the ordinary three-role model. Fix role0 increasing a,c, role1 increasing c,d, role2 increasing d,a. Let A be the complete ordinary0 minimum layer and Z the complete ordinary1 maximum layer. Their intersection M is exactly the set of global F2-maximal roots: a competitor y with a_y<a_x,d_y>d_x is, according to its c comparison, either an ordinary0 predecessor or an ordinary1 successor. Lacking both is exactly membership in A and Z. F2-maxima are an ordinary role2 chain increasing a,d; call them m_1,...,m_k.

The minimum-layer record theorem identified M as the strict d-prefix records of A in increasing a-order. They are also exactly the strict a-SUFFIX minima of Z sorted by increasing d. In that order Z has decreasing c, since it is an F1-chain. Any non-F2-max z in Z has a competitor y with d_y>d_z,a_y<a_z. If y not in Z, follow its ordinary1 successors to a maximal w; then d_w>d_y,c_w>c_y hence a_w<a_y, so w still F2-dominates z and is later in the increasing-d Z order. Conversely a later smaller a competitor in Z directly violates F2-maximality.

For each consecutive record pair define the two open-gap blocks
    A_i={x in A: a_(m_i)<a_x<a_(m_(i+1))},
    Z_i={z in Z: d_(m_i)<d_z<d_(m_(i+1))}.
No d-prefix record lies in the A gap, hence d_x<d_(m_i) for every x in A_i. No a-suffix minimum lies in the Z gap, and its next suffix minimum is m_(i+1), hence a_z>a_(m_(i+1)) for every z in Z_i. Thus EVERY x in A_i and z in Z_i has a_x<a_z,d_x<d_z, i.e. ordinary role2 from A_i to Z_i. The two sets are disjoint (only record roots are shared between A and Z), and A_i is F0-chain while Z_i is F1-chain. The A tail after the last record and Z head before the first record are not attached to these interior-gap statements.

## Exact local product lower bound and a global assigned-loop budget

For a nonempty paired gap, let u=g1(A_i),v=g0(Z_i), let P_A be the true roles1/2 pair degree body of A_i, and P_Z the true roles0/2 pair body of Z_i. At each positive p<=u, s<=v let q_A(p),q_Z(s) be the corresponding maximal positive role2 degrees. The actual full S degree body contains all

    (s,p,q), 1<=q<=q_A(p)+q_Z(s).

For a proof choose pair witness chains in the two substocks and use the earlier pair extension theorem to choose each cut with its remaining role positive. At the A cut a_A<=max_A a<min_Z a<=a_Z; also d_A<=max_A d<min_Z d<=d_Z (the endpoint bounds follow from these positive ranks). Set a=a_Z,d=d_A,c=-a_Z-d_A. This decreases c relative to the A cut and increases it relative to the Z cut, preserving the A role1 and Z role0 witnesses respectively. It also keeps both role2 chains eligible, which concatenate by complete ordinary2 cross-comparability. Counting the columns proves

    V(S)>=v|P_A|+u|P_Z|>=v|A_i|+u|Z_i|.

Also g2(S)>=g2(A_i)+g2(Z_i). No additional record roots can automatically be appended: their coordinates may lie beyond the chain endpoints.

Every combined cut above activates both genuine role2 critical loops at m_i and m_(i+1), since d<=max_A d<d_(m_i) and a>=min_Z a>a_(m_(i+1)). It follows that each of their complete pair partner bodies contains the entire rectangle [v]x[u] of positive degrees. Assign each gap to its distinct right record loop m_(i+1). The slot classes of these different role2 loops are disjoint, so

    V(S)>=sum_i g1(A_i)g0(Z_i),

with empty block term zero. The stronger local full three-role columns cannot be added over different gaps without further proof.

This exactly captures adjacent extremal layer geometry and some nontrivial rank capacity beyond independent frontier sizes. It does not prove adaptive safe-layer existence. A separate possible paired-frontier peeling rule is deleting A union Z, the roots lacking at least one of the two adjacent F2-dominator sectors. Every remaining root has both an ordinary0 predecessor and an ordinary1 successor, hence F2 competitors on both c sides. The assertion that such paired peeling always (or for one cyclic orientation) pays the full union size remains conjectural. Its individual-extreme counterpart is already refuted by the root's seven-root actual counterexample; do not conflate them.

## Exact control
The checker verifies cross order, both record lists, every promised local degree column, the full two-loop partner rectangles, and the global assigned-loop sum on small actual integer coordinate banks. No same-gap volume or record-chain extrapolation is assumed.
