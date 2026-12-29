# B2 native high-girth planted existence: the repaired stock retains a robust distance–defect profile

This strengthens B2-planted-unique-high-girth. All statements concern a specified legal X and the residual of specified sets in the original incidence model; this is a finite combinatorial existence theorem and local identity, not an algorithm to find or recover X.

**Theorem.** In the connected simple high-Berge-girth stock constructed in the dispersed same-color switch proof, for sufficiently large N divisible by three, one may retain all of the following properties simultaneously:

- Berge girth at least floor(log_2 N/100);
- a specified legal X of size N/3;
- for every equal-size Z, with s=|Z minus X|, the final parity residual satisfies D_final(Z) >= s/80000;
- more generally for every allowed weight |Y|<=N/3, D_final(Y) >= |X triangle Y|/640000.

In particular the specified X is the only legal cover. The order-one fractions are conservative; the statement strengthens the previous existence theorem from uniqueness to a uniform nonzero relative distance penalty. It does not assert this inequality for arbitrary inputs.

## 1. Exact changed-component identity without a balance assumption

For any supplied set Y (not necessarily equal size to X), let R=X minus Y, S=Y minus X. The changed incidence support retains the variables of R union S and every row touching at least one changed variable, with only the incidences to changed variables. Each row touching changed variables belongs wholly to exactly one connected component of this support. In one component let x=number of removed variables R, y=number of added variables S, v=x+y, and beta=its graph cycle rank.

Every affected row is of one of five types:

| type | changed labels in the row | residual contribution |
|---|---|---:|
| A | one removed X only | 1 |
| E | one removed X and one added U | 0 |
| B | one removed X and two added U | 1 |
| C | one added U only | 1 |
| F | two added U only | 0 |

Use the same letters for their row counts. The residual is D_i=A+B+C. Degree-three counting within the component gives

    3x=A+B+E,
    3y=2B+C+2F+E,
    A=B+C+2F-3(y-x).

Its row count is q_i=A+B+C+E+F=3x+C+F and its incidence edge count is 3v. Connectedness gives beta=3v-(v+q_i)+1=2y-x-C-F+1. Hence the **exact identity**

    D_i = v+2-2 beta+2B.                               (1)

No balance x=y is required. For a tree component beta=0, so D_i>=v+2. If the inventory has Berge girth at least b, every component with v<b must be a tree: any incidence cycle uses distinct variable vertices and has Berge length at most v. The residuals add over components, because every unchanged row continues to meet the specified X once and every changed row is handled entirely in its support component.

This refines the earlier equal-weight trade-distance cycle-rank formula to possibly unbalanced connected pieces. It is important in the next argument because dropping entire connected support components need not preserve the global weight.

## 2. The original planted estimate and dispersed repair

Use the already proved B2-planted-unique-high-girth construction. The initial planted configuration has the specified legal X and, for every equal-size Z!=X,

    D_initial(Z)>delta |Z minus X|,   delta=1/10000.    (2)

The same-color switches keep X legal and yield the connected simple inventory with Berge girth at least b=floor(log_2 N/100), and the distinct switch endpoint groups remain at graph distance greater than r=4b. Their exact localized defect statement applies to any supplied set Y, regardless of its weight:

    |D_final(Y)-D_initial(Y)| <= 2 q_Y,                (3)

where q_Y counts only switch groups containing at least one variable in X triangle Y. A group with no changed variable swaps two values of identical membership in Y (both variable colors are the same), hence contributes zero change. Every remaining group can affect at most two row residual bits.

## 3. Robust penalty after the repair: first for equal weight

Fix Z with |Z|=|X|, let s=|Z minus X|, v=2s, and decompose its changed support in the **final** inventory. Call a component small if its changed variable count is less than b and large otherwise. Let v_0 be the sum of the small counts, v_1=v-v_0 the large counts. Write D_0,D_1 for their final residual contributions. By (1), D_0>=v_0.

