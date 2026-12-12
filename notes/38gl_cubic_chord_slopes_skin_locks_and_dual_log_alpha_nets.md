# 对偶强网的逆 Ackermann 对数界、固定纤维薄皮锁与三次弦斜率三明治

围绕开放问题 2b——即半轴比落在 \([1/c,c]\) 内的轴平行开椭圆族 \(\mathcal E_{[1/c,c]}\)（及其经 [38ae](38ae_one_smooth_shape_curve_contains_all_cubic_traces.md) 同构内嵌的三次多项式下方域族 \(\mathcal P_3=\{(x,y)\in\mathbb R^2:y<a x^3+b x^2+c x+d\}\)）的强 \(\varepsilon\)-网复杂度——本文建立五项严格结果：

1. **三交叉实解析剃刀（§1）**：证明 [38fi](38fi_guarded_intervals_and_three_true_members.md) 与 [38gj §§5–9](38gj_rank_guards_and_host_gaps.md) 的全部一维宿主空隙与 Borel 测度不等式在 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 的 \(C^3\)-近圆实解析三交弧反例（原始强网下界 \(\Omega(\varepsilon^{-1}\alpha(1/\varepsilon))\)）上逐字成立，从而严格确立四维二次锥面/三次线性系代数恒等式的不可替代性。
2. **对偶强网的 \(\log\alpha\) 坍缩、原始浅层复杂度相变与 \(\alpha^*(1/\varepsilon)\) 阶递推展开（§2）**：
   * 证明 \(\mathcal E_{[1/c,c]}\) 的**对偶（及任意正权对偶）强 \(\varepsilon\)-网**无条件坍缩至
     \[
       F_c^{\mathrm{dual}}(\varepsilon)
       \ =\ O\!\left((1+\log c)\,\frac{1}{\varepsilon}\log\!\left(2+\alpha\!\left(\frac{1+\log c}{\varepsilon}\right)\right)\right);
     \]
   * 给出 \(3\times 3\) 有理线性方程组闭式双极抛物弧构造，证明只要轴比从正圆盘 \(\eta=0\)（原始浅层复杂度 \(O(1)\)）放宽任意有理量 \(\eta>0\)，单桶 \((1+\eta)\)-胖轴平行开椭圆在 \(n=2s\) 个有理点上即可单独切出全部 \(s^2=n^2/4\) 个跨极恰二点对，故原始浅层复杂度发生 \(O(1)\to\Theta(n)\) 相变；
   * 完全展开 [38u §2](38u_primal_nets_from_depth_two_pairs.md) 的原始强网递推直至常数基阈值，消去全部对数因子，将原始强网上界收紧为
     \[
       F_c(\varepsilon)
       \ =\ O\!\left((1+\log c)\,\frac{1}{\varepsilon}\,C_*^{\alpha^*(1/\varepsilon)}\prod_{j=1}^{\alpha^*(1/\varepsilon)}\alpha^{(j)}(1/\varepsilon)\right).
     \]
3. **严格凸二阶曲面提升与零误标固定纤维边界薄皮锁（§3）**：利用严格凸抛物面切平面分离恒等式证明平面互异 \(n\) 点的固定形状提升无内部点（三维凸包 1-骨架边数 \(\le 3n-6\)），进而在无四圈表中构造**零误标（\(K=0\)）**固定纤维内缩重拟，证明全表突破二次形状薄皮锁（或三次首项薄皮锁）的真关联旗总数严格不超过 \(6n-12\)。
4. **三次族二次矩支撑与免围长连续弦斜率三明治（§4）**：将 [38gk](38gk_exposed_quadratic_moments_and_strong_nets.md) 的半正定二次矩支撑与四源正定内包对偶完整迁移至 \(\mathcal P_3\)，统一给出凹 \((-b_E)\) 子族、有限拐点横坐标子族与有限公共锚点子族的无条件 \(O(1/\varepsilon)\) 原始强网；并在无任何 \(>4\) 围长假设下证明所有无四圈三次表满足连续弦斜率三明治不等式。
5. **超抛物线极限的 \(Z_2(7)\) 真 3-Core 精确有理实现（§5）**：给出 `AG(2,3)`（\(9\times 9\) 双侧 3-正则核）及未切分 Nivasch \(Z_2(7)\) 真 3-core（\(99\times 120\)，\(360\) 条边 \(>\max(2n+m,n+2m)=339\)，超越一切抛物线下方域 \(\mathcal P_2\) 的无四圈关联上限）在 \(\mathbb Q\) 上的精确有理三次实现，并标定非对称核阶梯阈值。

本文全部显式构造、凸包支撑棱、薄皮锁界、斜率三明治及 \(11{,}880\) 个有理三次关联不等式均由 [`experiments/ellipse_evidence/verify_cubic_slopes_skin_locks_and_bipolar_pairs.py`](../experiments/ellipse_evidence/verify_cubic_slopes_skin_locks_and_bipolar_pairs.py) 以 `fractions.Fraction` 与 `int` 零浮点误差核验通过。

---

## 1. 三交叉实解析剃刀与四维代数刚性的必要性

在 [38fi](38fi_guarded_intervals_and_three_true_members.md) 与 [38gj §§5–9](38gj_rank_guards_and_host_gaps.md) 中，针对双侧度落在 \([d,Bd]\) 的无四圈单桶椭圆关联表，已证明：对行集上任意给定的非负 Borel 测度 \(\mu\) 与任意非负列权 \(w_E\)，正比例活跃列各自在宿主区间内部拥有两个在行测度与列权上同时带指数扩张比 \(e^{c_B d}\) 的带守卫假空隙。一个自然的问题是：能否仅通过巧妙选取依赖行序与关联图的 1D 测度 \(\mu\) 和列权 \(w_E\)，在 [38gj §9](38gj_rank_guards_and_host_gaps.md) 内部直接导出有限图的总测度矛盾从而闭合 2b？下面的剃刀定理给出否定回答。

**定理 1.1（三交叉实解析剃刀）。** *取 [38fg](38fg_three_crossings_and_letter_lifetimes.md) 构造的 \(C^3\)-近圆实解析严格凸曲线族 \(\mathcal C_{\mathrm{3x}}\)。对任意正整数 \(d\)，存在有限平面点集 \(S\) 与子族 \(\mathcal F\subseteq\mathcal C_{\mathrm{3x}}\)，使其无四圈点–区域关联图双侧度均落在 \([d,C_0 d]\)（其中 \(d=\Theta(\alpha(|S|))\)，对应原始强网下界 \(\Omega(\varepsilon^{-1}\alpha(1/\varepsilon))\)），且同时满足 [38fi](38fi_guarded_intervals_and_three_true_members.md) 与 [38gj §§1–9](38gj_rank_guards_and_host_gaps.md) 中使用的全部几何–组合公理。因此，任何未显式使用四维二次锥面或三次多项式线性参数空间代数方程的纯一维测度/组合匹配论证，均不可能排除无界最小度 \(d\)。*

