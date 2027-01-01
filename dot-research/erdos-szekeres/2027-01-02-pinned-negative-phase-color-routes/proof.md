# Exact failures of increasingly flexible slope-phase Kraft routes

Status: verified actual geometric counterexamples to three restricted methods. These **are not counterexamples to the pinned budget-two mass inequality, to the abstract prefix code conjecture, or to the uniform binomial profile**. In the strongest negative example, the total-only free coloring and the coefficient inequality actually hold. The purpose is to prevent continued work on impossible proof mechanisms.

## 1. Method under test

For the interior labels of a real GP one-sided stock in x order (anchors omitted from the event list), enumerate each geometric pair i<j sorted by its actual slope. Choose a color 1 or 0 for each edge. For color 1 events in increasing slope order, update coordinate ranks b_j=max(b_j,b_i+1), c_i=max(c_i,c_j+1). For color 0 events in decreasing slope order update a_j=max(a_j,a_i+1), d_i=max(d_i,d_j+1). Each unit increment of the first coordinate represents a 0 bit, second a 1 bit in that independent phase. Every pair event then gives incomparable rank vertices, so prefix rectangles of the labels are pairwise disjoint. Thus if such a coloring has a_i+b_i<=A_i and c_i+d_i<=B_i for actual feasible pinned potentials, it yields the desired counted-prefix Kraft. Even merely a_i+b_i+c_i+d_i<=t_i+1 proves unweighted G2 mass via area. This sufficiency is not disputed.

In the one-sided compatible case the natural geometric rule is L edges (slope above both left rays) assigned color1, R edges (below both right rays) color0. M edges between both rays have both transformed slopes positive and do not synchronize that way. We tested successively: (i) arbitrary color only for M, keeping actual L/R fixed; (ii) one global slope cut (lower color0, higher color1); (iii) ALL edges free, with the separate A/B caps.

## 2. Fixed L/R plus arbitrary M fails even the total-rank cap, height two plus isolated

Anchors (0,0),(6,0); interior x=1,2,3,4,5 and y=(10264,46319,32940,345,406). Costs t=(2,2,2,2,1). This is a true GP one-sided stock, middle M edge only (4,5) with labels 1,2,3 isolated; exact H_ab=4 and pinned G=2. Feasible potentials include (A,B)=((0,1,2,2,2),(3,2,1,1,0)). (The native replay directly recomputes G independently and both color options.)

Only one M color choice exists to vary: fixed R/L and M=color0 yields final total ranks (3,3,4,3,2); M=color1 gives (2,2,3,3,3). In both cases one coordinate exceeds t+1=(3,3,3,3,2). Thus simply choosing orientations for M while freezing actual compatible events cannot prove even this subclass generally. This does not contradict independent skew set-pair or component methods.

## 3. Global slope-cut fails even total cap in a uniform-fee equality stock

Begin with anchors (0,0),(7,0), x=1..6,y=(1678,2690,8104,6883,48527,23827), costs (1,2,1,2,2,2). The previously proved exact pinned uniform clone construction replaces the two fee-one centers by balanced two-label banks and keeps the rest singleton, all fees uniformly 2. Here is the actual resulting homogeneous rational stock (coordinates are each first two entries divided by third):
 [0,0,51696839579392],
 [7385262797056,12392470973459968,51696839579392],
 [7385262797057,12392470973508497,51696839579392],
 [14770525594112,19866356924080640,51696839579392],
 [22155788391168,59850169707341824,51696839579392],
 [22155788391169,59850169707390353,51696839579392],
 [29541051188224,50832763832136448,51696839579392],
 [36926313985280,358384647752736512,51696839579392],
 [44311576782336,175968656665453312,51696839579392],
 [51696839579392,0,51696839579392].
Exact G=2, eight paid labels and mass 2. Enumerating every cut between the 28 interior pair slope events (29 cut indices, even permitting separate equal-slope positions) and applying the two scans, the minimum over cuts of the maximum label total rank is 4, strictly larger than T+1=3. Thus changing the global slope threshold, even not maintaining actual R/L assignments, cannot universally resolve the G2 inequality. The prior arbitrary-free-color total assignment remains possible on some such stocks and is not excluded by this result.

## 4. Arbitrary free color cannot guarantee separate feasible A/B caps

