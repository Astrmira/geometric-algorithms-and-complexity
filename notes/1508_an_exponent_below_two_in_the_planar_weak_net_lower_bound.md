# 1508　一般平面凸集弱网下界的二重对数分母幂降到 1.96725

2026-12-25 UTC · 手册第 47.6 节第 2 问 · [熵判据](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) · [整数证书](1506_a_five_column_integer_witness_below_the_second_power.md#main) · [时钟](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) · [旧下界](1237_a_planar_weak_net_lower_bound_by_choosing_free_positions_on_each_line.md#main) · [上界](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="main"></a>
## 1　结论

$f_2(R)$ 是任意非空有限平面点集关于全部凸集的最坏弱 $1/R$ 网大小。$F_2(R,b_*)$ 把输入限在 $[-2^{b_*},2^{b_*}]^2$ 内的整点。刺点在两种问题中均可取任意实点。对数以二为底，置
$$
                 \beta=7869/4000=1.96725,\qquad
                 G(R)=\frac{(\log R)^4}{(\log\log R)^\beta}.
$$
**定理。** 对充分大的 $R$ 及 $b_*\ge C\log R$，$C$ 为绝对常数，有
$$
              \boxed{f_2(R)=\Omega(RG(R)),\qquad
               F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\}).}                \tag{1}
$$
样本可取无三点共线。只需有限族凸多边形，分数横截数至多 $R$。相较 1237，改进因子为
$$
        (\log\log R)^{131/4000}(\log\log\log R)^{\log_2 3-2/3}.
$$
主参数的幂仍是一，1472 的上界主幂为 $3/2$。手册第 2 问仍然开放。

下证对 1507 可用的任何 $0<\beta<2$ 都成立。1505 与 1506 给出这里的数值。新时钟没有给 $2b-t$ 预留位置。为此需要改动几何投影。

## 2　列与给定方向

令 $X=\log\log R$，用 1507 的 $S,W,B,m$ 和记录。先取整数 $h\ge2$，$q=2^p$，
$$
       q/2<h^4S\le q,\qquad X\le p\le12X .