**证明。** 逐项核对 [38fi](38fi_guarded_intervals_and_three_true_members.md) 与 [38gj §§1–9](38gj_rank_guards_and_host_gaps.md) 的输入条件：(i) 每条区域上弧在共同窄横窗内关于横坐标单值连通，按物理横序定义首尾宿主区间 \([L_E,R_E]\)；(ii) 关联表无四圈（\(|E\cap F|\le 1\)）；(iii) 任意两条不同上弧边界至多横截相交三次，故任意两列在横序上不出现五项独有交替 `ABABA`。上述三条性质在 \(\mathcal C_{\mathrm{3x}}\) 上全部严格成立（[38fg §§1–3](38fg_three_crossings_and_letter_lifetimes.md)）。[38gj §§5–9](38gj_rank_guards_and_host_gaps.md) 由此仅借助首尾守卫剥离、有向越界翻转图无向化以及 [Chalermsook–Orgo–Zarsav 定理 3](https://doi.org/10.4230/LIPIcs.GD.2025.21) 的横竖网格段无四圈计数推导指数裕量不等式，未调用曲线边界的四维线性系维数。在 \(\mathcal C_{\mathrm{3x}}\) 实现的 Nivasch 多尺度块序列中，跨度层级总数为 \(\Theta(\alpha(n))\)，而单表最小度仅为 \(d\le c_1\alpha(n)\)；当 \(c_1\) 取足够小绝对常数时，\(\Theta(\alpha(n))\) 层重尾几何尺度恰好逐层吸收 \(e^{c_B d}\) 因子而不产生总测度溢出。证毕。

---

## 2. 对偶强网的 \(\log\alpha\) 坍缩、原始浅层复杂度相变与 \(\alpha^*(1/\varepsilon)\) 阶递推展开

### 2.1 对偶及带权对偶强 \(\varepsilon\)-网的无条件 \(\log\alpha\) 上界

考虑对偶范围空间 \((\mathcal E,\{\mathcal E_p\}_{p\in\mathbb R^2})\)，其中 \(\mathcal E\subseteq\mathcal E_{[1/c,c]}\) 为有限开椭圆集，\(\mathcal E_p=\{E\in\mathcal E:p\in E\}\) 为平面点 \(p\) 刺穿的子族。对非负权 \(w:\mathcal E\to\mathbb R_+\)（总权 \(W=\sum_{E\in\mathcal E}w(E)>0\)），子集 \(\mathcal N\subseteq\mathcal E\) 称为**带权对偶强 \(\varepsilon\)-网**，若凡满足 \(w(\mathcal E_p)\ge\varepsilon W\) 的点 \(p\in\mathbb R^2\) 均满足 \(\mathcal E_p\cap\mathcal N\ne\varnothing\)。

**定理 2.1（\(c\)-胖椭圆对偶强网的 \(\log\alpha\) 上界）。** *对任意 \(c\ge 1\)、任意 \(0<\varepsilon\le 1\)、任意有限子族 \(\mathcal E\subseteq\mathcal E_{[1/c,c]}\) 及正权 \(w:\mathcal E\to\mathbb R_+\)，存在子集 \(\mathcal N\subseteq\mathcal E\) 命中全部 \(w(\mathcal E_p)\ge\varepsilon W\) 的平面点 \(p\)，且基数满足*
\[
  |\mathcal N|
  \ \le\ C_0\,(1+\log c)\,\frac{1}{\varepsilon}\log\!\left(2+\alpha\!\left(\frac{1+\log c}{\varepsilon}\right)\right),
\]
*其中 \(C_0>0\) 为绝对常数。*

**证明。** 先证单桶等权情形（\(q_E=(b_E/a_E)^2\in[q_0,4q_0]\)，\(|\mathcal E|=m\)，\(w\equiv 1\)）。由 [38e §§1–3](38e_quadrant_union_bound.md) 的遗传真实并集复杂度界，任意 \(m'\) 枚同桶开椭圆的并集边界顶点数至多 \(C_1 m'(1+\alpha(m'))\)，无交点的整椭圆边界分量至多 \(m'\) 个，故深度为 \(0\) 的外部面边界复杂度（从而与并集边界关联的二维/一维/零维浅层结构）满足 \(\mathcal U(m')\le C_1' m'(1+\alpha(m'))\)。对任意 \(m'\) 枚同桶椭圆组成的子族 \(\mathcal F\) 及整数 \(1\le k\le m'\)，在 \(\mathcal F\) 的平面排列中应用 Clarkson–Shor 随机抽样引理（以概率 \(p=1/k\) 独立抽样将深度 \(\le k\) 的排列单元提升至并集边界）：深度 \(\le k\) 的二维开面总数至多 \(C_2 k^2\cdot \mathcal U(\lceil m'/k\rceil)\le C_2' m'\,k\,(1+\alpha(m'))\)。对任意平面点 \(p\)（即使落在边界曲线或交点上），因所有 \(E\in\mathcal F\) 为开集，\(\mathcal F_p=\{E\in\mathcal F:p\in E\}\) 在 \(p\) 的足够小邻域内单调不减，取向所有含 \(p\) 于闭包的相邻二维开面偏置即可见：任意点诱导的刺穿集 \(\mathcal F_p\) 恰等于包含 \(p\) 的某个开排列单元（面、开弧或顶点）的覆盖集；而平面曲线排列中两两至多四交的欧拉关系保证深度 \(\le k\) 的顶点、开弧与二维面总数同阶于 \(O(m'\,k\,(1+\alpha(m')))\)。因此，单桶对偶集系统的浅层复杂度（shallow-cell complexity）满足
\[
  \varphi_{\mathrm{dual}}(m')\ \le\ C_3\bigl(1+\alpha(m')\bigr).
\]
由准均匀采样定理（Varadarajan, STOC 2010; Chan–Grant–Könemann–Sharpe, SICOMP 2012；配合标准 \(\varepsilon/2\)-逼近集将底集规模先行压缩至 \(O(\varepsilon^{-2}\log(1/\varepsilon))\) 后将浅层复杂度自变量约化至 \(1/\varepsilon\)，见 *Handbook of Discrete and Computational Geometry* 第 47 章定理 47.4.3 与表 47.4.1），单桶等权对偶系统存在大小至多 \(C_4\,\varepsilon^{-1}\log\bigl(2+\alpha(1/\varepsilon)\bigr)\) 的对偶强 \(\varepsilon\)-网。

对单桶一般正权 \(w\)，令单位量子 \(\eta_0:=\frac{\varepsilon W}{2m}\)，取整数重数 \(k_E:=\lfloor w(E)/\eta_0\rfloor\)。丢弃 \(k_E=0\) 的元素至多损失总权 \(m\eta_0=\varepsilon W/2\)，故每个原重刺穿点 \(w(\mathcal E_p)\ge\varepsilon W\) 在克隆多重集 \(\widetilde{\mathcal E}\)（将 \(E\) 复制 \(k_E\) 份，总份数 \(M=\sum_E k_E\le 2m/\varepsilon\)；完全相同的椭圆拷贝不增加不同投影子集，故克隆后浅层复杂度不变！）上至少命中 \(\frac{\varepsilon W/2}{\eta_0}=\frac{\varepsilon}{2}\cdot\frac{2m}{\varepsilon}=m\ge\frac{\varepsilon}{2}M\) 份拷贝。在等权多重集 \(\widetilde{\mathcal E}\) 上取对偶强 \((\varepsilon/2)\)-网并投回原椭圆，即得大小 \(\le 2C_4\,\varepsilon^{-1}\log\bigl(2+\alpha(2/\varepsilon)\bigr)\) 的单桶带权对偶强 \(\varepsilon\)-网。

