# Actual sharp equality of the single-row-hole count with two doubles

The already proved ordinary p×q sole-row-hole bound d−m≤1 is genuinely sharp with d=2. In particular, equality need not have just a single double and no missing middle. This is stronger than the preceding 13-point d=2 witness (which had m=2 and was not count-saturated).

## Exact integer geometry

|i|x|y|outgoing ideal (row widths)|
|---:|---:|---:|---|
|0|-34|69|3,3,3|
|1|23|-793|3,2,2|
|2|4788|-5951905|2,2,2|
|3|118346|-1460749|3,3,1|
|4|119271|-6601479|2,2,1|
|5|127291|21010926|3,3,0|
|6|204062|-5934727|2,2,0|
|7|633321|-9519096|3,1,0|
|8|766832|-9425623|3,0,0|
|9|801679|-19676792|2,1,1|
|10|801695|-19677197|1,1,1|
|11|859686|-12942379|1,1,0|
|12|888620|-10965942|1,0,0|
|13|888991|-10970517|0,0,0|

The standalone independent exact-integer verifier calculates all 364 strict orientation signs; the minimum absolute determinant is 2423053. The maximum cup and cap lengths are each three edges. The largest convex polygon has five vertices. A second direct verification enumerates every nonempty point subset (2^14−1=16383) by exact lower/upper hull construction: the counts for convex subsets of size 3,4,5 are 364, 605, 329 respectively, and zero for every size≥6.

## Exact saturated inventory

Use p=q=3. The row-boundary types are 300,310,320,330, and only 320 is absent. The column boundary 111,211,221,222 is full.

For each inner type D=(d1,d2,0), its corresponding outer type is W_D=(3,d1+1,d2+1). The six middle types are the following:
* 000: inner present only, 311 absent.
* 100: inner present only, 321 absent.
* 110: BOTH inner and outer 322 present.
* 200: outer 331 present only, inner absent.
* 210: BOTH 210 and 332 absent.
* 220: BOTH inner and outer 333 present.

Thus d=2, m=1, n=14. The missing boundary is supported at top cut j=1 by E=220 and bottom cut k=2 by F=110. The actual cross edge W_F(index1)→E(index6) has exact outgoing ranks (3,1); W_F precedes B_E=330 and E precedes C_F=310, giving the genuine HIGH residual case. The unique truly missing intermediate 210 lies strictly between E and F. Consequently the old disjoint-gap proof d−m≤1 is sharp in its nontrivial repeated-hole branch, not only in the trivial d=1,m=0 case.

This also rules out the stronger claims that equality requires one double, that a sole hole can charge at most one actual double, or that every double pair needs two genuinely missing middle types. It does NOT refute the original sole-row-hole count/Hall theorem, or the ordinary ETV bound. Indeed its cardinality is exactly the predicted count of binom(4,1)+binom(4,2)+binom(4,3)=14.

## Discovery

The preceding 13-point real witness was extended by one point into a near-feasible rank stock. A finite physical coordinate search across arrangement walls then altered the geometry (not just the rank inventory), reaching the displayed stock after 667 proposal steps; integer rounding preserved all verified strict signs. The proof is completely independent of discovery: only the literal integers and exact DP/hull checks are required. No absence conclusions are inferred from failed searches.
