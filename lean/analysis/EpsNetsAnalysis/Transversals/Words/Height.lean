module

public import EpsNetsAnalysis.Transversals.Words.Base
public import Mathlib.Topology.Order.DenselyOrdered
public import Mathlib.Topology.Algebra.Ring.Real

@[expose] public section

namespace EpsNets3D.Transversals.Words
noncomputable section
open Finset

/-- 切换点的比较由开区间上的严格不等式推出，无需预设相等。 -/
theorem closed_win (p q : Cubic ℤ) {a b : ℝ} (ab : a < b)
    (h : ∀ x : ℝ, a < x → x < b → val (real q) x < val (real p) x) :
    val (real q) a ≤ val (real p) a ∧ val (real q) b ≤ val (real p) b := by
  have cont (u : Cubic ℤ) : Continuous (val (real u)) := by
    unfold val
    fun_prop
  have e := closure_minimal (t := {x | val (real q) x ≤ val (real p) x})
    (show Set.Ioo a b ⊆ _ from fun x r => (h x r.1 r.2).le)
    (isClosed_le (cont q) (cont p))
  rw [closure_Ioo ab.ne] at e
  exact ⟨e (Set.left_mem_Icc.mpr ab.le), e (Set.right_mem_Icc.mpr ab.le)⟩

def critical : Fin 5 → Fin 3 := ![0,1,2,1,2]

theorem critical_order : separated critical ∧ third critical := by
  unfold separated third
  decide +kernel

/-- 在 2、3、4 交替的两条曲线，其一次项之差至少为 26。 -/
theorem linear_gap (p q : Cubic ℤ)
    (i : val (real p) 2 = val (real q) 2)
    (j : val (real p) 3 = val (real q) 3)
    (k : val (real p) 4 = val (real q) 4)
    (h : val (real p) 5 < val (real q) 5) : 26 ≤ q.b - p.b := by
  simp only [val,real] at i j k h
  have l : (q.b:ℝ) - p.b = 26*((q.d:ℝ) - p.d) := by linarith only [i,j,k]
  have u : (p.d:ℝ) < q.d := by linarith only [i,j,k,h]
  have L : q.b - p.b = 26*(q.d - p.d) := by exact_mod_cast l
  have U : p.d < q.d := by exact_mod_cast u
  omega

/-- 固定切换点 1、2、3、4 后，整数系数统一上界 13 不可再降。 -/
theorem sharp (P : Fin 3 → Cubic ℤ) (ok : exact_word critical P) :
    13 ≤ |(P 1).b| ∨ 13 ≤ |(P 2).b| := by
  have a := closed_win (P 1) (P 2) (by norm_num : (1:ℝ) < 2) (by
    intro x hx hy
    exact ok 1 2 (by decide) x (by norm_num [window]; exact ⟨hx,hy⟩))
  have b := closed_win (P 2) (P 1) (by norm_num : (2:ℝ) < 3) (by
    intro x hx hy
    exact ok 2 1 (by decide) x (by norm_num [window]; exact ⟨hx,hy⟩))
  have c := closed_win (P 1) (P 2) (by norm_num : (3:ℝ) < 4) (by
    intro x hx hy
    exact ok 3 2 (by decide) x (by norm_num [window]; exact ⟨hx,hy⟩))
  have d := closed_win (P 2) (P 1) (by norm_num : (4:ℝ) < 5) (by
    intro x hx _
    exact ok 4 3 (by decide) x (by norm_num [window]; exact hx))
  have g := linear_gap (P 1) (P 2) (le_antisymm b.1 a.2) (le_antisymm b.2 c.1)
    (le_antisymm d.1 c.2) (ok 4 3 (by decide) 5 (by norm_num [window]))
  have l := neg_le_abs (P 1).b
  have u := le_abs_self (P 2).b
  omega

end
end EpsNets3D.Transversals.Words
