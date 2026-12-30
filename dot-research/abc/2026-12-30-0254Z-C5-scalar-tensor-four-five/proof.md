# Sharp independent scalar-rank tensor bounds at thresholds four and five; a new actual two-plane five-trace lower coefficient 11/10

This is a rigorous method-level optimum for the independent product of two arbitrary one-dimensional affine score tables. It also improves the actual ordinary five-point ball-trace lower coefficient on two fixed parallel planes. It is NOT a matching upper bound for arbitrary two-plane physical ball stocks: general two-dimensional group rankings, or extra traces outside a witnessed scalar product, are not restricted by this method theorem.

## 1. Local depth paths and the scalar rank catalog

Take N affine functions f_i(x)=a_i x+b_i on the real line. Let c_j be the number of distinct strict lowest-j label sets as x varies. We can assume pairwise distinct slopes, no triple tie and, if desired, distinct crossing abscissas by an arbitrarily small perturbation: the finite original strict sets have positive margins at some witness coordinates, all preserved. The arguments below also allow simultaneous disjoint crossings with different score levels.

For each label i, let d_i(x) be the number of other scores below it at x away from its crossing points. As x increases this is a walk with downsteps (when another larger-slope line crosses upwards out of the set below i) and upsteps (the smaller-slope line crosses down into it). At any event interval it equals

  remaining number of downsteps + number of already processed upsteps.

Write u_j(i) (j≥1) for the number of membership components of label i in the strict lowest-j set, ignoring changes of the other selected labels. Thus these are components of the depth≤j−1 intervals, with membership continued through crossings that leave the label selected on both adjacent intervals. Every component begins either at −∞ or at one downstep from depth j to depth j−1. A fixed strict lowest-j set occurs on one interval because its cross comparisons are linear inequalities; it cannot disappear and later recur. Exactly one membership component is added at each rank-j crossing (a crossing whose two tied labels have exactly j−1 lower labels). There are j initial labels. Consequently

  a_j := c_j+j−1 = Σ_i u_j(i).

For any fixed label and integer r≥1, Σ_{j=1}^r u_j(i)≤r. Indeed, if its initial depth A≥r, no contribution starts at −∞, and downsteps ending at depth≤r−1 have distinct numbers of remaining downsteps in the range 0..r−1. If A<r there are r−A initial contributions and at most A downsteps total. Hence

  a_1+...+a_r≤rN.

A label that ever reaches depth zero has all its downsteps before that interval and all its upsteps afterward. Therefore it has u_j=1 for all j≤N and participates in at most two rank-j crossings for each j.

For every other label, u_2≤2. If u_2=2, the two depth-one event intervals have respectively (remaining downs, processed ups)=(1,0) and (0,1). Between them exactly one upstep then one downstep occur, since depth zero is never attained. Let v be the incoming line and u the outgoing line at the two events. Throughout their gap exactly u,v are below the owner i, with u lower at the first crossing and v lower at the second. Thus they exchange at one lower-envelope breakpoint, and i is the unique third-lowest line there. Such two-component owners inject into the c_1−1 lower-envelope breakpoints. If D denotes their number, then D≤a_1−1, while u_2 components from any non-top1 label contribute at most one extra beyond its first component. Using also u_2≥1 for top1 labels gives

  a_1≤a_2≤min(2N−a_1,N+a_1−1).

These are exact finite statements.

## 2. A sharp closed-form scalar tensor bound at k=4

For a table with at least four labels put x=a_1/N,y=a_2/N,z=a_3/N. They satisfy x∈[0,1], x≤y≤min(1+x,2−x), z≥0, and x+y+z≤3. For two independent scalar tables with m,l labels, the number of mixed four-sets in their product is exactly c_1^A c_3^B+c_2^A c_2^B+c_3^A c_1^B. Divide by ml and upper-bound c_j by a_j. The resulting bilinear function is x_A z_B+y_A y_B+z_A x_B. Coefficients nonnegative allow z=3−x−y. The (x,y) polygon's four vertices are (0,0),(0,1),(1/2,3/2),(1,1), hence the normalized three-vectors can be upper-bounded by convex combinations of

 (0,0,3), (0,1,2), (1/2,3/2,1), (1,1,1).

