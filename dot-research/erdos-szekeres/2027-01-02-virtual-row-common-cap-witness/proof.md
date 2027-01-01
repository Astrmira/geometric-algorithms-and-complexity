# Exact virtual-row common cap witnesses and a cross-row low-cost restriction

This note uses the maximal virtual initial cup scores from the row reduction note, with any fixed legal E/F labels. We write λ_i for the maximal permitted singleton initial score, e_i for the resulting maximal score ending at i, and b_i for the maximal score over type-one-ended paths (or singleton). All scores are descent-paid, with nonnegative costs. The following identities and witness restrictions are exact on any actual no-four-cap stock. They do not prove a complete global compensation theorem.

## 1. Pure-cup formula for the virtual initial score

Let L_ij be the maximum score of any increasing sequence starting at i and ending at j, zero at its start. Then
[
\lambda_i=\min_{j>=i}(E_j-L_{ij})
=\min\bigl(E_i,\min_{j>i}(E_j-U_{ij})\bigr)\ge S_i=E_i-t_i.
]
For the equality, consider a path from i with at least one descent, and cut it at its first descent vertex h. The initial cup has length l≤U_ih. The actual E_h dominates any virtual prefix score there; telescoping the full pair recurrence over the remaining cup segments gives E_j≥E_h+L_path-l, with the cost at h included in that remainder. Hence E_j-L_path≥E_h-l≥E_h-U_ih, proving that a non-cup path cannot lower the displayed pure-cup minimum. Conversely pure cups are allowed paths. For λ_i≥S_i, the legal pair recurrence gives E_j≥S_i+H_ij-1≥S_i+U_ij for distinct endpoints, and E_i≥S_i.

The singleton and any allowable type-one-ended state at i have exactly the same maximal backward potential λ_i, because every outgoing edge after a type-one last edge is nondescending. Thus one may take the maximal state score model with b_i=λ_i and e_i≥λ_i; the row index y_i=max(b_i,e_i-t_i)=λ_i, since starting from score e_i, paying at most t_i, and extending any future path still lies under all E constraints (for the last vertex e_i-t_i<=λ_i trivially). This statement uses **maximal backward edge states**; for the earlier forward-only singleton initialization, b_i may be smaller than λ_i at some artificially restricted graphs, so use the maximal model defined next.

For an actual incoming edge h->i, define its maximum allowed ending-state value A_(h,i) by the backward recurrence
[
A_{h,i}=\min\left(E_i,\min_{j>i}(A_{i,j}-1+t_i 1[s_{hi}>s_{ij}])\right).
]
For the singleton the maximal value is min(E_i,min_{j>i}(A_(i,j)-1))=λ_i. These state maxima guarantee the actual extension inequality along either a cup or a paid descent, and they dominate all genuine zero-start scores. If the last edge is type one, every outgoing slope is larger, so A_(h,i)=λ_i. If any maximal edge state e_i exceeds λ_i, its last edge must be type two. This is the precise state model used below.

## 2. Common cap witness of a whole row

If points p<q have equal λ=y then their edge must be type two: for a type-one edge, any cup from q can be prepended without descent and λ_p<=λ_q-1. Hence points of the same row form a strict cup, and e scores strictly increase along the row. Let q be the last point of a row with at least two members. Then e_q>λ_q=y.

Choose a pure cup from q to z that attains its min in the formula for λ_q, with first edge q->r (nonempty because e_q<=E_q and e_q>λ_q). Along this cup, E_z=y+its edge length. For any earlier point p in the same row, its type-two edge p->q gives A_(p,q)>=e_p+1>=y+1. If the first chosen edge q->r did not descend from p->q, the state extension along the entire cup would give a value at z greater than E_z, impossible. Consequently p,q,r is a cap for **every** earlier point p in that row. In actual no-four-cap geometry the edge q->r must therefore be type one. Prepending it to every future cup at r gives λ_r>=λ_q+1; the chosen bottleneck cup gives the reverse inequality because its suffix from r to z has length one less. Thus
[
\lambda_r=y+1,\qquad C_{p,r}=2\quad\hbox{for every earlier member p of row y},\qquad E_r\ge S_p+2.
]

If E_r=λ_r=y+1, then all earlier row members have S_p<=y-1, and the final row member has S_q<=y. Since e's are distinct integers >=y and E>=e, their weights are dominated by the geometric comb sequence, so the entire row has mass at most one. Thus any overfull row necessarily has a common cap witness r in the immediately next row with positive actual gap
[
1\le E_r-\lambda_r\le t_r.
]
This conclusion locates one common witness rather than unrelated pair-wise cap endpoints.

## 3. A strong low-cost restriction across that witness

Suppose the lower row contains an earlier member p with e_p=y+1 and t_p=1. Since λ_p=y≥S_p and E_p≥e_p, necessarily E_p=e_p=y+1 and S_p=y. Let q and r be its row's last point and common witness as above.

No point z after r in the immediately next row (λ_z=y+1) can have t_z=1. Indeed t_z=1 implies E_z<=λ_z+1=y+2 because λ>=S. Since r and z share a row, r->z is type two and its slope exceeds every incoming slope at r; hence p,r,z and q,r,z are strict cups. Also p,q,r is a cap. If p,q,z is a cap as well, the two chains p,q,z (cap) and p,r,z (cup) imply H_pz>=4 and the legal pair bound E_z>=S_p+3=y+3, contradiction. Otherwise p,q,z is a cup. The state at p->q is at least e_p+1, and appending q->z without descent gives e_z>=e_p+2=y+3, again contradicting E_z<=y+2. This proves the restriction.

It explains why a large lower-row deficit generated by a tight cost-one second cell cannot freely coexist with fresh cost-one states after its witness in the next row. It does not bound higher-cost tails or earlier already-present next-row points, and no disjoint global charging assignment is proved here.
