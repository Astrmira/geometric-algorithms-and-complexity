# Canonical disjoint role form of any superlinear marked family

## 1. Three roles, no width hypothesis

In an unrestricted cubic marked family let i denote the owner, B the new entering donor, and A the old outgoing donor. For a forward ordinary overlap, delta_B<delta_i<delta_A, so these are three distinct labels for each mark. Give every label one of three colors, independently uniformly. Keep a mark exactly when its owner has color 0, B has color 1 and A has color 2. The survival probability is exactly 1/27 for each mark, regardless of repetitions or dependencies across different marks. Some coloring therefore retains at least M/27 marks.

Let O,L,H denote the resulting actual sets of retained owner, new-incoming and old-outgoing labels, respectively, so these three sets are disjoint. Keep the original bank and the selected marks; this preserves every true equal width, ordinary boundary and combined-span inequality. Unused labels and untracked endpoint donors may remain, without belonging to any of the three actual role sets.

For counting only, delete all labels except O union H in the old bank. Every selected mark's actual old ordinary outgoing transition i->A remains a unique ordinary strict transition at exactly the same real time: the two tied polynomials are retained, all other retained polynomials were strictly above at the transition, and the difference has its original simple crossing. Thus the marked old exits give distinct O->H transitions of that restricted bank. Similarly the actual new switches B->i remain strict distinct L->O transitions in the new bank restricted to L union O. This counting deletion does not assert preservation of the other two old/new endpoints.

Both the number of old O runs and old H runs in the old restricted bank are at least the number M' of selected marks: each counted transition injects into its predecessor run and successor run, since each run has exactly one incoming and one outgoing boundary. The same holds for new L runs and new O runs in the new restricted bank. Applying the owner-subbank compression theorem separately gives

    M' <= min(
         L_O^old+2|H|,
         L_H^old+2|O|,
         L_L^new+2|O|,
         L_O^new+2|L| ).

Here L_S^bank is the intrinsic number of strict runs of the indicated bank with only role-set labels S. All strict runs are counted, including any isolated tie splits. No genericity or offset-level assumption is needed.

Consequently any family with M/N tending to infinity has a constant-proportion subfamily of genuine marks in which the owners, new-incoming donors and old-outgoing donors are three pairwise disjoint label stocks, and each stock's own envelope is itself superlinear in its own size in the indicated bank. The owner stock must be superlinear in both banks. More quantitatively, for every indicated role stock S, because its intrinsic strict run count is at most lambda_3(|S|), even when successive strict runs have the same owner (see the lemma below), a putative family of the maximal asymptotic order Omega(N(1+alpha(N))) requires each role stock to have size Omega(N).

This gives a useful normal form: a superlinear example cannot rely merely on one high-complexity owner bank with intrinsically linear donor role stocks; all three separated stocks must themselves supply high-complexity envelopes. It is a necessary condition, not a construction nor a universal linear bound.

## 2. All four boundary roles, with exact stock deletion

The two old boundary donors and two new boundary donors of an ordinary mark are four labels distinct from the owner; some of the four may coincide with each other. There are at most the fourth Bell number 15 equality patterns among these positions. Among M marks, one equality pattern accounts for at least M/15. Fix it, with r distinct donor-role classes (2<=r<=4, since old outgoing and new incoming donors always differ). Color every label independently uniformly with r+1 colors, one for the owner and one for each distinct donor-role class, and keep a mark when these r+1 distinct labels realize the assigned colors. This retains at least M/[15(r+1)^(r+1)] >= M/(15*5^5) marks for some pattern/coloring.

Now the role label stocks are disjoint except for the prescribed coincidences within a donor-role class. Keep only labels used by at least one retained mark in some role. This time every retained mark's owner and all four of its actual boundary donor labels remain. The entire old/new strict owner intervals persist, since deleting competitors preserves strict owner dominance on their interiors, and the retained simple ordinary switches at each endpoint prevent the intervals from growing through either boundary. The exact widths, shifts and disjoint combined spans remain unchanged. Thus this is an actual smaller cubic bank of the stated disjoint-role pattern, not merely a transition counting device.

