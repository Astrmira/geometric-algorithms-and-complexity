# A4: non-through target-shadow and hierarchical special-role forests

## Scope
Two new sufficient mechanisms for genuine downward pair-cap depth constructions. The first removes the need to treat a target's anchor as a full paid group in unrelated tangent caps. The second removes the earlier restriction that a target cannot also serve as a special source, by recentering its clone group around a negative offset and separating successive scales. The role graph is a directed forest (each nonroot has one incoming anchor; no cycles). There is an additional half-grandparent fee for a nonroot source unless a specific root-line alignment excludes that group entirely. These are local construction ingredients and exact physical controls, not a new numerical unrestricted delta_down bound.

## 1. The general centered family
Take distinct macro projections P_i with heights Z_i and positive masses w_i. Root i has nonzero tangent tau_i and scalar kappa_i, with centered macro (bar P_i,bar Z_i)=(P_i,Z_i), centered slope bar kappa_i=kappa_i and offset t0_i=0.

For nonroot i whose parent a is already defined, prescribe the **actual**, slightly shifted, tangent
    tau_i=bar P_a−P_i, kappa_i=bar Z_a−Z_i.
Choose a negative offset t0_i and define the centered macro
    bar P_i=P_i+t0_i tau_i,
    bar Z_i=Z_i+kappa_i t0_i+t0_i²,
    bar kappa_i=kappa_i+2t0_i.
For any centered signed parameter s,
    Q_i(t0_i+s)=(P_i+(t0_i+s)tau_i, Z_i+kappa_i(t0_i+s)+(t0_i+s)²)
             =(bar P_i+s tau_i,bar Z_i+bar kappa_i s+s²).
This is an exact recenter identity. Each group has m even, equal-mass clones at distinct symmetric nonzero centered parameters s, with m/2 of each sign.

For fixed m and scale epsilon→0, pick radii by forest depth: roots have s=O(epsilon), nonroots at depth h have t0=−epsilon^{b_h}, s=epsilon^{a_h}(2k−m+1), k=0,...,m−1, where a_h>b_h, a_0=1, b_1=3, and b_{h+1}>a_h+b_h, e.g. a_h=b_h+1 and b_{h+1}=a_h+b_h+1. Thus all uncentered t=t0+s are strictly negative at nonroots, while the group is exactly symmetric in its own centered s. For any child j of i, t_j is small compared with |s_i|; if i is nonroot, |s_i|+|t_j/s_i|=o(|t0_i|). All macro centers and tangent vectors tend to their original limits; distinct groups remain physically separated.

## 2. Target-shadow tangent at an anchored group
Let j anchored to i. Consider a macro gradient g0 on the limit equality/tangent line
    g0·(P_i−P_j)=Z_i−Z_j.
Let a requested other macro k≠i,j have strictly lower affine score than j, i.e. Z_k−g0·P_k<Z_j−g0·P_j. Declare a paid set M (excluding i,j but including k) so all l∉M union {i,j} are strictly above this plane. Paid labels need not all be strictly below, provided their entire mass is charged.

For selected target clone Q_j(t), choose actual gradient g converging to g0 with
    g·tau_j=kappa_j+2t,
