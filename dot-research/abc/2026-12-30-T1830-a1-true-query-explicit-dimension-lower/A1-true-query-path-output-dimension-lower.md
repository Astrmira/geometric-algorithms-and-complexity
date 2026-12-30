# A1. True Euclidean query path laws have dimension-power explicit output size

## Statements

For each fixed dimension d>=2 and integer k>=2 there is a sparse directed neighbor graph on d(k+1) distinct rational sites in R^d, with (2d-1)k arcs, and a fixed start such that true queries in the box [0,1]^d realize k^d different strict-greedy path vertex sequences, each on a nonempty open set of queries. Thus explicitly listing the exact full paths or distinct path-word outcomes can require Omega(n^d) outputs even with O(n) arcs, in dimension d fixed and no score-box freedom.

Stronger for three dimensions: there are 5k+3 distinct rational sites and 7k+1 directed arcs, a fixed start and a fixed nominal reference path, for which the true query box [0,1]^3 has k^3 distinct joint summary tuples
```
(first divergence source index, actual move count, terminal label),
```
each realized on a nonempty open query box. Hence even explicitly listing only this fixed triple of summaries can require Omega(n^3) outcomes in 3D sparse navigation. This does not assert a lower bound on the time of an implicit or factorizable representation of the law, nor that all ordered site-to-site demands must be feasible in these example graphs (the relevant greedy walks are strict everywhere on the query box). Small generic perturbations can preserve the finite representative outcomes and hence their open neighborhoods if site distance general position is desired.

## 1. Independent d-coordinate path choices

Use last coordinate d also as a staging direction until the final stage. Let t_j=j/(k+1), j=1,...,k. For stage i=1,...,d, define gate G_i whose coordinates 1,...,i-1 are zero, whose coordinates i,...,d-1 are 10, and whose last coordinate is
```
Z_i=20+10(d-i).
```
(For i=d only the last coordinate 20 is nonzero.) For each i<d and j, its candidate B_{ij} is obtained from G_i by replacing coordinate i by t_j and the last coordinate by Z_i-5. For i=d, B_{dj} has all other coordinates zero and last coordinate t_j. Put arcs G_i->B_{ij} for every j, and B_{ij}->G_{i+1} for i<d. The last-stage candidates have no outgoing arc. All sites are distinct (different staging levels separate every gate/candidate layer, and t_j separates within one layer). There are d gates and dk candidates, and dk+(d-1)k arcs.

For any true query q in [0,1]^d, every candidate at G_i is strictly closer than the gate: for i<d its changed coordinate i improves from 10 to a number in (0,1), and the staging coordinate also descends by 5; for i=d the last-coordinate change directly improves. Among the candidates, the only differing coordinate is i, so the strict best-neighbor chooses the one nearest to q_i on the line of t_j values. From B_{ij} with i<d, G_{i+1} is strictly closer: resetting its already processed coordinate to zero can increase that squared-coordinate distance by at most one on the query box, but another five-unit staging drop gives a much larger squared improvement because its new last coordinate is at least 20. No other coordinate worsens. Thus every path follows
```
G_1,B_{1 j_1},G_2,B_{2 j_2},...,G_d,B_{d j_d}
```
and stops. Each independent choice j_i in [k] occurs for a nonempty open nearest-neighbor interval of q_i in (0,1), so their product is an open query set. All k^d label sequences are distinct.

## 2. Three-coordinate distinct summary tuples

A full path code can carry d choices, but to force an explicit summary law itself to have cubic size we design distinct divergence indices and step counts in addition to terminal labels. Use true q=(x,y,z) in [0,1]^3, with the z coordinate serving as the staging height until the last selection. Write t_j=j/(k+1), and decreasing thresholds theta_i=(k+1-i)/(k+1) for i=1,...,k, with theta_0=1.

### First layer: exit at the independent divergence source

Set Z_H=10k+40. There are nominal gates G_1,...,G_{k+1}, all with y-coordinate 10. Let
```
G_1=(0,10,Z_H+10(k+1)).
G_{i+1}=(theta_i-1/4,10,Z_H+10(k+1-i)),
D_i=(theta_i+1/4,10,Z_H+10(k+1-i))  (i=1,...,k).
```
The two outgoing neighbors of G_i are G_{i+1},D_i. They have equal y,z components and x-bisector exactly theta_i. They are both strictly closer than G_i for every query in the box, because their ten-unit staging drop dominates any increase of the bounded squared x component (all these x coordinates lie between -1/4 and 5/4). Therefore it chooses D_i exactly for x>theta_i (away from ties), otherwise the next nominal gate. The thresholds are strictly decreasing; choosing x in (theta_i,theta_{i-1}) makes the first differing choice occur exactly at G_i, exiting to D_i. For x=0 every nominal gate advances to its next gate.

