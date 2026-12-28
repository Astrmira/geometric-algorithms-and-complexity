# Sharp mixed scalar/F4 block semantic equation ranks

Separate addendum to the proved pure scalar and pure two-dimensional F4 AMO/EO rank theorem. Here there are BOTH a≥1 supplied independent one-dimensional GF(2) blocks (each bit) and b≥1 supplied independent two-dimensional blocks (each fixed F4 representation), full independent coordinate space N=a+2b. AMO means at most one block nonzero, EO exactly one block nonzero. No hidden grouping/recognition, no generic semantic rank minimization. The minimum number is measured as nonlinear coefficient rank after enforcing all valid affine equations.

Exact formulas:
```
r_AMO = floor(N/2) + [a odd AND b odd],
r_EO  = floor(N/2) + [a odd AND b even].
```
Both supports here have FULL affine hull. AMO contains zero and every coordinate unit. EO contains all coordinate unit vectors and the three distinct nonzero values in any F4 block have an odd affine combination equal to zero, yielding zero in its affine hull as well. Therefore independent valid equation count equals quadratic coefficient rank, as in the prior proof: a combination canceling quadratic parts is a globally zero affine polynomial.

## 1. Sharp elementary lower bounds

For either problem fix one scalar block to one. The only feasible remaining vector is all zero in the remaining N−1 variables. By earlier elementary GF(2) parity polynomial argument (sum of product of indicators of r quadratic equations has degree≤2r, and if <N−1 every monomial misses some variable), an odd count of one forces 2r≥N−1. Hence r≥floor(N/2).

Full AMO support size 1+a+3b is odd iff a+b even. If also N odd (equivalent a odd), so a,b both odd, the same parity lower on the full N variables gives 2r≥N, i.e. one more than floor(N/2). With N even it gives no stronger bound. EO full support size a+3b is odd iff a+b odd. Combined with odd N this means a odd,b even, and again gives the one-more lower. These are exactly the claimed lower bounds; no stronger divisibility theorem invoked.

## 2. Exact constructions achieving all cases

Reuse the exact scalar ternary/maybe binary root AMO tree (cost floor(number scalar leaves/2); aggregate XOR bit zero iff all leaves zero, provided its AMO equations satisfied). Reuse the exact F4 ternary/maybe binary root AMO tree (cost 2floor(number F4 leaves/2); aggregate field sum zero iff all children zero under its AMO equations). A scalar aggregate can serve as a child in the latter by the fixed linear embedding 0,1 in F4: the field gates were proved for ALL field values, so are exact on the embedded scalar subset as well. Every node occupancy/readout is a declared actual LINEAR form of its supplied original block coordinates (field sum in a fixed GF2 linear identification), not extra variables. F4 products and gamma trace gadget remain degree2 over F2. For exactly-one combining two already AMO-constrained subtrees, impose their occupancy parity=1: scalar occupancy is its bit, F4 occupancy is its known GF2-valued quadratic norm A^3=A·A² (zero only at zero). This one scalar quadratic equation enforces exactly one of those subtrees active, without the usual root AMO product constraints.

AMO:
* b even: collapse all a scalar blocks to one scalar occupancy using floor(a/2) equations. Combine this embedded scalar and the b F4 blocks with the pure F4 AMO tree: b+1 leaves, cost b. Total floor(a/2)+b=floor(N/2).
* b odd and a odd: same construction, now F4 tree b+1 even leaves costs b+1, scalar tree (a−1)/2; total floor(N/2)+1.
* b odd and a even (a≥2): split scalar blocks into two groups of odd sizes 1 and a−1; scalar AMO cost (a−2)/2 total. Combine their TWO embedded scalar aggregates and b F4 blocks, b+2 odd leaves, cost b+1. Total a/2+b=floor(N/2).
All conclusions follow by the actual child AMO/aggregate-nonzero property; conversely actual AMO words satisfy each node.

EO:
* a odd,b even: use AMO construction of rank floor(N/2), then norm of its final F4 aggregate equals one, extra one scalar equation. Total floor(N/2)+1.
* a odd,b odd: one scalar AMO subtree cost (a−1)/2 and one F4 AMO subtree cost b−1. No AMO cross root; their occupancy parity equals one with one scalar equation. Total floor(N/2).
* a even,b even: split scalar blocks into odd groups 1 and a−1, scalar AMO cost (a−2)/2. Combine one scalar aggregate with all b F4 blocks into one AMO subtree of b+1 odd leaves cost b, keep other scalar subtree, impose their one-bit occupancy parity=1. Total a/2+b=floor(N/2).
* a even,b odd: separate all scalar blocks (AMO tree cost a/2) and all F4 blocks (AMO tree cost b−1), then their occupancy parity=1. Total floor(N/2).
Each construction is of degree≤2 in original block bits; norms of linear aggregate are quadratic GF2 readouts, and internal field gates already proved. Exact targets are precisely one active block. Cases a=1 or b=1 are included (single-leaf subtree cost zero); the split cases a even always have a≥2. The number of equations attains the lower bound, proving they are also independent in their quadratic coefficient bank. Pure scalar/F4 edge cases with a=0 or b=0 belong to the earlier separate theorem (pure scalar EO has an affine parity hull, unlike mixed), not blindly subsumed here.

## 3. Actual carrier and exhaustive finite parity/arity controls

The prior scalar/F4 physical occupancy carrier concatenates these supplied module types directly: a scalar block has a four-row positive binary atom; each F4 block a ten-row positive AND+OR packet; sum all a+b occupancy bits in a five-row-per-block integer addition chain with three-row initial zero force and four-row terminal complement. Counts M_AMO=9a+15b+7, EO one additional shifted terminal row, N=21M under the proved proper connected cubic occurrence-cloud completion. Each local module's Boolean state/positive real equations were independently verified in the earlier carrier note. The same sum/prefix proof applies irrespective of order/mix: every free-bit block tuple gives an actual integral all-row state, the terminal risk zero iff total occupancy≤1 or exactly1 respectively, and then the WHOLE canonical chart vector is Boolean exact. Every true physical target projects/canonicalizes by earlier clone equality. Thus these exact semantic rank formulas apply to a genuine supplied mixed-block actual terminal row in that chart. No new physical inventory run; this is a direct composition of previously verified local primitives and their explicit row counts. Not a generic chart parser.

Fixed abstract replay independently constructs all above cases by actual scalar/F4 tree gates, recovers each scalar equation's constant, linear and quadratic coefficients by evaluating zero/unit/pair inputs, verifies the degree-two formula on EVERY free assignment, tests exact AMO/EO support and actual quadratic coefficient rank. All 50 cases a=1...5,b=1...5, both AMO/EO, complete enumeration 169136 profile/map checks, pass. Examples (a,b)=(1,1) N3: AMO rank2, EO rank1; (1,2) N5: AMO rank2, EO rank3; (2,1) N4 rank2 for both; (2,2) N6 rank3 for both. Target counts exactly 1+a+3b or a+3b. These controls include both single-leaf and split-scalar parity cases. They do not claim generic low semantic rank beyond these supplied independent blocks or any high-girth acceptance.
