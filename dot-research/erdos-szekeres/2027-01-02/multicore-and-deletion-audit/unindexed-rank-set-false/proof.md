# Actual obstruction to unindexed rank-set deletion

This refutes the proposed simple skew set-pair construction that fixes local rank words as tagged bit positions, deletes the common first H of phase1 from every high, and for each discounted left label deletes one additional fixed bit occurrence (H or V, either phase, without reindexing), while preserving every directed conflict B_i∩A_j≠empty for high i<j. It does not refute a general set-pair approach with new tags or other geometry.

Actual strict GP points and low flags:
0: (0,1825726720000) low
1: (4160000,1280773120000) low
2: (5440000,-4779194560000) high
3: (5568000,-5385191456000) high
4: (8160000,686084720000) high
5: (10880000,713285440000) low
6: (13760000,-890914880000) high
7: (16320000,235167040000) low
8: (18560000,820488320000) low
Low anchors [0,1,5,7,8] with normalized margins E=[0,1,2,3,3],S=[0,0,1,2,3], pinned prices T=[0,1,3,3,5,1,5,1,0]. True pinned G=2. Interior q middle, p source, r sink, right high isolated, left nonisolated exists. All structural and exact rank checks in the script.

The four high labels in original order have local a,r words and actual fees:
  h0: W1=HV,W2=VV,t=3;
  h1: W1=HH,W2=VV,t=3;
  h2: W1=HV,W2=VH,t=5;
  h3: W1=HH,W2=H,t=5.
After deleting the common first H, h1 has exactly three distinct positions: H at phase1 position2, V at phase2 position1, V at phase2 position2. To achieve its desired set-size t_1−1=2 one of these three positions must be removed. But each is indispensable as the unique directed conflict for one actual pair:
* H at (phase1,2) is the only V_h0/H_h1 conflict.
* V at (phase2,2) is the only V_h1/H_h2 conflict.
* V at (phase2,1) is the only V_h1/H_h3 conflict.
Deleting any breaks the necessary pair intersection, regardless of choices on all other labels. Extra occurrence deletions cannot create a conflict. Thus even arbitrary color/phase deletion without reindexing is impossible. The exact native verifier checks the geometric rank words and exhaustive finite deletion CSP.

This 9-point fixture was reduced from a real 12-point counterexample preserving the relevant role pattern; no claim of absolute minimality. Its actual high weight is far below the half target, so clearly not a mass counterexample. It is an obstruction only to retaining old bit-position tags and deleting local occurrences.
