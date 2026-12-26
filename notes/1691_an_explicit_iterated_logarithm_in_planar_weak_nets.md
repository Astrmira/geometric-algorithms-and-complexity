# 1691　平面弱网的二重对数幂可降到 $5/2$，另有三重对数因子

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [前一上界](1688_a_reciprocal_square_root_logarithm_up_to_iterated_logs_for_planar_weak_nets.md#main) · [种子与轮数](1690_a_single_logarithm_in_the_cubic_seed_bound_up_to_iterated_logs.md#main) · [方向配权](1678_a_power_of_the_logarithm_below_three_halves_in_planar_weak_nets.md#main) · [短区间](1673_a_square_root_of_a_logarithm_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 令 $T=\lceil\log_2(2R)\rceil,\ b_R=\log(2T),\ c_R=1+\log(2+b_R)$。对每个有限支撑平面概率及 $R\ge2$，命中全部质量至少为 $1/R$ 的凸集的弱网可取大小
$$
               \boxed{O(R^{3/2}T^{-1/2} b_R^{5/2} c_R^6).}           \tag{1}
$$
因此 1688 的二重对数指数可取任意固定的 $5/2+\eta$，$\eta>0$。这里仍有主幂差距。证明用三项改变，分别处理生成、横档密度和刺点费用。

## 1　按人口合并各档的密度

沿用 1688 第 1 节和 1678 命题 2。记 $D=n/t$，$m=\sqrt D$，$L=\log(2D)$，$b=\log(2L)$，$c=1+\log(2+b)$。取
$$
       l=\frac{\sqrt L}{b^{3/2}c^4},\qquad u=m/l,\qquad W_*=Du .
$$
断言 $O(W_* b)$ 个预刺点足以使未中行的总权小于 $W_*/2$，梯形负载仍容许 $10t\log_2(2D)$。只考虑 $D$ 充分大。

反设减权后总权 $W=W_*/2$。按 1688 及 1678 抽样，直至已列出每行 $O(b)$ 个横档，共漏 $O(m^4L^{-7}+m^3 L^5)$ 条旗。**每行保留全部所列档，在每个档内分别选择高度段。** 一个行档内低于最高项一半者被最高项支配，至多 $O(L)$ 个。再选一个高度比至多 $1.005$ 的最满段，只付固定比例。每个原行每档至多用一次，在给定档内的出现及历史都对应不同原行。各档内按所选高度下端点排序，1678 第 2 节仿射带历史上界逐档适用。总损失中的加性项 $O(m^3 bL)$ 可略。

在第 $i$ 档，用 $m^3,m^3,m^4$ 归一化点、行、旗数为 $x_i,y_i,e_i$。点只属一档，行可属多档。故
$$
 \sum x_i\lesssim1/l,\quad \max y_i\lesssim1/l,\quad
 \sum y_i\lesssim b/l,\quad \sum e_i\gtrsim l^{-2}.                 \tag{2}
$$
去掉点度大于 $mL^4$ 的点不影响 (2)，因为对固定点没有复制行，可对原行按 1677 式 (2) 计高次损失。各档仍满足该式，即 $e_i\lesssim L((x_i y_i)^{2/3}+(x_i+y_i)/m)$。舍弃 $x_i y_i<L^{-12}$ 的档，损失至多
$$
 O\left(L^{-1}\sum_i\sqrt{x_i y_i}+Lb/(ml)\right)=o(l^{-2}),
$$
这里用了 $l\le\sqrt L$。对余档用
$$
        \sum_i(x_i y_i)^{2/3}
          \le (\sum x_i)^{2/3}(\sum y_i^2)^{1/3}
          \lesssim b^{1/3}l^{-4/3}.
$$
因此有**单档**满足
$$
            x_i y_i\ge L^{-12},\qquad
            \frac{e_i}{(x_i y_i)^{2/3}}\gtrsim l^{-2/3}b^{-1/3}.      \tag{3}
$$

## 2　相对密度传到消元

在这一档内才按 $p=11/20$ 最大化 $\Phi=e/(xy)^p$。起始值至少为常数乘 $l^{-2/3}b^{-1/3}L^{-12(2/3-p)}\gg L^{-2}$。对每个达到 $L^{-2}$ 的子矩形，1677 第 2 节给出 $\Phi\lesssim L^4(xy)^{1/20}$，故 $xy\ge L^{-121}$。此时割线界中的线性项已可吸收，$\Phi\lesssim L(xy)^{2/3-p}$，故 $xy\ge L^{-27}$ 且 $e\ge L^{-17}$。所有这些尺度均在 1688 第 2 节的容许范围内。

照该节做五段选择、保留共同点、早段最大化、两轮清理、最后最大化。每次传递 $\Phi$ 至少保留固定比例，仍有上段规模界。因 $xy\le x_i y_i$，最终表的相对密度至少为
$$
      \Delta=c_1 l^{-2/3}b^{-1/3},\qquad
                  \Delta^{-3}=O(L b^{-2} c^{-8}) ,                  \tag{4}
$$
其中 $c_1>0$ 充分小。此处用的是 $\Phi(xy)^{p-2/3}$，没有把先选单档的代价计算两次。

用 1690 式 (2)，得 $S=O(\Delta^{-3}b c^2)$，$h=O(b c^5)$。在 [1687 第 2 至 4 节](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) 用这两个数，整图微分部分不变。归一化传播的对数费用为 $O((h+1+\log\log(4m))\log B)=o(G)$，由 1688 式 (5) 得到。消元只用 $r\le2S$ 个变量和次数 $2^{O(h+1)}$。所以该篇非零读数下界 $\exp(-W_{\rm alg})$ 中
$$
       \log W_{\rm alg}\lesssim (1+S)(1+h)
              \lesssim \Delta^{-3} b^2 c^7=O(L/c)=o(\log m).
$$
这足够按 1688 第 3 节移动早段点，在中段得到仍非零而模至多 $\exp(-G/2)$ 的归一三点行列式，矛盾。预刺点后的总权断言得证。

## 3　短区间只需为竖条数的对数平方付费

在 1673 第 1 节的条件下，$s$ 条竖条，总权 $U$，合格取权至少 $q$，每条至多 $q/(4D_0)$，$D_0=7000^2$。将该节成本改成
$$
                        O\big((1+\log s)^2 U/q\big).                 \tag{5}
$$

将竖条补至 $2^a$ 条建均分二叉树，$a=\max(1,\lceil\log_2 s\rceil)$。每个内节点只用其条内记录，在直线参数二进方格树上以累计权 $v/(4a)$ 为阈值标记，$v=q/D_0$。达到阈值则标记并扣除已累计权，再补上分叉标记，做法同 1673。每个标记**只在本内节点的左右分界**放该节的两点，空侧不必放。每层记录总权至多 $U$，共 $a$ 层，成本如 (5)。

高度为零时沿用原处理。否则按 1673，有合适尺度的一个参数格内取权至少 $v$。只看这些记录，沿竖条树每次进入权较大的一侧。必有一次左右均至少 $v/(2a)$，否则最后单条仍有超过 $v/2$，矛盾。在该内节点的参数树上，此参数格内最高的标记唯一，其下未包含的格内权小于 $v/(4a)$，由累计及分叉标记知。因此标记下左右各有一条所取记录，分界确实分开它们。格宽只减小，原来的弦及基线估计给出命中。

## 4　只分两类包

按 1673 第 2 节先分 $P$ 带，递归处理一带内至少 $k/100$ 的包，$k=\lceil n/R\rceil$，再付横距集中费用 $O_P(R^{5/4})$。一般位置、先等量复制、上下左右反射同该篇。余包保留至少 $\beta k/2$ 项，至多 $AT$ 个横档。**固定** $t=\lfloor\beta k/16\rfloor$，故 $D\asymp R$。取大常数 $K_0$，分档人数大于 $k/(K_0 b_R)$ 和不大于此数的两类。对每个包选合计人数较大的一类，仍有至少 $2t$ 项。

* 第一类至多 $K_0 b_R$ 档，记 $F=b_R$。用第 1、2 节预刺点及预算 $W_*$。
* 第二类至多 $AT$ 档，记 $F=T$。在 1672 式 (2) 取 $\xi=1/8,r=\lceil L^{32}\rceil,K=2T$，每档人数门槛由 $K_0$ 足够大保证。预算可取大常数乘 $R^{3/2}T^{1/2-12}+R T^4$。

每类用 $s_F=\lceil M F^4\rceil$ 条均衡细竖条，任一条已有 $k/(C F)$ 项就先递归。余包测试这类内每个 $t$ 元子集。按 1673 第 4 节的方向及梯形配权，设本类预算为 $W_0$，另付 $O(W_0)$ 个点后有总权至多 $tW_0$ 的方向记录。每个未中包在每起点上截到一后兼容权仍至少 $t/2$。在每档的 $2^{18}$ 个短区间中，必有一个得权 $q=c_2 t/F$ 以上。选 $C$ 使 $k/(CF)\le q/(4D_0)$。用 (5) 并按记录起点所在短区间求和，另付 $O(F(1+\log F)^2 W_0)$。第一类包含预刺点共花 $O(R^{3/2}T^{-1/2} b_R^{5/2} c_R^6)$，第二类费用更低阶。

递归参数上限为 $200R/P$ 及各类 $2CFR/(P s_F)$，对 $R^{3/2}$ 的系数和至多
$$
             200^{3/2}/\sqrt P+
              (2C)^{3/2}\sum_{F=b_R,T} F^{-1/2}/\sqrt{PM}
$$
（若对固定个数的反射分别调用，第二项再乘该固定数）。先取 $P$，定其余常数后取 $M$，总和小于一半。参数上限均在 $[c_3 R/T^3,R/2]$ 内，对数因子之比一致趋一。有界参数及还原有限支撑概率沿用 1673，归纳得 (1)。$\square$

<a id="english"></a>

## An explicit iterated logarithm in the bound for planar weak nets

**Theorem.** Put $T=\lceil\log_2(2R)\rceil$, $b_R=\log(2T)$ and $c_R=1+\log(2+b_R)$. Every finitely supported planar probability measure admits a weak $1/R$-net for all convex sets of size (1). Thus any fixed exponent strictly above $5/2$ suffices for the double logarithm in 1688.

**Pooling horizontal bins.** Use Proposition 2 of 1678 as in 1688 with $D=n/t$, $m=\sqrt D$, $L=\log(2D)$, $b=\log(2L)$, $c=1+\log(2+b)$, $l=\sqrt L/(b^{3/2}c^4)$, $u=m/l$ and $W_*=Du$. We claim that $O(W_*b)$ preliminary piercing points force weight below $W_*/2$ for the remaining rows, with trapezoid load up to $10t\log_2(2D)$.

Suppose the weight after scaling equals $W_*/2$. Use the sampling and rank lists of 1688 and 1678, missing $O(m^4L^{-7}+m^3 L^5)$ flags. Keep all $O(b)$ listed bins per row and choose heights separately in each. At most $O(L)$ entries in a row-bin are below half the maximum by domination. A most populated height interval of ratio $1.005$ then keeps a constant fraction. Each original row occurs at most once within a bin, so ordering separately by height endpoint preserves the history estimate from Section 2 of 1678. The additive loss is $O(m^3 b L)$.

Normalize points, rows and flags in bin $i$ by $m^3,m^3,m^4$ to get $x_i,y_i,e_i$. Points belong to just one bin, giving (2). Removing degrees above $mL^4$ costs as in Section 2 of 1677 since there is no duplication at a fixed point. In each bin $e_i\lesssim L((x_i y_i)^{2/3}+(x_i+y_i)/m)$. Discard bins with $x_i y_i<L^{-12}$. Their total costs at most $O(L^{-1}\sum\sqrt{x_i y_i}+Lb/(ml))=o(l^{-2})$. By Hölder the sum of $(x_i y_i)^{2/3}$ is at most $(\sum x_i)^{2/3}(\sum y_i^2)^{1/3}\lesssim b^{1/3}l^{-4/3}$. This proves (3).

**From relative density to elimination.** Maximize $\Phi=e/(xy)^p$ with $p=11/20$ inside that bin. Its initial value is at least a constant times $l^{-2/3} b^{-1/3}L^{-12(2/3-p)}\gg L^{-2}$. For any rectangle with $\Phi\ge L^{-2}$, Section 2 of 1677 gives $\Phi\lesssim L^4(xy)^{1/20}$, hence $xy\ge L^{-121}$. This absorbs the linear terms of the secant bound, yielding $\Phi\lesssim L(xy)^{2/3-p}$, $xy\ge L^{-27}$ and $e\ge L^{-17}$. These suffice for Section 2 of 1688. Its five intervals, common points, early maximization, cleaning and final maximization preserve at least a constant fraction of $\Phi$. Since $xy\le x_i y_i$, the final relative density $\Phi(xy)^{p-2/3}$ is at least (4).

By 1690 we have $S=O(\Delta^{-3} b c^2)$ and $h=O(b c^5)$. In Sections 2–4 of 1687 the full differential estimate is unchanged. Normalized propagation costs $O((h+1+\log\log(4m))\log B)=o(G)$ on the logarithmic scale by (5) of 1688. Elimination uses at most $2S$ variables and degree $2^{O(h+1)}$. For the resulting nonzero lower bound $\exp(-W_{\rm alg})$ we obtain $\log W_{\rm alg}\lesssim(1+S)(1+h)\lesssim\Delta^{-3}b^2 c^7=O(L/c)=o(\log m)$. Section 3 of 1688 gives a nonzero normalized middle determinant of modulus at most $\exp(-G/2)$, a contradiction. This proves the weight claim.

**Short intervals.** Under Section 1 of 1673 let $s$ be the strip count, $U$ the weight, $q$ the required selection and $D_0=7000^2$. We prove (5). Build a balanced binary tree of depth $a=\max(1,\lceil\log_2 s\rceil)$ on strips padded with empties. At each internal node use just its records in the dyadic line-parameter tree. Mark at accumulated weight $v/(4a)$ for $v=q/D_0$, subtract the charged weight, and mark branch points of the resulting marks. Place the two piercing points of 1673 at just the boundary between the two children for each mark. Empty sides need no points. Each level has total weight at most $U$, giving (5).

Use the old zero-height case. Otherwise a parameter cell at the required scale carries selected weight at least $v$. Following heavier children for this selected weight in the strip tree, one split has both sides of weight at least $v/(2a)$. Otherwise the final strip carries more than $v/2$, violating the cap $v/4$. In the parameter tree at that split the cell has a unique highest mark within it, missing less than $v/(4a)$ of its weight. Thus selected records on both sides occur under that mark. The cell width only decreases, so the chord and baseline argument of 1673 applies at the chosen boundary.

**Two classes.** Use $P$ coarse slabs, recursion at $k/100$ and horizontal concentration as in Section 2 of 1673, where $k=\lceil n/R\rceil$. The remaining selection has at least $\beta k/2$ points in at most $AT$ bins. Fix $t=\lfloor\beta k/16\rfloor$, so $D\asymp R$. For each packet choose the more populous class of bins, splitting by whether the occupancy exceeds $k/(K_0 b_R)$ for a large constant $K_0$. This leaves at least $2t$ points.

The first class has at most $K_0 b_R$ bins. Use $F=b_R$, the preliminary piercing above and budget $W_*$. The other has at most $AT$ bins. Use $F=T$ and budget a large constant times $R^{3/2}T^{1/2-12}+R T^4$ by (2) of 1672 with $\xi=1/8$, $r=\lceil L^{32}\rceil$, $K=2T$. The occupancy hypothesis follows by choice of $K_0$.

For either class use $s_F=\lceil M F^4\rceil$ balanced strips and recurse if one contains at least $k/(CF)$ selected points. Otherwise test all $t$-subsets in the chosen class. By Section 4 of 1673, for budget $W_0$ another $O(W_0)$ piercing points suffice to obtain direction records of total weight at most $tW_0$. At least $t/2$ compatible weight remains per missed packet after capping at one per origin. Some short interval among $2^{18}$ per bin carries $q=c_2 t/F$. Choose $C$ so $k/(CF)\le q/(4D_0)$. Apply (5) and sum by originating interval for cost $O(F(1+\log F)^2 W_0)$. The first class including preliminary piercing costs (1), the other is lower order.

The recursion uses upper parameters $200R/P$ and $2CFR/(P s_F)$. The sum of relative coefficients for the power $3/2$ is at most $200^{3/2}/\sqrt P+(2C)^{3/2}\sum_{F=b_R,T} F^{-1/2}/\sqrt{PM}$ up to a constant on the second term for reflections. Choose $P$ first and $M$ last so the sum is below one half. All upper parameters lie between $c_3R/T^3$ and $R/2$, so logarithmic weight ratios tend uniformly to one. Induction and the finite-support reduction from 1673 prove (1). $\square$