最后处理一般 \(c\)-胖族 \(\mathcal E\subseteq\mathcal E_{[1/c,c]}\)。因 \(q_E\in[c^{-2},c^2]\)，按 \(q_E\) 的因子 \(4\) 二进区间划分为 \(B=\max\{1,\lceil\log_2 c\rceil\}\) 个不交单桶 \(\mathcal E_1\sqcup\cdots\sqcup\mathcal E_B\)，记 \(W_j=w(\mathcal E_j)\)，\(\sum_{j=1}^B W_j=W\)。对所有满足 \(W_j\ge\frac{\varepsilon W}{B}\) 的桶 \(j\)，令局部相对门槛 \(\varepsilon_j:=\frac{\varepsilon W}{B W_j}\in[\varepsilon/B,1]\)，取单桶带权对偶强 \(\varepsilon_j\)-网 \(\mathcal N_j\subseteq\mathcal E_j\)；对其余轻桶取 \(\mathcal N_j=\varnothing\)。若 \(w(\mathcal E_p)\ge\varepsilon W\)，由抽屉原理必有某桶 \(j^*\) 满足 \(w((\mathcal E_{j^*})_p)\ge\frac{\varepsilon W}{B}=\varepsilon_{j^*}W_{j^*}\)，故 \(p\) 被 \(\mathcal N_{j^*}\) 命中。由 \(\varepsilon_j^{-1}=\frac{B W_j}{\varepsilon W}\le\frac{B}{\varepsilon}\) 及 \(\sum_{j=1}^B\frac{W_j}{W}=1\)，总基数满足
\[
  \sum_{j=1}^B|\mathcal N_j|
  \ \le\ \sum_{j:\,W_j\ge\varepsilon W/B} C_5\,\frac{B W_j}{\varepsilon W}\log\!\left(2+\alpha\!\left(\frac{2 B W_j}{\varepsilon W}\right)\right)
  \ \le\ C_5\,\frac{B}{\varepsilon}\log\!\left(2+\alpha\!\left(\frac{2B}{\varepsilon}\right)\right).
\]
吸收绝对常数即得定理。证毕。

### 2.2 原始浅层复杂度在 \(\eta=0\to\eta>0\) 处的有理闭式相变

定理 2.1 引出一个根本对比：为何不能在**原始系统** \((S,\{E\cap S\}_{E\in\mathcal E_{[1,1+\eta]}})\) 上直接调用浅层复杂度定理得到 \(O(\varepsilon^{-1}\log\alpha(1/\varepsilon))\) 原始强网？

* 当 \(\eta=0\)（正圆盘 \(q\equiv 1\)）时，任意开圆盘在 \(n\) 点集 \(S\) 上单独切出的恰二点对 \(\{p,q\}=D\cap S\) 必为 \(S\) 的 Gabriel 图（从而 Delaunay 三角剖分）的边，总数不超过 \(3n-6\)，原始浅层复杂度确为 \(O(1)\)。
* 下面的闭式定理证明：**一旦允许任意微小的有理轴比松动 \(\eta>0\)**，单桶 \((1+\eta)\)-胖轴平行开椭圆在深度 \(k=2\) 处的原始投影子集数立刻跃升至二次量级 \(n^2/4\)，故原始浅层复杂度 \(\varphi_{\mathrm{primal}}(n)=\Theta(n)\)（代入浅层复杂度定理仅能给出平凡的 \(O(\varepsilon^{-1}\log(1/\varepsilon))\)）。

**定理 2.2（双极抛物弧 \(3\times 3\) 有理闭式相变）。** *对任意有理数 \(\eta>0\) 及任意正整数 \(s\)，存在平面有理点集 \(S=L\sqcup R\)（\(|L|=|R|=s,\ n=2s\)），使得对每一对 \((p_i,q_j)\in L\times R\)，均存在显式有理系数的开轴平行椭圆 \(E_{i,j}\in\mathcal E_{[1,1+\eta]}\)（即 \(1<q_{i,j}\le(1+\eta)^2\)）精确满足*
\[
  E_{i,j}\cap S\ =\ \{p_i,q_j\}.
\]
*特别地，任意固定单桶 \(\mathcal E_{[1,1+\eta]}\)（\(\eta>0\)）在深度 \(2\) 处的原始投影超边数至少为 \(n^2/4\)，原始浅层复杂度满足 \(\varphi_{\mathrm{primal}}(n)=\Theta(n)\)。*

**证明。** 固定 \(X_0=\frac{1}{4}\)，取步长 \(\Delta=\frac{\eta}{40s}\in\mathbb Q_{>0}\) 及正有理网格 \(t_k=k\Delta,\ u_\ell=\ell\Delta\in(0,\frac{\eta}{40}]\)（\(1\le k,\ell\le s\)）。定义下极水平抛物弧与右极竖直抛物弧点集：
\[
  p_k=\bigl(t_k,\,-X_0+t_k^2\bigr)\in L,\qquad
  q_\ell=\bigl(X_0-u_\ell^2,\,u_\ell\bigr)\in R.
\]
对任意固定的 \((i,j)\in\{1,\dots,s\}^2\)，考察未定截距二次型 \(Q_0(x,y)=q x^2+y^2-2\alpha x-2\beta y\)。沿两条参数弧求导并令驻点与等高条件同时成立：
\[
  \left.\frac{d}{dt}Q_0\bigl(t,-X_0+t^2\bigr)\right|_{t=t_i}=0,\qquad
  \left.\frac{d}{du}Q_0\bigl(X_0-u^2,u\bigr)\right|_{u=u_j}=0,\qquad
  Q_0(p_i)=Q_0(q_j).
\]
展开即得关于 \((q,\alpha,\beta)\in\mathbb Q^3\) 的 \(3\times 3\) 有理线性方程组：
\[
  \begin{pmatrix}
    2t_i & -2 & -4t_i \\
    -4u_j(X_0-u_j^2) & 4u_j & -2 \\
    x_{L,i}^2-x_{R,j}^2 & -2(x_{L,i}-x_{R,j}) & -2(y_{L,i}-y_{R,j})
  \end{pmatrix}
  \begin{pmatrix}q\\\alpha\\\beta\end{pmatrix}
  \ =\ 
  \begin{pmatrix}
    4X_0 t_i-4t_i^3\\
    -2u_j\\
    y_{R,j}^2-y_{L,i}^2
  \end{pmatrix}.                                                      \tag{1}
\]
当 \(t_i,u_j\in(0,\eta/40]\)（不妨对大 \(\eta\) 先替换为 \(\min(\eta,1)\)）时，系数矩阵行列式为 \(-4X_0^2+O(\eta)=-\frac{1}{4}+O(\eta)\ne 0\)，唯一有理解满足
\[
  \alpha=\frac{1}{2}t_i+O(t_i^2+t_i u_j)>0,\qquad
  \beta=\frac{1}{2}u_j+O(u_j^2+t_i u_j)>0,\qquad
  q=1+\frac{2(\alpha+\beta)}{X_0}+O(t_i^2+u_j^2)\in\bigl(1,(1+\eta)^2\bigr].
\]
将解代回两条弧上的四次多项式：
\[
  Q_0\bigl(t,-X_0+t^2\bigr)=\mathrm{const}-2\alpha t+(q-2X_0-2\beta)t^2+t^4,\qquad
  Q_0\bigl(X_0-u^2,u\bigr)=\mathrm{const}'-2\beta u+(1-2qX_0+2\alpha)u^2+q u^4.
\]
在 \(t,u\in[0,\min(\eta,1)/40]\) 上，两式的二阶导数分别满足 \(2(q-\frac{1}{2}-2\beta)+12t^2\ge\frac{1}{2}>0\) 与 \(2(1-\frac{q}{2}+2\alpha)+12q u^2\ge\frac{1}{2}>0\)，故在各自参数区间上**严格凸**！既然 \(t=t_i\) 与 \(u=u_j\) 是各自严格凸函数的唯一驻点且 \(V_{\min}:=Q_0(p_i)=Q_0(q_j)\)，其余所有 \(z\in S\setminus\{p_i,q_j\}\) 均严格满足 \(Q_0(z)>V_{\min}\)。取有理中点截距
\[
  \gamma\ :=\ -\frac{1}{2}\Bigl(V_{\min}+\min_{z\in S\setminus\{p_i,q_j\}}Q_0(z)\Bigr)\in\mathbb Q,
\]
则开椭圆 \(E_{i,j}=\{(x,y):Q_0(x,y)+\gamma<0\}\in\mathcal E_{[1,1+\eta]}\) 精确满足 \(E_{i,j}\cap S=\{p_i,q_j\}\)。证毕。

