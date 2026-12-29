# K8 has exact price six without hidden comparisons, four with them

Continue the same planar no-old-wire projection problem. Under the stricter depth-one convention, a paid pair is allowed to contact old terminals only, apart from its own matching edge. Its two sets of terminal neighbors induce a biclique.

**Theorem.** The depth-one price of K8 is exactly 6. The unrestricted price is 4 by the companion two-row construction and the strict three-pair capacity of 6. In particular the known interval for the *largest clique at arbitrary depth-one budget* tightens to [8,10]; no exact value beyond this interval is claimed here.

For the lower bound let t count the paid pairs and let d_i be the number of paid coordinates that old terminal i directly fixes (there is at most one contacted pole per coordinate). Associate with each old terminal the binary subcube of all sign assignments which make those poles negative. For a clique with no hidden comparison wires these subcubes must be pairwise disjoint: any common assignment would permit both old terminals to be simultaneously positive. Thus sum_i 2^{-d_i}<=1. Jensen's inequality yields sum_i d_i >= n log_2 n, here 24. On the other hand contracting the matching edges in the planar drawing gives a simple bipartite graph between n terminals and t paid labels with sum d_i edges, at most 2(n+t)-4. With n=8 this forces t>=6.

For attainability here are the physical contact words, where 0/1 refers to one member of a pole pair, and * means no contact:

    000***, 100***, 01*0**, 11*0**, *01*0*, *1*1*0, *01*1*, *1*1*1.

They have exactly three contacts each and are pairwise incompatible. Reversing all 0/1 bits for feasible hidden-sign vectors just permutes the binary cube. The corresponding eight dimension-three subcubes partition all 64 full corners: every pair of terminals is separated by a paid pair of opposite poles, and one positive alone is always feasible. There are no hidden comparison wires.

Give old terminals labels 0,...,7 and the six physical pairs (8,9),(10,11),...,(18,19). Using the words above for old-to-pole contacts, a spherical face certificate is

    (8,2,11,10,0), (8,0,12,1,9), (10,4,13,12,0), (9,1,10,11,3),
    (2,8,9,3,14), (11,5,15,14,3), (10,1,12,13,6), (4,10,6,17,16),
    (4,16,17,6,13), (11,2,14,15,7), (5,11,7,19,18), (5,18,19,7,15).

The accompanying standalone JS checks every wire against the sign word, all 28 conflicting pairs, all 64 full corners, every directed graph edge side, every vertex link and 20-30+12=2. This positive witness does not rely on any uniqueness or enumeration of candidate networks.