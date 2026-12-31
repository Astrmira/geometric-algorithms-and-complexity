# A4: Multi-line projected-support depth barrier and three-line near-threshold stability

2026-12-31. A structural extension of the main manuscript's two-line downward pair-depth bound (A0984 in `docs/advances/navigation.md`). It concerns the actual weighted downward halfspace model in A4, not the separate C4/C5 geometry. It does not solve the global value of δ_down or claim sharpness for three lines.

## 1. Definitions and conclusions

Let a finite labeled spatial stock of total positive weight W>0 have at least two labels. For each pair of different labels p,q, its downward depth is the minimum mass of a closed nonvertical downward halfspace
\[
                 z\le a x+b y+c
\]
containing them. Let D be the maximum of these pair depths. Dividing all weights by W gives the normalized model in the A4 equivalence (G_3=3(1-δ_\downarrow)). We retain the weights here explicitly.

Suppose the labels can be partitioned into r≥2 nonempty groups S_i, each with all its horizontal projections on a single line. Lines need not be parallel or distinct; coincident projected points can be assigned to groups, and label weights are not renormalized within groups. Let w_i be its mass, omega_i its minimum aggregate mass at any one projected position within that group, s_i its maximum single-label downward depth against its own group only, and d_i its maximum pair depth within the group (if group size one, allow its repeated label so d_i=s_i). Write t_i=w_i+omega_i and Ω=Σomega_i.

Then
\[
D\ge\max_i(t_i/2),\qquad
D\ge\max_{i\ne j}(t_i+t_j)/3\ge\frac{2(W+Ω)}{3r}.            (1)
\]
The second inequality gives a uniform-in-weights obstruction for any r-line partition. For a single projected line the corresponding bound is D≥(W+omega)/2 directly.

In particular every finite positive-weight stock whose horizontal projection is covered by at most three lines satisfies D/W>2/9. Indeed partition by the lines, discarding empty groups; r=1,2 have stronger bounds, and at r=3, Ω>0. Thus none of these stocks can realize the existing global normalized bound ≤3/14<2/9. Any global improving construction must escape a three-line support cover. This applies to arbitrary spatial heights and line orientations, not only parallel sheets or equal weights.

## 2. Self-contained one-line lemma

The known key line lemma is here independently rederived with its projected-multiplicity terms. Parameterize the horizontal line by increasing scalar coordinate t; the restriction of a downward plane to that line is an arbitrary line z≤a t+c. Aggregate the weights of all labels with the same t, and at each t consider the highest lifted label. A cap containing that highest point at t includes every label at that projected position.

Take the upper convex chain of these highest lifted points in the (t,z) plane, with vertices v_1,...,v_m increasing t. Collinear boundary interiors may be removed; consecutive chord slopes are nonincreasing. All actual sites lie at or below this upper chain. Let P_i and S_i be the group masses at projections ≤t(v_i) and ≥t(v_i), respectively (including endpoints); if its aggregate projected mass is omega(v_i) then
\[
P_i+S_i=w+\omega(v_i)\ge w+\omega.
\]
A downward cap containing v_i has a boundary slope a and can be pushed down to pass through it. If a is at least the outgoing upper chain slope, that line lies above the chain on its right, so the cap contains the entire suffix of weight S_i. If a is at most its incoming slope, it lies above the chain on its left and contains the prefix P_i. At least one condition holds (use the corresponding one-sided endpoint statement). Extreme finite positive/negative slopes retain only the respective suffix/prefix due to the finite stock, including all labels at v_i's projection. Thus its exact single-label depth is min(P_i,S_i).

For consecutive upper-chain vertices v_i,v_{i+1}, compare a to their chord slope. If a is at least this slope, a containing line lies above the suffix beginning at v_i; if a is at most this slope, it lies above the prefix ending at v_{i+1}. Extreme slopes attain these choices, so this exact pair depth is min(S_i,P_{i+1}). These arguments include closed-boundary equalities.

If m=1, all projected positions coincide, the highest point forces the whole group mass for its single depth, and either a pair with another same-projection label or the allowed repeated singleton gives d=s=w, omega=w. Otherwise choose consecutive vertices v_i,v_{i+1} bracketing a crossing of P versus S (P_1≤S_1 and P_m≥S_m, with P increasing and S decreasing). Then
\[
s\ge\max(P_i,S_{i+1}),\quad
d\ge\min(S_i,P_{i+1})\ge w+\omega-\max(P_i,S_{i+1}).
\]
This proves, for every such weighted line group, s+d≥w+omega, including projected duplicates and vertical heights.

