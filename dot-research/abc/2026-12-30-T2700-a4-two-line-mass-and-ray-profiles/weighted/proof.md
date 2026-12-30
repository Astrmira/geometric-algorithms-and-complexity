# Sharp downward pair-depth law with a prescribed mass split on two projected lines

## Theorem

Fix two distinct affine lines in the projection plane (parallel or intersecting). For a partition of a finite positive weighted spatial support into subsets projecting into those respective lines, prescribe total masses w and 1-w. In the limiting infimum over such stocks, the maximum minimum downward-cap pair mass is exactly
             D(w)=max{1/3, w/2, (1-w)/2},       0<w<1.            (1)
For the endpoint one-line case the value is 1/2. The lower bound is for arbitrary weights, heights, and even coincident projected coordinates; the upper uses explicit real stocks. If all projection coordinates are distinct within each part, the earlier finite correction 3d>=1+omega_A+omega_B still applies. In particular at every rational mass split in [1/3,2/3], a sequence of uniform finite stocks with N multiples of six achieves the exact integer optimum (N/3)+1 (up to its prescribed counts). This solves the previously open **balanced** and intermediate-weight two-line projection subclasses, not unrestricted delta_down.

## 1. Lower bound and unbalanced masses

The preceding A4-two-projection-lines-sharp-third proof established s_i+d_i>=w_i+omega_i for one projected line, with s_i<=d_i. Thus local pair depth is at least w_i/2; globally d>=d_i. For two parts it also proves 3d>=1+omega_A+omega_B by taking their two maximizers of singleton depth. This gives the entire lower bound in (1).

For w>=2/3, use the earlier explicit three-cluster construction: two macro clusters on the first line, each of mass w/2, and one on the other line of mass 1-w, with tangent slopes +1,+1,-1. Each pair can be covered by one full macro plus one isolated copy, or one full cluster for a same-cluster pair. Its limiting paid mass is max(w/2,1-w)=w/2. This remains valid at w=1 with the third cluster omitted. Reflect the roles for w<=1/3. It remains to cover every intermediate split, particularly the balanced case where the earlier three-cluster construction did not reach 1/3.

## 2. A six-macro balanced construction and interpolation

Use coordinates (x,y,z), with heights doubled from the preliminary chart:
 0=(0,0,0), 1=(1,0,-8), 2=(4,0,16),
 3=(0,1,0), 4=(1,1,10), 5=(4,1,-8).
The tangent slopes along x are
 sigma=(-10,-7,-10,9,12,1).
In particular the first row is strictly convex in its vertical plane and the second is strictly concave. At any fixed slope s, the two row intercepts are independently selectable because z<=s x+c0+(c1-c0)y is a single downward affine cap.

Call the labels H={0,2,3} heavy. The following finite table lists the witnesses. F=ordinary full mask at the indicated slope, T=tangent through the indicated pivot with the listed **other** labels strictly inside (its partner is included), S=ordinary full mask for two copies of the same macro. All masks have at most two labels and contain at most one member of H.

|type|pair (T pivot first)|s|inside/paid mask|
|---|---|---:|---|
|F|0,1|-10|0,1|
|F|1,2|6|1,2|
|F|1,3|-7|1,3|
|F|1,5|1|1,5|
|F|2,5|9|2,5|
|F|3,4|-10|3,4|
|F|3,5|-4|3,5|
|F|4,5|12|4,5|
|T|2,0|-10|0,1|
|T|0,3|-10|3|
|T|0,4|-10|3,4|
|T|5,0|1|0,1|
|T|1,4|-7|3,4|
|T|3,2|9|2,5|
|T|4,2|12|2,5|
|S|0|-10|0|
|S|1|-10|0,1|
|S|2|6|1,2|
|S|3|-10|3|
|S|4|-10|3,4|
|S|5|-4|3,5|

Check the table simply by ordering the integer scores z_i-s x_i within each row. In an ordinary witness, the relevant included labels form a prefix in each row, so select the intercept strictly between the last included and first excluded score (or strictly outside all scores for the empty/full row). For a T row, set the pivot-line intercept to its own score; exactly the other listed labels there have smaller scores, and the other row uses a strict prefix threshold. At all listed slopes there are no within-row ties. Every T row involving a fixed pivot has exactly its assigned sigma_i. The eight F plus seven T rows cover all 15 unordered macro pairs.

At lambda=0 give all six macros weight 1/6. At lambda=1 give weight 1/3 to each label in H and zero to the rest. Interpolate:
 w_i=(1+lambda)/6 for i in H, (1-lambda)/6 otherwise, 0<=lambda<=1.