The bilinear maximum occurs at a pair of these vectors; their symmetric matrix of product values is

  [0, 0, 3/2, 3];
  [0, 1, 5/2, 3];
  [3/2, 5/2, 13/4, 3];
  [3, 3, 3, 3].

Thus at most (13/4)ml mixed four-sets can be obtained by any such independent scalar rank-table product, including arbitrary slopes/intercepts.

The earlier actual alternating weighted score lattice has limiting per-label profile (1/2,3/2,1,...), and the exact physical tensor realizes those mixed sets in two parallel planes. Therefore 13/4 is the sharp leading coefficient in ml for the method, or 13/16 in n² at balanced n=m+l. This is not an upper bound on additional physical trace sets outside the scalar catalogs.

## 3. A general path-profile relaxation with two geometric charging principles

Fix a maximum rank K. For a single label, retain the last K downsteps and the first K upsteps in their original chronological order. If either direction has fewer than K steps, prepend the missing downsteps or append the missing upsteps. The resulting path has K downsteps and K upsteps, begins at depth K, and ends at depth K. The complete vector of component counts u_1..u_K is unchanged. Indeed at low depth≤K−1 only the last K downsteps and first K upsteps can affect a component entry; prepended downsteps replace exactly the entries that started at −∞, while appended upsteps add none. Equivalently, for the truncated path u_j is its number of downsteps ending at depth j−1.

Call a simple gap in lowest-j membership (j≥2) a pair of consecutive up- then downsteps in the owner's crossing sequence, going from depth j−1 to j and back to j−1. These genuine gaps are preserved by the above truncation (no crossing between their two events is omitted at the stated depths; artificial endpoint steps add no such gap). Write g_j(i) for their count.

Every such gap injects into a rank-(j−1) crossing of the entire table: the j−1 strictly lower labels just before the first event and just after the second are distinct sets, since one incoming and one outgoing label are exchanged. At the event endpoints the owner's tied score exceeds every one of the j−1 lower scores. Hence some rank-(j−1) crossing between the events changes that lower set. At every coordinate inside the gap exactly j labels are strictly below the owner, which is thus the unique next-higher label (rank j+1) at the chosen crossing. Distinct gaps of one owner are disjoint, and distinct owners cannot charge the same crossing. Therefore

  Σ_i g_j(i)≤c_{j−1}−1≤a_{j−1}.

This general elementary relaxation can be used at every fixed rank K by enumerating finite paths of length 2K and imposing the displayed global inequalities. It is a necessary rank-profile model, not an assertion that every feasible profile is realized by a line arrangement.

For K=4 we add the following second charging constraint. Let C count labels with no top1 occurrence, one top2 component and two top3 components. Let E count labels with three top3 components. Then

  **C+2E≤2a_1.**

Proof: a label counted in C has minimum depth one, and its two top3 components are separated by one gap. If its unique min-depth-one interval is earlier than the gap, then there was exactly one remaining downstep at that interval (otherwise no downstep would be available to return to the later component). Its sole lower line L is on the lower envelope there, and that remaining downstep returns into the second top3 component at a rank-three crossing with L. If the minimum-depth interval is later than the gap, the symmetric argument gives its sole earlier processed upstep at the gap exit, again a rank-three crossing with a lower-envelope line. In either case one can charge to a rank-three crossing involving a top1-occurring label.

A label counted in E necessarily has minimum depth two: a depth-zero interval forces a monotone descent/ascent, and if a depth-one interval occurs, at most one gap is possible before or after it (indeed if its state is (1,0) all preceding steps are down, and only one downstep remains thereafter; the (0,1) case is symmetric). Three components of depth≤2 must contain the three states (remaining downsteps, processed upsteps)=(2,0),(1,1),(0,2), in that order. Each gap consists exactly of one up and one downstep (otherwise there would not be enough of the two remaining downsteps). In the first state at least one of its two below-lines is a lower-envelope line; both are still-unprocessed downsteps and the chosen one crosses at a rank-three reentry. In the last state at least one below-line is a lower-envelope line; both are processed upsteps and the chosen one crossed at a rank-three exit. Charge these two distinct events. Each charged crossing in either argument has one top1-occurring and one non-top1-occurring label, so at most one charged owner. A top1-occurring label participates in at most two rank-three crossings, as observed in Section 1. Summing proves the constraint.

