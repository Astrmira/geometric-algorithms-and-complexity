# The depth-m product table has no linear-bit ball realization in 3D

**Claim.** In the setting of [local collapse](README.md) no family with bit cost $O(m)$ exists. This rules out unrestricted 3D balls for this specified table under that bit budget, **not** arbitrary free hard instances with a different incidence table. The statement on either side alone follows by the short-coordinate transfers of C2 (shrinking query radii first when necessary). One may use rational data and queries simultaneously, or data of bounded algebraic degree and height $\exp(O(m))$, since every projected width and every constant-size quantity below then has the same logarithmic range, and the short-data line argument is unchanged.

Suppose to the contrary we have an infinite sequence with bit bound $Cm$. Fix constants $d,c$ from the local collapse theorem, decreasing $d$ to below $1/4$ if necessary. Put $\varepsilon=e^{-cm}$. Work on a uniform independent pair of horizontal and vertical paths. Write $I_v$ for the horizontal block of height $v$ on the path, $t$ for the vertical path. For **any** horizontal node $K$ let $x_K$ be its row paired with the matching vertical prefix of $t$; let $F_s=F_{st}$ be the actual ball power. For every node $B$ of height at least one define
$$
 U(B)=\max_{s\in B, K\subsetneq B}|F_s(x_K)|.
$$
This is positive, monotone under inclusion and in $\exp(\pm O(m))$. In particular, the row of $B$ itself is **not** counted. By the uniform-prefix conclusion and a union bound, except with probability $O(m\varepsilon)$ every visited node of height at most $dm$ satisfies collapse. Call such nodes good. Goodness depends only on the node and $t$, not on the path below that node.

## 1. Child contraction without any initial order

At a good node $B$ write $b_s=(D_0)_s$ for its chosen reference difference axis (any deterministic choice); write $L_D$ for the span of $b_s$ on labels in $D\subset B$. Thus $L_B=1$. For disjoint proper subnodes $K,L$ the vector $F_s(x_K)-F_s(x_L)$ is strictly negative on $K$ and strictly positive on $L$. Its **own range normalization**, not a bound relative to the largest matrix entry, gives
$$
 \max_{K} b_s \le \min_L b_s+2\varepsilon
 \quad\text{or the reverse with }K,L\text{ exchanged}.
$$
Hence the child intervals trimmed by $\varepsilon$ at each end have disjoint interiors, so $\sum_{D\text{ child}}L_D\le 1+2q\varepsilon$.

For a child $D$ of positive height,
$$
 U(D)\le4U(B)(L_D+2\varepsilon).
$$
Indeed choose a witness row $K\subsetneq D$ for $U(D)$. Within $D$ that row has a hit $p$ and a miss $r$ whose scores differ by at least $U(D)$ (take the extremizing label on one side). At singleton $\{r\}$ the opposite decisions hold. The row difference for $K,\{r\}$ has range at most $4U(B)$ and variation on $D$ at least $U(D)$. Apply collapse. Thus $\sum_D U(D)\le5U(B)$ for all large $m$.

## 2. Sites, bands and grouping

Use $h=\lfloor\sqrt m\rfloor$. Place disjoint windows of length $10h$ in $[dm/2,9dm/10]$, giving $\Theta_d(m/h)$ windows. For a window starting at $a$ choose three sites $f,j,l$ in bands of $h$ consecutive positions starting at $a+2h,a+4h,a+6h$. Write $U_v=U(I_v)$. With probability $1-o(1)$ on paths we can retain a fixed positive fraction of windows and in each choose the sites satisfying all the following:
* $\log(U_{a+9h}/U_a)=o(m)$ uniformly on retained windows.
* At each site $v$, $I_{v+1}$ is good. Order the children of $I_v$ by their interval midpoints in the reference coordinate **of $I_{v+1}$**. Require the path child $I_{v-1}$ to have at least four siblings on each side, with deterministic tie breaking.
* For a band starting at $a'$ put $u=a'-h+1$. At its site $v$ require
$$
 D_v=\log(U_v/U_u)\ge h/2,\qquad
 M_v=\log\big(U_v/\min_{D\text{ child of }I_v}U(D)\big)\le D_v/3.
