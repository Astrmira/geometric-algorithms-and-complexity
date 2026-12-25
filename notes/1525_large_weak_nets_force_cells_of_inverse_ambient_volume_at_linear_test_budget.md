# 1525　大弱网强制出现许多有质量的区域，测试数只需与逆密度同阶或更少

2026-12-25 UTC · 手册第 2 问 · [等大分组](1524_balanced_blocks_from_the_mass_outside_the_most_populous_cells.md#main) · [配对与深度](1521_dual_trace_growth_and_weak_nets_with_guaranteed_halfspace_depth.md#main) · [原质量门槛](1522_a_robust_inverse_theorem_for_weak_nets_from_populated_sign_patterns.md#main) · [English proof](#english)

<a id="main"></a>
## 1　按最大测试预算的环境维数计量

记 $R=1/\varepsilon$，点表 $P$ 有 $n$ 个标号。在一组 $t$ 个闭半空间下，把同一进出位串的标号归为一个区域。对所有这类测试取最坏情形，用 $D_P(t,m)$ 表示保留最大的 $m$ 个区域后遗漏的标号比例。允许只在预先指定的测试族上计算。

**定理 1。** 固定 $1<e<d,\ A\ge1,\ \beta>e$。存在常数 $D$，令 $T=DR$。若对每个整数 $1\le t\le T$ 都有
$$
                     D_P(t,\lfloor A t^e\rfloor)\le (t/T)^\beta,    \tag{1}
$$
则全部凸集有大小至多 $R^e\exp(C(1+\log\log(3R))^2)$ 的弱网。指定测试族时得到对应的深度保证。给定 $\xi>0$，若只要求 $R^\sigma\le t\le T$，其中 $\sigma>0$ 足够小，则规模至多 $O(R^{e+\xi})$。

**推论 2。** 对固定 $1<h<d$ 和 $1<e<h$，若某点表最小弱网大小至少 $R^h$，则充分大时，有 $R^\sigma\le t\le DR$ 个半空间给出超过 $A t^e$ 个区域，每个至少有
$$
                              c\,n/R^d
$$
个标号。取 $\beta=d$。至多 $C_d t^d$ 个区域的总数上界保证，低于此门槛的区域合计占比至多 $(t/T)^d$。这里的门槛按最大预算 $DR$ 估计，未声称每个区域都含 $c n/t^d$ 个标号。若同一规模的测试只有更低维的区域数上界，可相应提高门槛，见英文推论。

平面上若有需要 $R^{1+\delta}$ 个点的难例，$0<\delta<1$，取 $e=1+\delta/2$。原先的必要条件只要求每个区域有 $n/R^{780}$ 个标号，现在可取 $c n/R^2$，测试上限从 $R\log^3(3R)+1$ 降至 $DR$。这给出难例的必要条件，没有改变一般点集上已知的弱网上下界幂次。

## 2　为何在子表上仍成立

在每个递归节点重做一次分组。当前逆密度为 $r$ 时，选约 $(C_*r)^e$ 块，先把整块搬到代表造成的分歧压在可损失深度的一小部分内。只有更粗层的配对边要再向下递归。选 $e<b<\beta$ 让每个子表在母表里的占比至少为逆密度之比的 $b$ 次方。这样，母表留下的少量例外在每一步都还够少，常数也不按深度累积。

<a id="english"></a>
# Populated cells forced by large weak nets

**Abstract.** If a list in fixed dimension $d$ requires $R^h$ points in a weak $1/R$-net, for $1<h<d$, then for each $1<e<h$ some $t$ between $R^\sigma$ and $O(R)$ halfspaces induce more than $t^e$ cells containing at least $c n/R^d$ labels each. More generally we give a sufficient condition for small weak nets in terms of the total mass outside the most populous cells. The condition is imposed only at the root. A direct partition at each recursive node avoids accumulating errors on the finest levels.

## 1. Tail criterion

On a finite list $P$ of $n$ labels in $\mathbb R^d$, let $\mathcal H$ be a family of closed halfspaces. For any $t$ tests from this family, a cell is a class of labels with the same membership vector. Let $D_P(t,m)$ be the maximum over such tuples of the fraction outside the $m$ largest cells, zero if there are no such tuples. Positions and tests may repeat.

**Theorem 1.** Fix $1<e<d$, $A\ge1$, $\beta>e$ and $e<b<\min(\beta,d)$. There is a constant $D\ge1$ such that, for $R\ge2$ and $T=DR$, the following hypothesis suffices:
$$
       D_P(t,\lfloor A t^e\rfloor)\le (t/T)^\beta
                        \qquad (L\le t\le T,\ t\text{ integral}).   \tag{1}
$$

* For $L=1$, there is a set $Z$ of size at most $R^e\exp(C(1+\log\log(3R))^2)$ giving depth $c n/R^b$.
* For any fixed $\xi>0$, some $\sigma>0$ suffices so that for $L=R^\sigma$ one gets size $O(R^{e+\xi})$ and depth $c n/R^{d+1}$.

Depth $a$ means that for every $w:P\to[0,1]$ of mass at least $n/R$, some $z\in Z$ has mass at least $a$ in every $H\in\mathcal H$ containing $z$. Taking all halfspaces gives weak nets by strict separation from the hull of the positive support. Constants can depend on the fixed parameters.

**Corollary 2.** Take all halfspaces. Fix $1<e<h<d$ and $A\ge1$. Suppose at least $R^h$ points are needed for a weak $1/R$-net on $P$. For all sufficiently large $R$, there is an integer $R^\sigma\le t\le DR$ and a tuple of $t$ halfspaces inducing more than $A t^e$ different cells each of size at least $c n/R^d$.

Indeed, choose $\xi<h-e$ and $\beta=d$. The hypothesis (1) must fail. The number of cells is at most $C_d t^d$ by the hyperplane arrangement bound. If at most $A t^e$ cells had size at least $n/(C_d T^d)$, all remaining cells together would account for at most $(t/T)^d$ of the labels. This contradicts the failure. More generally if the total number of cells is at most $B_0 t^v$ with $v>e$, the same argument with $\beta=v$ yields threshold $n/(B_0 T^v)$ on the corresponding range of test counts. The threshold uses the maximum budget $T$, which may exceed the actual number of tests.

## 2. The first partition at each node

We use the center candidates and the loss-of-depth argument of Note 1521. For clarity, a list of $s$ positions has $O_d(s^{a_d})$ candidates for a fixed $a_d\ge1$ such that every nonzero nonnegative weighting has one candidate of depth at least its total mass divided by $d+1$. These are obtained by listing the possible vertices of intersections of subset hulls.

Repeat labels as evenly as possible to the next power of two $N_0\ge n$. Each original label has one or two copies. Set $r_0=2R$ and repeat weights without change. The root has mass at least $N_0/r_0$. At each node let $N$ be its number of labels, a power of two, and $r\le r_0$ its ratio, meaning that mass at least $N/r$ is to be handled. Maintain
$$
                          N/N_0\ \ge\ (r/r_0)^b .                  \tag{2}
$$
The depth argument will give precisely this inequality.

Let $C_*$ be a sufficiently large constant, and take $D=4 C_*$. Let $K_0$ be the smallest power of two at least $(C_* r)^e$ and $K=\min(N,K_0)$. For $L\le t\le K^{1/e}$ we have $t\le 2C_* r\le T$. Restricting the covering cells from the original list to the node leaves a fraction at most
$$
  2(N_0/N)(t/T)^\beta
       \le 2(r_0/r)^b(t/T)^\beta
       \le 2\left(\frac{t}{2C_*r}\right)^\beta
       \le 2 t^e/K                                                   \tag{3}
$$
outside them. The factor two pays for the copies once, irrespective of recursion depth.

At an active node take the partition and representatives of Note 1524 with $B=2$. If $K=N$ simply take singletons, which have the required trace estimate also by (3). Otherwise the fraction of disagreement for any test between the labels and their representatives is at most
$$
                        C_0(K^{-1/e}+L^e/K).                        \tag{4}
$$
To specify active nodes, choose $0<\gamma<1$ with $\gamma a_d<e$. In the first assertion use $L=1$ and take $r$ above a sufficiently large constant. For the second choose $0<\alpha<1$ with $\alpha d<\xi/2$, require $r\ge R^\alpha$ as well, and choose $0<\sigma<1$ with
$$
                        \sigma e<\alpha\gamma(1-1/e).               \tag{5}
$$
Thus $L^e\le r^{e-1}$ in both cases. Choosing $C_*$ large makes (4) at most $1/(4(d+1)r)$ whenever $K=K_0$. This choice is independent of $D$ because (3) uses $B=2$.

## 3. Coarser levels

Put $s=\min(K,2^{\lceil\log_2 r^\gamma\rceil})$. On the $K$ representatives repeatedly pair the current labels and retain one of each pair until $s$ remain. At any level $q>s$ we can arrange that each $H\in\mathcal H$ separates at most
$$
                              C_1 q^{1-1/e}                         \tag{6}
$$
pairs. To check this, every sublist of the representatives at this node has at most $C(t^e+t\log(2K))$ distinct vectors on $t\ge L$ tests by Note 1524. Give weight one to every distinct test trace on the $q$ labels. When $m$ remain, normalize the weights as a distribution and take
$$
                            t=\lfloor c_1 m^{1/e}\rfloor
$$
with $c_1>0$ sufficiently small. For $m\ge C_2(L^e+\log^{e/(e-1)}(2K))$ we have $t\ge L$ and the number of classes is at most $m/2$. Thus at least half the labels are in nonsingleton classes. Formula (1) of Note 1524 yields a class of size at least two with mean disagreement at most $4d/(t+1)$. Conditioning on two distinct labels costs a factor at most two. Choose a pair of separation probability $O(m^{-1/e})$ and double the weight of every test trace separating it. Pair the remaining small tail arbitrarily.

The logarithm of the final total weight is at most
$$
 O_d(\log(2q))+O\left(\sum_{m=1}^q m^{-1/e}
                           +L^e+\log^{e/(e-1)}(2K)\right).
$$
The first term uses the polynomial bound on the number of halfspace traces. Since $q> s\ge r^\gamma$ whenever this step is used, and $K\le (2C_*r)^e$, this is $O(q^{1-1/e})$ by (5), or by $L=1$. Each trace is doubled only this many times up to a constant factor. This proves (6). An empty test family needs no estimate.

## 4. Recursion and costs

The groups at level $q$ each contain $N/q$ original node labels. Include the candidates at level $s$. For any weights of mass at least $N/r$, put each group's entire mass on its representative there and use the center of depth at least $N/((d+1)r)$. If a test containing it has original mass below $N/(2(d+1)r)$, the first partition loses at most $N/(4(d+1)r)$ by (4) and $w\le1$. An additional loss of at least $N/(4(d+1)r)$ must occur on the paired levels. This follows by telescoping the indicator along each path and bounding absolute differences.

By (6) and convergence of the sum of $1/\log^2(2q)$ over dyadic $q$, some group at a level $q>s$ must have mass at least
$$
       \frac{N}{C_3 r\, q^{1-1/e}\log^2(2q)}
            =\frac{N/q}{r_q},\qquad r_q=C_3 r\,q^{-1/e}\log^2(2q), \tag{7}
$$
for a sufficiently large fixed $C_3$. Indeed if not, sum the mass bounds over all edges changing side, at most one per separated pair. Include recursively every group at every such level with $r_q\ge1$. Groups at lower ratios cannot attain the threshold. For large enough active ratios we have
$$
                       r_q\le r q^{-1/b}\le r^{1-\gamma/b}
$$
since $b>e$. This proves (2) inductively, and ensures that the depth bound for the child is at least that required at its parent, for either exponent $b$ or $d+1$.

At inactive nodes use Note 1521 with ambient exponent $d$ and depth exponent $d+1$. For the first assertion their ratios are bounded, so one can decrease the depth constant to obtain exponent $b$. For the second assertion at a stopping ratio the size relative to $r^e$ increases by at most
$$
                 O(R^{\alpha d})\exp(O((1+\log\log(3R))^2)).
$$
At each active node the center candidates cost $O(r^e)$ and the sum of $e$-th powers of the child ratios is at most $O(r^e\log^{2e+1}(2r))$ by (7). The number of successive active nodes is $O(1+\log\log(3R))$. Multiplying these factors proves the stated size bounds, using $\alpha d<\xi/2$ in the second case. Transferring depth from the initial copies costs at most a factor of two in mass. This proves the theorem. $\square$
