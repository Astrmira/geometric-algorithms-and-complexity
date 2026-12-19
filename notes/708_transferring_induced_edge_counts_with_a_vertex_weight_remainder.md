# 708　从抽中顶点的诱导边数转回整图，余项只乘顶点总权

2026-12-19 · [English proof](#english) · [单名单超额](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#main) · [候选墙的权](673_weighted_records_for_boundaries_with_contained_columns.md#mass)

<a id="main"></a>

## 1　允许任意大的最大度

在一张固定简单图上，顶点各自独立以至少 $p/4$ 的概率入 $G$，$0<p\le1$。允许某些顶点必入。总点数 $w$、总边数 $e$，选中点数 $g$、诱导边数 $a$。给每点权 $p+{\bf1}_{i\in G}$。以 $Q$ 记各边两端权积之和。置
$$
       d=\sum_{i\in G}\deg(i),\qquad
       Q=p^2e+pd+a,\qquad W=pw+g .
$$

**引理 1。** 有绝对常数 $c>0$，使
$$
   Z=(pw-8g)_+,\qquad
   \Lambda=\frac{(Q-321a)_+}{1+W},\qquad
                      \mathbb E e^{c(Z+\Lambda)}\le C .          \tag{1}
$$

**证明。** 若 $0\le s_i\le1$ 固定，$t>0$，则
$$
   \Pr\left\{p\sum_i s_i-8\sum_{i\in G}s_i\ge t\right\}
                                              \le e^{-c_0 t}.    \tag{2}
$$
事实上对选中权之和的负指数取期望，用 $1-e^{-s}\ge (1-e^{-1})s$，可取 $c_0=(1-e^{-1})/4-1/8>0$。这直接给 $Z$ 的尾界。对权 $\deg(i)/\max(1,w)$ 使用 (2)，得
$$
           Z_1=(2pe-8d)_+/\max(1,w)
$$
有同样的尾界。

还需控制 $Z_2=(pd-64a)_+/\max(1,g)$。独立地将每点公平染成左、右两色，令 $b$ 计从**选中的左点**到任意右点的边数，$a'$ 计其中右点也选中的条数。固定 $G$ 后 $\mathbb E b=d/4$ 且 $b\le d$，所以 $b\ge d/8$ 的条件概率至少 $1/7$。在这一事件上，若 $Z_2\ge t>0$，则
$$
                      p b-8a'\ge t\max(1,g_L)/8,
$$
$g_L$ 为选中的左点数，因为 $a'\le a$。反过来先给定染色及左点的选取。给每个右点的权为其已选左邻居数除以 $\max(1,g_L)$，用 (2)。得到 $\Pr(Z_2\ge t)\le7 e^{-c_0t/8}$。

若 $w>0$，
$$
      Q\le 5pd+a+pw Z_1/2
        \le321a+5\max(1,g)Z_2+pw Z_1/2 .
$$
空图直接成立。故 $\Lambda\le5Z_2+Z_1/2$，由各自尾界即得 (1)。$\square$

右侧的一个顶点即使邻接全部选中左点，归一后的权也至多一。这一步允许许多边共享同一张未标记三角形。

<a id="wall"></a>

## 2　给确定的整墙读法乘回高度

用 673 的路径及分组，允许预先有界截短。对每个入选内间隙 $j\in J$ 的任一岸，用靠墙的整列 $D$，取其侧层 $W_D$，包括未与对岸重合的部分。顶点为实际遇 $W_D$ 的非真面三角形。两张在 $W_D$ 内有实际公共点时才连边。令 $Z_D,\Lambda_D$ 用 (1)，$h_D$ 为所报列的高度。

**推论 2。** 按两岸合计有
$$
             \mathbb E\sum_{j\in J}\sum_{\rm 两岸}
                        h_D e^{c(Z_D+\Lambda_D)}=O(N).          \tag{3}
$$

固定真面，只减半纯标记。给定小表，673 一份凭据读出整个候选列和真支撑，也就确定这张图。小表已留的纯标记必入，其他非真面标签条件独立，恢复率至少 $p/4$。故对每份候选有 (1)。给定两份样本，质量 $w_0$ 的读法的期望使用次数至多 $C w_0/h_D$。乘回高度后，在小表上按质量和 (1) 求和即可。每份大表使用以统一正概率读回，因此按 674 的成功率比较得到 (3)。截短前的原高至多为 $h_D$ 的常数倍，故高度乘子也可用原高。$\square$

图的顶点集和边集在每次小表读法中都已固定。不能在条件于某道墙真的被大表选中后直接给其顶点使用独立性。

<a id="english"></a>

## English proof

For a fixed simple graph choose vertices independently into $G$ with probabilities at least $p/4$, allowing certainty. Write $w,e$ for vertex and edge counts, $g,a$ for the selected vertex count and induced edge count, and $d$ for the degree sum on $G$. With vertex weights $p+{\bf1}_{i\in G}$ the total weight is $W=pw+g$ and the edge product sum is $Q=p^2e+pd+a$. For absolute constants,
$$
        Z=(pw-8g)_+,\qquad \Lambda=(Q-321a)_+/(1+W),\qquad
                         \mathbb E e^{c(Z+\Lambda)}\le C .
$$

For fixed $0\le s_i\le1$ the probability that $p\sum_i s_i-8\sum_{i\in G}s_i\ge t>0$ is at most $e^{-c_0t}$. Apply the negative exponential moment to selected weight with $1-e^{-s}\ge(1-e^{-1})s$, taking $c_0=(1-e^{-1})/4-1/8$. This bounds $Z$ and, using $s_i=\deg(i)/\max(1,w)$, also $Z_1=(2pe-8d)_+/\max(1,w)$.

To control $Z_2=(pd-64a)_+/\max(1,g)$, independently color vertices left or right by fair coins. Count $b$ edges from selected left vertices to arbitrary right vertices, and $a'$ of these to selected right vertices. Given $G$, $\mathbb E b=d/4$ and $b\le d$, so $b\ge d/8$ with probability at least $1/7$. Jointly with $Z_2\ge t>0$ this implies $pb-8a'\ge t\max(1,g_L)/8$ where $g_L$ counts selected left vertices. Now condition only on colors and selection on the left. Give each right vertex its number of selected left neighbors divided by $\max(1,g_L)$. The preceding tail bound yields $\Pr(Z_2\ge t)\le7e^{-c_0t/8}$. Finally
$$
               Q\le5pd+a+pw Z_1/2\le321a+5\max(1,g)Z_2+pw Z_1/2 .
$$
Thus $\Lambda\le 5Z_2+Z_1/2$ and the claimed moment follows. No maximum degree restriction occurs.

In the paths of Note 673 with optional bounded trim, use both sides of each selected internal gap $j\in J$. For the incident column $D$ take the entire closed wall layer including portions outside the overlap. Vertices are nonreal triangles actually meeting the layer. Edges require an actual common point there. With the above remainders one has
$$
                \mathbb E\sum_{j\in J}\sum_{\rm sides}
                            h_D e^{c(Z_D+\Lambda_D)}=O(N).
$$
Fix the real faces and thin only ghosts by half. Each candidate reading of Note 673 gives the whole column and determines the graph before restoration. Retained ghosts are certain and the remaining nonreal labels have independent conditional probabilities at least $p/4$. For a reading of mass $w_0$, the conditional expected use count given both samples is at most $Cw_0/h_D$. Multiplication by height leaves summable table mass. Apply the fixed-graph bound to each candidate and use the uniform success lower bound as in Note 674. The original height can replace the multiplier since the trim is bounded.
