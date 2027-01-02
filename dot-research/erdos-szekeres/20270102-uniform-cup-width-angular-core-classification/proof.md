# Exact direction feasibility of genuine common cores at every uniform cup width

This completes the realization direction left open after the two- and three-edge results. Fix any integer a>=2 and any nonempty finite set D of orientation-preserving rotated planar observations. Require all actual x projections distinct in each view, ordinary cup edge maximum at most a in each view, and both endpoint full a-edge cup witnesses with a single lower chord in each view, equivalently a nonempty jointly a-anchor-free stock.

**Theorem.** Such a stock exists exactly when D has no antipodal pair and the number r of positive runs in the circular labeled order D versus -D is at most three. For a=2 a construction on six points was given previously; for a=3 one on twelve points was given previously. For every a>=4, a construction on 6a-3 points is given below. All are real finite geometric stocks with endpoint cups attaining the prescribed full budget in every view.

Necessity at arbitrary a is the earlier chord-only theorem multi-view-single-chord-direction-classification.md. We prove sufficiency for a>=4 by a common bounded-cup and bounded-cap microcluster construction. No additional slope-sign restriction is imposed across observations.

## 1. Six parent geometry and joining inequalities

Choose the actual CCW chord-admissible triangle A,B,C from the angular theorem. Use its cyclic barycentric interior parents P_A,P_B,P_C as in full-two-cup-core-direction-classification.md, with s>0 uniformly small for the finite views and t=s^3, s<1/10.

In each observation whose lower edge is A->B, strict parent x order is

    0=A, 1=P_A, 2=P_C, 3=C, 4=P_B, 5=B.

Every triple is strict, and the complete parent cup list is 012,013,014,023,345. For other lower edges, cyclically relabel the triangle. There is no four-point cup among parents.

Write P,Q,R for parents 1,2,4 and their eventual clusters in an A->B view. In the determinant-positive affine reference triangle (0,0),(2,0),(1,1) the respective radial line slopes (each parent connected to its associated corner) are

    r_P=t/(2s+t),  r_Q=(s+t)/(s-t),  r_R=-s/(s+2t).

The exact strict slope comparisons from the parent proof are:
* P->Q, P->C, P->R are strictly above r_P.
* P->Q strictly above r_Q; P->R strictly above r_R.
* Q->R strictly below r_Q and strictly above r_R.
* C->R strictly below r_R.

These are the same actual joining inequalities used in the three-cup construction; the non-obvious two comparisons have cross multiplication sign 2(s^2+st+t^2-t)>0. The comparisons hold as determinant signs in every designated observation once its x order of the six parents is as above.

## 2. A local microcluster with both bounded cup and bounded cap

Set m=a-1>=3. In a dimensionless local x/y plane define two groups of m labels each:

    U_i=(i,i^2),          i=1,...,m,
    V_i=(M+i,-H-i^2),     i=1,...,m,
    M=2m+1, H=(2m+1)(4m+10).

All U labels precede all V labels. U is a strict cup and V a strict cap. Their local slopes are in [3,2m-1] and [-(2m-1),-3], respectively. Every cross slope is less than -H/(3m), hence strictly below all slopes within either group: the denominator of a cross slope is at most M+m-1=3m and its numerator is less than -H. (The stated bound is generous.)

Consequently every mixed triple of the type U,U,V is cap, and every mixed triple U,V,V is cup. A mixed cup therefore uses at most one U and two V, and a mixed cap at most two U and one V. Each has at most three vertices, at most m. Pure-group cups/caps use at most m vertices as well. All local triples are strict. Thus this dimensionless microcluster has ordinary maximum cup and cap cardinalities each exactly m.

## 3. Place that microcluster at each inner parent

At each corner W with associated inner parent P_W set u=P_W-W and choose a transverse vector v with det(u,v)>0, cyclically chosen in the reference triangle if desired. Replace P_W by the 2m labels

    W+(1+e x)u+e^2 y v

over the above dimensionless (x,y) microcluster, with e>0 sufficiently small.

