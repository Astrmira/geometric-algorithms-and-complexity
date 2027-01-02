# One universal loop at projection slack one cannot be a smallest counterexample

## Scope

Assume a pair-consistent three-order stock S has projection slack sigma=J−Σg+2=1 and exactly one universal role (its global maximum-input loop equals its global minimum-output loop). Rotate so role2 is the universal loop q, at global maximum d and global minimum a. We will prove that if g0≥3 then exactly one root can be the endpoint of a globally longest ordinary-role0 chain; hence deleting that root lowers J. In particular such a stock cannot be a smallest J counterexample when all roles have nonloops, since the two nonuniversal roles 0,1 have two distinct extreme loops plus at least one nonloop and therefore g0,g1≥3. The argument does not claim that ordinary stocks of this structure cannot exist.

## 1. Exact extreme-line union forces a unique extra pair

By the three-extreme-line theorem, J is exactly the union of those three lines (only one line intersection, and sigma one gives exactly their union cardinality). Write I0,O0 for the distinct extreme loops of role0, I1,O1 for the distinct extreme loops of role1. The union consists of
    (f,I1,q) for all role0 arcs f,
    (O0,g,q) for all role1 arcs g,
    (I0,O1,h) for all role2 arcs h.
For any pair of role0/role1 arcs f=(u,v), g=(C,D) whose common stage c overlaps v≤C, the triple (f,g,q) is counted: q is universal with a_min,d_max, and the source can be g's output root (its c≥C≥v, d=D, a≥a_min), while the target is f's input root (its a=u, c≤v≤C, d≤d_max). Thus all compatible pairs are exactly the pair projection at fixed q. The displayed extreme-line union shows there is only one compatible pair outside the two stars f=O0 or g=I1, namely (I0,O1).

Let p be I0's root, and w be O1's root. Their shared-stage scores satisfy c_p≤c_w (as in the extreme-line theorem). The preceding unique extra pair implies every role1 arc other than I1 and O1 has input strictly below c_p: otherwise the distinct compatible pair (I0,g) would give an extra nonstar tuple.

## 2. A high-c region is one ordinary-role0 chain

Set B={x:c_x>c_w}. The only role1 critical input that can be admitted at these c scores is I1, since O1's input is c_w and all other non-I1 inputs are smaller. Hence every root of B has exactly I1 as its sole active role1 arc (there is at least one active arc at every root). Every root in B also has I0 as an active role0 arc: I0's input is global maximum a, and its output c_p≤c_w<c_x.

No two roots of B can be ordinary comparable in role1, since the rectangle restricting input to at least the smaller of their c scores has at most one critical arc. Suppose two roots x→y in B are ordinary comparable in role2. Fix their common outer arcs I0,I1. Under the role2 description of this fixed pair, the lower constraints from the outer arcs are satisfied by y and the upper constraints by x because I0,I1 are active at both. For every critical role2 arc with input at least the first root's role2 input d_x and output at most the last root's role2 output a_y, the triple overlaps with these two fixed arcs: the preceding role1 output is ≤d_x, following role0 input is ≥a_y. Its source witness is y (its role2 output a_y bounds the arc output and both fixed lower coordinates are bounded), and its target witness is x (its role2 input d_x is bounded by the arc input and both fixed upper coordinates are bounded). The actual rectangle contains the ordinary chain x→y and therefore has at least two critical arcs. This produces a counted box with fixed I0,I1 and some role2 arc h≠q. But all non-q boxes in the exact union use I0,O1, and I1≠O1. Contradiction. Consequently B admits neither ordinary1 nor ordinary2 pairs, so every pair is ordinary0 and B is an ordinary0 chain.

## 3. Unique endpoint of global maximum chains

Take any global longest ordinary0 chain with first root x and last root y. Choose any following arc g active at y and any preceding arc h active at x. As in the full-height bucket lemma, the fixed pair admits the entire maximum chain in its two-sided bucket rectangle (source y, target x), so its counted role0 alternatives number exactly g0. Under g0≥3, the only pair of fixed outer arcs able to have this many role0 alternatives in the exact three-line union is (I1,q): outside that full line, the other two lines each have a single fixed role0 arc (O0 or I0) and hence at most two alternatives together. Since the choice of g active at y was arbitrary, the sole active role1 arc at any possible last root y is I1. But the loop O1 is active at every root with c≤c_w, since its input is c_w and output is global minimum d. Thus every possible maximum-chain last root y lies in B.

The last roots of globally longest ordinary0 chains cannot contain two ordinarily comparable distinct roots: one chain ending at the smaller root could append the larger one and exceed the global maximum length. Since B is an ordinary0 chain, at most one last root is possible; at least one exists. Deleting it lowers g0. The proved maximum-height preservation lemma says this deletion lowers J.

It follows that a smallest scalar counterexample with sigma=1 cannot have exactly one universal role and all roles nonloop. Zero universal roles are also impossible at sigma one by the extreme-line cardinality. Therefore any smallest sigma-one counterexample must have at least two universal loops. The remaining two/three-universal branches are not closed by this note.

## Replay

Run node check.js. It computes the genuine critical banks and exact two-sided count for actual and abstract pair-consistent stocks, extracts the unique universal role and sigma-one cases, checks every compatible pair appears with the universal remaining loop and has the required star-or-single-extra structure, checks exact ordinary comparability in the high-c region B, and checks every globally longest-chain endpoint for g0≥3. All 42 qualifying larger-height cases in this bounded control have exactly one endpoint, in B. The proof is above; no assertion that an all-three-nonloop one-universal sigma-one stock has actually been exhibited. The checked fixture is an abstract four-root stock of heights (3,2,1) and is not a counterexample of any kind.
