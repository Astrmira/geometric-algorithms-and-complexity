# C4: sharp transposed-grid depth even with arbitrary vertical shifts of the row centers

## 1. Statement: remove the common tangent, retaining only row-wise shape/height equality

In the transposed both-even grid of depth d (as in monograph 05-tangent.tex), put N=2^d, label each even column-block × even row-block at every dyadic level by a distinct planar site, and require the query at each cell to contain exactly its prescribed labels.

Allow the queries to be

    E_{s,t}: center (x_{s,t}, y_t), semiaxes (a_t,b_t),

with **arbitrary unrelated y_t per row** and arbitrary horizontal centers x_{s,t} for every cell. There is no bottom-tangent condition, no common vertical center, no imposed relative order of rows or columns, and no Cartesian horizontal condition. Shape and the y center coordinate are common to the cells of each row; this last condition has not been removed.

Let d_row be the largest realizable depth in this stronger model. Then both sharp drawing-depth characterizations in 05-tangent survive:

1. If a_t=2^{f(B_t)}, b_t=2^{B_t} for B_t in an interval I, f concave with all secants in [−1,1/2), and T=sup{|J|:J⊂I, osc_J f≤1}, then

       1+d_row ≍ 1+log(1+T).

   In particular a=b^κ with fixed κ∈[−1,1/2), κ≠0 has bounded depth O(1+log(1/|κ|)). This is the inner-affine shape-law consequence after the original axis swap.

2. If B_t come from any set S and each row has any allowed horizontal semiaxis in [1,2] from its nonempty menu, then

       h(S) ≤ d_row,   1+d_row ≍ 1+h(S),

   where h(S) is the separated ordered binary-tree height of the original tangent-tree theorem.

The lower directions already follow from the Cartesian common-bottom-tangent construction. We prove the stronger upper by finding a hidden approximate common tangent, whose absolute squared-chord error is controlled by the original finest-column sites. After a profile restriction, every wide enough block has a much larger gap than that error. The previous row-varying-horizontal-center proof can then be reused with its same numerical charge constants.

This is still a restricted drawing theorem. In particular arbitrary per-cell vertical centers or per-cell semiaxes, and general non-grid constructions, are not covered. The original unrestricted primal strong-net order for |λ|<3, |λ|≠1 remains open. We do not turn the drawing obstruction into a statement about all possible net lower bounds.

## 2. Finest anchors force an absolute approximate-common-tangent bound

Keep the original finest even-column labels of the full drawing (level d). We call these the anchors. There are m=N/2. A finest label s has some actual site (X_s,Y_s), and its incidence in row t is the interval of permissible horizontal-center coordinates

    I_{s,t}: center X_s, radius
      L_t(Y_s)=a_t sqrt(1−((Y_s−y_t)/b_t)²)

if nonempty (with the specified open or closed convention). Every such interval has a private point x_{s,t}: the designated cell in that column belongs to this finest label and none of the other finest labels. Although y_t is arbitrary, it is the same for every cell of the row, so these are the actual interval incidences.

Apply the private-interval lemma of the preceding row-varying proof §2. The X_s are distinct. In their increasing order X_1<...<X_m, the private coordinates are strictly ordered identically in every row, and

    X_{i−1}<x_{i,t}<X_{i+1},    x_{i−1,t}<X_i<x_{i+1,t}       (9)

for every applicable interior index. This follows from no containment of any two private intervals, and holds also for closed singleton intervals.

For m≥5 define a positive absolute length

    g=min_{3≤i≤m−2}(X_{i+2}−X_{i−2}).

Choose i attaining it and let Y_* be that anchor's site height. At every row, x_{i−1,t},x_{i+1,t} lie outside the interval of anchor i, on opposite sides of its private coordinate. Therefore

    2 L_t(Y_*)≤x_{i+1,t}−x_{i−1,t}
                < X_{i+2}−X_{i−2}=g.                       (10)

The strict second inequality is by (9). The height Y_* belongs to every row's vertical band since its finest anchor is accepted in that row. Select that row's nearer vertical tangent (top or bottom). If its normalized vertical distance from Y_* is e_t, then 0≤e_t≤1 and

    e_t a_t²≤e_t(2−e_t)a_t²=L_t(Y_*)²≤g²/4.              (11)

Every row obeys this bound, independent of the actual sizes of its axes. It is stronger than merely asserting that normalized offsets are small: it places a single absolute bound on the squared-chord error for *all* rows, including those of greatest eccentricity.

