# Strengthened D3 deletion obstruction: arbitrary reoptimization of labels

The prior D3 binary-shift counterexample remains a counterexample even when the remaining labels are completely reoptimized from scratch; no condition linking old and new E/F is needed. Take the same seven actual GP points x=0,...,6, y=(0,10,49,50,52,55,59), costs t=(0,0,2,2,1,1,1), total mass exactly 4, minimum D=3, actual cap rank at most two.

For any remaining subset I with inherited costs, first recompute all actual cup and cap ranks on I. Order I by x. Its coordinatewise minimum feasible E for fixed t is precisely the forward recurrence
[
E_j^{min}=\max\left(u_j,\max_{i<j}(E_i^{min}+H_{ij}-1-t_i)\right).
]
Indeed all legal E satisfy these inequalities, and forward induction gives componentwise dominance. For these minimal labels the minimal D is exactly max(0,max_j(E_j^{min}+v_j-t_j)). Taking F=D+t-E produces a legal table and any legal table must have at least this D.

There are exactly 21 deletion subsets including the empty set of mass at most 1, as before. For each one, the exact replay recomputes the actual restricted ranks and both quantities in the recurrence. Every one has minimum D exactly 3, not merely an obstruction to a binary shift. To make the lower certificate independently readable, the replay extracts a maximizing path via predecessor pointers: its start contributes u, the consecutive endpoint edges contribute H-1, the final vertex contributes v, and all selected vertices pay their inherited t. The score is exactly 3 in every case. Labels realizing D=3 are also checked after each deletion.

Thus no deletion of mass at most one can reduce D by one while retaining these costs, **even under completely arbitrary reassignment of the labels**. This closes the universal one-step deletion-and-relabel strategy, not the original weighted or coefficient conjecture. Methods deleting more mass, modifying costs, or combining stock with other geometry are not ruled out.
