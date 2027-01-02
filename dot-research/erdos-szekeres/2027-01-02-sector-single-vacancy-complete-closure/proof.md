# Complete single-vacancy sector closure: exceptional plateau pair excluded

Final supplement to sector-one-vacancy-duplicate-chain, sector-one-hole-bottom-chain-closure, sector-exceptional-source-cap-connector and sector-global-outer-vacancy-tax. Under the stated GP d1 extra-cap sector hypotheses, **any stock whose full outgoing B ideal census has at most one missing type satisfies n≤binom(a+b,a)**. The prior packets excluded zero missing, outer/small sole missing, and all pairs of ordinary row-variation duplicates for source/sink holes; this packet excludes the remaining exceptional plateau pair in both cases. The result does not establish the unrestricted cardinality inequality with two or more nonouter vacancies.

Notation and actual geometric facts are the same as prior packets. Xcup≤a, Ycup≤b, convex size≤K=a+b, whole ordinary Xcap≤b+1. B edges increase X and Y; C edges increase X and decrease Y; each C chain is a strict cap. Outgoing B-rank pair for a B edge lies in its actual ideal difference, with cup rank≤1 plus target's outgoing Bcup maximum, cap rank≤1 plus its Bcap maximum. Nondecreasing consecutive cup-rank coordinates force cap turn, nondecreasing cap-rank coordinates force cup turn. Full-width types cannot have C incoming and full-height types cannot have C outgoing. All counts in edges, except convex size in vertices.

## 1. Exceptional source-hole pair

The sole missing type has row2,...,row j equal t≥1, j≥2, and subsequent m_(j+1)<t (padded m_b=0). From the previous classification the only potential overage now has two duplicated small types with classes exactly two each: exceptional D_* with first j rows t−1 and tail d_(j+1),...,d_b=0, and ordinary D_s with bottom width s≥t, rows2,...,j equal t, same tail. Write p_*<q_* and p_s<q_s for the C-related copies. All other full ideal types are occupied. Let W0,Ws be their own-inner outer types. In rows:
    W0 = (a, t,...,t, d_(j+1)+1,...,d_(b−1)+1)
             (rows2,...,j+1 equal t);
    Ws = (a,s+1,t+1,...,t+1,d_(j+1)+1,...,d_(b−1)+1)
             (rows3,...,j+1 equal t+1).
Let A0=S_(j+1)(D_*) be the predecessor above missing M on D_*'s canonical cap spine. If j=b−1 this means A0=W0. It equals W0 on rows≤j+1 and D_* on higher rows. Let B0=S_(j−1)(D_*) be the successor immediately below M; its actual label z is full width a. It equals W0 down to row j−1 and D_* above that, so rows2,...,j−1 equal t, rowj=t−1, fixed tail.

The previously proved connector lemma gives actual B edge p_s→z of exact rank (t,j). Its proof, included in the preceding packet, uses E' obtained by one or two removable distinct-row/column corners from D_s, full cap prefix W_E'→z length b−1, and simultaneous full cup from W_E' to q_s. No assumption about absence of C edges between other labels is needed.

**Long connector upgrade.** From z=B0 to p_* the remaining canonical source cap suffix has j−1 edges, with all intermediate slots occupied (the only missing M was above B0). All nonendpoint slots have full width a; last edge may C. Its first B edge, if positive, removes row j−1, with cup-rank coordinate at least t=d*_(j−1)+1; for j−1=1 it removes bottom row, lower bound t likewise. Thus the edge p_s→z of cup rank t prepends the suffix by a cap turn (or by positive-to-negative turn if first suffix edge C). Append C p_*→q_*. This produces a strict whole cap **of j+1 edges p_s→z→...→p_*→q_***. In particular it uses the entire remaining suffix, not merely the three-edge direct connector.

