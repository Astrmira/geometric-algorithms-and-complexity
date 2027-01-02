# Exact fullheight-source component switches and the at-most-two blocked components

Continue nonfullheight-kcap-hybrid-deletion.md at zero slack K=b+2. Its deletion D is an actual R-clique of size at most b+1 and leaves only possible K-caps from h=b sources. Here is a further exact geometric elimination of all unblocked B-port components.

Construct the bipartite B-only first-edge graph: left vertices are all nonfirst actual fullheight h=b sources (cap-only records); right vertices are all actual B-ports, i.e. h=b-1 and incoming I=(r,1). An edge is the true threshold incidence from the earlier record a to the port p, equivalent to a->p having incoming cup2 and prepending every Bcap of p. Every nonfirst fullheight source has a port neighbor, and every Bport has an actual nonfirst fullheight neighbor, from the incoming cup2 last-edge argument. These are not formal rank-compatible edges.

Call a component blocked if it contains a Bport which is also a mixed root (has a C successor), or if it contains a high fullheight root (c=K). For any collection of unblocked connected components, replace in D every Bport belonging to one of them by every fullheight source in that same component. Keep all other labels of D unchanged.

## Exact validity of the switch

An unblocked component's Bports are not mandatory mixed roots. Thus all its deleted ports can be restored without restoring an independently required mixed root. All its fullheight sources are now deleted. The first label a0 is still deleted. Every original full Bcap from a nonfirst source survives neither option: if the component was switched, its source is deleted; otherwise every possible second-label port is deleted. Every mixed root remains deleted. Every original K-cap from a non-fullheight source is still hit at its source. In addition every original K-cap from a fullheight source in a switched component is now hit at that source.

The resulting deletion is again a genuine R-clique. Every added fullheight source is cap-only: every edge entering it is R, and this also checks every pair of added sources. Edges from any added source to a remaining mixed A-type root or to a non-fullheight Ksource are R (these targets are cap-only). The only potentially non-R edges from an added source to a remaining previously selected label lead to an actual Bport: if that edge witnesses an incoming cup2 then it is exactly a B-only graph incidence. But this would put that unswitched Bport in the very same switched connected component, impossible. Hence every required cross edge is R.

The switched R-clique contains a0. All its selected labels are low except possibly an unswitched high Bport, since we expressly did not switch components containing high fullheight sources. Therefore precisely the same K-vertex cap/top-port lower-cup contradiction from the hybrid theorem gives size at most b+1. Its total size need not equal the old D's size, and no abstract degree or matching comparison is needed.

## Bank restriction: at most two components with mandatory mixed Bports

By the fixed initial bank theorem, all h=b sources lie in I_bank union {v}, where I_bank is the initial wide suffix-minimum prefix and v is the non-wide minimum-y complement point. Every mixed Bport lies outside I_bank, since it has a C successor. In particular it follows *all* bank labels.

If there is any nonfirst fullheight source in I_bank, let a* be the last such source. Every mixed Bport with any incident bank source is also incident to a*: either its neighbor is a* itself, or the strict threshold dominance g_(a*)<g_a to the right of a* gives this incidence. Thus all mixed Bports with any bank incidence belong to one fixed B-only connected component.

If a mixed Bport has no incident bank source, it still has a nonfirst fullheight source neighbor. Necessarily v is a fullheight nonfirst source, and the port is incident only to v among the left vertices. All such ports are in the single component containing v. These two components can coincide, for example if v is connected to any bank-incident Bport. If there is no such v the second component is absent. This does not count a further independent high block: any high fullheight source is v, by the same bank theorem (wide fullheight sources are low). Hence the total number of blocked components is at most two, interpreted only for components of the actual B-only graph.

In particular under the no-high-fullheight assumption and if there are no mixed Bports, all components can be switched. This produces the complete desired deletion budget and kills all maximum ordinary and rotated caps regardless of K-only ports. More generally only the fullheight Kcaps from at most two specified actual components can remain after switching all unblocked components.

## Scope

This is a complete analytic component-switch theorem, not a proof that every blocked component is affordable. It extends the hybrid cap-clique deletion and explains why arbitrary non-fullheight K-only source branches can be removed from the central matching problem. When a component contains a mixed Bport, switching its whole side would restore a mandatory mixed root and must not be done without a separate genuine mixed-cup hitter. No such substitution is presumed here.
