# Arbitrarily large critical path hitting cost in genuine planar stocks

**Scope.** This is a negative theorem about a proposed induction for the ordinary geometric Erdős–Szekeres path-dual inequality. It does not refute equal-weight stretching, the coefficientwise stretch conjecture, or the Erdős–Szekeres conjecture.

## 1. Setup and theorem

For a planar general-position stock with distinct horizontal projections, index points in increasing x-order. Cup/cap lengths below count steps (number of points minus one). Let u_i be the longest incoming cup at i and v_i the longest outgoing cap at i. For i<j let U_ij,C_ij be the respective longest cup and cap with endpoints i,j and H_ij=U_ij+C_ij. For every nonempty increasing index sequence J write

    L(J)=u_first + sum_(i,j consecutive in J)(H_ij-1) + v_last.
    L(empty)=0.
    D_P(t)=max_J (L(J)-sum_(i∈J)t_i).

The exact path dynamic program uses E_i=max(u_i,max_(h<i)(E_h-t_h+H_hi-1)) and Q_i=max(v_i,max_(i<j)(H_ij-1-t_j+Q_j)). Then D=max(0,max_i(E_i-t_i+v_i)). A vertex belongs to a maximum-score nonempty path exactly when E_i-t_i+Q_i=D. An edge can lie on such a path exactly when both endpoint vertices are critical and E_j=E_i-t_i+H_ij-1. Source and sink edges use the analogous baseline equalities. These assertions follow by concatenating maximizing prefix and suffix; their indices lie on opposite sides of the vertex/edge and never overlap except the joining endpoint, whose cost is deducted once.

A critical cut is a subset of old points meeting every maximum-score path, with cost sum_(i in cut)2^(-t_i). When D>0, cutting all maximal paths can reduce the optimum by at least one if cut vertices are forbidden. A possible induction towards sum_i2^(-t_i)≤D+1 was to hope every such critical DAG admits a cut of cost ≤1, or equivalently to seek a small uniform-probability analogue after cloning. The following shows this can fail by arbitrarily large factors for genuine planar stocks with heterogeneous integer costs.

**Theorem.** For every integer m≥2 there is a genuine general-position plane point stock P with integer t_i≥0 and D=5(m+1), such that its only maximum-score paths are m singleton vertices with t=0. Consequently every critical cut costs at least m, and a cut of cost m is attained. The point count is n=m(5m+6). The mass of the entire stock is m+(n-m)2^(-4n-1), strictly less than D+1. The theorem falsifies an unrestricted critical-cut lemma, not the conjectured mass inequality.

## 2. Physical local banks

For i=1,...,m let A_i=5i, B_i=5(m+1-i). Its local stock has the marked root at (0,0), left points

    (x,x²), x=-A_i,...,-1,

and right points

    (x,Cx-x²), x=1,...,B_i.

Choose the same sufficiently large C, for example C=4(5m+1)^2+100. The left branch together with the mark is a strict cup, the mark together with the right branch a strict cap. Two left points and a right point form a strict cup: all left slopes are nonpositive while every left-to-right chord has positive slope. One strictly left point x<0 and two right points p<q form a strict cup as well. Indeed its first slope is less than C-p-q, the right chord slope, exactly when

    Cx - x² + pq - x(p+q) < 0.

Since |x|≥1, p,q≤5m, division by |x| makes the positive part at most pq+2(5m), less than C. If the left point is the mark and the other two are right points, they form a strict cap. All local triples are covered by these cases or lie on a strict parabola, so none is collinear. The marked incoming cup and outgoing cap lengths are exactly A_i,B_i respectively, because there are exactly that many points on the pertinent side. A local cup uses at most two points in the right branch, hence has at most A_i+2 steps; a local cap uses at most two strictly left points and has at most B_i+2 steps. More specifically, a cup starting at the mark has at most one step, and a cap ending at the mark at most one step.

## 3. Assembling global general position

