# Zero final N height: global vertical barrier, with a two-high-gap small-diagonal closure

This is a consequence of the actual one-positive-hole geometry. It is not a general resolution of the remaining zero-last-height residual. All statements below concern W high or (where specified) W in the original R row, not W in N.

Write B=b-1, N={c<=b}, R={c=b+1}. For a one-column N outgoing hole H=(a,0), let L=T0 for a>0 or L=T1 for a=0. For the small diagonal H=(1,1), let L=T0. In every case considered here L is the last actual N label, with original c(L)=b. Assume h_P(L)=0, i.e. L has no positive successor anywhere in the original stock.

## 1. Actual y barrier

Every p outside N has y(p)<y(L). If p precedes L, its actual edge p->L reverses original incoming c and cannot be negative; if p follows L, the actual edge L->p is negative because L has no positive successor. Thus L is strictly higher than **every original R or high label**, on both sides of its x coordinate.

Every ordinary matched-complete R_h of h>=1 must precede L: otherwise append the actual C edge L->R_h to a real maximum N cap ending L whose source has original incoming rank at least B-1. Such a cap was proved in the one-hole localization lemma (canonical A1 for L=T1, alternate A1 for L=T0 in the one-column case, full T cap for the small diagonal). It gives a true b-edge cap from a source different from W, with source rank plus h at least B. Its actual complete high column produces the forbidden anchor lowercup.

In the small diagonal case the actual full ordinary T_B,...,T0 cap has source T_B of original incoming rank B. Hence a matched-complete R0 is impossible too: R0 must follow L (its reverse-rank positive edge into N would exceed height zero), then the C append gives the requisite source rank B. In particular if actual R0 exists, its ordinary high column is incomplete.

A further exact first-high-row restriction holds whenever R0 follows L, in either missing-hole family. Every complete column of height h>=1 has its first high-row label z_h preceding R0. Otherwise R0->z_h is C (height zero). Append L->R0 and R0->z_h, then the actual C column suffix. The source rank at least B-1 plus h qualifies, so the resulting real Kcap is forbidden. This does not require z0 to exist, the first high row to be full, or the anchor itself to be in that row.

## 2. High W, small diagonal, exactly two possible high missing slots, R0 present

Assume an original count overage with high W, d2=1 and low deficiency delta=b-2; the case delta=b-1 was already independently covered in highW-extreme-deficit-later-gap-single-laced-closure.md. Under high-W overage the number of ordinary high missing slots is at most b-delta=2.

If the small diagonal last-successor theorem applies, this family is already excluded. Otherwise both T1 and T0 have zero positive heights, and suppose R0 actually exists. By §1 height0's high column is incomplete. The independent strictly later highest-gap theorem forces a missing height-B slot at a high row strictly larger than c(W). These are two different missing slots, so exhaust the budget. The incomplete column set is exactly I={0,B}. In particular the first high row contains every height 1,...,B, as its highest-B hole occurs strictly after W. Height0 may be missing in that first row.

The original proof of the highW-incomplete-height-vacancy-cover-criterion.md applies unchanged with only this weakened first-high-row completeness. Indeed every redirection invokes an integer u=B-r>h>=0, hence u>=1; when it prepends the first-row chain z_B,...,z_u, every required height is in 1,...,B. No step visits the height0 first-row slot. All other cases, including using original R predecessor L chains and deleting row minima, are independent of that slot.

In its graph write D for actual ordinary R heights, J(h)=#D above h, a_I=|D intersect I|. Left height0 has no neighbor. Left height B has a neighbor only when J(h)<b-B=1. If B belongs to D, every right matched-complete h<B has J(h)>=1, so the graph has no edges and a_I+nu<=2. If B does not belong to D, then a_I<=1 and the entire graph has at most one nonisolated left vertex; again a_I+nu<=2. In either case the necessary strict vacancy-cover inequality a_I+nu>=b-delta+1=3 fails. The original witness-deletion proof therefore contradicts the true count overage.

This excludes high W, d2=1, small diagonal at deficiency delta=b-2 with actual R0 present, for arbitrary K and b. It invokes no external two-laced theorem.

## 3. Sole missing ordinary R height zero: a simpler independent consequence

For completeness, whenever the only missing ordinary R height is 0, the same one-positive-hole high-W overage is impossible in either missing-hole family (indeed independently of the N outgoing hole shape). There are at least two actual matched-complete ordinary R labels. Delete all other R and all high labels, retaining N and the matched-complete R labels as an actual stock T. Its size is at least binom(b+1,2)+1 because d2=1, so the independent ordinary distinct-terminal lacing theorem gives a real b-edge cap to p=R_h in T with incoming source rank r_T and actual ordinary outgoing height t satisfying r_T+t>=B. The full original source rank r>=r_T.

If r+h>=B, append the full ordinary high column and apply the high-W anchor. Otherwise t>h. All ordinary R heights above h are present, so the true R predecessor chain has J(h)=B-h edges when prepended to the actual t-edge suffix from p. This is a genuine cap of at least B-h+t>=b edges. If it ends in N it already contradicts original low rank; otherwise it has exactly b edges ending a retained matched-complete R label. Its source is an actual earlier R of original incoming rank b, different from W (h=B is already incomplete by the independent high-W theorem), so appending the actual high column again contradicts the original convex bound.

This reasoning uses actual ordinary outgoing t only after prepending real R-row L edges, not as a replacement for a positive height.

In particular, at b=5 and delta=3 with high W, d2=1 there is exactly one missing ordinary R height. If R0 is missing, §3 applies. If R0 is present, §2 applies. Together with the last-successor theorem, this closes the entire small-diagonal H=(1,1) component of this particular high-W overage. This does NOT close all b=5 sectors or all one-column holes. For larger b, delta=b-2 and multiple missing ordinary R heights including 0, §2 does not apply unless an independent argument supplies the height0 high-column gap.