Since every listed paid/full mask has at most two labels and at most one heavy label, its mass is <=1/3 at both endpoints of the interpolation, and hence throughout. The first row has mass 1/2+lambda/6, the second 1/2-lambda/6. This gives the full range [1/2,2/3]; swapping rows gives its reflection. Zero-weight macros at lambda=1 are omitted; no witness for a remaining pair pivots on a removed macro.

## 3. Actual finite microscopic geometry, with strict boundaries

For each nonempty macro i replace it by copies
 x_{i,k}=x_i+epsilon k, y_{i,k}=y_i,
 z_{i,k}=z_i+sigma_i epsilon k+(epsilon k)^2.
For an ordinary macro witness use its same slope and row intercepts. Every strict old score comparison has margin at least 1/2 by choosing the midpoint thresholds, or a unit excess beyond all scores. For a tangent witness with pivot copy k0, choose the slope s'=sigma_i+2epsilon k0. On its row put the intercept at its new score plus epsilon^2/2. The difference in score for another copy of that cluster is exactly epsilon^2(k-k0)^2. Thus the chosen pivot copy is strictly included and all other copies of that macro strictly excluded. The other row's intercept remains its original midpoint/outer threshold. All strict old signs persist for sufficiently small total displacement; for example epsilon times the largest copy index <=1/1000 suffices. To see the explicit margin, the range of all macro slopes is [-10,12] and x in [0,4]. In a full row the score perturbation is at most 22/1000+10^-6; in a tangent row the additional slope drift has magnitude <=2/1000 and hence changes a macro score by at most 8/1000 plus microscopic terms. The tangent pivot intercept drift relative to the old pivot threshold is also below 9/1000. All are less than 1/2. These strict signs are verified on actual scaled integer stocks in the replay.

For rational lambda=a/b use m(b+a) copies in each heavy cluster and m(b-a) in each light cluster, omitting zero counts. All labels have equal unit mass, total N=6bm. Every full witness costs at most 2bm labels and every tangent witness at most 2bm full-cluster labels plus one isolated copy. All same-cluster and cross-cluster pairs are handled by exactly the table. Consequently the actual maximum depth is <=2bm+1. The finite lower bound 3d>=N+2 in integer mass units (distinct projections within each row) gives >=ceil((N+2)/3)=2bm+1. This proves exact finite equality, not just a limit, for all these parameters. For real lambda one can assign the interpolated weights divided among an increasing number of clones per macro; the maximum copy weight tends to zero, giving the same limiting upper. Alternatively approximate rational splits for the limit, but the direct weighted construction preserves the prescribed real split exactly.

## 4. Any prescribed distinct projected lines

For parallel lines an invertible affine transformation of the projection plane sends y=0,1 to the specified pair, preserving all downward cap incidences after the corresponding change of affine plane coefficients. For intersecting lines first take any finite stock and the finitely many strictly verified witness planes constructed above. Make a sufficiently small projection-only perturbation moving the second row from y=1 to y=1+eta x, leaving heights and the first row fixed. Every strict witness sign persists. The two lines are now nonparallel, and an invertible affine transformation of the projection plane carries this pair to any specified intersecting pair. This transformation again preserves all downward cap traces. Group weights remain unchanged throughout. The same argument applies to the unbalanced three-macro construction. Thus the theorem holds even for fixed given lines, not merely an infimum over line orientations.

## 5. Exact reproducibility

A4-two-line-prescribed-mass-sharp-law-replay.js reconstructs every table mask from the integer scores, verifies the uniform and heavy-weight endpoint inequalities, and constructs all actual pair witnesses on m=1,2,5,12 at lambda=0,1/2,3/4,1. The replay uses BigInt common-scale coordinates with L=1000N and epsilon=1/L, so each physical point is integer after multiplying all coordinates by L^2. In all 16 stocks (up to N=288), it verifies 68,424 covered actual pairs through 1,348 explicit full/tangent planes and 186,324 strict integer signs, with every trace exactly the intended paid clusters plus isolated copy, and every same-cluster pair covered. An independent complete rational slope-arrangement oracle on the smaller stocks (including balanced and intermediate splits) performs 402,012 rank comparisons and confirms their exact global maxima 2bm+1.

The two-line sharp constant itself was already established in A4-two-projection-lines-sharp-third. This result closes its full constrained mass-profile law and shows why unbiased numerical searches that seemed to give about 1/2 on balanced rows missed a genuinely structured construction. No global A4 improvement below 3/14 is claimed.