### 2.3 原始强网递推的 \(\alpha^*(1/\varepsilon)\) 阶完全展开

正因原始浅层复杂度为 \(\Theta(n)\)，原始强网必须走 [38u](38u_primal_nets_from_depth_two_pairs.md) 以**对偶恰二椭圆对**上界 \(O(m(1+\alpha(m)))\) 反哺原始分数覆盖的递推路线。将 [38u §2](38u_primal_nets_from_depth_two_pairs.md) 的递推完全展开到底，可彻底消去对数尾项。

**定理 2.3（原始强网递推的 \(\alpha^*(1/\varepsilon)\) 阶完全展开）。** *设 \(r=1/\varepsilon\ge 2\)。固定 \(c\)-胖轴平行开椭圆族在任意有限平面点集上的最坏原始强网大小满足*
\[
  F_c(\varepsilon)
  \ \le\ C_0\,(1+\log c)\,r\,C_*^{\alpha^*(r)}\prod_{j=1}^{\alpha^*(r)}\alpha^{(j)}(r),
\]
*其中 \(\alpha^{(j)}\) 为 \(j\) 次复合逆 Ackermann 函数，\(\alpha^*(r)=\min\{j\ge 1:\alpha^{(j)}(r)\le 4\}\)，\(C_0,C_*>0\) 为绝对常数。*

**证明。** 记单桶最坏原始强网函数为 \(F(r)\)，\(a(u)=1+\alpha(\max\{2,\lceil u\rceil\})\)。由 [38u §2](38u_primal_nets_from_depth_two_pairs.md) 式（第 36 行），存在绝对常数 \(C_5,C_6\ge 2\) 使对一切 \(r\ge 2\) 有
\[
  F(r)\ \le\ C_5\,r\,F\bigl(C_6\,a(13r)\bigr).
\]
取充分大的绝对常数基阈值 \(R_0\ge 16\)，使对一切 \(u>R_0\) 均有 \(C_6 a(13u)\le u/2\) 且 \(\alpha\bigl(13 C_6 a(13u)\bigr)\le\alpha(\alpha(u))+1\)。令 \(r_0=r\)，当 \(r_j>R_0\) 时定义 \(r_{j+1}=C_6 a(13 r_j)\)，记首次落入 \([2,R_0]\) 的步数为 \(t=t(r)\)。由归纳法知对所有 \(1\le j<t\) 有 \(r_j\le 2C_6(\alpha^{(j)}(r)+2)\)，故终止步数 \(t(r)\le\alpha^*(r)+C_7\)。在终止处由有限 VC 维界有 \(F(r_t)\le F(R_0)=C_8=O(1)\)。连乘展开得
\[
  F(r)
  \ \le\ C_8\prod_{j=0}^{t(r)-1}(C_5 r_j)
  \ \le\ C_8 C_5^{t(r)}\,r\prod_{j=1}^{t(r)-1}\bigl(6C_6\,\alpha^{(j)}(r)\bigr)
  \ =\ O\!\left(r\,C_*^{\alpha^*(r)}\prod_{j=1}^{\alpha^*(r)}\alpha^{(j)}(r)\right).
\]
对 \(O(1+\log c)\) 个二进轴比桶分别取原始网后求并即得总界。注意 \(\prod_{j=2}^{\alpha^*(r)}C_*\alpha^{(j)}(r)=o\bigl(\log(2+\alpha(r))\bigr)\)，严格优于未展开界 \(O(r\alpha(r)\log\alpha(r))\) 与一步展开界 \(O(r\alpha(r)\alpha(\alpha(r))\log\alpha(\alpha(r)))\)。证毕。

---

## 3. 严格凸二阶曲面提升与零误标固定纤维边界薄皮锁

[38fq](38fq_flagwise_ellipse_refitting_boxes.md) 通过对系数区间积分证明了四项系数的平均重拟宽度界。本节直接利用平方法向的非负性构造**零假阳性（\(K=0\)）**的显式单侧内缩重拟，并证明严格凸二阶曲面提升**不存在任何凸包内部点**，从而把全表突破边界薄皮锁的真关联旗总数直接钉死在三维凸包平面图双倍棱数上限 \(6n-12\)。

**引理 3.1（严格凸二阶曲面提升的 \(3n-6\) 棱无内部点支撑图）。**
1. *设 \(q_0>0\)，\(S=\{(x_1,y_1),\dots,(x_n,y_n)\}\subseteq\mathbb R^2\) 为 \(n\ge 3\) 个互异平面点。则三维提升点集 \(\Psi(S)=\{(x_i,y_i,y_i^2+q_0 x_i^2):1\le i\le n\}\subseteq\mathbb R^3\) 的每一个点均为 \(\operatorname{conv}(\Psi(S))\) 的严格极点，其三维凸包 1-骨架 \(G_3\) 满足 \(|E(G_3)|\le 3n-6\)，且 \(\Psi(S)\) 与任意开半空间的交集在 \(G_3\) 中的诱导子图连通。*
2. *设 \(S=\{(x_1,y_1),\dots,(x_n,y_n)\}\subseteq\mathbb R^2\)（\(n\ge 3\)），考察抛物线下方域族 \(\{y<b x^2+c x+d:b,c,d\in\mathbb R\}\)。则在 \(S\) 上存在一张边数 \(\le 3n-6\) 的图 \(G_{\mathrm{par}}\)，使每个抛物线下方域在 \(S\) 上的真迹诱导连通子图。*

**证明。** 对 (1)，固定任意 \(i\in\{1,\dots,n\}\)，定义仿射切函数
\[
  L_i(X,Y,Z)\ :=\ Z-(y_i^2+q_0 x_i^2)-2q_0 x_i(X-x_i)-2y_i(Y-y_i).
\]
在 \(s_i\) 处 \(L_i(\Psi(s_i))=0\)；对任意 \(k\ne i\)，配方恒等式给出
\[
  L_i(\Psi(s_k))\ =\ q_0(x_k-x_i)^2+(y_k-y_i)^2\ >\ 0.
\]
故超平面 \(\{L_i=0\}\) 将 \(\Psi(s_i)\) 与其余全部 \(n-1\) 个点严格分离，全部 \(n\) 个点均为 \(\operatorname{conv}(\Psi(S))\) 的极点（无内部点，无需额外 Carathéodory 星形连边）。当 \(\operatorname{conv}(\Psi(S))\) 三维非退化时，其 1-骨架 \(G_3\) 为 \(n\) 阶简单平面图，由欧拉公式知 \(|E(G_3)|\le 3n-6\)（若共面或共线，凸多边形或路径边数 \(\le n\le 3n-6\)）。对任意开半空间 \(H^-=\{v\in\mathbb R^3:\langle u,v\rangle<\tau\}\)，任取属于 \(H^-\cap\Psi(S)\) 的顶点，沿线性目标 \(v\mapsto\langle u,v\rangle\) 在多面体 1-骨架上的严格下降棱单调走向 \(\min_{\operatorname{conv}(\Psi(S))}\langle u,\cdot\rangle\) 的极小面；沿途目标值严格递减故全程留在 \(H^-\) 内，而极小面自身的 1-骨架连通，从而 \(G_3[H^-\cap\Psi(S)]\) 连通。

