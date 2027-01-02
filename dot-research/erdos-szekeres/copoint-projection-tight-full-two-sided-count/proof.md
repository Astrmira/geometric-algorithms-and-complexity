# Full two-sided count at the projection minimum

## Theorem

For any nonempty pair-consistent triple of strict total orders on n roots, if the double-sided count J is exactly g0+g1+g2−2, then J≥n. This closes the entire projection-tight class, including actual additive stocks and purely ordinal pair-consistent stocks. The general case J>g0+g1+g2−2 remains open. If some role is all loops, the preceding one-all-loop-role theorem already proves J≥n, so assume all three roles have some nonloop arc. In particular each bank has at least two arcs, and n>1.

Use the proved projection-tight block tree theorem: rotate roles so the complete central line varies role0 arc f, with fixed universal loops of role1 at p (c maximum, d minimum) and role2 at q (d maximum, a minimum). These roots are distinct. The line contains every role0 arc value. Use stage names a,c,d only as three ordered scores: no arithmetic relation is assumed here.

## 1. All nonuniversal outer arcs belong to unique extreme buckets

Start the Hamming spanning-tree traversal with the entire central line, then extend it to all counted boxes, always visiting a vertex adjacent to an earlier one. At equality every new vertex introduces exactly one new arc value. All role0 arc values have already been seen on the central line. Thus every subsequently added vertex changes an outer role coordinate relative to its parent and keeps its parent's role0 value. If an outer arc value e other than its fixed universal loop is introduced in a particular role0 bucket, every later vertex containing e must have its parent contain e as well: otherwise the changed coordinate would be e, which was already seen, violating the mandatory new-value condition. Following parents proves that every such nonuniversal outer arc belongs to exactly one role0 bucket.

Let f^- be the arc of role0 of minimum output score (it is the loop at the global minimum-c root), and f^+ the arc of maximum input score (loop at global maximum-a root). The minimum output is a loop because no distinct ordinary predecessor could have smaller output; it is critical because the output prefix consisting of only the minimum root has rank one. The maximum-input version follows similarly. Put v2 equal to the second smallest critical output score, u2 to the second largest critical input score in role0.

Consider any role1 arc g=(C,D) together with the fixed universal role2 loop q and any role0 arc f=(u,v) with v≤C. The triple overlaps: its lower corner is (a_min,v,D), upper (u,C,d_max). The output root of g is a source witness (its c≥C and d=D), and the input root of f is a target witness (its a=u and c≤v). Thus every such triple counts in J. For a nonuniversal g, the preceding unique-bucket result shows that there can be only one critical f with v≤C. At least f^- qualifies, so the unique bucket is f^-, and C<v2.

Dually, for any role2 arc h=(E,A) and the universal role1 loop p, every f with u≥A counts in J: the lower corner (A,v,d_min) is dominated by the output root of f, and upper (u,c_max,E) dominates the input root of h. Hence every nonuniversal h belongs to bucket f^+, and its output A>u2.

These two claims concern all outer nonuniversal arcs, not only those designated as ordinary nonloops. They use only root endpoint order and the universal loops. A second loop in either outer role is actually impossible since a universal F-max root is unique.

## 2. Common three-region structure

Define root subsets
    A={x:c_x<v2},
    B={x:a_x>u2},
    M=S\(A∪B).
Every ordinary-role0 chain restricted to A has length at most one, since the rectangle with only this output restriction counts only the first critical output arc. Similarly ordinary-role0 chains in B have length at most one (only the last-input arc is counted). Thus A and B are F0-chains.

Every ordinary-role1 chain among roots with c≥v2 has length at most one: by Section 1 the only critical input possibly admitted is the universal role1 loop. Likewise every ordinary-role2 chain among roots with a≤u2 has length at most one. Because every distinct root pair is ordinary comparable in exactly one role, it follows that:
* A0=A\B is an ordinary-role1 chain (no ordinary0 or ordinary2 pair);
* B0=B\A is an ordinary-role2 chain (no ordinary0 or ordinary1 pair);
* M is an ordinary-role0 chain (no ordinary1 or ordinary2 pair).

All rank bounds use actual threshold rectangles in their two orders and the unit critical-arc expansion. No zero-sum equation is used.

## 3. Distinct extreme arcs f^- and f^+

The rectangle a>u2,c<v2 counts zero arcs because the possible input arc f^+ and output arc f^- are distinct. Therefore A∩B is empty. The three chains A,B,M partition S.

We now extend these three ordinary chains by two extra root occurrences, without demanding that the extended chains be disjoint.
* The universal q=(global min a, global max d) is not in B. If q∈A, prepend q to M's ordinary0 chain: its a is smaller than every other root's, and its c<v2≤c_M. If q∈M, append q to the ordinary1 chain A: its c≥v2>c_A, and its d is globally largest.
* The universal p=(global max c, global min d) is not in A. If p∈B, append p to M: a_p>u2≥a_M and c_p is globally greatest. If p∈M, prepend p to the ordinary2 chain B: a_p≤u2<a_B and d_p globally smallest.