At least N/2 rows have the same nearer tangent side (resolve a tie arbitrarily). Restrict to these rows by the monograph's synchronized split-profile lemma. A subset of at least 2^(d−1) row words yields an inherited depth D≥d/16 for all sufficiently large d, since a profile length ≤d/16 would have at most sum_{i≤d/16}binom(d,i)≤(16e)^(d/16)<2^(d−1) leaves. The resulting restriction keeps the appropriate cell queries and labels; it does not require Cartesian coordinates. If the common side is top, reflect the entire geometry vertically. Translate in height so Y_*=0. The selected rows now have bottom tangents

    z_t=−e_t b_t,    center height y'_t=(1−e_t)b_t,

and (11) holds. Nothing is approximated in the actual incidences.

The original finest anchors, even though not all are counted as labels of this restricted subdrawing, remain available in the original drawing with all their private query coordinates at every selected row. We use these original anchors and their fixed g as auxiliary witnesses throughout.

## 3. Inherited blocks preserve the original anchor geometry

We spell out the compatibility of the restriction with auxiliary anchors. The synchronized split-profile restriction (05-offsets.tex, also used explicitly in 05-tangent's sparse converse) chooses increasing split positions j_0,...,j_{D−1}, appending j_D=d. At new level i it uses an old level j_i; selected bits are inserted into the old row/column indices, preserving the prefixes and parities of the both-even blocks. Thus:

* each new label is an actual original label;
* its included selected rows are exactly its new row block;
* its corresponding original horizontal block is a contiguous dyadic block of original column indices; all original finest even columns in that block have actual incidence with the label at its included selected rows, and none of the original columns has incidence with that label at its excluded selected rows;
* new child horizontal blocks map to original subblocks inside their parent's original horizontal block, and distinct such children are disjoint;
* the original horizontal block at new level i has width at least 2^(D−i), since d−j_i≥D−i.

These facts are just the prefix restriction; they do not discard the original coordinates or change any original sign. They continue to hold under the further restrictions used in the tangent converse: selecting even rows and a half of the column words, retaining an intact even row block with a regularly spaced subset of columns, or taking another synchronized profile within the inherited indices. Their composition preserves nesting and the lower bound of original block width by the new width.

At an included selected row, the original even anchor private coordinates within an original horizontal block form a consecutive set in the fixed order from (9), since the label's actual permissible interval contains exactly those even anchor coordinates. Thus the corresponding anchor centers are consecutive in this order too. We can use all these original anchors (not only the selected columns of the subdrawing) when obtaining span inequalities and testing excluded rows. Every new level i≤D−8 has old horizontal width at least 2^8, so its original block contains at least 128 even anchors.

## 4. Large blocks separate included and excluded radii by an absolute gap

Consider any inherited label with at least n=128 original even anchors in its horizontal block and at least one included selected row. Order those anchors by their X centers, now denoted X'_1<...<X'_n, consecutive in the original order. Every included row's interval J_t contains all X'_2,...,X'_{n−1}, strictly between actual neighboring private coordinates by (9). Consecutive four-gap spans in this sequence are all at least g by definition of g. In particular each included interval has radius L_t(Y)≥(X'_{n−1}−X'_2)/2>8g (indeed at least floor((n−3)/4) g/2≥15g).

If an excluded selected row u has a nonempty interval of radius L_u(Y)≥L_t(Y)−8g, that interval has the same center X_label and its endpoints are no more than 8g inward of those of J_t. It still strictly contains for example the three centers X'_50,X'_51,X'_52: their distance from X'_2 is at least 12g and their distance from X'_{n−1} is at least 18g. The actual private query coordinate of the middle anchor at row u lies strictly between the other two by (9), hence would be contained in the excluded label interval. That contradicts the original incidence. For an empty excluded chord set its width to zero, for which the included lower radius gives the same conclusion. Thus for every included/excluded pair of selected rows of this label,

    L_t(Y)−L_u(Y)>8g,    L_t(Y)²−L_u(Y)²>64g².          (12)

The label's shifted height Y relative to Y_* must be positive. For if Y≤0 and it actually lies in a selected row's vertical band, its normalized distance from the bottom tangent belongs to [0,e_t]⊂[0,1]. Its squared chord is then at most e_t(2−e_t)a_t²≤g²/4, by monotonicity on this half of the ellipse and (10). This contradicts the lower radius of an included wide block. In particular all labels used in the charge proof below have Y>0.

## 5. Exact robust comparison with an auxiliary zero-tangent chord

For every selected row and Y≥0, write h=Y/b_t and define nonnegative squared widths using the positive part:

    actual L_t²(Y) = max(0, a_t²(h+e_t)(2−h−e_t)),
    auxiliary Lhat_t²(Y) = max(0, a_t² h(2−h)).

Outside the positive domain an interval is empty (a closed zero chord at an endpoint causes no issue). If h>2 both squared widths are zero. If 0≤h≤2 the corresponding unrestricted polynomial expressions differ by

    a_t² [2e_t(1−h)−e_t²],

whose magnitude is at most 3e_t a_t²≤3g²/4 by (11). Taking positive parts is 1-Lipschitz. Therefore for all Y≥0,

    |L_t²(Y)−Lhat_t²(Y)| ≤ 3g²/4.                         (13)

Equation (12) is much stronger than twice this bound. Consequently every included/excluded pair of rows of any label at level ≤D−8 satisfies

    Lhat_t²(Y) > Lhat_u²(Y).                             (14)

Moreover, for every included row of these labels we have L_t²≥64g², so Lhat_t²≥(64−3/4)g². The error (13) gives the uniform relative sandwich

    (49/50)Lhat_t²(Y) ≤ L_t²(Y) ≤ (51/50)Lhat_t²(Y).       (15)

These comparisons concern an auxiliary analytic chord profile of the same row shapes with bottom tangent zero. We are not claiming membership of a real auxiliary ellipse on the original query centers, nor changing any actual incidence. Only the comparisons between row radii and the packing estimates are transferred.

For the continuous concave f model the positive auxiliary squared widths are exactly

    Lhat_B²(Y)=Y 2^(−K(B))(2−Y2^(−B)),  K(B)=B−2f(B).

As in the original tangent proof, its logarithm is concave on the positive domain, and its nonnegative-width superlevel sets for every positive lower bound are rank intervals. By (14), every even row block through level D−8 is therefore a rank interval in the actual selected B parameters. Its preceding/following excluded rows satisfy the same strict auxiliary radius comparisons as in the original proof. Even singleton rows have distinct B: if another selected row shared B, the corresponding singleton label at level zero (with ≥128 anchors when D≥8) would violate (14). If necessary retain these even-index selected rows and the first half of column words, losing one depth level, as in the preceding row-varying proof. This maintains the auxiliary original anchors by §3, gives distinct row parameters and the same bound (13). For bounded depths no reduction is needed.

For separated sparse exponents with a_t∈[1,2], the auxiliary chord sequence has the same rank interval property on each positive superlevel: for b≥Y the squared width is between Y/b and 8Y/b, so along gaps ≥4 it strictly decreases; at most one preceding feasible rank exists. Thus (14) again implies rank intervals and exact endpoint comparisons at all used levels. No floating sign or near-tie assumption is made.

## 6. Packing charges: the small relative error leaves every needed constant valid

We use the fixed-span packing from the preceding row-varying tangent proof §4, but with the **original anchors inside the inherited parent horizontal block**. Let D_box be the span of its interior original fixed centers. At a chosen included row for the parent label, D_box≤2 L_parent, as before. For child blocks at a later level, choose one middle original anchor in each child; its two neighboring anchors are both inside that child and among the parent's interior anchors. Their original queried coordinates at a common included row lie in D_box by (9). Each child label contains its own coordinate and excludes those of all other chosen child blocks. If their actual radii are ≥L, equation (4) of the preceding proof gives D_box≥(n_child−2)L. These are actual original signs; the auxiliary chord is used only to lower or upper bound the actual radii via (15).

For continuous concave f let the inherited current depth be D, and restrict to 10≤j≤D−8. Take the even j-row block [w,z], preceding l=w−1, parent [q,r] at j−10. By (14), the original proof's endpoint deductions apply verbatim to Lhat: Y≥c(v)b_l with lower slope v to the right, Y_parent≤2b_q, and the sharper upper Y_parent≤c(v')b_{r+1} if there is a following rank and an upper left slope v'. Thus put c_L=c(v)=2v/(1+v). The two cases of the original charge proof (b_z≥9b_w/8, otherwise earlier even j−2 subblock) are valid because all involved levels are ≤D−8. In each, the auxiliary child squared radius at the chosen included row is at least (1/8)c_L b_l 2^(−K_z), and at least 128 child blocks are available. Equation (15) multiplies this lower by at least 49/50. Similarly (15) multiplies the auxiliary upper in the parent by at most 51/50. Therefore the exact modified charge is

    (49/50)(126²/8)c_L b_l 2^(−K_z)
              ≤ D_box² ≤ (51/50)8 Y_parent 2^(−K_r).