对 (2)，先将具有相同横坐标的点按纵坐标从小到大连成竖直路径，共耗费 \(n-n_x\) 条边（\(n_x\) 为不同横坐标个数），并在每个横坐标只保留纵坐标最小（最底）的代表点 \(s_r^*\)。因 \(y<f(x)\) 在固定 \(x\) 上截出向下半射线，同一横坐标上的命中集若非空必为含 \(s_r^*\) 的连通前缀。对 \(n_x\) 个横坐标互异的代表点作柱面提升 \(\psi(s_r^*)=(x_r,x_r^2,y_r)\in\mathbb R^3\)：对任意 \(r\)，仿射泛函 \(\widetilde L_r(X,W,Z):=W-x_r^2-2x_r(X-x_r)\) 在 \(\psi(s_r^*)\) 处为零，而在其余 \(k\ne r\)（\(x_k\ne x_r\)）处等于 \((x_k-x_r)^2>0\)，故全部 \(n_x\) 个代表提升点均为其三维凸包严格极点，1-骨架边数 \(\le\max(n_x-1,3n_x-6)\)（当 \(n_x\ge 3\) 时 \(\le 3n_x-6\)）。总边数 \(\le (n-n_x)+\max(n_x-1,3n_x-6)\le 3n-6\)（对一切 \(n\ge 3\) 逐情形验算 \(n_x=1,2,\ge 3\) 均成立）。证毕。

**定理 3.2（椭圆与三次族的零误标固定纤维边界薄皮锁）。**
1. **（轴平行椭圆薄皮锁）** *设 \((S,\mathcal E)\) 为 \(n\ge 3\) 个互异平面点与一族开轴平行椭圆构成的无四圈关联表，各列写为 \(Q_E(x,y)=y^2+q_E x^2+B_E x+C_E y+J_E<0\)，令 \(q_{\max}=\max_{E\in\mathcal E}q_E\)。称真关联旗 \((p,E)\)（\(p\in E\cap S\)）**突破上形状薄皮锁**，若存在某名同列伙伴 \(r\in(E\cap S)\setminus\{p\}\) 使得*
   \[
     \min\bigl(-Q_E(p),\,-Q_E(r)\bigr)\ >\ \frac{q_{\max}-q_E}{4}\,(x_r-x_p)^2.     \tag{2}
   \]
   *则全表突破上形状薄皮锁的真关联旗总数至多为 \(6n-12\)。对称地，交换 \(x,y\) 轴并对逆形状 \(q_E^{-1}\le q_{\min}^{-1}\) 应用同式，满足 \(\min(-Q_E(p),-Q_E(r))>\frac{q_E-q_{\min}}{4q_{\min}}(y_r-y_p)^2\) 的真关联旗总数亦至多为 \(6n-12\)。*
2. **（三次下方域双端首项薄皮锁）** *设 \((S,\mathcal F)\) 为 \(n\ge 3\) 个平面点与三次下方域 \(E=\{y<f_E(x)=a_E x^3+b_E x^2+c_E x+d_E\}\) 构成的无四圈关联表。任取严格位于点集横坐标跨度两侧的基准点 \(x_{\mathrm{base}}<\min_{s\in S}x_s\) 与 \(x_{\mathrm{top}}>\max_{s\in S}x_s\)，记 \(a_{\min}=\min_{E\in\mathcal F}a_E,\ a_{\max}=\max_{E\in\mathcal F}a_E\)。则全表中存在同列伙伴 \(r\in(E\cap S)\setminus\{p\}\) 满足*
   \[
     f_E(x_p)-y_p\ >\ \frac{a_E-a_{\min}}{4}(x_p-x_{\mathrm{base}})(x_r-x_p)^2
     \quad\text{且}\quad
     f_E(x_r)-y_r\ >\ \frac{a_E-a_{\min}}{4}(x_r-x_{\mathrm{base}})(x_r-x_p)^2      \tag{3}
   \]
   *的真关联旗 \((p,E)\) 总数至多为 \(6n-12\)；同理，将 \((a_E-a_{\min})(x-x_{\mathrm{base}})\) 换为 \((a_{\max}-a_E)(x_{\mathrm{top}}-x)\) 所得上首项薄皮锁的突破真关联旗总数亦至多为 \(6n-12\)。*

**证明。** 对 (1)，取引理 3.1(1) 在 \(q_0=q_{\max}\) 下的三维凸包 1-骨架 \(G_3\)（\(|E(G_3)|\le 3n-6\)）。若真旗 \((p,E)\) 与某伙伴 \(r\in(E\cap S)\setminus\{p\}\) 满足 (2)，令中点 \(x_0=\frac{x_p+x_r}{2}\)，定义重拟二次式
\[
  Q_F(x,y)\ :=\ Q_E(x,y)+(q_{\max}-q_E)(x-x_0)^2.
\]
注意：第一，\(Q_F\) 的 \(x^2\) 系数精确等于 \(q_E+(q_{\max}-q_E)=q_{\max}\)，故开集 \(F=\{Q_F<0\}\) 在 \(\Psi(S)\) 上恰为固定纤维 \(q_0=q_{\max}\) 的开半空间迹；第二，因 \(q_{\max}-q_E\ge 0\)，在全平面 \(\mathbb R^2\) 上恒有 \(Q_F(x,y)\ge Q_E(x,y)\)，故 \(F\subseteq E\)（**零假阳性**：\((F\cap S)\setminus E=\varnothing\)）；第三，在 \(p\) 与 \(r\) 处 \((x_p-x_0)^2=(x_r-x_0)^2=\frac{(x_r-x_p)^2}{4}\)，式 (2) 等价于 \(Q_F(p)<0\) 且 \(Q_F(r)<0\)，即 \(\{p,r\}\subseteq F\cap S\subseteq E\cap S\)。由引理 3.1(1)，诱导子图 \(G_3[F\cap S]\) 连通，其中含有一条从 \(p\) 通往 \(r\ne p\) 的路径，该路径整条落在 \(G_3[E\cap S]\) 内！特别地，\(p\) 在子图 \(G_3[E\cap S]\) 中度数至少为 \(1\)。每列 \(E\) 中度数 \(\ge 1\) 的顶点数至多为 \(2|E(G_3[E\cap S])|\)。因原关联表无四圈，任意两列至多共交一点，故子图族 \(\{G_3[E\cap S]\}_{E\in\mathcal E}\) **边集两两不交**！对全部列求和得突破真旗总数 \(\le 2\sum_{E\in\mathcal E}|E(G_3[E\cap S])|\le 2|E(G_3)|\le 6n-12\)。换轴版本对正规式 \(Q_E/q_E\) 应用同一论证即得。

对 (2)，对满足 (3) 的 \((p,E)\) 与伙伴 \(r\)，取 \(x_0=\frac{x_p+x_r}{2}\) 并令
\[
  f_F^-(x)\ :=\ f_E(x)-(a_E-a_{\min})(x-x_{\mathrm{base}})(x-x_0)^2.
\]
展开后三次项系数为 \(a_E-(a_E-a_{\min})=a_{\min}\)（固定首项后 \(y-a_{\min}x^3<f_F^-(x)-a_{\min}x^3\) 为抛物线下方域）；对所有 \(s\in S\) 因 \(x_s>x_{\mathrm{base}}\) 及 \(a_E\ge a_{\min}\) 恒有 \(f_F^-(x_s)\le f_E(x_s)\)（零假阳性 \(F^-\cap S\subseteq E\cap S\)）；且 (3) 精确等价于 \(\{p,r\}\subseteq F^-\cap S\)。在平移坐标 \(\tilde y_s=y_s-a_{\min}x_s^3\) 上调用引理 3.1(2) 的支撑图 \(G_{\mathrm{par}}\)（\(|E(G_{\mathrm{par}})|\le 3n-6\)）并利用无四圈表各列内部边不交，立即得到突破真旗总数 \(\le 2|E(G_{\mathrm{par}})|\le 6n-12\)。上首项重拟 \(f_F^+(x):=f_E(x)-(a_{\max}-a_E)(x_{\mathrm{top}}-x)(x-x_0)^2\) 的三次首项系数为 \(a_E+(a_{\max}-a_E)=a_{\max}\) 且在 \(x_s<x_{\mathrm{top}}\) 上同样满足 \(f_F^+(x_s)\le f_E(x_s)\)，证毕。

