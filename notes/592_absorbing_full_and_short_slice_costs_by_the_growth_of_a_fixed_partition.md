# 592　把完整弦和短段的切割费用都交给预分割的增长量

2026-12-18 · [English proof](#english) · [端点时钟](591_ordered_endpoint_lists_under_random_edge_cuts.md#main) · [局部切割](167_colored_slice_criterion_and_local_sums.md#local) · [凸多面体版本](188_unbroken_traces_across_convex_cells.md#vertices)

<a id="main"></a>

## 1　只保留三种几何计数

三维一般位置，有 $n$ 张三角形，$m$ 个有公共点的无序三元组，$p=r/n$，$1\le r\le n$。从任意一份固定的简单凸多胞体分割 $\mathcal C_0$ 开始，在所有原边上用 591 的时钟，只切竖直墙。假定预有支撑与仍有原边进入开格的各次截面满足下面的横截条件。可以从一般位置的四面体分割开始。对每份时刻 $t$ 的分割记
$$
  W(t)=\sum_{C\in\mathcal C_t}\left(v(C)+p\sum_{i:T_i\cap C^\circ\ne\varnothing}
                    v(T_i\cap C)+p^2 I_C\right).                  \tag{1}
$$
这里的 $C$ 表闭格，$v$ 是真顶点数，$I_C$ 是在开格内相交的无序三角形对数。相交线段若被切成多份，逐份计。费用与 188 相同。没有对仅因穿过同一竖直平面而形成的虚交点另行收费。

**定理 1。** 在上述条件下，手册第 7 问三维单形切割的最小规模满足
$$
       \boxed{\displaystyle
       \tau(S,r)\le C\left(r^2+mp^3+\mathbb E W(2p)\right).}      \tag{2}
$$
允许预分割依赖整份输入，再用与之独立的新时钟。尤其在 $mr\le n^3$ 时，只需找一份预分割使 $\mathbb E W(2p)=O(r^2)$。若已有目标切割，反过来可以选这样的预分割，允许把原来每格的冲突数放宽至常数倍时同样成立，见第 4 节的退化约定。

<a id="local"></a>

## 2　单格费用

对 $e$ 进入 $C^\circ$ 的每次到访，记
$$
 \begin{aligned}
  h(C,e)&=v(C\cap P_e),\\
  a(C,e)&=\#\{i\ne i(e):(\operatorname{relint} T_i)\cap P_e\cap C^\circ
                                                  \ne\varnothing\}.
 \end{aligned}
$$
后一个数包括短段和完整弦。记 $b(C,e)$ 为短段数，$J(C,e)$ 为其相交对数，均用 591 的开缝前定义。取所有到访的和，记为 $\sum_{C,e}$。对任一确定的中间状态，有
$$
 \tau(S,r)=O\left(
  mp^3+W(t)+\sum_{C,e}
    \big(p h(C,e)+p^2 a(C,e)+p^2 b(C,e)+p^3 J(C,e)\big)\right).    \tag{3}
$$

这是 188 式 (3) 代入 167 的短段单组计数。说明外框边数可变时的细节。取 $P_e\cap C$ 内的参考段。把全部完整弦沿各自直线延长到同一个充分大的三角形，保留短段原样。原开框内的排列不改，沿开框内走到参考段的见证仍在大框中。沿参考段的缝隙仍取在原开框内。完整弦在大三角形上使用 167 的线性界，短段用原段数加实际交点数。两组作常数组单面合并。内部所计交点保留，外框的真实角、截点和参考段接触另按 $O(h+a)$ 支付。若短段在旧框上终止，按交点附近原路的严格见证作任意小扰动即可。这给出每表 $O(h+a+J)$ 的单面界。对本格的局部抽样率 $p$ 按 162、188 作梯形删样，上式中的 $a,J$ 分别带 $p,p^2$。再乘墙参与的 $O(p)$，其余按 188 第 2 节的真实片数和父格端点计，得到 (3)。