## 4. Exact finite rational optimization at k=5

For K=4, enumerate all 70 paths with four down and four up steps. They give 20 distinct eight-component types (u_1..u_4,g_1..g_4); g_1=0. Let λ_h be the empirical frequency of type h, normalized across all N labels. These frequencies obey the simplex constraints λ_h≥0, Σ λ_h=1 and four linear inequalities

 Σ λ_h (g_2−u_1)≤0,
 Σ λ_h (g_3−u_2)≤0,
 Σ λ_h (g_4−u_3)≤0,
 Σ λ_h (1_C+2 1_E−2u_1)≤0,

where 1_C is 1 on type (u_1=0,u_2=1,u_3=2), and 1_E=1 on type u_3=3. The normalized four-vector is v=Σ λ_h (u_1..u_4). The two tables may choose completely independent feasible λ.

For completeness, this tiny finite optimization is an EXACT rational proof: at every vertex of the simplex intersected with four linear inequalities, the positive support S has size s≤5, and at least s−1 active inequalities independent with the simplex equation on that support. Otherwise a nonzero line direction supported on S preserving all active equations permits a sufficiently small bidirectional perturbation within the feasible region, contradicting vertexhood. Enumerate every support of sizes 1..5 and every choice of s−1 active inequalities, solve the square system by exact Cramer's rule, discard singular systems and solutions with any nonpositive supported weight or violated inequality. Every vertex is included; duplicates are harmless. Project to v, deduplicate exact rational vectors, and compare all ordered pairs by exact cross multiplication. The provided self-contained replay performs 42,504 candidate active-support systems, retains 173 feasible solutions and 130 distinct projected vectors. Its maximum is

 max_{v,w} (v_1 w_4+v_2 w_3+v_3 w_2+v_4 w_1)=22/5,

attained by the projected vectors (1/2,3/2,1,1) and (2/5,4/5,9/5,1) (either ordering). This enumeration uses a finite explicit relaxation proved necessary above, not a statistical fit. A bilinear function on two compact polytopes takes its maximum at a pair of vertices, by optimizing each argument in turn. Since c_j≤a_j, the exact five-set scalar tensor product in m,l labels is at most (22/5)ml. A small number of labels below rank four can be handled separately or by adding labels never appearing in the finite witness range; the leading method bound is for both groups tending large. No large-N rank asymptotics are assumed in proving the upper.

## 5. A new exact periodic rational rank profile attains the upper

Take f_i(x)=(x−i)^2+w_i (the x² term is common). In table A use periodic weights (0,2). In table B use period five weights

  (0,307,16,229,241)/100.

For general periodic nonnegative weights of oscillation W, the crossing of i and i+d lies at x=i+d/2+(w_{i+d}−w_i)/(2d). At another label i+h the difference in score at that crossing is

 h(h−d)+w_{i+h}−(1−h/d)w_i−(h/d)w_{i+d}.

For exterior offset h=−s or d+s (s>0), this is at least (s+d)(s−W/d); and for 0<h<d the disturbance term has absolute value≤W. Thus if d−1>W, every interior label is strictly lower and every exterior label strictly higher, so the crossing rank equals d. Exterior offsets s>W/d never tie or contribute to a low rank. For the period-five table W=3.07, only d=1..4 can contribute to ranks ≤4, and exterior offsets with s≥4 cannot contribute. Multiplying score differences by 100d gives exact integers. The rank table for each starting residue p=0..4 is

 d=1: 3,3,3,3,3;
 d=2: 1,3,2,2,3;
 d=3: 2,3,1,3,2;
 d=4: 4,4,4,4,4.

