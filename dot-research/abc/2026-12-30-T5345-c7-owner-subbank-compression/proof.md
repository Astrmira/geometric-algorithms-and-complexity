# Owner-subbank compression for unrestricted cubic envelopes

## Proposition

Let a finite bank of real polynomials of degree at most three be partitioned into owner labels O and donor labels D, with |D|=n. A strict run of one label is a maximal nonempty open interval on which that polynomial is strictly larger than every other polynomial in the relevant bank. Count all runs, including separate strict intervals of one owner whose only separation is an isolated non-strict tie.

Let L_O be the number of strict runs in the owner-only bank. The number of owner strict runs in the entire bank is at most L_O+2n. No genericity, distinct leading coefficients, restriction on donor coefficients, or equal-width hypothesis is needed. The coefficient 2 is sharp, even with precisely two cubic owners having L_O=2 and arbitrary n distinct cubic donors. For degree at most two, the same argument gives L_O+n.

## Proof of upper bound

Each full-bank strict owner run is contained in a unique owner-only strict run of the same owner. There are finitely many such runs: nonidentical pairwise differences have at most three real zeros, and identical polynomial labels cannot win strictly together. Within every owner-only run containing k>=1 full owner runs, choose a sample in each full run and one separating point between every two successive chosen samples, where some donor is at least the common owner. Such a point must exist: otherwise the owner wins strictly throughout the joining interval, contrary to distinct maximal runs. Other owners are strictly below throughout this owner-only run.

Call the k-1 selected separating points its charged gaps. These gaps are globally time ordered, and each has its own left and right strict owner sample within the owner-only run. Distinct gaps have disjoint interiors, although neighboring gaps inside one run may share an intervening strict owner sample.

To select authentic strict donor labels even at isolated ties, increase every donor's constant coefficient by a common sufficiently small positive amount, then choose arbitrarily small individual constant perturbations. At every chosen sample of an owner the original strict inequalities have a positive margin, so all are retained. At every charged gap some donor is now strictly above its owner (and thus all owners). Avoid finitely many donor-equality affine hyperplanes on the perturbations at those gap sample times; consequently one donor wins strictly at each. The perturbation changes neither the owner-only bank nor the list of charged gaps being counted.

No donor can be selected at three charged gaps. For its middle gap, let i be that gap's owner. In chronological order there are five strict samples j,i,j,i,j: first donor gap, left owner sample of middle gap, middle donor gap, right owner sample of middle gap, third donor gap. The middle gap's flanking samples lie strictly between the outside gap points by their ordering (even if within one owner-only interval). Thus the nonzero difference p_j-p_i has four distinct roots by the intermediate value theorem. This contradicts degree at most three. There are at most 2n charged gaps. The number of occupied owner-only runs is at most L_O; adding the extra runs counted by gaps proves the proposition. For degree at most two, if the same donor were selected in two distinct gaps, take the first gap's two flanking owner samples, then the second donor gap. The strict alternation i,j,i,j would force three roots, so there is at most one gap per donor.

## Sharp construction: genuine open winning intervals

Write
F_1(t)=(t+1)^2-(3/4)(t+1)^3,
F_2(t)=(t-1)^2+(3/4)(t-1)^3.
Their difference is -t/2-3t^3/2. The owner envelope is strictly F_1 on t<0 and F_2 on t>0, so L_O=2.

Choose n distinct rational eta_j sufficiently close to 0, let a_j=-1+eta_j and b_j=1+eta_j, and let g_j be the unique cubic of degree at most three with the four Hermite conditions
g_j(a_j)=F_1(a_j), g_j'(a_j)=F_1'(a_j),
g_j(b_j)=F_2(b_j), g_j'(b_j)=F_2'(b_j).
These data are rational. The fixed endpoint separation b_j-a_j=2 makes the solution continuous in eta_j. At eta=0 all four values are zero, hence g=0. For all eta sufficiently small, g_j-F_1 has double root a_j and its remaining root lies near the distinct positive root 1/3 of -F_1; its cubic leading coefficient is positive. Accordingly g_j-F_1 is strictly negative everywhere t<0 except a_j, where it is zero. Symmetrically g_j-F_2 has double root b_j, negative cubic leading coefficient, and remaining root near -1/3; it is strictly negative everywhere t>0 except b_j.

Choose disjoint small closed rational windows around every a_j and b_j, all in the corresponding open half-axis. Add one common sufficiently small rational delta>0 to each g_j. At both endpoints of each corresponding window and at t=0 all donor-owner differences remain negative, while at the window center g_j+delta exceeds its owner. Each such difference has two distinct real roots within the respective window. The leading sign and its negative value at 0 force the third root on the opposite half-axis. By degree three, no other roots are possible, so each donor beats F_1 on just its one negative-side window component, and beats F_2 on just its one positive-side window component. Windows are disjoint. Hence within each winning donor interval every other donor is strictly below the owner. The full strict owner runs are cut into exactly n+1 components on each half-axis, for 2+2n total. This is an actual strict bank; it does not rely on a tie convention. Alternatively delta=0 realizes the same count of intervals with isolated tie separators.

No claim about equal-width marked-pair sharpness is implied by the sharpness of this simpler upper bound.

## Consequence for the marked-pair problem

In the ordinary marked-pair setting each old owner run is used at most once. Let O be the set of all owner labels that actually receive at least one mark in any proposed matching, and D all remaining labels. The number of marks M is therefore bounded by L_O+2|D|, even if donors have completely unrestricted coefficients. The same statement applies to the new bank. In particular any putative superlinear family of equal-width marked pairs must have a superlinear owner-only envelope on both sides. It cannot be generated merely by adding many complicated donor intervals to an otherwise linear owner envelope.

Combined with the previously established fixed algebraic leading-curve all-constants linear-envelope theorem (T5110 in the campaign), this strictly expands that linear-mark regime: only actual marked owners need lie on a fixed algebraic leading curve; unmarked donor labels may be arbitrary. This consequence uses that theorem for the restricted owner-only bank, not for the entire stock. It is also applicable whenever an independent mechanism bounds the owner-only envelope, without any algebraic curve restriction.
