# Fixed-parent all-clone homogenization fails, even with the original extra cap

The preceding integrated ETV argument treats every parent as negatively cloned. It is tempting to replace a mixture of singleton parents and negative clones by an all-clone assignment on the **same parent stock**, preserving or increasing total count. This statement is false. Below is an unbounded actual low-join counterfamily, both without and with the original whole-Xcap constraint. It does not refute the more flexible compression that may delete some parents, nor the sector count bound.

## 1. Exact fixed-parent flag optimization

Let a positive GP parent stock have pure maximal cup/cap lengths A≤a−1,B≤b−1. Set K≥a+b. Every parent is eligible for cloning: the earlier exact physical formulas show that adding one negative start to a positive cup and one negative edge to a rotated cup respects a,b.

For each label j after the first, let

    h_j=max_{i<j} H_ij,  H_ij=U_ij+C_ij,
    M_j={i<j:H_ij=h_j},

where U,C are fixed parent endpoint cup/cap lengths; set h_first=0. In the no-Xcap model the maximum multiplicity on that fixed parent stock when every parent is cloned is m_j=K−h_j. For first this is the size-K leaf. For any chosen singleton set S, an actually cloned j has maximal m_j exactly one larger than this baseline if and only if M_j⊆S; otherwise its maximum is unchanged. Indeed the exact crossing constraint is e_j≤K−max_{i<j}(H_ij+1[i∉S]), and all H are integers. These one-coordinate maxima are jointly attainable: a flag affects incoming bounds of later labels, but not through its magnitude, while the physical negative-clone formula is exact. Neither the actual Xcup nor the rotated cup imposes additional restrictions with these pure rank slacks. All maximal clone multiplicities remain ≥2.

Making a parent i singleton costs K−h_i−1 relative to its all-clone multiplicity. Thus the exact fixed-stock improvement is the number of retained clone labels j≠first with M_j⊆S, minus the sum of those costs. This is an actual flag optimization, not an assumed coupling of independent geometric constraints.

## 2. Infinite low-only parent family

For integers p≥2,q≥1, construct a low root join of two positive child stocks:
- L is a q-point strict cap, all slopes positive, ordered left to right. Its first parent is the unique source of its maximum outgoing cap rank q−1.
- R is the full ordinary low Pascal parent tree of pure cup budget p−1 and cap budget q, size C(p+q−1,p−1).

These are actual rational GP stocks by the earlier low join construction. A strict positive cap may for example use (t,(2q+1)t−t²), t=0,...,q−1, whose consecutive slopes strictly decrease and are positive. At the root all cross slopes are positive and strictly below the internal slopes of both children.

The pure whole parent ranks are A=p,B=q. Write a=p+1,b=q+1,K=p+q+2. Its number of parents is

    n=q+C(p+q−1,p−1).

The first parent is the unique maximum convex predecessor of EVERY later parent. Within L this is immediate: for its j-th zero-based parent j>0, the fixed endpoint cap has j edges from the first and the cup has one, and any later source gives smaller value. For a right parent with path r_R R letters in the full Pascal right tree, a cross-parent pair from the i-th zero-based L point has fixed cup length 1+r_R and cap length q−i. Thus the first source gives q+1+r_R, strictly above each other left source. The right-only maximum is at most q+r_R by the exact full low Pascal h formula in the integrated ETV proof (and zero for its first point). Hence the first source is unique globally.

Consequently making only the first parent singleton grants every other parent one additional clone in the no-Xcap model, at cost K−1. The net count increase over the maximum all-clone assignment on the identical parent geometry is

    n−K = C(p+q−1,p−1)−p−2.                            (1)

It is positive already p=3,q=2: n=8, a=4,b=3,K=7. The actual h list is [0,2,3,4,5,4,5,5]. Maximum all-clone count=28, and the first-singleton assignment has29. Both are below the sector target C(7,4)=35; they refute only the proposed parent-preserving normalization. Along p=q→∞ the increase in (1) is exponential.

## 3. The counterfamily survives whole ordinary Xcap≤b+1

Now impose the original extra cap. By the exact negative-clone model, for any flag assignment the individual excess e_j must additionally satisfy

    e_j ≤ b+1−max_{i<j} C_ij,

with the first local bound e_first≤b+1. These constraints are independent in e_j and are also sufficient for the whole cap. Consequently the maximum all-clone assignment takes the smaller of this cap bound and the convex bound in Section 1, plus its analogous local first bound.

For the first label, its excess is q+2 because b+1=q+2≤K−1. For L labels with j>0, the maximum prior parent cap length is j, so the cap allows q+2−j; their all-clone convex excess is p+q−j, at least that value for p≥2. They cannot increase when the first flag is removed.

For every right label the maximum prior parent cap equals q. The first cross achieves q; internal right caps cannot exceed q, and other left starts give smaller cap. Thus e_j≤2 from the original cap. Its all-clone convex excess is p−r_R, so its exact e_j=min(2,p−r_R). Removing the first flag increases the convex excess by one, and hence increases this minimum by one precisely for r_R=p−1, the terminal R-boundary leaves of the right Pascal tree. Their count is

    sum_{l=0}^{q−1} C(p−2+l,p−2)=C(p+q−2,p−1).

The first singleton costs q+2. Therefore the exact improvement under the original extra cap is

    C(p+q−2,p−1)−q−2.                                 (2)

At p=q=3 it is positive (6−5=1) on a 13-parent actual geometry. It grows unboundedly along the balanced family. Every other cloned parent still has e≥1; all pairwise convex, ordinary cap, Xcup, and rotated cup inequalities are satisfied by the exact physical construction. This establishes a negative theorem directly inside the original d1 extra-Xcap class, not merely the weaker model.

The statement proved is that forcing every retained parent to be cloned without allowing any deletion can strictly decrease the optimal number of final points on the same parent geometry. This does not rule out a theorem allowing deletion of parents, reordering, or changing the positive parent geometry, and it does not claim any failure of the binomial extremal bound. The native controls check the exact aggregate laws for arbitrary finite ranges and independently realize/recompute all actual fixed-endpoint ranks for small members of both counterfamilies.