横截约定如下。预有格为简单凸格，需要加入的 $P_e$ 避开旧格顶点、横截所遇棱，不同竖墙无三重线。$P_e$ 穿过其他标签的开截段时在该三角形平面内给出真切割。新墙可能已含它自己的原边，后面所有局部输入只计仍在开格内的真面与真边。对 (3) 在每只固定父格内向内略缩、稍动局部观察方向再取极限。每个计入的原边仍是原先进入开格的边。所有在缩框中出现的截段、真实内端及短段间交点在原框中已出现，因为先缩框再对有限多事件取充分小的扰动。原 $P_e$ 横截旧格棱且不通过顶点，故 $h(C,e)$ 不会增加。原本沿格壁走的真边不算。局部上界以原开格资料成立。各格独立取极限后，用有限闭覆盖恢复整框。

<a id="differential"></a>

## 3　对时钟时间求一次平均

对每条仍进入开格的原边，时钟必未响，条件速率为一。在一只被截开的格中，体顶点数之和增加 $2h(C,e)$。新截面的顶点在两侧各出现一次，旧顶点仍各在一侧。对 $a(C,e)$ 所计每个标签，旧真面片被实际切成两片，顶点数之和至少增加一。原多边形的真顶点不会失去极端性，新增截弦的两端分别在两侧保留。其他真面即使只贴着新墙，原本进入开格的非竖直三角形也不会整个丢失。真交段不在新竖墙上，故 $I_C$ 的总和只增不减。这里排除了真交线与某一道竖直支撑重合的一般位置例外。于是
$$
 \frac{d}{dt}\mathbb E W(t)
      \ge\mathbb E\sum_{C,e}\big(2 h(C,e)+p\,a(C,e)\big).          \tag{4}
$$
同时影响多个格时，仍然逐格相加。只需有限状态的时钟导数。

