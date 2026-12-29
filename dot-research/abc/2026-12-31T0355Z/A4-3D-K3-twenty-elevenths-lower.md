# A4: new actual 3D K3 gap lower 20/11 (strict rational 32-site bank)

## Result and scope

There is a genuine shared-site rational Euclidean 3D stock of 32 distinct nonzero points, all comparisons strict, with integer one-source optimum
\[
                         K=3,\quad W=33/20,\quad K/W=20/11\approx1.81818.
\]
The LP has an optimum with eight positive candidate coordinates. This strictly exceeds the previous \(9/5=1.8\) lower from our equal-radius spherical construction. It uses radial freedom; it does not improve the equal-radius sphere bound. It also does not settle the unrestricted 3D K3 gap, nor the general all-K upper/lower in main. The proof is a complete finite exact rational realization with matching primal and dual and every shared candidate/target checked. The abstract separation search was exploratory only; the explicit bank below needs no search assumption.

## 1. Eight-core affine inventory

Let the eight integer seed points p_i be
\[
\begin{array}{r|rrr|r}
i&x&y&z&20x_i^{\rm LP}\\\hline
0&-10&-15&-70&2\\
1&-97&-113&-70&3\\
2&-9&-69&-21&4\\
3&-101&5&-52&3\\
4&-37&-106&94&5\\
5&-29&-50&37&5\\
6&30&-91&-2&4\\
7&-157&67&-102&7
\end{array}
\]
(the last column is a weight numerator, not a geometric coordinate). Their total target fractional weight is 33/20.

Each affine test means \((a x+b y+d z)/D>1\), where D is a positive integer. The table lists all 24 tests and their exact missed-core bitmasks (bit i denotes core i). Every missed mask has weight ≤13/20, and every pair of core labels appears in one of these masks.

|actual target ID| \((a,b,d)\) | D | missed mask |
|---:|:---|---:|---:|
|8|(-9,-15,-7)|957|33|
|9|(-15,-15,-13)|932|48|
|10|(-2,-3,-2)|211|49|
|11|(224256574,79705889,-434516917)|13105|50|
|12|(-2,-6,-6)|491|56|
|13|(-15,0,5)|3|65|
|14|(-6,2,0)|1|68|
|15|(-2,-2,0)|157|69|
|16|(-10,20,20)|3|71|
|17|(-256525,-47401,212417)|14874240|77|
|18|(-20,0,-10)|21|80|
|19|(-4,2,0)|1|84|
|20|(-3,-3,-2)|201|96|
|21|(-15,-2,-4)|389|100|
|22|(-10,-5,15)|12|129|
|23|(-5,-3,7)|107|133|
|24|(-4,-15,-4)|541|136|
|25|(5,-4,0)|1|138|
|26|(1,-3,-3)|1|144|
|27|(-2,-13,-9)|490|160|
|28|(-3,-3,1)|197|193|
|29|(-114790,47660,14385)|9713|69|
|30|(344715,-306215,16593)|343|137|
|31|(-124904,33802,-51700)|1201|84|

The unusually large integer normal at id 11 is intentional: the required pair-miss mask 50 occupies a narrow separating cone. The row was obtained by an exact feasible interior point of a three-dimensional linear-inequality cell, using its vertex and recession directions. It cannot be replaced by an arbitrary coarse nearby normal; its exact signs are included in the independent replay. All 192 affine seed comparisons are strict.

## 2. Rational shared-site lift

We re-use the projective concentration technique from A4-3D-K3-six-support-sharp.md but with a larger interacting seed. Define linear coordinates
\[
           X=-x-y-z,\qquad Y=x,\qquad Z=y.
\]
The eight X values are respectively 95,280,99,148,49,42,63,192, all positive. With **t=1 and c=1000**, set
\[
 B_i=\left(\frac{tX_i}{1+tX_i},
           \frac{Y_i}{c(1+tX_i)},
           \frac{Z_i}{c(1+tX_i)}\right),\qquad
 u_i=\frac{B_i}{\|B_i\|^2}.
\]
These are the actual eight core sites; their polar inverses B_i lie near the positive first coordinate direction.

For each test with normalized coefficients \(v=(a,b,d)/D=(v_x,v_y,v_z)\), define the actual target site
\[
 u_{\rm test}=\frac12\bigl(1-v_z/t,\ c(v_x-v_z),\ c(v_y-v_z)\bigr).
\]
This is a nonzero rational vector for each listed test. In the (X,Y,Z) coordinates the affine test is \(-v_z X+(v_x-v_z)Y+(v_y-v_z)Z>1\). Dividing by \(1+tX\) and using \(1/(1+tX)=1-B^{(1)}\) transforms it exactly to
\[
                2 B\cdot u_{\rm test}>1.
\]
Since u_i is the inversion of B_i, this is precisely the ordinary true coverage inequality \(2u_i\cdot u_{\rm test}>\|u_i\|^2\). Thus core-to-witness signs are exact algebraically, not a small-perturbation or asymptotic numerical approximation.