The numerical margins in the original charge are ample. Since

    (49/51)(126²/64)>2^7,
    (49/51)(126²/192)>2^6,

we obtain exactly the previously proved two inequalities (7),(8) in the row-varying converse, with the same integer constants:

    B_l−K_z+7 ≤ B_q−K_r+ρ_l,  ρ_l=log₂(2/c_L),

and right side B_{r+1}−K_r when the parent upper factor is ≤c_L; for slopes f≤1/4,

    B_l−K_z+6 ≤ B_q−K_r.

No weakened constant needs to be propagated. All heights and rank block boundaries used here refer to the original actual labels after common vertical reflection/translation, not to sites in a substituted drawing.

In the sparse separated case use 7≤j≤D−8. For the chosen j-row block [w,z] and parent [q,r] of level j−7, the exact auxiliary strict radius comparison implies Y>b_{w−1}, while inclusion gives Y≤2b_w≤b_z. Thus at rank z the auxiliary squared radii of the 64 child labels are ≥b_{w−1}/b_z, and the parent bound is 64 b_q/b_r after squaring the span. Inserting (15) gives

    (49/50)62² b_{w−1}/b_z ≤ (51/50)64 b_q/b_r.

Because (49/51)62²/64>2^4, this yields the identical sparse charge

    B_z−B_{w−1}≥M_{j−7}+4

