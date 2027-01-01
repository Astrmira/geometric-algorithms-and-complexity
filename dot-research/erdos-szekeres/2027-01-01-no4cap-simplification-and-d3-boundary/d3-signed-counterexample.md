# Boundary: the analogous signed cumulative domination for D=3 can fail in actual no-4-cap geometry

The D2 theorem does not directly generalize by retaining the same factor (1+x)^{N+D−2} and virtual profile r^{E_i}(1−r)^{F_i−2}, r=x/(1+x). Consider the exact GP stock x=0,…,4, y=(98454,26697,94177,17948,4224), D=3, E=(0,1,2,2,2), F=(4,3,4,3,1). All actual cap ranks are ≤2 and all table inequalities hold. Labels F≤D+1 are already clamped, and E is minimal given F.

For a=2, the signed profile cumulative through r² is the coefficient at r² of sum_i r^{E_i}(1−r)^{F_i−3}. It equals 3: the third, fourth and fifth points contribute one each. The target coefficient series after extracting (1+x)^{N+D−2} and cumulating has coefficient at r² of sum_{j=0}^D r^j(1−r)^{D−3−j}; for D=3 this equals 2. Hence the analogous prefix cumulative inequality fails already on five actual points with normalized labels.

This is NOT a counterexample to any original stretch coefficient: the weighted mass is 2.375≤4, and explicit exact verification of all original coefficients for N=max t,…,20 gives no violation. It only excludes the straightforward higher-D signed cumulative domination route based on actual cap bound 2.

Replay: node d3-signed-counterexample.js, compare d3-signed-counterexample.json. The script verifies actual GP, cap≤2, legal labels, minimal E, the signed discrepancy, and the finite ordinary coefficient checks.
