# Two holes already permit a true N firstheight increase on restoring higher rows

This is a small exact signed geometric counterexample to extending one-hole-original-incoming-transport-pure-vertical.md unconditionally to d2>=2. It is not a cardinality counterexample to the sector bound.

Take the six integers in x-order

    P0=(0,-10), P1=(100,0), P2=(200,5),
    P3=(399,-9), P4=(400,7), P5=(500,41).

The 20 exact increasing triple determinants, in lexicographic order, are

    012 -500     013 -3890    014 -2300    015 100
    023 -5785    024 -2600    025 2700
    034 6383     035 19849    045 11900
    123 -2395    124 -800     125 2100
    134 4793     135 15859    145 9500
    234 3198     235 11364    245 6600
    345 -1566.

No determinant vanishes; all x and y are distinct. Direct enumeration gives maximum ordinary cup 2 edges, maximum ordinary cap 3 edges, maximum C-only cup 1 edge. For the last assertion the only negative edges are 1->3 and 2->3, with no further negative edge out of 3.

The actual positive cap heights in x-order are (3,2,1,2,1,0). The only fullheight-3 source 0 has no negative successor. Thus the rotated (-y,x) cup budget is 3: any rotated cup is a reversed pure B cap with at most one extra negative-original edge at its original source, and neither C-out source has positive cap height greater than 2. The actual rotated maximum is attained at order (4,2,1,3) or (4,2,1,0). Also the true convex maximum is at most five, since an upper ordinary cap has at most four vertices and a lower ordinary cup at most three vertices, sharing their x-extreme endpoints. Hence this is a valid actual original sector with b=3, K=5.

The true original incoming ideals are

    (0,0),(1,0),(2,0),(3,0),(3,1),(2,2).

In particular N={0,1,2,5} is the set of original c<=b=3. Its actual incoming ideals on these labels are

    (0,0),(1,0),(2,0),(1,1).

Indeed all triples on the earlier 0,1,2 followed by 5 are strict cups (015,025,125); there is no cap with two edges ending 5 inside N. In the full stock the cap 3,4,5 has two edges; its final edge has an incoming two-edge cup witness 0,4,5. There is no longer cap ending 5: any prefix cap into 4 of at least two edges has its final predecessor in 0,1,2, and each corresponding triple 045,145,245 is cup. This gives the exact firstheight increase I_N(5)=(1,1) -> I_P(5)=(2,2).

Here B=b-1=2 and |N|=4=binom(B+2,2)-2, so d2=2, precisely one more hole than the vertical-transport theorem permits. There are no speculative or numerical coordinates. The direct triple table and actual subset enumeration suffice for every rank claim. This validates the importance of the unique-chain hypothesis: a two-hole transport may change both coordinates on one actual label, and the earliest change need not consist of a single cover step.