# Refined arbitrary-d corner shell bound

This self-contained addendum sharpens the preceding arbitrary-middle-d additive estimate without changing its hypotheses. The full exact canonical upper is still not claimed. It gives a leading error coefficient 3 uniformly in d (instead of d+2), and recovers the earlier special d=2 error.

Use the middle-cap bound d>=2, outer cup bounds one, anchor cup bound A, marker and composite ranks alpha,beta as in the arbitrary-d proof. Let
 C_k={p: alpha(p)<k and beta(p)<k}, 1<=k<=d,
and all ranks here are computed in the ORIGINAL stock. Let N_k=|C_k|. In particular N_d is the outer corner previously estimated by d*binom(A+d-1,d-1).

We claim
  N_d <= binom(A+d-1,d-1)+3 binom(A+d-1,d-2)-2.

Base k=2: the (1,1) class of C_2 is all M, and any consecutive pair must turn cup (decreasing would force alpha>=2 at its target). Each other class (0,1),(1,0),(0,0) has at most one point: L or H would strictly change the fixed coordinate, and M would create an incoming or outgoing rank if that common coordinate is zero. A (0,1) vertex must precede the whole (1,1) cup (the opposite x order would require H with fixed beta); the joining edge is L/M and extends the cup, since a decreasing M-M turn would violate alpha=1. Mirror statement for (1,0) following the cup. If the (1,1) class is a singleton, the same M-M check joins both possible edges. If it is empty the remaining two vertices already form a cup. Thus deleting at most the (0,0) point makes the entire corner a cup, giving N_2<=A+2 = binom(A+1,1)+3 binom(A+1,0)-2. This uses only the low ranks, not that the global middle cap bound itself is two.

For each k>=3 decompose C_k\C_{k-1} into:
* alpha=beta=k-1: all comparisons are M, and every cap has <=k-1 edges by alpha at its endpoint (also beta at its source); cup length<=A. Capacity binom(A+k-1,k-1).
* alpha=k-1,beta<k-1: no L edges, so every cap is H/M and has at most k-2 edges by beta at its starting point. Cup<=A. Capacity binom(A+k-2,k-2).
* beta=k-1,alpha<k-1: the mirrored statement gives the same capacity.

By the elementary cup-cap theorem,
  N_k <= N_{k-1}+binom(A+k-1,k-1)+2 binom(A+k-2,k-2).
Sum from 3 to d, using the base. The binomial sum gives
  N_d <= binom(A+d-1,d-1)+3 sum_{t=1}^{d-2} binom(A+t,t)+1
      = binom(A+d-1,d-1)+3 binom(A+d-1,d-2)-2.
The empty sum for d=2 is zero, so the same expression applies.

For canonical common-(1,1,d), keep the earlier B_r=binom(A+d-2,d-r) (negative lower index means zero), x=a-d, y=b-d and W=B0(xy+1)+B1(x+y)+B2. The interior/strips contribute at most B0xy+B1(x+y); all exceptional points contribute at most binom(A+d,d)=B0+2B1+B2. The improved corner above is B1+4B2+3B3-2. Hence

  W <= maximum physical size <= W+3B1+4B2+3B3-2.

For d=2, B1=A, B2=1, B3=0: W+3A+2 exactly recovers the stronger dedicated rank-two result. For fixed d>=3 this is still O_d(A^{d-1}), now with leading coefficient three times B1. It is independent of both outer radii and does not close the remaining distributed compensation problem.

Controls: same exact integer canonical and broad random stock construction as the previous arbitrary-d packet, supplemented by checking every actual shell's three portions and the original-rank corner sum for every k<=d, along with the resulting refined total. The earlier packet remains unchanged.
