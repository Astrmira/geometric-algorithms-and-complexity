# 自由三次走廊的局部穿插参与度消去、半凸数据弧弯曲锥坍缩与单尺度耦合双核的微口袋双墙禁闭定理

本页承接 [38gs](38gs_unified_scale_coupled_cores_all_binary_laws_and_corridor_splines.md)。§1 给出固定走廊的支配界、单区间的五点充要判据和半凸弧的游程界。§2 给出两个耦合核的尺度分解与差商不等式。§3 在原表无四圈时控制固定假洞两侧的真点位置与局部容量。

[38gu](38gu_corridor_cost_fragmentation_and_pocket_checks.md) 证明最坏走廊段数与全域三次上包络复杂度同阶，给出共振区总游程数二次的例子及三步口袋不自动层流的有理实例。以下结论均未将这些附加条件作为已证事实。

[38gv](38gv_affine_envelope_deletions_and_scale_free_coupled_kernels.md) 进一步在 §2 两个指定核上消去跨度依赖，给出 \(22n+98m\) 以及两侧线性强网。

---

## 1. 全四维 \(\mathcal P_3\) 自由三次走廊的局部参与度精确消去、五点分裂锁与半凸数据弧弯曲锥

设 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\) 为任意 \(m\) 条实系数三次多项式，点态第 \(j\) 大值记为 \(f_{(1)}(x)\ge f_{(2)}(x)\ge\cdots\ge f_{(m)}(x)\)。

**定理 1.1（自由三次走廊的贯穿段剥离与局部穿插参与度 \(2\)-区间精确贪心消去定理）。** *设 \(1\le r\le k\le m\) 为任意两个深度整数，\(\mathbb R=\bigcup_{\sigma=1}^S I_\sigma\) 为实轴到 \(S\ge 1\) 个非空连通区间的划分，且在每段 \(I_\sigma\) 上存在**任意一条自由三次多项式** \(P_\sigma\in\mathbb R[x]_{\le 3}\)（无需属于 \(\operatorname{conv}(\mathcal F)\)，亦无需在分界点处连续），满足走廊夹置条件*
\[
  f_{(k)}(x)\ \le\ P_\sigma(x)\ \le\ f_{(r)}(x)\qquad(\forall x\in I_\sigma).
\]
*将段下标集 \(\{1,\dots,S\}\) 划分为两类：*
* **贯穿段集 \(\Sigma_{\mathrm{span}}\)**：*存在某条原曲线 \(f_\sigma^*\in\mathcal F\) 在整个 \(I_\sigma\) 上恒满足 \(f_\sigma^*(x)\ge P_\sigma(x)\)；*
* **纯穿插段集 \(\Sigma_{\mathrm{cross}}:=\{1,\dots,S\}\setminus\Sigma_{\mathrm{span}}\)**。令 \(\mathcal M_\sigma^{\mathrm{hit}}=\{f\in\mathcal F:\exists x\in I_\sigma,\ f(x)\ge P_\sigma(x)\}\)，记 \(m_\sigma^{\mathrm{cross}}=|\mathcal M_\sigma^{\mathrm{hit}}|\)。相切的孤立点也计为触及，未取到的上确界不计。

*则存在原三次曲线子集 \(\mathcal N\subseteq\mathcal F\)，在整条实轴 \(\mathbb R\) 上处处满足 \(\max_{f\in\mathcal N}f(x)\ge f_{(k)}(x)\)，且其规模满足**零余项精确上界**：*
\[
  |\mathcal N|\ \le\ |\Sigma_{\mathrm{span}}|\ +\ \sum_{\sigma\in\Sigma_{\mathrm{cross}}}\left\lfloor\frac{2\,m_\sigma^{\mathrm{cross}}}{r}\right\rfloor\ \le\ S\ +\ \frac{2}{r}\sum_{i=1}^m \operatorname{deg}_{\mathrm{cross}}(f_i),
\]
*其中 \(\operatorname{deg}_{\mathrm{cross}}(f_i):=\bigl|\{\sigma\in\Sigma_{\mathrm{cross}}:f_i\in\mathcal M_\sigma^{\mathrm{hit}}\}\bigr|\) 为曲线 \(f_i\) 的纯穿插走廊参与度。*

