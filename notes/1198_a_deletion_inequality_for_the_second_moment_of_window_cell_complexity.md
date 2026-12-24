# 1198　凸窗各格内独立决定名单，最后一轮的平方和微分不等式

2026-12-24 UTC · [同向棱](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#main) · [凸窗区域](170_window_zones_and_successive_sampling.md#window) · [Aronov–Sharir，单轮多格计数和平方和](https://cse.engineering.nyu.edu/tr/tr-cis-2000-08.pdf#page=2) · [English proof](#english)

<a id="main"></a>

## 1　对已有划分做最后一轮

给定有限个内部互不相交的紧凸多胞体作为窗。它们处在同一环境空间，均满维。每只窗 $B$ 有自己的有效名单 $A_B\subseteq[N]$，元素代表超平面 $H_i$。在加平面以前名单就已固定。在一轮中以同一概率 $t\in[0,1]$ 按标号独立入样，每窗内按其入样的有效平面作完整排列。允许同一标号跨窗共用一次抽取。只要求在每个窗内各不同标号的抽取独立。

固定 $D$ 维仿射空间 $L$，只在 $L$ 上观察开部到访。保留所有开部遇 $L$ 的满维格，在 $L$ 中取其交的闭包。假定各窗边界、有效平面与 $L$ 在各自窗口内简单且横截。也允许某些窗壁的支撑在不同窗间相同。旧窗壁与其有效平面在本窗中不重复。记 $c_i(C)$ 为 $D$ 维截格 $C$ 的余维 $i$ 面数，$c_0(C)=1$。写 $v(C)$ 为顶点数，零维点也算一个顶点。

取 $a=\lfloor D/2\rfloor$。对 $D\ge1$ 写
$$
 Y_L(t)=\mathbb E\sum_C c_a(C)^2,\qquad
 V_L(t)=\mathbb E\sum_C v(C)^2 .
$$
由 1183 式 (1)，有 $V_L\le4Y_L$ 和 $Y_L\le 4^D V_L$。对标号 $i$，只看 $i\in A_B$ 的旧窗，排除该标号，在 $L\cap H_i$ 上取同一轮输出的顶点平方和期望，记为 $V_{L,i}^-(t)$。空截面取零。

**定理 1。** 对 $0<t\le1$，
$$
         tY'_L(t)\le 2aY_L(t)+C_D\,t\sum_i V_{L,i}^-(t).          \tag{1}
$$
尤其若 $0<u\le t$ 则
$$
    Y_L(t)\le (t/u)^{2a}Y_L(u)
          + C_D\int_u^t (t/z)^{2a}\sum_i V_{L,i}^-(z)\,dz .       \tag{2}
$$
首项前的系数恰为一。每一轮只在起点与终点做常数倍的顶点换算。

<a id="pair"></a>

## 2　一对面什么时候能被数两次

固定窗和除 $i$ 以外的入样情况。在 $L$ 上取一只被 $H_i$ 切开的旧格 $C$，两个子格记为 $C_+,C_-$。按**有序**面偶 $(F,G)$ 计数，允许 $F=G$。

先略去子格中 $F$ 或 $G$ 包含于新墙的面偶。其余面偶各来自 $C$ 中唯一一对同余维面，取所在一侧的裁剪。因为定义它们的紧墙不含 $H_i$，原有紧墙在裁剪前也确定一张同余维面。每对原面至多给两对。给两对时，$F$ 和 $G$ 的相对开部均被 $H_i$ 穿过。

同时被切的每张面在 $C\cap H_i$ 中给出一张余维 $a$ 的面。其紧的原墙集合可从截面中恢复，故为单射。包括 $a=0$。因此重复的面偶数至多
$$
               c_a(C\cap H_i)^2\le 4^D v(C\cap H_i)^2 .          \tag{3}
$$
没有被切开的格不产生重复。

剩下的面偶含有新墙上的面。在一份实现了的最终截格中，每张被数的面由恰好 $a$ 张紧墙定义。跨入样标号求和，这类面偶在该格至多被收取 $2a$ 次。两张面共有紧墙只会减少这个次数。旧窗壁不收费。

<a id="derivative"></a>

## 3　微分和积分

期望是独立入样参数的多重仿射多项式。把各个参数都设为 $t$ 后求导，等于依次强制每位入样与强制它落选所得的期望之差再求和。乘 $t$ 后，含有新墙的收费正好是按实际入样结果收费，故总和至多 $2aY_L(t)$。额外重复由 (3) 给出，旧格中的截面正是排除 $i$ 时在 $L\cap H_i$ 上看见的那些格。先分窗再加，得到 (1)。即便不同窗抽取相关，费用的期望可加。乘 $t^{-2a-1}$ 积分即得 (2)。$\square$

<a id="scope"></a>

## 4　为何从正参数起算

若单轮中没有历史边界，从 $t$ 约为 $1/N$ 起算即可。在多轮局部插入中，$Y_L(u)$ 还包括旧格与新墙的交互。将 $u$ 直接设为零失去了起点的控制。下一步用上轮入样率为起点，把两张**顶点**表同时提前，之后再用本篇的**面偶**微分式。

<a id="english"></a>

## English proof

In each fixed window take a complete arrangement of its independently sampled active labels and observe the $D$-dimensional trace on $L$. Put $a=\lfloor D/2\rfloor$. Count ordered pairs, allowing repetition, of codimension-$a$ faces of the same trace cell.

Upon adding one plane, ignore pairs containing a face supported on that plane. Any other pair descends from a unique old pair. A duplicate requires both old faces to be split. Their traces give distinct ordered data in the cell of the restricted arrangement, costing at most a dimension-dependent multiple of its squared vertex count. In a realized sample, pairs with a face on the added plane are charged for at most $2a$ choices of the added label.

Differentiate the Bernoulli expectation and multiply by the sampling probability. The charges give (1) and integration gives (2). The coefficient $2a$ allows iteration by dimension. The positive starting probability is essential in the application to successive localized insertions.