The actual A0 label precedes p_s, because A0 contains D_s and is full width: reverse B rank difference empty, reverse C impossible for a full-width target. If A0→p_s is B, the difference A0\\D_s consists solely of two row blocks:
- bottom row u=s+1,...,a, c=1;
- row j+1 with cup coordinates d_(j+1)+1,...,t.

There is a canonical B-cap prefix of b−j−1 edges W0→A0, removing rows b,...,j+2, with last rank cup coordinate at most d_(j+1)+1 whenever present. If A0→p_s is B with rank in the row j+1 block, it therefore turns cap after that prefix. Its cup rank is at most t, so also forces a cap turn into the connector p_s→z of rank (t,j). The resulting whole cap from W0 through p_s and the full connector has (b−j−1)+1+(j+1)=b+1 edges ending at q_*. Any further outgoing C from q_* would violate extra cap, so q_* is a true sink. The full sink cup from W0 to q_* is occupied (only source hole M), producing a convex (a+b+1)-subset, contradiction.

Thus the last edge A0→p_s is **either C or a B edge whose rank lies in bottom row with u=s+1**. In the B case, exact u=s+1 follows from lower rank difference and upper bound 1+outgoing Bcup(p_s)=s+1.

Now construct the following other actual **B-cap of b−1 edges from Ws to A0**. Since Ws strictly contains A0, remove its changed rows top-to-bottom, one row per step:
- rows b,...,j+2 shorten to the common fixed tail d_c; their rank-coordinate intervals are the usual interlaced cap intervals, with last maximum ≤d_(j+1)+1≤t;
- rows j+1,...,3 each shorten from t+1 to t; each difference is the singleton column t+1;
- row2 shortens from s+1 to t; its difference interval is [t+1,s+1].
All changed rows are strict (there are b−1 of them; bottom row remains a). The ideal states are valid, the cup-coordinate intervals nondecreasing, and all these actual labels have full width a and are hence B-related in forced nested order. None equals the missing M: row j+1 remains at least t throughout, whereas M has row j+1=d_(j+1)<t. They are therefore occupied, including when j=b−1 (outer labels may occur along the path, but sole missing is nonouter). This proves the stated (b−1)-edge B-cap. Its last cup rank is at most s+1.

Append the alternative actual edge A0→p_s. If C it turns cap after a positive edge; if B its rank u=s+1 no less than preceding rank forces cap. Thus there is a cap of b edges Ws→p_s. Appending p_s→q_s C gives b+1 (d1 if consecutive negative); q_s must therefore be a true sink, and the full ordinary a-cup from Ws to q_s via its own-inner sink spine gives convex K+1, contradiction.

All cases excluded. This proof works for any j≥2, any plateau t≥1 and width gap s−t≥0, with empty or nonempty D_*. It generalizes the central j=b−1 detour observed in the independent C5 selected-label analysis, where Ws→A0 can be realized directly through shifted outer types.

## 2. Exceptional sink-hole pair (no swapped-extra-cap assumption)

Transpose only the ideal SHAPE coordinates in Section 1 (not the physical hypotheses). Thus row-width parameters there become column-height parameters: a and b exchange in the shape formulas and path lengths, cup ranks and cap ranks exchange in the interval comparisons. The physical whole ordinary cap bound remains Xcap≤b+1.

All duplicated last labels q_* and q_s are true sinks: their own canonical source cap spines are full (hole is sink-nonouter), giving b edges to first label, and appending their C pair gives b+1; if q had C outgoing, b+2 forbidden.

Define transposed B0=S_(j−1)(D_*) and its actual full-height label z. Reproduce the connector lemma in its cup version. E' from D_s by removing one/two distinct corner cells in transposed coordinates gives a full B-cup prefix of a−1 edges W_E'→z (all sink prefix slots occupied, avoiding M by row2 of the transposed state), with last cap rank≤s+1. W_E' is simultaneously interlaced with D_s. If z precedes q_s, their edge is B (both have no C outgoing), with exact cap coordinate in the transposed bottom-row difference, hence exactly s+1 by the target's Bcap maximum. This forces a cup turn and full a-cup W_E'→q_s; its simultaneously interlaced full b-cap to p_s plus C p_s→q_s gives K+1, impossible. Thus q_s precedes z; the edge B has exact rank original cup=j, cap=t, from the singleton transposed cell. This proves the cup counterpart of the forced connector.

