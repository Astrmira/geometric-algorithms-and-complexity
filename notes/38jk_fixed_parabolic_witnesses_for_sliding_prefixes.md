# 38jk　同一名字用同一条抛物线支持全部旧标记窗口

[38jj](38jj_two_probes_expose_entire_chains_globally.md) 用全体名字、每链不同的两个横标。本篇改用 [38bz](38bz_kinetic_sections_and_concave_shape_graphs.md) 的截面凸包。给每个名字固定一条二次曲线，证明它同时服务该名参加的全部接续链。代价是每次只比较在一段早窗内有标记的竞争者。标记只须比本名高，毋须事先与本名配对。

## 1　逐名固定的曲线

沿用 [38ji](38ji_private_crossing_groups_and_concatenated_chains.md) 的近圆窗、原锚及守卫，\(R_v(Z)\) 在本篇写作 \(\mathcal R_v(Z)=\gamma_v Z^2+B_v Z+J_v\)，以区别于横标右锚 \(R_v\)。取
\[
 \begin{gathered}
 c_v=\sigma C_v,\qquad
 \rho_v=\sqrt\theta\,\Psi_v(d_v),\qquad
 \Psi_v(t)=t(|L_v-h_v|+t),\\
 H_v(Z)=\sigma\left(f_v(L_v)+f'_v(L_v)(Z-L_v)
                       -\kappa_v(L_v)(Z-L_v)^2\right)
                         -\rho_v(Z-L_v)^2,\\
 N_{vw}(Z)=\mathcal R_w(Z)-\mathcal R_v(Z)+(c_w-c_v)H_v(Z).
 \end{gathered}                                                    \tag{1}
\]
\(H_v\) 的二次项恰为 \(-\tau_v\)，即 38ji §2 全部路径共用的形状支撑斜率的相反数。因此 \(N_{vw}\) 的二次项正是 \(\gamma_w-\gamma_v-\tau_v(c_w-c_v)\)。曲线不使用任何竞争者或路径的选择。

**定理。** 设 \(v\) 有两枚独占标记 \(p<q\) 位于 \([L_v,L_v+\theta d_v]\)，不要求相邻。取任意横标 \(Y\) 满足
\[
        p<Y<q,\qquad Y-L_v\ge2(p-L_v).
\]
若异名 \(w\) 在公共窗内有某一点 \(U\) 满足
\[
 L_v-\theta^{-1/3}(Y-L_v)\le U<p,\qquad f_w(U)\ge f_v(U),
                                                                    \tag{2}
\]
则对充分小的固定 \(\theta\)
\[
 \boxed{\quad N_{vw}(Y)>\tfrac14 |c_w-c_v|\rho_v(Y-L_v)^2.\quad}     \tag{3}
\]
对 \(c_w=c_v\) 也保留严格正号。尤其沿 \(H_v\) 上下各移动 \(\rho_v(Y-L_v)^2/4\)，在全部满足 (2) 的名字中，直线
\(\mathcal R_v(Y)+c_v s\) 对参数 \(s\) 仍是严格最小者。

## 2　三点二次插值与第三项

记 \(L=L_v,\ d=d_v,\ z=Y-L,\ D=|L-h_v|\)。令
\[
        D_w(Z)=Q_w(Z,f_v(Z))
          =\mathcal R_w(Z)-\mathcal R_v(Z)+(c_w-c_v)\sigma f_v(Z).
\]
对 \(c_w\le c_v\) 取 \(V=q\)。对 \(c_w>c_v\) 取 \(V>R_v\) 为 \(v\) 的一枚同侧原右守卫，要求 \(f_v(V)>f_w(V)\)。两枚守卫至少一枚可用，由原表无四圈保证。于 \(U,p,V\) 三点插值，在 \(p<Y<V\) 的基函数符号依次为负、正、正。因三点的 \(D_w\) 依次非正、正、正，插值值严格正，故
\[
 D_w(Y)>(c_w-c_v)\mathcal M,\quad
 \mathcal M=(Y-U)(Y-p)(V-Y)\,(-\sigma f_v[U,p,Y,V]).               \tag{4}
\]
这一步允许 \(U\) 略过横中心，不能在整个插值区间直接假设三阶导数同号。