and take the plane through Q_j(t). There is always such a g by shifting g0 parallel to tau_j, since tau_j is nonzero and tends to its limit value. The target excess at every clone is (t'−t)² exactly, so only the selected target belongs to its group. All of k's group is strictly inside and undeclared outsiders are strictly outside for small scale by finite macro clearance. At its anchor CENTER (bar P_i,bar Z_i), exact excess is
    C=t²−2t>0,
because tau_j=bar P_i−P_j and kappa_j=bar Z_i−Z_j. Thus the excess at a centered anchor clone s is
    C+(bar kappa_i−g·tau_i)s+s².               (1)
If (1) is nonpositive only one sign of s is possible: s²+C>0, so the linear term must be negative. Hence at most half of the symmetric anchor group belongs to the cap, with ties counted. The **shadow fee** is
    w(M)+w_i/2+w_j/m.
It covers every selected pair from j,k. No requirement that g0 lie on the anchor's source tangent line. The anchor need not serve a special edge to j in this particular pair witness. The mode is meaningful even when k is not a special-role leaf.

Variant: if f_k(g0)=f_j(g0) also and the directions tau_j^0 and P_k−P_j are independent, solve actual gradient by the tangent condition and the condition of passing through the two selected j,k clones. The same positive anchor excess and target square hold exactly, and g→g0. Charge k's entire group and every declared paid macro. This handles through-other cases as well. In generic 3D macros a slight move along the anchor equality line to the side where k lies strictly below gives the non-through version when other outsider comparisons are strict.

## 3. Special edge with a centered source which may itself be a target
Take a forest edge i→j. Let the limit chosen gradient g0 solve
    g0·(P_i−P_j)=Z_i−Z_j,
    g0·tau_i^0=kappa_i^0,
where the root limit is its fixed tangent and nonroot limit is P_a−P_i,Z_a−Z_i for parent a. The two directions are required independent. Thus if i is nonroot, g0 necessarily **also ties its parent a**. Let M be the declared paid set disjoint from i,j and, if present, a; all other macros must be strictly above. Other macro ties can be included in M at full cost, never silently excluded.

For selected centered source s (nonzero) and selected uncentered target t (strictly negative) take gradient g solving
    g·tau_j=kappa_j+2t,
    g·tau_i=bar kappa_i+s+C/s,
    C=t²−2t>0.
The real linear system is nonsingular at small scale, and g→g0 since s,C/s→0. Take the plane through Q_j(t). Target siblings have excess precisely (t'−t)². Centered source i has excess C>0, and any centered source clone s' excess is precisely
    C−(s+C/s)s'+(s')²=(s'−s)(s'−C/s).
The two roots have the same sign. Hence selected source included and at most half its group included. Undeclared outsider clusters stay strictly excluded by their finite macro margins.

If i has parent a, this parent's CENTER excess is exactly
    R_a=C+t0_i²−2t0_i−(1−t0_i)(s+C/s).       (2)
Indeed bar P_a−bar P_i=(1−t0_i)tau_i and bar Z_a−bar Z_i=(1−t0_i)kappa_i−t0_i². The negative offset dominates |s|+|C/s| by the chosen depth exponents, so (2)>0 uniformly for the finite parameters. Parent a's centered clone s_a then has excess
    R_a+(bar kappa_a−g·tau_a)s_a+s_a².
As in (1), at most half the parent group is included. The general special fee for a nonroot source is
    w(M)+w_i/2+w_a/2+w_j/m;
for a root source omit the parent term. These fees count every possible tie correctly. This extends role compatibility from disjoint source/target sets to arbitrary rooted directed forests with suitable macro witness conditions. It does not allow directed cycles: the required strict scale inequalities were chosen in depth order.

### Root-aligned parent can be entirely excluded
If i is depth one, a is its root parent, and additionally g0·tau_a=kappa_a (the root's fixed tangent line contains the outgoing triple gradient), then all root-parent clones are strictly outside. Here tau_i,kappa_i are exactly the original differences to the fixed root macro. The first child tangent system changes by O(|t0_i|) in coefficients/RHS, and the source RHS differs from kappa_i by 2t0_i+s+C/s=O(|t0_i|); its inverse is bounded at g0. Thus g−g0=O(|t0_i|). The alignment gives bar kappa_a−g·tau_a=O(|t0_i|); its product with any root clone parameter O(epsilon) is o(|t0_i|). Meanwhile (2) is asymptotic to 2|t0_i|. Hence every root-parent excess is positive, and the special fee drops to w(M)+w_i/2+w_j/m. This improvement is stated only for a root parent; we do not omit the larger ancestor contribution in deeper levels without a new estimate.

## 4. Use in a full pair-stock construction
Ordinary cap modes with strict macro outsiders, or the independent tangent modes already established, may be mixed with Sections 2–3; the actual centered tangents must be the common choices at each macro. Each distinct macro pair needs an admissible chosen witness. Every same-cluster pair needs its own full-cluster cap budget (automatic for paraboloid macros by their strict exposing supports, costing w_i). If all chosen limiting fees, including all paid tied macros and any half-anchor/grandparent fees, are at most b, then for each even m one sufficiently small common scale realizes all physical witnesses at cost ≤b+max w_i/m. Strictify each finite closed cap only after construction, with intercept increment below all its positive excluded residual gaps. This is a sufficient theorem only; role compatibility, all macro pairs and all same groups must still be checked before using it to improve delta_down.

## 5. Independent actual chain/shadow control
The replay uses four planar paraboloid macros
    A=(-4,0), B=(4,0), C=(0,-1), D=(0,20)
with heights 16,16,1,400, and forest A→B→C (D a separate root). A tangent tau_A=(0,1) has slope kappa_A=0 or 15. The chain offsets/spreads use eta=10^-3: A,D symmetric eta; B offset −eta³, symmetric spread eta⁴; C offset −eta⁸, symmetric spread eta⁹. The actual tangents of B,C use their parents' actual recentered positions.

For incoming AB special, the macro gradient is (0,kappa_A); C is strictly paid for slope 0 and tied-and-charged for slope 15; D is strictly outside. For outgoing BC special, the limiting gradient is (0,15), tying A,B,C, with D strictly outside. A is the extra root parent; slope 15 aligns its tangent, and slope 0 does not. These actual nondegenerate source/child direction pairs are solved with exact rational arithmetic. The third mode is non-through shadow at B anchored to A, serving all of C with macro gradient (0,0), D strictly outside. It computes actual tangent gradient and every clone comparison.

Across eight actual stocks (each slope 0/15, m=2,4,8,16), all 1360 special source-target pairs and 680 shadow witnesses, 112,320 physical point-plane comparisons, 18,720 exact source identities, 28,080 target-square identities, 18,720 parent-polynomial identities, 74,748 assertions. All selected AB caps have maximum actual count 3m/2+1; BC maxima are m+1 for root slope 0 (its root-parent maximum m/2) and m/2+1 for slope 15 (root parent always completely excluded). Non-through shadow B→C maxima are m+1 for slope 0 (anchor always excluded) and 3m/2+1 for slope 15 (anchor maximum m/2). Thus both half-parent and fully excluded aligned-parent cases are genuinely exercised and verified. The stock is a local mode control, not an all-pairs improved global example; remaining unrelated macro pairs would need their own admissible witnesses before a common budget theorem is asserted.

## 6. Limits of numerical experiments
Exploratory fixed-line X28 weight/mode optimization with the new half-anchor option over 160 restarts produced no improvement over 136/635. Uniform nine-macro pattern tests found no feasible role assignment at the strictly sub-2 full-label budget in the tested six stocks, even with target-shadow coverage. Neither observation is an impossibility theorem for arbitrary configurations or weighted variant spaces. The new mechanism may support future all-pair certificates, but the known unrestricted upper 16/75 is not changed by this packet.
