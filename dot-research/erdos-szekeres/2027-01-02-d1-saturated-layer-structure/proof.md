# Exact complementary rank ideals on saturated d=1 C-levels

This is a new necessary structural reduction for genuine d1 sector stocks. It does not establish the proposed sector upper bound or ES. Throughout P is strict general position in the plane with distinct x,y coordinates, a,b>=1, d<=1, K>=a+b, and usual directional rank definitions from main sector.md. Write N=a+b, F=binom(N,a), G=binom(N-2,a-1), alpha=a-1, beta=b-1, R=[alpha]x[beta], A=alpha beta. An empty rectangle has exactly one ideal (the empty ideal).

## 1. Defect reduction

Use the C-poset, i<j is a negative edge iff x_i<x_j and y_i>y_j. Every C-chain is a strict cap by d<=1. Let h be its height in points; h<=K. For h>=2 write S for C sources with outgoing but no incoming, V for C sinks with incoming but no outgoing, W for isolated, M for all points with both incoming and outgoing. Partition M by longest C-chain ending rank l, 2<=l<=h-1; each level is B-only. The earlier height-phase theorem gives
|S|<=F_S=binom(N-1,a), |V|<=F_V=binom(N-1,a-1), |M_l|<=G.
Isolated W is B-only of ordinary caps (a,b), hence |W|<=F. The general height upper in that earlier theorem gives n<=F+(h-1)G.

If n>F+(K-N)G, then h>=K-N+2 (h=1 impossible by ordinary cup-cap). With delta_l=G-|M_l|, the aggregate actual missing count
Delta=(F_S-|S|)+(F_V-|V|)+sum_l delta_l
      =F+(h-2)G+|W|-n
      < (h-2-K+N)G+|W| <= (N-2)G+F.
In particular all but at most D0=(N-2)G+F-1 middle levels are saturated, and at least max(0,K-N-D0) middle levels are saturated. There are at most D0 missing middle slots total. For fixed a,b, any arbitrarily long-K sequence of counterexamples thus has all but O_{a,b}(1) full middle rank layers, not merely an average height bound. No inference about full closure from this alone.

## 2. Complementarity of incoming and outgoing B-rank ideals

Work first **only in M** (not in all P for incoming ideals). Every B cup in M can prepend the negative incoming edge of its first label in P, hence has length<=alpha; every B cap in M starts at a C-outgoing label, whose direction-b rank includes at least one negative step, hence length<=beta. The same holds on any subset of M. For a label p define I_p as the downclosed ideal of pairs (u,c) of maximal B cup/cap lengths ending with each incoming B edge at p, and O_p similarly for B chains starting with an outgoing B edge. Here lengths count edges, and both ideals are in R. Let rho(u,c)=(alpha+1-u,beta+1-c), order reversal.

For B edge i<j, its incoming rank pair e^- belongs to I_j but not I_i, and outgoing rank pair e^+ belongs to O_i but not O_j. For the incoming assertion, if the pair were in I_i, there would be an edge into i with both ranks at least those of i->j. Comparing the two strict slopes extends a cup or cap by one, contrary to the maximal rank of that latter edge. The outgoing assertion is symmetric. Consequently each family of ideals is injective on any B-only level.

For every p, I_p and rho(O_p) are disjoint. Otherwise there exist incoming/outgoing B edges through p with respective cup lengths at least u,alpha+1-u and cap lengths at least c,beta+1-c. Their slopes are distinct. If the incoming slope is lower their cup chains concatenate to length>=alpha+1; if higher their cap chains concatenate to length>=beta+1. These concatenate as strictly x-increasing paths with no repeated point except p. Both contradict the M bounds. Therefore
I_p subset R\rho(O_p) and |I_p|+|O_p|<=A.

For each level M_l with m=G-delta_l labels, the ideals I^l,O^l computed within the level are contained in global M ideals and are injective separately. There are exactly G ideals of R, and their total areas are G*A/2 by the bijection D->R\rho(D). Thus the sum of areas of any m distinct ideals is at least G*A/2-A*delta_l and at most G*A/2. Consequently
sum_p (|I_p|-|I^l_p|) <= A*delta_l,
sum_p (|O_p|-|O^l_p|) <= A*delta_l,
sum_p (A-|I_p|-|O_p|) <= A*delta_l.
All summands are nonnegative integers. At delta_l=0 every point has exact local=global labels and I_p=R\rho(O_p). Even on deficient layers, the total number of labels with a nonzero one of these three defects is <=3A times their missing count.

## 3. Outgoing ideals on the full stock and complete actual C tracks

For outgoing ideals only, one may instead compute O^P_p on entire P. If p in M, its B cup starting at p can use its C predecessor, and its B cap starting at p can use its C successor in the other observation direction. Thus O^P_p still lies in R. The local outgoing labels within any M_l are contained in O^P and injective on M_l, and the full-stock labels are injective there as well. The same area proof gives sum(|O^P|-|O^l|)<=A*delta_l. On saturated middle layers all three outgoing labels agree exactly.

For S, full-stock outgoing O^P lies in [a]x[b-1]; for V it lies in [a-1]x[b], by their outgoing or incoming negative edge respectively. If |S|=F_S, or |V|=F_V, their local outgoing ideal census exhausts the appropriate rectangle's ideal lattice, and the same inclusion/permutation argument gives equality with O^P. In particular each saturated such boundary group contains exactly one label of every small type D subset R.

In all saturated middle layers each small ideal is represented exactly once in either encoding. Because equal global incoming labels within M (or equal global outgoing labels within P) exclude every B edge, labels of any fixed ideal form an actual C-chain, and hence actual strict geometric cap. Its order agrees with C rank levels (or S before M before V), rather than just an abstract matching. Using full-stock outgoing types, each of the G complete middle tracks extends through one actual label of a saturated source layer and/or saturated sink layer if present.

## 4. Exact local edge constraints between complementary labels

Let p<q be any B edge in M whose endpoints are in saturated middle levels (not necessarily the same). If I_q covers I_p in the lattice of ideals, so I_q=I_p union {f} for one cell f, then
e^- = f = rho(e^+),
U^-(p,q)+U^+(p,q)=alpha+1,
C^-(p,q)+C^+(p,q)=beta+1.
Indeed e^- lies in I_q\I_p as above; since O_p and O_q are exact complements, rho(e^+) also lies in the same singleton difference. Here the sums include the single shared edge twice, so the corresponding concatenated full B cup and cap each attain its maximal allowed length in M. This is an exact physical rank saturation constraint, not a freely assigned lattice model.

More generally if p,q are successive edges along an increasing chain of ideals with singleton differences e=(u,c), e'=(u',c') within a saturated level, then c'<=c forces increasing slopes (otherwise the cap ending on the new edge has length at least c+1), and u'<=u forces decreasing slopes. Thus adding cells of a fixed row in increasing u gives a true cup, and adding cells of a fixed column in increasing c a true cap. This does not say arbitrary incomparable layer types are spatially ordered or all cross-layer transitions are C.

## Native finite controls
The independent Python verifier generates true integer negative-cap layered stocks with full and randomly deficient B-only extremal blocks, plus arbitrary y-rank permutations made strict d1 by exponentially separated negative ordinates. It computes actual ranks by triple determinants and exact incoming/outgoing edge recursions. All assertions pertain to the theorem's real points, not an abstract rank model. The theorem's defect reduction and complementarity are analytic and do not depend on these experiments.