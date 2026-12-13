# 38ka　固定实解析弧的线性强网与无限阶接触的必要性

## 1　结论与适用范围

设 \(\gamma(t)=(x(t),y(t))\)，\(t\in I=[a,b]\)，其中 \(a\le b\)。固定参数弧后，允许从它的像中任选非空有限输入 \(P\)，不要求参数分布均匀。称某查询族在弧上有**线性强网**，若存在 \(B\) 使对每个 \(\varepsilon>0\)、每个这样的 \(P\)，都可取 \(N\subseteq P\)，\(|N|\le B/\varepsilon\)，同时命中全部含至少 \(\varepsilon|P|\) 个点的开、闭查询。

对轴平行椭圆 \(E\)，用 \(c,d\) 表示中心坐标，\(r,s>0\) 表示水平和竖直半轴。定义
\[
       f_E(t)=\frac{(x(t)-c)^2}{r^2}
                  +\frac{(y(t)-d)^2}{s^2}-1 .
\]

**定理 1。** 若 \(x,y\) 在 \(I\) 的每一点附近都实解析，则**全部轴平行椭圆**在弧上都有线性强网。常数可依赖这条固定弧。没有轴比限制，也无需曲率非零或参数化单射。见 [CarrierEllipse](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierEllipse.lean) 的 `Carrier.analytic_linear`。

**定理 2。** 设 \(x,y:\mathbb R\to\mathbb R\) 为 \(C^\infty\) 函数，且在 \(I\) 上
\[
                        x'y''-y'x''\ne0.                         \tag{1}
\]
固定 \(0<l\le h<\infty\)。若轴比在 \([l,h]\) 的椭圆在弧上没有统一线性界，则存在一枚**真实的**轴平行椭圆 \(E\)，其轴比在 \([l,h]\) 内，并且存在 \(t_*\in I\) 使
\[
                        f_E^{(j)}(t_*)=0\qquad(j=0,1,2,\ldots).   \tag{2}
\]
因此，若每一枚桶内椭圆在弧上各处的接触阶数均有限，便有线性强网。无需事先给出统一接触阶上界。见 [CarrierContact](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierContact.lean) 的 `Carrier.contact` 和 `Carrier.no_contact_linear`。端点处的导数按给定的光滑延拓计算，椭圆轴比也可能恰为桶端点。

(2) 是必要条件。把弧本身取为椭圆的一段就有 (2)，但定理 1 仍然给出线性界。[38jz](38jz_one_smooth_arc_for_all_thresholds.md) 则给出另一种有 (2) 的弧，在每个正长度初始段上都达到完整 2b 的超线性最坏阶。正曲率和各阶光滑性本身不能替代实解析性。

## 2　紧参数族的统一零点界

**引理 3。** 设 \(K\) 为紧度量空间，函数族 \(g_w:\mathbb R\to\mathbb R\) 满足各阶导数 \((w,t)\mapsto g_w^{(j)}(t)\) 在 \(K\times I\) 上连续，含 \(j=0\)。若每个 \((w,t)\) 处至少有一阶导数非零，则有统一常数 \(D\) 使每个 \(g_w\) 在 \(I\) 上的互异零点数至多 \(D\)。

**证明。** 对每个参数点对选一阶 \(j\)，使该阶导数在它的一个相对开球内处处非零。开球按积空间最大距离取，故固定 \(w\) 后，球与竖直纤维的交在 \(I\) 上是区间或空集。取有限子覆盖，记各个球对应的阶数为 \(j_1,\dots,j_m\)。由 Rolle 定理，某个区间内第 \(j_i\) 阶导数无零点，则原函数在其中至多有 \(j_i\) 个互异零点。具体地，任意两个相邻零点的开间隔内都有一个导数零点，这些开间隔互不相交，逐次递推即可。阶数为零时区间中没有零点。于是 \(D=\sum_i j_i\) 可用，零点落在多个球中也无妨。

[CarrierRolle](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierRolle.lean) 的 `few_of_counts` 先从对任意有限零点子集的计数界推出有限性，再做 `rolle_step`。不能在尚未知道零点集有限时直接使用有限集基数。积空间覆盖与固定参数后的区间性质见 [CarrierCompact](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierCompact.lean) 的 `compact_bound`。

## 3　解析函数的有限维线性组合

对有限个在 \(I\) 上实解析的函数 \(g_i\)，考虑所有
\[
                       g_w=\sum_i w_i g_i .
\]
对任意 \(w\)，各阶导数按同样系数线性组合，因此在参数和自变量上联合连续。令 \(U\) 是使 \(g_w\) 在 \(I\) 上恒零的系数子空间。选补空间 \(V\) 使系数空间为 \(U\oplus V\)，令 \(K\) 是 \(V\) 的单位球面。它是紧集，允许为空。

若 \(w\in K\)，则在任何 \(t\in I\) 不可能所有阶导数均为零。否则由实解析性先在 \(t\) 附近恒零，再由区间连通性在 \(I\) 上恒零，与 \(U\cap V=\{0\}\) 矛盾。引理 3 给出统一零点数上界。若一般的 \(w\notin U\)，写作 \(u+v\)，其中 \(v\in V\setminus\{0\}\)，则其在 \(I\) 上的零点集等于 \(g_{v/\|v\|}\) 的零点集。结论适用所有不恒零的组合。

这个论证对一般光滑族也成立，只需假设在 \(I\) 上有一点无穷阶消失的组合必在 \(I\) 上恒零。形式化在 [CarrierFamily](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierFamily.lean) 和 [CarrierZeros](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierZeros.lean)。见 `bound_forms`、`analytic_bound`。