在 $[p,2p]$ 上均匀取时刻，将 (3) 的条件界取期望。$W(t)$ 单调不减，前两项到访费由 (4) 积分至多 $\mathbb E(W(2p)-W(p))$。短段两项由 [591 式 (4)](591_ordered_endpoint_lists_under_random_edge_cuts.md#short) 至多 $O(r^2)$，即得 (2)。这次局部切割仍用 166 的最后独立删样。预分割无需在任何删样后稳定。$\square$

<a id="scope"></a>

## 4　如何解释反向及剩余条件

若一份四面体分割每格至多 $C/p$ 个开冲突，则入格原边也至多 $3C/p$ 条。每只父格被新时钟触发的平面数由至多 $3C/p$ 次成功率 $1-e^{-2p}$ 的二项数控制，任意固定次矩有常数界。把这些平面全部贯穿父格排列，所得小格数、面数和顶点数有固定次多项式上界。时钟过程中的每个最终开格至少含一个完整排列开格，故同样有多项式界。每只小格的 $p$ 倍输入数有界，$p^2I_C$ 也有界。这给出 $\mathbb E W(2p)=O_C(1)$ 每父格。在这个反向中，允许固定的非一般位置父格，直接按实际顶点数算 (1)，不需要用 (4)。若需通用横截版本，可先对每个开父格单独向内取一般位置的简单凸子框，应用正向引理后取极限，不要求同一个扰动在原公共面相合。

(2) 的用处在于允许初始重格和复杂的面。不能只在 $t=0$ 用 590 的精确分割规模替换 $\mathbb E W(2p)$。即使格数少，真交线可能在新墙上被反复截断。

<a id="english"></a>

## English proof

For $n$ labeled triangles in spatial general position with $m$ intersecting triples, put $p=r/n$. Use any fixed simple convex polyhedral partition of a bounding tetrahedron and the independent edge clocks of Note 591, cutting only by vertical walls. For a closed cell $C$ count only triangles entering its open interior and write $I_C$ for the number of pairs meeting there. Define
$$
 W(t)=\sum_{C\in\mathcal C_t}
       \left(v(C)+p\sum_{i:T_i\cap C^\circ\ne\varnothing}v(T_i\cap C)
                   +p^2 I_C\right),
$$
with $v$ counting extreme vertices. Intersection segments are counted in every cell where present.

**Theorem.** Suppose each new section meets old edges transversely and avoids old vertices, with no triple vertical lines or true intersection lines contained in a cutting wall. Then
$$
               \tau(S,r)=O(r^2+mp^3+\mathbb E W(2p)).
$$
The initial partition may depend on the full input and the clocks are fresh.

For each edge $e$ entering $C^\circ$ let $h=v(C\cap P_e)$ and let $a$ count other labels whose relative interiors meet $P_e$ inside the cell. This includes full chords and short segments. Let $b,J$ count short segments and pairs of intersecting short segments before slitting, as in Note 591. At any fixed stage,
$$
    \tau(S,r)=O\left(mp^3+W(t)+
                    \sum_{C,e}(p h+p^2 a+p^2 b+p^3 J)\right).
$$
This is equation (3) of Note 188 with the single short group of Note 167. To justify the planar estimate for a polygonal frame of varying size, extend all full chords to one sufficiently large triangle and leave short segments unchanged. This does not change the drawing in the old open frame. Internal crossings witnessed from the reference segment still have those witnesses in the enlarged drawing. Use slits at the reference segment in the original interior. The full chords cost linearly by Note 167 in the large triangle. Pay for the short segments and their actual crossings and merge the two groups by the single-face combination in that note. Frame vertices and contacts cost $O(h+a)$ since a line meets the convex frame at most twice. This gives $O(h+a+J)$ in a deterministic table. Applying the planar trapezoid deletion estimate of Notes 162 and 188 at rate $p$ gives factors $p,p^2$ on the trace and pair terms. Multiply by the wall participation bound $O(p)$ and use the remaining cell charges of Section 2 of Note 188.

A new wall can contain its own original edge. Only actual edges and triangles entering the current open parent cells count. For the local cutting argument shrink each fixed parent slightly inward, then choose sufficiently small generic perturbations of the local direction before taking limits. Every trace, actual interior end and short-pair crossing used in a shrunk frame was already present in the original open frame, by compactness and the order of perturbations. The section count $h$ is stable by transversality. Edges on parent walls do not enter. Independent limits in each parent suffice for closed coverage.

Each edge entering any current open cell still has rate one. Cutting a cell increases the sum of cell vertex counts by $2h$. For each label counted by $a$, the polygon on its true triangle is actually cut into two, gaining at least one vertex in total. No other entering nonvertical triangle disappears. Each old open pair intersection survives on at least one side by general position. Therefore
$$
           \frac{d}{dt}\mathbb E W(t)
              \ge\mathbb E\sum_{C,e}(2h+p a).
$$
This finite-state derivative sums all affected cells even for one shared clock. Average the local estimate over $t$ uniform in $[p,2p]$. The first two visit terms cost at most $\mathbb E(W(2p)-W(p))$. The short terms cost $O(r^2)$ by Note 591, and $W(t)$ is nondecreasing. This proves the claim, using deletion only in the subsequent local cutting.

Conversely, if there is a tetrahedral cutting with at most $C/p$ conflicts per cell, each initial cell has at most $3C/p$ entering original edges. The number of their planes triggered by time $2p$ has bounded moments of every fixed order, by binomial sampling. Their complete arrangement in that tetrahedron bounds the number of final cells polynomially, since every open final cell contains an open arrangement cell. Each cell complexity is polynomial as well, with bounded normalized triangle and pair counts. Hence the expected cost per initial tetrahedron is $O_C(1)$. This reverse estimate works directly with actual counts even on degenerate initial boundaries, without the derivative. Inward generic subframes and independent limits can be used for local applications. The forward criterion allows heavy parents but requires the terminal weighted complexity. The initial number of cells alone in Note 590 does not bound this quantity.
