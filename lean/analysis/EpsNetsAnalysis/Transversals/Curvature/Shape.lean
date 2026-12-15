module

public import EpsNetsAnalysis.Transversals.Curvature.Jets
public import EpsNetsAnalysis.Transversals.Curvature.Law
public import EpsNetsAnalysis.Transversals.Curvature.Circle

@[expose] public section

namespace EpsNets3D.Transversals.Curvature
noncomputable section
open scoped Classical
open Finset Real

variable {u v x y s t a b l m z : ℝ}

def upar (s g : ℝ) := exp (s - g/3)
def vpar (s g : ℝ) := exp (-s - g/3)

theorem shapes (s g : ℝ) :
    upar s g * vpar s g ^ 2 * exp (g+s) = 1 ∧
    upar s g ^ 2 * vpar s g * exp (g-s) = 1 ∧
    upar s g ^ 2 = exp (2*s-2*g/3) ∧ vpar s g ^ 2 = exp (-2*s-2*g/3) := by
  simp only [upar,vpar,pow_two,←exp_add,exp_eq_one_iff]
  exact ⟨by ring,by ring,congrArg Real.exp (by ring),congrArg Real.exp (by ring)⟩

theorem param_deriv {g : ℝ → ℝ} (d : HasDerivAt g v s) :
    HasDerivAt (fun t => exp (2*t-2*g t/3)) ((2-2*v/3) * upar s (g s)^2) s ∧
    HasDerivAt (fun t => exp (-2*t-2*g t/3)) ((-2-2*v/3) * vpar s (g s)^2) s := by
  rw [(shapes s (g s)).2.2.1,(shapes s (g s)).2.2.2]
  constructor
  · convert! (((hasDerivAt_id' s).const_mul 2).sub ((d.const_mul 2).div_const 3)).exp using 1
    simp only [Pi.sub_apply]
    ring
  convert! (((hasDerivAt_id' s).const_mul (-2)).sub ((d.const_mul 2).div_const 3)).exp using 1
  simp only [Pi.sub_apply]
  ring

theorem differential (s g v : ℝ) :
    -((-2-2*v/3) * vpar s g^2) / ((2-2*v/3)*upar s g^2) = ratio s v := by
  rw [(shapes s g).2.2.1,(shapes s g).2.2.2,ratio,
      show -2*s-2*g/3 = -4*s+(2*s-2*g/3) by ring,exp_add]
  by_cases q : 3-v=0
  · rw [q,show 2-2*v/3=0 by linarith]
    simp
  have w : 2-2*v/3 ≠ 0 := by intro e; apply q; linarith
  have h := exp_pos (2*s-2*g/3)
  field_simp
  ring

/-- 在两条平移椭圆上取三个横坐标互异的公共点，割线就是三条弦斜率平方的正权平均。 -/
theorem secant {U V p q P Q w : ℝ} (a : 0 < u) (b : 0 < v) (a' : 0 < U) (b' : 0 < V)
    (r : u^2 ≠ U^2) (i : x ≠ 0) (j : z ≠ 0) (k : z ≠ x)
    (c : through u v p q x y z w) (d : through U V P Q x y z w) :
    ∃ α β γ : ℝ, 0 < α ∧ 0 < β ∧ 0 < γ ∧ α+β+γ=1 ∧
      -(v^2-V^2)/(u^2-U^2) =
       α*(y/x)^2 + β*(w/z)^2 + γ*((w-y)/(z-x))^2 := by
  let X := (y/x)^2
  let Y := (w/z)^2
  let Z := ((w-y)/(z-x))^2
  have e₁ : 0 < line (u^2) (v^2) Y := by unfold line Y; positivity
  have e₂ : 0 < line (u^2) (v^2) Z := by unfold line Z; positivity
  have e₃ : 0 < line (U^2) (V^2) X := by unfold line X; positivity
  have e₄ : 0 < line (U^2) (V^2) Y := by unfold line Y; positivity
  have f := chord r (common a.ne' b.ne' a'.ne' b'.ne' i j k c d) e₁ e₂ e₃ e₄
  let H := line (u^2) (v^2) Y * line (u^2) (v^2) Z
  let J := line (U^2) (V^2) X * line (u^2) (v^2) Z
  let K := line (U^2) (V^2) X * line (U^2) (V^2) Y
  have g : 0 < H+J+K := add_pos (add_pos (mul_pos e₁ e₂) (mul_pos e₃ e₂)) (mul_pos e₃ e₄)
  refine ⟨H/(H+J+K),J/(H+J+K),K/(H+J+K),div_pos (mul_pos e₁ e₂) g,
    div_pos (mul_pos e₃ e₂) g,div_pos (mul_pos e₃ e₄) g,?_,?_⟩
  · rw [←add_div,←add_div,div_self g.ne']
  change -(v^2-V^2)/(u^2-U^2) = _ * X + _ * Y + _ * Z
  rw [show -(v^2-V^2)/(u^2-U^2) = (H * X + J * Y + K * Z)/(H+J+K) from f]
  ring

end
end EpsNets3D.Transversals.Curvature