The remaining canonical sink cup suffix from z=B0 to q_* has j−1 edges, now all B (full-height intermediates and true sink endpoint). Its first cap coordinate≥t, so q_s→z prepends by a cup turn. This gives **j-edge Bcup q_s→q_***. Unlike the source-cap connector, no extra C edge is appended at the end of this cup; the C edge belongs to the opposite cap chain.

Let A0 transposed predecessor S_(j+1)(D_*) be as above. W0→A0 has a−j−1 B-cup edges, with last cap rank≤d_(j+1)+1 if present. A0→q_s is necessarily B and forward (A0 full height and q_s true sink; reverse B empty difference). Its exact transposed cup coordinate, i.e. original cap rank, either lies in low block row j+1 with value ≤t, or in bottom row with value exactly s+1 (upper by maximum Bcap of q_s). In the low block it turns cup after the prefix and then into q_s→z of cap rank t. Append the full connector: this is a B-cup from W0 to q_* of (a−j−1)+1+j=a edges. Together with the full b-cap W0→p_* and C p_*→q_* (length b+1) this is K+1, contradiction. Hence A0→q_s has high cap rank s+1.

The transposed shape detour Ws→A0 is now a genuine **B-cup of a−1 edges**, removing changed columns in descending index order by exactly the same interval calculation in Section 1. All intermediate full-height types are B-related and present; the missing transposed M is avoided by unchanged row j+1 width≥t. Its last cap rank≤s+1, so appending A0→q_s gives full a-cup Ws→q_s. Its full b-cap to p_s followed by C p_s→q_s yields convex K+1, contradiction.

This eliminates the exceptional sink-hole pair without assuming any bound on the ordinary cap in the swapped projection.

## 3. Final exact one-vacancy theorem and scope

The earlier global census theorem handled zero holes. For one missing small or outer type, the prior deficit tax theorem gave n≤F. For one missing nonouter source/sink type the candidate-chain theorem forced all repeated types to have multiplicity exactly two and lie in the chain of ordinary bottom widths plus at most one exceptional plateau type. The ordinary-pair detour theorem excluded two ordinary duplicates; an overage with one vacancy therefore required exactly the exceptional+ordinary pair. Sections 1 and 2 now exclude that residual completely.

**Theorem.** Every actual GP d1 extra-cap zero-surplus sector stock with at most one absent full outgoing B ideal type has n≤F.

The theorem also yields a corresponding upward assignment for these cases: with a single vacancy and n≤F there is at most one extra duplicate label; if one exists, the previously established local debt supplies a missing superset and it can be assigned there. Ordinary representatives keep their own occupied types. This is a scoped UA closure, not unrestricted UA.

The native verifier separately checks the new detour Ws→A0 for all exceptional parameters in small dimensions, all rank intervals, strict states and missing-slot avoidance, low/high difference blocks and connector suffix intervals, including full-width/full-height boundaries. It reuses the independently frozen connector proof's actual geometric prefix/sink conditions. Central C5 selected-label controls provide independent discovery support; the theorem is analytic for arbitrary a,b, j,t,s, not a finite model extrapolation.


## 4. Localization: any upset with at most one boundary vacancy

Let U be any upward-closed subset of the full ideal lattice. A boundary type means any full-width or full-height type, including outer types. We now make no assumption about missing labels outside U, and allow arbitrarily many missing small types inside U. Suppose at most one boundary type in U is missing.

