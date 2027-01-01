# Binary sibling-pruning conjecture fails for actual weighted equality tables

A tempting structural strengthening of the weighted path-dual inequality was the following: every equality table of positive maximal fee T has two distinct maximal-fee labels such that deleting one entirely from the geometric stock and decrementing the other fee by one leaves D unchanged. The total mass stays exactly fixed by the dyadic identity 2*2^(-T)=2^(-(T−1)); if the conjecture held, weighted equality tables could be recursively pruned like full binary prefix trees down to a zero-fee core. This is a natural but false structural conjecture, not a failure of the mass bound.

Take six genuine GP integer points with x=0,...,5 and
   y=(9153,8738,269,9175,8268,9822),
fees
   t=(0,1,2,1,2,1).
The exact weighted maximum original D is 2, and total mass is 3=D+1. The only maximal-fee labels are indices 2 and 4. Deleting index4 and decreasing index2 fee from2 to1 gives new D=3; deleting index2 and decreasing index4 also gives D=3. Thus neither possible ordered sibling prune yields equality, despite preserving total mass.

For context, deleting one of the two old labels cannot increase any geometric rank; decreasing the surviving fee by one can raise any retained path score by at most one. Therefore the observed increase by one is the strongest possible obstruction to this particular pruning operation. It shows the actual equality's dyadic weight arithmetic need not correspond to a physical sibling deletion preserving its convex rank budgets.

Independent discovery search found many equality tables through n5 with such a prune, then this n6 negative. The exact replay verifies the actual geometry, full D by independent longest path and all subsets, and both pruned maxima. No universality or minimality at n6 is claimed from random search.
