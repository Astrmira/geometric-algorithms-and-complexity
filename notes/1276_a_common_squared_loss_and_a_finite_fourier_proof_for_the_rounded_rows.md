# 1276　同一刺点上的平方误差与有限傅里叶正交，给出取整下界的第二条证明

2026-12-24 UTC · 手册第 2 问 · [互补宽度证明](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只需共用一项无法读出的量

设样本是一张有限表，其标号为 $(x,y)$，其中 $x$ 来自有限集合 $\mathcal X$，$y$ 为实数。给定若干记录 $i$。每个记录在横坐标的某个子集上至多选每个 $x$ 的一个标号，满足
$$
                             |y-f_i(x)|\le1 .
$$
每个实函数 $f_i$ 在整个 $\mathcal X$ 定义。给定映射 $\Phi$，假设存在一个所有记录共用的函数 $g(x,y)$ 及仿射函数 $L_i$，使在**全部样本**上
$$
                          (y-f_i(x))^2=g(x,y)-L_i(\Phi(x,y)).       \tag{1}
$$
对每份记录选取其任意非空子集的像凸包，作为可能的测试。给定相位常数 $0<\theta\le1/2$，写 $\mathrm i=\sqrt{-1}$。设存在 $K$ 使对于每个点 $z$，在其所刺中测试的记录集 $\mathcal A$ 上有
$$
        \sum_{x\in\mathcal X}
           \left|\sum_{j\in\mathcal A}
                     \exp(\mathrm i\theta f_j(x))\right|^2
                    \le K|\mathcal A| .                            \tag{2}
$$

**定理 1。** 每个点 $z$ 可在全部记录合计标出至多 $4K$ 项，使每个被它刺中的测试在所属记录内包含标记。若 $P$ 份记录各有 $m$ 项，取所有至少一半子集的凸包，则横截数至少 $Pm/(8K)$。

<a id="proof"></a>

## 2　每一份表示同时控制每一个被刺中的记录

设 $\mathcal A$ 非空。任取 $i\in\mathcal A$ 上的一次凸组合表示，记为概率分布 $\lambda$。因为真实误差至多一，且对任何其他 $j$ 误差平方非负，
$$
                     L_j(z)\le\mathbb E_\lambda g\le L_i(z)+1.
$$
每个 $j\in\mathcal A$ 也有自己的表示，故所有 $L_j(z)$ 相差至多一。对原来选定的 $\lambda$，每个 $j\in\mathcal A$ 都满足
$$
                       \mathbb E_\lambda (Y-f_j(X))^2\le2.          \tag{3}
$$
先对 $j$ 平均再对标号取值，知这份表示中有一个 $(x,y)$ 满足
$$
                \frac1{|\mathcal A|}\sum_{j\in\mathcal A}
                                          (y-f_j(x))^2\le2 .
$$
利用 $\cos u\ge1-u^2/2$，将各相位乘上 $\exp(-\mathrm i\theta y)$ 后，均值的实部至少 $1-\theta^2\ge3/4$。因此上述 $x$ 落在如下公用集合中。
$$
      T=\left\{x\in\mathcal X:
          \left|\sum_{j\in\mathcal A}\exp(\mathrm i\theta f_j(x))\right|
                                   \ge|\mathcal A|/2\right\}.
$$
由 (2)，$|T|\,|\mathcal A|\le4K$。在每份被刺中的记录上只标 $T$ 中的所有位置即可。一份记录要遇到全部半数子集，最终至少要标出 $m/2$ 项。$\square$

<a id="application"></a>

## 3　取整表是正交相位的限制

对 [1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid) 的整数盒和提升 (2)，用 $f_{a,b}(x)=a\cdot x/M+b$。全表上的共同项为 $g=y^2$。所需仿射读数为
$$
        L_{a,b}(\Phi(x,y))=2y f_{a,b}(x)- f_{a,b}(x)^2 .
$$
展开后只用 $x,y,xx^\top,xy$ 和常数。对一个实际刺点及每个固定 $a$，至多一个 $b$ 出现，这是半开误差区间和均值的结果。

令 $\theta=2\pi/16$。因 $a$ 的各坐标在 $[M]_0$ 内，不同 $a$ 在模 $16M$ 上不同。允许把 $x$ 的求和区域从 $[M]_0^s$ 扩充到 $[16M]_0^s$，用相同的仿射公式延拓。展开模平方，异频项的至少一维是完整非平凡几何级数，和为零。于是
$$
       \sum_{x\in[16M]_0^s}
           \left|\sum_{(a,b)\in\mathcal A}
                e^{2\pi\mathrm i b/16} e^{2\pi\mathrm i a\cdot x/(16M)}
                \right|^2
                        =(16M)^s |\mathcal A|.
$$
得到 (2) 的 $K=(16M)^s$。代入 $P=M^{s+1},m=M^s$ 给出明确下界
$$
                       \tau\ge M^{s+1}/(8\cdot16^s).
$$

若将取整换为每个位置任意选择满足 $|y-f_{a,b}(x)|\le1$ 的现有标号，每个 $a$ 至多对应三个整数 $b$。先同频合并再用 Cauchy–Schwarz，(2) 的右侧至多多三倍。只要仍有同量级的记录及行长，下界指数不变。本证明没有使用正定性、特征值或矩阵求逆。

<a id="english"></a>

## English proof

A finite label table has entries $(x,y)$ with $x\in\mathcal X$ and $y$ real. Each record $i$ selects at most one label per $x$ satisfying $|y-f_i(x)|\le1$. The functions are defined on all of $\mathcal X$. Suppose the squared loss decomposes as (1) on the entire sample with a common function $g$ and affine $L_i$ on the lifted space. Use hulls of nonempty subsets of the records. At any point $z$ let $\mathcal A$ be the records on which it pierces some test. Assume (2) for some $0<\theta\le1/2$. Then at most $4K$ marks per piercing point suffice across all records. For $P$ records of length $m$ and all half-subset tests, at least $Pm/(8K)$ points are needed.

Indeed take any representation on record $i\in\mathcal A$ as a probability distribution $\lambda$. Nonnegativity and the true error bound imply $L_j(z)\le\mathbb E_\lambda g\le L_i(z)+1$ for all $j$. Every $j\in\mathcal A$ has its own representation, so these affine readings differ by at most one on $\mathcal A$. Hence the original representation has expected squared loss at most two against every $j\in\mathcal A$. Some supported label has average squared loss at most two over $j$. At its $x$ the mean phase after multiplying by $e^{-\mathrm i\theta y}$ has real part at least $1-\theta^2\ge3/4$, by $\cos u\ge1-u^2/2$. Take all $x$ where the phase sum has magnitude at least $|\mathcal A|/2$. By (2) their count times $|\mathcal A|$ is at most $4K$. Mark them on each relevant record. Each record ultimately needs at least $m/2$ marks. $\square$

For [1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid) take $f_{a,b}(x)=a\cdot x/M+b$, $g=y^2$, $L_{a,b}=2yf_{a,b}-f_{a,b}^2$. The expansion uses only the available coordinates and a constant. The means and the half-open error interval give a unique integral $b$ for each participating $a$. Use $\theta=2\pi/16$ and extend the sum over $x$ to $[16M]_0^s$. All different $a$ are different frequencies modulo $16M$. By geometric summation the cross terms vanish, so (2) holds with $K=(16M)^s$. Taking $P=M^{s+1}$ and $m=M^s$ gives $\tau\ge M^{s+1}/(8\cdot16^s)$. With arbitrary errors of absolute value at most one, at most three integer intercepts per frequency suffice, and Cauchy–Schwarz loses at most a factor of three.
