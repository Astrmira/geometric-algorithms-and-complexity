# Opposite-fiber contraction does not preserve signed contact planarity, even for disjoint clique traces

**Setting.** The preceding majority-closed cheap-contact core theorem permits deleting opposite two-contact words on one support, restricting signs to their complementary inequality fiber, and identifying the two coordinates. It proves preservation of nonempty disjoint traces and **unsigned** plane contact incidence, explicitly not the physical signed pole embedding. This note gives a strict eight-terminal example showing why the distinction is indispensable even when the sign inventory really is a clique and its original expanded physical contact graph is plane.

The example lives in the relaxation where W may be any binary-comparison sign bank and the given contact-only physical graph must be plane. The hidden comparison wires generating W are not claimed to have a planar simultaneous embedding with the contacts. Thus it establishes failure of a stronger signed-contact relaxation under the reduction, not a counterexample to an unproved physical-network reduction theorem with all hidden wires embedded.

## 1. A plane original physical contact graph

Take six old branch vertices 0,...,5 around a hexagonal cycle. The six cycle edges plus the exterior chord 2--5 give the background of the one-crossing K3,3 drawing. For each of these seven edges introduce a hidden matched pair and use its two poles to subdivide the edge into a three-edge path (old--pole--matched pole--old). There are no old direct wires. Let the six cycle coordinates be z_0,...,z_5, with z_i's two poles contacting old i and old (i+1) mod 6 respectively; let z_6 be the chord coordinate for old 2 and 5.

Add two further hidden pairs u,v with physical poles U_0,U_1 and V_0,V_1, and two new old terminals A,B. Add the contacts A--U_0, A--V_0, B--U_1, B--V_1. The two matching edges U_0--U_1 and V_0--V_1 together with those four contacts form the six-cycle

    U_0 -- A -- V_0 -- V_1 -- B -- U_1 -- U_0.

Attach the four remaining interior ports old 0,1,3,4 to U_0,V_0,V_1,U_1 respectively in that order. The whole contact graph is planar: place this central ring inside the hexagon, connect the four ports cyclically, and put the chord 2--5 outside. For exact positive verification the replay gives all seven oriented sphere faces after the background subdivisions, checks every directed edge and each cyclic vertex link, and checks V-E+F=26-31+7=2. The original graph has eight old terminals and nine hidden matched pairs.

## 2. An explicit binary-comparison bank with exactly K8 trace incompatibility

Use bit labels so specifying bit s in a contact word means touching the physical pole bearing label s, which must be negative. On background edge z_i, old i specifies z_i=0 and old i+1 specifies z_i=1 (indices of the six-cycle modulo six). On z_6, old 2 specifies zero and old 5 one. Thus the contact word of every branch old i has a private condition L_i: z_i=0; it also specifies z_{i-1}=1. Its remaining contact specification is the chord sign for i=2,5, or the central pole above for i=0,1,3,4.

Define a hidden sign bank W by the following binary forbidden conditions:
- At most one of L_0,...,L_5 is true (forbid z_i=z_j=0 for each distinct cycle-coordinate pair).
- For any true L_i with i∈{0,2,3}, force (u,v)=(0,1). For any true L_i with i∈{1,4,5}, force (u,v)=(1,0). Each such implication is two binary forbidden faces.
- L_2 implies z_6=0, and L_5 implies z_6=1.

Every branch old word has a nonempty trace: set its private L_i true, all other L false, choose the indicated central signs and the chord sign when needed. Its incoming cycle contact is automatically satisfied, as all other private conditions are false. Any two branch old traces conflict because their private literals cannot be true together. The two old A,B contact words specify (u,v)=(0,0) and (1,1) respectively, so their traces are nonempty (set all private L_i false) and disjoint from one another. They are disjoint from all six branch traces, since a true L_i implies u≠v. Thus all eight contact traces are nonempty mutually disjoint in this binary-comparison (therefore majority-closed) bank.

The replay enumerates all 512 sign assignments to the nine coordinates and directly verifies the resulting 18-corner sign bank and eight disjoint traces. It also reconstructs each actual comparison wire corresponding to an excluded sign pair in these defining conditions, and independently checks the abstract signed reach rule: all 56 ordered comparisons of different old terminals are present and no old terminal reaches its own negative sink. This verifies an exact K8 projection in the abstract, not necessarily plane, network. It does not assert that the additional hidden comparison wires admit a plane embedding; the positive plane claim was for the physical contact-only graph.

## 3. Opposite reduction gives a nonplane physical contact graph

The two old terminals A and B are opposite two-contact words on support {u,v}. Remove them, restrict W to u≠v, and substitute v=1−u; project out v. This is exactly the preceding opposite-double reduction. All six remaining old traces lie in the inequality fiber and are transported bijectively to their reduced traces. The replay checks this literal trace equality; the resulting bank has fourteen allowed corners, and the six traces remain mutually disjoint.

The physical sign identification required to express that new coordinate is the **cross** identification

    U_0 with V_1 -> new pole label 0,
    U_1 with V_0 -> new pole label 1.

In the reduced contact graph the original branch spokes from old 0 and old 3 both hit new pole 0, and those from old 1 and old 4 hit new pole 1. Retaining the seven background subdivision paths and just these contact spokes yields a subdivision of K3,3: the two formerly crossed interior edges are now two disjoint paths 0--new0--3 and 1--new1--4, and all seven other original K3,3 edges are the background paths. The required matching edge between the two new poles can be ignored for this minor. Hence the reduced physical signed contact graph is nonplanar. The replay supplies six literal connected branch masks (on the new 22-vertex physical graph) and checks every required cross adjacency of the K3,3 minor.

The unsigned contact reduction is still plane: its pair-coordinate fusion may be accomplished by contracting a removed degree-two old path and deleting its opposite counterpart, as proved in the irreducible-core theorem. But its sign-separated counterpart requires identifying alternate physical vertices of the central ring, not contracting that ring's same-label old paths. This explicit failure is precisely the topological reason the unsigned-planarity qualification in the core reduction must be retained.

**Scope.** This construction supplies a valid relaxed clique trace inventory with a positively plane original signed contact graph and a demonstrably nonplane signed contact graph after the opposite reduction, while the sign-bank equivalence remains exact. It is not a counterexample involving an original fully planar physical graph of all comparison wires; that stronger realization is not claimed. It demonstrates that no proof of universal physical reduction can rely only on disjointness, majority closure, and original contact planarity.