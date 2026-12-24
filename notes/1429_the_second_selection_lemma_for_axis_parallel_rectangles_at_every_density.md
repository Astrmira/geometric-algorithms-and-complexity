# 1429　轴平行矩形第二选择引理的全密度紧阶

2026-12-24 UTC · 手册第 2 问研究中的矩形问题 · [位逆序](1424_bit_reversal_forces_logarithmic_cost_even_for_increasing_selections.md#main) · [English article](#english)

<a id="main"></a>

## 1　结论

在 $n\ge2$ 个平面点上选 $m$ 个不同的无序点对，$1\le m\le\binom n2$。每对张成一个以两点为对角的闭轴平行矩形。以点对为单位计数。在任意位置取一点，求最多被多少个矩形覆盖，再对输入与选对取最小值，记为 $F(n,m)$。令 $d=m/n$，$L=\log_2(2n^2/m)$。

**定理。** 有绝对隐常数使
$$
                  \boxed{F(n,m)=\Theta(1+d+d^2/L)}.                 \tag{1}
$$
下界允许坐标相等。若两轴上分别无重坐标，要求刺点在矩形内部时，紧阶相同。上界构造中可令任意三点不共线。

[Smorodinsky 与 Sharir 第 6 节](https://www.math.tau.ac.il/~michas/heavy.pdf#page=17) 给出的常规稠密区间是 $\Omega(d^2/\log^2 n)$ 对 $O(d^2/L)$。[Ashok、Rajgopal 与 Govindarajan](https://arxiv.org/pdf/1401.0443#page=23) 另给出 $m^3/(24n^4)$ 下界，并在结尾指出对数差距。式 (1) 使这两个方向一致。我们使用 [Milojević 等八位作者的第 4 版定理 1.2](https://arxiv.org/pdf/2611.21416v4#page=2) 对**直线段**图的线性界。

## 2　为什么只抽顶点

可先微扰到两轴无重坐标、无三点共线。保留所有原有严格坐标次序。若一批原矩形没有公共点，有一轴上某两个投影严格分离，扰动后仍无公共点。无重坐标时，相交于开矩形的结论只取决于严格次序，故可还原为内部命中。以下 $D$ 为扰动后矩形内部的最大覆盖数。

显然 $D\ge1$。最大度至少 $2d$，围绕该顶点取出现最多的象限，近旁一点给出 $D\ge d/2$。令 $k=\lceil16 L\rceil$。若 $d<16k$，已有 $D\ge d^2/(32k)$。否则以概率 $p=16k/d$ 独立抽顶点，保留诱导子图。令 $Z$ 为其中两两内部相交的 $k$ 条直线段的无序族数。每个这样的族删一条边足以消除全部族。由所引定理，
$$
             \mathbb E Z\ge m p^2-8k n p=8k n p>1.                  \tag{2}
$$

这些交叉段的端点互异，所张开矩形两两有交，故有共同内点。取分别提供最大左界、最大下界的两条边。若同一条提供两个极值，再任选一条。用固定次序解开所有选择。只由这两条边就可恢复一个共同内点，从两左界的较大者、两下界的较大者分别向正方向移动不足最小坐标间距的一半即可。因而
$$
           \mathbb E Z\le m^2\binom{D}{k-2}p^{2k}
                  \le (m p^2)^2
                        \left({eDp^2\over k-2}\right)^{k-2}.        \tag{3}
$$
最后的概率因子只对真正交叉的族使用。两条边固定后的候选集合即使含共端点的组合，也只用来给**族数**作上界。

若 $D<d^2/(65536 k)$，括号小于 $1/32$。而 $m p^2=256 k^2 n^2/m$，$k\ge32$，$4\log_2 k\le k$，$2\log_2(n^2/m)\le k/8$，故 (3) 小于一，与 (2) 矛盾。尤其 $D\ge2^{-21}d^2/L$。极值两边的选法使对数中只出现 $n^2/m$。

<a id="upper"></a>

## 3　任意指定的边数

取 $N=2^a\le n<2N$。对 $0\le i<N$ 取点 $(i,\operatorname{rev}_a(i))$，第二坐标将 $a$ 位二进倒序。余点可作孤点。若 $m>N^2/4$，则 $m>n^2/16$，任取 $m$ 对已够。

否则对 $1\le l\le a$ 令 $g=2^l$，$h=a-l+1$。对每个 $0\le j<h$，按第一坐标前 $j$ 位及第二坐标前 $a-l-j$ 位分格。每格余下 $l$ 位自由，恰有 $g$ 点。取格内第一坐标下一位不同的全部点对，共 $g^2/4$ 对。不同 $j$ 不重用点对，因为第一坐标的最长共同前缀恰长 $j$。同层各格的闭包围盒彼此分离。因此每层有 $Ng/4$ 条边，每点至多命中 $g^2/4$ 个矩形。

取使 $hNg/4\ge m$ 的最小 $l$。若 $l=1$，只用 $\lceil2m/N\rceil$ 层，最大覆盖数 $O(1+d)$。若 $l>1$，则
$$
                   (h+1)Ng/8<m\le hNg/4 .
$$
从 $N/g=2^{h-1}$ 得 $L=O(h)$，且 $g=O(d/h)$。故总覆盖数至多 $hg^2/4=O(d^2/L)$。删除多余点对、保持两轴次序作一般位置扰动，完成证明。$\square$

本题与手册第 47.6 节第 2 问不同。用这一选择引理处理弱网，需要将大量点对转为同一分布下的刺点。

<a id="english"></a>

# A tight second selection lemma for axis-parallel rectangles

**Abstract.** Choose $m$ pairs from $n$ points in the plane and span a closed axis-parallel rectangle on each pair as opposite corners. The largest number of the selected rectangles through a single point is always at least a constant times
$$
         1+{m\over n}+{m^2\over n^2\log_2(2n^2/m)} .
$$
This is tight for every feasible $m$. If both coordinates are distinct on the point set, the same estimate holds for interior depth. The lower bound follows by sampling vertices in a geometric graph and encoding a common interior point of the boxes of a crossing family by two of its edges. The upper bound uses a bit-reversal permutation at several resolutions.

## 1. The selection problem

Let $n\ge2$ and $1\le m\le\binom n2$. The $m$ unordered pairs are distinct, and depth counts pairs. Let $F(n,m)$ be the minimum over all such inputs and pair choices of the maximum depth in the plane. Write $d=m/n$ and $L=\log_2(2n^2/m)$.

**Theorem 1.** Uniformly in $n,m$,
$$
                         F(n,m)=\Theta(1+d+d^2/L).
$$
The lower bound allows ties in either coordinate. With no coordinate ties the same result holds for open rectangles. The examples for the upper bound may also be taken with no three points collinear.

[Smorodinsky and Sharir, Theorems 6.2 and 6.3](https://www.math.tau.ac.il/~michas/heavy.pdf#page=17) obtained a lower bound of order $d^2/\log^2 n$ for $m\ge8n\log n$ and examples of order $d^2/L$ in the dense range. [Ashok, Rajgopal and Govindarajan](https://arxiv.org/pdf/1401.0443#page=23) proved the additional lower bound $m^3/(24n^4)$ and highlighted the remaining logarithmic gap. Our input is [Theorem 1.2 of Milojević, Morawski, Pach, Sadhu, Sudakov, Tardos, Tomon and Zeng, version 4](https://arxiv.org/pdf/2611.21416v4#page=2). A geometric graph on $v$ vertices without $k$ pairwise crossing straight edges has at most $8kv$ edges. The linear dependence on $k$ for straight edges is essential to the argument.

## 2. Sampling and encoding a witness

Perturb to distinct coordinates and general position, preserving all strict coordinate comparisons. If a subfamily of original closed boxes had no common point, two projected intervals on some axis were strictly separated and remain so. With no coordinate ties, the existence of a common interior point depends only on the two coordinate orders. It therefore suffices to bound the maximum interior depth $D$ after perturbation.

We have $D\ge1$. Some vertex has degree at least $2d$. At least a quarter of its incident edges lead into one open quadrant, so a point sufficiently close to the vertex in that quadrant gives $D\ge d/2$. Take $k=\lceil16L\rceil\ge32$. For $d<16k$ this already gives $D\ge d^2/(32k)$.

For $d\ge16k$, retain vertices independently with probability $p=16k/d$ and take the induced straight-line graph. Let $Z$ count its unordered families of $k$ pairwise crossing edges. Deleting at most one edge per family leaves a geometric graph to which the quoted theorem applies. Consequently
$$
                   \mathbb E Z\ge mp^2-8knp=8knp>1.                  \tag{1}
$$

Each crossing family uses $2k$ distinct endpoints. Its open boxes meet pairwise, hence have a common point by the interval property on each axis. Specify an edge giving the maximum left boundary and one giving the maximum bottom boundary. If these are the same edge, include any other edge. Fix all choices by an initial order. The two specified edges determine an interior witness for the entire family. Take the maximum of their left boundaries and the maximum of their bottom boundaries, and increase each by a fixed positive amount smaller than half the minimum coordinate gap on either axis.

There are at most $m^2$ choices for the specified edges, then at most $\binom{D}{k-2}$ choices for the others. Only genuine crossing families enter the expectation, each with probability $p^{2k}$. Thus
$$
             \mathbb E Z\le (mp^2)^2
                             \left({eDp^2\over k-2}\right)^{k-2}.     \tag{2}
$$
If $D<d^2/(65536k)$, the parenthesis is below $1/32$. Also $mp^2=256k^2n^2/m$. Since $4\log_2 k\le k$ and $2\log_2(n^2/m)\le k/8$, the right side is less than one, contradicting (1). In particular $D\ge2^{-21}d^2/L$. Using two sampled edges to specify the witness keeps the logarithm dependent on density alone.

## 3. An example at every density

Choose $N=2^a\le n<2N$. If $m>N^2/4$ then $m>n^2/16$ and the trivial upper bound $m$ suffices. Otherwise use the $N$ points
$$
                       (i,\operatorname{rev}_a(i)),\quad 0\le i<N,
$$
where the second coordinate reverses the $a$ binary digits of the first. Add isolated points as necessary.

For $1\le l\le a$ write $g=2^l$ and $h=a-l+1$. At each level $0\le j<h$ partition by the first $j$ bits of the first coordinate and the first $a-l-j$ bits of the second. Each cell fixes disjoint sets of digits, leaving $l$ digits free. Select all $g^2/4$ pairs in the cell differing at the next bit of the first coordinate. Their common first-coordinate prefix has length exactly $j$, so pairs never repeat across levels. At one level the closed bounding boxes of different cells are disjoint. We get $Ng/4$ edges and depth at most $g^2/4$ per level.

Take the least $l$ with $hNg/4\ge m$. Such a choice exists by $l=a$. If $l=1$, use only $\lceil2m/N\rceil$ levels, giving depth $O(1+d)$. Otherwise
$$
                       (h+1)Ng/8<m\le hNg/4 .
$$
As $N/g=2^{h-1}$ and $n<2N$, this gives $L=O(h)$ and $g=O(d/h)$. The total depth is at most $hg^2/4=O(d^2/L)$. Delete surplus pairs and perturb while preserving both coordinate orders. This proves Theorem 1. $\square$