The preceding arguments are local to this setting. For any occupied small endpoint D in U, each canonical source or sink intermediate type contains D, including the outer start. The same is true for the simultaneous-interlaced spines whose inner parameter w is a one-cell deletion of D: w itself need not be occupied, and can lie outside U, but the actual outer and intermediate types on each spine contain D. Consequently all those boundary slots belong to U. The local debt theorem yields zero duplicate excess when there is no boundary vacancy, or when the sole boundary vacancy is outer and the duplicated D's own outer is not that vacancy. If the sole boundary hole is outer, at most one duplicate excess is allowed in its unique own-inner class by that same local debt theorem.

For a sole nonouter source hole M, every repeated type in U must have M on its own cap spine, and all simultaneous-interlaced alternate spines avoiding M are forbidden by the geometry, since their required boundary types in U are occupied. Thus the earlier plateau classification applies without needing any small label besides its endpoint. Also each repeated class has exactly two labels, by the shortened cap plus full sink cup argument. Ordinary candidates, if any, form the nested bottom-width chain D_r, D_s for r<s. Whenever two such types are repeated in U, every ideal used by the ordinary-pair proof lies in U: the W_h and A_h intermediate states used for h=r,s,s−1 contain D_r, and the simultaneous sink spines contain the endpoint under consideration. The intermediate parameter D_(s−1) need not be occupied. Hence two ordinary duplicates remain impossible.

If both exceptional D_* and ordinary D_s are repeated in U, D_*⊂D_s, and every actual boundary slot in Sections 1 and 2 contains D_*. Indeed the W0→A0 prefix and B0→D_* suffix are nested above D_*. The main Ws→A0 detour is nested above A0⊃D_s⊃D_*. Every state of the earlier connector prefix W_E'→B0 contains B0⊃D_*. Its inner parameter E' and all target sink/cap spines contain D_* as well; only actual boundary slots need occupancy. The identical reasoning applies for the transposed sink-hole proof. The impossibility of an exceptional+ordinary repeated pair therefore holds in U even if small types, or arbitrary boundary types outside U, are missing.

We have proved:

**Localized one-boundary-vacancy theorem.** For every upset U with at most one missing boundary type, the total duplicate excess of occupied types in U is at most the number of missing boundary types in U (zero or one). This remains true in the presence of any number of missing small types. In particular, its actual label count is at most |U|.

This implies exact upward Hall inequalities for every U of this kind. It also yields two global consequences:
* If the entire stock omits at most one boundary type (regardless of small holes), every upset has this property, so the upward augmentation conjecture UA holds in this class.
* If the total duplicate excess over the entire lattice is at most two, UA also holds. Assign one representative of each occupied type to itself. The local own-spine debt ensures each duplicate unit has at least as many candidate missing supersets as its own class demand. For two units from the same class this is already a two-slot allocation. For two units at distinct types, Hall could fail only if each has precisely the same sole missing superset (in the full upward adjacency graph). The union of their two principal upsets would then contain just one missing type, hence at most one boundary hole, but its duplicate excess would be two. The localized theorem forbids that. With zero or one excess labels the assertion follows directly from local debt. In particular the excess≤2 property holds whenever deleting at most two geometric labels leaves a stock with no C pairs: the remaining labels have distinct outgoing ideals computed in the ORIGINAL stock, because any original equal-type pair must be C-related, and deleting one label can reduce the original duplicate excess by at most one.

Thus a Hall-deficient upset would have to contain at least two missing boundary types and at least three duplicate excess units. This is a stronger necessary geometry constraint than merely excluding the one-total-vacancy case, not a claim of general UA or general D2.

The code below also checks localization of the exceptional detour and connector shape families and confirms that all their actual intermediate slots are boundary types containing the smaller repeated endpoint. The same containment statements for the ordinary-pair proof follow from its explicit row formulas and are checked by the preceding ordinary-pair verifier. No random positive control is used as proof of the arbitrary-upset localization.
