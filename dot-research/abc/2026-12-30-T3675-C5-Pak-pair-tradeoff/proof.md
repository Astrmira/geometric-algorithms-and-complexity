# Pak array: missing-pair tradeoff and the exact interval-graph obstruction

This is an additional ordinary literal trace consequence of the five signed affine circuits in literal-proof.md. Work in the same exact Pak homogeneous array, same positive projective chart and any one common lift (ordinary strict balls use squared Euclidean norms). All B_j and C_k labels are present, including in Pak's trimmed stock.

## Stronger local pair condition
If the designated triples at (j,k+d),(j+d,k) are both strict lower traces, the pair {B_(j+2d), C_(k+2d)} cannot itself be a strict lower trace, whenever j,k,d>=1 and j+2d,k+2d<=m. In the five-row literal obstruction, the first signed circuit has negative coefficients only on B2,C2, not on A0 (its coefficient is identically zero). Consequently its strictly positive height-inequality is required already by the two-label pair trace, rather than needing the third proposed triangle. The other four rows use only the two genuine designated triples. The exact positive linear contradiction then applies unchanged. In particular no label A_(j-k) is required for this implication if it has been trimmed. The same continuity argument makes it valid in a sufficiently small arbitrary coordinate neighborhood of every finite Pak stock/chart. This assertion is for common *lower* traces (including all ordinary balls); do not mix lower and upper orientations in the same implication.

## Graph on each anti-diagonal
Let E be all designated actual strict lower three-traces in the m by m array, e=|E|. Let M be the number of missing strict lower pair traces among the m^2 cross pairs B_J,C_K. Fix an anti-diagonal sum s=j+k, 2<=s<=2m, and write valid row indices j in
L_s=max(1,s-m), U_s=min(m,s-1).
For two positions x<y on that anti-diagonal, set d=y-x, base j=x,k=s-y. Our local condition says both can belong to E only if the far cross pair (J,K)=(2y-x,s+y-2x) is missing, provided J,K<=m (lower bounds are automatic).
Define an abstract graph on the anti-diagonal positions: x<y adjacent iff
2y-x<=m and s+y-2x<=m,
equivalently y<=r_s(x):=min(U_s, floor(min((m+x)/2, m-s+2x))).
The right endpoint r_s(x) is integer, at least x, and nondecreasing with x. Associate the closed interval [x,r_s(x)] to x. Then the graph is exactly the interval intersection graph, since for x<y the intervals meet precisely when y<=r_s(x). It has an explicit optimal independent set and clique partition from the same greedy sequence:
x_0=L_s; x_(a+1)=r_s(x_a)+1, stop when it exceeds U_s.
Let u_s count the chosen starts. For a fixed earlier selected x, every later y>r_s(x) is nonadjacent. The greedy sequence has pairwise nonadjacency, and any sorted independent sequence is coordinatewise no earlier by the monotonicity of r_s(x)+1, so u_s is the exact maximum independent size. The blocks [x_a,r_s(x_a)] also partition the whole interval into u_s cliques, since for any x<=y in a block r_s(x)>=r_s(x_a)>=y. Thus U(m)=sum_{s=2}^{2m}u_s gives both the exact maximum independent size in the disjoint union of all diagonal graphs and an equally sized clique partition.

If every B–C cross pair is a strict trace (M=0), necessarily E is independent in this graph, so e<=U(m). The bound U(m) is attained by the abstract graph constraints alone (choose all greedy starts, independently for each anti-diagonal), not claimed to be attained by physical balls or a common lift. This is the exact sharp finite combinatorial bound from the local two-triple/one-pair implication.

## Tradeoff for missing cross pairs
For fixed far pair (J,K), eligible anti-diagonal pairs mapped to it are exactly
(J-2d,K-d),(J-d,K-2d), 1<=d<=floor((min(J,K)-1)/2).
This is a one-to-one list: solve the two far coordinate equations for the smaller row/column given d. All such pairs are valid and no others map there. Hence the number of graph adjacencies induced by E is at most
S=sum_{(J,K) missing} floor((min(J,K)-1)/2) <= (m-1) M/2.
On the other hand, if e_b counts E positions in the U(m) clique blocks, every pair within one block is an adjacency, so at least (sum_b e_b^2 -e)/2 >= (e^2/U(m)-e)/2 adjacencies occur. Therefore
e^2 <= U(m)(e+2S) <= U(m)(e+(m-1)M),
or e <= [U(m)+sqrt(U(m)^2+4U(m)(m-1)M)]/2.
This is a finite deterministic tradeoff for this geometry, alongside the separate all-M quantitative corners bound. It does not assert that arbitrary small-M hypergraphs can be physically realized.

## Asymptotic U(m)=2m log_2(m)+O(m)
For upper anti-diagonals s>=m+1, shift x to x-L_s and set t=U_s-L_s=2m-s. The greedy recurrence on [0,t] is
x'=floor(min(2x,(t+x)/2))+1.
While x<=t/3 it obeys x'=2x+1 (starting 0), hence reaches the switch after log_2(t+1)+O(1) steps. At first exit the remaining distance from t is Theta(t+1) (overshoot at most to 2t/3+1). Afterwards put v=t-x: recurrence v'=ceil(v/2)-1=floor((v-1)/2); it takes another log_2(t+1)+O(1) steps to leave the interval. For bounded t the same statement follows with an absolute O(1). Thus u_s=2log_2(t+1)+O(1); t ranges 0..m-1 and its sum is 2log_2(m!)+O(m)=2m log_2(m)+O(m).

For lower anti-diagonals s<=m, put h=m-s>=0. Then L_s=1 and U_s=m-h-1. Unclipped next step is floor(min(h+2x,(m+x)/2))+1. The switch between two branches can happen at most once since h+2x<=(m+x)/2 iff 3x<=m-2h. In the first branch x+h+1 doubles each step, starting h+2 and bounded by 2m while x is still in range. In the second branch distance v=m-x decreases by the same v'=floor((v-1)/2), with v>=h+1 while in range. Consequently u_s=O(1+log(m/(h+1))). Summing h=0..m-2 yields O(m) by Stirling or the integral estimate for log. Together with upper diagonals this proves the stated exact leading asymptotic for the graph relaxation. Therefore full cross-pair availability permits at most (2+o(1))m log_2 m actual designated lower traces in this geometry; this sharper model-specific conclusion needs no common-lift density theorem.

## Independent controls
Replay exact greedy recurrence and its clique partition for m=2,3,4,6,8,10,12,16,32,64,128; independently longest-path dynamic program verifies every diagonal optimum and exhaustive subsets verify m<=12. All clique edges, all greedy nonedges and every far-target multiplicity (all m^2 targets per sampled m) check. Larger exact counts at m=256,1024,4096,16384,65536 demonstrate the graph law, not actual geometry. The m=3 actual Euclidean stock from literal-proof.md has the two physical strict triple witnesses as before (22 direct powers), and its prior 5-site negative affine-circuit residual also separates the actual *pair* B3,C3 (same signs because A0 is absent from circuit). The exact replay independently checks these two real balls and the pair's actual negative norm residual. Hence the stronger pair conclusion has genuine ordinary geometric control.
