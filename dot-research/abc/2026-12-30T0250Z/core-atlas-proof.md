# A2 same-count integer-port atlas: all extreme marking cases on common physical fields

This package completes the local geometric support families required by the companion global integer-and-fractional price theorem. It uses the original unexpanded A/B/C/H templates, not port clusters. Its exterior banks are the two endpoint banks in A2-extreme-marking-straight-interface (p=0 or p=1).

## Local case family and capacities

As in the preceding same-count notes, each core source region U consists of all nominal sites of maxnorm at most 500, plus its incident band sites with longitudinal coordinate in [500,1000). Every core row is a literal source-target row in that nominal stock. All remaining comparisons are given their complete weak candidate set at the selected physical infinitesimal keys.

For intermediate cores A, B and C, need both complementary arm-marking vectors p=(0,1),(1,0), with **one and the same coordinate field for both**. The full old local source-allocation objectives are respectively 306, 304, 297. There are four cases per core (two axes, both markings), all verified. Every undirected local column has total load at most one, including the contributions of its exterior endpoint if applicable.

For H let w_i be the binary mark at the external ordinary endpoint of the vertex port, common to the first/last marking of that wire. In canonical H arm order the three marking-bank parameters are

    p=(1-w_0, w_1, w_2).

Let h be a unit vector on one selected H port. Every non-port column has load at most one, while H port i is permitted total load at most

    w_i+h_i                                                 (H)

(which can be 0,1,2). Both endpoints of every H port lie in U, so this capacity includes its whole actual load. The old target objective equals the mandatory source-allocation 609/2 plus core residual base 23 plus the eleven ordinary marks beyond the three cuts in U, evaluated at the actual p.

For each primary axis, the required H case family is exactly these thirteen: for each nonzero w in {0,1}³, choose any h index i with w_i=1 (twelve pairs in total); for w=(0,0,0) choose h_0=1. All thirteen per axis are verified at their exact old target objectives under a single shared physical field for that axis. The global proof explains why these thirteen suffice for integer accounting and for a fractional averaging with marginal h_i=1/3. We do not require all 24 unconstrained pairs of w,h.

## Actual local coordinate fields

For all cases use a primary infinitesimal compression along the indicated coordinate axis and a secondary shear. A/B use positive secondary shear and zero fourth correction. C also uses positive shear, but its actual primary displacement differs on the 74 named original label coordinates of maxnorm at most 400, as recorded in the C data. The **same** h-field (the explicitly frozen successful local primary field selected from seed 30, scale 100) attains both extreme arm markings; the v-field is its exact reflection R(x,y)=(-y,-x), which interchanges the two arms. Its fourth vector is (0,1) for h and (-1,0) for v. These fields are different from the two separate fields used earlier for the intermediate markings of the original fractional proof.

At H choose **negative** secondary shear for both axes and positive-y quadratic fourth displacement (vector (0,1)). No site-specific primary offset is used there. This restores the deficient extreme port case that lost 1/4 with zero fourth correction, retaining all other required cases simultaneously.

For all cases the physical weak keys have the form

    (||d||², -d_axis² + d dot (J(p)-J(t)),
     sigma dx dy, (e dot d)(||p||²-||t||²)),

where d=p-t, J is the listed local primary offset (zero for A/B/H), sigma=+1 for A/B/C and -1 for H, and e is the listed fourth vector (zero for A/B). They are attained by an actual small one-to-one perturbation using powers epsilon³, epsilon⁴, epsilon⁵ for the three displacement fields, before any final generic refinement. All still-tied competitors were included in the checked row sets.

## Independent verification

Sixteen compact JSON files retain all thirty-eight literal cases. Each support row is stored without index compression as [source_x,source_y,target_x,target_y,rational_weight]. For C the named local primary point-offset map is included in both marking cases; these are exactly equal within the two choices of marking at a fixed template axis. Every other core also retains the same field across all of its cases. There are exactly eight physical core fields (four types, two compression axes).

The companion replay reconstructs the literal template geometry, the old mandatory source allocation and ordinary arm-marking count, the actual weak candidate sets, and the global undirected edge identities. It verifies the entire local objective and loads, including exterior endpoint rows (using the balanced **extreme** banks), the disjointness of the regular background rows nearby, and the precise exceptions (H) at the three H port edges. It also checks that the complete 38-case family is present and that the chosen field is identical across all states of each core type/axis. No numerical optimizer enters the replay.

Independent totals:

- 38 exact local case objectives, all at their historical allocated target;
- 19,101 supported rows, 60,243 actual candidate occurrences;
- 45,783 loaded literal undirected columns, 11,001 boundary columns and 43,143 outside endpoint membership checks;
- 36,543 regular-background source disjointness checks, 4,083 periodic exterior sources.
- Maximum original-coordinate support magnitude 1,300 and maximum candidate edge coordinate span 850.

Data files are named A-h-1, A-v-1, B-h-1, B-v-1, C-h-1, C-v-1 and H-h-1 through H-h-5 / H-v-1 through H-v-5. The replay's first argument is A2-extreme-marking-straight-interface-data.json, followed by all of these data files. It also accepts a subset for independent per-patch verification; with all 38 cases it checks the full required family.

These extreme marking certificates are conditional row-load bounds on the actual geometry. Section (H) explicitly permits port overload for a later accounting step conditional on the actual selected edge bit. They should not be mistaken for unconditional global LP duals before that correction or averaging is applied.