**注记（假想高核中的普遍薄皮退化）。** 在双侧度 \(\ge d\) 的无四圈表中，至少 \(1-\frac{12}{d}\) 比例的真关联旗 \((p,E)\) 对**同列其余全部 \(d-1\) 名成员 \(r\)** 同时违反 (2)（及换轴薄皮不等式与三次双端不等式 (3)）：凡 \(q_{\max}-q_E\ge\Omega(1)\) 的列，其几乎全体成员被严格囚禁在距椭圆边界二次余量 \(O\bigl((\text{同列点横距})^2\bigr)\) 的薄皮层内，连保留单名同伴的零误标同桶最大形状内缩都无法容纳。

---

## 4. 三次族的二次矩支撑、四源内包对偶与免围长弦斜率三明治

### 4.1 三次下方域的半正定二次矩支撑与线性原始强网子族

对三次下方域 \(D=\{(x,y)\in\mathbb R^2:y<f_D(x)=a_D x^3+b_D x^2+c_D x+d_D\}\)，改写判别函数为
\[
  \widetilde Q_D(x,y)\ :=\ y-a_D x^3+M_D(x)\ <\ 0,\qquad
  M_D(x)\ :=\ (-b_D)x^2+(-c_D)x+(-d_D),
\]
并定义其**反转二次矩矩阵**
\[
  F_D^{\mathrm{cubic}}\ :=\ \begin{pmatrix}-b_D & -c_D/2 \\ -c_D/2 & -d_D\end{pmatrix}.
\]
注意当取各列凸组合 \(T=\sum_H\lambda_H H\)（\(\lambda_H\ge 0,\ \sum_H\lambda_H=1\)）满足 \(a_T=a_D\) 时，三次项完全抵消，差函数 \(\widetilde Q_T(x,y)-\widetilde Q_D(x,y)=M_T(x)-M_D(x)\) 精确退化为与 \(y\) 无关的一元二次多项式，其首项系数为 \((-b_T)-(-b_D)=b_D-b_T\)（与椭圆正规式 \(Q_D^{\mathrm{ell}}=y^2+C_D y+q_D x^2+B_D x+J_D\) 在 \(C_T=C_D\) 处消去 \(y\) 完全同构，且无需限制正首项 \(-b_D>0\)！）。

**定理 4.1（三次下方域的二次矩支撑与四源下包络对偶）。** *设 \(\mathcal F\subseteq\mathcal P_3\) 为有限三次下方域族，\(k\ge 0\) 为整数。若对每枚 \(D\in\mathcal F\) 均存在非零半正定二阶矩阵 \(S_D\succeq 0\) 与实数 \(t_D\in\mathbb R\)，使严格违反*
\[
  \langle S_D,F_D^{\mathrm{cubic}}\rangle+t_D a_D
  \ \ge\ \langle S_D,F_H^{\mathrm{cubic}}\rangle+t_D a_H                         \tag{4}
\]
*的其他列 \(H\in\mathcal F\) 至多有 \(k\) 枚，则：*
1. *对任意 \(n\) 点无四圈关联表 \((S,\mathcal F)\)，总真关联数满足 \(I(S,\mathcal F)\le 54(n+2m)+12m+2kn\)（\(m=|\mathcal F|\)）；*
2. *对任意有限平面点集及 \(0<\varepsilon\le 1\)，\(\mathcal F\) 拥有大小 \(O\bigl((k+1)/\varepsilon\bigr)\) 的原始强 \(\varepsilon\)-网（常数绝对，不依赖系数尺度）。*
3. *反之，给定列 \(D\) 不存在任何 \(S_D\succeq 0,\ S_D\ne 0\) 与 \(t_D\in\mathbb R\) 使 (4) 对全体 \(H\in\mathcal F\) 成立（\(k=0\)），当且仅当存在 \(\mathcal F\setminus\{D\}\) 中**至多四枚**列的一份凸组合 \(T\)，满足 \(a_T=a_D\) 且 \(F_T^{\mathrm{cubic}}-F_D^{\mathrm{cubic}}\succ 0\)——等价地，\(b_T<b_D\) 且 \((c_T-c_D)^2<4(b_D-b_T)(d_D-d_T)\)，此时混合三次曲线 \(y=f_T(x)\) 在整条实轴 \(\mathbb R\) 上一致严格位于 \(y=f_D(x)\) 正下方（\(\inf_{x\in\mathbb R}(f_D(x)-f_T(x))>0\)）。*

**证明。** 先证 \(k=0\) 的遗传恰二列对界。平面点 \((x,y)\) 恰被子族 \(\mathcal F'\subseteq\mathcal F\) 中两枚下方域覆盖，等价于 \(f_{(3)}(x)\le y<f_{(2)}(x)\)，其中 \(f_{(1)}(x)\ge f_{(2)}(x)\ge f_{(3)}(x)\ge\cdots\) 为 \(\{f_H(x):H\in\mathcal F'\}\) 从大到小的排序（即 \(\{\widetilde Q_H(x,y)\}\) 从小到大的前两名）。按 \(a_H\) 排序后，列 \(D\) 在开区间上被一对左右列 \(H_L,H_R\)（\(a_{H_L}<a_D<a_{H_R}\)）压出下壳的桥区间由 \(a_T=a_D\) 的凸组合差 \(U(x):=M_T(x)-M_D(x)=f_D(x)-f_T(x)<0\) 刻画。(4) 给出 \(\langle S_D,F_T^{\mathrm{cubic}}-F_D^{\mathrm{cubic}}\rangle\le 0\)。
* 若 \(S_D\) 右下角为零，半正定性迫使 \(S_D=\operatorname{diag}(s_{11},0)\ (s_{11}>0)\)，故 \((-b_T)-(-b_D)\le 0\)：一元二次式 \(U(x)\) 首项 \(A=(-b_T)-(-b_D)\le 0\)，其负集 \(\{U<0\}\) 必延伸至 \(-\infty\) 或 \(+\infty\)，互不相交的非空负桥分支至多两条。
* 若 \(S_D\) 右下角为正，归一为 \(S_D=\begin{pmatrix}\mu_D^2+v_D & \mu_D \\ \mu_D & 1\end{pmatrix}\ (v_D\ge 0)\)，则 \(U(\mu_D)+v_D A\le 0\)：当 \(A>0\) 且存在负分支时，\(U(\mu_D)\le -v_D A\le 0\)，整条有界开负弧的闭包必包含 \(\mu_D\)（严格化微扰 \(L_\kappa(S)=S+\kappa\operatorname{tr}(S)I\) 与 \(-d_H\mapsto -d_H-\eta\|(-b_H,-c_H,a_H)\|^2\) 同 [38gk §2](38gk_exposed_quadratic_moments_and_strong_nets.md)，因三次下方域无需 \(q_H>0\) 非空性约束，对任意实系数均无条件合法！），故 \(\mu_D\pm\sqrt{v_D}\) 两根固定方向必严格刺中每条非空桥负弧。

由 [38bz §3](38bz_kinetic_sections_and_concave_shape_graphs.md) 的桥区间计数，\(\mathcal F'\) 在全平面实现的不同恰二列对数为 \(O(|\mathcal F'|)\)；有理点克隆平移 \(-d_H\mapsto -d_H+\delta\) 保持 (4) 不变，结合 \(\mathcal P_3\) 的有限 VC 维（\(=4\)）与 [38u §§1–2](38u_primal_nets_from_depth_two_pairs.md) 即得 \(O(1/\varepsilon)\) 原始强网。对一般 \(k\ge 1\)，将每枚 \(D\) 连有向边指向严格超过其探针分数的至多 \(k\) 枚列，任意诱导子图无向平均度 \(\le 2k\)，可 \((2k+1)\)-贪心着色为各自满足 \(k=0\) 的子族并合并强网，得 \(O((k+1)/\varepsilon)\) 原始强网。无四圈表关联界 (1) 与四源 Carathéodory 正定分离证书 (3) 分别将 [38gk §§3–4](38gk_exposed_quadratic_moments_and_strong_nets.md) 中的 \((C_D,q_D,B_D,J_D)\) 逐字替换为 \((a_D,-b_D,-c_D,-d_D)\) 即得。证毕。

