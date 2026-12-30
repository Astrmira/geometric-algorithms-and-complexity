# Sharper actual two-parallel-plane four-trace construction: coefficient 13/16

This is an improved explicit lower construction, superseding the 7/9 coefficient of the previous three-line block construction while using the same independently realizable score-table product principle.

For every m≥1 there is a rational stock on the two fixed parallel planes z=0 and z=1, with n=4m+2 and equal group sizes 2m+1, satisfying

  b4(P) ≥ 13m²+2m−2 = (13/16)n²−(11/4)n+1/4.

Thus the leading lower coefficient of b4 on two parallel planes is at least 13/16 (0.8125), strictly larger than both (k−1)/4=3/4 at k=4 and the earlier 7/9. This is a true ordinary ball-trace count, not a bound on empty-contact facets and not a sharpness assertion. No external theorem is assumed.

## Alternating weighted integer score line

Use indices i=0,...,2m and the scalar scores

  f_i(x)=(x−i)^2+w_i,   w_i=0 for even i and w_i=2 for odd i.

Each score minus the common term x² is affine. The following explicitly listed index subsets are exactly the strict sets of lowest one, two, or three scores (only strict separation between selected and excluded indices is needed):

- Top-one: {2j} at x=2j, for j=0,...,m. The nearest excluded score is at least 3, versus selected value 0.
- Top-two: for each j=0,...,m−1, the three sets
    {2j,2j+1} at x=2j+1/4;
    {2j,2j+2} at x=2j+1;
    {2j+1,2j+2} at x=2j+7/4.
  For the quarter-point, selected scores are 1/16 and 41/16, and nearest possible excluded score is 49/16 (gap at least 1/2). At the odd midpoint both selected evens score 1 and the nearest excluded odd scores 2. The other quarter-point is symmetric.
- Top-three: {2j,2j+1,2j+2} at each odd midpoint x=2j+1 (m choices); {2j−1,2j,2j+1} at each interior even center x=2j (m−1 choices). At an odd midpoint the selected scores are 1,2,1, all excluded scores at least 6; at an interior even center the selected scores are 3,0,3, the excluded evens have score at least 4. If the entire group is selected (m=1), there is no external score to compare.

All these sets are distinct within their cardinality. Thus c1≥m+1,c2≥3m,c3≥2m−1. Every between-selected/excluded ideal gap is at least 1/2.

## Actual independent Euclidean groups

For H=1000(m+1), set

  P_i=(i,H+w_i/(2H),0),
  Q_i=(H+w_i/(2H),i,1).

At projected center (x,y), the first group's squared distances equal

  f_i(x)+(y−H)²+e_i(y),   e_i(y)=w_i²/(4H²)−y w_i/H,

and the second group's squared distances are f_i(y)+(x−H)²+e_i(x). All requested witness x,y belong to [0,2m], and |e_i|≤1/H²+4m/H<0.005. The error in any score difference is therefore <0.01, much smaller than the 1/2 minimum ideal margin. Each group independently admits every listed top-order set at its corresponding coordinate, simultaneously with arbitrary listed witness for the other group.

Choose one listed top-i set from P and one top-(4−i) set from Q, i=1,2,3. Use their witness x,y and choose strict squared projected disk thresholds u,v. Then actual sphere center (x,y,z) and squared radius

  z=(1+v−u)/2,  R²=u+z²=v+(z−1)²

realize exactly their union of four labels as a strict ordinary ball trace. All coordinates and squared thresholds are rational. Distinct choices are distinct subsets of labeled points. Hence

  b4≥2c1c3+c2²≥2(m+1)(2m−1)+(3m)²=13m²+2m−2.

For other large n, add at most three labels sufficiently far away on either of the same planes, preserving this finite set of witnessing balls. The leading lower coefficient is thus at least 13/16 for the entire asymptotic class. Euclidean similarities carry the construction to any two distinct fixed parallel planes.

This weighted-score pattern attains the normalized vector (1/2,3/2,1) for the three lowest scalar ranks. It explains why the previous unweighted consecutive-interval model, which has each c_i≈group size, underestimates the four-trace problem. It does not prove this vector or the resulting product coefficient is optimal.

## Exact independent physical controls

The replay uses common integer coordinate grid D=4H. Every chosen x,y and every point coordinate is exactly represented. It checks each ideal ranking and all actual 3D sphere power comparisons with integer arithmetic, including the actual z coordinate and squared radius obtained from the two mid-thresholds. Distinct four-sets are explicitly inventoried. Eight stocks m=1,2,3,4,8,16,32,64 (n up to 258) verify the exact formula. For the three smallest stocks a separate full Fourier-Motzkin comparison-feasibility enumeration of all four-sets on the two parallel planes gives actual total b4=15,74,167, each containing every described trace. The larger unenumerated possible extra traces are not counted in the proved lower bound. For m=64, n=258, at least 53,374 exact four-traces are exhibited and individually checked.

The original exact-three two-surface coefficient theorem (1/2) is not altered. The present result further confirms the natural higher-order extrapolation b_k≤(k−1)ml+O(n) is false already for k=4. It does not settle finite H(16,3), general fixed-k optima, or the unrestricted exact-three asymptotic coefficient.

Aggregate exact counts: {"stocks":8,"n":536,"witnessed":71354,"FMchecks":1226,"idealChecks":66420,"physicalChecks":15765668}