**证明。**
1. 对每一贯穿段 \(\sigma\in\Sigma_{\mathrm{span}}\)，直接选取单元素集 \(\mathcal N_\sigma:=\{f_\sigma^*\}\subseteq\mathcal F\)，则 \(|\mathcal N_\sigma|=1\) 且在 \(I_\sigma\) 上恒有 \(f_\sigma^*(x)\ge P_\sigma(x)\ge f_{(k)}(x)\)。
2. 对每一纯穿插段 \(\sigma\in\Sigma_{\mathrm{cross}}\)，考察真触及集 \(\mathcal M_\sigma^{\mathrm{hit}}=\{f\in\mathcal F:U_{f,\sigma}\ne\varnothing\}\)，其中 \(U_{f,\sigma}:=\{x\in I_\sigma:f(x)\ge P_\sigma(x)\}\)。因 \(\sigma\notin\Sigma_{\mathrm{span}}\)，对每条 \(f\in\mathcal M_\sigma^{\mathrm{hit}}\) 必有 \(U_{f,\sigma}\subsetneq I_\sigma\)，故三次差多项式 \(g_f:=f-P_\sigma\in\mathbb R[x]_{\le 3}\) 不恒等于零（\(g_f\not\equiv 0\)）且由介值定理在 \(I_\sigma\) 内至少有一个实根。任意非零三次实多项式在 \(\mathbb R\) 上至多有 \(3\) 个实根，其实轴非负集 \(\{x\in\mathbb R:g_f(x)\ge 0\}\) 至多由 \(2\) 个连通闭区间（含单点及无界区间）组成；与连通区间 \(I_\sigma\) 相交后，\(U_{f,\sigma}\) 的极大连通分量个数 \(\beta_\sigma(f)\) **严格满足 \(1\le\beta_\sigma(f)\le 2\)**。
3. 将所有 \(f\in\mathcal M_\sigma^{\mathrm{hit}}\) 的非负集 \(U_{f,\sigma}\) 拆成各自的 \(\beta_\sigma(f)\le 2\) 个极大连通子区间，得一维单区间族 \(\mathcal J_\sigma=\{J_1,\dots,J_{L_\sigma}\}\)，其总个数满足 \(L_\sigma=\sum_{f\in\mathcal M_\sigma^{\mathrm{hit}}}\beta_\sigma(f)\le 2m_\sigma^{\mathrm{cross}}\)。对任意一点 \(x\in I_\sigma\)，因 \(P_\sigma(x)\le f_{(r)}(x)\)，至少存在 \(r\) 条互异原曲线 \(f\in\mathcal F\) 满足 \(f(x)\ge f_{(r)}(x)\ge P_\sigma(x)\)；这 \(r\) 条曲线均属于 \(\mathcal M_\sigma^{\mathrm{hit}}\)，且因同一曲线的不同连通分量互不相交，点 \(x\) 被 \(\mathcal J_\sigma\) 中**至少 \(r\) 个互异单区间**同时覆盖！
4. 为严格处理 \(I_\sigma\) 可能为开区间或无界射线的情形，收集有限集 \(\{f-P_\sigma:f\in\mathcal M_\sigma^{\mathrm{hit}}\}\) 在 \(I_\sigma\) 内的全体实根（总数 \(\le 3m_\sigma^{\mathrm{cross}}<\infty\)）。这有限个实根将连通区间 \(I_\sigma\) 切分为有限个（设为 \(N\le 6m_\sigma^{\mathrm{cross}}+1\) 个）按实轴自然顺序严格排列的原子胞腔 \(C_1<C_2<\cdots<C_N\)（每个 \(C_u\) 为单点根或去掉根后的无根区间，保留属于原段的端点）。在每个原子胞腔 \(C_u\) 上，每条差多项式 \(f-P_\sigma\) 的符号恒定不变，故每个连通分量 \(J\in\mathcal J_\sigma\) 精确对应离散全序集 \(\{1,\dots,N\}\) 上的一个非空离散闭区间 \([a_J,b_J]\)（\(1\le a_J\le b_J\le N\)），且每个离散位置 \(u\in\{1,\dots,N\}\) 均被至少 \(r\) 个区间覆盖。
5. 在 \(\{1,\dots,N\}\) 上执行左到右最右端点贪心选择：令 \(u_1:=1\)；在第 \(s\) 步（\(s\ge 1\)），在所有覆盖当前最左未覆盖位置 \(u_s\) 的区间集 \(\mathcal C_s:=\{J\in\mathcal J_\sigma:a_J\le u_s\le b_J\}\)（满足 \(|\mathcal C_s|\ge r\)）中选取右端点 \(b_J\) 最大的区间 \(J^{(s)}=[a^{(s)},b^{(s)}]\)。若 \(b^{(s)}=N\) 则算法终止（共执行 \(t_\sigma:=s\) 步）；否则置 \(u_{s+1}:=b^{(s)}+1\) 继续。注意对任意 \(1\le s<s'\le t_\sigma\)，凡属于 \(\mathcal C_s\) 的区间均满足 \(b_J\le b^{(s)}<b^{(s)}+1\le u_{s'}\le b_{J'}\)（\(\forall J'\in\mathcal C_{s'}\)），故 **\(\mathcal C_1,\mathcal C_2,\dots,\mathcal C_{t_\sigma}\subseteq\mathcal J_\sigma\) 两两互不相交**！由此立得
   \[
     r\cdot t_\sigma\ \le\ \sum_{s=1}^{t_\sigma}|\mathcal C_s|\ \le\ |\mathcal J_\sigma|\ =\ L_\sigma\ \le\ 2\,m_\sigma^{\mathrm{cross}}
     \quad\Longrightarrow\quad
     t_\sigma\ \le\ \left\lfloor\frac{2\,m_\sigma^{\mathrm{cross}}}{r}\right\rfloor!
   \]
   将选出的 \(t_\sigma\) 个单区间所属的原曲线记为 \(\mathcal N_\sigma\subseteq\mathcal M_\sigma^{\mathrm{hit}}\)，则 \(|\mathcal N_\sigma|\le t_\sigma\le\lfloor 2m_\sigma^{\mathrm{cross}}/r\rfloor\)，且 \(I_\sigma=\bigcup_{u=1}^N C_u\subseteq\bigcup_{f\in\mathcal N_\sigma}U_{f,\sigma}\)，即在 \(I_\sigma\) 上处处有 \(\max_{f\in\mathcal N_\sigma}f(x)\ge P_\sigma(x)\ge f_{(k)}(x)\)。令 \(\mathcal N:=\bigcup_{\sigma=1}^S\mathcal N_\sigma\) 并对段求和即得全部结论。证毕。\(\square\)

接下来刻画单个区间 \(J\) 何时被迫发生走廊分裂：

**定理 1.2（自由三次走廊 \([f_{(k)},f_{(r)}]\) 的五点 Farkas–Helly 分裂充要判据与 \(\Omega(k)\) 深度滑落锁）。** *设 \(\mathcal F=\{f_1,\dots,f_m\}\subset\mathbb R[x]_{\le 3}\)，\(1\le r\le k\le m\)，\(J=[a,b]\subset\mathbb R\) 为任意紧致闭区间。*
1. **（五点分裂充要判据）** *区间 \(J\) 上**不存在**自由三次多项式 \(P\in\mathbb R[x]_{\le 3}\) 满足 \(f_{(k)}(x)\le P(x)\le f_{(r)}(x)\)（\(\forall x\in J\)），**当且仅当**存在 \(J\) 中 \(5\) 个严格递增点 \(u_0<u_1<u_2<u_3<u_4\)（记四阶差商权重为 \(w_s:=\prod_{q\ne s}(u_s-u_q)^{-1}\)，满足 \(w_0,w_2,w_4>0>w_1,w_3\)），触发下列两类四阶变差超载之一：*
   * **（偶峰超载 `Obs+`）** \(w_0 f_{(k)}(u_0)+w_2 f_{(k)}(u_2)+w_4 f_{(k)}(u_4) > |w_1|f_{(r)}(u_1)+|w_3|f_{(r)}(u_3)\)；
   * **（奇峰超载 `Obs-`）** \(|w_1|f_{(k)}(u_1)+|w_3|f_{(k)}(u_3) > w_0 f_{(r)}(u_0)+w_2 f_{(r)}(u_2)+w_4 f_{(r)}(u_4)\)。
2. **（五点 Gale–Radon 深度滑落铁律）** *对 \(s\in\{0,1,2,3,4\}\)，记上 \(k\)-层集 \(E_s:=\{f\in\mathcal F:f(u_s)\ge f_{(k)}(u_s)\}\)（\(|E_s|\ge k\)）与严格超 \(r\)-层集 \(O_s:=\{f\in\mathcal F:f(u_s)>f_{(r)}(u_s)\}\)（\(|O_s|\le r-1\)）。则：*
   * *在 `(Obs+)` 下，无条件有 \(E_0\cap E_2\cap E_4\subseteq O_1\cup O_3\)，故 **\(|E_0\cap E_2\cap E_4|\le 2r-2\)**（特例 \(r=1\) 时 **\(E_0\cap E_2\cap E_4=\varnothing\)**；当 \(r=\lfloor k/4\rfloor\) 时，\(E_0\) 中**至少有 \(k-2r+2>\frac{k}{2}\) 条曲线**在 \(u_2\) 或 \(u_4\) 处跌出上 \(k\)-层！）；*
   * *在 `(Obs-)` 下，无条件有 \(E_1\cap E_3\subseteq O_0\cup O_2\cup O_4\)，故 **\(|E_1\cap E_3|\le 3r-3\)**（特例 \(r=1\) 时 **\(E_1\cap E_3=\varnothing\)**；当 \(r=\lfloor k/4\rfloor\) 时，\(E_1\) 中**至少有 \(k-3r+3>\frac{k}{4}\) 条曲线**在 \(u_3\) 处跌出上 \(k\)-层！）。*

**证明。**
1. 若 \(J\) 退化为单点，常数插值即可，以下设 \(a<b\)。对每个 \(x\in J\)，令 \(K_x:=\{(A,B,C,D)\in\mathbb R^4:f_{(k)}(x)\le Ax^3+Bx^2+Cx+D\le f_{(r)}(x)\}\)。每个 \(K_x\) 是 \(\mathbb R^4\) 中两条平行闭半空间的交（闭凸集）。若全体 \(\{K_x:x\in J\}\) 的交为空：先任取 \(J\) 内 \(4\) 个互异点 \(x_1<x_2<x_3<x_4\)，因 \(4\) 阶 Vandermonde 矩阵可逆且在每个 \(x_j\) 上区间 \([f_{(k)}(x_j),f_{(r)}(x_j)]\) 有界，四点交集 \(K_0:=\bigcap_{j=1}^4 K_{x_j}\) 是 \(\mathbb R^4\) 中的**紧致凸集（可能退化的四维平行多面体）**！又因 \(f_{(k)},f_{(r)}\) 在 \(J\) 上连续，若对 \(J\) 的每个至多 \(5\) 点子集均有非空交，则按 Helly 定理（\(\mathbb R^4\) 中Helly 数为 \(4+1=5\)）一切有限子族交集非空，由 \(K_0\) 紧致性知 \(\bigcap_{x\in J}K_x=\bigcap_{x\in J}(K_x\cap K_0)\ne\varnothing\)。故 \(\bigcap_{x\in J}K_x=\varnothing\) 当且仅当存在至多 \(5\) 个点无公共三次插值；而 \(\le 4\) 个互异点总可由拉格朗日三次插值精确取 \(P(u_s)=f_{(k)}(u_s)\in[f_{(k)}(u_s),f_{(r)}(u_s)]\)，故必恰为 \(5\) 个严格递增点 \(u_0<u_1<u_2<u_3<u_4\)。在五点上，\((y_0,\dots,y_4)\in\mathbb R^5\) 为三次多项式求值向量当且仅当 \(\sum_{s=0}^4 w_s y_s=0\)；超矩形 \(\prod_{s=0}^4[f_{(k)}(u_s),f_{(r)}(u_s)]\) 在线性泛函 \(\sum_{s=0}^4 w_s y_s\) 下的值域闭区间恰为
   \[
     \left[\,\sum_{s\in\{0,2,4\}}w_s f_{(k)}(u_s) - \sum_{s\in\{1,3\}}|w_s|f_{(r)}(u_s),\quad \sum_{s\in\{0,2,4\}}w_s f_{(r)}(u_s) - \sum_{s\in\{1,3\}}|w_s|f_{(k)}(u_s)\,\right],
   \]
   该闭区间不含 \(0\) 当且仅当左端点 \(>0\)（即 `Obs+`）或右端点 \(<0\)（即 `Obs-`）！
2. 对任意原曲线 \(f\in\mathcal F\subset\mathbb R[x]_{\le 3}\)，恒有 \(\sum_{s\in\{0,2,4\}}w_s f(u_s)=\sum_{s\in\{1,3\}}|w_s|f(u_s)\)。在 `(Obs+)` 下，若 \(f\in(E_0\cap E_2\cap E_4)\setminus(O_1\cup O_3)\)，则左端 \(\ge\sum_{s\in\{0,2,4\}}w_s f_{(k)}(u_s)>\sum_{s\in\{1,3\}}|w_s|f_{(r)}(u_s)\ge\) 右端，矛盾！故 \(E_0\cap E_2\cap E_4\subseteq O_1\cup O_3\)。`(Obs-)` 完全对称。证毕。\(\square\)

最后我们将上述一维区间消去机制与半凸二阶导数比较结合，推进 [38av](38av_compact_semiconvex_data_and_query_arcs.md) 的半凸数据弧椭圆问题：

**定理 1.3（[38av] 半凸数据弧椭圆的连通碎裂度精确抽样界与反半凸斜率锥伪圆盘坍缩定理）。** *设 \(\Gamma_f=\{(x,f(x)):x\in[0,1]\}\) 为 [38av](38av_compact_semiconvex_data_and_query_arcs.md) 的固定半凸数据弧，满足存在常数 \(K_0>0\) 使 \(g(x):=f(x)+K_0 x^2\) 在 \([0,1]\) 上为凸函数。设 \(\mathcal E=\{E_1,\dots,E_m\}\) 为任意非退化轴平行开椭圆族，其中 \(E_i=\{(x,y):\frac{(x-h_i)^2}{a_i^2}+\frac{(y-k_i)^2}{b_i^2}<1\}\)，记轴比平方参数为 \(s_i:=b_i^2/a_i^2>0\)。*
1. **（连通弧碎裂度精确贪心界）** *对 \(\Gamma_f\) 上任意有限点集 \(S\) 与任意 \(1\le k\le m\)，记 \(\beta_S(E_i)\) 为点迹 \(E_i\cap S\) 按横坐标排序的极大连续游程数（恒有 \(\beta_S(E_i)\le\beta(E_i\cap\Gamma_f)\)，后者为开集 \(E_i\cap\Gamma_f\) 的连通弧分量数）。则存在子集 \(\mathcal N\subseteq\mathcal E\) 击中 \(S\) 中一切深度 \(\ge k\) 的点，且满足*
   \[
     |\mathcal N|\ \le\ \left\lfloor\frac{1}{k}\sum_{i=1}^m\beta_S(E_i)\right\rfloor!
   \]
2. **（反半凸斜率锥内的严格二交伪圆盘坍缩与 \(O(1/\varepsilon)\) 强网）** *若椭圆子族 \(\mathcal E_{\mathrm{cone}}\) 中任意两枚异列 \(E_i,E_j\) 只要 \(k_i\ne k_j\) 即满足**反半凸斜率锥条件***
   \[
     \frac{s_i - s_j}{2\,(k_i - k_j)}\ <\ -K_0
     \qquad\Bigl(\text{例如 }s_E\text{ 为 }k_E\text{ 的Lipschitz递减函数且差商 }<-2K_0\Bigr),
   \]
   *则无论半凸弧 \(f(x)\) 在多短的区间内出现多剧烈的正二阶导数尖峰，\(\mathcal E_{\mathrm{cone}}\) 中任意两列的比较函数之差除恒等外至多有两个零点（迹交替长度 \(\le 3\)，零 `ABAB` 交错），故限制在 \(\Gamma_f\) 上构成一维双交伪圆盘族，满足无四圈纯线性关联界且无条件拥有**绝对常数 \(O(1/\varepsilon)\) 原始与对偶强 \(\varepsilon\)-网**！因而在一般查询族中，\(\Gamma_f\) 上任意两列的四交替只能发生在共振扇区 \(|s_i-s_j|\le 2K_0|k_i-k_j|\) 或正向锥 \(\frac{s_i-s_j}{2(k_i-k_j)}>K_0\) 内。*

**证明。**
1. 将每枚 \(E_i\cap S\) 拆为 \(\beta_S(E_i)\) 个离散闭区间游程，总游程数为 \(\sum_{i=1}^m\beta_S(E_i)\)。在重数据点子集 \(S_{\ge k}=\{p\in S:\deg_{\mathcal E}(p)\ge k\}\) 上按定理 1.1 第 5 步执行左到右最右端点贪心选择，每步计入至少 \(k\) 个此前未计费的游程，立得 \(|\mathcal N|\le\lfloor\frac{1}{k}\sum_{i=1}^m\beta_S(E_i)\rfloor\)。
2. 对任意 \((x,f(x))\in\Gamma_f\)，\((x,f(x))\in E_i\iff\Phi_i(x)>f(x)^2\)，其中 \(\Phi_i(x):=2k_i f(x)-s_i x^2+2s_i h_i x+(b_i^2-s_i h_i^2-k_i^2)\)。对任意两列 \(E_i,E_j\in\mathcal E_{\mathrm{cone}}\)，考察示性差函数 \(\Delta_{ij}(x):=\Phi_i(x)-\Phi_j(x)\)：
   * 若 \(k_i=k_j\)：\(f(x)\) 项完全消去，\(\Delta_{ij}(x)=-(s_i-s_j)x^2+2(s_i h_i-s_j h_j)x+C_{ij}\) 为次数 \(\le 2\) 的实多项式；若 \(\Delta_{ij}\equiv 0\) 则两集合在 \(\Gamma_f\) 上相等（零交替），否则在 \(\mathbb R\) 上至多有 \(2\) 个实根，对称差至多 \(3\) 段交替！
   * 若 \(k_i\ne k_j\)：不妨设 \(k_i>k_j\)（反之交换下标并取 \(-\Delta_{ij}\)）。代入 \(f(x)=g(x)-K_0 x^2\)，得
     \[
       \frac{\Delta_{ij}(x)}{2(k_i-k_j)}\ =\ g(x) - \Bigl(K_0 + \frac{s_i-s_j}{2(k_i-k_j)}\Bigr)x^2 + \alpha_{ij}x + \beta_{ij}.
     \]
     由反半凸斜率锥条件 \(\frac{s_i-s_j}{2(k_i-k_j)}<-K_0\)，系数 \(\lambda_{ij}:=-\bigl(K_0+\frac{s_i-s_j}{2(k_i-k_j)}\bigr)>0\) **严格为正**！因 \(g(x)\) 在 \([0,1]\) 上凸，而 \(\lambda_{ij}x^2+\alpha_{ij}x+\beta_{ij}\)（\(\lambda_{ij}>0\)）在 \([0,1]\) 上**严格凸**，二者之和 \(\frac{\Delta_{ij}(x)}{2(k_i-k_j)}\) 在 \([0,1]\) 上是**严格凸连续函数**！任何一维严格凸函数在 \([0,1]\) 上至多有 \(2\) 个零点，严格负集 \(\{\Delta_{ij}<0\}\) 为单个开区间，严格正集至多为两段开区间，故任意有限点集上的迹对称差绝对不可能出现 `ABAB` 四交替！在无四圈输入上，[38gs 定理 2.1 的有序弦引理](38gs_unified_scale_coupled_cores_all_binary_laws_and_corridor_splines.md) 给出 \(2n+3m\) 的关联上界。按 [38x §1](38x_duality_of_linear_strong_nets.md) 的抽取论证即可推出两侧线性强网。具体说，固定该有限查询族，先微缩半轴（保持轴比）取得严格余量。数据可沿图克隆，查询可在保持中心及轴比时微调公共缩放克隆。反半凸锥条件不变，两侧 VC 维由椭圆的定维提升有界。故若任一侧无统一线性界，抽取会给出两侧最小度任意大的无四圈表，与上述关联界矛盾。证毕。

---

## 2. 双核 \(\mathcal Q_{4,2,1}/\mathcal C_{3,2,1}\) 的 \(Z=X^2\) 凸化母函数、双端半无界尺度纯线性坍缩与三体桥接锁

现在转向战线 A 与战线 B 统一收束的三参数单尺度耦合双核
\[
  \mathcal Q_{4,2,1}=\bigl\{Y<-s^2 X^4+bX^2-sX+d:X>0,s>0\bigr\},\qquad
  \mathcal C_{3,2,1}=\bigl\{Y<-s^2 X^3+bX^2-sX+d:X>0,s>0\bigr\}.
\]

**定理 2.1（双核 \(Z=X^2\) 无量纲凸化母函数表示与双端半无界尺度 \((0,c_{\mathrm{low}})\cup[c_{\mathrm{high}},\infty)\) 的纯线性无四圈坍缩）。**
1. **（\(Z=X^2\) 严格下凸母函数与全正半轴纯幂三阶导数）** *在仅依赖物理点自身、与查询列无关的保序严格单调双射 \((Z,Y):=(X^2,Y)\in(0,\infty)\times\mathbb R\) 下，双核精确化归为二维平面上的**仿射直线减无量纲缩放母函数半平面** \(E_{(s,b,d)}=\{(Z,Y)\in(0,\infty)\times\mathbb R:Y<h_E(Z):=bZ+d-\Phi_s(Z)\}\)，其中*
   \[
     \Phi_s^{\mathcal Q}(Z) = s^{2/3}\phi_{\mathcal Q}(s^{2/3}Z),\ \ \phi_{\mathcal Q}(u):=u^2+\sqrt u;\qquad
     \Phi_s^{\mathcal C}(Z) = s^{1/2}\phi_{\mathcal C}(sZ),\ \ \phi_{\mathcal C}(u):=u^{3/2}+\sqrt u.
   \]
   *在内域 \(0<X<\tau_E\)（\(\mathcal Q_{4,2,1}\) 取 \(\tau_E=\frac{1}{8}s^{-1/3}\)，\(\mathcal C_{3,2,1}\) 取 \(\tau_E=\frac{1}{8}s^{-1/2}\)）上，边界曲线 \(Y=h_E(Z)\) 在 \((Z,Y)\) 平面上**处处严格下凸**：\(h_E''(Z)=\frac{s}{4X^3}-2s^2>+126s^2>0\)（于 \(\mathcal Q_{4,2,1}\)）及 \((h_E^{\mathcal C})''(Z)=\frac{s}{4X^3}(1-3sX^2)>\frac{61}{64}\frac{s}{4X^3}>0\)（于 \(\mathcal C_{3,2,1}\)）；且 \(\mathcal Q_{4,2,1}\) 在**整个正半轴 \(Z\in(0,\infty)\)** 上的三阶导数恒为与 \((b,d)\) 及二次项 \(-s^2 Z^2\) 完全无关的纯单项负幂律 \(h_E'''(Z)\equiv-\frac{3}{8}sZ^{-5/2}<0\)！*
2. **（双端半无界尺度族跨无穷多层级的纯线性无四圈坍缩）** *设 \(S\subset[X_{\min},X_{\max}]\times\mathbb R\)（\(0<X_{\min}\le X_{\max}<\infty\)，记横坐标跨度 \(\Delta_X:=X_{\max}/X_{\min}\)）为任意 \(n\) 点集，\(\mathcal F\) 为双核中尺度 \(s_E\in(0,\infty)\) **完全无界**的任意 \(m\) 列族，使得 \((S,\mathcal F)\) 无四圈。将 \(\mathcal F\) 按物理点集边界切分为三部分：*
   * **超小尺度半无界族 \(\mathcal F_{\mathrm{low}}:=\{E\in\mathcal F:\tau_E>X_{\max}\}\)**（即 \(\mathcal Q_{4,2,1}\) 中 \(0<s_E<\frac{1}{512 X_{\max}^3}\)，或 \(\mathcal C_{3,2,1}\) 中 \(0<s_E<\frac{1}{64 X_{\max}^2}\)，跨越无穷多个指数尺度层直达 \(0^+\)！）：*在 \(S\) 上任意两列严格零 `ABAB` 四交替（构成双伪圆盘族，拥有**绝对常数 \(O(1/\varepsilon)\) 原始与对偶强 \(\varepsilon\)-网**），且对互异横坐标按 38gs 的规则剥除每列首末各三点后，以倒数第二真点为尾锚 \(R_E^{(2)}\) 非减排序的单段横竖网格 \(100\%\) 零伪交点，满足**跨无穷小尺度的严格纯线性无四圈关联界***
     \[
        I(S,\mathcal F_{\rm low})\le 2n+3|\mathcal F_{\rm low}|.
     \]
   * **超大尺度半无界族 \(\mathcal F_{\mathrm{high}}:=\{E\in\mathcal F:\tau_E^*\le X_{\min}\}\)**（即 \(\mathcal Q_{4,2,1}\) 中 \(s_E\ge\frac{1}{16 X_{\min}^3}\)，或 \(\mathcal C_{3,2,1}\) 中 \(s_E\ge\frac{1}{6 X_{\min}^2}\)，跨越无穷多个指数尺度层直达 \(+\infty\)！）：*在 \(S\) 上单色私有弦严格零交错，拥有**绝对常数 \(O(1/\varepsilon)\) 原始强 \(\varepsilon\)-网**且无四圈关联数满足 \(I(S,\mathcal F_{\mathrm{high}})\le 2n+3|\mathcal F_{\mathrm{high}}|\)！*
   * **依赖跨度的过渡带合成界**：*中间过渡区 \(\mathcal F_{\mathrm{mid}}:=\mathcal F\setminus(\mathcal F_{\mathrm{low}}\cup\mathcal F_{\mathrm{high}})\) 仅跨越有限个 \(\Gamma\)-倍宽尺度带（带数 \(K_{\mathrm{mid}}(\Delta_X)\le 1+\bigl\lceil\frac{p\ln\Delta_X+\ln 32}{\ln\Gamma}\bigr\rceil=O(1+\log(2+\Delta_X))\)，其中 \(\mathcal Q_{4,2,1}\) 取 \(p=3,\Gamma=(8\sqrt2-1)^3>1097\)，\(\mathcal C_{3,2,1}\) 取 \(p=2,\Gamma=\frac{961}{4}=240.25\)），从而全无界尺度无四圈总关联数满足如下上界*
     \[
        I(S,\mathcal F)\le (4+20K_{\rm mid}(\Delta_X))n+30m.
     \]

**证明。**
(1) 直接对 \(Z=X^2\) 求导：\((Z^2)'''=0\)，\((Z)''=(1)''=0\)，\((-s Z^{1/2})''=+\frac{1}{4}s Z^{-3/2}=\frac{s}{4X^3}\)，\((-s Z^{1/2})'''=-\frac{3}{8}s Z^{-5/2}\)；代入 \(X<\frac{1}{8}s^{-1/3}\implies X^3<\frac{1}{512s}\) 及 \(X<\frac{1}{8}s^{-1/2}\implies sX^2<\frac{1}{64}\) 即得严格正二阶导下界。

(2) 在小尺度族上，全体横坐标都小于各列的内域阈值。两列若有四个交替私点，由 [38gs 定理 2.1 第 2 步](38gs_unified_scale_coupled_cores_all_binary_laws_and_corridor_splines.md) 必有 \(r_3>\gamma\tau_A>X_{\max}\)，矛盾。网格中若有假洞及尾锚不小于宿主的右拥有者，38gs 第 1 步给出右拥有者最末真点大于 \(\gamma\tau_D\)，同样矛盾。大尺度族上，全部点均位于共振外半轴，38gs 第 3 步排除了私点四交替。两端分别用有序弦引理得 \(2n+3m_{\rm end}\)。端点相等的行可以在判定全严格后沿横坐标向右微扰，保持每一列的归属。两端的强网推论按定理 1.3 的抽取论证，克隆查询时只微调常数项。对中段，\(s_{\max}/s_{\min}\le32\Delta_X^p\)，由 38gs 的 \(20n+30m_{\rm band}\) 逐带相加即得。证毕。

下面给出全平面任意四点三列发生循环包含/排除时的精确三体差商阻塞：

**定理 2.2（双核四点三列五项循环二阶差商桥接不等式）。** *在双核 \(\mathcal Q_{4,2,1}\) 或 \(\mathcal C_{3,2,1}\) 中，设 \(0<X_a<X_b<X_c<X_d\)（记 \(Z_i:=X_i^2\)）为四个严格递增正横坐标点，\(A,B,C\) 为任意三枚列（尺度分别为 \(s_A,s_B,s_C>0\)）。若四点满足如下 \(5\) 个关联条件（无需全局无四圈假设）：*
\[
  a\in C\setminus A,\qquad b\in A\setminus(B\cup C),\qquad c\in B\setminus A,\qquad d\in C\setminus B,
\]
*则必严格成立**三体二阶差商桥接不等式**：*
\[
  (Z_d - Z_a)\,C_{abd}\,(s_C - s_A)\bigl(s_C + s_A - \Sigma(a,b,d)\bigr)
  \;+\;
  (Z_d - Z_c)\,C_{bcd}\,(s_A - s_B)\bigl(s_A + s_B - \Sigma(b,c,d)\bigr)
  \ <\ 0,
\]
*其中在 \(\mathcal Q_{4,2,1}\) 中 \(C_{ijk}\equiv 1\)、\(\Sigma(i,j,k)=\frac{1}{(X_i+X_j)(X_j+X_k)(X_i+X_k)}\)；在 \(\mathcal C_{3,2,1}\) 中 \(C_{ijk}=(Z^{3/2})[Z_i,Z_j,Z_k]>0\)、\(\Sigma(i,j,k)=\frac{1}{X_i X_j+X_j X_k+X_i X_k}\)。*

**证明。** 记每列的仿射部分为 \(L_E(Z):=b_E Z+d_E\)，边界为 \(h_E(Z)=L_E(Z)-\Phi_{s_E}(Z)\)。五个关联条件依次给出严格不等式：
(i) \((L_C-L_A)(Z_a)>(\Phi_C-\Phi_A)(Z_a)\)；
(ii) \((L_A-L_C)(Z_b)>(\Phi_A-\Phi_C)(Z_b)\)；
(iii) \((L_A-L_B)(Z_b)>(\Phi_A-\Phi_B)(Z_b)\)；
(iv) \((L_B-L_A)(Z_c)>(\Phi_B-\Phi_A)(Z_c)\)；
(v) \((L_C-L_B)(Z_d)>(\Phi_C-\Phi_B)(Z_d)\)。

因 \(L_C-L_A\) 为关于 \(Z\) 的一次仿射函数且 \(Z_a<Z_b<Z_d\)，精确线性外推恒等式给出
\[
  (L_C-L_A)(Z_d)\ =\ -\frac{Z_d-Z_b}{Z_b-Z_a}(L_C-L_A)(Z_a) + \frac{Z_d-Z_a}{Z_b-Z_a}(L_C-L_A)(Z_b).
\]
因 \(\frac{Z_d-Z_b}{Z_b-Z_a}>0\) 且 \(\frac{Z_d-Z_a}{Z_b-Z_a}>0\)，将 (i) 与 (ii) 同向代入得严格上界
\[
  (L_C-L_A)(Z_d)\ <\ -\frac{Z_d-Z_b}{Z_b-Z_a}(\Phi_C-\Phi_A)(Z_a) + \frac{Z_d-Z_a}{Z_b-Z_a}(\Phi_C-\Phi_A)(Z_b).
\]
同理，对一次仿射函数 \(L_A-L_B\) 在 \(Z_b<Z_c<Z_d\) 上代入 (iii) 与 (iv) 得
\[
  (L_A-L_B)(Z_d)\ <\ -\frac{Z_d-Z_c}{Z_c-Z_b}(\Phi_A-\Phi_B)(Z_b) + \frac{Z_d-Z_b}{Z_c-Z_b}(\Phi_A-\Phi_B)(Z_c).
\]
将两式相加并结合 (v) 的 \((\Phi_C-\Phi_A)(Z_d)+(\Phi_A-\Phi_B)(Z_d)=(\Phi_C-\Phi_B)(Z_d)<(L_C-L_B)(Z_d)=(L_C-L_A)(Z_d)+(L_A-L_B)(Z_d)\)，移项后利用对任意函数 \(g\) 与 \(u<v<w\) 恒成立的二阶差商恒等式
\[
  g(w) + \frac{w-v}{v-u}g(u) - \frac{w-u}{v-u}g(v)\ \equiv\ (w-u)(w-v)\,g[u,v,w],
\]
立得 \((Z_d-Z_a)(Z_d-Z_b)(\Phi_C-\Phi_A)[Z_a,Z_b,Z_d]+(Z_d-Z_b)(Z_d-Z_c)(\Phi_A-\Phi_B)[Z_b,Z_c,Z_d]<0\)。两边同除以 \(Z_d-Z_b>0\)，并代入 \((\Phi_i-\Phi_j)[Z_u,Z_v,Z_w]=C_{uvw}(s_i-s_j)(s_i+s_j-\Sigma(u,v,w))\)（其中 \(\frac{-(Z^{1/2})[Z_u,Z_v,Z_w]}{(Z^{3/2})[Z_u,Z_v,Z_w]}=\frac{1}{X_u X_v+X_v X_w+X_u X_w}\) 可由分子分母对 \(\sqrt Z=X\) 的差商比 \(\frac{1/(X_u+X_v)(X_v+X_w)(X_u+X_w)}{(X_u X_v+X_v X_w+X_u X_w)/(X_u+X_v)(X_v+X_w)(X_u+X_w)}\) 直接约分得到！），即得定理不等式。证毕。\(\square\)

---

## 3. 全无界尺度内域 \(\mathcal I_3\) 的左拥有者两步窄隙打包与右拥有者三步微口袋双墙禁闭

最后，我们在**零尺度带限制（\(s_E\in(0,\infty)\)）**的全尺度内域子表 \(\mathcal I_3=\{(q,E):q\in E,\ 0<X_q<\tau_E\}\) 上，建立对伪交点左右两侧真拥有者同时生效的精确空间囚禁定律：

**定理 3.1（全无界尺度内域 \(\mathcal I_3\) 的左拥有者两步窄隙不交打包定理与右拥有者三步微口袋双墙禁闭定理）。** *设 \((S,\mathcal F)\) 为双核 \(\mathcal Q_{4,2,1}\)（\(\tau_E=\frac{1}{8}s_E^{-1/3},\ \gamma=8\sqrt 2-1>10.3137\)）或 \(\mathcal C_{3,2,1}\)（\(\tau_E=\frac{1}{8}s_E^{-1/2},\ \gamma=\frac{31}{2}=15.5\)）上任意无四圈关联表（尺度 \(s_E\in(0,\infty)\) 完全无界），其中点横坐标严格递增 \(0<X_1<\cdots<X_n\)。对每列 \(E\) 记其内域真点列为 \(e_1(E)<e_2(E)<\cdots<e_{k_E}(E)\)（\(k_E=|I_3(E)|\)），当 \(k_E\ge 2\) 时记尾锚 \(R_E^{(2)}:=X_{e_{k_E-1}(E)}<\tau_E\)。设列 \(D\) 满足 \(k_D\ge 7\)，且某点 \(p\notin E_D\) 落在 \(D\) 核心竖段的紧邻真隙 \(e_t(D)<p<e_{t+1}(D)\)（\(3\le t\le k_D-3\)）内。*

1. **（\(R_E^{(2)}\) 序下的左拥有者零尺度限制两步窄隙禁闭与不交容量打包律）** *对**每一枚**满足 \(p\in I_3(H_L)\)、\(k_{H_L}\ge 3\) 且 \(R_{H_L}^{(2)}\le R_D^{(2)}\) 的左拥有者 \(H_L\)（**无论 \(s_{H_L}>s_D\)、\(s_{H_L}=s_D\) 还是 \(0<s_{H_L}<s_D\)，零例外！**），其倒数第三内域真点无条件严格落在 \(e_{t+2}(D)\) 左侧：*
   \[
     X_{e_{k_{H_L}-2}(H_L)}\ <\ X_{e_{t+2}(D)}!
   \]
   *进一步，记 \(q_{H_L}(p):=\bigl|\{w\in I_3(H_L):X_w>X_p\}\bigr|\) 为 \(H_L\) 在 \(\mathcal I_3\) 中位于 \(p\) 严格右侧的真点数，则全体满足 \(R_{H_L}^{(2)}\le R_D^{(2)}\) 的内域真拥有者在 \(p\) 右侧除去各自最末 \(2\) 点后的真点子集两两互不相交，且全数装入开区间 \((X_p,X_{e_{t+2}(D)})\)，严格服从物理点数容量打包不等式：*
   \[
     \sum_{\substack{H_L:\ p\in I_3(H_L) \\ k_{H_L}\ge 2,\ R_{H_L}^{(2)}\le R_D^{(2)}}}\max\bigl(0,\ q_{H_L}(p) - 2\bigr)\ \le\ \bigl|S\cap(X_p,\ X_{e_{t+2}(D)})\bigr|!
   \]
2. **（\(s_E\) 非增序下的右拥有者三步微口袋双墙禁闭与巨型跳变二分律）** *对**每一枚**满足 \(p\in I_3(H_R)\) 且 \(s_{H_R}\le s_D\) 的右拥有者 \(H_R\)，无条件严格有 \(0<s_{H_R}<s_D\)，且同时成立两堵空间铁墙：*
   * **（左铁墙禁闭）** *若 \(k_{H_R}\ge 2\)，则 **\(X_{e_2(H_R)}\ge X_{e_{t-1}(D)}\)**（即 \(H_R\) 在 \((0,X_{e_{t-1}(D)})\) 内至多含 \(1\) 个真点！）；*
   * **（中禁区沙漠）** ***\(\bigl|S\cap E_{H_R}\cap[X_{e_{t+2}(D)},\ \gamma\tau_D]\bigr|\le 1\)*** *（即 \(H_R\) 在长达 \([X_{e_{t+2}(D)},\gamma\tau_D]\) 的中区沙漠内至多含 \(1\) 个真点！）。*

   因此，\(H_R\) 在 \((0,\gamma\tau_D]\) 中除至多两点外均在 \([X_{e_{t-1}(D)},X_{e_{t+2}(D)})\) 中。若另有内域真点超过 \(\gamma\tau_D\)，则存在至多两步相邻跳变，倍率之积大于 \(\gamma\)，其中至少一步倍率大于 \(\sqrt\gamma>2\)。

**证明。**
在两款中，因 \(3\le t\le k_D-3\)，四个互异 \(D\)-真点 \(e_1(D)<e_2(D)<p<e_{t+1}(D)<e_{t+2}(D)\le e_{k_D-1}(D)\) 均在 \(I_3(D)\) 内（横坐标 \(\le R_D^{(2)}<\tau_D\)）。对任意异于 \(D\) 的真拥有者 \(H\ni p\)，由无四圈 \(|S\cap E_D\cap E_H|\le 1\)，在不交对 \(\{e_1(D),e_{t+1}(D)\}\) 与 \(\{e_2(D),e_{t+2}(D)\}\) 中必有一对 \(\{u,v\}\subset E_D\setminus E_H\)，满足 \(0<X_u<X_p<X_v\le X_{e_{t+2}(D)}\le R_D^{(2)}<\tau_D\)。

*第 (1) 款证明。* 设 \(H_L\ni p\) 满足 \(k_{H_L}\ge 3\) 且 \(R_{H_L}^{(2)}\le R_D^{(2)}<\tau_D\)。
* 若 \(s_{H_L}=s_D\)：差函数 \(G_{H_L}(X)-G_D(X)=(b_{H_L}-b_D)X^2+(d_{H_L}-d_D)\) 关于 \(X^2\) 仿射。恒等为零时两列不能有私点，其余情形在 \((0,\infty)\) 上至多有 \(1\) 个正实根，无法在 \(0<X_u<X_p<X_v\) 上呈现 `-, +, -` 两次变号，矛盾！
* 若 \(s_{H_L}>s_D\)：差函数 \(\Delta_1(X):=G_D(X)-G_{H_L}(X)\) 首项系数 \((s_{H_L}^2-s_D^2)>0\)，在 \((0,\infty)\) 上至多有 \(3\) 个正实根，且 \(\Delta_1(+\infty)=+\infty\)。因 \(\Delta_1(X_u)>0,\ \Delta_1(X_p)<0,\ \Delta_1(X_v)>0\)，\(\Delta_1\) 在 \((X_u,X_p)\) 与 \((X_p,X_v)\) 内已各占一个正实根；假若存在某点 \(w\in E_{H_L}\setminus E_D\) 满足 \(X_w>X_v\)，则 \(\Delta_1(X_w)<0\)，结合 \(\Delta_1(X_v)>0\) 与 \(\Delta_1(+\infty)=+\infty\) 将在 \((X_v,X_w)\) 与 \((X_w,+\infty)\) 内再产生两个互异正实根，使 \(\Delta_1\) 在 \((0,\infty)\) 上拥有至少 \(4\) 个正实根，矛盾！加上 \(X_v\) 处已知严格正号，故在整个 \([X_v,\infty)\supseteq[X_{e_{t+2}(D)},\infty)\) 上恒有 \(E_{H_L}\cap[X_{e_{t+2}(D)},\infty)\subseteq E_D\)！由 \(|S\cap E_D\cap E_{H_L}|\le 1\)，\(H_L\) 在 \([X_{e_{t+2}(D)},\infty)\) 中至多有 \(1\) 个真点，故其倒数第二真点（从而更靠左的倒数第三真点 \(e_{k_{H_L}-2}(H_L)\)）严格满足 \(X_{e_{k_{H_L}-2}(H_L)}<X_{e_{k_{H_L}-1}(H_L)}<X_{e_{t+2}(D)}\)！
* 若 \(0<s_{H_L}<s_D\)：如 [38gs 定理 2.1](38gs_unified_scale_coupled_cores_all_binary_laws_and_corridor_splines.md) 第 1 步，\(\Delta_2(X):=G_{H_L}(X)-G_D(X)\) 首项为正，三个正实根满足 \(X_u<r_1<X_p<r_2<X_v<\tau_D\) 且 \(r_3>\gamma\tau_D>\tau_D\)，故在闭区间 \([X_v,\gamma\tau_D]\) 上恒有 \(G_{H_L}(X)\le G_D(X)\)。反设 \(X_{e_{k_{H_L}-2}(H_L)}\ge X_{e_{t+2}(D)}\)，则 \(H_L\) 的倒数第三点 \(w_3:=e_{k_{H_L}-2}(H_L)\) 与倒数第二点 \(w_2:=e_{k_{H_L}-1}(H_L)\) 满足
  \[
    X_v\ \le\ X_{e_{t+2}(D)}\ \le\ X_{w_3}\ <\ X_{w_2}\ =\ R_{H_L}^{(2)}\ \le\ R_D^{(2)}\ <\ \tau_D\ <\ \gamma\tau_D,
  \]
  迫使两个互异数据点 \(w_3,w_2\in S\cap E_{H_L}\) 同时落在 \([X_v,\gamma\tau_D]\) 内从而同时属于 \(S\cap E_D\cap E_{H_L}\)，违反无四圈性！

综上零例外成立 \(X_{e_{k_{H_L}-2}(H_L)}<X_{e_{t+2}(D)}\)。对每个满足 \(q_{H_L}(p)>2\) 的左拥有者 \(H_L\)，其在 \(I_3(H_L)\) 中位于 \(p\) 右侧且在 \(e_{k_{H_L}-2}(H_L)\) 及左侧的 \(q_{H_L}(p)-2\) 个真点组成集合 \(A(H_L)\subseteq S\cap(X_p,X_{e_{t+2}(D)})\)。对任意两异左拥有者 \(H_L\ne H_L'\)，因 \(p\in S\cap E_{H_L}\cap E_{H_L'}\)，由无四圈 \(|S\cap E_{H_L}\cap E_{H_L'}|\le 1\) 知 \(A(H_L)\cap A(H_L')=\varnothing\)！对不交子集求和立得容量打包不等式。

*第 (2) 款证明。* 设 \(p\in I_3(H_R)\) 且 \(s_{H_R}\le s_D\)。上面第 (1) 款首段已排除 \(s_{H_R}=s_D\)，故严格有 \(0<s_{H_R}<s_D\)。
* **中禁区沙漠**：由 \(0<s_{H_R}<s_D\)，上述 \(\Delta_2=G_{H_R}-G_D\) 在整个闭区间 \([X_v,\gamma\tau_D]\supseteq[X_{e_{t+2}(D)},\gamma\tau_D]\) 上恒满足 \(G_{H_R}(X)\le G_D(X)\)，故 \(S\cap E_{H_R}\cap[X_{e_{t+2}(D)},\gamma\tau_D]\subseteq S\cap E_D\cap E_{H_R}\)，由无四圈性知元素个数 \(\le 1\)！
* **左铁墙禁闭**：反设 \(k_{H_R}\ge 2\) 且 \(X_{e_2(H_R)}<X_{e_{t-1}(D)}\)（注意 \(t\ge 3\implies t-1\ge 2\)），则 \(H_R\) 有两个互异真点 \(w_1:=e_1(H_R)<w_2:=e_2(H_R)\) 满足 \(0<X_{w_1}<X_{w_2}<X_{e_{t-1}(D)}<X_{e_t(D)}<X_p<X_{e_{t+1}(D)}<X_{e_{t+2}(D)}\)。由 \(|S\cap E_D\cap E_{H_R}|\le 1\)：
  - 在两对两两不交点对 \(\{w_1,e_{t-1}(D)\}\) 与 \(\{w_2,e_t(D)\}\) 中，必有一对 \(\{a_0,b_0\}\) 不含 \(E_D\cap E_{H_R}\) 的可能公共点，从而 \(a_0\in E_{H_R}\setminus E_D\)、\(b_0\in E_D\setminus E_{H_R}\) 且 \(0<X_{a_0}<X_{b_0}<X_p\)；
  - 在右侧两个互异 \(D\)-真点 \(\{e_{t+1}(D),e_{t+2}(D)\}\)（均位于 \(X_p\) 右侧，与左侧点完全不交！）中，至多有一个属于 \(E_{H_R}\)，故必存在 \(c_0\in\{e_{t+1}(D),e_{t+2}(D)\}\cap(E_D\setminus E_{H_R})\) 满足 \(X_p<X_{c_0}\)。
  于是四个严格递增正点 \(0<X_{a_0}<X_{b_0}<X_p<X_{c_0}\) 上，差函数 \(\Delta_2(X)=G_{H_R}(X)-G_D(X)\) 依次取严格符号 `+`（于 \(a_0\)）、`-`（于 \(b_0\)）、`+`（于 \(p\)）、`-`（于 \(c_0\)）！结合 \(0<s_{H_R}<s_D\implies\Delta_2(+\infty)=+\infty\)（符号 `+`），\(\Delta_2\) 在 \((0,\infty)\) 上发生 `+, -, +, -, +` 四次严格变号，被迫拥有 \(4\) 个互异正实根，矛盾！故必有 \(X_{e_2(H_R)}\ge X_{e_{t-1}(D)}\)。
* 若存在所述远端内域真点，取首个超过 \(\gamma\tau_D\) 的真点及最后一个严格小于 \(X_{e_{t+2}(D)}\) 的真点（至少存在 \(p\)）。两者均在内域，之间至多有一个真点，端点比严格大于 \(\gamma\)。此处固定了 \((p,D)\)，不主张同一次跳变只能用于一个假洞。证毕。

---

## 4. 精确有理算术验证总结

[核验脚本](../experiments/ellipse_evidence/verify_amortized_corridors_semiconvex_cones_and_micropockets.py) 对下列有限样本使用整数与有理数判定。

1. 三次走廊样本 \(m=32,k=8,r=4,S=4\) 的 894 个开胞腔上，选择 5 条，计数上界 13。支配关系在有限端点由连续性延拓。另核验 600 组五点超载及 780 对反半凸锥查询。
2. 小尺度随机样本的两核分别有 41 和 37 个核心交点，均无共用行交点。另为每核构造三列共有一行的样本，检查 3 个共用行交点，其中 1 个在横段内部。大尺度核验仅对两个韦达判据各取 400 组三根。两核的三列桥接各取 800 组。
3. 两核分别核验左侧 120 次、右侧 120 次，其中非平凡左侧打包各 64 次。四次核统一使用
   \[
   (8\sqrt2-1)^3=1048\sqrt2-385,\quad
   X\le\gamma\tau_D\iff(512s_DX^3+385)^2\le 2\,196\,608 .
   \]
   有理基准列另以 \((X+\tau_D)^2\le128\tau_D^2\) 对照，并单测旧式误判的 \(512s_DX^3=1024\)。
