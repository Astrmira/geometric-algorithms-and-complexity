# Row-potential addendum: selected cost-one points and a terminal zero

The preceding proof requires t_i>=2 only for the charged regular points, not for its edge implications or tail lemma. It therefore extends to any legal table on a real no-four-cap stock with nonnegative costs satisfying the following exact conditions:

* Every regular point (y_i=max(b_i,s_i)<D, with e_i,b_i,s_i defined in the parent proof) has t_i>=2, or has t_i=1 and b_i<s_i.
* Tail points may have arbitrary nonnegative costs.

To prove it, consider a permitted cost-one regular point, so y_i=s_i=e_i-1 and b_i<=y_i-1. Since b_i>=0, the extra row y_i-1 exists and lies in [0,D-1]. For any previous point p counted in either M_(y_i) or M_(y_i-1), one has max(b_p,s_p)>=y_i-1>=b_i. Hence the edge p->i must be type 2 and e_p<e_i. Updating row y_i from its old maximum (<e_i) to e_i=y_i+1 raises its potential by at least 1/4. Updating row y_i-1 from its old maximum (<e_i) to e_i=(y_i-1)+2 raises its potential by at least 1/4 as well. Their sum covers the whole cost-one mass 1/2. This double charging does not count an increment twice: both increments belong to the single point update; different points use disjoint time increments. All other regular points have the original one-row charge. The unchanged tail group proof accommodates zero costs, including a terminal zero when e_last=b_last=D. A nonlast zero can never be a tail point because e=s<=D-v<=D-1. Thus the conclusion remains sum 2^(-t_i)<=D+1.

This removes only selected regular cost-one cases. In particular regular states e=b with t=1 and e=b+1 with t=1 are not resolved by this argument. No claim is made for arbitrary mixed costs.