All points lie strictly interior to the original triangle for small e, and every cluster edge tends in direction to the associated radial line. Its local ordered triple orientations in forward cluster order are those of the dimensionless stock because the linear map on (x,y) has positive determinant e^3 det(u,v). In a designated A->B observation the cluster P has forward local order, while Q,R have reverse order, since their radial projections are negative (their associated corners are after their parents), and the transverse term is of smaller order than radial differences. The parent block order is maintained, uniformly for the finite observation set.

Each cluster in either projected order has ordinary cup maximum m: reversal swaps the dimensionless cup and cap maxima, which were both m. Every orientation involving three different parent blocks remains the exact parent sign for sufficiently small e. For two labels of a cluster and an outside parent different from its own corner, their normalized internal edge direction converges to the radial line and the other parent does not lie on that line (strict parent triples); hence such determinants remain nonzero. Triangles with the associated corner have leading determinant

    e^2[(y_j-y_i)+e(x_i y_j-x_j y_i)] det(u,v),

which is nonzero for sufficiently small e, because all dimensionless y values of the cluster are pairwise distinct. Within-cluster triples are already strict. This proves actual general position including all within-/cross-block cases.

The same formula shows that the corner W followed by its forward U group is a true cup of m+1=a vertices: the first radial turn is cup since two consecutive U heights strictly increase, followed by their ordinary cup turns. Similarly W followed by its forward V group is a true cap of a vertices, since V heights strictly decrease and that group is a cap.

All internal slope directions approach their original radial lines. Therefore the strict inequalities of section 1 ensure for sufficiently small e the following actual joining rules in every designated observation:
* after using P and entering Q or R, a cup cannot take a second label in the newly entered cluster, since the cross slope exceeds all its internal slopes;
* a cup joining Q to R cannot take two Q labels preceding the join, since every internal Q slope exceeds the cross slope, nor two R following it, since the cross slope exceeds every internal R slope.

All smallness conditions are finite over the stock and the observations and hold strictly in the limit where required, or by the explicit leading nonzero determinants. Choose one positive e meeting them all.

## 4. Exact global cup bound and endpoint witnesses

In an A->B observation any cup using several blocks has a subsequence choosing one label per block that is still a strict cup. By parent orientation stability, it uses at most three different blocks. If it uses exactly three, their parent indices must be one of 012,013,014,023,345.

Exhaust the possible cup sizes:
* One block: at most m labels.
* Two blocks with one corner: at most m+1. Two inner blocks P->Q/R: at most m P plus one later label (joining restriction); Q->R: at most one of each.
* Parent triples 012 or 014: A singleton, at most m P, at most one Q/R, total m+2. Parent triple 013: two corner singletons and at most m P, same total.
* Parent triples 023 or 345: two corner singletons and at most m Q/R, total m+2.

Thus every cup has at most m+2=a+1 vertices, no (a+2)-point cup.

A genuine starting cup on a+1 vertices is A followed by the entire U subcluster of P_A in forward order (this is a cup on a vertices by the radial comparison), followed by any Q representative. The last turn is cup because every P internal slope is near r_P and P->Q is strictly above r_P.

A genuine ending cup on a+1 vertices is C followed by the entire V subcluster of P_B in reverse order and then B. The latter sequence is the reversal of the genuine cap consisting of B then its forward V group, and thus is itself cup on a vertices in this observation's order. Its prepending turn from C is cup because C->R is strictly below all local R slopes. Hence both endpoint witnesses attain the full ordinary a-edge cup budget.

Other designated observations use the same cyclic argument. The global hull is still the original triangle and each direction retains its single lower chord with all other points strictly above it. Consequently no point is removable by the a-anchor rule in any view. The stock is jointly anchor-free in every observation, with three hull vertices plus three microclusters of 2(a-1) points, namely 6a-3 labels.

## Scope

Together with the established a=2 and a=3 constructions this proves the exact angular criterion for every **uniform** width a>=2, including full endpoint witnesses rather than merely lower-hull geometry. The size formulas are constructive upper bounds for existence, not optimal joint certificate sizes. Observations with differing widths and additional signed negative-only cup conditions remain separate questions. No abstract orientation pattern or computational search has been used.