Each crossing has exactly its two tied labels (the direct integer difference check is included). The larger gaps have rank d and no triple ties by the preceding strict bounds. Thus the infinite per-label crossing-count vector at ranks 1..4 is exactly (2,4,9,5)/5. For the alternating table the previously proved analogous vector is (1,3,2,2)/2. Truncating to labels 0..N−1 removes only a constant number of relevant interior crossings of each residue/gap; their lower labels occur within bounded index distance. Every interior crossing gives one new strict rank set, since rank sets occur on intervals and cannot reappear. Witness coordinates can be chosen in [0,N−1] and strictly between consecutive relevant crossing positions. Their denominators are bounded by a fixed number (at most 2·100·M for M covering all relevant gaps), so a sufficiently fine fixed rational grid gives positive constant strict rank margin after subtracting x². It follows that c_j^A≥v_j N−O(1), c_j^B≥w_j N−O(1).

Use one actual physical coordinate scale H tending linearly with N, with sufficiently large fixed constants depending on the rational grid, and put

 P_i=(i,H+w_i^A/(2H),0),
 Q_i=(H+w_i^B/(2H),i,1).

At projected candidate center (x,y), the squared distances in group A equal f_i^A(x)+(y−H)^2+w_i^2/(4H²)−y w_i/H, and symmetrically in B with x,y exchanged. Since x,y∈[0,N−1], taking H large makes the error uniformly smaller than one quarter of the minimum strict score margin over all requested ranks. Thus every pair of independent scalar rank witnesses is simultaneously realized by the actual two projected distance rankings. Choose strict squared disk thresholds u,v in the two actual gaps. Then the literal sphere center (x,y,z) with z=(1+v−u)/2 and R²=u+z²=v+(z−1)² realizes exactly the union of the two required groups. All quantities are rational and R²>0.

The product count for k=5 has leading profile convolution

 (1/2)*1+(3/2)*(9/5)+1*(4/5)+1*(2/5)=22/5.

Hence for n=2N, these actual two-fixed-parallel-plane stocks have

  **b5≥(11/10)n²−O(n).**

For odd n one more distant label in either plane preserves the finite strict witness inventory. Similarities carry the construction to any two fixed distinct parallel planes. This improves the previous 13/12 physical five-trace lower coefficient. The method upper from Section 4 matches exactly. The new result is a sharp scalar tensor method constant plus an actual physical lower bound; it does not assert the unrestricted or two-surface actual b5 leading upper is 11/10.

## 6. Independent exact controls

The local replay uses 33 line tables, including 24 arbitrary integer-intercept tests and nine finite periodic tables from three distinct profiles. Every pair crossing is classified by exact integer affine score comparisons at its rational coordinate. Independently the full owner crossing path and its truncation are checked against the strict rank set inventory and all charging constraints; for smaller samples every strict rank set is enumerated at all crossing-interval midpoints. Each simple gap's witness crossing is checked explicitly for uniqueness of owner rank and no duplicated charge, including the rank-three charges for min-depth-one and three-component labels. The bilinear upper at both thresholds is tested over every pair of these real line tables. The exact support enumeration is separately executable from a fresh finite path generator and uses no physical replay numerics.

Six actual rational double-parallel-plane stocks with N=10,20,40,60,80,100 per group use the new period-five table and the old alternating table. Their score-crossing rank catalogs are independently computed in each finite table; their simultaneous actual projected ranks, rational voxel-scaled centers/radii and all physical sphere power signs are checked for each distinct requested five-set. The largest n=200 stock exhibits 42,665 distinct actual five-traces, with only fixed-order linear loss from the claimed leading coefficient. Exact controls do not count any additional unknown actual traces.

This package is independent of external (P), H(16,3), or unrestricted sharp upper claims. Its method-level upper proof uses only ordinary affine line arrangements, exact integer/rational finite enumeration, and the preceding elementary incidence charges.

Exact aggregate:
{
  "A": {
    "stocks": 33,
    "prodChecks": 2178,
    "n": 960,
    "rankTests": 1058272,
    "pairTests": 19904,
    "localChecks": 39808,
    "truncChecks": 960,
    "gapChecks": 270,
    "profileChecks": 231,
    "extraCharges": 164,
    "setsChecked": 171648
  },
  "B": {
    "stocks": 6,
    "n": 620,
    "witnessed": 93116,
    "physicalChecks": 15259620,
    "rankChecks": 191150,
    "rankWitnessChecks": 600200
  },
  "C": {
    "tested": 42504,
    "feasible": 173,
    "vertices": 130,
    "max": "22/5"
  }
}
