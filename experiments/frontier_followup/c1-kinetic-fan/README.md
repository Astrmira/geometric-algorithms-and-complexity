# A single logarithm from genuinely split meridian fans

This gives an exact, inter-parent lift. The **same** plane is used for all children of one parent. Unlike the usual parallel layers, all parent half-planes have a common axis and their directions are arbitrarily close. Each parent has polynomially many children, and every active test takes at most one original child per parent. This is a **prescribed threshold** construction, not a resolution of the simultaneous polynomial-band question.

## General finite transfer

Let a parent have parameter x, and let its children have any pairs (r,z). On all parents at once use the tests

    r+b z+A+B x+C x²>0.

Assume strict signs in the finite table (otherwise decrease A infinitesimally per row for open tests). Put v=((1−x²),2x)/(1+x²), h=1+x². Take data and ball parameters

    p=((1−εr/h)v, ε z/h),   c=(εu,εw,b),    ρ²=1+||c||²+2εD,
    u=(A−C)/2,  w=B/2,   D=(A+C)/2.

Then h(ρ²−||p−c||²)/(2ε) is exactly the left side minus

    ε [ (r²+z²)/(2h) + r (u,w)·v ].

So sufficiently small positive ε realizes every sign with positive radii, by actual three-dimensional balls, on the required meridian half-planes. An affine rescaling x→a x+e, a≠0, is free by rewriting the quadratic. Also b can be scaled down arbitrarily by rescaling z inversely. Thus the nominal parents (v,0) can occupy any prescribed small arc, the children can be arbitrarily close to them, and all balls can have radii arbitrarily near one and contain B(0,1−η) for any fixed 0<η<1. **Equal radii are not asserted.** For rational inputs of bit height H (after rescaling), a dyadic ε with O(1+H) bits suffices: each nonzero leading sign and each error coefficient is a fixed-size rational expression of bit height O(1+H). Identical children can be cloned by using distinct sufficiently tiny rational perturbations of r in the same plane, at additional O(log(2M)) bits for M total clones, since the leading value changes by just that perturbation.

## Kinetic lines for an exchange table

Use [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) with d≥4, n=2^d and retain levels i=l,…,d, where l=ceil(d/2). Here [s]_B reads the d binary digits of s in base B. Following the separated scales of [note 48](../../../notes/48_short_integer_ball_grid.md), put

    D₀=4^d,  B₀=4096 D₀²,  A_s=[s]_{B₀},  T_t=D₀+[t]_4,
    U=B₀^i, V=4^{d−i}.

At each level the labels are aligned blocks of width 2^i and height 2^{d−i}, with both block indices even. Use **one parent per pair (i,u)** where u is the left horizontal endpoint. Its parameter and the child for lower vertical endpoint w are

    x=A_u+U/16,     z=U²/(T_w²−V²/4),     r=z T_w.

Parents are distinct: 16x has low-end base-B₀ nonzero digit 1 at position i since the block index is even. Thus no parent is identified across levels; the list is fixed for all tests. Each strictly increasing T_w gives a distinct pair. There are 2^{d−l} parents, between 2^{l−1} and 2^{d−1} children per parent, and M=(d−l+2)n/4 children overall.

Use the common time b=−T_t/2, with the same quadratic cutoff 256(x−A_s)²/(2T_t) for everyone. After multiplication of the score by 2T_t/z>0 one obtains

    V²/4 − (T_t−T_w)² + (T_w²−V²/4)[1−(1−16e)²],   e=(A_s−A_u)/U.

If the horizontal address matches, |e|≤1/(B₀−1); the last term has magnitude ≤(4D₀/3)²·33/(B₀−1)<1/32. A vertical match has |T_t−T_w|<V/3, a mismatch has |T_t−T_w|≥2V/3 by the leading different digit. Thus the sign is exactly right. On a horizontal mismatch |e|≥1−1/(B₀−1); the score is at most T_w²−(T_w²−V²/4)·14²<0. All signs are strict, with O(d²) bits before any optional tightening of proximity.

The score lines r+bz at every parent depend on the same b. At a fixed horizontal s in the block all that parent's children can be selected separately as t varies. Whenever the row is nonempty it splits each positive parent, not just a few boundary parents of a lexicographic construction.

## Count and threshold

For any selection of fewer than M/2 children, the even-switch partition of note 45 gives n/2 grid tests avoiding it and partitioning all unselected children (the removed levels are simply absent labels). Hence some such test takes more than M/n children, each from a different parent. In particular τ_k≥M/2 for k≤M/n. With q distinct clones per child the same projection argument gives τ_k≥M/2 for k≤q M/n, on N=qM sites. For k=floor(q M/n) this is Ω((N/k) log(N/k)); q may be polynomial or larger. The plane grouping and all child coordinates remain fixed across grid rows. The abundance of split parents at the chosen threshold does **not** give a lower bound at thresholds much larger than qd with the same tests: no test sees more than q(d−l+1) sites.

Run python3 -B check.py for strict rational geometry signs, parent counts and the projection calibration.
