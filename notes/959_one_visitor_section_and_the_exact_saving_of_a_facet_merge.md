# 959　精确的合并差价，以及每次只从对岸取一张原片的上界

2026-12-23 · [相邻两块的合并](958_repricing_a_matching_facet_by_the_rims_on_the_opposite_side.md#merge) · [三类缺陷](957_three_weighted_defects_without_a_rim_quota_or_signed_displacements.md#main) · [English proof](#english)

<a id="identity"></a>

## 1　合并一次的恒等式

沿用 958 的简单支撑表及实际访客，$a=p/2$。若 $P$ 为有界凸多胞体，写 $z(P;S)$ 为仅把标签集 $S$ 中独立率 $a$ 入样的支撑补入 $P$ 时，各室按室计重的期望顶点数。在 $\operatorname{aff}P$ 内操作，未进入相对内部的支撑不补。在下述截面上，给出截面的支撑本身不再补入，零维价格为一。

对原分割的完整共同面 $F=C\cap D$，记 $E=C\cup D$，$H=\operatorname{aff}F$。令 $\eta_F=1$ 若 $H$ 是一个在 $E$ 内出现的实际开访客的支撑，否则为零。用
$$
 W_{D\to C}=\{j\in\mathcal A_D\setminus\mathcal A_C:H_j\cap C^\circ\ne\varnothing\}
$$
及另一方向的集合。任选各自的插入次序，$W_{<j}$ 仅指同方向排在 $j$ 前的新增标签。令 $z_C=z(C;\mathcal A_C)$，$z_D,z_E$ 类似。

**定理 1。** 令两方向求和只取这对块，恒有
$$
 \boxed{\displaystyle
 \frac{z_E-z_C-z_D}{2}
 = a\sum_{D\to C}\sum_{j\in W_{D\to C}}
                     z(C\cap H_j;\mathcal A_C\cup W_{<j})
       -(1-a\eta_F)z(F;\mathcal A_C\cup\mathcal A_D).}             \tag{1}
$$
不要求原分割局部最小。若把一块切成两块，取相反差价即可。

**证明。** 在简单排列的每只旧室内完整插一张新支撑时，旧角全保留。切面每个顶点在切开后各有两份角。逐室相加，新增恰是新支撑截面内已插平面所成排列的两倍总角数。支撑独立入样先乘 $a$。在保留 $F$ 的条件下依次插入对岸的新增平面，得到第一项。此后 $F$ 上两边的截面排列相同，正是全部两岸访客的限制。按 958，唯一可能首次出现的访客在 $H$ 上。其余入样固定后，$H$ 以概率 $1-a\eta_F$ 撤掉，按同一恒等式逆用得到第二项。$\square$

在三维，所需二维价格可直接读出。若 $P$ 是凸多边形，共有 $b$ 个顶点、$t$ 条入内的候选直线和 $u$ 对在开多边形内相交的候选直线，则
$$
                      z(P;S)=b+4at+4a^2u .                        \tag{2}
$$
每条入样直线给出两个边界点，每点在两室出现。开部交点出现四次。三维的块价格同样为
$$
                  z_C=v_C+2a\sum_{j\in\mathcal A_C}v(C\cap H_j)
                       +8a^2 t_2+8a^3 t_3 ,                     \tag{3}
$$
其中 $t_2,t_3$ 数进入 $C^\circ$ 的**支撑**交线及三重交点，$v$ 数普通顶点。由 (2) 逐面插入即得。每组只在最后一张支撑插入时计入。

<a id="one"></a>

## 2　不用追踪来自对岸的多张原片如何相交

称 $F$ 的每个方向和每个 $j\in W_{D\to C}$ 为一个记录。只看
$$
       s_j=z(C\cap H_j;\mathcal A_C),\qquad
       t_j=z(F\cap H_j;\mathcal A_D\setminus\{j\}).                \tag{4}
$$
两量都依赖记录。第一项只用接收块原有名单，第二项在共同面上只用送出块原有名单。$H_j$ 进入共同面的相对内部，故 $s_j,t_j\ge1$。记每面
$$
          R_F(K)=\min\left(1,\ a\sum_{\text{该面记录}}
                                               [s_j-Kt_j]_+\right)
$$
并用 $X,U,Y$ 表示 957 在价格 $a$ 下的三项，$Y_+$ 表示只取 $|J|\ge1$。标记集 $B$ 任选，不干涉合并。

**定理 2。** 若分割在 958 的合并下局部最小，则任取固定 $K\ge1$ 有
$$
  \boxed{\displaystyle
     \tau\le O_{d,K}\left((1+h+r)^{d-1}+M_B+X+U+Y_+
                                  +\sum_F R_F(K)\right).}        \tag{5}
$$
即使一张公共面两侧原来有大量访客，该面新增的最后一项也至多为一。若每份记录满足 $s_j=O_d(t_j)$，则最后一项全免。一般输入上没有证明这一条件，也没有把 $Y_+$ 当成零。

**证明。** 若某个方向 $a|W_{D\to C}|\ge 1$，则 $a\sum s_j\ge1$。否则两边对每份记录，$W_{<j}$ 与 $\mathcal A_C$ 分离，且其入样数均值不超过一。在 $C\cap H_j$ 上用 958 式 (7) 的低一维情形，得
$$
          z(C\cap H_j;\mathcal A_C\cup W_{<j})=O_d(s_j).
$$
从 (1)、$a\le1/2$ 及局部最小性，得各完整共同面均有
$$
                    1\le O_d\left(a\sum_{\text{该面记录}}s_j\right).
                                                                  \tag{6}
$$
因此 $1\le O_{d,K}(a\sum t_j+R_F(K))$。余下只需证
$$
                   a\sum_{F}\sum_{\text{该面记录}}t_j
                        \le O_d\big(X+(1+h+r)^{d-1}\big).        \tag{7}
$$

看 $F\cap H_j$ 中补入送出块其余标签后的每次角。独立加上 $j$ 的入样，正好给左边的乘数 $a$。这枚角在送出块一侧扩展为一枚补入后室角。这里 $F$ 及 $H_j$ 都是紧支撑，只须在 $H_j$ 的两侧任选一侧。还原为原细排列，紧支撑除 $F$ 及送出块原有的其他紧壁外都是送出块内的付费访客。该角出现所需的支持集仅由紧支撑确定，非紧平面不能取消这枚角。故可直接按入样概率乘积计，无须固定其余全部入样。

若角在内部点 $w$，$H_j$ 在送出块一侧状态 $A$，接收块一侧状态 $Z$。这里即使 $w$ 在 $F$ 的边界上，仍可在 $H_j\cap F$ 内向相对内部靠近，再分别进两块，因为 $H_j$ 真正横截两块。故 $w$ 是 957 的变化点，乘积不超过 $x(w)$。若在框上用 957 的框价。每个 $w$ 只关联有界张紧支撑、有界个块及有界种截面角，$F,j$ 也只能在其中指定。因此重数有维数常数界，得 (7)。沿 $F$ 相加后替换 957 中的 $|J|=0$ 部分即得 (5)。$\square$

## 3　三维的分量

在三维，$F\cap H_j$ 是线段，$t_j=2+2a\,l_j$，$l_j$ 是在这条开段内相交的送出侧其他访客支撑数。接收块的 $s_j$ 由 (2) 给出。即使 $t_j$ 很小，远端多边形可能有很多角，在其中相交的支撑对数也可能很大。不能从边上交点少推出整张截面便宜。式 (5) 只对每面这个超额收取截断费用。它没有把等价判据中的困难改写成一条未加说明的线性上界。

<a id="english"></a>

## English proof

Keeping a common whole facet temporarily, insert the visitor planes imported from the opposite block in any order. In a simple arrangement one inserted plane contributes exactly twice the vertex count of the induced section, with chamber multiplicities. Both sides now agree on the facet. Its own label may newly enter the merged open block, independently of the other labels. This proves (1).

If the partition admits no improving merge, a unit per matching facet is bounded by the activation rate times the sum of the receiving section prices with only the old receiving lists. For import mass below one this follows from (1) and bounded binomial moments. For larger mass each receiving section already costs at least one. The prices on the interface itself, computed with the sending lists and multiplied by the import rate, are charged to state changes at bounded multiplicity. The imported label is paid on one side and free on the other. Cap the remaining excess once per facet and apply Note 957. This proves (5).
