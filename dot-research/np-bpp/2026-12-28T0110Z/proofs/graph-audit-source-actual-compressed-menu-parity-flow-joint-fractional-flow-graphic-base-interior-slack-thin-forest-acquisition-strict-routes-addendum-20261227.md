# Joint fractional flow and graphic-base interior slack

This strengthens the preceding conditional thin spanning forest acquisition. It is an abstract supplied graphic parity-flow query; no claim that all native/source charts have this structure or satisfy the slack hypothesis.

## Exact weaker acquisition LP

Let actual directed ordinary and doubled arcs have integer upper bounds U, with doubled bounds even and doubled flow required even. Ignore parity temporarily. Obtain an integral feasible unconstrained flow F0 (otherwise exact infeasibility). Let eligible ordinary arcs be those with U>=2, and require the eligible graph to span each ordinary connected component. Let z be in the graphic base polytope of this eligible spanning forest graph, zero elsewhere. Fix L=64 ceil(log2(n+1)), as in the earlier thin-forest proof.

Instead of the bidirectional multicommodity residual routing LP, solve the following joint rational LP over z and a real flow f of the actual prescribed divergence:

    L z_e <= f_e <= U_e - L z_e   (eligible ordinary e)
    0 <= f_e <= U_e                (all other e).

This is polynomial exact rational feasibility using the standard graphic base separation oracle and network equations. All capacities are binary integers; no unit expansion needed. It can fail, in which case the acquisition is UNKNOWN, not original infeasibility.

For every actual cut X, the outward residual capacity at F0 equals

    c_res^+(X) = sum_out (U_e-F0_e)+sum_in F0_e
              = sum_out U_e - d(X)
              = sum_out (U_e-f_e)+sum_in f_e
              >= L sum_{e in delta(X)} z_e.

The middle equality uses the identical actual divergence d of both flows, regardless of whether f is integer. The selected forest S from the prior swap-rounding theorem has, with probability at least 3/4 simultaneously over all cuts, |S intersect delta(X)| <= L z(delta(X)). The preceding exact directed Hoffman tightening identity therefore gives a feasible integral F' with 1<=F'_e<=U_e-1 on every S edge and original bounds elsewhere. Check and construct F' by actual bounded integer network flow. This always verifies the accepted result; failure is a random sampling miss that can be retried. All ordinary components are now spanned by interior ordinary edges. With O the odd doubled edges and T the vertices of odd degree in O, the ordinary-component parity test is necessary for any original feasible word, independent of F'. If it passes, the previous T-join Euler circulation uses the interior forest and O to adjust all odd doubled counts by +/-1, yielding true even flow within every actual capacity. Verify before returning the decoded old-menu word. No generic feasibility slack is implied.

The exact earlier multicommodity LP implies this new LP: its two directional demands Lz across each eligible edge imply the same directed cut inequalities at F0; those inequalities are precisely the Hoffman criterion for simultaneous real tightened bounds (with Lz rather than unit indicators). Hence the new LP is at least as permissive.

## Strict growing abstract control

Let n>=6 and take the ordinary graph to be the consistently directed n-cycle, every ordinary capacity 2L. Add one doubled arc parallel to one cycle edge, capacity2. Parallel arcs represent distinct actual direction bundles in the supplied query. Set F0 ordinary counts all0 and doubled count1; take the query divergence from this F0. Full ordinary component has even odd-edge degree total (two distinct odd vertices), but initially there are no interior ordinary edges. The joint LP succeeds: z_e=(n-1)/n on ordinary edges, the average of the n spanning trees obtained by deleting one edge; f_e=L on the entire ordinary cycle, doubled count1. It satisfies all inequalities and actual divergence.

In contrast, the original residual-routing LP at THIS F0 fails for EVERY z in the graphic base. Residual ordinary arcs are the forward cycle, total capacity 2Ln; the doubled forward and reverse residual arcs have capacity1 each. Decompose any proposed nonnegative multicommodity routes into simple terminal paths (discard circulation cycles without increasing capacity). The total demand-path weight using either doubled residual arc is at most2, since each such path uses at least one of those two unit-capacity arcs. A path using only ordinary arcs for the forward/reverse demand of ordinary edge e must have length at least 1 or n-1 respectively. The per-direction demand is Lz_e. Thus aggregate ordinary arc load is at least

    sum_e [1+(n-1)] Lz_e - 2n
      = n L(n-1) - 2n > 2Ln,

where the subtraction upper bounds the entire missing ordinary baseline length of paths touching doubled arcs. The last strict inequality follows n>=6 and L>=64. This contradicts total ordinary capacity. The route LP is dependent on initial F0; at an alternative interior starting flow it may succeed. The strict comparison is about acquisition from the same valid initial flow, not the existence of a good initial flow.

For an explicit true query backfill, put ordinary flow 1 on all cycle edges except the parallel edge whose flow is 2, doubled flow0. Its divergence equals that of F0 and all capacities hold. Thus this is a feasible nontrivial parity instance with initial odd doubled count, not a NO fixture. A strict sufficient-condition comparison only; not a runtime separation or full native B2 carrier.

Mother: graph-audit-source-actual-compressed-menu-parity-flow-fractional-residual-routing-thin-spanning-forest-swap-rounding-cut-count-interior-acquisition-proof-20261227.md
