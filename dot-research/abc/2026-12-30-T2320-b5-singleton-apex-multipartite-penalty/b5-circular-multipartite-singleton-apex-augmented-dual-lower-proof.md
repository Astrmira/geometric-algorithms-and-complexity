# General singleton-apex lower via an augmented region tree

## Statement

Keep a feasible complete k-partite circular disk demand (k>=3), no new direct old comparisons, with distinguished universal singleton-color apex Z. Require its actual word to contain exactly one direct hidden contact. Its prescribed split chords and long unsplit empty-cap chords give the full region dual tree T as in the ordinary lower theorem. Let F_Z be the original split-region vertex containing Z (Z does not itself lie on a split chord of a different color).

Create T^+ by adding **one additional distinguished leaf edge** at F_Z, representing the mandatory singleton-apex leaf in a regional tree construction. This is only a marked combinatorial leaf, not an actual new chord joining old roots or an extra paid pair. Put

    B^+ = B(T^+) = sum_F max(0,d_F+L_F+1_(F=F_Z)-2).

Thus B^+ is B or B+1, increasing exactly when d_(F_Z)+L_(F_Z)>=2. As in the ordinary theorem let H_L be the split-color chords having a long run. For a singleton-apex realization with paid budget t and slack x=t-(k-1), the following stronger necessary condition holds:

      there exists D consisting only of original split edges,
      H_L subset D, |D|<=x, B(T^+/D)<=x.

Neither an original long unsplit cap edge nor the new distinguished apex leaf edge may belong to D. This is an unrestricted actual lower for the specified singleton-apex word model. Consequently the exact loss/prefix-length inequalities of the split-only eligible-leaves theorem apply to T^+, with **both** cap and marked apex leaves ineligible. In particular x>=|H_L| and x>=ceil(B^+/2). If B^+>0, let e^+ be the number of eligible leaves, and order the residual lengths of their edge-disjoint pendant paths (to the first degree>=3 vertex), deleting mandatory H_L edges from those lengths. For x<B^+ one needs B^+-x<=e^+ and

             |H_L| + sum of shortest (B^+-x) residual lengths <= x.

For singleton split runs the known actual regional tree construction, with apex Z now prescribed a leaf, gives the upper t<=k-1+B^+. Therefore if e^+=0 or every eligible pendant path has length at least B^+, this upper is exact (also trivially exact when B^+=0). Whenever the corresponding ordinary price k-1+B is already known exact, and both bounds here attain B^+, the singleton penalty is exactly B^+-B. The primitive contiguous-block result and the sharp ordinary t=k-1 case are special cases of this refinement.

## 1. Bad-color accounting while preserving the original singleton apex

Let Z directly require p, with its mate q. Every other root conflicts Z and therefore forces q; none forces p, so F_p is exactly the apex singleton color. We can start the independent force-group conditioning process by selecting this h=p, deleting Z and conditioning q. Any additional fixed pairs consumed in this whole-color step use the corresponding slack, and no split color is thereby marked bad. The rest of the ordinary slack bad-color argument applies to the remaining complete (k-1)-partite graph, whose retained order is noncrossing. If only two colors remain, directly use the two-color final-stage argument of that theorem. Thus at most x original non-apex colors are bad, and every good non-apex original color has a common distinct originally contacted actual pole. Every split color with a long original run must be bad by the original full-color gap-star obstruction: even if after deleting Z a run has merged, its hypothesized common pole across all original roots would contradict that original geometry.

Keep D as just the bad split-color chord edges (including H_L). As in the ordinary split-only refinement, retain two representatives for each good split color at its distinct common pole, one for each bad split, two consecutive roots for every long unsplit color (whether good or bad), and each singleton old root, **including the original apex Z**. Here selecting cuts uses what the conditional peeling reveals about the original actual common contacts; we do not remove any paid pairs or apex from the original network in the subsequent localization. The good split physical crosscuts induce the split dual with D contracted. All other selected roots are uncut, and long unsplit groups remain consecutive within their region.

## 2. Region localization with the singleton apex preserved

Apply the earlier physical signed gate-localization lemma to the selected split crosscuts. Every region has its exact local contiguous-block multipartite demand, using only actual pairs whose matching interiors lie in that region. All non-cut old endpoints start and end in their own region; for crosscut-gate endpoints the only allowed outside prefix/suffix is shortened at its original direct common-pole contact. No direct old comparisons are introduced.

The local region R_Z containing Z retains its original single p contact and its paid pair. Indeed Z is an uncut singleton root, and the plane contact Z--p lies in the unique region at that old site. The pole p cannot be the common direct pole of another color (all other words force q and could not also directly require p). The actual matching edge p--q lies in the same region as p, even if q may be a pole on one of its boundary crosscuts. Every original Z conflict route begins with Z--p, matching p--q, and the localization at its possible other gate endpoint introduces no new Z contact. Thus its local exact graph has the singleton apex word {p}, not merely some forced sign.

In a local region R, let d_R be incident retained split chords, L_R the native long unsplit doubled groups, and k_R its number of distinct local colors. For R!=R_Z the ordinary contiguous-block lower is

                      t_R >= k_R-1+max(0,d_R+L_R-2).

For R_Z the previously proved exact singleton-apex contiguous lower gives

                      t_R >= k_R-1+max(0,d_R+L_R-1).

If the apex region has just one color the latter is a trivial nonnegative lower; if two colors it is the ordinary one-edge chromatic lower (at most one long other color), so no small-case exception is needed. All matching pairs are assigned uniquely by their matching-edge interiors. Summing the k_R-1 terms gives k-1, as in the ordinary split-only proof. The extra leaf at R_Z increases its original degree count by one, exactly reflected by the extra local correction. All uncut long unsplit cap contributions remain. Consequently

                       t >= k-1+B(T^+/D),

proving the marked-tree condition.

The usual contraction identity B(T^+)-B(T^+/D)=sum of min(original branching excess, original leaf count) over the contracted components applies. A cap leaf or the extra apex leaf cannot belong to a contracted component containing its neighbor (its unique incident edge is not in D), so no lost branching unit is charged to those leaves. The other charged leaves have their entire edge-disjoint pendant paths in D; mandatory H_L edges are already counted in |D| and residual path lengths supply the remaining necessary cost. This is exactly the proof of the refined lower stated above.

## 3. Upper and exact composition consequences

In the regional actual trivalent-tree construction, mark one additional necessary local leaf: the original apex Z in its own region. Color Z is singleton and has no proxy cost. A region F now has d_F+L_F+1_(F=F_Z) prescribed leaves before optional extra leaf choices; its number of trivalent Steiner vertices is max(0,that count-2). Its ordinary degree-one color gadget at the apex has exactly its single contact. When all split runs are singleton, total paid cost is k-1+B^+, with exact projection by orienting the global actual tree toward a positive color or setting hidden values zero. If any long split run remains, the separately proved paid proxy upper k-1+B^+ plus the number of long split runs still applies, not an exact claim.

When the lower equals B^+ (e.g. no eligible leaf in T^+, or all eligible pendant paths have length at least B^+ and there are no mandatory long split edges), the singleton optimum is known exactly. Combining with ordinary exact tree families and the earlier universal-apex component composition formula yields exact ordinary and singleton prices for arbitrary unions of such feasible multipartite components around a common apex. These are specific computable geometric local optima, not a claim to solve the local prices for arbitrary graphs. In particular when every original split region leaf has some long unsplit color, both T and T^+ have no eligible branch-reducing leaf, so ordinary and singleton prices are both exact; the difference is one precisely if the apex's region has d_F+L_F>=2.
