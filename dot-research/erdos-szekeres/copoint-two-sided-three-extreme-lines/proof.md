# Three full extreme lines and universal-loop budget

For every role r let I_r be its critical loop at the root of global maximum input in stage r, and O_r the critical loop at the root of global minimum output in stage r+1. These loops always exist. Indeed rank for the single maximum-input suffix or minimum-output prefix is one; because the ordinary arc endpoints are either equal or strictly ordinary comparable, no distinct output can follow a largest-input root and no distinct input precede a smallest-output root. Equivalently these are F-maximal loops. They are each unique in their specified endpoint coordinate. A role is called universal when I_r=O_r; this loop is active at all roots, and conversely any arc active at all roots must be this loop.

## 1. Extreme lines

Let the varying role be r, and set s=r+1, t=r+2 modulo three. Fix role s to I_s (at root p having maximum stage-s score), and role t to O_t (at root w having minimum stage-r score). If p≠w, strict stage genericity gives w_r<p_r and w_s<p_s, so w→p is ordinary role r; pair-consistency yields p_t<w_t. If p=w equality holds at the remaining stage. For any arbitrary genuine role-r arc e=(u,v), the triple has lower and upper coordinates, in cyclic stage order r,s,t,
    l=(w_r,v,p_t), h=(u,p_s,w_t).
These satisfy l≤h by minimum stage-r score, maximum stage-s score, and the just-proved remaining order. The root p dominates l (its r coordinate≥minimum, s coordinate maximum, t coordinate exactly p_t), and w is dominated by h (its r coordinate minimum, s coordinate≤maximum, t coordinate exactly w_t). Thus every such triple counts in J.

The exact line is
    L_r={ (e0,e1,e2): e_r arbitrary, e_(r+1)=I_(r+1), e_(r+2)=O_(r+2) }.
For example varying role2 fixes I0 and O1. This is a full line of size g_r, and the witnesses p,w may differ.

## 2. Intersection and slack budget

Two distinct extreme lines L_r,L_s have a fixed common third role, one imposing its I loop and the other its O loop. Hence they intersect iff that third role is universal, in which case the intersection consists of exactly one tuple. The intersection of all three is nonempty iff all three roles are universal, and is then one tuple. These facts include singleton-bank and n=1 cases (a singleton bank necessarily contains the same I=O loop).

With u the number of universal roles, inclusion-exclusion gives
    |L0∪L1∪L2| = g0+g1+g2−u+1_{u=3}.
Therefore J's projection slack satisfies
    sigma=|J|−(g0+g1+g2−2) ≥ 2−u+1_{u=3}.
In particular zero universal roles force sigma≥2. Exactly one universal role at sigma=1 forces the entire counted family to equal the union of these three lines, with no other boxes. This does not prove that such a stock has an all-loop role; it is a structural scope reduction.

## 3. Universal pair-star projection

There is an additional pair-projection assertion without any universal-role hypothesis. For adjacent roles 0,1 every role0 arc f=(u,v) occurs in a counted triple with role1 arc I1, and every role1 arc g=(C,D) occurs with role0 arc O0.

For the first assertion let x be the global maximum-c root (I1 loop). If a_x≤u, f is active at x (also v≤c_x), so take the remaining arc active at x to give a raw box. Otherwise a_x>u=a_p for input root p of f. Then p→x is ordinary role0 (c_p<c_x as well), so d_p>d_x. Take a role2 arc active at p, with input E≥d_p, output A≤a_p. The triple with f,I1 has lower (A,v,d_x) dominated by x and upper (u,c_x,E) dominating p; all three overlaps hold. The nontrivial remaining-stage inequality is d_x<d_p≤E.

For the second assertion put z at global minimum c (O0 loop). If D≤d_z the given role1 arc is active at z, and a raw triple is obtained. Otherwise its output root x has d_x=D>d_z and c_x>c_z; z→x is ordinary role1, hence a_x<a_z. Choose a role2 arc active at x, so its input E≥D and output A≤a_x. The triple with O0,g has lower (A,c_z,D) dominated by x and upper (a_z,C,E) dominating z. This proves the pair inclusion. Rotate roles cyclically. In particular each adjacent pair projection contains the full double star at these two extreme fixed loops.

All theorems use the pair-consistent order semantics, no sum of scores. Exact replay check.js constructs the genuine banks, finds the extreme loops, enumerates all J, verifies every extreme-line triple with its specified witnesses, the pair-star projections, the union cardinality and the slack inequalities, including a singleton stock. Finite controls are not used as proof.