若 \(c_w\le c_v\)，用 \(z\le\theta d\) 和 (2) 得
\[
        |\mathcal M|\lesssim
   (1+\theta^{-1/3}) z^2\,\theta d\,(D+d)
                          = O(\theta^{2/3}) z^2\Psi_v(d).
\]
若 \(c_w>c_v\)，置 \(e=V-L\ge d\)。则
\[
           -\sigma f_v[U,p,Y,V]\gtrsim D+e .                     \tag{5}
\]
确实三阶导数取负再乘 \(\sigma\)，形如 \(a(t)\sigma(t-h_v)\)，\(a(t)\) 在公共窗有一致正上下界。负侧时 \(D\ge e\)，从 \(U\) 至 \(V\) 都在同侧，四点平均距离至少为 \((D+D/2+D/2)/4\)，用到了 \(p,Y\le L+\theta d\)。正侧时 \(U\ge L-\theta^{2/3}d\)，其余三点均在右侧。四点随机凸组合的有向平均距离至少 \(D+(e-\theta^{2/3}d)/4\)，负部最多 \(\theta^{2/3}d\)。在单纯形平均中用 \(a\) 的下界乘正部、上界乘负部，减小 \(\theta\) 即得 (5)。于是 \(Y-U\ge Y-p\ge z/2,\ V-Y\ge(1-\theta)e\) 给出
\[
                     \mathcal M\gtrsim z^2\Psi_v(d).
\]
最后有
\[
 H_v(Y)-\sigma f_v(Y)=-\rho_v z^2+O(\theta z^2\Psi_v(d)),
\]
因为 \(|f_v'''(Z)|\lesssim |Z-h_v|\)。把它加入 (4)。第一种情况中 \(\theta^{2/3}=o(\sqrt\theta)\)，第二种中 \(\sqrt\theta=o(1)\)。按 \(c_w-c_v\) 分符号就得到 (3)。

## 3　整条链在同一移动截面中连续暴露

对 38ji 的任一链 \(v_0,\ldots,v_k\)，取 \(A=p_k\)，以
\[
 \mathcal S=\{w:\ w\text{ 在 }[L_0,A]\text{ 内至少有一枚独占标记}\}
\]
为本次比较族，含链的全部名字。取
\[
                   L_0+4\theta d_0\le Y\le R_0.                 \tag{6}
\]
对每个内部名 \(v_i\)，在定理中取 \(p=p_i,\ q=q_i\)。确实
\(L_0<L_i<A<p_i<Q_0\le L_0+\theta d_0\)，且 \(q_i>R_0\)。因此 \(Y-L_i\ge 3\theta d_0\)，\(p_i-L_i\le\theta d_0\)。任一别名的早窗独占标记都满足 (2)。所以对 (6) 的每个 \(Y\)，所有内部名在
\[
                  \{(c_w,\mathcal R_w(Y)): w\in\mathcal S\}
\]
的下凸包上同时严格暴露。在该名自己的 \(H_i(Y)\) 两侧，均有 (3) 给出的余量。若 \(i<j\) 是两个内部下标，则 \(c_i<c_j\)，在两个暴露带的相对端点互作比较可得
\[
 H_i(Y)-H_j(Y)>
    \tfrac14\big(\rho_i(Y-L_i)^2+\rho_j(Y-L_j)^2\big).             \tag{7}
\]
这里用的是二次曲线 \(H_i,H_j\) 本身，没有每条链重新拟合。

**允许更换旧窗。** 保留相同 \(Y\)，可以把 \([L_0,A]\) 换成更大的区间，只要对每个被检验的内部名，该区间仍落在 (2) 的横标区间内。更强地可把只有一次连续高度比较、没有私标的名字也加入相应单名检验。若要求 (7)，则须让两个内部名互相通过旧窗检验。

(6) 是一整段连续的截面，且支撑曲线是名字自身的。还不能据此让每个名字在**全部**截面、针对**全体**竞争者始终暴露。尤其未在早窗超过 \(v\) 的名字可能后来才使它失去支撑。完整 2b 仍待解决。
