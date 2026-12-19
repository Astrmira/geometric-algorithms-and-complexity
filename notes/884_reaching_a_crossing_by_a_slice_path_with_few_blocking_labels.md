# 884　在切片中绕行，只按挡路的不同标号数计

2026-12-19 · [English proof](#english) · [实际三步抽样](198_preparing_the_grid_before_inserting_the_last_triangles.md#knots) · [开缝](462_localizing_direct_and_lateral_switches_at_true_edges.md#slit) · [首末接触](524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#mark) · [单面上界](558_fixed_degree_linear_zones_and_a_smaller_spatial_subdivision_bound.md#main) · [定位](879_localizing_filled_direct_walls_after_two_colour_sampling.md#main) · [三重交](883_two_different_heavily_crossed_pairs_at_a_true_triple.md#main)

<a id="main"></a>

## 1　不强求竖直可见

固定 879 的 $L,R,A$ 和全部观察原边。仍用截段开部的普通横穿，略去本边所属的面。给整数 $b\ge0$。在 $P_e$ 内，从横穿 $x$ 的一个开扇区出发，走到 $e$ 的相对内部。起点以外的路要避开两张定义截段，其余 $A$ 面的截段至多遇到 $b$ 个不同标号。终点要避开所有其他在场截段，可取在本边的一个开子段内。允许路折返，横穿的投影也不必在 $e$ 的投影上。存在这样一条路就称为 $b$ 可达。按观察边和定义对去重。

**定理 1。** 用 879 的树，$b$ 可达而非近的横穿数 $E_k(b)$ 有
$$
           \boxed{\displaystyle
           \mathbb E[E_k(b)\mid L,R]\le
                  C_{\theta_0}(1+b)u^2\mathcal A(\min\{u,c^k\}).}    \tag{1}
$$
可用 $b=0$ 同时处理 879 的直接带和有上述通路的侧向换面。对 $A=R$ 它是确定性界。

<a id="proof"></a>

## 2　在抽薄后的表上计单面

**证明。** 如 881 对每个候选忽略两定义面的颜色，再取 $\rho=1/(2+b)$，将 $A$ 独立以此概率留下。称得到的表为 $A'$。若原来 $b$ 可达，固定一条路，只要求其余挡路者都不留、两定义面都在 $A'$。联合概率至少为 $e^{-1}(\theta\rho)^2$，条件仅给定 $A$ 在两定义面之外的状态。非近判定在此以前就已固定。

成功时在 $P_e$ 内按 462 第 2 节于各截段和 $e$ 相交处开极小缝。原出发扇区接到含 $e$ 的参考面。确实去掉路上可能的阻挡者后，除起点外已经有避开全部所用截段的路，开缝只会扩大补域。缝宽可对所有真横穿同时取小。设 $a=|A'|$，用 524 第 2 节及 558 第 1 节，每张非恒零切片的非近横穿数为 $O(a\mathcal A(\min\{u,c^k\}))$。这里只替换被观察的截段表，观察边仍取自 $L$。若 $a=0$ 约定计零。

恒零的切片至多 $\min(3u,c^k)$ 张，各用 $O(a\mathcal A(u))$，按 516 第 3 节合计。所有切片的总量至多 $Cua\mathcal A(\min\{u,c^k\})$。用 $\mathbb E a\le\theta\rho u$，再除以成功系数即得 (1)。两张定义面的概率只损失了一次逆抽样率，因为单面估计与被观察的截段数成正比。$\square$

<a id="application"></a>

## 3　两个代入

一、在 883 用 $b$ 可达横穿取代带内横穿。$H=2+t+s+b$，则
$$
       \mathbb E[J_{t,s}+D_{t,s}\mid L,R]\le
       C_{\theta_0}\left(\frac{s(1+b)u^2\mathcal A(H)}{t}
                                      +\frac{m_R}{H^2}\right).       \tag{2}
$$
非近点用 (1)。沿交线到一个近横穿后接上绕行路径，本边所属的面在该切片仅给出本边，在第一次到本边时就可停。因此 881 用 $h=s-1+b$ 即可。其余项和 $k$ 的选择如 883，只把 $H$ 换成上式。882 的围框也可用这些横段，右边乘 $1+b$ 即可，重数上界另记。

二、在 198 最后一批真面加入以前，取 $L=\Omega$，$A=R$ 就是真面，$b=0$。该篇第 3 节和 462 第 2 节保证普通同侧换面满足可达性。按观察边与定义对的重数有常数界。于是对这套图册 **不必判定哪些普通换面是直接可见的**。用 (2) 的 $s=1$ 并对 $\Omega,R$ 取期望，两个不同真实定义对均有至少 $t$ 次紧邻普通横穿的三重交数，加上具有这么多紧邻横穿的原端数，其期望为
$$
                 O\left(r^2\mathcal A(2+t)/t+
                              m(r/n)^3/(2+t)^2\right).
$$
这里用 $\mathbb E |\Omega|^2=O(r^2)$ 及 $\mathbb E m_R=mp^3$。若从图册按有界重数计，门槛相应除以该常数。

本篇没有将 611 的平行补墙或 780 的新切口视作 $P_e$。观察边总数以及不同竖平面的计数都用到了原边身份。

<a id="english"></a>

## English proof

Use the data of 879 and omit the owner of each observing edge $e$ on its vertical plane $P_e$. Call an ordinary crossing $b$-reachable if a path in this plane starts in an incident open sector and reaches an open portion of $e$, missing its two defining traces after departure and meeting at most $b$ distinct other labels of $A$. Its endpoint is away from the other present traces. The projection of the crossing need not lie over $e$. Count once per observer and pair. The expected number of non-near such crossings conditional on $L,R$ is
$$
              O_{\theta_0}((1+b)u^2\mathcal A(\min\{u,c^k\})).
$$

Thin $A$ at rate $\rho=1/(2+b)$ to $A'$. Reachability ignores the two defining colours. Given the other colours, fix a successful path when one exists. Both definers survive and all other labels of the path disappear with probability at least $e^{-1}(\theta\rho)^2$. Nearness was already fixed. On success open tiny slits in the traces at their meetings with $e$ as in 462 §2. The chosen sector meets the common reference face along $e$, since the cleared path already avoids all retained traces except at departure. Slits only enlarge the complement.

Write $a=|A'|$. By the extreme-contact argument of 524 §2 and the single-face estimate of 558 §1 each nonexceptional plane costs $O(a\mathcal A(\min\{u,c^k\}))$ missed crossings. The observers are still all the edges of $L$. The at most $\min\{3u,c^k\}$ planes on which the product vanishes identically cost $O(a\mathcal A(u))$ each, absorbed by the comparison in 516 §3. Thus the total for the thinned family is $O(ua\mathcal A(\min\{u,c^k\}))$. Use $\mathbb E a\le\theta\rho u$ and divide by the success factor. Only one inverse sampling rate remains.

In 883 replace direct crossings by these crossings. Put $H=2+t+s+b$. The bound becomes
$$
    \mathbb E[J_{t,s}+D_{t,s}\mid L,R]\le C_{\theta_0}
          \left(s(1+b)u^2\mathcal A(H)/t+m_R/H^2\right).
$$
After following the true line, append the slice path up to its first meeting with $e$ or departure from the leaf. The owner meets this slice only on $e$. Thus 881 applies with $h=s-1+b$. All other estimates use the same depth as 883 with this new $H$. The frame bound in 882 also holds with the extra factor $1+b$.

Before insertion of the last faces in 198, use $L=\Omega$, $A=R$ and $b=0$. By 198 §3 and 462 §2 the ordinary same-side switches are accessible, including lateral ones, with bounded multiplicity per observer and pair. Taking $s=1$ and averaging over the original experiment gives $O(r^2\mathcal A(2+t)/t+m(r/n)^3/(2+t)^2)$ for the two-pair junctions and physical ends of 883, since $\mathbb E|\Omega|^2=O(r^2)$ and $\mathbb E m_R= m(r/n)^3$. This does not include the parallel auxiliary planes of 611 or the additional sections of 780.
