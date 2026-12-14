# The 135-site C7 instance has exact strong-net size 87

For the [fixed signed 32-bit grid](../c7-int32-621/README.md), the
minimum subset meeting **every bounded open ball containing at
least three sites** has exactly 87 points. The [lower certificate](../c7-grid-strong-net-compatibility/README.md)
uses 6,793 exact traces to rule out 86. The upper certificate
here covers all centers and all radii, not just those traces.

Keep the 87 sites specified by the five 27-bit masks in verify.py.
If an open ball centered at c avoids them but contains a triple
T of unselected sites, for every i∈T and every selected j,
strict interior versus noninterior gives
~~~
  2 (X_j−X_i)·c < ||X_j||²−||X_i||².
~~~
Each FARKAS.txt row lists at most four pairs (i,j) and their
positive rational multipliers, encoded i,j,numerator,denominator.
The multipliers sum to one, the weighted vector on the left is
zero, and the weighted right sides sum to a nonpositive rational.
The row therefore makes simultaneous strict inequalities
impossible for every triple containing its unselected support.
In particular a zero weighted right side is sufficient; no
genericity or minimum clearance is assumed.

The 1,006 independent certificates cover every one of the
17,296 triples in the 48-site complement, as checked exhaustively.
Run `python3 -B verify.py`. Floating-point linear programming was
only used to **find** short support sets; all witnesses and coverage
are verified with Python integers and exact rational arithmetic.
Neither the upper nor lower certificate applies to arbitrary
135-site configurations. This is not a resolution of asymptotic C2
or the unrelated 16-site C5 equality question.
