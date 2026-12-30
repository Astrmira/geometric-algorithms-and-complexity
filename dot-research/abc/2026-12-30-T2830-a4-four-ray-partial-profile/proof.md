# Signed-projective two-line templates: three sharp four-ray mass regimes

## Accurate scope

For two intersecting prescribed projection lines with positive masses u<=v on the two rays of the first line and s<=t on those of the second line, let total mass be 1. The already proved geometric lower is
      q=max{1/3,(u+v)/2,(s+t)/2,u+s}.                           (1)
Below are actual strict constructions proving that (1) is the sharp limiting depth whenever:
* both larger ray masses v,t are <=q;
* both v,t are >q;
* exactly one is >q, say v>q>=t, and u+v+s<=2q.

For the remaining one-large regime v>q>=t and u+v+s>2q, the same constructions give the explicit upper min{v,(u+v+s)/2}; its sharp value is **not** settled. Reflect/swap the rows as necessary. Thus there is a substantial exact partial profile, not a complete general four-ray formula or any new global delta_down bound.

For integer counts, use the lower q0+1 with q0=max{ceil((N-1)/3),ceil((u+v)/2),ceil((s+t)/2),u+s}. The first regime is exactly attained at q0, the two-large regime at q0 when N<=3q0, and the one-large regime at q0 when its displayed condition holds. For the other cases the construction below chooses a larger integer q. No lower beyond q0+1 or global impossibility is claimed there.

## 1. Signed projective transformation

In a parallel chart write a support point as (X,Y,Z) with row Y=0 or 1 and X!=0. Map it to ordinary spatial coordinates (x,y,z)=(1/X,Y/X,Z/X). Positive and negative chart X give the two open rays on each of the intersecting lines y=0,y=x. A chart affine plane Z=h(X,Y)=sigma X+c0+(c1-c0)Y transforms to the ordinary downward plane z=sigma+c0 x+(c1-c0)y. At a strict comparison a macrolabel is in the actual original cap exactly when its chart residual Z-h has the opposite sign to X. Thus in the parallel chart at a fixed slope sigma, each row has an independently chosen intercept, and its ordinary signed mask consists of **positive labels below the threshold and negative labels above it**.

This differs essentially from the earlier positive-denominator projective invariance. In particular the other row need not have an empty signed mask at a fixed slope! Every witness in the tables below specifies the *entire* signed mask across both rows, not merely the row containing its pivot or two chosen labels. This explicitly corrects a misleading preliminary template count that neglected this property.

Choose the orientation of the projective map so the larger mass in each row is the positive-X ray, independently for the two rows. An invertible horizontal affine map then carries these intersecting rays to any prescribed intersecting pair with those orientations.

## 2. No large ray: an explicit four-macro signed template

Coordinates in the chart are
 0=(-1,0,0), 1=(3,0,8), 2=(-1,1,0), 3=(3,1,20).
Negative labels are 0,2; weights are u,v,s,t. Assigned tangent slopes are (3,0,0,6).
The two crossing slopes within rows are 2 and 5.

All distinct pairs are covered by these ordinary full and tangent rows; T pivot first, its partner second. A T mask omits the pivot and includes **all** other paid macros on both rows:
|type|pair|chart slope|entire full/paid mask|
|--|--|--:|--|
|T|0,1|3|1|
|F|0,2|0|0,2|
|T|3,0|6|0,2|
|T|1,2|0|2|
|T|1,3|0|3|
|T|3,2|6|0,2|
For each same-cluster pair choose the ordinary singleton mask at slope zero. These masks are immediately verified by the two row-score orders. In particular the last T really does pay both negatives when the second row is reversed: it does not pretend that the first row can be empty at slope 6. Mask masses are each a single ray mass or u+s, all <=q. This proves the first sharp regime.

## 3. Six-macro template for two sufficiently large positive rays

Use the chart integer macros
 0=(-1,0,0),1=(1,0,4),2=(5,0,36),
 3=(-1,1,0),4=(2,1,36),5=(3,1,40).
Negatives are 0,3; assigned tangent slopes are (3,0,0,0,14,5).
The first row is convex and its three crossing slopes are 2,6,8; the second row is concave and its crossing slopes are 4,10,12. The interleaving is A,B,A,A,B,B. Use the seven representative slopes 0,3,5,7,9,11,14; below the entries are the actual slopes, not interval indices.

