# Stronger negative control: all pairwise common-height alternatives pass, but two disjoint multi-query stresses prohibit a full table

On the rational 21-site stock in proof.md, the 49 cyclic Latin request sets have the following simultaneous properties.

1. Every pair of requests can be realized with arbitrary common heights and arbitrary affine query scores (where the heights can be chosen separately for that pair). For disjoint requests this follows from the 735 explicit strictly affine separating planes verified in check.py. If two requests share a label, their symmetric differences each have two labels; the four physical points are affinely independent, so their two closed segments have disjoint convex hulls and admit a strict affine separator. The exact checker below verifies affine independence in all 441 shared-label request pairs. Distinct Latin requests never share more than one label.

To see pairwise sufficiency, choose scores f_i=L,f_j=0 with L a strict affine separator positive on S_i−S_j and negative on S_j−S_i. At a site in just one request, choose the common height strictly between the two scores; at shared positives choose a height below both; at common outsiders choose one above both. Every strict membership inequality is then satisfied.

2. Despite this complete pairwise feasibility, the whole 49-query collection on this same stock cannot realize more than 47 requests, even allowing arbitrary real heights h_u and arbitrary query affine functions f_i. Two disjoint query cores have explicit exact strictly positive balancing stresses:
   - request indices {0,11,27}, i.e. (0,0),(1,4),(3,6), 16 rational multipliers. These three requested point triples are pairwise label-disjoint and their physical triangles pairwise strictly separated.
   - indices {5,8,19,45}, i.e. (0,5),(1,1),(2,5),(6,3), 22 rational multipliers.
Each core is independently inconsistent; because their query indices are disjoint, at least one distinct requested row must be omitted from each. This proves the bound 47 for arbitrary common heights on this specified stock, not a global upper bound on free point placements. We do not assert its exact maximum common-height count.

For the certificate let s_{iu}=+1 if u belongs to requested row i, else −1, and suppose the chosen rows satisfy s_{iu}(f_i(P_u)-h_u)>0. The printed positive rational multipliers w_{iu} each sum to one over their core, and satisfy exactly:
\[
  \sum_i s_{iu}w_{iu}=0\quad\text{for all }u,\qquad
  \sum_u s_{iu}w_{iu}(P_u,1)=0\quad\text{for all core }i.
\]
Therefore their weighted sum of the alleged strict margins is zero, contradiction. The raw integral coordinates P_u rather than P_u/D are interchangeable here because the scale is common. The independent standard-library checker verifies every signed balance with exact fractions.

This is an explicit stronger control on the full-49 search: physical pairwise plane separability can not only be satisfied simultaneously, it can be satisfied while higher-order common-height feasibility fails for even three physically disjoint request triangles. The example is not another ordinary-ball lower bound or a proof that 49 is impossible in all layouts.
