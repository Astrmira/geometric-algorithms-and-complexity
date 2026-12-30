# 2102　固定星形的几何读数与不等精度的恢复门槛

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) · [2098](2098_third_moments_of_four_step_counts_and_three_hidden_incidence_paths.md) · [2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md) · [2101](2101_two_spectral_projections_for_sixteen_paths_and_fixed_graphs.md) · [有限核验](../experiments/handbook_20261223/fixed_stars_and_unequal_report_precisions.py)

<a id="main"></a>

下文引用中，G 指[笔记 2098](2098_third_moments_of_four_step_counts_and_three_hidden_incidence_paths.md)、H 指[笔记 2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md)、I 指[笔记 2100](2100_weighted_level_sets_for_eleven_geometric_path_reports.md)、J 指[笔记 2101](2101_two_spectral_projections_for_sixteen_paths_and_fixed_graphs.md)。

沿用[笔记 2099](2099_geometric_cell_reports_for_five_paths_with_a_common_target.md) 第一节的假设。未知量是一条末行的标号 $j$。每个已知点 $p_a$ 经一条预留的三步路 $p_a\to i_a\to q_a\to j$ 给出一个数，或为首步斜率 $s_{i_a}$，或为中间点横坐标 $x_{q_a}$。每个有序起终对的预留表至多有 $m^{o(1)}$ 条路，每个位置的读法预先指定。末行自身的斜率和截距也给出。全部数都只报所在的等宽格号。

**定理 1。** 取任意固定的正整数 $k$，任意 $0<\epsilon\le1$，网格宽度 $r=m^{-\epsilon}$。从任意保留的 $m^{3+3k-o(1)}$ 份记录中均匀抽一份。把起点标号串记成 $p$，两项末行报告记成 $B_j$，其余报告记成 $Z$。则
$$
 \boxed{\displaystyle
 H(j\mid p,B_j,Z)=\big((3-(k+2)\epsilon)_++o(1)\big)\ln m.}             \tag{1}
$$
给定这些输入，除比例趋零的记录外，可能末行数至多 $m^{(3-(k+2)\epsilon)_++o(1)}$。当 $(k+2)\epsilon>3$ 时，能唯一识别末行的比例趋于一。结论在所给记录族内成立。

**定理 2。** 两个末行格号的宽度取 $r_0=m^{-\epsilon_0}$，$0<\epsilon_0\le1/2$。允许每条路有自己的格宽 $r_a=m^{-\epsilon_a}$，$0\le\epsilon_a\le\epsilon_0$。则定理 1 全部结论仍成立，只需把 $(k+2)\epsilon$ 换成
$$
                       2\epsilon_0+\sum_{a=1}^k \epsilon_a .
$$
特别可以删去任意一些路径的报告。有限个这样的选择可同时成立。这里的 $o(1)$ 允许依赖所有固定参数，不声称对随 $m$ 增长的 $k$ 一致。第五节的定理 5 进一步允许末行的两项精度不同，并把上限放宽到一。

[笔记 2101](2101_two_spectral_projections_for_sixteen_paths_and_fixed_graphs.md) 估计两个拆分后矩阵的奇异值时，分别计算了三个矩阵的代价。此处保留两端同中间矩阵相乘的顺序。先拆掉回退，再对剩余项同时用两次局部的六步计数，得到额外的 $r^{1/3}$。这使异常项之外的重合率降到格宽 $r$。对不相等的两条末行，另一种分解还能排除重合率接近一的情形。

<a id="s1"></a>

## 1　去掉对角后的两端估计

记 $X\lesssim_*Y$ 表示 $X\le m^{o(1)}Y$。写 $A$ 为行对点的零一关联矩阵，$T=A/m,\ C=TT^\top$。沿用 H 的局部间隔、带宽、共邻数及度数条件。用 $\|M\|_{S_p}=(\sum_a\sigma_a(M)^p)^{1/p}$ 表示 Schatten 范数。$S_2$ 范数亦称 Hilbert–Schmidt 范数。

对一个固定宽度 $r=m^{-\epsilon}$，斜率分格 $I$ 和横坐标分格 $K$ 可各自用不超过 $r m^{o(1)}$ 的统一宽度，且至少为 $1/m$。按以下方式构造两个矩阵。
$$
 \begin{aligned}
 U_{i,(p,I)} &=T_{ip}\mathbf1_{\{s_i\in I\}},\\
 V_{(j,K),q} &=T_{jq}\mathbf1_{\{x_q\in K\}}.
 \end{aligned}
