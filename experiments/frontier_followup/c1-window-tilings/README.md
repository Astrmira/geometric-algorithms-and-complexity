# An exact nested tiling inside every scheduled window

In [matched windows](../c1-matched-windows/README.md), the large **full sublibrary** at each stated scale can additionally contain a tiling: for every dyadic h (a power of two) in the stated range there is a subfamily of balls whose support traces partition the whole support into pieces of exactly the prescribed μ-mass. Within one window the tilings can be nested, with each large piece the union of two pieces at half h. Only the **support traces**, not the spatial balls, are required to be disjoint or nested. The full sublibrary still forces the stated large nets. The tiling alone costs exactly 1/e and is a coverage certificate, not the hard family.

Use the same pre-cleanup table with parameters $D,H,q,n,m$ and properties (1)–(4) in matched windows. Instead of the final uniform deletion there, remove the dormant labels and group each remaining label by the first middle identity position with positive input and by the line through its position there. On any such line every retained positive slot belongs to that group: earlier middle digits have stayed unchanged at their own identity switches and are fixed among the previously written coordinates determining the line. Conversely every member occupies such a slot. Thus groups partition the retained labels. Each has size at least $H^2/3$ by (3), and there are at most $qn/H^3$ of them. Only **these** group lines need a lower size after cleanup.

Let Q be the largest power of two at most $D^4$. Round every group size down to a multiple of Q by deleting arbitrary members. The loss is at most
$$
 q n D^4/H^3 = m qD^4/H^2 = O(m/(D^7\log D)).
$$
This and the dormant loss are together less than $m/(2D^7)$ for large D, so the total remains at least m. Since $Q\mid m$, delete further chunks of size Q to total exactly m without taking any group below $H^2/4$. Indeed one can reduce each group to $Q\lceil H^2/(4Q)\rceil$; these minima sum to at most $0.8$ of the original pre-cleanup total for large D, since $Q=o(H^2)$ and the original sizes were at least $H^2/3$. Each intermediate multiple of Q is reachable. The entire deletion cost is still at most $2m/D^7$.

Read surviving positive slots in each group in increasing order. Every consecutive segment of h slots is an exact path by the neutral prefix and suffix argument of matched windows, including the possibility of deleted positions between successive slots. Thus every site has a witness at **all** prescribed h, and for every power of two h one can partition each group into consecutive h-tuples starting from its first surviving slot. These partitions refine one another. Each parent chart excludes all others, so they lift as asserted. On a deterministic block with length divisible by $2^{S_i}$ this is also an equal-size partition of the actual block. No compatibility across windows is asserted.

As a corollary the fractional support-net number for the full exact-mass library at these dyadic h is exactly $1/e$: the tiling gives a lower bound, and μ/e is feasible (or put that mass on finitely many child representatives with equal weights). The integral/fractional gap is therefore $\Omega(D_i)$ at each such threshold, without a private inactive pool.

Run `python3 -B check.py` for finite grouped switch and divisibility controls.