取五个函数 \(x^2,y^2,x,y,1\)。每个 \(f_E\) 都是它们的线性组合，故只要在某处严格为负，就有统一的 \(D\) 个零点上界。弧若恰好在某枚椭圆上，对应组合在 \(I\) 上恒零，这一列在下一节会另行处理。

## 4　零点数给出同一张原始强网

本节适用于全部椭圆，也适用于给定闭轴比区间内的子族。假设 \(f_E\) 连续，且只要它在 \(I\) 上某处严格为负，就有至多 \(D\) 个互异零点。令 \(n=|P|,\ k=\lceil\varepsilon n\rceil\ge1\)。为每个 \(p\in P\) 任选一个原像 \(t_p\in I\)，按 \(t_p\) 递增排序。记
\[
                 b_0=\left\lceil k/(D+1)\right\rceil .
\]
从第 \(b_0\) 个点开始，每隔 \(b_0\) 个取一个。大小不超过 \(n/b_0\le(D+1)/\varepsilon\)。任何含至少 \(b_0\) 个连续点的位置区间都被命中。形式化采用 [OrderGrid](../lean/analysis/EpsNetsAnalysis/TwoB/OrderGrid.lean) 中的 `grid`，直接以整数条件 \((D+1)|T|\ge k\) 选择第一段累积够重的末点。

对给定开或闭椭圆在 \(P\) 上的迹，先同比例缩放两半轴使所有成员严格在内，非成员严格在外。这可通过在成员和非成员的归一化半径平方之间选正门槛完成，空侧可加哑值 0 或 2。轴比不变。在原迹非空时，新函数严格为负的点存在。即使原曲线整段落在原椭圆边界上，这一步也适用。

给每个成员点标记不大于 \(t_p\) 的零点个数。标记只有 \(D+1\) 种值。一条重迹中某标记至少出现 \(b_0\) 次。取该标记的首、末成员点，它们之间没有任何零点，故中间的点也都满足严格负号。否则介值定理给出一个新零点，使末点的标记严格增加。所选网必命中该迹。排序和取网与列无关，故一张网同时适用两种边界。

对应 [CarrierGrid](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierGrid.lean) 的 `same_gap`、`grid_hits`、`small_grid` 和 [CarrierNet](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierNet.lean) 的 `cuts_linear`。结合 §3 即得定理 1。

## 5　极限二次式必须是一枚真实椭圆

现在证明定理 2。把每个查询写成
\[
                G_w(t)=A x(t)^2+B y(t)^2+C x(t)+D y(t)+H
\]
的负号判定，其中 \(w=(A,B,C,D,H)\)。本节 \(D\) 表示线性系数。对椭圆可取
\[
          w=(r^{-2},s^{-2},-2c/r^2,-2d/s^2,c^2/r^2+d^2/s^2-1).
\]
将系数向量除以它的范数。所得向量在紧集
\[
 K=\{w:\|w\|=1,\ A,B\ge0,\ l^2 A\le B\le h^2 A\}
\]
内。该集合也容许实际椭圆以外的方程。若 \(K\times I\) 上处处有一阶非零导数，引理 3 和 §4 就能给出线性界。取这一蕴含的逆否命题，得到 \(w\in K,\ t_*\in I\)，使 \(G_w\) 的所有阶导数在 \(t_*\) 均为零。见 [CarrierCone](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierCone.lean) 的 `cone_obstruction`。

**排除仿射极限。** 若 \(A=0\)，则 \(B=0\)。一、二阶导数均为零给出
\[
            Cx'+Dy'=0,\qquad Cx''+Dy''=0 .
\]
由 (1) 有 \(C=D=0\)。再由函数值为零得 \(H=0\)，违反归一化。故 \(A>0\)，再由 \(l>0\) 得 \(B>0\)。

**排除退化为单点。** 写 \(m=-C/(2A), n=-D/(2B)\)，令 \(R=A m^2+B n^2-H\)，则
\[
           G_w(t)=A(x(t)-m)^2+B(y(t)-n)^2-R .
\]
由 \(G_w(t_*)=0\) 有 \(R\ge0\)。若 \(R=0\)，接触点正是中心，二阶导数等于 \(2(A(x')^2+B(y')^2)>0\)，因为 (1) 保证速度非零。矛盾。计算见 [CarrierGradient](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierGradient.lean) 与 [CarrierPositive](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierPositive.lean)。

于是可取中心 \((m,n)\)、半轴 \(\sqrt{R/A},\sqrt{R/B}\)。这是水平竖直半轴比 \(\sqrt{B/A}\in[l,h]\) 的真实椭圆，且 \(f_E=G_w/R\)。全部导数等式均保留，得到 (2)。注意此处并不声称该椭圆一定是任何一个有限反例的重列。

## 6　与光滑反例相互核对

取 [38jz](38jz_one_smooth_arc_for_all_thresholds.md) 的 \(F\)。若它在 0 处实解析，则有一个正长度初始段上两坐标都实解析。由定理 1，即使放开全部轴比和位置也有统一线性界。这与 [38jz 定理 1](38jz_one_smooth_arc_for_all_thresholds.md) 在同一段上给出的超线性下界冲突。见 [CarrierSeparation](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierSeparation.lean) 的 `not_analytic` 和 `separation`。

定理 2 的必要条件在该反例上有一个显式见证，即预设参考椭圆本身，接触点取 \(t_*=0\)。本例允许取样段任意短，但不要求把接触点放进有限输入。这也解释了为什么只在数据点处检查有限阶数的局部条件可能漏掉限制。
