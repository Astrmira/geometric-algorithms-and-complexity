# Last residual for the saturated pure-source two-hole case at nonmaximal width

This is a structural and geometric reduction, not a closure of the remaining residue. In the usual GP d1 extra-Xcap sector, suppose an upset U has exactly two missing boundary types, both pure source holes, and one occupied small D0 of excess two (three equal-type labels). The all-complementary saturation theorem has closed every maximal-width case and all h≥3 cases. The earlier separated-hole theorem closes the two nonadjacent mandatory indices at any width. Thus the only remaining setting is width w<a−1 and adjacent mandatory holes H={p,p+1} on D0's initial width-w plateau, whose length c≥p+1.

**Theorem.** Total duplicate excess in U is at most three. If it equals three, the only other repeated class is a double ordinary candidate at the lower missing slot M_p. Its exact shape is

    D_s=(s,(w+1)^(p−1),d_(p+1),...,d_b),    w+1≤s≤a−1,

where p=1 gives the bottom-width family. In particular an actual Hall violation inside U requires NO missing small type in U, in addition to these two holes and the D0 triple with exactly one such D_s double.

## 1. Exclusion of all other classes

The two-hole corner-cylinder theorem gives excess≤2 and either a mandatory hole or complementary pair for each repeated class. Any competitor with two nonmandatory holes has equal width w and the exact complementary half-cylinder shape; it was excluded geometrically for arbitrary width by sector-saturated-source-all-complementary. Any competitor mandatory for the upper hole M_(p+1) is either the original D0, its unique exceptional candidate, or a larger ordinary candidate. All larger ordinary candidates at that upper end of the missing run were excluded in sector-saturated-source-multi-hole.

For the lower hole M_p with p≥2 the exceptional candidate is again exactly D0. If p=1, an additional exceptional candidate of the index1 fixed-hole family can exist only when w≥1. It has first c rows w−1 and the unchanged tail of D0. The lower-width exceptional connector in sector-many-source-saturation-maxwidth-rigidity, Section 2, excludes this candidate also at nonmaximal width: replace each nonbottom occurrence of the former maximal value a by t=w+1. Every high bottom-strip difference then has cup rank at least t (rather than exactly a), every row-removal prefix ending at the relevant boundary slot has maximum≤t, and every low difference still has maximum≤w. The potentially missing bypass remains precisely M_c; all other path states keep row c+1>w's old tail or row c<w. Thus the same cap-length argument (h=2) holds unchanged. No maximal-width property other than the harmless high-rank substitution is used in that exceptional proof.

The only possible remaining competitor is therefore one of the ordinary D_s at M_p. Its own canonical source spine has exactly one missing hole: the index1 slot M_p. Every other source slot has row2=s+1>w+1, so avoids M_(p+1). Its own sink spine is complete. Local debt then bounds its excess by one.

## 2. At most one larger ordinary competitor

Suppose D_s and D_z, w+1≤s<z≤a−1, both repeat. They have a common tail after the bottom row. The ordinary-pair proof from sector-mixed-ordinary-pair-alternate-choice applies using the two own-inner outers, with distinct eta values s+1 and z+1. Its short-cap prefixes W(D_x)→A_(x+1) remove rows b,...,3, retaining row2=x+1. Every such actual boundary state has row2≥w+2, above the row2 widths of both missing M_p,M_(p+1), and is therefore present. The direct comparison A_(z+1)→A_(s+1) is between these same present full-width labels. The complete sink cups to the repeated endpoints are also present, because there are no sink or outer vacancies. Thus the high/low pair contradiction is unchanged: high at the lower A label gives b+1 cap to q_z and a full cup; low then compares the two repeated first labels, producing b+1 cap to one of their last labels with its own full sink cup. No additional source spine state is needed.

Therefore at most one other class repeats, of excess exactly one. Total duplicate excess is at most three. Since U has two missing boundary types, every missing small type provides at least the remaining unit of capacity; any Hall-deficient U must omit no small types at all. This is the precise surviving case, not an assertion that it exists.

The constituent interval checks and two-hole corner classification are in the cited proof packets. The sole new step is their exact row2 noninterference and high-rank substitution, so this short reduction needs no new numerical replay.