If both extensions occur in M, q lies before and p after every M member, and q→p is ordinary0 because a_q is minimum and c_p maximum; this also works for empty M. The two extra roots are distinct and not already in the chain where they are added. Thus three genuine ordinary chains have summed lengths at least n+2. Their respective heights bound them, so g0+g1+g2≥n+2 and J=g0+g1+g2−2≥n.

## 4. Coincident extreme arcs f^-=f^+=z-loop

The common arc is the third universal loop at root z with a maximum and c minimum, distinct from p and q. All nonuniversal role1 and role2 arcs belong to the bucket z. If a nonuniversal role1 arc g=(C,D) and nonuniversal role2 arc h=(E,A) had D≤E, then with z-loop the pair would count: lower (A,c_min,D) has source witness the output root of h, upper (a_max,C,E) has target witness the input root of g (ordinary endpoint monotonicity gives the necessary d comparisons). Together with the counted boxes using respectively both universal outer loops, only g, and only h, this gives an induced Hamming 4-cycle. Projection tightness forbids it. Thus
    max nonuniversal role2 input E < min nonuniversal role1 output D.
Both nonuniversal outer banks are nonempty, since the all-loop branches were excluded. Choose any strict threshold theta between these two values, avoiding all root d scores (in purely ordinal orders this means a cut between them).

Call roots low when d<theta, high when d>theta. Any pair of low roots cannot be ordinary1 because a rectangle with output d<theta in that role counts at most its universal loop. Any pair of high roots cannot be ordinary2 because with input d>theta only its universal loop may be counted. Therefore three ordinary chains can be chosen as follows:
    C0=M,
    C1=A∩high   (no ordinary0 pair in A and no ordinary2 pair when high),
    C2=B∩low    (no ordinary0 pair in B and no ordinary1 pair when low).
These are pairwise disjoint: high and low split A∩B, and M lies outside both A and B. The only uncovered roots belong to A0∩low or B0∩high. Each of these sets has size at most one, because A0 is an ordinary1 chain and B0 ordinary2 chain. They cannot both be nonempty: an alpha in A0∩low and beta in B0∩high would have a_alpha<a_beta and c_alpha<c_beta, hence be an ordinary0 pair; pair-consistency then gives d_alpha>d_beta, contrary to low<high. Thus the three chains cover at least n−1 roots.

Extend these genuine chains by three extra occurrences:
* q is high and not in B. If q∈A it lies in C1 and can prepend C0 by its minimal a and low c relative to M. If q∈M it lies in C0 and can append C1 by its maximal d and c_q≥v2>c_C1.
* p is low and not in A. If p∈B it lies in C2 and can append C0 by maximal c and high a relative to M. If p∈M it lies in C0 and can prepend C2 by minimal d and a_p≤u2<a_C2.
* z belongs to A∩B. If z is high it lies in C1 and can append C2 since a_z is maximal and d_z>theta>d_C2. If z is low it lies in C2 and can prepend C1 since c_z is minimal and d_z<theta<d_C1.

These extensions coexist. The two possible C0 extensions are q at the start and p at the end, with q→p ordinary0. If z is high, C2 may also receive p at its start (p.d minimal, p.a≤u2<a_z), so p→z is ordinary2. If z is low, C1 may also receive q at its end (q.d maximal, q.c≥v2>c_z), so z→q is ordinary1. This also covers an initially empty chain. All extra roots are distinct and are added to a chain not previously containing them. The extended chains therefore sum to at least (n−1)+3=n+2. Again g0+g1+g2≥n+2 gives J≥n.

This completes both projection-tight branches entirely using pair-consistency, without geometric additivity. For actual geometry it also implies V≥n. In particular a smallest scalar counterexample must have strict positive projection slack J−(g0+g1+g2−2)≥1, in addition to all previous minimality requirements.

## Exact controls

Run node check.js. It derives all genuine critical banks and double-sided counted triples, selects a central role having two universal outer loops, checks unique-bucket assignments and both outer endpoint inequalities, reconstructs the three chains in the two cases, tests their actual pairwise order and summed-length payment, and compares the exact count J to n. The controls include two small explicit actual stocks (a,y) with c=y−a,d=−y: the distinct-extremes case P=[[0,1],[3,3],[5,15],[7,19],[9,13]] with n=J=5; the coincident-extremes case P=[[0,2],[2,5],[4,9],[7,7]] with n=4,J=5. In both, all three roles have nonloops, so neither relies on the all-loop theorem. Both actual and abstract pair-consistent stocks are included, with 12 coincident cases actually leaving one root uncovered before the three extensions. Bounded controls supplement but do not prove the theorem.
