# 2142　拆开一对相同读数，在什么抽样比例下能看见秩增量

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2143](2143_first_differences_with_separate_parameters_for_each_pair.md) · [有限核验](../experiments/handbook_20261223/sampled_ranks_first_bends_and_parallel_redrawings.py)

<a id="main"></a>

给向量增加一个坐标，可能让很多对相同的向量各自分开，全部向量的秩却只多一。把新坐标与旧坐标的乘积也放进去，再按抽样比例累加秩差，就能读出不相交的对数。这里把需要相乘的坐标单列出来。这样在 [2143](2143_first_differences_with_separate_parameters_for_each_pair.md) 里，每次只向本次真正参加配对的标号计费。

<a id="s1"></a>

## 1　两个量

在任意域上，每个标号 $p\in[N]$ 有一个非零向量 $x_p$，把全体向量写成 $x$。标号集 $S$ 上的秩记为 $r_x(S)$，置
$$
 C_x(S)=\{p:x_p\in\operatorname{span}x_S\}.
$$
每个标号独立地以概率 $1-e^{-t}$ 入样，得到 $S_t$。给定标号子集 $M$，记
$$
 R_x(t)=\mathbb E r_x(S_t),\qquad
 f_{x,M}(t)=\mathbb E |M\setminus C_x(S_t)|.
$$
若 $x$ 可由另一组向量 $w$ 用同一个线性映射投影得到，定义
$$
 B(w,x)=\int_0^\infty\frac{R_w(t)-R_x(t)}{t^2}\,dt,\qquad
 J_M(w,x)=\int_0^\infty\frac{f_{w,M}(t)-f_{x,M}(t)}{t}\,dt.
$$
这两个量都非负，沿中间投影可精确相加。记 $L_N=2+\ln N$，有
$$
                   B(w,x)\le N L_N,\qquad J_M(w,x)\le |M| L_N.     \tag{1}
$$
第一式对许多秩差之和也适用。若每个 $S$ 上总秩差至多 $A|S|$，则 $B$ 之和至多 $A N L_N$。事实上单点的秩差为零，用
$\mathbb E[|S_t|\mathbf1_{\{|S_t|\ge2\}}]\le\min(N^2t^2,Nt,N)$
在 $1/N,1$ 分段积分即可。第二式逐标号用 $\min(Nt,1,e^{-t})$ 作概率差上界。第一项因为抽空集时没有差，第三项因为抽到该标号时也没有差。

<a id="s2"></a>

## 2　只在参与匹配的标号上计两种投影的差距

设有三组非零向量 $y,w,x$，能用线性映射依次投影 $y\overset{\pi}{\longrightarrow}w\longrightarrow x$。给一个匹配，端点集为 $M$。设有同一个线性映射 $L$，满足每对 $p,q$ 都有
$$
               w_p=w_q,\qquad L(y_p-y_q)=c_{pq}x_p,\quad c_{pq}\ne0 .
$$

**引理。** 有
$$
                |M|\ln2\le4 B(y,w)+J_M(w,x).                     \tag{2}
$$
取 $w=x$ 时，秩增量本身就至少是 $|M|(\ln2)/4$。

**证明。** 下文略去 $f$ 的下标 $M$。设 $g(t)=R_y(t)-R_w(t)$。每个标号按独立速率一的泊松过程进入，第一次到达才可能增加秩。故
$$
 R'_w(t)=\mathbb E |[N]\setminus C_w(S_t)|,\qquad
 g'(t)=\mathbb E|C_w(S_t)\setminus C_y(S_t)|.
$$
这些等式也可直接对有限和求导。第二式用了 $C_y(S)\subseteq C_w(S)$。

固定 $S=S_t$，设 $K=\ker\pi\cap\operatorname{span}y_S$。若某一对的两端都在 $C_y(S)$，则 $x_p=x_q\in L(K)$。另独立取 $S'=S_{t/2}$。对任何固定子空间 $W$，
$$
        \mathbb E\#\{p:x_p\in W,\ p\notin C_x(S')\}\le 2\dim W/t .
$$
的确，限制在 $x_p\in W$ 的标号上算期望秩，其导数不小于左端在相应时刻的值，且导数随时间非增。到 $t/2$ 时期望秩至多是 $\dim W$。取 $W=L(K)$，其维数不超过 $r_y(S)-r_w(S)$。

逐对计 $p\in M\cap C_w(S)$ 且 $p\notin C_x(S')$。若一对没有两端都在 $C_y(S)$，它的贡献至多是这对落在 $C_w(S)\setminus C_y(S)$ 内的端点数的两倍。其余由上一段计。因此
$$
              f_x(t/2)-f_w(t)\le 2g'(t)+2g(t)/t .
$$
左端是两份期望之差，至多为刚计的单向差集的期望，无须令 $S'\subseteq S$。

在两边加 $f_w(t)-f_x(t)$，乘 $dt/t$ 积分。由 $f_x(0)=|M|,\ f_x(\infty)=0$，左端为 $|M|\ln 2$。第一节的估计给 $g(t)/t$ 在两端都趋零，分部积分得 $\int_0^\infty g'(t)\,dt/t=B(y,w)$。得到 (2)。证毕。

<a id="s3"></a>

## 3　只乘较低次的坐标

取 $w_p$ 为全部旧单项式的值，$x_p$ 只保留低一次及以下的部分，均含常数一。在 $y_p$ 中保留 $w_p$，并加入每个低次单项式与一个新函数 $z$ 的乘积。$L$ 取出这一批乘积坐标即可。只要 $w_p=w_q$ 而 $z(p)\ne z(q)$，就有
$$
                      L(y_p-y_q)=(z(p)-z(q))x_p .
$$
其余坐标随意添加。

若去掉 $L$ 的条件，只要求 $y_p,y_q$ 线性无关，即使 $w=x$ 也会出错。给 $m$ 个基向量各放两个标号，给每对的两端分别加一个值为零、一的公共坐标即可。对任意子集秩差至多一，只在抽中完整一对时才能增加。此时 $B$ 至多 $\int_0^\infty \min(1,mt^2)\,dt/t^2=2\sqrt m$。