For each role class R and each old or new boundary position it plays, delete all except O union R only for the indicated local transition count. The preserved distinct role transitions again inject into the number of R runs and O runs in this restricted bank, so

    M'' <= L_R^relevant_bank + 2|O|,
    M'' <= L_O^relevant_bank + 2|R|.

Hence every role stock must be intrinsically superlinear in each bank in which it plays a selected boundary role if the original family was superlinear. For the all-distinct pattern this yields five separated superlinear stocks, and it costs only a fixed factor in the hypothetical superlinear witness count. If the original superlinear family lies in a coincidence pattern, the conclusion instead concerns exactly that smaller number of role stocks; we do not assume all four donors are distinct.

The proof uses forward overlap and ordinary strict endpoint relevance for the reduction, not equality of widths beyond preserving it under full-role deletion. Consequently it cannot itself close the open problem, since forward-only superlinear examples exist.

## 3. Strict-run versus compressed DS3 length, including isolated ties

For any arbitrary bank of degree at most d, its number L of maximal open strict winner runs is at most lambda_d(N), the abstract compressed DS-d word maximum. This includes successive same-label strict runs separated by one or a range of non-strict points.

Choose one strict sample in each of the L runs. Between any pair of consecutive run samples having the same label i, choose a separator where some other polynomial is no larger than p_i (lower-envelope convention). Such a point exists, since otherwise the two samples belonged to the same strict interval. Give all coefficients' constant terms independent continuous uniform perturbations in a sufficiently small symmetric interval. All original strict samples retain their winners; finitely many chosen separator points have a unique strict winner almost surely. Whenever the chosen competitor is strictly smaller than i its inequality persists if the perturbation is sufficiently small. Whenever it ties i, its constant perturbation is smaller than i's with probability 1/2. In either case the chance that the separator now has a different strict winner than i is at least 1/2.

Form the ordered sample sequence of original strict samples plus the selected separators that have a different winner from their bracketing common label. Each originally different-label adjacent pair contributes one compressed transition, and each successfully separated same-label adjacent pair contributes two. These contributions do not interfere with one another: the original samples remain and every inserted separator differs from both of its equal neighbors. If X original adjacencies differed and Y had equal labels, the expected number of compressed transitions is at least X+Y=L-1. Therefore some perturbation produces a strict sampled compressed word of length at least L. Any pair of its labels alternates at most d+1 runs, because otherwise their polynomial difference has more than d distinct real roots. This proves L<=lambda_d(N). Importantly this random perturbation is in unrestricted polynomial space; it is not an assertion that a prescribed coefficient-rank subspace survives independent constant perturbations.

## 4. Exact control

The independent replay reads the six previously archived genuine rational 10-label forward-overlap hard stocks (T3640). These are intentionally forward-only controls, not equal-width lower witnesses. It reconstructs their full exact old/new comparison root catalogs and all strict open root-cell winners, determines disjoint fully interior forward pairs with the earlier exact rational interval tests, and for every subset of labels independently reconstructs the literal restricted word by selecting the lowest retained polynomial in each exact root cell. Since pair roots are simple and globally separated, this gives all strict switches in the restricted bank, including newly exposed labels, not merely the filtered original winner word.

For all 3^10 colorings of each stock it checks the exact total survival count M*3^(N-3), computes the maximum selected subfamily, and verifies every kept actual old-out and new-in switch persists at its original root event after the counting deletion; it checks the four intrinsic-role bounds against the reconstructed restricted words. It also exhaustively tests the full-role colorings for the retained-donor pattern (three distinct labels, since the old/new donors coincide on each side), and confirms whole-run boundaries survive the full-role deletion. The sample loop retains only genuinely strict forward-disjoint pairs, not synthetic abstract words.

The tie-perturbation lemma has a separate true isolated-tie rational control, check-ties.py. Two explicit cubic owners and one to five Hermite donor cubics cut two isolated tie gaps per donor without owning any open interval. All permutations of independent infinitesimal constant ranks are checked by exact rational comparisons. The expected compressed sample length is exactly the original strict-run count, as predicted; some choices exceed it. This uses the earlier owner-compression sharp tie stock, not synthetic winner sequences.
