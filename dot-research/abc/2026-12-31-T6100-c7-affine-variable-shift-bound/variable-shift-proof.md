# Addendum: arbitrary shifts under affine leading offsets

## The exact bound

Use the ordinary forward equally wide retained-donor marks of the main proof, but no longer require a common displacement across different marks. For each mark \(m\), its old and new owner runs have endpoints \((a,b)\) and \((a+h_m,b+h_m)\), with \(h_m>0\) and \(a+h_m<b\). The closed combined spans of distinct marks are disjoint. The two endpoint donors of each mark are retained. Suppose one common affine law \(\delta_i=\kappa A_i+c\) holds for all label offsets. Let \(D=\max_m h_m/\min_m h_m\).

If \(\kappa>0\), the total mark count obeys
\[
              M \ \le\ N\left(2+\tfrac12\log_2 D\right).
\]
More precisely every charged source or sink slot of a label contains at most \(2+\frac12\log_2D\) aligned endpoint edges. For \(\kappa<0\), \(M\le N-1\) even with completely arbitrary shifts; \(\kappa=0\) is impossible for a nonempty retained-donor ordinary overlapping forward marked family. The additional dependence on \(D\) in the positive case is a variable-shift extension, not a claim of a uniform linear bound at unbounded displacement ratios. The main proof supplies the stronger forest bound for exactly equal shifts.

At an entering endpoint \(H\to I\) of a mark, the old owner is strictly below its retained donor at the new entry time. The new tie therefore forces \(\delta_I>\delta_H\). At an exiting endpoint \(I\to R\), the new owner is strictly below its retained donor at the old exit time, forcing \(\delta_R>\delta_I\). Hence for every aligned endpoint edge \(H\to R\) its offset increases strictly. When \(\kappa>0\) this means \(A_R>A_H\) and both old and new ordinary switches are simple middle roots. When \(\kappa<0\) it means \(A_R<A_H\), so all selected old switches are outer simple downward crossings and the first-in/last-out charge from the main proof gives \(2M\le2N-2\). The zero case cannot have a strict offset increase.

## Exact adjusted products and temporal growth

In the positive case, denote an endpoint's old time by \(t_e\), new time by \(T_e=t_e+h_e\). Normalize its old difference to a monic cubic \(q_e(x)=(x-t_e)(x-t_e+u_e)(x-t_e-v_e)\), \(u_e,v_e>0\). The aligned new comparison is \(q_e+\kappa\); stationarity is not asserted. Because its new root \(T_e\) is the simple middle root, \(0<h_e<v_e\). Put \(U_e=u_e+h_e\), \(V_e=v_e-h_e\). The new equality gives exactly
\[
                        U_eV_e=\kappa/h_e=:s_e .
\]
Both outside roots of \(q_e+\kappa\) are strictly left of the corresponding outside roots of \(q_e\). To see this, the left outside root is before the old left root (the old root now has positive value and the left tail is negative); the right outside root is after the new middle root but before the old right root (at the latter the new comparison is positive). Thus their new distances from the middle root satisfy \(u'_e>U_e\), \(v'_e<V_e\).

All old and new event orders agree, because the two ends of each equally wide mark are in the same order and distinct combined spans are disjoint. Charge an edge to its source if \(V_e\ge U_e\), and otherwise to its sink.

For a source-charged list of one label's edges in increasing old/new time order, (1) in the main proof applied to the old bank gives for adjacent events \(t_{i+1}-t_i>v_i>V_i\), and for the first and \(j\)-th event \(t_j-t_1<u_j<U_j\). Thus summing adjacent gaps,
\[
                U_j>\sum_{i<j}V_i .
\]
Since for all source charges \(V_i\ge\sqrt{s_i}\ge U_i\), the chronology forces \(\sqrt{s_j}>\sum_{i<j}\sqrt{s_i}\). For sink charges use the new bank instead: its law gives \(T_{i+1}-T_i>u'_{i+1}>U_{i+1}\) and \(T_k-T_i<v'_i<V_i\). Summing and reversing chronology gives \(\sqrt{s_i}>\sum_{j>i}\sqrt{s_j}\), as \(U_j>\sqrt{s_j}>V_j\) for every sink charge. The range of the \(s_e\)'s is a factor \(D\). The same superincreasing estimate as the main proof now gives the slot bound. Each mark has two distinct selected edges, so the two slots per label yield the stated mark count.

## Actual marked source and sink stars with arbitrarily many unequal shifts