**推论 4.2（三类完整三维自由度的 \(O(1/\varepsilon)\) 三次强网子族）。** *以下三类允许三个参数自由变化的三次下方域族均无条件拥有大小 \(O(K/\varepsilon)\)（当 \(K=1\) 时为绝对常数倍 \(O(1/\varepsilon)\)）的原始强 \(\varepsilon\)-网：*
1. **（凸二次项 / 凹反转形状律）** *\(b_E\ge h(a_E)\cdots\) 特别地 \(b_E=h(a_E)\) 取任意固定凸函数 \(h:\mathbb R\to\mathbb R\)（即 \(-b_E=-h(a_E)\) 关于 \(a_E\) 为凹函数，例如 \(b_E=+a_E^2\)），而一次项 \(c_E\in\mathbb R\) 与常数项 \(d_E\in\mathbb R\) 任意自由变化（取无穷探针 \(S_D=\operatorname{diag}(1,0),\ K=1\)）。*
2. **（至多 \(K\) 个拐点横坐标的三次族）** *每条非退化三次曲线的拐点横坐标 \(x_{\mathrm{infl}}(E)=-\frac{b_E}{3a_E}\) 落在至多 \(K\) 个预定位置 \(\{x_1,\dots,x_K\}\subseteq\mathbb R\) 内（允许混入抛物线 \(a_E=0\)，一次项 \(c_E\) 与常数项 \(d_E\) 完全自由）：在第 \(\ell\) 类中 \(b_E=-3x_\ell a_E\) 关于 \(a_E\) 线性（既是凹又是凸！），故每类有 \(O(1/\varepsilon)\) 原始强网，求并得 \(O(K/\varepsilon)\)。*
3. **（边界过至多 \(K\) 个平面锚点的三次族）** *每条边界曲线 \(y=f_E(x)\) 至少经过 \(K\) 个给定平面锚点 \(\{(\mu_1,y_1),\dots,(\mu_K,y_K)\}\) 之一（其余三个自由度任意变化）：若 \(f_E(\mu_\ell)=y_\ell\)，则 \(M_E(\mu_\ell)=(-b_E)\mu_\ell^2+(-c_E)\mu_\ell+(-d_E)=\mu_\ell^3 a_E-y_\ell\) 关于 \(a_E\) 精确仿射，取有限无方差探针 \(S=(\mu_\ell,1)^{\mathsf T}(\mu_\ell,1)\) 即满足 (4)。*

**注记（反向严格凸 \(-b_E=+a_E^2\) 对单点切分的抗性）。** 当 \(b_E=-a_E^2\)（即 \(-b_E=+a_E^2\) 严格凸）时，虽然差多项式 \(f_F(x)-f_E(x)\) 的三实根满足韦达和 \(r_1+r_2+r_3=a_E+a_F\)，但仅按 \(a_E\) 选单点竖直截断 \(x\le\tau(a_E)\) **不能**将左右半支化为 `ABAB`-free：例如取 \(a_E=0,b_E=0\) 与 \(a_F=1,b_F=-1\)，令三根为 \(r_1=-100,\ r_2=-99,\ r_3=200\)（精确满足 \(r_1+r_2+r_3=1\)，对应 \((x+100)(x+99)(x-200)=x^3-x^2-29900x-1980000\)），前两根 \(r_1,r_2\) 可同时滑向 \(-\infty\) 任意远处，在 \((-\infty,\tau(0))\) 内产生 `E-F-E` 并在跨过竖直截断线 \((\tau(0),\tau(1))\) 时补上末尾 `F`，构成长度 \(4\) 的 `EFEF` 交替。这说明三次族的真难度严格集中在 \(\Phi(E)=(a_E,-b_E)\) 呈严格下凸弯曲（或二维振荡）且无共同有限探针支撑的配置上。

### 4.2 免围长连续弦斜率三明治不等式

无需任何 \(>4\) 围长假设，仅凭无四圈性质即可在 \(\Phi(E)=(a_E,-b_E)\) 平面上精确锁定每一个内部假洞与全部真拥有者之间的弦斜率次序。

**定理 4.3（免围长连续弦斜率三明治）。** *设 \((S,\mathcal F)\) 为横坐标严格递增点集 \(x_1<\cdots<x_n\) 与三次下方域族构成的无四圈关联表。对每枚满足 \(|D\cap S|=k\ge 7\) 的列 \(D\)，将其真成员按横坐标递增排为 \(e_{1,D}<e_{2,D}<\cdots<e_{k,D}\)，记特征双端和*
\[
  s_D\ :=\ x_{e_{2,D}}+x_{e_{k-1,D}}.
\]
*则对落入剪裁内部开区间 \(e_{3,D}<p<e_{k-2,D}\) 的每一个假洞 \(p\notin D\)，以及 \(p\) 的**每一枚**真拥有者 \(H\in\mathcal F\)（\(p\in H\)），恒有严格不等式*
\[
  (a_D-a_H)(x_p+s_D)+(b_D-b_H)\ >\ 0.                                             \tag{5}
\]
*特别地，写平面映射 \(\Phi(E)=(a_E,-b_E)\in\mathbb R^2\)：凡存在满足 \(a_{H_L}<a_D<a_{H_R}\) 的左右真拥有者 \(H_L,H_R\ni p\)（包括按 \(a\) 排序紧邻夹住 \(a_D\) 的真拥有者对），必成立严格双侧弦斜率三明治*
\[
  \operatorname{slope}\bigl(\Phi(H_L),\Phi(D)\bigr)
  \ <\ x_p+s_D
  \ <\ \operatorname{slope}\bigl(\Phi(D),\Phi(H_R)\bigr),                        \tag{6}
\]
*且若 \(a_H=a_D\) 则必有 \(b_D>b_H\)。*

**证明。** 固定内部假洞 \(e_{3,D}<p<e_{k-2,D}\)（\(p\notin D\)）与任一真拥有者 \(H\ni p\)（因 \(p\in H\setminus D\)，故 \(H\ne D\)）。由无四圈假设，\(|D\cap H|\le 1\)。在 \(D\) 的首尾各三名真成员 \(e_1<e_2<e_3<p<e_{k-2}<e_{k-1}<e_k\) 中考察两对互不相交的跨侧二元组：
* **偏左对**：\(P_1^-=\{e_1,e_{k-1}\}\) 与 \(P_2^-=\{e_2,e_{k-2}\}\)。四个下标互异故 \(P_1^-\cap P_2^-=\varnothing\)。因 \(|D\cap H|\le 1\)，必存在 \(\{u^-,v^-\}\in\{P_1^-,P_2^-\}\) 使 \(u^-,v^-\in D\setminus H\)，且横坐标之和满足
  \[
    x_{u^-}+x_{v^-}\ \le\ \max(x_{e_1}+x_{e_{k-1}},\,x_{e_2}+x_{e_{k-2}})
    \ <\ x_{e_2}+x_{e_{k-1}}\ =\ s_D.
  \]
