# 184　任意单面和自由方向可见边的调和上界

2026-12-16 · [线段支配集](183_dominating_segments_and_single_face_complexity.md) · [原先的自由可见问题](176_harmonic_envelopes_and_apertures.md#transfer) · [三维切割的推论](185_sharp_average_cuttings_and_intermediate_degrees.md)

[176 式 (7)](176_harmonic_envelopes_and_apertures.md#transfer)可以无条件成立。下文证明一个更强的版本。允许每层抽完后再选最复杂的一张面，也允许看从整条参考线沿任意方向可达的开边。证明只用线段的实际相交次数和[183 的单面计数](183_dominating_segments_and_single_face_complexity.md#result)。轮次间不要求嵌套。

<a id="single"></a>

## 1　每个抽样率上的次数分布

至多 $n$ 个标签，每个标签给出至多 $c$ 条平面线段，$c$ 为固定常数。同标签各段互不相交。允许同一支撑上的不相接子段，其余取一般位置。若需要，可将有正间隔的同线子段作足够小的一般扰动，保持所有交点的局部次序及各分支的相对嵌套。用 $s$ 表一条实际线段。记
$$
 d_s=\#\{a:\text{标签 }a\text{ 至少有一段与 }s\text{ 相交}\}.
$$
各标签以概率 $t$ 独立保留，同标签各段共同保留。记 $C_t$ 为样本排列的一张最复杂面的复杂度，空样本取零。用[183](183_dominating_segments_and_single_face_complexity.md#result)的函数 $L_i$。

**定理 1。** 固定 $i\ge1$，$0<t\le p\le1$，$B=L_i(\lceil 2+np\rceil)$。有
$$
 \boxed{\displaystyle
 \frac{\mathbb E C_t}{nt}
 \le C_{i,c}\left(1+\frac1n\sum_s t d_s\exp(-t d_s/B)\right).}     \tag{1}
$$
$B$ 在整个区间内取同一个数。在右端可以按实际的线段总数相应减少常数项。

**证明。** 对保留的各标签再独立以概率 $1/B$ 作标记。全部带标记的段给出 $D$。对这份具体样本使用[183 式 (6)](183_dominating_segments_and_single_face_complexity.md#proof)。其右端不依赖所看的是哪张面，故直接用于最大值。样本段数的期望至多 $cnt$。

令 $X$ 为有标记的标签数。它可由 $\operatorname{Bin}(n,t/B)$ 支配。要估计的是
$$
 \mathbb E\big[|D|L_i(|D|)\big]\le C_{i,c}nt.               \tag{2}
$$
记 $M=\lceil 2+np\rceil$。对整数 $m\ge2$，$L_i(2m)\le L_i(m)+1$。对 $i=1$ 直接成立。所有级在 $m\ge2$ 上均至多为 $\lceil\log_2 m\rceil$，这可按级和整数 $m$ 归纳，用 $\lceil\log_2 m\rceil\le2^{\lceil\log_2 m\rceil-1}$。故 $L_i(2m)\le m$，再按迭代定义得到下一级的倍增界。因此
$$
 L_i(c X)\le C_c(B+X/M).
$$
用 $|D|\le cX$，$\mathbb E X\le nt/B$ 及 $\mathbb E X^2\le nt/B+(nt/B)^2$ 即得 (2)。

若一条相交对 $(s,u)$ 的两端都落在未触及 $D$ 的剩余部分，则两标签均入样，且除 $u$ 的标签外，与 $s$ 相交的其他 $d_s-1$ 个标签均未带标记。每个标签独立带标记的概率是 $t/B$。忽略其他条件，有
$$
 \Pr(s,u\text{ 均剩余})\le t^2(1-t/B)^{d_s-1}
               \le e\,t^2\exp(-t d_s/B).
$$
每个 $s$ 至多对应 $c d_s$ 个 $u$。相加并除以 $nt$ 得 (1)。这里没有把一个标签的两半当作独立抽取。证毕。

<a id="harmonic"></a>

## 2　任意几何尺度窗口

令 $0<t_1<\cdots<t_h\le p$，$t_{j+1}/t_j\ge\beta>1$。对每个 $x\ge0$ 有
$$
 \sum_{j=1}^h t_j x e^{-t_jx/B}
 \le \frac{\beta}{\beta-1}
       \int_0^p x e^{-u x/B}\,du
 \le \frac{\beta}{\beta-1}\min(px,B).                       \tag{3}
$$
在 $[t_j/\beta,t_j]$ 上积分即可。于是对任意固定 $i$，
$$
 \boxed{\displaystyle
 \sum_{j=1}^h\frac{\mathbb E C_{t_j}}{n t_j}
 \le C_{i,c,\beta}
 \left(h+\frac1n\sum_s\min(p d_s,B)\right)
 \le C'_{i,c,\beta}(h+B).}                                 \tag{4}
$$
也可用 $a_j\le t_j\le C a_j$，其中 $a_{j+1}/a_j\ge\beta$。把 (1) 分母换成 $n a_j$，在指数里用 $a_j$，在前因子里用 $C a_j$，仍得 (4)，只依赖额外常数 $C$。

每个尺度单张面的经典界允许 $1+\alpha(nt_j+2)$。这里不能把 (4) 的 $B$ 在所有窗口上一律删去。只有一层时，指定下包络的线段构造已能使归一化复杂度发散，见[163](163_visible_edge_walls_and_segment_envelopes.md#packet)。当 $h\ge B$ 时，平均值有常数上界。用 $i=2$，只须窗口含有迭代对数数量级的尺度。更高固定的 $i$ 仍允许，不能随输入令 $i$ 增长并假设常数不变。

**积分形式。** 记 $V_t$ 为单张面边界上不同真交点数的最大值。对 $t\le1/n$，直接数标签对得 $\mathbb E V_t=O_c(n^2t^2)$。其余用 (1) 的 $i=1$ 版本逐项积分，得
$$
 \int_0^p\mathbb E V_t\,\frac{dt}{t^2}
     =O_c(n\log(2+np)).                                    \tag{5}
$$
若只数线段下包络上的横穿点，它们在无界面上。因而 (5) 也给出[176 式 (2)](176_harmonic_envelopes_and_apertures.md#result)的另一条证明。

<a id="slit"></a>

## 3　一整条参考线或线段

给固定参考直线或参考段 $L$，每个标签至多给一段。先不抽样。在每个横穿 $L$ 的点，沿该段开一个任意小的缺口。缺口取在互不相交的小盘中，不碰其他端点或交点，全部原真交点都保留。删去 $L$ 本身。每个标签现在至多两条不相接的段。对它们按 §1 定义 $d_s$。

在任一标签子样本中，原先与 $L$ 有正长共同边界的所有面，现在都进入同一张包含 $L$ 的开面。一个原来在这些面闭包上的真交点仍在这张面的闭包上，因为局部两段仍在，旧面内有点趋向它。若另有固定凸多边形外框，先撤掉外框只会扩大面。原来外框处、原段端点和 $L$ 上的顶点总数至多为 $O(1+\text{样本量})$，顶点重数有绝对常数界。若有常数条固定段，它们与样本段的交点也可用同一项直接收取。

记 $A_t$ 为原样本中，按真交点及 $L$ 截断后，至少有一段非退化开部接触这些面中某一个的开边数。直接从 $L$ 上某个一般点经任意无阻直线可见的开边均满足此条件，不同边无须共用方向。事实上只要求存在面内折线路径。对无外框且没有其他固定段的版本，
$$
 A_t\le C\big(\text{样本量}+C_t\big),                       \tag{6}
$$
其中 $C_t$ 用开缝后的排列计算。没有真交点端点的开边可由原端点或 $L$ 截点承担。有固定外框或计入 $L$ 自身的各边时，另加 $O(1)$。于是 (1)、(4) 同样用于这里的 $A_t$ 和沿 $L$ 诸面的总复杂度，含固定项时在分子期望中另加 $O(1)$。

**推论 2。** [176 式 (7)](176_harmonic_envelopes_and_apertures.md#transfer)成立。具体地，取 $p_j=b^j/n$，$b\ge2$ 固定，$p_h\le1$，
$t_j=1-\prod_{l=1}^j(1-p_l)$。则
$$
 \sum_{j=1}^h \frac{\mathbb E A_{t_j}}{n p_j}=O_b(h).
$$
因为 $p_j\le t_j\le 2p_j$，在 §2 取 $p=t_h$、$i=1$，故 $B=O_b(h)$。固定项 $\sum_j 1/(n p_j)$ 有界。这里覆盖了任意方向可见的开边，免去了对方向质量下界的假设。

通过[176 命题 3](176_harmonic_envelopes_and_apertures.md#transfer)，这给出[182 单对数切割](182_single_logarithm_cuttings_in_all_dimensions.md)的另一条推导，可以略去嵌套格的端点失效分析。若需要单独控制已有凸格和标记边之间的关系，[181](181_marked_zone_averages_by_endpoint_lifetimes.md)仍给出直接的计数方法。三维还可直接用 (4) 控制整份切割的尺度和，见[185](185_sharp_average_cuttings_and_intermediate_degrees.md)。
