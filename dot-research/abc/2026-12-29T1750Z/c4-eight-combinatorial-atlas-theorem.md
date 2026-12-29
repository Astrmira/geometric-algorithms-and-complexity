# Complete combinatorial eight-site candidate atlas from the seven-site classes

This is a finite **necessary** orientation atlas for a full K8 union of two straight-line planar exact-pair graphs, at any ratio. It is not a claim that all seven candidates have real realizations or two-metric witnesses. Its principal use is to target K8 lower bounds without having to exclude all 31 seven-site orientation classes.

The pinned source seven-site orientation checker enumerates 2,268 projection-sorted signatures modulo 31 oriented classes, covering every possible full K7 crossing graph (it includes any realizability over-approximation). Let W_j denote its 31 representative 35-bitcodes, in source order. The self-contained replay explicitly lists these pinned representatives and all 7! relabelings and both orientation signs. Their union has exactly 149,520 signed labeled codes. As in the earlier K8 deletion obstruction, any full K8 has no collinear triple; select seven of its points and relabel to W_j (reflection if necessary). Its 21 extension bits with eighth point are constrained by all seven deletions of an old point. For each fixed 20-sign six-point restriction, precompute from the 149,520-code union all 15 possible completion signs. There are 6,720 distinct fixed-six patterns. Choose the deletion with fewest completions and enumerate its six leftover bits, checking the other six deletions. Across the 31 base representatives this gives 140 distinct ordered extension candidates (distinct full 56-bit codes). All actual full K8 signatures are included.

Independently construct each candidate's full straight-line crossing graph from the four triangle signs of each pair of disjoint edges. Reject odd-cycle crossing graphs: two crossing edges cannot be in the same planar graph, so a K8 two-layer union requires bipartiteness. Exactly 124 ordered codes survive. Deduplicate them under all 8! relabelings and both orientation signs, giving precisely seven orientation classes in this necessary atlas. No untested extension is discarded.

The seven canonical-for-this-atlas representatives and their deletion decks (a source class pair such as 4/18 means the two mirrored oriented versions, not two different unoriented classes) are:
```
215983604105390 : 7/15, 2/20, 5/19, 10/11, 21/30, 5/19, 3/17, 7/15
247415886053887 : 1/14, 1/14, 0,    4/18,  4/18,  5/19, 3/17, 28/29
247965641867775 : 1/14, 2/20, 21/30, 9/13, 9/13,  5/19, 4/18, 28/29
1653244581380607: 10/11,21/30,21/30,12/25,12/25, 5/19, 4/18, 28/29
9081999628173343: 4/18,27,    8/23, 4/18, 24,    8/23, 6/16, 6/16
9081999632367647: 4/18,22/26, 9/13, 4/18,12/25,10/11, 6/16, 7/15
9082137067126815: 4/18,22/26,10/11, 4/18,12/25, 9/13, 7/15, 6/16
```
The deck lists the eight seven-point classes obtained by deleting the correspondingly indexed vertex of that representative. The seven class sizes within the enumerated 124-code ordered atlas are 16,20,20,20,16,16,16. (These are not total orbit sizes in all labelings; the old seven are fixed to one of the source representatives by construction.)

**Targeted exclusion principle.** Class 4/18 occurs in six of the seven candidate decks; the remaining first deck includes classes 2/20,3/17,5/19,7/15,10/11 and 21/30. Thus a rigorous no-K7 certificate for source class 4 and any one of {2,3,5,7,10,21} through a ratio G excludes every K8 through G, using reflection for each class's partner. There are also two-class hitting sets 5/19 plus 6/16. This is an exact finite proof of the reduction, not a numerical search outcome. In particular one need not improve the seven-site least critical quotient to improve the eight-site threshold.

**Reproduce.** Run `python3 c4-eight-combinatorial-atlas-replay.py` (integer permutation/crossing algorithms, no coordinate or numeric optimization). The 31 representatives are the previously independently validated source atlas inputs. The script verifies complete extension counts, performs all 8!×2 relabel/reflection transformations for each discovered representative against the target set, reconstructs all decks, and checks the two-class hitting property. Exact output in `c4-eight-combinatorial-atlas-replay.txt`.