There is no uniform constant bound on an individual charge slot at arbitrary displacement ratio, even inside this genuine retained-donor affine-offset equal-width subclass. For each finite integer \(k\ge1\) define a common source score \(H=0\), \(\kappa=1\), and for \(j=0,\ldots,k-1\)
\[
 t_j=3\cdot2^j-2,\quad U_j=t_j+1,\quad V_j=U_j+\tfrac12,\quad
 h_j=1/(U_jV_j),\quad u_j=U_j-h_j,\quad v_j=V_j+h_j .
\]
Let \(Q_j(x)=(x-t_j)(x-t_j+u_j)(x-t_j-v_j)\) be its owner score. All its leading coefficients are one, and the new owner score is \(Q_j+1\). Both exact entry switches are genuine: the old entry is at \(t_j\), the new at \(t_j+h_j\), with strictly negative derivative and all other owners positive there. Set \(\ell=1/3\). These two owners-only strict wins continue to \(t_j+\ell\), \(t_j+h_j+\ell\), respectively. Indeed \(h_j\le1/5<\ell\), and for every earlier owner \(i<j\), its old right root lies before \(t_j\) because \(v_i<t_{i+1}-t_i\le t_j-t_i\). Every later owner has old left root \(-1+h_i<t_j\) and middle root well after both short intervals, so is positive throughout. For the new bank, any such positive outsider becomes still larger, and the old owner score is strictly negative just after its old middle root. At the new times \(x=t_j+h_j+s\) with \(0<s\le\ell\), its negative magnitude is \((h_j+s)(U_j+s)(V_j-s)>h_jU_jV_j=1\): the product \((h_j+s)(V_j-s)\) is strictly larger than \(h_jV_j\) because \(V_j-h_j-s>0\), and \(U_j+s>U_j\). Thus the new owner score stays strictly below zero.

To make both short runs end precisely at the chosen times, add a private guard \(G_j(x)=Q_j(x)+\epsilon_j Q_j(x-\ell)\) with rational \(\epsilon_j>0\). Its leading coefficient is \(1+\epsilon_j\), so the affine offset law gives its new score \(G_j+1+\epsilon_j\). Relative to owner \(j\) this is exactly the same entry-root comparison translated by \(\ell\). The guard is strictly above the owner throughout each desired open run before its right endpoint, and equal there with a strict negative derivative of guard-minus-owner. For the old interval, \(x-\ell-t_j\in[-\ell,0]\) and the normalized cubic is positive except at zero. For the new interval, \(x-\ell-t_j\in[h_j-\ell,h_j]\); below zero the old difference is positive, and on \([0,h_j)\) the negative magnitude \(y(y+u_j)(v_j-y)\) is strictly increasing to one because \(y+u_j\) increases and \(y(v_j-y)\) strictly increases up to \(v_j/2>h_j\). Hence the new translated comparison is positive there until its designated tie.

For each guard \(j\) choose \(\epsilon_j\) sufficiently small to retain strict positivity of both its scores on every other owner's closed old and new run. All those base owner scores are strictly positive there, and the finite compact intervals give positive minima and bounded perturbations. This choice is independent for each guard. Consequently all the actual old/new full marked intervals have exactly the indicated source and private exit guard, with strict ordinary endpoints. Their combined spans are disjoint. For the \(k\) entering edges of the common source \(H\), \(V_j>U_j\), so all \(k\) are charged to it. Their positive displacements have a ratio \(D=O(4^k)\); the logarithmic per-slot dependence cannot be replaced by a universal constant.

Finally reflect time and interchange the old and new banks. The affine offset law is unchanged because leading coefficients and relative offsets both negate. Forward overlaps, equal widths, retained endpoint donors and span separations persist. Every former entry edge becomes an exit edge of the reflected owner into the shared sink. These edges all charge that sink: if \(\beta=u-v\) is the old normalized centered quadratic coefficient, the reflected/swapped old difference at its own middle root has centered quadratic coefficient \(-\beta-3h\). Its adjusted difference \(U^*-V^*\) equals \(-\beta-3h+2h=V-U+h>0\). Thus the same range dependence is realized in a single sink slot. The construction uses \(2k+1\) labels and has \(k\) actual full marks; it is not a superlinear global lower bound.

## Replay

Run python check-variable-shift.py. It constructs the literal rational scores, determines \(\epsilon_j\) by exact Bernstein margins on the finite closed other-owner intervals, and uses the actual full old/new score polynomials for strict interval comparisons. It also independently reflects/swaps the bank and verifies every full mark and donor, all affine offsets, and both charge orientations by the exact centered coefficients. No floating point geometry verification is used.
