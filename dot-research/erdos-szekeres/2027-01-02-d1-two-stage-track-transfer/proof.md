# Two-stage negative-track transfer, and an outer-free eleven-label obstruction

This is an analytic ordinary planar GP d1 sector lemma. Positive edges B increase both x and y; negative edges C increase x and decrease y. Every C-only chain is a strict cap by d1. A B-cap followed by C edges is a cap, and a C edge followed by a B-cup is a cup. Actual B-edge rank (u,c) is in the difference of outgoing ideals at its two ends. A strict cup turn requires u to decrease; a strict cap turn requires c to decrease. Consequently consecutive B edges whose first cup-coordinate is ≤ the second must turn cap, and those whose first cap-coordinate is ≤ the second must turn cup. A strict upper and lower chain with same x-ordered endpoints have disjoint interiors and make a true convex polygon with size sum of their edge lengths.

## General two-stage theorem

Assume actual labels p,s,m,v,q,t,w,z,r with the following actual relations (any auxiliary chain labels permitted):
1. A B-cap from p to s of L≥1 edges, then C s→m→v.
2. C p→q, a B-cup from q to t of T≥1 edges; O_t strictly contains O_v, v is a C-sink, and if the edge between t,v is B, its cap-coordinate is at least the last cap-coordinate of the B-cup to t.
3. C r→t. O_w strictly contains O_p, p is a C-source. A B-cap from p to r of U−1≥1 edges. If edge w,p is B, its cup-coordinate is at most the first cup-coordinate of that cap.
4. C w→z and a B-cup from z to v of R≥1 edges.
All specified chains are actual, and inequalities in 2/3 can be ensured just by exact difference-domain bounds.

Then χ≥min(L+T+4, U+R+3, L+R+3).

Proof. If B t→v, append it to the cup; condition2 forces cup turn. Prepending C p→q gives lower length T+2 against upper p→s positive cap then C s→m→v length L+2. Hence χ≥L+T+4. If not, the only alternative is C t→v: B v→t impossible by strict ideal inclusion, and C v→t impossible since v sink.
Now if B w→p, prepend it to the actual B-cap p→r, with forced cap turn by condition3. Upper w→p→...→r followed C r→t→v has length U+2. Lower w→z C followed B-cup z→v has length R+1, hence χ≥U+R+3. If not, the only alternative is C p→w: reverse B p→w impossible by ideal inclusion, C w→p impossible since p source. Transitivity with C w→z gives C p→z. This extends lower from p to v to length R+1, while upper via s,m remains length L+2, hence χ≥L+R+3. These exhaustive alternatives prove the bound. No prescribed actual C relation between t,v or p,w is assumed, nor an isolated common start.

## Exact central K6 eleven-label obstruction

Use standard downset enumeration of 3×3 grid. The actual labels:
- S types 1,2,4,5;
- M types 1,2,5,7;
- V types 1,2,7.
Here M are genuine C-middle labels in a height≤3 stock; thus all M mutually B (otherwise their required C predecessor/successor yield height4). The relevant downset column heights are D1=(1,0,0), D2=(1,1,0), D4=(2,0,0), D5=(2,1,0), D7=(2,2,0); cells (u,c) with u up to the listed height in column c. Same-type S→M→V comparisons are necessarily C, and same-pool nested types B from larger to smaller. No other labels required (in particular O=0 is not needed for this obstruction).

Set p=S5,s=S1,m=M1,v=V1,q=M5,t=M2,r=S2,w=M7,z=V7. L=2 via S5→S4→S1: rank differences exactly (1,2),(2,1), forcing cap turn. C S1→M1→V1 and C S5→M5 and C S2→M2 and C M7→V7 all hold by equal ideal. T=1 via M5→M2, difference exactly (2,1). O_M2 strictly contains O_V1; if B M2→V1 its exact rank is (1,2), so extension cup by nondecreasing cap coordinate. R=2 via V7→V2→V1: first rank in {(2,1),(2,2)}, second exactly (1,2); forced cup. U=2 via potential B M7→S5 of exact rank (2,2) then B S5→S2 exact rank (2,1), forcing cap. O_M7 strictly contains O_S5, and S5 is actual source. V1 actual sink. Thus each theorem term is exactly7, so χ≥7, contradicting central K6.

This is the short human geometric interpretation of original-base compact case5 of δ4,m0 (47 original unit reasons, 27 selected rows, 4 RUP additions). The proof above is direct and independent of those certificates. It excludes those eleven actual type-label presences for any actual central sector, irrespective n, other labels, deficits, and outer count. It does not imply all central h3 or full sector bounds.