Give every D_i and G_{k+1} a single outgoing neighbor H=(0,10,Z_H). This is strictly closer by another staging drop of at least ten; all these exits share the actual merge H.

### Second layer: independent variable path length at fixed O(k) inventory

H has k neighbors A_j=(0,t_j,Z_H-10), j=1,...,k. Each is strictly closer than H, and the preferred one depends only on y through the nearest t_j choice. For each A_j add one outgoing edge to
```
C_j=(0,0,Z_H-20-10(j-1)).
```
These k chain vertices have arcs C_j->C_{j+1} for j<k and C_k->T, where T=(0,0,20). Every step is strictly improving: A_j to C_j drops staging by at least ten while changing y to zero costs at most one in squared-coordinate distance; the remaining chain and transition to T simply descend in staging. Indeed C_k has height 30. Thus choosing A_j enters a shared chain at C_j and incurs exactly k-j+1 chain-vertex visits. This realizes k distinct path lengths using only k entry candidates plus k shared chain vertices, rather than duplicating k branches of different lengths.

### Third layer: independent terminal

The outgoing neighbors of T are U_l=(0,0,t_l), l=1,...,k; they are all strictly closer than T and their nearest choice depends only on z. They have no outgoing arcs. Every site in the construction is distinct: the first gate/exit pairs differ in x at distinct height levels, H has its own level, entry candidates vary y at one different level, the chain and T are strictly lower levels, and terminals have distinct last coordinate in (0,1).

Set the nominal query q_0=(0,t_1,t_1). Its path from G_1 is
```
G_1,...,G_{k+1},H,A_1,C_1,...,C_k,T,U_1.
```
For each triple (i,j,l), choose x in (theta_i,theta_{i-1}), y in an open nearest interval for t_j, and z in an open nearest interval for t_l. These are independent and nonempty. The actual path is
```
G_1,...,G_i,D_i,H,A_j,C_j,...,C_k,T,U_l.
```
Its first divergence source index (counting G_1 as index zero) is i-1, its actual move count is i+k-j+5, and its terminal is U_l. Thus the resulting triple
```
(i-1, i+k-j+5, U_l)
```
uniquely determines i,j,l: with i,l fixed the move count separates all j. This proves k^3 distinct joint summary outcomes, even if first revisit or overlap are omitted from the tuple.

Counting vertices gives k+1 nominal gates, k exits, H, k entry candidates, k shared chain points, T, and k terminals, totaling 5k+3. Counting arcs gives 2k gate choices, k+1 exit/nominal merge arcs, k H choices, k candidate-chain entries, k chain-to-terminal-gate edges, and k terminal choices, totaling 7k+1. All coordinates are rational. The relevant choices at every representative midpoint/nearest-site value are strict and unique, so these outcomes persist on their open query neighborhoods and also under sufficiently small generic site perturbation of the finite stock.

## 3. Exact independent controls

The replay builds both families in scaled integer coordinates, with no floating distance arithmetic. For the dimension-power family it checks every chosen tuple for d=2,3,4,5,6 and k=2,3,5, giving 15 banks and 20,738 distinct walked path outcomes. Each path is compared label-by-label to its prescribed stage sequence and the complete output count is checked exactly. For the 3D summary family it checks k=2,3,5,8,13,20, giving 10,869 joint tuple queries. For every one it independently walks from the nominal start, checks the actual full path against its predicted gate/exit/chain labels, derives the actual first divergence by direct common-prefix comparison, and checks the tuple uniqueness, actual step count and terminal. In total there are 465,016 strict distance-decreasing steps and 929,149 positive winner-gap comparisons against other local candidates across the banks. All graph inventory counts agree with the analytic formulas. These controls verify distinct realized actual path outcomes, not merely an arrangement cell count. The universal statements use the box-wide strict progress and independent open interval arguments above.

Files: A1-true-query-path-output-dimension-lower-replay.js and A1-true-query-path-output-dimension-lower-data.json.
