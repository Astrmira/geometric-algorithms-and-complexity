# 768　隐藏直线也可以用作转向，放回一张仍只多付一

2026-12-19 · [English proof](#english) · [不同标号计数](767_counting_reachable_crossings_by_distinct_lines_in_a_convex_chart.md#main) · [强度检测](766_transferring_stop_probabilities_to_an_independent_interior_test.md#main)

<a id="main"></a>

## 1　把可借用的弦与必须避开的弦分开

固定 767 的完整弦族 $\mathcal A$、凸多边形 $P$ 和起点 $o$。每张弦独立被观察，概率至少为 $\theta>0$，记观察集为 $R$。在本篇 $\mathcal A$ 始终固定，常驻弦可用观察率一。

对 $\mathcal A$ 的每个内部交点 $v$，定义距离
$$
 d_R(v)=\min\left\{|F|:\ F\subseteq\mathcal A,\quad
            F\text{ 在排列 }R\cup F\text{ 中能从 }o\text{ 到达 }v\right\}.     \tag{1}
$$
沿途可以使用 $F$ 的一切弦。没有选入 $F$ 的已观察弦一律不能碰，未观察弦则不挡路。两条定义 $v$ 的弦须在 $F$ 内。不可达记无穷。注意 $F$ **无须包含在** $R$ 中。

**定理 1。** 对整数 $k\ge1$ 和任意未观察集 $J$ 有
$$
 \begin{aligned}
    d_R(v)&\le d_{R\cup J}(v)\le d_R(v)+|J|,\\
    \mathbb E\#\{v:d_R(v)\le k\}&\le
                    (2^{16}/\theta)^k.                              \tag{2}
 \end{aligned}
$$
特别地，若 $0<\lambda<\theta/2^{16}$，则 $\sum_v\lambda^{d_R(v)}$ 的期望有常数界。允许给每项再乘 $d_R(v)$ 的任意固定次幂，无穷项作零。

<a id="charge"></a>

## 2　极小性消去了补入标号的选择数

增加观察弦时，同一个 $F$ 的允许格只会缩小。把新弦全部付费加入旧 $F$，受禁止的弦集恢复原样，旧路仍能走。这证明第一行。

对每份 $R$ 及每个 $d_R(v)\le k$，固定一个最小的 $F$。将 $F\setminus R$ 全部变成观察弦，得 $R'=R\cup F$。在 $R'$ 的普通排列内，$(v,F)$ 是 767 的极小解。否则较小的 $F_0\subsetneq F$ 在 $R'$ 中有路，在 $R\cup F_0\subseteq R'$ 中该路仍有效，与 (1) 矛盾。

固定 $R'$，至多有 $2^{16k}$ 个这样的 $(v,F)$。给定一对，旧集只可能是 $R'\setminus H$，其中 $H\subseteq F$。以 $\theta_i$ 记各弦的观察概率，全部可能旧集的概率之和至多
$$
       \Pr(R')\sum_{H\subseteq F}\prod_{i\in H}\frac{1-\theta_i}{\theta_i}
             =\Pr(R')\prod_{i\in F}\theta_i^{-1}
             \le\Pr(R')\theta^{-k}.
$$
对输出求和即得 (2)。这个计数把同一弦被穿过多少次完全去掉了，且不必记录借弦的次序。$\square$

<a id="vertical"></a>

## 3　竖列上的检测强度

记 $x_v,z_v$ 为交点位置，令 $v=o$ 另作一份名字，规定 $d_R(o)=0$。对给定名字 $v$ 和该竖线上任意高度 $z$ 取
$$
       \mu_R(v,z)=\lambda^{d_R(v)+n_R(v,z)},\qquad
       n_R(v,z)=\#\{i\in R:i\text{ 在 } x_v\text{ 处的高度在 }
                   [\min(z_v,z),\max(z_v,z)]\text{ 内}\}.           \tag{3}
$$
只数 $P$ 中的实际截高。这个定义在 $\mathcal A$ 固定以后无需指定任何中途转向标号作来源。

若高度不变，强度在放回时不增。若新高度位于旧上高和一份旧底高之间，严格高于底高，旧开列中至多有 $e$ 张真面，则 $n_R$ 至多增加 $|J|+e$。故 766 第 1 节的两条强度规则可取 $\eta=\lambda^{2+e}$。这里位置在所读条带的竖直截面上，要求所计的旧截高均来自条带检测所用的真面。

每个名字在所有已观察弦的截高上同时使用也有
$$
         \sum_{\substack{z:\ (x_v,z)\in P\\
                     z\text{ 是已观察高度}}}\mu_R(v,z)
              \le \frac{2}{1-\lambda}\lambda^{d_R(v)}.             \tag{4}
$$
在两边按秩求和即可。合计每个出发点只要期望常数总强度。

<a id="scope"></a>

## 4　两种观察率的区别

若先给定第七问中的 $A,S$，在每条固定通道内取 $A$ 的常驻段和 $S$ 的全部可用截弦，随后选择 $B$，则 $\theta$ 可取常数。若再事先保留一半 $B$，其余可恢复者也仍有 $1/3$ 的观察率。因而 $\lambda$ 可以取绝对常数。对可以事先给出的总数期望为 $O(N)$ 的出发点，(4) 的总期望即为 $O(N)$，这里还要求给定这些资料后保留上述独立性。

若直接把全体原输入作可用弦，观察率只有 $p$ 的常数量级，则 (2) 不能保证固定 $\lambda$ 的几何级数收敛。将 $\lambda$ 随 $p$ 缩小又会降低 766 的指数率。该篇的权重参数 $D$ 与本篇的 $\theta$ 起不同作用。

<a id="english"></a>

## English proof

### Hidden chords may be used

Fix the complete chords $\mathcal A$, convex polygon and seed of Note 767. Observe the chords independently with probabilities $\theta_i\ge\theta>0$, giving $R$. For each interior vertex $v$ of the full arrangement let
$$
 d_R(v)=\min\{|F|:F\subseteq\mathcal A,\quad F\text{ reaches }v
                                   \text{ in the arrangement }R\cup F\}.
$$
Use infinity for an impossible choice. One can follow any chord of $F$. All observed chords outside $F$ are obstacles. Other hidden chords do not obstruct the path. Both labels defining the vertex must be in $F$.

**Theorem 1.** For any insertion $J$ and integer $k\ge1$,
$$
       d_R(v)\le d_{R\cup J}(v)\le d_R(v)+|J|,\qquad
       \mathbb E\#\{v:d_R(v)\le k\}\le(2^{16}/\theta)^k .
$$
Thus for $0<\lambda<\theta/2^{16}$ the expected sum of $\lambda^{d_R(v)}$ is bounded. Each term may additionally carry any fixed power of the distance, taking zero at infinity.

**Proof.** For given $F$ more observations can only shrink the permitted cell. Paying for all inserted chords leaves the old obstacles unchanged.

For each counted vertex fix a minimum $F$ and make all its chords observed, giving $R'=R\cup F$. In the ordinary arrangement $R'$ the pair $(v,F)$ is minimal in the sense of Note 767. Any proper subset $F_0$ that still worked would also work in $R\cup F_0\subseteq R'$, a contradiction.

For fixed $R'$ there are at most $2^{16k}$ possible pairs. Given a pair, the old sample must be $R'\setminus H$ for $H\subseteq F$. The sum of their probabilities is bounded by
$$
       \Pr(R')\sum_{H\subseteq F}
          \prod_{i\in H}\frac{1-\theta_i}{\theta_i}
        =\Pr(R')\prod_{i\in F}\theta_i^{-1}
        \le\Pr(R')\theta^{-k}.
$$
Sum over the outputs. $\square$

### Vertical intensities

Include the seed as an additional name of distance zero. At any height $z$ over a name $v=(x_v,z_v)$ use
$$
      \mu_R(v,z)=\lambda^{d_R(v)+n_R(v,z)},
$$
where $n_R$ counts observed chord heights in the polygon on the closed interval from $z_v$ to $z$. No intermediate turn needs to be specified as a source. At unchanged height the intensity cannot increase under insertion. If the height drops but stays above an old floor with at most $e$ old heights strictly inside the old gap, the vertical count increases by at most $|J|+e$. Thus Note 766 applies with $\eta=\lambda^{2+e}$ when these counts refer to actual observed faces in that comparison.

At a fixed name the sum of the intensities over all observed heights in the polygon is at most $2\lambda^{d_R(v)}/(1-\lambda)$ by summing ranks on both sides. The expected total per seed is bounded.

Conditional on $A,S$ in the spatial sampling, fixed channels with complete chords from $S$ and fixed supports allow constant $\theta$. Even after initially fixing half of $B$, the remaining observation probability is $1/3$. This gives expected total $O(N)$ for lists of seeds of expected size $O(N)$ fixed under that conditioning. Using the whole original input directly would give rates of order $p$. The estimate then does not supply a fixed $\lambda$ and choosing a smaller $\lambda$ weakens the exponential rate in Note 766. The weight ratio $D$ there and the rate $\theta$ here have separate roles.