Use the exact incidence-poset rational construction from the middle-poset packet with n=21, K=2n+4=46, C=(2n+1)K^n. For i=1,...,21 set r_i=i, v_i=K^pi_i, s_i=C-v_i and actual point (r_i/(r_i+s_i), 1/(r_i+s_i)), with anchors (0,0),(1,0). The permutation is
  pi=(21,12,3,19,17,11,6,15,10,14,9,20,1,7,8,2,18,4,13,5,16).
The earlier exact proof shows these are true GP with all M chains strict cups, and the replay recomputes every triple orientation, H and all feasible inequalities independently.

Take
  A=(0,1,1,1,2,2,2,2,2,2,2,1,2,2,2,2,2,2,2,2,3),
  B=(8,7,4,8,7,6,4,6,5,5,4,3,3,3,3,2,2,1,2,1,0),
  t=A+B-1=(7,7,4,8,8,7,5,7,6,6,5,3,4,4,4,3,3,2,3,2,2).
They satisfy the actual pinned potential conditions, H_ab=4 and G=2.

**Claim:** no assignment of the 210 interior edges to colors 0 or 1 has both total incoming coordinates a_i+b_i<=A_i and total outgoing c_i+d_i<=B_i at every point.

A finite exhaustive certificate verifies this claim, separate from the search procedure that found it. A partially assigned subset of color edges defines the four rank recurrences by IGNORING every unassigned edge, sorted in the actual corresponding slope order. Adding assigned edges can only increase those ranks, because each coordinate is a maximum length of a directed slope-monotone path in its assigned edge family; thus any partial assignment violating a budget cannot extend to a valid full coloring. For each certified infeasible branch, its witness list consists solely of currently assigned edges, including the tested edge if used. The validator recomputes the four rank recurrences on *only those witness edges* and verifies a strict cap violation anew. This uses concrete rank paths, not untrusted solver flags.

The certificate is a finite binary decision tree. At each node:
- its ordered list f of forced assignments consists of (edge index, allowed color, witness list). The verifier tentatively gives that unassigned edge the opposite color, checks all witness edges are assigned and the partial-rank violation, undoes the test, and then accepts the forced color;
- a leaf designates an unassigned edge with both color choices separately ruled out by their recorded witness lists;
- a branching node designates an unassigned edge and explicitly supplies BOTH child trees, one per color. The verifier recurses with that color, removes it on return, and unwinds the node's forced steps.
By induction from the root empty coloring this exhausts every possible full assignment, using only monotonicity and the checked violations. There are no timeout, heuristic cutoff, unverified satisfiability result, or missing branches in the certificate. The separate certificate.json has 491 tree nodes, 246 leaves, 13,526 forced implications and 45,560 witness-edge occurrences, all checked by the provided independent verification routine. Edge indices are the zero-based order of the 210 actual slope events with ties in increasing original endpoint pair order. This proves the claimed impossibility.

Scope is crucial: this is an impossibility of preserving these SEPARATE A/B budgets by this physical two-phase edge-color method, not an impossibility of some other prefix or skew set-pair representation. A supplied explicit 210-character color string in the replay verifies a total-only free coloring for THIS SAME example, with per-label rank totals
 (7,5,5,7,7,6,6,7,7,6,6,4,5,5,5,4,4,3,4,3,3),
all <=t_i+1. Also the desired homogeneous coefficient profile at T=8 for this stock is
 (1,5,25,68,106,105,69,30,8,1)
versus binomial row 9
 (1,9,36,84,126,126,84,36,9,1),
so the true coefficient inequalities themselves are satisfied. The stock has mass 1.6328125 <2. A smaller induced obstruction with 16 old labels was also found by exact propagation and vertex deletion, but this packet uses the complete certified 21-label witness rather than claiming a minimal obstruction.

These examples delimit three different attempted constructions. Do not equate a negative result on one with a negative result on the geometric theorem. The general G2 mass, abstract counted prefix composition, and total-only arbitrary free coloring remain separate questions.

## 5. Reproduction

Run node replay.js certificate.json. It reconstructs the actual rational stocks, recomputes all raw slope ranks, verifies pinned feasibility, checks the exact two M colors and all 29 global slope cuts, validates the entire decision tree with concrete partial-rank witness chains, and verifies the total-only color witness and the coefficient profile for the strong counterexample. The native summary is included. The certificate is the deliverable; there is no need to re-run the discovery search to verify unsatisfiability.