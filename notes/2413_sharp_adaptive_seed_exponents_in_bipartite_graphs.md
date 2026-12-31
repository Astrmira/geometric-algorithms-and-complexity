# 2413　看完全图以后再挑种子，恢复树的指数也可能最优

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1932](1932_the_number_of_interpolation_rounds_up_to_an_additive_constant.md) · [2412](2412_branching_interpolation_trees_with_prescribed_leaf_positions.md) · [有限核验](../experiments/handbook_20261223/branching_trees_adaptive_seeds_and_polynomial_carries.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一族图上的两个下界

用 [2412](2412_branching_interpolation_trees_with_prescribed_leaf_positions.md#s1) 的两步更新，固定整数 $q\ge r\ge1$，$q\ge2$。$r\ge2$ 时取实数 $a\ge3$，$r=1$ 时取 $a\ge5$。写
$$
          \alpha=\frac{q(r+1)}{qr-1},\qquad
          \gamma_t=\alpha(1-(qr)^{-t}).
$$
存在两侧皆有 $m^{a+o(1)}$ 个顶点、各度都是 $m^{1+o(1)}$ 的图，满足该文的无四圈条件，$r=1$ 时也满足四步路条件。在这族图上只从 $B$ 侧选种子，允许看完图自由选，也允许反复使用已知标号。

* 任意固定 $t\ge1$，使 $B$ 在 $t$ 轮达到任意固定正比例所需的最少种子数为 $m^{a-\gamma_t+o(1)}$。将目标提高到全部 $B$ 也一样。
* 不限轮数时，最少种子数为 $m^{a-\alpha+o(1)}$。更强地，对固定 $\delta>0$，$s\le m^{a-\alpha-\delta}$ 个种子最终所知的 $B$ 顶点不超过 $C_\delta s$，常数可依赖 $a,q,r$。

这里的上界都由 [2412](2412_branching_interpolation_trees_with_prescribed_leaf_positions.md) 给出。特别在 $a=5,r=1$，$d=q-1$ 时，$3-2/d$ 是只用这些图条件的最佳保证。对 $d=1$，这族图在 $t$ 轮所需种子主幂恰为 $1+4/2^t$。下文没有给这些图配平面坐标。

<a id="s2"></a>

## 2　取图和删边

两侧各 $n=\lceil m^a\rceil$ 个顶点，独立取边，概率 $p=m^{1-a}/\ln m$。令 $D=np$。以趋于一的概率，各度在 $[D/2,2D]$ 内，四圈数为 $o(nD)$。前者用二项尾界，后者用期望 $O(D^4)=o(nD)$。每个四圈删一条边，再剥去度小于 $D/8$ 的顶点。剥去 $k$ 个原顶点至少有 $kD/4$ 条原边与它们相接，计删圈和剥离至多 $o(nD)+kD/8$，故 $k=o(n)$。

当 $r=1$，固定两个不同 $B$ 顶点，先暴露它们的邻点集，在大小至多 $2D$ 时，每个其他 $B$ 顶点接到两集合中各一点且两点不同的概率至多 $4D^2p^2$。这些事件独立，总均值 $O(m^{4-a})$。由二项上尾和对端点的并界，所有端点对的中间顶点数都至多一个依赖 $a$ 的常数。删圈以后，对每个中间顶点至多有一种指定的四步路。

还可同时要求任意 $u,v$ 元矩形的边数至多
$$
                        C_a\big((uv)^{2/3}+(u+v)\ln m\big).
$$
其原均值 $puv\le O((uv)^{2/3})$。取常数充分大，二项上尾盖过至多 $n^{u+v}$ 份选择再求和即可。以下两个下界直接在原随机图上证明。删边删点不会使同一批种子知道更多顶点。

<a id="s3"></a>

## 3　同时控制所有起点集的两步增长

对 $S\subset B$，令 $U(S)$ 是有至少 $r$ 个邻点在 $S$ 中的 $A$ 顶点集，$V(S)$ 是在 $U(S)$ 中有至少 $q$ 个邻点的 $B\setminus S$ 顶点集。以趋于一的概率，对全部 $S$，$s=|S|\ge1$，都有
$$
 \begin{split}
    |U(S)|&\le C_a\{s\ln m+n(ps)^r\},\\
    |V(S)|&\le C_a\{s\ln m+n(p|U(S)|)^q\}.                       \tag{1}
 \end{split}
$$
事实上给定 $S$，第一项的计数是独立指示量之和，均值至多 $n(ps)^r$。暴露全部接到 $S$ 的边以后，$U(S)$ 已定，剩下 $B$ 顶点到它的边尚未动过。第二个计数的条件均值至多 $n(p|U(S)|)^q$，且仍是独立指示量之和。对两次估计各用二项上尾，把失败概率压到 $n^{-3s}$ 以下，足以同时处理所有 $S$。特别是第二次无需对中间集再付一次选择费用。

若 $s\le m^{a-y+o(1)}$，$0\le y\le\alpha$，则
$$
          r(y-1)\le y,\qquad q(r(y-1)-1)\le y .
$$
第一式在 $y=\alpha$ 时等价于 $r\le q$，第二式取等号。由 (1)，$S\cup V(S)$ 的指数缺额下界可取
$$
                  F(y)=\max(0,qr\,y-q(r+1)).
$$
若初始种子数至多 $m^{a-\gamma_t-\epsilon}$，把 $\epsilon$ 略减到 $\gamma_t+\epsilon<\alpha$，逐轮应用 (1)。因为 $F(\gamma_j)=\gamma_{j-1}$，取 $\gamma_0=0$，最终仍少 $(qr)^t\epsilon$ 次幂。这就给出固定轮数下界。事件 (1) 本身与轮数无关。

<a id="s4"></a>

## 4　轮数不限时数最早使用的边

若从 $s$ 个种子先后知道了 $K$ 个 $B$ 顶点，按发现先后截到 $K$ 个。同一轮内随意打破平局。每个非种子选 $q$ 个早已知道的 $A$ 邻点，共用到 $l\le q(K-s)$ 个不同的 $A$ 顶点。给每个这样的顶点在首次使用前选出 $r$ 个让它变成已知的 $B$ 邻点。得到的
$$
                              q(K-s)+rl
$$
条边互不相同。两类边不重叠，因为首次知道某个 $A$ 顶点的那一步，其所用 $B$ 顶点尚未用它来更新。这里用到了时间次序，计数时可把次序全部忘掉。

取整数 $K=C s$，$C>1$ 待定。固定 $K,l$，存在这种记录的概率至多
$$
        \binom nK 2^K \binom nl K^{rl} l^{q(K-s)}p^{q(K-s)+rl}.     \tag{2}
$$
只数满足边互异的选择，用全部选择数上界它们。置 $y=\log_m(n/K)$，则 (2) 的自然对数除以 $K\ln m$，至多为
$$
    y-q(1-1/C)(y-1)
            +\frac lK\{y-r(y-1)\}+o(1).                            \tag{3}
$$
误差对所有 $1\le l\le q(K-s)$ 一致，因为 $l\,|\ln(K/l)|=O_q(K)$，且 $l/K\le q$。让 $l/K$ 在整个 $[0,q(1-1/C)]$ 上取最大即可。$1/C=0$ 时两个端点的值分别为
$$
                q-(q-1)y,\qquad q(r+1)-(qr-1)y .
$$
在 $y=\alpha$，后者为零，前者不大于零，这又用 $q\ge r$。若 $s\le m^{a-\alpha-\delta}$，则对充分大的 $m$ 有 $\alpha+\delta/2\le y\le a+o(1)$。取 $C$ 仅依赖固定参数且足够大，(3) 在此范围至多为某个 $-c_\delta<0$。对 $l$ 和 $s\ge1$ 求和，失败概率至多 $\sum_{s\ge1}qCs\,m^{-c_\delta Cs}=o(1)$。用逐步增多的固定 $\delta$ 名单取图，或令 $\delta$ 沿正有理数作对角选择，即得同一族图的结论。