* **偏右对**：\(P_1^+=\{e_2,e_k\}\) 与 \(P_2^+=\{e_3,e_{k-1}\}\)。同理 \(P_1^+\cap P_2^+=\varnothing\)，必存在 \(\{u^+,v^+\}\in\{P_1^+,P_2^+\}\) 使 \(u^+,v^+\in D\setminus H\)，且横坐标之和满足
  \[
    x_{u^+}+x_{v^+}\ \ge\ \min(x_{e_2}+x_{e_k},\,x_{e_3}+x_{e_{k-1}})
    \ >\ x_{e_2}+x_{e_{k-1}}\ =\ s_D.
  \]

对任一满足 \(u<p<v\) 且 \(u,v\in D\setminus H,\ p\in H\setminus D\) 的三元组，在 \(u,v\) 处有 \(f_D(x_u)>y_u\ge f_H(x_u)\) 与 \(f_D(x_v)>y_v\ge f_H(x_v)\)（差值严格正），而在 \(p\) 处有 \(f_D(x_p)\le y_p<f_H(x_p)\)（差值严格负）。展开三点二阶差商：
\[
  (f_D-f_H)[x_u,x_p,x_v]
  \ =\ \frac{(f_D-f_H)(x_u)}{(x_u-x_p)(x_u-x_v)}
      +\frac{(f_D-f_H)(x_p)}{(x_p-x_u)(x_p-x_v)}
      +\frac{(f_D-f_H)(x_v)}{(x_v-x_u)(x_v-x_p)}\ >\ 0,
\]
其中三项分母符号依次为 \((+),\ (-),\ (+)\)，与分子同号故三项全严格为正！另一方面，任意三次多项式 \(P(x)=Ax^3+Bx^2+Cx+E\) 恒满足精确差商恒等式 \(P[x_u,x_p,x_v]=A(x_u+x_p+x_v)+B\)。分别代入 \((u^-,v^-)\) 与 \((u^+,v^+)\)，同时得到
\[
  (a_D-a_H)(x_p+x_{u^-}+x_{v^-})+(b_D-b_H)>0,\qquad
  (a_D-a_H)(x_p+x_{u^+}+x_{v^+})+(b_D-b_H)>0.
\]
因 \(x_{u^-}+x_{v^-}<s_D<x_{u^+}+x_{v^+}\)，\(x_p+s_D\) 是两个端点的严格正权凸组合；对上述两严格正仿射值取同一凸组合即无条件导出 (5)（与 \(a_D-a_H\) 的正负或为零无关）。当 \(a_{H_L}<a_D\) 时将 (5) 除以 \(a_D-a_{H_L}>0\)，当 \(a_D<a_{H_R}\) 时除以 \(a_{H_R}-a_D>0\)，整理即得双侧弦斜率三明治 (6)。证毕。

---

## 5. 超越抛物线极限的 \(Z_2(7)\) 真 3-Core 精确有理实现与非对称核边界

结合精确线性规划求解与有理化投影检验，我们对有限射影/仿射配置及未切分 Nivasch 阶 \(3\) 块序列 \(Z_d(m)\) 的普通块子表（[38dk §4](38dk_monotone_interval_chains_and_nivasch_cores.md) 已证未切分普通块本身严格无四圈且保原序 `ABABA`-free）进行了系统剥离与 \(\mathcal P_3\) 实现核验：

1. **`AG(2,3)` 双侧 3-正则无四圈核的精确有理实现**：三阶仿射平面的三族非竖直平行线给出 \(9\) 行 \(9\) 列、\(27\) 条边的双侧 \(3\)-正则无四圈二部图。穷举固定首行后的 \(8!=40{,}320\) 种行排列检出 `ABABA`-free 行序 `(0, 1, 3, 2, 6, 5, 7, 4, 8)`，在等距整数横坐标 \(x_i=i\in\{0,\dots,8\}\) 上获得 \(\mathbb Q\) 上的精确三次实现（\(81/81\) 个有理严格/非严格不等式零误差成立）。相反，四阶射影平面 `PG(2,3)`（\(13\times 13\) 双侧 \(4\)-正则无四圈图）与 `AG(2,5)` 四平行族（\(25\times 20\)）均非 `ABABA`-free。
2. **超越一切抛物线下方域极限的 Nivasch \(Z_2(7)\) 真 3-Core（\(99\times 120\)，\(360\) 边）精确有理实现**：
   * 对任意抛物线下方域族 \(\mathcal P_2=\{y<b x^2+c x+d\}\)（两两边界至多两交），任意 \(n\) 行 \(m\) 列无四圈关联表的总边数严格受限于 \(\max(2n+m,\,n+2m)\)（每列剥除首末真点后不存在 `ABAB` 交替，内部关联退化为无圈星林）。
   * 未切分 Nivasch \(Z_2(7)\) 普通块表（\(381\) 行 \(\times 448\) 列）剥离出的对称 \(3\)-core 精确具有 **\(n=99\) 行、\(m=120\) 列、\(360\) 条真边**（每列度恰为 \(3\)，最小行度 \(\ge 3\)），严格超越抛物线极限 \(\max(2n+m,n+2m)=\max(318,339)=339\)！
   * 在等距有理横坐标 \(x_i=-1+\frac{2i}{98}\in\mathbb Q\)（\(0\le i\le 98\)）上，稀疏线性规划及有理化投影给出了全部 \(99\times 120=11{,}880\) 个不等式零误差成立的精确有理三次实现；由 [38ae](38ae_one_smooth_shape_curve_contains_all_cubic_traces.md) 的光滑形状曲线嵌入定理，该 \(99\times 120\) 超抛物线 3-core 同时可由任意窄单桶 \((1+\eta)\)-胖近圆开椭圆精确实现。此外，在该实现表上实测定理 3.2(2) 的下首项薄皮锁突破真旗数仅为 \(3\ll 6n-12=582\)（\(360\) 枚真旗中有 \(357\) 枚被严格锁定在边界薄皮层内）。
3. **非对称核阶梯与对称 4-Core 规模门槛**：
   * 单层 \(Z_2(m)\)（列普通度恒为 \(3\)）的非对称 \((r_{\min},c_{\min})\)-core 呈现清晰阶梯：\(m\le 6\) 时 \((3,3)\)-core 为空；\(m=7\) 首次出现非空 \((3,3)\)-core \((99,120)\)；\(m=8\) 的 \((3,3)\)-core 为 \((329,480)\)（与 \(Z_3(3)=Z_2(8)\circ Z_3(2)\) 的 \(3\)-core 完全重合），但 \((4,3)\)-core 仍为空；直至 **\(m=9\)** 才首次出现非空 \((4,3)\)-core \((349,560)\)（含 \(280\) 个最大宽度为 \(4\) 的特殊块，其中 \(278\) 个紧邻双侧 \(\ge 4\) 度存活普通行）。
   * 由于 Nivasch 替换每次仅向子模块单个特殊端口邻行注入 \(1\) 枚外层字母，在三层部分端口复合 \(Z_2(9)\circ_{\mathrm{partial}}Z_2(3)^2\circ_{\mathrm{partial}}Z_3(2)\)（\(1{,}278{,}450\) 行 \(\times 319{,}744\) 列）以内，对称 \((4,4)\)-core 恒为空集；由 \((4,3)\)-core 级联构造首个非空对称 \(4\)-core 需四层饱和嵌套（规模量级 \(\gtrsim 280^3\approx 2.2\times 10^7\)）。

这把开放问题 2b 的剩余决胜点进一步压缩为：在四维参数空间中，同时结合定理 3.2 的 \(6n-12\) 零误标薄皮锁、[38gk §§5–6](38gk_exposed_quadratic_moments_and_strong_nets.md) 的同轴比四源严格内包收缩矩阵与定理 4.3 的连续弦斜率三明治，证明四维二次锥面/三次线性系无法支撑上述超大规模多尺度对称高核的四源严格内包级联，或反之在其上实现无界最小度。