$$

Here is the selection detail to avoid conditioning a future test as if predictable. The first item loses $o(m/h)$ windows deterministically by telescoping, using e.g. cutoff $m^{3/4}$. In each band, $U_u/U_{a'}$ multiplied by the indicator of all visited parents on those descents being good has expectation at most $(5/q)^{h-1}$ by conditional child averaging. Thus the growth inequality holds on all bands with probability $1-o(1)$ by Markov and the failure bound for goodness. The sibling test has conditional loss at most $8/q$ per position while descending the horizontal path for fixed $t$ (choose arbitrary orders at nongood nodes); the probability of losing $h/4$ positions in a band is exponentially small by the binomial tail bound with this conditional upper probability.

For each of $O(m)$ integer guesses $z$ of $\lfloor\log U_u\rfloor$ scan downwards, trying a position if $\log U_v-z\ge h/2$ and $M_v>(\log U_v-z-1)/3$. Each trial is predictable and succeeds with conditional probability at least $1/q$ by choosing a minimum child. For the correct guess each success cuts remaining $D_v$ by at least a quarter, so there are $O(\log m)$ successes since $D_v=O(m)$ and no trial below $h/2-1$. For any guess, having at least $\lfloor h/4\rfloor$ trials and at most $O(\log m)$ successes has probability at most
$$
 \exp(O(\log m))\big(1-(1-e^{-1})/q\big)^{\lfloor h/4\rfloor}
$$
by the conditional negative exponential moment of the first such trials, padding nonexistent trials by successes. Union bounds suffice. All severity failures on the growth event trigger trials for the correct guess, proving the selection.

Fix a horizontal path working for at least half the vertical leaves. Record the retained windows and positions and, at each site, the order of the $q$ children just used, and dyadic bins of $U_v,U_{v+1}$ and the minimum child $U$. This costs $O_q((m/h)\log m)=o(m)$ bits. Keep one class $T$ of vertical leaves of density $\exp(-o(m))$. None of the algebraic coefficients or the reference axis itself needs to be common.

## 3. A uniform bend on true ball scores

Fix one retained site $v$ and one $t\in T$. Write $C=I_v$, $B=I_{v+1}$, $\delta=e^{-M_v}$. Work in the axis $b$ of $B$. All proper descendants of $B$, **including $C$ itself**, have scores of the form
$$
 F_s(x_K)=A_K+B_s+C_K b_s+O(\varepsilon U(B)).
$$
For each child $D$ of $C$, the witness-pair proof in §1 with widths restricted to $C$ gives
$$
 \delta U(C)\le U(D)\le 4U(C)\frac{L_D+2\varepsilon}{L_C-2\varepsilon}.
$$
Indeed the unnormalized difference has range $\le4U(C)$ on $C$ but at least $(L_C-2\varepsilon)$ times its range on $B$. Also $L_C\ge U(C)/(4U(B))-2\varepsilon$. Hence $L_C\ge e^{-o(m)}$, $\delta\ge e^{-o(m)}$, $L_D\ge\delta L_C/8$ for large $m$. All child intervals are thus ordered by midpoint up to end overlaps $\le 2\varepsilon$ by the disjoint-row separation from §1.

Let $p,q'$ be labels from two children with at least three full intervening children. Choose one intervening child $E$ with at least one more full intervening child on each side. Every $b_s$ of $E$ lies strictly between $b_p$ and $b_{q'}$, with both barycentric weights at least $\delta/16$. For any label $s$ between the endpoints and any row $K\subsetneq B$, put
$$
 H_s(K)=\mathrm{interp}_{p,q'}F(x_K)(b_s)-F_s(x_K),
$$
using linear interpolation of the endpoint scores. Its variation over rows is $O(\varepsilon U(B))$ by the fit. At singleton $s$ it is nonnegative when $s$ differs from the endpoints (and identically zero at an endpoint).

Take $K\subsetneq E$ witnessing $U(E)$ and $e\in K$. Both endpoint powers miss $x_K$. If a negative score attains $U(E)$ in absolute value take $e$ to be that label, giving $H_e(K)\ge U(E)$. Otherwise $F_r(x_K)=U(E)$ for some $r\in E$. By nonnegativity at singleton $r$, interpolated endpoint scores at $b_r$ are at least $U(E)-O(\varepsilon U(B))$, so one endpoint has at least this value. Both are nonnegative and have weights at least $\delta/16$ at $b_e$. Since $e$ hits, we have for **every** row $L\subsetneq B$,
$$
 H_e(L)\ge g_v(t):=\delta^2 U(C)/32.
$$
Errors are negligible because $U(B)/U(C)=e^{o(m)}$ and $\delta=e^{-o(m)}$.

Consequences:
1. At singleton $p$ the other endpoint has score at least $g_v(t)$ since $e$ misses and $p$ hits. The same holds interchanging endpoints.
2. For any label $s$ in the path child, use a far left endpoint, $s$, and a far right endpoint. Obtain witnesses $e_-,e_+$ on the two sides of $s$. At row $C$ both witness scores are $\le-g_v(t)$ since their endpoints hit. Interpolating now **between the witnesses** and using singleton $s$ gives $F_s(x_C)\le -g_v(t)/2$. This step does not require separation of $s$ from the witnesses by a fixed barycentric fraction.

Let $g_v$ be one quarter of the minimum of $g_v(t)$ over $T$, and $W_v=8\max_T U_{v+1}$. The recorded bins imply $W_v/g_v=\exp(o(m))$. For successive selected sites $v'<v$ in a window,
$$
 g_v/W_{v'}\ \ge\ \mathrm{const}\cdot\exp(h/6)
$$
since $v'+1\le u$ and $D_v-2M_v\ge D_v/3$. All these inequalities are for **actual powers**; approximate residuals need not decide any misses.

## 4. Exact chords and support contradiction

We give the final application of the [bowl argument](../c2-bowl/README.md) to specify the constants and where genuine powers matter. In each retained window choose one fixed singleton anchor in every fourth child at $f$ (the order is common in $T$). Two of these, $P,Q$ with labels $p,q'$, have distance at most one quarter of the diameter of all $I_f$ anchors, by subdividing a bounding cube into $8^3$ pieces. Their labels have at least three intervening children.

For each $t$ the affine $H_t=F_p-F_{q'}$ has $|H_t(P)-H_t(Q)|\ge 2g_f$ by §3. It has magnitude at most $W_f$ at both anchors and at the matched rows of all earlier windows, since all are proper descendants of $I_f$. Take the convex combination $F_{\rm mix}$ of the two powers equal at $P,Q$ (their strict endpoint order reverses), denote its common value by $C_t$, and set $N_t=C_t-F_{\rm mix}$. Write $O$ for the midpoint, $e$ for the unit chord direction, $\ell$ the half-chord, $R$ the maximum distance of all $I_f$ anchors from $O$, so $\ell\le R/4$. For any data position $x$ put $r=|x-O|$ and $Z=\operatorname{proj}_{e^\perp}(x-O)$. We have
$$
 N_t(x)=2P_t\cdot Z-r^2+\ell^2,\qquad P_t\in e^\perp,
$$
because it vanishes at both endpoints. At sites $v=j,l$, take the row $x$ for $I_v$ and any occupied vertical prefix $J$ of length $v$. Uniformly,
$$
 g_v\le N_t(x)\le W_v\quad(t\in J\cap T),\qquad
 N_t(x)\le W_f/8\quad(t\in T\setminus J).
$$
Indeed $|C_t|\le W_f/8$, both labels lie in the path child at $v$, and on misses **both unmodified powers are nonnegative**. On every $I_f$ anchor $|N_t|\le W_f/4$.

Set $\kappa=d/100$. By the [typical magnitude count](../c2-rotating/README.md), except at $\exp(2\kappa m+o(m))$ prefixes at either site,
$$
 r>e^{\kappa m}\max(R,\sqrt{W_v}).
$$
Its inputs are exactly the preceding bounds: in the small-$R$ case bin dominant signed components at relative step a sufficiently small constant times $e^{-2\kappa m}g_v/W_v$; in the large-$R$ case normalize by the projection at an anchor at distance $R$, which has positive size comparable to $R^2$ and spread at most $2W_v$. All fixed-size expressions have logarithmic range $O(m)$ by rational arithmetic and square roots. Since $v\ge dm/2$, summing over windows gives negligible exceptional mass relative to $T$.

In increasing order of retained windows process their $j,l$ row vectors $(1,x)$ along each vertical path. Flag a vector outside $e^{\kappa m/5}$ times the absolute convex hull of earlier vectors. At most four flags raise rank; at fixed rank a flag multiplies maximum basis volume by at least $e^{\kappa m/5}/4$ by basis replacement. Nonzero volumes have log range $O(m)$, so only $O(1)$ windows are flagged per path. Without a flag both vectors are in $e^{2\kappa m/5}$ times the absolute convex hull of vectors from strictly earlier windows (substitute the first vector if needed).

Freeze a leaf $t_*$ of $T$ in each occupied prefix of length $j-h$ before considering its descendants. This leaf matches all strictly earlier tested rows on the path. Write $u$ for the linear part of $H_{t_*}$. By transport and the chord gap, for unflagged and magnitude-passing rows at $j,l$,
$$
 \frac{|u\cdot(x-O)|}{|u\cdot e|}\le O(e^{2\kappa m/5}W_f/g_f)|P-Q|=o(r).
$$
Projection onto $u^\perp$ along $e$ induces an isomorphism $D:e^\perp\to u^\perp$ fixed at that prefix. Thus $Y=DZ$ has length $(1+o(1))r$. Put $V_t=D^{-T}P_t$ on that prefix. Every passing direction $Y/|Y|$ has support comparable to $r$, with all maximizers in its matching subprefix.

Use the same [normal-arc marks](../c2-rotating/README.md) in each frozen prefix: mark boundaries of unions of arcs $V_t\cdot n\ge\lambda/2$ for $|V_t|\ge\lambda$ at dyadic $\lambda$ spanning the positive support range. Each constituent has length at least $2\pi/3$, so $O(m)$ marks. Each occupied $j$-prefix is strictly separated from others by the score inequalities, hence occupies a contiguous exposed chain; each mark touches at most two chains. If there are at most two occupied prefixes discard both. Off these exceptions the $j,l$ supports are comparable (a dyadic threshold just below the larger would separate values differing by more than four). Within each $j$-prefix also discard the $l$-prefixes of the two $V$ extremes perpendicular to $Y_j$, or discard the $j$-prefix if $Y_j=0$ (which cannot pass the magnitude test). All projections along $Y_j/|Y_j|$ within that prefix have spread at most $W_j/|Y_j|$. Comparing an $l$ match with the perpendicular extreme favouring $Y_l$ forces
$$
 |Y_l|/|Y_j|\ge g_l/(4W_j)\longrightarrow\infty,
$$
contradicting comparability.

Finally the local exceptional sets cannot exhaust the retained windows. At either reveal, conditioned on the prefix $h$ digits earlier, their probability under the **unconditional** uniform vertical law is at most $O(m)q^{-h}$ (only count the marked chains or the two extremes; a zero $Y_j$ was already globally excluded). These reveal intervals are disjoint. Losing at least half of $N=\Theta_d(m/h)$ windows costs at most $2^{2N}(O(m)q^{-h})^{N/2}=e^{-\Omega_d(m)}$, negligible against the $e^{-o(m)}$ density of $T$. Thus a path has a surviving window, the required contradiction.
