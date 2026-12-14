# H59 packing two: all diamond joins of size at most five are excluded

In the Euclidean-three-space sixteen-site C5 problem, let H be K4-free with 59 edges and suppose its maximum disjoint diamond packing is two. For any pair of disjoint diamonds A,B, their 4×4 join has size \(e\ge6\). This packet does not rule out packing three or the remaining joins 6,7,8 by itself.

The eight-site remainder R is diamond-free, by the packing-two condition. By the inherited anchor cap each remainder site attaches at most twice into each diamond; let dA,dB be the total deficits from 16. Deleting a diamond must touch at least 23 edges, so \(0\le d_A,d_B\le e-2\) and \(e\ge2\). Edge accounting gives
\[
 |E(R)|=17-e+d_A+d_B.
\]
The [dense residual census and congestion bound](../c5-h60-residual-congestion/README.md) are independent of total H60 once R is diamond-free and the size-five common-neighbor cap is imposed. They show R has at most 16 edges, and any diamond-free R15 needs at least two attachment deficits (balanced nearly complete bipartite, or K3,5). Thus e=2 cannot occur: it forces R15 and zero deficits.

For e=3,4,5 the code exhausts every R edge count from 17−e through16. Choose and verify a densest four-block; enumerate all R8 chart representatives using the internal-block automorphisms, the known per-side anchor caps and diamond-free test. Before attaching, cut only by necessary congestion: on any residual subset S the deficits are at least
\[
 \max\left(0,\ 4|S|-8-\sum_{\{u,v\}\subseteq S}(5-|N_R(u)\cap N_R(v)|)\right).
\]
Disjoint subsets' demands add, and the maximum such sum is computed by exact subset recurrence. Enumerate all one-anchor assignments separately by keeping every edge of the known residual in view and testing hereditary necessary filters. Then use every pair of assignments with the exact sum dA+dB; swapping names of the diamonds allows \(d_A\le d_B\), without identifying any further labels. Test the complete anchor attachments before adding joins, and add every e-edge join bitmap compatible with the inherited local necessary restrictions on the eight anchors. At completion enforce exactly 59 edges and the four-vertex touch bound 23. In particular no H60 all-paired join constraint is used. This gives zero final leaves in all twelve R-size strata. The only case doing full joined-chart testing is e=5,E(R)=12, with 885,632 exact joined charts and no passing local chart. At e=5,E(R)=16 the large pair count may instead be ruled out immediately by the old analytic R16 near-cap congestion argument; the included exact replay also closes it.

    g++ -O3 -std=c++17 residual.cpp -o residual
    ./residual 3 | diff - E3.txt
    ./residual 4 | diff - E4.txt
    ./residual 5 | diff - E5.txt

Counts refer to exact integer graph charts, not coordinate embeddings. No numerical solver is used.
