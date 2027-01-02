# Actual boundary double-pocket failures of full and high-only R-trie Kraft criteria

Both are genuine strict GP, full legal D=2 stocks with exactly one defective N=1 low bin (m=1), three fee-one low labels before the final zero anchor z of E=2, and high points in the two gaps between these fee-one labels. Both attain total weight D+1; neither is a counterexample to the desired combined high mass bound.

Use A1's R-only slope-word scan from leading-width-two-trie-obstructions: radial slope r_i is slope i→z; R pairs i<j have r_i>r_j. Process R edges in ascending actual slope, update incoming Rcup rank A_j and outgoing Rcap rank B_i, recording zeros/ones for each unit increment. For the full width2 stock the residual lengths are t_i+1−|W_i|; all labels on a common prefix branch would need secondary Kraft sum at most1 for that particular product rectangle allocation.

## 1. Full-stock R trie fails even in the three-low special case

P=[(-8,-32),(-7,92),(-6,53),(-5,66),(-4,14),(-3,-31)].
t=[1,2,1,2,1,0]; exact canonical E=[0,1,1,2,2,2], D=2. Full preanchor R words [11,10,10,0,0], residual lengths [0,1,0,2,1]. Branch 10 contains two labels with residual mass 1/2+1=1.5. Thus the old sufficient criterion does not automatically apply even to the special actual low-fee boundary.

## 2. High-only recomputed R trie also fails

P=[(0,-1040),(20,-460),(40,500),(60,1960),(80,-660),(100,320),(101,370),(120,-720),(140,-1120)].
t=[1,3,4,4,1,3,3,1,0]. Full exact canonical E,F and all legal ranks verified in the script.
Remove the three fee-one labels from the word scan, keeping high-only points and right anchor z. Recompute R words on this restricted actual geometry. A tempting stronger half-mass criterion would use residual lengths L_h=t_h−1−|W_h|, aiming for secondary Kraft ≤1 on all primary branches. Here W=[11,10,00,01,00], L=[0,1,1,0,0]. Branch 00 has residual sum 1/2+1=1.5. The actual total high mass is exactly 1/2; the residuals happen to be nonnegative, but the branch condition fails. Thus even dropping low labels and running a new R-only scan cannot be assumed to give independent branch budgets.

The exact script validates GP, original full D/E/F pair and endpoint ranks, low bins [1,1,2,1], connector word scans, and branch overload. The new proposed high-only branch criterion is false; original paired/weighted width2 boundary remains open beyond previously proved scopes.
