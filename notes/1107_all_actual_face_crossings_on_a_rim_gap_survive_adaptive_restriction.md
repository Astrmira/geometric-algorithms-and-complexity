# 1107　原边在父体中遇到多少张实际面，只由一段真空隙收费

2026-12-23 UTC · [两种身份](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md#main) · [局部记号](1034_all_short_slice_terms_above_a_quadratic_budget_are_summable.md#main) · [整层原边预算](1106_an_unscaled_exponential_rim_budget_for_arbitrarily_disjoint_complete_layers.md#main) · [English proof](#english)

<a id="main"></a>

## 1　父体可以事后决定

$R$、$L$ 取 1103 的分布，$\mu_i=p+{\bf1}_{i\in L}$。在所有输入原边上计数，不仅是 $L$ 的原边。给定一批内部不交的满维紧凸父体 $C$，开部避开所有真实面和所有标记原边。定义
$$
     k_C=p\#\{e:e\cap C^\circ\ne\varnothing\},\quad
     z_{eC}=\sum_{j\ne i(e):\, e\cap T_j\cap C^\circ\ne\varnothing}\mu_j ,
     \qquad J_C=p\sum_{e:\ e\cap C^\circ\ne\varnothing} z_{eC}.
$$
$e$ 按原边计，$i(e)$ 为主人。真实交点按原片，不延长支撑。$k_C$ 在 1034 的 $x_C$ 与 $3x_C$ 之间。

**定理 1。** 存在只依赖样本及输入的 $Z\ge0$ 和绝对常数 $c>0$，$\mathbb E Z=O(r^2)$，同时有
$$
        \boxed{\displaystyle
             p\sum_C\sum_{e:\ e\cap C^\circ\ne\varnothing}
                         z_{eC}e^{c z_{eC}}\le Z .}             \tag{1}
$$
因此对任意固定 $a\ge0$ 和 $s\ge1$，
$$
   \sum_C(1+k_C)^a J_C^s
        \le C_{a,s}\left[Z+\sum_C k_C(1+k_C)^{2(a+s-1)}\right].   \tag{2}
$$
特别把 1106 中各层沿下图对角线分成两个凸父体时，右侧期望为 $O_{a,s}(N)$。本结论不对原边所在平面里的所有完整弦计数。

<a id="proof"></a>

## 2　整份样本只算一遍

固定 $e$，按它真正穿过其他三角形的次序列出标号。每个标号至多一次，一般位置下无相同位置。删掉真标号所在的点，原边剩下若干真空隙。每隙 $g$ 的非真交点总权记作 $z_g$，两端原顶点处可取闭。真标号概率 $\rho\in[p,3p]$，一个非真标号条件于不真时其纯标记概率为 $p/(2-p)\le p$。各自独立。

从开头或任一真交点之后看，未到下一个真交点的标号数不超过成功率 $\rho$ 的几何分布的失败次数。条件于这段长度 $l$，总权是 $pl$ 加一只 $\operatorname{Bin}(l,p/(2-p))$ 变量。因此对足够小的固定 $c$，每个这样的出发位置在条件于它已出现时有
$$
                      \mathbb E e^{2c z_g}\le C.
$$
例如取 $2c+e^{2c}-1<1/2$ 后，按 $l$ 的条件矩至多 $e^{pl/2}$，几何分布的矩一致有界。不必把空隙总数作为已知条件。逐个可能的起点用其出现概率乘上此估计。故取
$$
                    Z=p\sum_e\sum_g z_g e^{c z_g}
$$
就有 $\mathbb E Z\le C p n(1+np)=O(r^2)$。$p=1$ 时空隙权均为零。

$e\cap C^\circ$ 是一段，不能越过真交点。同一空隙上各父体相互不重叠。因此对固定 $e,g$，相应的 $z_{eC}$ 之和不超过 $z_g$，这就证明 (1)。若 $k_C>0$，用 Jensen 不等式有
$$
          J_C^s\le k_C^{s-1} p\sum_{e:\ e\cap C^\circ\ne\varnothing}
                                                        z_{eC}^s .
$$
将每一项中的 $(1+k_C)^{a+s-1}z_{eC}^s$ 按平方和估计，$z^{2s}\le C_s z e^{c z}$，得 (2)。$k_C=0$ 时 $J_C=0$。$\square$

<a id="cuts"></a>

## 3　用真正的面继续切开

允许在各父体中反复作下列操作。仅当一张实际输入面给出当前开格中其支撑平面的**完整截面**时，沿它整切。可以限用某批标签 $B$。设最后的开格为 $D$，按同样定义写 $k_D$，$J_C(B)$ 只计 $j\in B$ 的命中。则
$$
         \sum_{D\subset C} k_D\le k_C+J_C(B)/p .                \tag{3}
$$
事实上每次给一条原边增加一个到访，都有该边和一张实际切面的交点在原父体开部。交点不重复。原边自身的支撑只含有它，不会把它分成两段。若切面只在 $B$ 内选用并按 $p$ 对每个原边和面交点计费，(3) 的更精确形式为
$$
    \sum_{D\subset C} k_D
       \le k_C+p\sum_{e:\ e\cap C^\circ\ne\varnothing}
               \#\{j\in B\setminus\{i(e)\}:e\cap T_j\cap C^\circ
                                              \ne\varnothing\}.  \tag{4}
$$
保持父体和原资料，若另取 $B$，各标号边缘概率至多 $C_0\mu_j$，则 (4) 右侧条件均值至多 $k_C+C_0 J_C$。不要求切割次序独立于 $B$。因 $k_D\le k_C$，对任何固定 $s\ge1$，全部 $k_D^s$ 的条件期望和至多
$$
                    \sum_C k_C^{s-1}(k_C+C_0 J_C).
$$
故 1106 的族经历这种实际整切后仍有全部固定阶原边矩。用任意延长平面代替实际面时，(4) 所需的交点可以根本不存在。

<a id="english"></a>

## English proof

On each original edge list actual face intersections in order, excluding its owner. Real markers are independent at rate at least $p$. Within a gap of $l$ failures the nonreal weight is $pl$ plus an independent-binomial count at rate at most $p$. Starting at the beginning or after any real marker gives a uniform exponential moment. Sum over possible starts and multiply by $p$ per edge. Every parent visit lies in one real gap and the visits are disjoint. This proves the simultaneous bound (1). Jensen and the square inequality give (2).

A further split by an actual full section can increase the visit count only at a genuine edge-face intersection, and each position pays once. This gives (4). When the permitted splitting labels have conditional marginal probabilities $O(\mu_j)$, the conditional expected sum of all fixed powers of the new rim loads is controlled by (2) and the old rim moments. The splitting order can be adaptive.
