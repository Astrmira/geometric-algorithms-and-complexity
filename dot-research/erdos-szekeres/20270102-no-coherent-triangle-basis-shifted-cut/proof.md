# No coherent rainbow is the triangle-basis avoidance class: exact shifted-cut reduction and finite obstruction

## 1. Scopes and external theorem

A stage-rank stock is three injective coordinate orders on n labels, with no pair ordered increasingly in all three coordinates. For real score triples (a,c,d) with a+c+d=0 the latter condition is automatic. Normalize a in increasing order and write the other two permutations as sigma=c, tau=d. A pair is ordinary role r if its r and r+1 coordinates move in the same direction (indices mod 3); every pair has exactly one such role. A *coherent rainbow* is a directed three-cycle whose consecutive outgoing roles are 0,1,2 up to cyclic rotation. Checking its three ordered labels shows this is precisely the pattern (312,231) in (sigma,tau). Opposite chirality (231,312) is allowed.

Consequently the abstract no-coherent rank stocks are exactly Av_n((12,12),(312,231)); the actual real score-plane members form a subset, not necessarily the whole abstract class.

This is precisely the domain in Juliette Schabanel, *3D permutations and triangle solitaire*, FPSAC 2025, SLC Proceedings paper 42, https://www.mat.univie.ac.at/~slc/wpapers/FPSAC2025/42.pdf. Her definitions 2.3 and 2.4 describe the triangular filling rule and bases, §3.2 defines the inversion map Γ, and Lemmas 3.10–3.11 give its compatibility with shifted cuts and a nontrivial such cut for every member of the avoidance class of size at least 2. Proposition 3.8 and the main bijection identify the same class with triangle bases. These are cited results; the critical-arc quantity below is separate.

## 2. Exact identification in cyclic coordinates

Let X_r(p) count roots q having p_r<q_r and p_(r+1)>q_(r+1). For each pair p,q, their coordinate differences have both signs. The circular sign word has exactly one descent from + to − (for the comparison q−p). Thus each q!=p contributes exactly once to X_0(p)+X_1(p)+X_2(p), which equals n−1. Schabanel's first inverse count r_sigma(i) is X_0(p), her second l_tau(i) is X_2(p); the unshown triangular coordinate is X_1(p). In particular Γ is exactly the three cyclic F-order outgoing-degree counts on the plane X_0+X_1+X_2=n−1.

For the binary XOR rule, the triangle basis points correspond to a basis of the n-dimensional space of homogeneous degree n−1 polynomials in X,Y,Z over GF(2), modulo X+Y+Z. The vector at (x,y,z) is X^x Y^y Z^z. Each elementary triangle-filling relation is obtained by multiplying X+Y+Z by a monomial of degree n−2. The boundary n monomials in two variables span and are independent; filling reaches the whole triangular domain, hence the n original vectors span and are a basis. This identifies the independent-information space; it does not yet relate its dimension to critical arcs.

## 3. Explicit shifted-cut operation

After a cyclic coordinate rotation, take normalized stocks A of k labels and B of m labels. Choose an integer h from 0 through k, the number of A roots below the insertion interval in the third coordinate d. Form
  A: (a,c,d) -> (a,c+m,d+m*1[d>=h]),
  B: (a,c,d) -> (a+k,c,d+h).
Their union is denoted Shift(A,B;h). Thus every a_A<a_B, every c_A>c_B, and B's complete d interval lies in one gap between consecutive A d ranks. The first two coordinates of A occupy complementary outer blocks, and B is a common interval in all three orders. This is not a disjoint-third-range inflation: the d rank range of A may straddle all B. The paper's vertical shift parameter is k−h (number of A roots above B), so in (X_0,X_2) coordinates A translates by (m,0) while B translates by (0,k−h). Cyclic rotation permutes X_0,X_1,X_2, giving exactly the horizontal and diagonal shifted sums in Definition 3.7/Fig. 10 (PDF page 7). The external Lemma 3.11 therefore says every nontrivial no-coherent rank stock has such a decomposition after a cyclic rotation. Each component is hereditary in the avoidance class.

Conversely no unanimous pair is created because the a,c orders disagree across blocks. A coherent pattern on two A roots and one B root is impossible because B has lowest c, whereas in pattern (312,231) the last a index has middle c. On one A root and two B roots, A is first in a and highest c, but its third rank must lie between the two B values; the gap excludes this. Thus joining two no-coherent children preserves no-coherence. Cyclic rotation preserves chirality. This describes **all** abstract members recursively, not only physically realizable ones.

## 4. Critical arcs and false additive merge

For role r define H_r(u,v) as the longest ordinary r chain of points with coordinate r>=u and coordinate r+1<=v. Its positive unit mixed differences form the critical arc set E_r. A triple of arcs f_r=(u_r,v_r) is overlapping if v_(r−1)<=u_r in each role. Write K(P) for the number of overlapping triples. Previous independently proved coherent defect ledger gives K=J=V for actual no-coherent stocks; abstractly all overlap triples have both endpoint-root witnesses, so K=J is purely ordinal. This packet does not infer K>=n from the triangle-basis identity.

Exact shifted-merge superadditivity K(Shift(A,B))>=K(A)+K(B) fails even in the no-coherent class and even with actual no-three-collinear points. Physical score triples:
  P=((0,3,−3),(1,10,−11),(2,−2,0),(3,4,−7)).
All four planar triple determinants, in label order, are −19,−20,17,18. In the cyclic role-1 rotation, B is the singleton original label 1, and A the other 3 roots, with h=1 in the insertion rule. The order-rank stock is ((0,1,2),(1,3,0),(2,0,3),(3,2,1)), avoids both patterns, and the exact critical counts are K(A)=4, K(B)=1, K(P)=4. This also refutes K(P)>=K(A)+|B|. It does not contradict K(P)>=|P| or give an Erdős–Szekeres counterexample.

## 5. One-sided shift inequality, an OPEN candidate

The candidate
  K(Shift(A,B;h)) >= |A| + K(B)
for all no-coherent rank stocks A,B and every permitted gap/cyclic direction, combined with the cited decomposition, would prove K>=n throughout the no-coherent class by induction. It is **not proved here**. It is materially different from the refuted reverse inequality. The independent exact finite control exhausts every recursive decomposition of the full avoidance class through n=7, checking every direction, split, gap, ordered child pair and actual K count. No one-sided violation occurs, while thousands of opposite/additive violations do occur. Exact cardinalities match the published triangle-basis sequence. The recurrence enumerates all states by the cited lemma; the finite check does not substitute for a general proof. The native checker uses integer rank tables, independent Fenwick LIS on each rectangle prefix, unit mixed differences and literal triple overlap inequalities.

A proof of the displayed open inequality or a new rank-preserving triangle-filling transfer is needed for the infinite case. Γ preserves outgoing-degree counts and shifted decomposition, not ordinary chain lengths or arc triples by its definition. No assertion of unchanged critical banks under triangle filling is made.
