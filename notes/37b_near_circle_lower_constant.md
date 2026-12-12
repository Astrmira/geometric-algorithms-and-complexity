# 任意接近圆的轴平行椭圆的原始强网下界常数至少为 4

给定 $\eta>0$，令 $\mathcal E_\eta^o$ 为所有包含原点的开轴平行椭圆，其中水平、竖直半轴 $a,b$ 满足 $1\le a/b\le 1+\eta$。在有限非空平面点集 $P$ 上，强 $\varepsilon$-网从 $P$ 选点，须命中每个含至少 $\varepsilon|P|$ 个数据点的范围。记 $F_\eta^o(\varepsilon)$ 为最小强网大小在所有 $P$ 上的上确界。

**定理。** 对每个固定的 $\eta>0$，有
\[
    \liminf_{\varepsilon\downarrow0}\varepsilon F_\eta^o(\varepsilon)\ \ge\ 4.
\]
若把重范围定义为含**严格多于** $\varepsilon|P|$ 个数据点，同一结论成立。因而对于开放问题 2b，即使只看上述单个桶，任何形如 $(C+o(1))/\varepsilon$ 的强网上界都必须满足 $C\ge4$。这里仍然只得到常数下界。

## 1. 先在三次多项式的严格下图像中构造查询

取整数 $K,q\ge2$。在每个整数锚点 $i=1,\ldots,K$ 旁边放置 $q$ 个点，簇内标签 $s=1,\ldots,q$。令 $V=K^2+1$，以一个稍后选定的公共有理小量 $\delta>0$ 定义
\[
 x_{i,s}=i+\delta s,\qquad y_{i,s}=x_{i,s}^{4}-\delta^2 V s^2.
\]
当 $\delta q<1/2$ 时，全部 $qK$ 个横坐标互异。

**两簇引理。** 对任意两簇 $i<j$ 及任意被指定遗漏的标签 $p,r\in\{1,\ldots,q\}$，存在次数至多为三的 $f$，使 $y<f(x)$ 恰含第 $i$ 簇除 $p$ 外的全部点与第 $j$ 簇除 $r$ 外的全部点。可以选取同一组数据点，同时实现所有这些查询。

**证明。** 以三次多项式
\[
 f_0(x)=x^4-(x-i)^2(x-j)^2
\]
为起点。记 $D=V-(i-j)^2>0$。对任意整数 $l\in[1,q]$ 定义直线
\[
 L_l(s)=A_l+B_l s=Dl^2-D/2-2Dl s.
\]
它与严格凹抛物线 $-Ds^2$ 的高度差恰为 $D(s-l)^2-D/2$，仅在 $s=l$ 时为负，在其余整数处至少为 $D/2$。

取次数至多三的 Hermite 插值多项式 $h_\delta$，指定
\[
 h_\delta(i)=\delta^2 A_p,\quad h_\delta'(i)=\delta B_p,\qquad
 h_\delta(j)=\delta^2 A_r,\quad h_\delta'(j)=\delta B_r.
\]
插值唯一，因为齐次条件迫使一个次数至多三的多项式含有两个二重零点。对固定 $i,j,p,r$，插值系数是四个数据的线性函数，因此逐项为 $O(\delta)$。于是对固定 $s$ 有 $h_\delta(i+\delta s)=\delta^2(A_p+B_p s)+O(\delta^3)$，在 $j$ 处同理。令 $f=f_0+h_\delta$，则
\[
 \frac{f(x_{i,s})-y_{i,s}}{\delta^2}
 \longrightarrow L_p(s)+\bigl(V-(i-j)^2\bigr)s^2
 =D(s-p)^2-D/2.
\]
在第 $j$ 簇将 $p$ 换成 $r$。对另外任意锚 $k$，有 $f(x_{k,s})-y_{k,s}\to-(k-i)^2(k-j)^2<0$。每个符号极限都严格。对固定 $K,q$ 只有有限个查询和数据点，所以可选同一个正有理 $\delta<1/(2q)$ 保证全部符号同时正确。所有插值数据均有理。证毕。

## 2. 强网横截数与极限量词

上述有限查询族中每条边大小都是 $2(q-1)$。若一个候选网在两簇中各至多选一点，便可在这两簇中分别遗漏该点（空簇任取遗漏标签），所得查询避开整个候选网。因此击中所有这些查询需要在至少 $K-1$ 个簇中各选两点，横截数至少 $2(K-1)$。这一有限边族的横截数恰为 $2(K-1)$，因为在任意 $K-1$ 个簇各取两点便已命中每条边。

同一有限边族的分数横截数恰为 $qK/[2(q-1)]$。给每点权重 $1/[2(q-1)]$ 得上界；把所有超边的覆盖约束相加，每个点恰被计数 $(K-1)(q-1)q$ 次，得到同一下界。因此在可选点限于数据点的横截线性规划中，这些实例的整数最优值与分数最优值之比为 $4(1-1/K)(1-1/q)$。

[笔记 34，定理 34.6](34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md#L136) 的有限迹嵌入给全部点一个公共单射，把每个严格三次下图像同时实现为包含原点的轴平行开椭圆。其 [Lean 声明](../lean/analysis/EpsNetsAnalysis/FatEllipsesUnconditional.lean#L825) 明确给出 $b\le a\le(1+\eta)b$，半轴次序与此处的桶一致。任何对连续范围族 $\mathcal E_\eta^o$ 有效的强网都要命中上述有限查询族。

先固定 $q\ge2$，对任意充分小的实数 $\varepsilon>0$ 取
\[
     K=\left\lceil\frac{2(q-1)}{q\varepsilon}\right\rceil-1\ge2.
\]
那么 $\varepsilon qK<2(q-1)$，所有查询在严格门槛下也重。并且 $K\ge 2(q-1)/(q\varepsilon)-1$，所以
\[
   \varepsilon F_\eta^o(\varepsilon)\ \ge\ 2\varepsilon(K-1)
   \ \ge\ \frac{4(q-1)}q-4\varepsilon .
\]
先令 $\varepsilon\downarrow0$，再对整数 $q$ 取上确界，即得定理。

若需要有限尺度的显式下界，对每个 $0<\varepsilon<1$ 先取 $K=\lceil2/\varepsilon\rceil-1\ge2$。此时 $2-\varepsilon K>0$，再取整数 $q>2/(2-\varepsilon K)$ 即有 $2(q-1)>\varepsilon qK$。上面的横截数给出
\[
       F_\eta^o(\varepsilon)\ \ge\ 2\lceil2/\varepsilon\rceil-4.
\]

## 3. 有限有理实例核验

取 $K=3,q=4,\delta=2^{-16},\eta=1/100$。用有理 Hermite 插值枚举 12 个点和 $\binom32 4^2=48$ 条查询，经[有理椭圆嵌入程序](../src/fat_ellipses_unconditional_op2b.py#L227)转移后，逐项核验了全部 576 个点与椭圆的关联。每个椭圆都包含原点、半轴比落在 $[1,1.01]$，每条查询恰含 6 点。穷举点子集给出该有限查询族的横截数为 4。一般 $K,q$ 及任意小实数 $\varepsilon$ 的结论来自前两节的证明。