Consider the set Y_1 obtained from X by making just the changes in the large components, keeping all small components unchanged. Then D_final(Y_1)=D_1. If its removed and added counts are x_1,y_1, the imbalance w=|x_1-y_1| is at most v_0 because the original changes were balanced.

Let q_1 count switch groups touched by the large-component changed variables. For a large component with v_i changed variables, the connected support has at most 4 v_i vertices (at most 3 v_i affected rows). If it touches q_i>=2 different switch groups, choose one changed variable in the component from each such group. Their pairwise distances in the support are greater than r, because this already holds in the full final graph. Their support balls of radius floor(r/2) are disjoint, and each contains at least floor(r/2)+1 vertices along a path to another chosen representative. Thus q_i<=4 v_i/(floor(r/2)+1)<=8v_i/r. If there is only one group it adds at most one. Summing (and overcounting any group that touches two components only helps the upper bound),

    q_1 <= 8 v_1/r + (#large components)
        <= 8 v_1/r + v_1/b = 3 v_1/b.                 (4)

Undo w changes of the majority type within the large-component changes to obtain an equal-weight set Y_b relative to X. The number of removed/added variables of Y_b is min(x_1,y_1)=(v_1-w)/2 each. Each undone variable can change at most three row residual bits. Combining (2) and (3),

    D_1 >= delta (v_1-w)/2 - 3w - 2 q_1              (5)

whenever min(x_1,y_1)>0 (if zero, the non-strict inequality still follows with zero first term). This is only a comparison of the three specified sets; it does not invoke any discovery task.

If v_0>=delta v/16, the small tree-like components already give D_final>=delta v/16. Otherwise w<=v_0<delta v/16, v_1-w>=v-2v_0, and (5) yields

    D_1 >= delta v/2 -(delta+3)v_0 - 2 q_1.

For sufficiently large N, b>=48/delta, so (4) implies 2q_1<=delta v/8. Hence

    D_1 >= delta v (3-delta)/16 >= delta v/16.

In both cases D_final(Z)>=delta v/16=delta s/8=s/80000. This includes s=0 trivially. The required b threshold is large but absolute and the theorem is asymptotic.

## 4. All allowed weights

Now let |Y|<=m. Write x=|X minus Y|, y=|Y minus X| and w=x-y>=0. Degree balance gives n_0-n_2-2n_3=N-3|Y|=3w, hence D_final(Y)=n_0+n_2>=3w.

Undo w removed labels of X to make the weight equal to m, leaving y removed and y added. The equal-weight theorem applied to this specified balanced set gives D_final(Y)>=c y-3w with c=delta/8, because the w variable restorations affect at most 3w rows. Together with the preceding D_final(Y)>=3w this implies D_final(Y)>=c y/2 as well. Averaging these two separate lower bounds,

    D_final(Y) >= c y/4 + 3w/2
               >= (c/8)(2y+w)
                = |X triangle Y|/640000.

This proves the second relative penalty and uniqueness.

## 5. Independent controls

The companion JS replay reconstructs the literal m=2000/N=6000 colored matching and six switch groups from the previous named proof. It then checks 414 predetermined sets, both balanced and unbalanced, with true residual counts before/after and exact support-component union/edge/vertex counts in the repaired incidence graph. These yield 50,221 component checks of (1), 47,305 unbalanced component checks, 50,219 forest checks and two cyclic components, with 1,809 actual B-type rows. Two components exercise the group-ball packing bound with several groups. The localized initial/final residual accounting is checked for every set; 112 touch at least one repair group, maximal number touched 5 and maximal residual change 4. For allowed-size sets the independent degree-deficit lower bound D>=3w is verified too.

These finite named-set controls verify the exact identities and packing mechanism; they do not empirically substitute for the asymptotic probability/existence proof or claim the final small fixture itself meets the asymptotic penalty uniformly.