The 32 sites consist of these eight u_i and all twenty-four u_test. Their remaining literal coverage signs, including witness columns and core target rows, are checked directly below.

## 3. Actual integer optimum

Every one of the 32² signed physical scores \(2u_i\cdot u_j-\|u_i\|^2\) is nonzero. Every core covers every core (64 successful signs), and no witness covers any core (192 strict failures). The witness target rows restricted to the eight core labels have exactly the complementary masks to §1. The full actual candidate column bitmasks in id order are, as unsigned 32-bit integers,
\[
\begin{array}{r|rrrr}
0\ldots3&2403097343&4261345279&1599356927&3170758655\\
4\ldots7&2079580671&4157595903&1337991167&2688548863\\
8\ldots11&1540596992&838592256&1540531456&2048\\
12\ldots15&1308628992&2684444672&2684968960&837541888\\
16\ldots19&2684444672&2968477696&2685231104&2684968960\\
20\ldots23&838590720&2968477696&2689163264&2697551872\\
24\ldots27&1405263872&1107298304&1174407168&1325402112\\
28\ldots31&837541888&2684420096&1073743872&2147483648
\end{array}
\]
For every \(i\le j\) the OR of columns i,j is strictly less than \(2^{32}-1\): the replay records a literal missing target for each of all 528 pairs including equal indices. This includes the mixed core/witness pairs, which are not excluded merely by the abstract halfplane signs. Conversely candidates 4,5,7 cover every actual target. One can see this without the full OR table: they cover all core, and their total weight 17/20 exceeds every witness's missed mass ≤13/20, so every witness row includes at least one of the trio. Hence K=3.

The witness library was designed as a closed missed-row collection to prevent any external witness from filling all omissions of one core. This was only the construction strategy; the exact finite check above is the certificate, with no hidden assumptions about its discovery.

## 4. Actual fractional optimum

The primal places the eight weights in §1 on the actual core points, and zero on all witnesses. Each core row has weight 33/20. Each witness row omits at most 13/20 of the core, hence has weight at least one. So W≤33/20.

An exact matching dual is supported only on target IDs
\[
 (11,12,16,19,21,23,25,28)
\]
with weights respectively
\[
 (3/20,2/5,1/4,1/10,1/10,1/5,1/4,1/5).
\]
These sum to 33/20. The actual column loads, computed from the displayed masks, are
\[
\begin{array}{r|llll}
0\ldots3&1&1&1&1\\
4\ldots7&1&1&1&1\\
8\ldots11&9/10&17/20&13/20&3/20\\
12\ldots15&4/5&1/4&7/20&17/20\\
16\ldots19&1/4&17/20&7/20&7/20\\
20\ldots23&17/20&17/20&7/20&11/20\\
24\ldots27&13/20&2/5&2/5&2/5\\
28\ldots31&17/20&1/4&3/20&0
\end{array}
\]
Every column is ≤1. In particular the added actual candidates have been checked; no artificial separate-role dual load is used. Thus exact LP optimum W=33/20 and K/W=20/11.

## 5. Independent exact replay and limits

A4-3D-K3-twenty-elevenths-lower-replay.js builds all 32 distinct rational points from the two tables and projective formulas with t=1,c=1000, independently evaluates the 192 seed affine signs and every actual physical dot-product comparison, tests every 528 candidate pair's explicit missed target and a valid triple, verifies all 32 primal and dual rows/columns, and independently reconstructs the displayed dual by 21 exact rational simplex pivots. It also verifies optimal primal cost 33/20. All 1,024 actual comparison signs are strict; the minimum absolute score is the positive rational \(298000000/5925034766133\). All witness-to-core failures, all core mutual successes, the exact eight-positive-support primal and full dual are included. Data JSON records every actual rational coordinate, full target and candidate masks, pair-miss certificate, and LP certificates.

This improves the true 3D K3 unrestricted lower example from our previous 9/5 same-radius family to 20/11, using radial freedom and a genuinely different 3D interacting support inventory. It is a finite lower bound, not a sharp general supremum, and does not assert that all fixed hierarchy relaxations must attain the same finite value (the earlier clone-gap result supplies an appropriate supremum consequence under fixed individual row-localizing levels).
