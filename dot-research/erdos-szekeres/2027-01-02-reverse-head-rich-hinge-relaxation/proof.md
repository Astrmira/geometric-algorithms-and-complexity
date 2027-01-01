# Exact path relaxation for existence of a head-rich stretch table at fixed fees

This is a structural reformulation of the existing head-rich hinge sufficient condition in experiments/erdos_szekeres_20261231/hinge.md. It isolates a precise weighted path relaxation and identifies why a naive interval-stabbing reduction does not close the original stretch inequality.

Use an actual GP stock in original x order; U_ij,C_ij longest cup/cap step counts, H_ij=U_ij+C_ij, u_i=max_{k<=i} U_ki, v_i=max_{j>=i} C_ij, diagonal ranks zero. Given fixed nonnegative integer fees t_i, write
  W_ij=H_ij−1,
  J_ij=max_{i<=k<=j}(C_ik+U_kj),
  K_ij=max(W_ij,J_ij) for i<j.
A weighted ordered path score with transition matrix L is
  u_first + sum consecutive L_ij + v_last − sum written t_i,
including empty score zero. Let D_W (original path dual), D_K be the maxima.

## Theorem: exact minimum head-rich legal budget

The minimum integer D admitting nonnegative E_i,F_i with E_i+F_i=D+t_i, E_i>=u_i,F_i>=v_i, all original stretch inequalities F_i+E_j>=D+H_ij−1, and all reverse leftover sums r_i+s_i>=D, is exactly D_K. Here the actual leftover ranks are
  r_i=min_{j>=i}(E_j−U_ij), s_i=min_{k<=i}(F_k−C_ki)
as in hinge.md.

Proof: for every i, r_i+s_i>=D is equivalent to every choice k<=i<=j satisfying
  F_k+E_j>=D+C_ki+U_ij.
If k=j=i this is just t_i>=0. Taking all intermediate i gives the J constraints. Combining them with legal W constraints gives exactly E_j−E_i>=K_ij−t_i for all i<j. Together with start/end bounds E_i>=u_i and E_i<=D+t_i−v_i, these are a finite acyclic longest-path feasibility system. Its least prefix vector is
  E_j=max(u_j,max_{i<j}(E_i+K_ij−t_i)).
The terminal inequalities hold iff D>=max(0,max_j(E_j+v_j−t_j))=D_K. Then F_i=D+t_i−E_i has all required properties, and necessity follows by summing along paths. Thus exact minimality.

By the existing head-rich theorem (hinge.md), for this K-table the full shifted coefficient inequality z_A<=w_A holds at D=D_K and hence the weighted mass bound
  sum_i 2^(-t_i)<=D_K+1.
The gap D_K−D_W is exactly the additional relaxation cost from requiring every leftover head to be long enough, not an assertion that it vanishes. For each bad transition where J>W, pick a maximizing intermediate k. Necessarily i<k<j since for k=i,j the individual chain count is <=H_ij−1. Splitting that connector into i,k,j written labels shows
  W_ik+W_kj >= C_ik+U_kj=J_ij
because the other chain at each pair has at least one edge. On an optimal K path, every such intermediate k is internal to its own connector interval, distinct across different connectors, and was not originally written. Inserting them all into the W path therefore loses at most the sum of their fees. In particular D_K=D_W if a maximizing K path has zero-fee maximizing pivots for all its nontrivial J improvements. More generally
  D_K−D_W <= min over optimal K paths and maximizing pivots of sum of pivot fees.
This is an exact structural localization of the relaxation gap, not the weighted theorem at original D_W.

## Interval stabbing shortcut is false

In the canonical K-table every head-rich label can be assigned any removed-H head composition g in the integer interval
  L_i=[max(0,D_K−s_i), min(D_K,r_i)].
For any chosen g, all labels whose interval contains g can strip that same head composition and satisfy the ordinary Kraft inequality in remaining lengths t_i (existing hinge proof). Thus covering all these intervals with m points would give sum_i 2^(-t_i)<=m.

It is tempting to assert their minimum stabbing number <=D_W+1 and hence solve the original target, but this is false even at an actual four-point equality. Use x=0,1,2,3 and y=(9221,5812,460,6887) (GP), fees (0,1,1,0). Exact original D_W=2, K-relaxed D_K=3. Canonical K budgets E=(0,1,2,3), F=(3,3,2,0), leftover r=(0,1,2,3), s=(3,2,1,0). The allowed intervals are four different singletons 0,1,2,3, requiring four stabbing points >D_W+1=3. Actual mass is 3, equal to the target, not a violation. The two middle groups each carry half weight; a sharper argument would need to merge or compensate such partially occupied groups, not cover intervals only by their unweighted presence.

This same example has canonical reverse words 000,1000,1100,111 (synthetic heads H before V), suffix after three stripped head bits empty,V,V,empty. Thus simply requiring a coloring into D_W+1 classes with pairwise distinct suffix words also fails: both one-bit suffixes coincide and both empty suffixes conflict with every suffix. A proof must redistribute available word/composition resources rather than treating the chosen head stripping as immutable.

## Native exact replay
`python3 verify.py` exited 0. 1,598 actual GP fee tables, 104 positive head-rich relaxation gaps (max gap two), 74 stabbing failures. 1,595 explicit maximizing K path reconstructions and219 true bend pivot insertions verified the quantitative gap bound. 562 literal minimal-budget checks at D_K−1 (including46 legal W-only tables whose head-rich condition failed) verified exact minimum. The explicit stabbing equality and actual reverse suffix words replayed exactly. Results.json has the counts.
