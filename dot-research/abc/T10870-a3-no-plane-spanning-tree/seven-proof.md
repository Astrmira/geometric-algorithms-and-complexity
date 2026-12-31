# A seven-site strict navigation graph without a plane spanning subtree

Take P in labels 0,...,6:
(21,7),(27,29),(13,26),(12,27),(10,2),(11,20),(22,5).
All distinct and no three collinear. The graph E={23,06,25,04,12,56,03} has seven edges on seven vertices. Check each ordered pair of distinct stations by exact squared distance: every row has an incident strictly improving edge. In fact each graph edge is necessary for this particular graph, as witnessed by a private row:
23 by 2→3; 06 by 0→6; 25 by 2→0; 04 by 4→1; 12 by 1→0; 56 by 5→0; 03 by 0→1.
All forty-two rows and complete private-row lists are in control.json. Thus this is an inclusion-minimal strict navigating graph, without any assertion of global length optimum.

Its unique cycle is 0-6-5-2-3-0, and 04 and 12 are its two bridges. Its only proper edge crossing pairs are 25×03 and 04×56; integer orientation tests suffice. Every spanning tree using E must contain both bridges and omit exactly one cycle edge. In order to be plane it must omit 56 (because it contains 04), and in addition omit at least one of 25 and 03. That is impossible. Therefore E has no plane spanning tree, despite strict navigation and cycle rank exactly one.

This establishes that a bridge of a strict navigating graph may cross an internal edge of a bridge-connected component; it does not contradict strict perpendicular-bisector separation of components after bridge deletion, nor the fact bridges belong to every Euclidean minimum spanning tree on the whole stock. A plane spanning tree using new edges always exists (the geometric EMST), but is outside this counterexample's allowed edge set.

Standalone check.js verifies all 35 orientation triples, 42 strict navigation rows, seven private rows, 21 edge pairs, bridge deletion tests and all 128 edge subsets. Exactly five spanning trees use E, none plane. This is a negative mechanism in the original fixed geometric navigation graph model, not an NP-hardness or global length ratio result.