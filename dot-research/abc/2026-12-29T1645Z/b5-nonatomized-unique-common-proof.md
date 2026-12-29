# Nonatomized map hubs must be uniquely common

This is a simple geometric reduction of the remaining arbitrary conflict-forest Hall problem, supplementing b5-atomized-map-hall.

## Statement

Let a finite old clique in a physical signed B5 network have disjoint exact conflict-component route trees (as under the forest condition). Contract these trees to hubs, retaining all old incidence spokes, including multiple old--hub spokes. Call a hub atomized if every old's spokes to it form one consecutive block in its full cyclic rotation.

If a hub is **not atomized**, it is incident to **every old vertex** of the clique, and no other hub is incident to every old vertex. In particular there can be at most one nonatomized hub. Every other hub in that case is atomized.

Consequently:
1. If the clique has no common hub, it automatically satisfies the atomized-hub hypothesis of b5-atomized-map-hall, giving full Hall.
2. If the clique has at least two common hubs, all hubs are atomized, again full Hall.
3. If it has exactly one common hub and that hub is atomized, all hubs are atomized (a nonatomized different hub would be common), again full Hall.

Thus the remaining obstruction class for the unrestricted conflict-forest Hall conjecture is precisely a **unique common hub with a nonatomized old rotation**. This reduction does not prove that such a configuration is infeasible.

## Proof

The unsigned half-square on the old vertices is a clique: every pair of old words has an incompatibility in some single F component, so they have a common contracted hub. All paths through distinct hubs respect the plane contracted multigraph.

Suppose hub h is not atomized. Some old U has at least two disjoint blocks of spokes to h in the cyclic rotation. The parallel U--h spokes are internally disjoint plane arcs (contracted tree vertex h, old vertex U). Their arrangement on the sphere divides the complement into sectors with consecutive U spokes as boundaries; each boundary is a Jordan lens consisting of two such parallel arcs, with U,h as its only vertices. Nonatomization means there are at least two different sectors containing a spoke from h to an old vertex other than U. Such an old vertex lies strictly in the corresponding sector, and cannot have spokes in another sector (those arcs cannot meet the lens boundary except at the common hub h).

Any old V not incident with h lies in one of the sectors. Choose an old W in another sector, which is possible because at least two sectors contain other old neighbors of h. To have a common hub, their length-two incidence path V--g--W must connect across a Jordan sector boundary of U--h spokes. It cannot cross an edge. It cannot pass through U, because an intermediate incidence vertex is a hub, not an old. It cannot pass through h, because V was assumed not incident with h. This contradicts the clique. Therefore h meets every old.

Now suppose there were another common hub g!=h. Its vertex lies strictly in a sector delimited by U--h arcs. It cannot reach a different old neighbor W of h in another sector by its direct g--W spoke, since this would cross the same Jordan boundary and neither endpoint is U or h. Hence g cannot be common. Any other nonatomized hub would by the first conclusion be common, so there is at most one.

The argument is purely plane incidence topology and uses the actual disjoint conflict-tree contraction to obtain the witness. It applies to arbitrary signed literal conflict graphs within the stated tree-contraction framework. The three scope consequences follow from the atomized-hub full Hall theorem, whose hypothesis is preserved on every old subset by removing unwanted spokes. The remaining unique-common/nonatomized case is intentionally open.
