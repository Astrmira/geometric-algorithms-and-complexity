# Exact component surplus sufficient for the unique-top last-T1 substitution

Assume the no-high-fullheight, unique-top saturated Dstar setting of earliest-top-bank-minimum-and-negative-successor-replacement.md. Its unique earliest top is v; Qstar contains every K-only port, since every actual suffix cap must end at that unique top. Thus Dstar consists of the first label and the selected height-(b-1) labels, with one actual representative per low incoming-cap row. We address the final T1 mixed Bport case d_b; the last cap-only A case already has a direct replacement.

## Injective component pairing and its surplus

Use the actual B-only bipartite first-edge graph of fullheight-bport-component-switch.md, excluding the first source. Every nonfirst fullheight source is cap-only A_s of some low row. Since Dstar is saturated and consists only of height-(b-1) labels and the first, its same-row representative must be the distinct Bport P_s: it cannot be cap-only (incoming ideal uniqueness), cannot be the first, and cannot be A_s itself (its height differs). The actual same-row edge A_s->P_s has incoming cup2 by the singleton second-column difference, so it is an actual B-graph incidence. This pairs distinct left sources injectively to distinct right Bports in the same connected component.

Consequently for any such component with left set L and right set R,

    |R|-|L| = number of its Bports lacking a same-row fullheight source >= 0.

The equality holds because every fullheight source is paired, every Bport with same-row fullheight source is the exact unique paired vertex, and a paired edge cannot leave its component.

Suppose the final representative d_b is T1. As in the preceding proof it is a mixed Bport and its C successor set is exactly {v} (unique top). If the original Q is nonempty and the saturated residual still requires an unhit cap, there is a double-row mixed cap-only source t=A_r before v. If A_b existed, its same-row edge to d_b would imply h(A_b)=b. Its x position would be before d_b and after or equal t by cap-only record order; equality t=A_b is impossible because t mixed, h=b-1. Hence it would be strictly after a bank-external mixed point t and before v, incompatible with the fact that every fullheight source is in the initial bank or is v. Thus d_b's component has surplus at least one.

## Safe cost calculation retaining problematic mixed ports

In a chosen component, call a mixed Bport bad if it has a C successor other than v. Every other mixed Bport has exactly the singleton negative successor set {v}; nonmixed ports have no mandatory mixed-root obligation. Restore all ports of this component except the bad mixed ones, delete all the component's original fullheight left sources, and also delete v. Keep the other original Dstar labels unchanged.

This is a genuine hitting set:
* pure full Bcaps from a nonfirst source either belong to this changed component (hit at the source) or still have their original selected Bport; first-source caps remain hit directly;
* every restored mixed port has its only C successor v selected, and every retained mixed root remains selected;
* all ordinary maximum K-caps end at the unique top v, so are hit there.

Let e be the number of bad mixed ports in this component and s=|R|-|L| its surplus. The exact change in size relative to Dstar is

    1+|L|-(|R|-e) = 1+e-s,

where v was absent from Dstar in the relevant residual. Thus s>=e+1 suffices for the desired deletion budget b+1. This includes a final-T1 component in which every mixed port has the sole C successor v. No R-clique assertion is required of the switched deletion when bad mixed ports are retained; the inequality is a direct cardinality computation.

This is a sufficient conditional theorem, not a proof of the unconditional inequality e<=s-1. In particular the presence of the original Q and a real saturated unhit cap is used to force the missing A_b; it must not be removed from that corollary. For the original numerical central bound, a unique top overage would require full low-grid saturation and is already excluded by the previously established zero-defect theorem. The present result is an independent refinement of the actual stationary deletion scheme only.