$$
按点拆分邻行，再按行拆分邻点。令
$$
 D=\operatorname{diag}(UU^\top),\quad E=UU^\top-D,\qquad
 D'=\operatorname{diag}(V^\top V),\quad L=V^\top V-D'.
$$
由[1916](1916_thin_cells_and_the_large_singular_values_at_sparse_point_degrees.md) 及 H 第三节，
$$
 \|T\|_{S_6}\lesssim_*1,\quad
 \|ET\|_{S_2}^2+\|TL\|_{S_2}^2\lesssim_*r,\qquad
                    0\preceq D,D'\preceq d I,\quad d\lesssim_*m^{-1}. \tag{2}
$$
最后一个不等式分别在各自的空间里使用。具体地，$m^3 ET$ 逐项计 $i\to p\to i'\to q'$，其中 $i\ne i'$ 且两行斜率同格。它逐项受 H 式 (2) 的路径数控制。对偶给出 $TL$ 的界。若保留对角，第二个估计一般会丢掉 $r$。

<a id="s2"></a>

## 2　只拆首端，控制不同末行的最大重合率

两条合格路起点相同，末行格号相同，中间任一指定读数格号相同，按 H 第四节有
$$
               |s_i-s_{i'}|,\quad \|q-q'\|_\infty\le R=r m^{o(1)}.
$$
仍按 H 第四节的办法丢弃少量不合格记录。用两套格宽 $4R$、彼此错开 $2R$ 的网格将距离至多 $R$ 的一对数放到同格。斜率和横坐标分别做，故至多四套。以下只写其中一套。

对 $j\ne j'$，设 $P_{jj'}$ 是同起点且相应读数相合的路对数除以 $m^3$。暂限两条末行在同一宽 $r$ 的方格内，其余条目设为零。允许用所有预留路的并，或把一种读数扩大到两种读数任一相合。用完整路表计算非负上界，第一种拆分给出
$$
 P_{jj'}\le m^3\sum_{\text{斜率网格}}
                    \big(CDC+CEC\big)_{jj'} .
$$
因 $C=T T^\top$，Schatten 的 Hölder 不等式给
$$
             \|CEC\|_{S_1}
        \le \|C\|_{S_3}\|ET\|_{S_2}\|T^\top\|_{S_6}\lesssim_*\sqrt r .
                                                                    \tag{3}
$$
矩阵 $CEC$ 对称，但未必半正定。把特征值换成绝对值得 $|CEC|$。它的迹受 (3) 控制。剔除少量末行后，每个留下的对角元至多 $\lesssim_*m^{-3}\sqrt r$。由谱分解及 Cauchy 不等式，原矩阵任一保留条目的绝对值不超过相应两个新对角元的几何平均。

$CDC$ 对应两路首行相同。以下直接计完整的有序路对，允许回退。先选 $q\sim j,\ q'\sim j'$。

* 若 $q=q'$，只有一个可能的共同点，中间行 $i$ 和起点 $p$ 至多有 $\lesssim_*m^2$ 种。
* 若 $q\ne q'$ 且 $|s_i-s_j|\ge\sqrt r$，由两点关联得
  $|(s_i-s_j)(x_q-x_{q'})|\lesssim r+m^{-2}$，故有 $\lesssim_*m^2\sqrt r$ 对中间点。两点确定至多一条 $i$，再选 $p$ 有 $\lesssim_*m$ 种。
* 当 $|s_i-s_j|<\sqrt r$，先选 $q,i$，至多有 $\lesssim_* m^2\sqrt r$ 种。若 $i\ne j'$，它与 $j'$ 只有至多一个共同点。若 $i=j'$，$q$ 已是两末行共同点，$q',p$ 至多有 $\lesssim_*m^2$ 种。

合计路对数至多 $\lesssim_*m^3\sqrt r$。乘上 $m^{-6}$ 才是 $CDC$ 的条目。因此第一种拆分得到
$$
                    \max_{j\ne j'}P_{jj'}\lesssim_*\sqrt r .          \tag{4}
$$
这里仅剔除过少数末行和 H 的不合格路径。不能在 (4) 中放入 $j=j'$。

<a id="s3"></a>

## 3　同时拆两端，将一般重合率降到格宽

记 $S=U^\top T V^\top$。它以 $m^{-3}$ 为单位，按起点与首步斜率格、末行与中间横坐标格计全部三步路。下面是关键的部分和估计。

**引理 3。** 对每个正整数 $a$，
$$
                \boxed{\displaystyle
             \sum_{\nu\le a}\sigma_\nu(S)^2
                       \lesssim_* r+a^{2/3}/m^2 .}                   \tag{5}
$$
缺少的奇异值补零。

**证明。** 记 $E_+=|E|,\ L_+=|L|$，此处下标加号表示谱绝对值。由 (2)，
$$
 UU^\top\preceq d I+E_+,\qquad V^\top V\preceq d I+L_+ .
$$
于是 $S$ 等于以下分块矩阵左右各乘一个算子范数至多一的矩阵，
$$
 W=\begin{pmatrix}
        d T & \sqrt d\,T L_+^{1/2}\\
        \sqrt d\,E_+^{1/2} T & E_+^{1/2}T L_+^{1/2}
    \end{pmatrix}.
$$
例如把 $x\mapsto(\sqrt d\,x,E_+^{1/2}x)$ 的像送往 $U^\top x$，由上述平方范数比较得收缩映射，在正交补上取零。另一端同理。记 $N_a(B)=(\sum_{\nu\le a}\sigma_\nu(B)^2)^{1/2}$。因 $N_a(B)$ 是 $\|B\Pi\|_{S_2}$ 对秩至多 $a$ 的正交投影的最大值，它满足三角不等式，左右乘收缩也不会增大。

左上块的 $N_a^2$ 至多 $d^2 a^{2/3}\|T\|_{S_6}^2$。右下块直接估计全部平方和，
$$
 \|E_+^{1/2}T L_+^{1/2}\|_{S_2}^2
        =\langle E_+T,T L_+\rangle_{\rm HS}
        \le\|ET\|_{S_2}\|TL\|_{S_2}\lesssim_*r .
$$
这里用了 $E_+^2=E^2,\ L_+^2=L^2$。对左下块，不论取哪个秩至多 $a$ 的投影，
$$
 \begin{aligned}
 d\|E_+^{1/2}T\Pi\|_{S_2}^2
     &=d\langle E_+T\Pi,T\Pi\rangle_{\rm HS}\\
     &\le d\|ET\|_{S_2}\, a^{1/3}\|T\|_{S_6}
       \lesssim_* \frac{\sqrt r\,a^{1/3}}m .
 \end{aligned}
$$
右上块取转置即可。合并四项，用两数的几何平均不超过算术平均得到 (5)。证毕。

**推论 4。** 再剔除少量末行后，在留下的行对上有非负数 $B_{jj'}$，使
$$
            P_{jj'}\lesssim_*r+B_{jj'},\qquad
                        \sum_{jj'} B_{jj'}^2\lesssim_*m^3/r .       \tag{6}
$$

**证明。** 令 $G=S^\top S$。对每个网格组合，合并的是对角块的迹
$$
                    \mathcal D(G)_{jj'}=\sum_K G_{(j,K),(j',K)} .
$$
由覆盖性质及完整路表中的非负项，$P_{jj'}\le m^3\sum_{\text{网格组合}}\mathcal D(G)_{jj'}$。令 $a_0=\lceil m^3r^{3/2}\rceil$，(5) 给出 $G$ 前 $a_0$ 个谱方向的迹至多 $\lesssim_* r$。记这部分为 $G_0$。按 $\mathcal D(G_0)_{jj}$ 的大小剔除例外末行，保留下的对角元至多 $\lesssim_* m^{-3}r$。$\mathcal D(G_0)$ 半正定，故留存的非对角条目也有同样的绝对值界。

对其余方向，(5) 给 $\lambda_a(G)\lesssim_* m^{-2} a^{-1/3}$。秩由中间的 $T$ 限制在 $m^{3+o(1)}$ 内。故
$$
 \|G-G_0\|_{S_2}^2\lesssim_*m^{-4}
        \sum_{a\le m^{3+o(1)}}a^{-2/3}\lesssim_*m^{-3}.
$$
每个和 $\mathcal D$ 至多包含 $O(1/r)$ 项，不同位置不重复使用条目。令 $B_{jj'}$ 为各套网格上 $m^3|\mathcal D(G-G_0)_{jj'}|$ 的和，由 Cauchy 不等式得 (6)。证毕。

<a id="s4"></a>

## 4　非对角项和精确阈值

若把末行方格缩到 $r_0\le r$，(4)、(6) 仍成立。由 H 第二节这样的有序行对只有 $\lesssim_* m^6r_0^2$ 对。对任意固定实数 $t\ge2$，按 $P$ 是否超过足够大的 $m^{o(1)}r$ 分两档。较大的一档用 (4) 控制 $t-2$ 个幂，用 (6) 控制其余两个幂。因此
$$
 \boxed{\displaystyle
       \sum_{j\ne j'} P_{jj'}^t\lesssim_* m^6 r_0^2 r^t
                                          +m^3 r^{(t-4)/2}.}         \tag{7}
$$

先令 $r_0=r$。当 $k\ge5$ 时，取 $t=k$，第二项严格小于 $m^3$ 一个固定幂。每对末行确定后，分开数 $k$ 个有相同起点、相同报告的路径对只会多计，所以非对角记录对的数量至多为 (7) 乘 $m^{3k}$。$1\le k\le4$ 已由 H 第六节给出第一项。对角项按起点串、末行和各路短表计，总数至多 $m^{3+3k+o(1)}$。这就给出定理 1 的候选数上界和严格唯一性。

**不同格宽。** 记 $b=3-2\epsilon_0,\ e=\sum_a\epsilon_a$。在所有正精度上同时剔除前述例外，记各位置的重合率为 $P^{(a)}$。零精度位置直接用短表给出的 $\lesssim_*1$，它只占常数个格号。若 $e\le b$，取 $t_a=b/\epsilon_a$。由 $\epsilon_a\le\epsilon_0\le 1/2$，有 $t_a\ge4$，且 (7) 的两项之和至多 $\lesssim_*m^3$。用 Hölder 不等式，补一个常数函数，使各指数的倒数之和为一。
$$
 \sum_{j\ne j'}\prod_a P^{(a)}_{jj'}
       \lesssim_* (m^{6-2\epsilon_0})^{1-e/b}(m^3)^{e/b}
                   =m^{6-2\epsilon_0-e}.
$$
若 $e>b$，取 $t_a=e/\epsilon_a>4$。每个正精度上 (7) 的两个指数都严格小于三。Hölder 不等式给出严格小于 $m^3$ 一个固定幂的上界。这证明定理 2 所需的非对角估计。

**回到保留表。** 记报告的总精度为 $z$。非对角记录对加上对角项，再除以保留的记录数，给出每份好记录的同报告记录数平均至多 $m^{(3-z)_++o(1)}$。Markov 不等式给出典型上界。剔除记录按 H 第四节处理，要求其比例小到乘全部短表长度的乘积后仍趋零。坏记录占至少一半的报告桶所含记录的比例趋零，其它桶最多将上界扩大两倍。若 $z>3$，非对角记录对总量已比保留规模小一个固定幂。没有非对角冲突的好桶至多有一条末行，记录数至多为各短表长度之积。每份坏记录只污染一个桶，故回到原表后的严格唯一性仍成立。

典型上界给出熵上界，因为每桶至多有 $m^{3+o(1)}$ 种末行。反向利用短表知 $H(j\mid p)\ge(3-o(1))\ln m$，而全部报告至多有 $O(m^z)$ 种。由链式法则即得所需下界。两定理证毕。


<a id="s5"></a>

## 5　两个末行坐标可采用更细的不同精度

以下放宽定理 2 的精度范围。先处理原来没有覆盖的小阶矩，再把它们与 (7) 合并。这里的两条末行仍须不同。

**定理 5。** 末行的斜率、截距分别取精度 $\alpha,\gamma\in(0,1]$，每条路的精度 $\epsilon_a\in[0,\min(\alpha,\gamma)]$ 任取。把定理 1 中的 $(k+2)\epsilon$ 全部改成
$$
                            \alpha+\gamma+\sum_a\epsilon_a .
$$
则精确熵、典型候选数及严格唯一性同时成立。任取固定的两个线性无关的线性形式代替斜率和截距，仍有同一结论。

**两种宽度。** 记 $u=m^{-\min(\alpha,\gamma)},\ v=m^{-\max(\alpha,\gamma)}$，所以 $1/m\le v\le u\le r=m^{-\epsilon}$，$\epsilon$ 为当前单路的正精度。末行的方格改成长边 $\asymp u$、短边 $\asymp v$ 的平行四边形。由 H 第二节用边长 $v$ 的方格覆盖，其中行数至多 $\lesssim_*m^3uv$。式 (4)、(6) 都只需两末行参数的距离 $\lesssim r$。于是 (7) 第一项中的 $r_0^2$ 可以改成 $uv$。

还需一个局部度数。给定 $j$ 和 $q'$，与 $j$ 同格且经过 $q'$ 的 $j'$ 至多有 $\lesssim_*mv$ 条。确实，若较细的读数是 $a s_{j'}+b b_{j'}$，代入关联等式就得到
$$
                 (a-b x_{q'})s_{j'}+b y_{q'}+O(m^{-2}).
$$
当 $b\ne0$，先在每条路上要求 $|a-b x_q|\ge m^{-o(1)}$。按 H 第四节的剔除规则，取指数趋零充分慢，丢去的记录比例仍可小于前面的任何指定次幂小量。由横坐标的局部间隔即可作此剔除。$b=0$ 无须剔除。另一端换为 $q'$ 后，就得到所需的短斜率区间。另一方面，所有这些 $q'$ 到 $j$ 的竖向距离至多 $O(u)$。

**要证明的单路不等式。** 记 $b_0=3-\alpha-\gamma\in[1,3)$，$t=b_0/\epsilon\ge1$。下面证明
$$
                        \sum_{j\ne j'}P_{jj'}^t\lesssim_*m^3 .       \tag{8}
$$
若 $t\ge4$，已由上面改动的 (7) 得到。若 $t<4$，则 $b_0<4\min(\alpha,\gamma)\le 2(3-b_0)$，所以 $b_0<2$。

### 5.1　一次平均和一个截断函数

取 H 第五节的 $w_{q'}(i)$ 和 $W(q,q')$。对保留的 $q'$，有
$$
 \sum_i w_{q'}(i)^2\lesssim_* U,\quad
 w_{q'}(i)\lesssim_* mr,\quad
 U=m^3r,\quad V=m^3r^2.
$$
仍令 $W$ 仅在 $q\ne q'$、$\|q-q'\|_\infty\le R=r m^{o(1)}$ 时可能非零，它是 $1+m^{-1}\sum_{i\sim q} w_{q'}(i)$。若 $1\le t\le3$，取 $\psi(w)=w^3$。若 $3<t<4$，取 $H_0=r^{-1/2}$，
$$
       \psi(w)=\int_0^w x\,\min(x,H_0)^{t-2}\,dx
               \asymp w^2\min(w,H_0)^{t-2}\qquad(w\ge0).
$$
两种函数都凸、递增，且 $\psi(\delta w)\le\delta^2\psi(w)$ 对 $0\le\delta\le1$ 成立。自变量放大次幂倍时函数也至多放大次幂倍。

我们有
$$
                          \sum_q\psi(W(q,q'))\lesssim_* V.            \tag{9}
$$
三次幂情形即 H 式 (5)。处理 $3<t<4$ 时，用 H 引理 2 的第一次平均，$D=mr,\ B=m$。源权在 $z$ 档，$1\le z\lesssim_*mr$，项数 $x\lesssim_*U/z^2$。目标对本档度数为 $l$。当 $l$ 有界，至多有 $Dx$ 个目标，且 $\psi(zl/B)\lesssim_*(z/B)^2$，贡献 $\lesssim_*V$。当 $l$ 超过足够大常数，目标数为 $O(x^2/l^3+x/l)$。乘 $\psi(zl/B)$ 再除以 $V$，第一项至多
$$
              \lesssim_* z^{t-4}(l/B)^{t-3}\lesssim_*1 ,
$$
第二项至多
$$
              \lesssim_*D^{-1}(l/B) H_0^{t-2}\lesssim_*1 .
$$
末步因为 $\epsilon(t-2)/2=b_0/2-\epsilon\le1-\epsilon$。小于一的源权和 $W$ 中的常数项直接用度数及目标数。由凸性合并对数多个档，只损失次幂因子。这证明 (9)。

### 5.2　从短带转移到窄带

固定 $q'$，把 $j$ 限于到 $q'$ 竖向距离 $O(u)$ 的直线。记
$$
                   Y(j,q')=\frac1{mr}\sum_{q\sim j} W(q,q').
$$
下面证明
$$
                       \sum_j\psi(Y(j,q'))\lesssim_*m^3 u .          \tag{10}
$$
将 $|x_q-x_{q'}|$ 从 $u$ 到 $R$ 二进分档，最小档并入全部 $O(u)$ 的情形。记一档的长度尺度为 $d$，某条 $j$ 在本档最多有 $\lesssim_*md$ 个邻点。反过来每个 $q$ 在这档至多与 $\lesssim_*mu/d$ 条这样的 $j$ 相邻。最小档直接用度数，其他档用 $|y_{q'}-y_q-s_j(x_{q'}-x_q)|=O(u)$，再用邻行斜率间隔。

由 Jensen 不等式、函数缩放律及两边的度数上界，本档对 (10) 的贡献至多
$$
       \lesssim_* \left(\frac d r\right)^2
           \frac{mu/d}{md}\sum_q\psi(W(q,q'))
                  \lesssim_* \frac{u}{r^2} V=m^3u .
$$
可将不足 $m^{o(1)}md$ 的列表补零后取平均。合并各档得到 (10)。这里 $d^2$ 正好消去两个方向的度数代价。

在 $j,j'$ 的末行报告相同处，令
$$
                 Z_{jj'}=\frac1m\sum_{q'\sim j'}Y(j,q').
$$
对全部 $q'$ 的 (10) 求和，再由 Jensen 不等式和本节开头的 $mv$ 度数界，
$$
                    \sum_{jj'}\psi(Z_{jj'})\lesssim_* m^6uv .       \tag{11}
$$
与 H 第六节相同，两中间点不同的路径对数除以 $m^3$ 至多 $\lesssim_*r Z_{jj'}$。当两中间点相同且 $j\ne j'$，这一比值至多 $\lesssim_*m^{-1}\le r m^{o(1)}$。再用 (4)，
$$
                  P_{jj'}/r\lesssim_* \min(1+Z_{jj'},r^{-1/2}).
$$
当 $t\le3$，用 $1+Z^3$ 控制所需的 $t$ 次幂。当 $3<t<4$，截断在 $H_0$ 的 $t$ 次幂由 $O(1+\psi(Z))$ 控制。结合 (11) 和 $\lesssim_*m^6uv$ 个行对，
$$
             \sum_{j\ne j'}P_{jj'}^t\lesssim_*m^6uv r^t=m^3 .
$$
这就证明了 (8)。

### 5.3　逐项合并

设 $e=\sum_a\epsilon_a$。当 $e\le b_0$ 时，在所有正精度上以 $t_a=b_0/\epsilon_a$ 应用 (8)，配常数函数后用 Hölder 不等式，得到
$$
               \sum_{j\ne j'}\prod_a P^{(a)}_{jj'}
                           \lesssim_*m^{6-\alpha-\gamma-e}.
$$
当 $e>b_0$ 时改用 $t_a=e/\epsilon_a$，从 (8) 和 (4) 得到
$$
 \sum_{j\ne j'} (P^{(a)}_{jj'})^{t_a}
                         \lesssim_* m^{3-(e-b_0)/2}.
$$
求积再用 Hölder，非对角项同样节省固定幂。第四节从有序对计数回到熵与唯一性的证明不变。定理 5 证毕。

<a id="s6"></a>

## 6　整张固定二部图

由笔记 2101 第四节的逐顶点证明，该篇式 (8)、(9) 现可用于所有固定简单二部图，不必再检查十六的限制。更一般地，固定 $n$ 个顶点的顺序，各顶点报告两个精度 $\epsilon_v\in(0,1]$ 的坐标，各边 $e$ 报告一个精度 $\epsilon_e\in[0,\epsilon_v]$ 的标量，其中 $v$ 是该边较晚的端点。若保留 $m^{3n-o(1)}$ 份记录，所有报告 $Y$ 满足
$$
 H(Y)\ge\left(\sum_v\min\left\{3,2\epsilon_v+
            \sum_{e\text{ 在 }v\text{ 结束}}\epsilon_e\right\}-o(1)\right)\ln m .
$$
当每个顶点所列和都至多三时，下界取等到 $o(\ln m)$。特别对每个固定 $k$ 和 $t$，可在 $K_{k,t}$ 上取相同精度 $3/(k+2)$，让前 $k$ 个顶点先出现。此处相同精度时直接用定理 1。给出这 $k$ 个标号，其余顶点在临界精度只有次幂数量的候选，精度严格超过门槛则几乎总能唯一确定。

本文从几何约束推出信息量，没有从信息量推出几何矛盾。它给出的是上端点构型需要满足的条件。它同样适用于满足假设的精确关联表，因而要排除上端点还须使用弱网特有的深度或微小弯曲条件。
