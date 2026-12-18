# 601　二部关联表两侧独立抽点后仍有幂次密度界

2026-12-18 · [English proof](#english) · [双侧密度的作用](597_two_sided_density_and_stable_propagation_on_affine_rows_and_pencils.md#main) · [早先用不同标号恢复的表](443_simultaneous_amplification_in_planar_weak_net_obstructions.md#main)

<a id="main"></a>

## 1　平均次数保留任意一个正幂

对二部图 $U,V,E$，记 $N=|U|,J=|V|,I=|E|>0$，平均度数 $D=I/N,\ m=I/J$。固定 $0<\alpha,\beta<1,\ \alpha+\beta>1$。对每个 $A\subseteq U,\ B\subseteq V$ 要求
$$
      \mu(A,B):=\frac{|E\cap(A\times B)|}I
                 \le a^\alpha b^\beta,\qquad
           a=\frac{|A|}N,\quad b=\frac{|B|}J .                    \tag{1}
$$
还要求两侧最大度数均至多本侧平均值的 $M$ 倍，$M$ 固定。最小度数已由 (1) 保证至少为平均值的 $\alpha,\beta$ 倍。

**定理 1。** 设规模参数 $r\to\infty$，$N,J\le r^C$。从 $U,V$ 分别按概率 $p,q$ 独立抽顶点，保留诱导子图。假设固定 $\nu>0$ 且
$$
                          pm,\ qD\ \ge r^\nu .                     \tag{2}
$$
有固定 $0<\alpha'<\alpha,\ 0<\beta'<\beta$，$\alpha'+\beta'>1$，使所得子图按**新的两侧大小和新边数**满足 (1) 的 $\alpha',\beta'$ 版本，前面系数仍为一。失败概率至多 $\exp(-r^{c})$，其中 $c>0$ 固定。常数可依赖 $\alpha,\beta,C,M,\nu$。

对原图中的**每个顶点**，即使它自己未抽到，抽到的邻居数也同时是期望的 $1\pm r^{-c}$ 倍。两侧抽样数和诱导边数也有同样的相对精度。可以在多项式多次抽样上同时使用，只需每次各自有指定的分布。

<a id="sparse"></a>

## 2　先只抽标号侧，用稀疏子集说明另一侧的选择

写 $\epsilon=r^{-\nu/20}$。先只按 $p$ 抽 $U$ 得 $U'$。以下给出不要求 (1) 的传递不等式。对所有 $A\subseteq U', B\subseteq V$，置 $k=|A|,\ a=k/(pN),\ b=|B|/J$。若 $k\le pN$，则以定理中的高概率，同时有
$$
 \frac{|E\cap(A\times B)|}{pI}
       \le\max_{|A_0|\le\lceil k/p\rceil}\mu(A_0,B)
                   +O_M(\epsilon)(a+b).                           \tag{3}
$$
$k>pN$ 时右边可用 $\mu(U,B)$。空集显然。若 $k<\epsilon pm$，左边至多 $k|B|/(pI)<\epsilon b$。只看更大的 $k$。

记 $g(u)=|E(u)\cap B|$，其中 $E(u)$ 表示邻居集。**即使 $B$ 是看到 $U'$ 以后选的**，也可用一个很短的清单表示整列 $g$ 到所需精度。令
$$
      T=D\max(1,b/a),\qquad
      z=\min\{1,C_M\log(2r)/(\epsilon^2 T)\}.
$$
有 $B_0\subseteq B$，$|B_0|\le 2z|B|$，使
$$
             \left|\,|E(u)\cap B_0|/z-g(u)\right|\le\epsilon T
                                    \quad(u\in U).                \tag{4}
$$
$z=1$ 可全取。否则独立按 $z$ 取子集，$g(u)\le MD\le MT$，由二项尾界和 $N\le r^C$，取 $C_M$ 充分大使同时失败概率小于 $1/4$。这里 $C_M$ 也允许依赖 $C$。大小限制的失败概率至多 $1/2$，故能同时实现。清单大小满足
$$
           2z|B|\le \frac{2C_M k\log(2r)}{\epsilon^2 pm},          \tag{5}
$$
用了 $J/D=N/m$。

## 3　同时控制所有短清单

对固定 $k$，所有可能的清单和由 $|E(u)\cap B_0|$ 的任一整数门槛给出的集合 $H\subseteq U$，其总数至多
$$
 \exp\left[O_{C,M}\left(\log(2r)+
                   \frac{k\log^2(2r)}{\epsilon^2 pm}\right)\right].
$$
对每个固定 $H$，若 $p|H|\ge k$，则 $\min(k,|H\cap U'|)\le k$。否则由二项尾界，除概率 $\exp(-\Omega(\epsilon^2 k))$ 外，
$$
        \min(k,|H\cap U'|)\le\min(k,p|H|)+\epsilon k .              \tag{6}
$$
因为 $k\ge\epsilon pm$ 且 $pm\ge r^\nu$，总数的对数是 $o(\epsilon^2 k)$。故 (6) 同时对全部 $k$ 和短清单成立，失败概率至多 $\exp(-r^{c})$。这次取并在选 $B$ 前已完成。

若把 $|E(u)\cap B_0|/z$ 截到 $[0,MD]$，它的上水平集仍在清单中，且 (4) 仍成立。对截后的函数 $g_0$ 的上水平集积分 (6)，用最大若干项之和的分层公式，
$$
     \sum_{u\in A}g_0(u)
           \le p\max_{|A_0|\le\lceil k/p\rceil}\sum_{u\in A_0}g_0(u)
                            +\epsilon kMD.
$$
两边由 (4) 换回 $g$，误差至多 $(2k+p)\epsilon T$。因 $kT/(pI)=\max(a,b)$，得到 (3)。$\square$

<a id="induce"></a>

## 4　两次传递

由二项尾界，$|U'|$ 和原来所有行的保留长度各自与期望之比在 $1\pm\epsilon$ 内，失败概率也是 $\exp(-r^c)$。因而第一次抽样后的平均度数与最大最小度数之比仍受控。对 (3) 代入 (1)，把 $a$ 改成实际比例 $|A|/|U'|$，把边分母改为实际边数，可得
$$
             \mu'(A,B)\le (1+O_M(\epsilon))a^\alpha b^\beta
                                       +O_M(\epsilon)(a+b).
                                                                    \tag{7}
$$
若 $k<\epsilon pm$ 直接用小集合估计，无须取整。否则 $\lceil k/p\rceil/(k/p)\le1+1/k\le1+\epsilon$。$k>pN$ 时 $a$ 的实际比例至少 $1-O(\epsilon)$，也满足 (7)。

条件于第一次抽样，在另一侧重复 (3)，此时每个 $U'$ 顶点的度数仍是原度数，平均值是 $(1+O(\epsilon))D$。可将第二次清单证明中 $\nu$ 的门槛改为 $qD/2\ge r^\nu/2$，保留同一 $\epsilon$。把所得原图极大值用 (7) 估计，取整与改分母完全相同。两次后仍有 (7)，此时各量按最终子图计。两侧最大度数至多平均值的 $2M$ 倍，最小度数至少为平均值的 $\alpha-O(\epsilon),\beta-O(\epsilon)$ 倍。原图每个顶点的邻居集中性直接在两次抽样上取并即可。

<a id="one"></a>

## 5　去掉加性项并恢复系数一

取 $\alpha'<\alpha,\beta'<\beta$，使 $d'=\alpha'+\beta'>1$ 充分接近一，具体取
$$
             C(d'-1)<\frac{\nu}{40}\min(1-\alpha',1-\beta').
                                                                    \tag{8}
$$
这是可能的，可先在开矩形内取和为一的两个数。以下 $a,b$ 按最终表计。除 (7) 外还有 $\mu'\le2M\min(a,b)$。由 $\min(A+B,H)\le A+\min(B,H)$，可把 (7) 的加性项换成 $O_M(\min\{\epsilon(a+b),a,b\})$。若 $a\ge b>0$，则
$$
      \min(\epsilon a,b)\le \epsilon^{1-\beta'}a^{1-\beta'} b^{\beta'}
                           =o(a^{\alpha'}b^{\beta'}),
$$
因 $a\ge r^{-C}$ 和 (8)。交换两侧处理 $a\le b$。故只要 $a,b$ 有一个离一至少固定小常数，(7) 的首项由指数的严格下降留出余量，所求界成立。

若 $a=1-x,\ b=1-y$ 都接近一，由最小度数和 (7) 在两个补集上的界，
$$
   \mu'(A,B)\le 1-\alpha x-\beta y
           +O_M(\epsilon)(x+y)+(1+O_M(\epsilon)) x^\alpha y^\beta.
$$
最后一项至多 $2(x+y)^{\alpha+\beta}$。由 $\alpha+\beta>1$，在足够小的固定邻域内，对充分大 $r$ 右端不超过 $(1-x)^{\alpha'}(1-y)^{\beta'}$，可直接用二阶 Taylor 余项 $O((x+y)^2)$ 比较。空集无需估计。$\square$

<a id="english"></a>

## English proof

**Theorem.** In a bipartite graph write $N,J,I$ for the sizes of the two sides and the edge set, $D=I/N,\ m=I/J$. Assume (1) on all restrictions with $0<\alpha,\beta<1,\ \alpha+\beta>1$. Maximum degrees are at most $M$ times the respective averages. Suppose $N,J\le r^C$ for $r\to\infty$. Sample vertices independently on the two sides at rates $p,q$ with $pm,qD\ge r^\nu$, $\nu>0$ fixed. With failure probability at most $\exp(-r^c)$ for some fixed $c>0$, the induced graph satisfies (1) in its own normalization with fixed smaller exponents $\alpha',\beta'$ still summing to more than one and leading constant one. All original vertices, even if unselected, retain neighbour counts within relative error $r^{-c}$ of expectation. The two vertex counts and total edge count have the same concentration.

**One-side estimate.** Take $\epsilon=r^{-\nu/20}$ and sample just $U$ at rate $p$ to obtain $U'$. We prove (3) simultaneously for all $A\subseteq U'$ and $B\subseteq V$, where $k=|A|,\ a=k/(pN),\ b=|B|/J$. The first term is the largest original edge fraction from a set of at most $\lceil k/p\rceil$ labels into $B$. If $k<\epsilon pm$ the left side is at most $\epsilon b$ directly. The transfer uses the maximum degree bound, independent of (1).

For nonempty sets with $k\ge\epsilon pm$, consider $g(u)=|E(u)\cap B|$, with $E(u)$ the neighbourhood. Put $T=D\max(1,b/a)$ and $z=\min(1,C_M\log(2r)/(\epsilon^2T))$. There exists $B_0\subseteq B$ with size at most $2z|B|$ satisfying (4) for all original labels. Indeed, unless $z=1$, sample $B$ at rate $z$. Since $g(u)\le MT$, a binomial tail bound and union bound give failure probability below $1/4$ with $C_M$ sufficiently large depending also on $C$. The size condition fails with probability at most $1/2$. The size bound implies (5) using $J/D=N/m$.

For each $k$, consider every list of size at most (5) and every threshold set $H$ for the neighbour counts into that list. Their number has logarithm $O_{C,M}(\log(2r)+k\log^2(2r)/(\epsilon^2pm))=o(\epsilon^2 k)$. For fixed $H$ with $p|H|<k$, (6) follows with failure probability at most $\exp(-\Omega(\epsilon^2 k))$ by the binomial tail bound. For larger $H$ it is automatic. Thus (6) holds simultaneously, with the claimed probability, even for lists representing sets $B$ chosen after seeing $U'$.

Truncate $|E(u)\cap B_0|/z$ to $[0,MD]$, calling the result $g_0$. This preserves (4). Integrating (6) on its level sets gives
$$
            \sum_A g_0\le p\max_{|A_0|\le\lceil k/p\rceil}
                             \sum_{A_0} g_0 +\epsilon kMD .
$$
Replacing $g_0$ by $g$ costs at most $(2k+p)\epsilon T$. Since $kT/(pI)=\max(a,b)$ this proves (3).

**Both sides.** Standard binomial tails give relative error at most $\epsilon$ for the sampled label count and each original row's surviving length, using the minimum degrees from (1). Insert (1) into (3) and use the new denominators to obtain (7). In the small-set case use the direct estimate. Otherwise $\lceil k/p\rceil/(k/p)\le1+\epsilon$, and for $k>pN$ the actual fraction is at least $1-O(\epsilon)$. Conditional on this first step, apply (3) to the other side, using (7) for its maximum. The average degree there relevant to (2) is $(1+O(\epsilon))D$, so the same proof works with $r^\nu/2$ and unchanged $\epsilon$. This again yields (7), normalized in the final graph. Minimum degrees are at least $\alpha-O(\epsilon),\beta-O(\epsilon)$ times their respective averages, and maximum degrees at most $2M$ times the averages. Concentration at unselected vertices follows directly from the two independent samplings.

**Removing the additive term.** Choose smaller positive exponents summing to just over one, as in (8). The edge fraction is bounded by $2M\min(a,b)$ as well as (7), so truncate the additive error in (7) to $O_M(\min(\epsilon(a+b),a,b))$. For $a\ge b>0$ use $\min(\epsilon a,b)\le\epsilon^{1-\beta'}a^{1-\beta'}b^{\beta'}=o(a^{\alpha'}b^{\beta'})$ by (8) and $a\ge r^{-C}$. Reverse the sides for $a\le b$. Away from a fixed small neighbourhood of $(1,1)$, decreasing the exponents now absorbs both errors.

For $a=1-x,b=1-y$ close to one, subtract the edges at the omitted vertices using minimum degrees, and add their common edges back by (7). The result is at most $1-\alpha x-\beta y+O_M(\epsilon)(x+y)+2(x+y)^{\alpha+\beta}$. This is bounded by $(1-x)^{\alpha'}(1-y)^{\beta'}$ on a sufficiently small fixed neighbourhood for large $r$, by the strict exponent gaps and $\alpha+\beta>1$. $\square$
