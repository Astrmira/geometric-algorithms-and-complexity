# Flexible one-V deletion and suffix padding still fail on a true one-isolated-side pin

This is a method-only negative result: local a,r compatible Kraft geometry and its proved 5/8 bound remain valid. The stronger proposed packing of every high at its actual weight by deleting any single V from each discounted left word W2, while allowing arbitrary tail padding of all undiscounted/higher-price words, is false.

Actual integer points (low flags):
0: (0,-1457974752260915200000) low
1: (1030792151040000,-1322051750445711360000) low
2: (5841155522560000,-681608561096130560000) high
3: (5843839884032000,-681808292800457190400) high
4: (5867999068160000,-683605861548949504000) high
5: (14431090114560000,-1320736116063600640000) low
6: (19585050869760000,1430243351021486080000) high
7: (24395414241280000,-1227992310260695040000) low
8: (30236569763840000,-1463631052391055360000) low
Low anchors [0,1,5,7,8] with normalized margins E=[0,1,2,3,3],S=[0,0,1,2,3]. True pinned fees T=[0,1,4,5,3,1,4,1,0] with G=2; full geometry GP. Right pocket all isolated high and left nonisolated as in the preceding certificate family. The high mass is below 1/2 (no actual excess).

The actual local a,r rank words on highs:
2: (HV,VVV), t=4
3: (HV,VVH), t=5
4: (HV,VH), t=3
6: (HH,), t=4

The first two left highs have the same W1=HV. The first is discounted: W2=VVV, local length5, actual fee4, so deleting any V gives VV. The second has W2=VVH and actual fee5, equal to local word length, hence no suffix padding is available. Their resulting word rectangles necessarily overlap, because VV is a prefix of VVH and first words coincide. This alone obstructs the proposed whole packing regardless of all remaining choices. New exact native replay checks actual low margins, G2, all rank words and the allocation's impossibility. It admits every V deletion position and (for all positive fee slack in this stock) every combination of appended binary suffix bits across the two axes. No established mass theorem is invalidated.

The fixture was obtained by reducing a larger real 12-point counter while preserving actual geometry and valid role pattern; it is not asserted globally minimal.