$$
每条记录配 $\ell,i,j,k\in\{0,\ldots,h-1\}$，共 $h^4 S$ 个给定方向。用 [1234 的直积](1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#main)，取 $C_0h$ 个普通坐标、每记录一个时钟、最后一个整数坐标。普通坐标和时钟分别在 $\mathcal W$ 和 $\{-U_r\}$ 上放独立四进制零一位，最后一坐标取整数 $0\le y<2\cdot4^B$。样本量为
$$
                       \log N=C_0h W+mS+2B+1.                       \tag{2}
$$
各方向只动本记录时钟（速度一）和少于一百个普通坐标。具体速度如下。$C_0$ 是固定的大整数，可用静止坐标补足。

取 $H=2^{C_1B}$，$C_1$ 为充分大的绝对整数。将记录按 $F$ 递增从零起编号，写成基数 $w=\lceil S^{1/16}\rceil$ 的十六位数 $d_0,\ldots,d_{15}$，高位在前。置
$$
 \begin{gathered}
  \theta=\sum_{r=0}^{15}4^{-2rw-d_r},\qquad
  L_*=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\\
  A_v=L_*4^a+H^{-1}4^{2t-a}\theta,\quad T_v=4^t,\\
  B_v=4^bH^{-16h^2(j+2)},\quad C_v=4^cH^{-16h(i+1)},\quad
  Z_v=4^zH^{-16h^3(k+1)},\\
                       A'_v=A_v^2/T_v,\qquad C'_v=C_v^2/T_v .
 \end{gathered}                                                       \tag{3}
$$
这些量都是公用线性形式在给定速度上的值。$L_*$ 的四项各占一组，按 $H$ 指数选一个坐标，速度 $4^a$。$L_*^2$ 的十六个有序项各用一组，按指数和选位，速度 $4^{2a-t}$。展开
$$
              A'_v=L_*^2 4^{2a-t}+2H^{-1}L_*4^t\theta
                          +H^{-2}4^{3t-2a}\theta^2 .
$$
中项用 $4\cdot16$ 组，速度 $4^{t-2rw-d_r}$。末项及 $A_v$ 的校正项只依赖记录，写进时钟系数。$T_v,B_v,C_v,Z_v,C'_v$ 各用一组，按相应粗指标选位。每组 $O(h)$ 个坐标，活动的普通坐标共 $89$ 个。时钟和前四组区别所有给定方向，均不平行。所需的平移恰由 1507 式 (2) 保证。

由 1234，每个给定方向有若干条列，覆盖至少 $3N/8$ 个标号。每列的 $q$ 个点为 $P_0+\tau v'$，其中 $v'$ 又带最后的整数速度。同一给定方向的各列实直线两两不交，哪怕最后的速度不同。列内时刻在 $[0,1/3]$ 内，间距至少 $4^{-B}$，满足 1507 式 (3)。这些结论允许不同列取不同的时刻。

## 3　只保留一个平方项

记对应的线性形式为 $A,T,\mathsf B,\mathsf C,Z,A',C'$，在最后一轴的系数均为零。取
$$
 \begin{aligned}
    S_0&=A+\mathsf B+\mathsf C,& W_0&=A'-C',\\
    Q_1&=-TZ,& Q_2&=-(A-\mathsf B-\mathsf C)Z.
 \end{aligned}
$$
与 [双平方项构造](1236_marking_a_pencil_after_a_line_dependent_change_of_speed.md#main) 的差别在于
$$
        S_0(v')Q_2(v')-W_0(v')Q_1(v')=(2B_v C_v+B_v^2)Z_v .
$$
这里 $h^2(j+2)-h(i+1)\ge h^2$。故 $B_v/C_v=o(1)$ 一致成立，多出的一项同号且可控。

将线性部分一般小扰动为 $(S_1,W_1)$，令 $\Phi=(S_1,W_1)+\rho(Q_1,Q_2)$，$\rho>0$ 充分小。记
$$
 \begin{gathered}
  e=i+hj+h^2k,\quad
  \omega=16h(1+2h+h^2+e)+4h+\ell,\quad
  J=a-t,\quad \mu=L_*4^J,\\
   s=D\Phi_1(P)v',\quad \lambda=D\Phi_2(P)v'/s,\quad
   E_v=Q_2(v')-\lambda Q_1(v') .
 \end{gathered}
$$
在整个源样本凸包上一致有
$$
 \begin{gathered}
       s>0,\qquad \tfrac12H^{-\omega}4^F<E_v<4H^{-\omega}4^F,\\
       \big|\lambda-\mu-H^{-1}4^{-J}\theta\big|<H^{-2}.
 \end{gathered}                                                       \tag{4}
$$
确实，扰动前横速为 $(1+o(1))H^{4h+\ell}4^a$，而斜率与 $A_v/T_v$ 相差至多 $(B_v+C_v)/T_v$。行列式给出高度界。所有细指数为 $O(B)$，故可留出严格余量再扰动。

## 4　同一刺点对应的原线

要求线性投影把样本横坐标分开，保持异向直线不平行、同向异线不重合，且不会将不共点的三条两两不平行原线投到一点相交。最后一项的理由如下。若在某投影开集上总是共点，对投影矩阵的任意增量 $D$ 求导，交点微分 $y'$ 满足 $n_i^\top y'=n_i^\top DP_i$，其中 $n_i$ 是当前三条像线的法向，$P_i$ 是各自原像。用三个法向的线性关系消去左端，三个系数均非零。逐列变动 $D$ 表明三个 $P_i$ 每一坐标都相等，矛盾。故只需避开有限个非零多项式的零集。

弯曲时保留线性像中全部原本为空的两列及三列整凸包交。若一个实刺点只属于一两列整凸包，标记这些列的全部项。否则任意三条所涉原线通过一点，该点在三条原线段内。固定两条可知所有列共用同一个 $P$。同给定方向的不同实线不交，故至多有 $h^4S\le q$ 列。

写刺点为 $\Phi(P)+\rho(U,V)$。在一条所涉列上写 $P=P_0+\tau_0 v'$。对刺点的任意列内凸组合表示，作精确二次展开并消去切向项，有
$$
                 R_v=\frac{V-\lambda U}{E_v}
                     =\sum_\tau \gamma_\tau(\tau-\tau_0)^2\in[0,1].
$$
标记 $|\tau-\tau_0|\le\sqrt{R_v}$ 的所有项即可碰到每种表示。取两条斜率不同的所涉参考列，仿射外推得
$$
  R_v\le 2\frac{\max(|\lambda-\lambda_1|,|\lambda-\lambda_2|)}
                    {|\lambda_1-\lambda_2|}\frac{\max(E_1,E_2)}{E_v}.  \tag{5}
$$

## 5　每个刺点只需标记 $O(q)$ 项

先留出现的最大两个不同 $e$ 值，各取一参考。若有更小的值，其高度比 $\max(E_1,E_2)/E_v\le H^{-15h}$，两参考斜率差大于 $H^{-1}$，所有斜率在 $(0,H^{5h})$ 内。斜率分离是因为 $\ell,J$ 不同时主幂分离，相同时 $L_*$ 的三个低幂区别不同的 $e$，乘 $4^J$ 后仍支配校正项。在每个保留 $e$ 值内再留最大的两个不同 $\ell$，此时高度比至多 $H^{-1/2}$，参考斜率至少相差四倍且大于被删列的斜率。若不足两个则全留。由 (5) 被删列均有 $R_v<4^{-2B}/4$，故每列至多标一项。至多余下四个固定粗指标组。

若一批列有互异非负整数编号 $r=O(B)$ 且 $R_v\le C_2 4^{-r}$，则至多标记 $O(q)$ 项，由 1507 式 (3) 对各半径求和即得。$U=V=0$ 时每列至多标一项。否则每个保留组分为三类。

* $|V|\ge4\mu|U|$ 时，取该类最小 $F_0$，由 (4) 得 $R_v\le 32\cdot4^{F_0-F}$。
* $\mu|U|\ge4|V|$ 时，取该类最小 $I_0$，由 $\lambda\in(\mu/2,2\mu)$ 及 (4) 得 $R_v\le 96\cdot4^{I_0-I}$。
* 余下 $\mu$ 在十六倍内，$J$ 只有常数种。固定 $J$，按十六位编号从高到低分组。在同一前缀下保留下一位最小的两个非空子组，各取一条参考，少于两个则全留。对其余子组，(5) 的斜率商至多八，因为首个不同位的贡献相差至少四倍，尾项和 $H^{-2}$ 误差可忽略。故用 $r=F-F_2$，其中 $F_2$ 是第二参考的码。对两个保留子组继续，深度十六，每步最多两支，叶上至多一条。

两码的单射遂给出总数 $O(q)$。每列每个半数子集的像凸包都是一个测试，因而任何横截集在每列标记的并都超过 $q/2$。列数至少 $h^4S\cdot 3N/(8q)=\Omega(N)$，故普通横截数为 $\Omega(N)$。给每点权 $2/q$，分数横截数至多 $2N/q$。

## 6　参数和位数

对 $\lfloor X/2\rfloor\le n\le\lceil2X\rceil$ 取 $h=2^n$，$p=4n+\lceil\log S\rceil$，$R_n=2N/q$。由 (2) 及 $S,W,B=X^{O(1)}$，一致有 $\log R_n\sim C_0 h W$ 及 $\log N=o(q)$。相邻对数比趋于二，故可夹住 $R_n\le R<R_{n+1}$，有
$$
                 q\asymp (\log R)^4 S/W^4\asymp G(R).
$$

(3) 中 $\log H=O(B)$，最大粗幂为 $O(h^4)$，且 $h^4B=O(q)$。原始系数及速度可用 $O(q)$ 位和公用二进分母表示。(4) 的余量至少 $2^{-O(q)}$，故线性扰动可用 $O(q)$ 位的二进网格避开 $(Nq)^{O(1)}$ 个常次多项式的零集。由 [空交余量](284_coordinate_cost_of_the_planar_lower_bound.md#separation)，可用 $O(q)$ 位的 $\rho$ 保持所需空交。再对有限像点施加 $(x,y)\mapsto(x,y+\delta x^2)$，以同一余量保留所有测试族原有空交。逐三点的共线式对 $\delta$ 的系数是非零 Vandermonde 行列式，故用 $O(q)$ 位避开全部禁值即可。新横截集的每个点可换成它所命中各测试在旧坐标中的公共点，所以下界保留。统一放大得一般位置整点。

最后放 $\lfloor R/R_n\rfloor$ 个分离平移副本，得 $Rq/4\le N'\le Rq/2$，测试重性和分数界均满足要求，普通横截数相加。各平移在分离窗口中避开 $O((Rq)^3)$ 条共线禁线，另用 $O(\log(Rq))$ 位足够。若全增益需至多 $c_1G(R)$ 位而 $b_*<2c_1G(R)$，改在 $G(R')=b_* /(2c_1)$ 处先构造，再作 $\lfloor R/R'\rfloor$ 个分离副本。增大 $C$ 后额外位数至多 $b_*/2$，从而得 (1)。

<a id="aux"></a>
## 7　两处沿用的引理

**逐线选位（1234）。** 固定给定方向。在第 $j$ 个候选位置，取本记录的时钟位和每个活动普通坐标中位于 $e-U_j$ 的位为一组。各组不重叠。若全组位相等，称该位置自由。两点在同一条底层实线上时，其时钟差的四进制带符号展开唯一，因为两种展开之差的首个非零项严格支配尾和。乘 $4^e$ 只移动位置。故非零变化只能是一个自由组整体翻转，其他位置不变。反过来任意这样的翻转组合都在这条线上。自由组由整条线决定。

取均匀直积点时，各组独立自由，概率至少 $\pi=2^{-100}$。任一指定前缀长度 $j$ 内自由数不足 $\pi j/2$ 的概率由方差界至多 $4/(\pi j)$。由 1507 的前缀选择，同时通过的直线覆盖至少四分之三的底层点。每条取最早 $p$ 个自由位，末位位置为 $U_j$。对余下自由位的每个固定取法，从所选位全零起步，最后一轴初值取 $0\le y_0<4^B$ 的任意整数，沿线最后速度为 $4^{U_j}$。所选位产生的增量为 $[0,4^B)$ 内的整数，每个入选底层点出现在一半的最终高度。若同给定方向的两条提升实线相交，它们投回同一底线，选位相同。起点时钟差只来自尾位，乘最后速度后绝对值至多 $1/3$，又由相交必是整数。因此尾位和初始高度全相同，实线相同。时刻间距由四进整数格给出。

**保持空交（284）。** 对平面有理点，设各坐标分子和正分母的位数至多 $D$。每点移动至多 $2^{-C(D+1)}$ 时，原来为空的任意子集凸包族的交仍空，$C$ 可统一选取。由 Helly 定理只看至多三个凸包。若扰动后相交，用 Carathéodory 定理在每个凸包中取至多三个点表示交点。回到原坐标，最小化同一平面点到这些小凸包的最大无穷范数距离。用各组凸组合系数写成固定规模的线性规划，公共点可截到原坐标盒，误差上界可取盒的直径。原交为空所以最优值正，由顶点处的行列式公式至少为 $2^{-O(D+1)}$。这与扰动后有公共点矛盾，且下界与凸包族的大小无关。

<a id="english"></a>
# A smaller iterated logarithm in the lower bound for planar weak nets

## 1. Result

Let $f_2(R)$ denote the worst minimum size of a weak $1/R$-net for all convex sets on a nonempty finite planar sample. Write $F_2(R,b_*)$ for the restriction to integer samples in $[-2^{b_*},2^{b_*}]^2$. Stabbing points are arbitrary real points throughout. With binary logarithms put
$$
                 \beta=7869/4000=1.96725,\qquad
                 G(R)=\frac{(\log R)^4}{(\log\log R)^\beta}.
$$
**Theorem.** For sufficiently large $R$ and $b_*\ge C\log R$ with an absolute constant $C$,
$$
              \boxed{ f_2(R)=\Omega(RG(R)),\qquad
               F_2(R,b_*)=\Omega(R\min\{b_*,G(R)\}). }                \tag{1}
$$
The samples can be taken in general position. Finite families of convex polygons suffice, with fractional transversal number at most $R$. The improvement over Note 1237 is a factor
$$
        (\log\log R)^{131/4000}(\log\log\log R)^{\log_2 3-2/3}.
$$
The main power of $R$ is still one, versus $3/2$ in the upper bound of Note 1472. Problem 2 of Handbook Section 47.6 remains open.

The proof works for every $0<\beta<2$ admitted by Note 1507. Notes 1505 and 1506 supply the value used here. The new clock omits the position $2b-t$, so the geometric map needs to change.

## 2. Rows and prescribed directions

Take $X=\log\log R$ and the integers $S,W,B,m$ and records of Note 1507. Let $h\ge2$ be an integer and $q=2^p$ with
$$
                     q/2<h^4S\le q,\qquad X\le p\le12X.
$$
Combine each record with $\ell,i,j,k\in\{0,\ldots,h-1\}$ for $h^4 S$ prescribed directions. Use the product of Note 1234 with $C_0h$ ordinary coordinates, a clock for each record, and an extra integer coordinate. Place independent binary digits at powers of four indexed by $\mathcal W$ in the ordinary coordinates and by $\{-U_r\}$ in each clock. The final integer ranges over $[0,2\cdot4^B)$. The sample size is given by
$$
                        \log N=C_0h W+mS+2B+1.                       \tag{2}
$$
Use a sufficiently large fixed $C_0$, with unused coordinates stationary.

Take $H=2^{C_1B}$ for a sufficiently large absolute integer $C_1$. Number the records from zero in increasing order of $F$, and use sixteen base-$w$ digits $d_0,\ldots,d_{15}$, most significant first, where $w=\lceil S^{1/16}\rceil$. Put
$$
 \begin{gathered}
  \theta=\sum_{r=0}^{15}4^{-2rw-d_r},\qquad
  L_*=H^{4h+\ell}+H^i+H^{h+j}+H^{2h+k},\\
  A_v=L_*4^a+H^{-1}4^{2t-a}\theta,\quad T_v=4^t,\\
  B_v=4^bH^{-16h^2(j+2)},\quad C_v=4^cH^{-16h(i+1)},\quad
  Z_v=4^zH^{-16h^3(k+1)},\\
                       A'_v=A_v^2/T_v,\qquad C'_v=C_v^2/T_v .
 \end{gathered}                                                       \tag{3}
$$
All are values of common linear forms on the prescribed velocities. Each direction moves its own clock with speed one. For the four terms of $L_*$ use four groups, choosing a coordinate by the power of $H$ and moving it with speed $4^a$. For the sixteen ordered terms of $L_*^2$ choose by the sum of powers with speed $4^{2a-t}$. Indeed,
$$
              A'_v=L_*^2 4^{2a-t}+2H^{-1}L_*4^t\theta
                             +H^{-2}4^{3t-2a}\theta^2 .
$$
The middle term uses $4\cdot16$ groups with speeds $4^{t-2rw-d_r}$. The last term and the correction in $A_v$ depend only on the record and use its clock coefficients. The five remaining forms $T_v,B_v,C_v,Z_v,C'_v$ use one group each, selected by the corresponding coarse index. Every group uses $O(h)$ coordinates and exactly $89$ ordinary coordinates move. The clock and the first four groups distinguish all prescribed directions up to parallelism. The positions needed are covered by (2) of Note 1507.

By Note 1234 each prescribed direction supplies rows covering at least $3N/8$ labels. Each row consists of $q$ points $P_0+\tau v'$ where $v'$ includes the final integer speed. The full real lines of different rows of the same prescribed direction are disjoint even if the final speeds differ. Within a row the times are in $[0,1/3]$, separated by at least $4^{-B}$, with the uniform concentration bound (3) of Note 1507.

## 3. Omitting one square

Name the linear forms $A,T,\mathsf B,\mathsf C,Z,A',C'$ and set their coefficients on the final axis to zero. Use
$$
 \begin{aligned}
    S_0&=A+\mathsf B+\mathsf C,& W_0&=A'-C',\\
    Q_1&=-TZ,& Q_2&=-(A-\mathsf B-\mathsf C)Z .
 \end{aligned}
$$
The change from the projection of Note 1236 gives the identity
$$
        S_0(v')Q_2(v')-W_0(v')Q_1(v')=(2B_v C_v+B_v^2)Z_v .
$$
Since $h^2(j+2)-h(i+1)\ge h^2$, we have $B_v/C_v=o(1)$ uniformly. The extra term has the correct sign and is negligible.

Perturb the linear part generically by a sufficiently small amount to $(S_1,W_1)$ and take $\Phi=(S_1,W_1)+\rho(Q_1,Q_2)$ with $\rho>0$ small. Define
$$
 \begin{gathered}
  e=i+hj+h^2k,\quad
  \omega=16h(1+2h+h^2+e)+4h+\ell,\quad J=a-t,\quad \mu=L_*4^J,\\
   s=D\Phi_1(P)v',\qquad \lambda=D\Phi_2(P)v'/s,\qquad
   E_v=Q_2(v')-\lambda Q_1(v').
 \end{gathered}
$$
Uniformly on the convex hull of the source sample,
$$
 \begin{gathered}
       s>0,\qquad \tfrac12H^{-\omega}4^F<E_v<4H^{-\omega}4^F,\\
       |\lambda-\mu-H^{-1}4^{-J}\theta|<H^{-2}.
 \end{gathered}                                                       \tag{4}
$$
Before perturbation the horizontal speed is $(1+o(1))H^{4h+\ell}4^a$ and the slope differs from $A_v/T_v$ by at most $(B_v+C_v)/T_v$. The determinant gives the height bound. All fine exponents are $O(B)$, leaving strict margins.

## 4. The original lines associated to one stabbing point

Choose the linear projection to give distinct sample abscissae, keep nonparallel lines nonparallel and parallel distinct lines distinct, and avoid concurrence for any three pairwise nonparallel lines without a common point. For the last assertion, if concurrence persisted on an open set of projections, differentiate in any matrix direction $D$. The intersection derivative $y'$ would satisfy $n_i^\top y'=n_i^\top DP_i$, where $n_i$ are the current image normals and $P_i$ the preimages on the lines. Eliminate the left sides using the relation between the three normals, all three coefficients being nonzero. Varying $D$ one column at a time forces equality of all coordinates of the $P_i$, a contradiction. Thus only finitely many nonzero polynomial conditions need be avoided.

In bending the rows preserve all empty intersections of pairs and triples of full row hulls in the linear image. If a stabbing point lies in just one or two full hulls, mark them completely. Otherwise any three original lines involved are concurrent, with the common point on all three original segments. Fixing two lines gives a single common point $P$ for all involved rows. Disjointness within a prescribed direction bounds their number by $h^4S\le q$.

Write the stabbing point as $\Phi(P)+\rho(U,V)$. In any involved row let $P=P_0+\tau_0 v'$. For any convex representation of the stabbing point within that row, exact quadratic expansion and elimination of the tangent term give
$$
              R_v=\frac{V-\lambda U}{E_v}
                   =\sum_\tau\gamma_\tau(\tau-\tau_0)^2\in[0,1].
$$
Thus marking all $|\tau-\tau_0|\le\sqrt{R_v}$ meets every such representation. Using two involved reference rows of distinct slopes, affine extrapolation gives
$$
  R_v\le 2\frac{\max(|\lambda-\lambda_1|,|\lambda-\lambda_2|)}
                   {|\lambda_1-\lambda_2|}\frac{\max(E_1,E_2)}{E_v}. \tag{5}
$$

## 5. Bounding the number of marks by a constant times the row length

Keep the largest two distinct values of $e$ present, choosing one reference per value. For smaller values the height ratio in (5) is at most $H^{-15h}$. The reference slopes differ by more than $H^{-1}$ and all slopes are in $(0,H^{5h})$. Indeed, different $\ell,J$ separate the main powers. For equal $\ell,J$ the three lower powers of $L_*$ distinguish different $e$ and dominate the correction even after multiplication by $4^J$. Within each retained $e$ similarly keep the largest two distinct $\ell$. Now the height ratio is at most $H^{-1/2}$ and the larger reference slope exceeds the smaller by a factor of at least four, both above the discarded slopes. Keep all values when there are fewer than two. Equation (5) gives $R_v<4^{-2B}/4$ for every discarded row, allowing at most one mark each. At most four groups with fixed coarse indices remain.

A collection with distinct nonnegative integer indices $r=O(B)$ and $R_v\le C_2 4^{-r}$ costs $O(q)$ marks by summing (3) of Note 1507 with a fixed shift in precision. If $U=V=0$ each row costs at most one mark. Otherwise divide each retained group into three classes.

* For $|V|\ge4\mu|U|$, use the minimum $F_0$ in the class. Equation (4) gives $R_v\le32\cdot4^{F_0-F}$.
* For $\mu|U|\ge4|V|$, use the minimum $I_0$. Since $\mu/2<\lambda<2\mu$, (4) gives $R_v\le96\cdot4^{I_0-I}$.
* Otherwise the $\mu$ values are within a factor of sixteen, giving constantly many $J$. Fix $J$. Within a common prefix of the sixteen digits keep the smallest two occupied next digits, taking one reference from each. If there are fewer, keep all. For the remaining digits the slope quotient in (5) is at most eight since the first differing contributions are separated by a factor of at least four and the tails and $H^{-2}$ errors are negligible. Use $r=F-F_2$, with $F_2$ the code of the second reference. Recurse on the retained groups. There are at most two branches per step for sixteen steps, with at most one row per leaf.

Injectivity of the two codes gives the total bound $O(q)$. Take as tests all image hulls of half the entries of each row. The union of the marks of a transversal must cover more than half of each row. There are at least $h^4S\cdot3N/(8q)=\Omega(N)$ rows, proving a lower bound $\Omega(N)$ on the transversal number. Mass $2/q$ at each sample point gives fractional cost at most $2N/q$.

## 6. Parameters and precision

For $\lfloor X/2\rfloor\le n\le\lceil2X\rceil$ put $h=2^n$, $p=4n+\lceil\log S\rceil$ and $R_n=2N/q$. By (2) and $S,W,B=X^{O(1)}$ we have $\log R_n\sim C_0hW$ and $\log N=o(q)$ uniformly. The ratio of consecutive logarithms tends to two. Choose $R_n\le R<R_{n+1}$, obtaining
$$
                      q\asymp(\log R)^4 S/W^4\asymp G(R).
$$

We have $\log H=O(B)$, largest coarse power $O(h^4)$ and $h^4B=O(q)$. Original coefficients and speeds have $O(q)$ bits with a common dyadic denominator. The margins in (4) are at least $2^{-O(q)}$, so an $O(q)$-bit dyadic grid suffices to avoid the $(Nq)^{O(1)}$ bounded-degree polynomial conditions on the linear perturbation. The separation estimate of Note 284 permits an $O(q)$-bit choice of $\rho$ preserving the required empty intersections. On the finite image apply $(x,y)\mapsto(x,y+\delta x^2)$, using the same estimate to preserve all empty intersections among tests. The collinearity condition for each triple has a nonzero Vandermonde coefficient of $\delta$. Avoid all forbidden values using $O(q)$ bits. Each new stabbing point can be replaced by a common old point of all tests it hits, preserving the lower bound. Clear denominators to obtain general-position integer coordinates.

Finally use $\lfloor R/R_n\rfloor$ separated translated copies, giving $Rq/4\le N'\le Rq/2$. The tests have the required weight and fractional cost, and the transversal numbers add. Choose translations in separated windows avoiding $O((Rq)^3)$ forbidden lines at each step, using $O(\log(Rq))$ extra bits. If the full construction costs at most $c_1G(R)$ bits and $b_*<2c_1G(R)$, first construct at $G(R')=b_* /(2c_1)$, then take $\lfloor R/R'\rfloor$ separated copies. Enlarging $C$ ensures that the extra cost is at most $b_*/2$. This proves (1).

## 7. Two supporting lemmas

**Selection along a line (Note 1234).** Fix the prescribed direction. At candidate $j$ group the clock bit with the bit at $e-U_j$ in every moving ordinary coordinate. The groups are disjoint. A position is free when all bits in its group agree. For two points on a base line, the clock difference has a unique signed base-four expansion with digits in $\{-1,0,1\}$, since the leading nonzero term in the difference of two expansions dominates the tail. Multiplication by $4^e$ only translates positions. Thus changes are precisely arbitrary whole-group flips on free groups. The free positions are intrinsic to the entire line.

At a uniform product point the groups are independently free with probability at least $\pi=2^{-100}$. A designated prefix of length $j$ contains fewer than $\pi j/2$ free positions with probability at most $4/(\pi j)$ by the variance bound. The prefixes in Note 1507 therefore admit lines covering at least three quarters of the base points. Use the first $p$ free positions, the last at $U_j$. For each fixed setting of the remaining free digits start the selected digits at zero. Use every integer initial height $0\le y_0<4^B$ and final speed $4^{U_j}$. The selected bits give an integer height increment in $[0,4^B)$, so each eligible base point occurs at half the heights.

If two lifted real lines of the same prescribed direction meet, they project to the same base line and use the same selected positions. The initial clock difference comes only from later bits. Multiplied by the final speed it has absolute value at most $1/3$ and is an integer by intersection. Hence the suffix and initial height agree, giving the same real line. Time spacing follows from the base-four grid.

**Preserving empty intersections (Note 284).** For planar rational points whose coordinate numerators and positive denominators have at most $D$ bits, moving each point by at most $2^{-C(D+1)}$ preserves every empty intersection of hulls of subsets, for an absolute $C$. By Helly's theorem it suffices to consider at most three hulls. If they meet after perturbation, use Carathéodory's theorem to represent the common point by at most three points per hull. In the original coordinates minimize the largest sup-norm distance from a common point to these small hulls. Convex coefficients for each group give a linear program of bounded size. Clip the common point to the input box and bound the error above by the box diameter. Its optimum is positive by emptiness and at least $2^{-O(D+1)}$ by the determinant formula at a vertex. This contradicts intersection after perturbation and holds uniformly over all choices.