|type|pair (T pivot first)|s|entire full/paid mask|
|--|--|--:|--|
|T|0,1|3|1|
|F|0,2|9|0,2,5|
|F|0,3|0|0,3|
|T|4,0|14|0,3,5|
|F|0,5|5|0,5|
|T|2,1|0|1|
|T|1,3|0|3|
|T|1,4|0|4|
|T|5,1|5|1|
|F|2,3|9|0,2,3|
|T|4,2|14|0,2,3,5|
|F|2,5|9|0,2,5|
|T|4,3|14|0,3,5|
|F|3,5|11|0,2,3,5|
|T|4,5|14|0,3,5|

Same-cluster ordinary masks (label:slope:mask) are
 0:0:{0}; 1:0:{1}; 2:9:{0,2,5};
 3:0:{3}; 4:0:{4}; 5:5:{0,5}.
Every full/paid mask in this table is either exactly one of the two large labels 1,4 or a subset of the four small labels 0,2,3,5. For along-row tangent rows at slopes 14, the paid mask explicitly includes small label 0 from the other reversed row; the other-row threshold cannot be omitted.

For v,t>q assign the weights
                  (u,q,v-q, s,q,t-q).
The total small mass is 1-2q<=q, because q>=1/3. Thus every table mask has paid mass <=q. This proves the second sharp regime.

For v>q>=t assign weights
                  (u,q,v-q, s,t,0).
The zero macro is removed. The small mass is u+v-q+s, which is <=q exactly when u+v+s<=2q. Thus this same table proves the third sharp regime. If the condition fails, increase the budget to q'=min(v,(u+v+s)/2)>=q. Either q'=v and all four ray masses fit the first template, or the small mass now fits this six-macro template. This proves the stated explicit pointwise upper on the remaining mass regime.

## 4. Physical microscopic realization, for both signs

For each nonempty chart macro i let epsilon>0 be sufficiently small, t=k epsilon, and define its copies along the same row
 X=X_i+t, Y=Y_i, Z=Z_i+sigma_i t+kappa_i t^2,
 where kappa_i=+1 for positive labels and -1 for negative ones. All chart X retain their original nonzero signs. Ordinary witness intercepts are chosen as strict midpoints separating the chart-below prefix determined by the signed mask xor the negative-label set; empty and full prefixes use a unit margin. All score orders in the tables are strict at their listed slopes.

For tangent pivot i and selected t0 set the common slope sigma'=sigma_i+2 kappa_i t0. Put the pivot-row intercept at the selected pivot score plus kappa_i epsilon^2/2. At other copies of this pivot the residual is exactly
                 kappa_i[(t-t0)^2-epsilon^2/2].
The original cap contains a copy iff this residual has opposite sign to X, i.e. iff kappa_i times it is negative. Consequently exactly the selected copy is strictly included, for either positive (lower convex) or negative (upper concave) chart cluster. The other row uses the strict original midpoint threshold for its complete paid-mask intersection. All nonpivot signs persist for small enough t (maximum t<=1/1000 suffices for the displayed integer stocks, whose minimum score margin is a half-unit). Apply the actual inverse projective map to every microscopic point with its signed denominator. The caps are ordinary downward affine planes in real space, never merely abstract sign masks.

Assign each macro its prescribed weight divided into increasingly many copies. The physical maximum is therefore at most the paid budget plus the largest copy weight, tending to the specified budget. For integer weights treated as copy counts, use L=1000N, epsilon=1/L, so each signed chart point is integer after scaling by L^2 and all original coordinates are real rational.

## 5. Finite implementation and independent correction

The companion replay A4-four-ray-signed-projective-partial-sharp-profile-replay.js takes integer ray counts, q0 as above, selects the four- or six-macro construction and increases the paid budget only if needed for these templates (if both large and N>3q0, first add one; in the one-large uncovered regime use the integer ceil of (u+v+s)/2 or v, whichever smaller). It verifies the actual intended ray counts and all real strict caps in the signed chart and independently evaluates each corresponding plane against the actual inverse rational spatial coordinates. The finite pair upper is q+1, and when q=q0 it is sharp by the proved lower.

Across 681 actual stocks (up to N=403), the replay covers 208,957 pairs with 22,363 explicit planes and 800,141 strictly signed label comparisons, plus 800,141 independently transformed physical rational signs. Of these stocks, 388 have q=q0 and 293 use a possibly larger budget; this is not a claim those 293 cannot do better. The independent small-stock oracle enumerates all exact crossing slopes of the two chart row orders, computes all signed threshold prefixes in both rows, and takes minimum joint costs for every pair. Crucially a same-row pair's cost includes the minimum possible signed-mask cost in the other row at that very slope. It performs 488,794 exact order/rank comparisons and verifies every maximum lies between the proven lower and the actual upper.

A preliminary one-large candidate that omitted the other-row signed cost on same-row edges is rejected and is not used in this theorem. The unrestricted remaining regime and all sharper finite exceptional cases require new structure.