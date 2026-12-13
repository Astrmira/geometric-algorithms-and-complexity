# Off-carrier middle sites raise one C7 layout to 529 / 621

Starting from the [516 classified mask-70 layout](../c7-516-exact-layout/README.md),
alter only the heights of fifteen layer-2 sites (not the endpoints,
outer-interior sites, mask or spacings). In the old left-line middle
group with first digit 1 move Z down by 8ε. In the old right-line
middle groups with last digit 0 or 2 move Z up by 8ε. All other
middle coordinates are unchanged; ε=2^(-60). This deliberately
leaves both carrier lines for some middle sites, rather than
merely rerouting a midpoint along its line.

The complete certificate independently rechecks all 324 prescribed
endpoint traces against every altered site. It then applies the
prior arbitrary-center exact feasibility classifier to all 297
nonendpoint traces. It returns **205** additional valid traces,
for **529** in the one rational layout. Nonendpoint counts by layer
triple are 012=18, 013=54, 023=37, 123=0, 124=18, 134=54, 234=24.
Relative to the old 516, this gains 9 at 012 and 6 at 234 while
losing one each at 023 and 124. The remaining 92 do not occur on
these specified coordinates; there is no unrestricted upper bound.
The method shows a strictly better construction, not a proof of
generic helpfulness of perturbing all points in the same direction.

Both code dependencies are pinned by SHA in the replay. The
inherited source's distance certificates run on the already
changed coordinates, so no preservation by numerical continuity is
assumed. The stored output carries rational positive witness centers
and impossibility types only for this fixed configuration.

Replay: `node check.cjs | diff - CHECK.jsonl`.
