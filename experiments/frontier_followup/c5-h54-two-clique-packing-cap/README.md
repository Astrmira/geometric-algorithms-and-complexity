# H54: the four-clique packing number is at most two

Use the previous H54 eight-site conclusion: at most 17 edges, and at most 16 in the presence of two four-cliques. In particular the edges between disjoint four-cliques number at most four. We show three disjoint four-cliques A, B, C are impossible, not that overlapping cliques are excluded.

The remaining four vertices D induce one of eleven unlabeled graphs, with d edges. Let x,y,z be the binary 4×4 incidence matrices from A,B,C to D respectively, and u,v,w those of A–B, A–C, B–C. Write |·| for population count. Then

    d + |x| + |y| + |z| + |u| + |v| + |w| = 54 − 18 = 36.

As each outside site sees at most two members of a clique (ok), the first three counts are at most eight, also at most 11−d by the eight-site cap, and at most four if D is complete. Their sum plus d is at least 24, so each is at least 8−d. Sort the three cliques by nonincreasing incidence count to D, sort the rows within each matrix numerically, and minimize x numerically under D automorphisms with rows re-sorted. No ordering is imposed on the links u,v,w except that they have at most four entries set apiece.

With x fixed, enumerate pairs (y,u) passing the inherited twelve-site necessities on D+A+B. Since |z|≤|x| and |v|+|w|≤8, the load l=d+|x|+|y|+|u| must satisfy l+|x|≥28. The same candidate list suffices for (z,v), since B and C can be interchanged in these bounds. Join all ordered pairs of list entries, repetitions permitted. The remaining count |w| is now fixed. On the graph with w not yet assigned, use only ok: forbidden common-neighborhood sizes, internal degrees and internal edge bounds therein are monotone under adding edges (at size five an additional common neighbor itself violates the bound). Try every w of the required size with the ordinary induced-graph tests. No graph survives.

Run sh replay.sh next to c5-h55-k4-exterior32. Output per D gives its graph mask, candidate attachment matrices before D symmetry reduction, cumulative candidate pairs, ordered joins before the partial ok filter, and final survivors. These are search visits, not isomorphism class counts.
