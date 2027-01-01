# Owner bound for a pure-axis shared suffix (D=2)

Use the standard reverse scan and complete original core families from hinge.md. A bank fixes the suffix R after its first m bits, and chooses distinct owners with some full core of the form wR. Distinct points have disjoint full core words. This result concerns actual GP geometry and all legal endpoint capacities, not merely minimal tables.

## 1. Relative prefix-weight event restriction

Let selected i<j have prefix H counts a_i,a_j, with a_i≥a_j. At their pair event the post-update states have X_i<X_j and Y_i>Y_j. Both states must be at prefix levels ≤m. Indeed, if i is on the common suffix and j on the prefix then X_i≥a_i≥a_j≥X_j; if i is on the prefix and j on the suffix then Y_i≤m−a_i≤m−a_j≤Y_j. If both are on the suffix, each follows the same monotone suffix path, translated by (a_i,m−a_i) and (a_j,m−a_j). If i's remaining suffix level is no smaller than j's, X_i≥X_j; otherwise Y_i≤Y_j. Both cases contradict the required strict incomparability. This works even if one or both current states are at the common seam; no ambiguity at the seam.

In particular for a same-weight group every pair event occurs after both selected points have reached their prefix levels. Restricting to these points, the true ordinary rank constraints for the prefix (a,m−a) follow by rerunning the reverse scan with initial prefix capacities: deleted events can only decrease labels. Or use disjoint actual original prefix words directly to get at most binom(m,a) owners. The latter avoids any reliance on the rerun.

## 2. Pure horizontal suffix bound

Let R=1^r, r≥1, and m≥2. A point in prefix weight a has E=a+r and F=m−a. The weight-m group has F=0, hence its point must be the rightmost in the full stock (any point to its right gives a cap of length one). Its X cannot change, whereas completion of the shared suffix requires r horizontal decrements before reaching the prefix. More formally, if a weight-m point has pure head and could own all-1 word without ever decrementing, this does NOT itself require suffix consumption. One must instead use pair events with another selected owner: when weight-m point is rightmost, no chosen earlier point has prefix weight≥m unless same weight. Thus a standalone all-1 word MAY occur. The argument below refines accordingly: the isolated weight-m owner cannot be excluded merely because its word ends in 1s.

For weight m−1, F=1. If there are m distinct owners in this group, all m selected points, in x order, form one cup of m−1 edges: all consecutive slopes must increase, since any decreasing consecutive pair is a cap of length two from a point with F=1. Consider the final selected vertex j. At the event for the last internal cup edge, section 1 gives X_j≤m−1. This is not a change that this event can make: at event i<j only X_i, Y_j can change. Thus strictly before that event, X_j has already fallen from m−1+r to ≤m−1.

A chain witness of this decrease is obtained by tracing the last horizontal decrease X_j=X_k−1 for k>j to the previously established X_k, then repeating until an unchanged initial E_h. Each traced edge has strictly higher slope than its predecessor because it was processed earlier and shares its endpoint (GP excludes equality). It yields a cup j→...→h of ℓ≥1 edges, first edge slope larger than the last internal cup edge, and E_h−ℓ=X_j≤m−1. Prepending the entire (m−1)-edge internal cup gives U_first,h≥m−1+ℓ. Since F_first=1 and C_first,h≥1, D=2 legality requires E_h+1≥(m−1+ℓ)+1+1, i.e. E_h≥m+ℓ, contradicting E_h≤m−1+ℓ. Hence there are at most m−1 owners of weight m−1.

For m=3, this gives weight2 at most2, weight0 at most1, weight1 at most3, weight3 at most1, hence at most7. A further argument is needed to remove the possibility of all seven; the stronger claimed bound 6 does not follow merely by dropping the all-1 owner. The symmetric all-zero claim has the same caveat. The weight-(m−1) loss is valid unconditionally.

## 3. Exact controls

The attached JS control constructs known correct weighted equality banks from a 3-center GP stock and a recursively low-cross-slope extremal binary block. It checks actual GP with BigInt, all rank/capacity conditions, and disjoint core families independently. In t=2,…,6, both orientations, each pure suffix bank has exactly six owners in these particular constructions. This is evidence, not a universal six-owner proof. Replay: node pure-suffix-control.js; compare pure-suffix-control.json.
