# Unbounded interior path insertion gain even under actual no-4-cap geometry

This is a boundary for main path_dual.md's known bounded-insertion-gain method, not a counterexample to its weighted conclusion. For any integers a,b≥1, construct an integer GP stock consisting of an a-edge increasing-slope cup from h to i and a b-edge increasing-slope cup from i to j, but with a downward break at i. Let M=4b+2a+10 and S=2b(M+2a)+10. Left points indexed q=0,…,a are
    P_q=(Sq,Sq²),
and right points k=1,…,b are
    P_(a+k)=(Sa+k,Sa²−Mk+k²).
Take h=0,i=a,j=a+b.

All slopes internal to either block (including shared i) increase along x, left positive, right negative. For q<a and k≥1 the cross slope P_q→P_(a+k) is
    q+a−k(M+q+a−k)/(S(a−q)+k).
The subtracted term lies strictly between zero and one. Hence it is positive and greater than every left incoming slope into q (those slopes≤2q−1), as well as every right internal slope. This proves GP for all mixed triples; each parabola block is GP internally.

Any four points could have at most two points from each cup block to form a cap. If two left and two right with second left before i, the first left edge has smaller slope than the cross-edge; if second left is i, the last right edge has larger slope than i→first right by right convexity. Thus no 4-cap exists. Max actual outgoing cap rank≤2.

We have U_hi=a,U_ij=b,C_hi=C_ij=1. A cup from h to j cannot use i and then continue right (left incoming positive, outgoing right negative); if it crosses from a left point before i to a right point other than j, the cross slope is larger than subsequent right internal slopes, so it cannot continue. Therefore U_hj=a exactly, realized by all left points before i followed by j, whose final cross slope exceeds the last left internal edge. Also C_hj=2 via h,i,j. Hence
    H_hi+H_ij−H_hj−1 = b−1,
unbounded even for fixed a=1 in actual no-4-cap geometry. This excludes any attempt to extend the bounded g_i≤4 argument merely by imposing no 4-cap; it says nothing against a global dual packing proof.

Native verify.js checks four exact integer examples, actual GP, maximum cap rank, six pair chain maxima, and the insertion gain. Replay against verified.json.