## 3. Global group comparison

Clearly d_i≤D for each group with at least two labels, since any global cap containing the same pair pays at least that group's mass. Also s_i≤D: take a local maximum-depth single label and pair it with any different global label. For a singleton group the repeated d_i=s_i is covered by the same observation. Thus 2D≥s_i+d_i≥t_i.

For every different group pair i,j choose a maximum single-depth label from each. These are distinct global labels. A global cap containing that pair has at least s_i local weight from S_i and s_j from S_j, even if it also contains weight from other groups. Hence D≥s_i+s_j. Since s_i≥t_i−D and s_j≥t_j−D, we get 3D≥t_i+t_j. Summing these inequalities over all pairs yields 3 binom(r,2) D≥(r−1)Σt_i, proving (1). No common slope simultaneously minimizing two groups was assumed: local minimum depths are lower bounds on every containing global slope. In particular a crossing/intersecting line cover is treated just as a parallel one.

## 4. Quantitative stability of the three-line lower threshold

Normalize W=1 for this paragraph. Suppose a three-line partition has D=2/9+epsilon. Its aggregate projected-position minimum masses must satisfy Ω≤(9/2)epsilon from (1). Thus approaching the lower threshold would require each group to have arbitrarily small minimum projected mass. More strongly:
\[
\begin{split}
&1/3-3\epsilon\le w_i\le1/3+6\epsilon,\\
&1/9+Ω-4\epsilon\le s_i\le1/9-Ω+5\epsilon,\\
&2/9+2Ω-8\epsilon\le d_i\le2/9+\epsilon,\\
&0\le\sum_i(s_i+d_i-t_i)\le(9/2)\epsilon-Ω.
\end{split}
\]
For the first line, t_j+t_k≤3D gives t_i≥1+Ω−3D. Subtract omega_i≤Ω and sum the other two lower weight bounds for the upper weight bound. Next Σs≥Σ(t_i−D)=1+Ω−3D and s_j+s_k≤D, hence s_i≥1+Ω−4D. The upper follows from s_i≤D−s_j. The pair-depth lower follows from d_i≥t_i−s_i and the just-stated bound on t_i; the upper d_i≤D. Finally Σs≤3D/2 and Σd≤3D, giving the aggregate slack. These are necessary conditions only, not a construction or a sharp limiting classification. They indicate where the current simple grouping argument loses information: near 2/9 all three masses must be nearly equal, the maximum single-depth/within-pair depths must balance tightly, and each line lemma must be nearly saturated simultaneously. Additional geometric coupling of the three actual lines may well raise the true restricted infimum.

## 5. Exact independent controls

Run `node replay.js` and compare `data.json`. For 337 actual line groups with integer projected positions/heights and positive integer masses (including repeated projected positions), the replay enumerates all slope-order intervals plus exact slope ties, and computes literal minimum closed downward depths from exact mass prefix sums. It checks the upper-chain vertex and adjacent-pair formulas and the line lemma independently of the proof.

For 26 actual spatial multiline stocks (13 parallel,13 nonparallel line partitions with r=2..4), it enumerates genuine open cells of the slope-plane equality arrangement z_i−a x_i−b y_i=z_j−a x_j−b y_j: sweep the rational first coordinate past vertical lines and all pair intersections of nonvertical lines, and at each open horizontal interval sample all open second-coordinate intervals between the sorted line values. Every open ordering cell is sampled. A finite closed cap witnessing any trace can be strictified by raising its intercept slightly without changing included/excluded labels, then perturbing its slope off equality lines; thus open-cell sampling suffices even when an original minimum cap touches several points. Identical affine scores are handled as inseparable ties. Actual score order and cumulative weights at each sample are computed with integer cross products, not floating comparisons.

The independent replay checks the local group bounds, all cross-group inequalities, the averaged bound and the quantitative three-line stability in the exact spatial model. Counts: 9,769 line slope samples,8,112 literal single/pair depth entries,1,471 exact upper-chain vertex/adjacent-pair checks; 136,131 slope-plane cell samples on 26 stocks,674 actual global pair depths,9 three-line stability banks/90 component inequalities. Total assertions2,120. These finite controls do not establish sharpness of the restricted lower bound; the proof establishes the general line-cover obstruction.
