module

public import Mathlib.Analysis.InnerProductSpace.Basic
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Abel
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace

variable {E : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
variable {v w x y : E} {η γ : ℝ}

-- 两个支撑点的平行体距离同时控制两个方向上的支撑损失。
theorem marks (x y v w : E) :
    ‖(x+v)-(y+w)‖^2 =
      ‖x-y‖^2 + ‖v-w‖^2 + 2*(⟪v,x-y⟫+⟪w,y-x⟫) := by
  rw [show x+v-(y+w) = x-y+(v-w) by abel, norm_add_sq_real,
    inner_sub_right,real_inner_comm (x-y) v,real_inner_comm w (x-y),
    show y-x = -(x-y) by abel,inner_neg_right]
  ring

theorem support_loss (hx : 0 ≤ ⟪w,y-x⟫) (hd : ‖(x+v)-(y+w)‖^2 ≤ η) :
    ⟪v,x⟫ - ⟪v,y⟫ ≤ η/2 := by
  rw [marks] at hd
  rw [← inner_sub_right]
  linarith only [hd,hx,sq_nonneg ‖x-y‖,sq_nonneg ‖v-w‖]

-- 球面顶点的切帽严格隔离。实数证明不依赖球面网格的离散选取。
theorem cap (hv : ‖v‖ = 1) (hw : ‖w‖ = 1) (hd : 4*γ ≤ ‖v-w‖^2) :
    ⟪v,v⟫-(1-γ) = γ ∧ ⟪v,w⟫-(1-γ) ≤ -γ := by
  rw [norm_sub_sq_real,hv,hw] at hd
  rw [real_inner_self_eq_norm_sq,hv]
  constructor <;> linarith

end
end EpsNets3D.Transversals.Staircase
