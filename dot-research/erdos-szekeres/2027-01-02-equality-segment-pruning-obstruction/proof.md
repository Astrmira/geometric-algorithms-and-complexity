# Even convex-combination binary pruning fails for weighted equality geometry

This is a stronger physical counterexample than equality-binary-pruning-obstruction. It disproves the natural weakened structural conjecture allowing two equal maximal-fee labels to be replaced by a new GP point anywhere on their closed segment, with fee reduced by one, while retaining all other physical points and D.

Take six actual GP integer points with x=0,...,5 and
  y=(1569,1521,761,7435,6401,7270),
fees
  t=(1,2,2,2,2,1).
The exact original path dual is D=1 and mass=2 (equality). The four maximal-fee labels are indices 1,2,3,4. For each of the six unordered pairs among them, remove those two labels, introduce one replacement p=(1-z)p_i+z p_j with z∈[0,1], and charge p fee1. New total mass remains2.

For each pair, all physically admissible GP positions on the closed segment have new D>=2, never D=1. Exact finite chamber enumeration proves this: along the segment, the x-order against retained vertices changes only at the finitely many rational parameters where p.x equals a retained x; the orientation of any triple containing p and two retained points changes only at its rational intersection with their joining line. The old stock is GP, so the entire segment is never contained in one of those lines. Sort these critical parameters, check one rational midpoint from each open interval and both valid endpoints. Every admissible order type and x order is constant within each open interval; at a critical parameter interior to the segment, either distinct-x or GP fails, so there is no additional admissible position to check. Cup/cap lengths and D depend only on these signs.

The exact replay lists all chamber D values:
  pair 1,2: (2,2,2);
  pair 1,3: (2,2,2,2,2,3,2);
  pair 1,4: (2,2,2,3,3,2,2);
  pair 2,3: (2,2,2,3,3,3,3,3,2);
  pair 2,4: (2,2,2,3,2,2,2);
  pair 3,4: (2,2,2).
The list order is endpoints first then increasing open-interval midpoints, after discarding invalid duplicates if any.

Thus neither endpoint sibling deletion nor arbitrary convex combination along any maximal-fee pair can always realize dyadic binary pruning on the same remaining geometry. The original weighted bound is an exact equality on this stock and the new configurations only have larger admissible D; there is no inequality counterexample. No claim of minimal size or impossibility of pruning with a replacement outside those segments is made.
