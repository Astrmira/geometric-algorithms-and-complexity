# Two ball charts suffice; exactly three extra traces are necessary

On the [135-site integer sample](../c7-int32-621/README.md), start with
**every** 87-point strong net for all bounded open balls at threshold
three. How many extra ranges must a net hit to ensure it works after
every Möbius change of chart? The minimum is **three**, even if one may
choose arbitrary signed spherical caps containing at least three sites.
One extra chart, ordinary unit inversion about the origin, realizes
all three as bounded balls. In particular the minimum-size nets working simultaneously
for the original and inverted samples are exactly the 16
[universal optima](../c7-signed-optima/README.md), with labels identified.

## Sufficiency

Use the triples (0,8,39), (36,39,65), (107,109,133), numbered from zero.
Rows 1, 6, 8 of the previous outside.txt give their centers c in millionths.
The minimum squared distance of a target exceeds the maximum squared
distance of every other site **and the origin**. Taking the midpoint
of these two bounds for R² makes the exterior of the sphere a witness.
Since R²>||c||², substitution x=y/||y||² converts its strict inequality to

    1 − 2 c·y − (R²−||c||²)||y||² > 0,

a bounded open ball. No site is the origin. The prior exhaustive census
contains every ordinary optimal omission among its 10,033 candidates.
Keeping only omissions containing none of these three triples gives
exactly the 16 certified universal omissions. This argument does not
require that every census candidate be an actual optimum.

## Necessity for the actual family, independent of the census relaxation

The verifier gives three 48-site omissions U₁,U₂,U₃ as integer bitmasks
(bit i denotes site i). Each misses a new requirement, meaning that
Uᵢ contains one of the displayed triples. Their complements **really are**
bounded-ball strong nets of size 87 on the original sample. Furthermore
every pairwise intersection Uᵢ∩Uⱼ contains **no** signed cap trace of
size at least three. A single added cap can thus eliminate at most one
of the three nets, so two cannot suffice. This lower bound is not just
a set-cover calculation on a preselected menu.

To verify the ordinary nets, for every triple in Uᵢ we find two or
three of its labels with a convex average of positions equal to a
convex average of selected positions, and with average squared norm
on the omitted side **at least** that on the selected side. Squared
distances to any common center have the same average ordering, ruling
out a ball that contains the triple while avoiding the net.
For intersections the certificate enforces **equality** of both
averages, excluding every signed cap. In supports.txt the last number
gives the omitted-side length; preceding labels are the two sides in
order. With five labels we use signed maximal minors of rows (x,1)
and check the norm inequality; with six we use (x,||x||²,1), just as
in the prior packet. The last constant coordinate balances the masses.
We reuse prior circuits as well. Tests cover triples, not just exact
three-point ranges, so a larger added range cannot circumvent the bound.

Run python3 -B verify.py for the direct geometric certificates. For the
census run sh replay.sh; it appends the three-trace filter to the
preceding full replay before temporary omission masks are discarded.
The last three lines are CHECK.txt. No claim is made about the minimum
net size for the inverted chart taken alone or other initial samples.