when the parent row block attains M_{j−7}. These are precisely the inputs of the previous sparse converse.

## 7. Complete upper consequences

The continuous argument of the preceding row-varying-horizontal-center proof §6 now applies without algebraic changes. Its fine level is m=10, and the only changed restriction is j≤D−8 instead of j≤D−4.

* In the span case with f slopes at most 1/4, use the singleton extreme ranks and fine blocks to obtain 2^(D−m−1)≤2+S/2 for exponent span S whenever D>m+8; smaller D is a constant.
* In the decreasing or increasing separated-slope case η, choose j with H=2^(j−2m−1)≥1+8/η. If D≥j+8, the required second/third large blocks, parent subblocks and fine charges are all eligible. The same multiplicative charge iterations give the same contradiction as the preceding proof. Thus D=O(1+log(1/η)).
* For finite T, split the concave domain into at most three pieces with slopes ≥η, in [−η,η], and ≤−η, taking η=1/(4(1+T)). The middle has length ≤T. Instead of level D−4, use the even row blocks at level D−8. There are 128 such rank intervals; at most two split at the two cuts. Retain one intact block and columns at step 256, giving depth D−8 in one piece by prefix/parity preservation. All original anchor and error bounds persist by §3. The span/separated-slope conclusions apply. The possible one-depth tie reduction and small depths change only constants.

The initial orientation restriction had D≥d/16 for large d, so d=O(1+log(1+T)). This proves the first theorem's upper. The original Cartesian bottom-tangent model is permitted in the new model, giving the existing lower.

For sparse S with gaps ≥4 after sorted-row selection, the preceding separated sparse proof §7 applies starting at level D−8 instead of D−4: all its middle-block charges are eligible, so h(S)≥floor((D−8)/14). For arbitrary (possibly repeated) row exponents, combine the orientation restriction with the original separated extraction rather than losing an unnecessary second profile. Every exponent interval of length four contains at most a polynomial in the original depth d many rows, by the original synchronized profile argument: otherwise a large-depth profile of those rows would yield Ω(R ℓ) primal lower at R=2^ℓ using a bounded-aspect palette after diagonal stretch, contrary to the fixed-ratio-bucket upper. This uses only actual incidences and has no bottom-tangent requirement. Greedily retain separated B from the at least N/2 chosen-orientation rows, yielding at least 2^(d/2) selected rows for large d (divide by that fixed polynomial). Their profile has D≥d/16. All rows in this profile already have the required nearer-tangent orientation, (11) continues to hold, and the auxiliary anchor relation is unchanged. The separated sparse converse then gives d≤C(1+h(S)). Again the original lower is permitted. This proves the second theorem.

## 8. Native controls and scope

check.py extends the preceding native controls to genuine nonzero affine laws with independently perturbed horizontal query centers and independently shifted vertical centers per row; it also alternates a global vertical reflection. It uses exact Fraction chord bounds uniformly for all horizontal semiaxes in [1,2], which include the selected genuine affine law values. It checks all actual strict incidence signs, all private-center order and bracketing facts, and for the larger finite drawings the exact reference anchor e_t condition (10), (11) and every nonnegative shifted-site squared width error (13). Reflection is a symbolic common coordinate change and the exact chord formula is preserved. The large proof levels are not simulated by extrapolation from these small drawings: the script separately verifies 200 128-anchor robust radius-gap banks and 6,000 arbitrary rational-scale squared-error/relative-error cases, in addition to independent interval bracket controls. The completed proof above handles all quantitative levels, without relying on finite evidence.

The result makes the natural row-wise transposed both-even grid much less restrictive than a Cartesian common-tangent placement, while retaining its obstruction for fixed nonzero inner affine slopes. In particular arbitrary horizontal row drift and arbitrary row shifts of tangents do not suffice to obtain full logarithmic lower depth in this protocol. It remains possible that varying y centers or shapes *within* a row, or a substantially different incidence construction, gives a different primal lower. No claim on that unrestricted problem is made.
