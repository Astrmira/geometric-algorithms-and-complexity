# Exact C7 optimum 86 on a larger asymmetric inversion prism

For the same [135 fixed integer sites](../c7-int32-621/README.md),
after inversion about any pole in
[-10000,10000] × [-10000,10000] × [-5000,10000],
the minimum strong net for balls of cardinality at least three is **86**.
This triples the z-span and doubles both horizontal spans of the
previous exact centered box. The earlier
[upper certificate](../c7-inversion-origin-cube-86/README.md) covers the
larger symmetric cube; no new lower statement is made below z=-5000.

The new lower certificate splits at z=0; the two closed subprisms have
6,666 and 6,457 realizable strict triples respectively. For each signed
squared-distance witness of center c/m, each coordinate's nearest
clamped value gives the exact minimum pole score for interior caps;
the farthest endpoint gives it for exterior caps after a sign change.
The threshold between the target triple and outside sites also avoids
every pole in this subprism. Apply the previous exact finite census
separately to the two hypergraphs; neither admits an omission of fifty.
The two lower hypergraphs need not be identical.

Replay with assertions enabled: `sh replay.sh | diff - CHECK.txt`.