Choose a sufficiently large common shear L_0 (e.g. 2C) so all slopes within a local stock become negative under (x,y)→(x,y-L_0 x). Place sheared local stock i at (G i,G i²) for a sufficiently large positive G. Its exact integer point list is

    (G i+x, G i²+y-L_0 x)

for the local coordinates just specified. Increasing G makes the cross-cluster slopes converge to the center slopes i+j>0; therefore all cross-cluster slopes are positive and exceed every local slope. Horizontal order lists entire clusters consecutively. A triple using two points of one cluster and one of another is noncollinear because its two relevant slopes (a local slope and cross slope, or the corresponding pair from the shared endpoint) are unequal. A triple using three distinct clusters is a strict cup for large G because its slopes converge to the strictly increasing center slopes. Triples in one cluster retain their local orientations by affine shear and translation. Thus the real planar stock is GP, with all n points distinct. The native replay uses G=100[L_0(5m+1)+C(5m+1)+1] and directly checks every triple for each tested m; the argument only requires sufficiently large integer G.

Write p_i for the marked root of cluster i.

## 4. Exact marked ranks and cross bounds

A cup can have local consecutive edges only before its first cross-cluster edge, because every later local slope is smaller than it. Thus if a cup starts in cluster h<i and ends at p_i, all local steps are in its initial cluster, at most A_h+2, and there are at most i-h cross-cluster steps. Its length is at most

    A_h+2+(i-h) = A_i+2-4(i-h) < A_i.

If it starts in cluster i, the maximum is A_i exactly. Hence global u_(p_i)=A_i. Reversing the cap argument, a cap starts with its cross-cluster portion, then may use local steps only in its final cluster. A cap from p_i ending in cluster h>i has length at most B_h+2+(h-i)<B_i, so global v_(p_i)=B_i.

For marked roots p_i<p_j, the cup begins with at most one local step in cluster i and then uses at most j-i cross steps. The cap ends with at most one local step in cluster j and has at most j-i cross steps. Thus

    H_(p_i,p_j)-1 ≤ 2(j-i)+1 ≤ 3(j-i).

No assumption about attainability of the upper estimate is needed.

## 5. Costs and only singleton critical paths

Give marked roots cost zero and every other point cost 4n+1. For any increasing sequence J, u_first and v_last are at most n-1. For any consecutive selected indices a<b, H_ab≤2(b-a), since each individual chain is contained in those b-a+1 points. Hence L(J)≤4(n-1), so a path containing any unmarked point has negative score. An empty path has score zero. A marked singleton p_i has score A_i+B_i=5(m+1)=D>0. A marked path with at least two distinct roots p_i,...,p_j has score at most

    A_i + 3(j-i) + B_j
       = 5(m+1)-2(j-i) < D.

Therefore the exact maximal family comprises the m singletons, all costs zero. Every critical cut must contain each of those roots, with total mass m. The mass of the stock is m+(n-m)2^(-4n-1)<m+1<D+1. Its n=m(5m+6) follows from 1+A_i+B_i=1+5(m+1) points per cluster.

In particular, this example does not show that a stock violating the proposed mass bound lacks a cost-≤1 cut. It leaves open the logically weaker induction in which a cut is guaranteed only for a hypothetical violation or an extremal table. It also does not answer whether a uniform integer-cost critical DAG has some different useful cut bound. Such distinctions matter: the pathology isolates high-scoring marked singleton roots using very costly nonmarked points.

## 6. Native controls and reproducibility

The exact integer replay constructs m=2,3,4,5,6 (n=32,63,104,155,216), checks all pair order, relative slope class, and triple noncollinearity with BigInt cross products, computes all endpoint ranks by exact sorted-slope scan, computes marked incoming/outgoing ranks independently by direct triple-orientation cup/cap DP, and computes forward and backward critical path DPs. The exact critical sets agree with the marked indices, number of critical edges is zero, all singleton endpoints are tight, D=15,20,25,30,35 respectively, and cut masses are m. The native controls are finite examples of the independently proved unbounded family.

