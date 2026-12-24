# 1159　只需要控制从旧面到旧面、完全不碰新支撑的截面

2026-12-24 UTC · [带身份的截面](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#test) · [凸格内的抽样](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#main) · [固定维数的收缩](1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md#main) · [English proof](#english)

<a id="main"></a>

## 1　指定少数面

在 1158 的局部条件中，给每只简单多胞体 $C$ 指定 $g\ge1$ 张面作为旧面，可以任意指定。将其余面称为新面。记 $f,v$ 为全部面数、顶点数。

**定理 1。** 设在某一维数，对任意这样的指定可选择同一份单形划分，大小仍至多 $C_0 v f^\eta$。若存在固定 $\delta>0$ 和固定 $A\ge0$，对所有充分小的 $\eta>0$，只对满足下列限制的 $k$ 维仿射平面 $L$ 有
$$
 \begin{gathered}
   1\le k\le d-2,\qquad L\cap C^\circ\ne\varnothing,\qquad
           L\cap C\text{ 不遇任何新面},\\
   \#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
                          \le C_0(1+g)^A f^{k-\delta},            \tag{1}
 \end{gathered}
$$
就足以推出该维数手册第 7 问所求的界。常数 $C_0$ 可依赖 $d,\delta,A,\eta$。没有旧面的室不需要任何穿越条件。

尤其对直线，只需控制开弦两端均在旧面上的情形。若两端同时落在不同的新面与旧面的公共边界上，则不属于 (1) 的要求。

<a id="whole"></a>

## 2　边界面换成其完整仿射包

对 1155 的所有量，将实际边界面 $E$ 换成 $\operatorname{aff}E$，所得记为 $\bar G,\bar X_j$。所有截面只在紧大框 $W$ 内使用。1155 的 (2)–(4) 仍成立。最高层交点仍唯一。测试截面若在闭旧格中有点，紧性给出极限点，仍满足原仿射方程。原来开处和闭处接触的差异由相对一般排除。对抽样费用，$X_j\le\bar X_j$，故 1157 的式 (1) 只会放宽。初始有限划分仍有 $\bar X_j\le d F (nq)^j$。

每次取下一份充分靠近当前输入的 $T^+$ 时，额外要求
$$
             H_i^+\cap H_i\cap W=\varnothing\quad(1\le i\le n).  \tag{2}
$$
可先将每张输入沿自己的法向稍作平移，再在更小的开邻域里同时转动及移动全部顶点。平移后紧框内有正的分离量，所以这与在先前各坐标域上取代数独立相容。因 $\bar G^+$ 在母片及 $J$ 里的每张新支撑上，它避开所有这些标号的当前支撑，1155 式 (4) 的 $2^j$ 也可以去掉。

<a id="good"></a>

## 3　第一批支撑切过截面，仍只按起步和升维项计

以下按 $q^j$ 计到访。第一批切开、合并后，测试截面到访开 $Q$ 的总费用在取期望后至多
$$
             \bar X_j+B_s\sum_{t=j+1}^{d-1}\bar X_t.             \tag{3}
$$
这是 1155 式 (4)、(2) 以及合并不增到访。这里和下文均可先用当前输入的逐样本指示量上界，再取期望。

给定一次 $\bar G^+\cap Q^\circ\ne\varnothing$。若第二批在 $Q$ 中使用的每道支撑都避开这个开截面，就称为未切。整个开截面处于一只排列室内。将 $Q$ 的严格内框面都列为旧面，其他面列为新面。该截面在内框上的闭限制只要非空，就避开所有新面，因为内框严格位于 $Q^\circ$。于是可用 (1)，$g\le D(d+1+H)$。在取内框极限时可以先选定填充及其收敛子列，后选测试输入。任何开单形命中都在充分靠后的同一子列上保持。故每次未切到访至多产生
$$
                          C_0(1+g)^A h^{k-\delta}               \tag{4}
$$
次开单形到访，$h=C_d s\log(s)b^{d+3}$。

<a id="cut"></a>

## 4　只要切过，就付给更高编号

若第二批中有一道 $H_l$ 切过 $\bar G^+\cap Q^\circ$，由 (2) 可知 $l$ 不在其定义组中。对全部有限种选择，相对一般保证可在交集上取一点避开旧单形骨架，位于某只旧 $P$ 的开部。对于点交集也如此。确实 $H_l$ 若恰为旧墙会破坏这个理由，但当前输入相对于旧单形划分一般，故没有这种重合。其余低维重合在选择 $T^+$ 时一并避开。

于是 1158 第 3 节的记录 $S_P$ 包含 $l$，而 $\bar G(E,J\cup\{l\})$ 遇旧 $P^\circ$。对同一旧格，可能的 $Q$ 数有只依赖 $s,d$ 的上界，每只 $Q$ 的全部单形数同样有界。用 1158 式 (3) 对一位的概率界，所有被切到访引起的费用期望至多
$$
                                B_s\bar X_{j+1}.
$$
在此不要求这些单形有低穿越数。

<a id="finish"></a>

## 5　选常数

把 (3)、(4) 和被切项相加，乘 $s^j$。除更高编号项外，自身系数至多
$$
              C s^j(1+C_db^{d+3})^A h^{k-\delta}.
$$
在 1158 中再取 $\beta$ 足够小，使 $\beta(d+3)(A+d)<\delta/4$，仍只需取 $\eta<\beta/4$。上式为 $o(s^{d-1})$。1158 第 4–5 节的加权归纳原样适用。$\square$

<a id="english"></a>

## English proof

Use the full affine spans of the physical rim facets. Work inside the compact bounding simplex. Translate every input a little in its own normal direction before taking a smaller generic perturbation. This makes the next defining planes disjoint from the corresponding current planes in the frame.

Count visits after regrouping by (3). If the second batch misses a test flat inside the whole open parent, the flat crosses only old facets in every strict inner frame. Hence (1) suffices. Otherwise any crossing uses a new label. It lies in some old open simplex, where the mixed incidence implies an incidence of the next higher flag on the current input. The probability of recording the extra label is at most $B_s q$. All costs of this visit are therefore off the diagonal. Taking a smaller fixed exponent for the first sample absorbs the polynomial factor in the number of old facets.
