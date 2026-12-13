module

public import EpsNetsAnalysis.Transversals.Omit.Product
public import EpsNetsAnalysis.Transversals.Omit.Uniform
public import Mathlib.Analysis.SpecialFunctions.Pow.Asymptotics

@[expose] public section

namespace EpsNets3D.Transversals.Omit
noncomputable section
open scoped Classical
open Finset


open Grid Shallow Real
variable {α ρ : Type} {R : ρ → α → Prop} {N k m r : ℕ}

open DigitPaths GridCorners

open Filter Topology

theorem difference {x : ℝ} (u : 1 ≤ x) (k : ℕ) :
    x^k-(x-1)^k ≤ k*x^(k-1) := by
  rw [←geom_sum₂_mul,show x-(x-1)=1 by ring,mul_one]
  calc
    _ ≤ ∑ _i ∈ range k, x^(k-1) := by
      apply sum_le_sum
      intro i hi
      have f := mem_range.mp hi
      apply (mul_le_mul_of_nonneg_left
        (pow_le_pow_left₀ (sub_nonneg.mpr u) (by linarith : x-1 ≤ x) (k-1-i))
        (pow_nonneg (zero_le_one.trans u) i)).trans
      rw [←pow_add,show i+(k-1-i)=k-1 by omega]
    _ = _ := by simp

def ratio (N k : ℕ) := (k:ℝ)*(1+(root N k)⁻¹)^(k-1)
theorem Carries.omitted (h : Carries R) (n : 1 < N) (q : 0 < k) :
    (N:ℝ) - H R N (k+1) ≤ ratio N k * order N k := by
  have a : 0 < N := by omega
  let m := ⌈root N k⌉₊
  obtain ⟨l,w,u⟩ := rounded n q
  have e : (N:ℝ)+((↑(m-1):ℝ))^k ≤ H R N (k+1)+(m:ℝ)^k := by
    exact_mod_cast h.bound l a w
  have p : 1 ≤ m := by dsimp [m]; omega
  rw [Nat.cast_sub p,Nat.cast_one] at e
  calc
    _ ≤ (m:ℝ)^k-((m:ℝ)-1)^k := by linarith
    _ ≤ k*(m:ℝ)^(k-1) := difference (by exact_mod_cast p) _
    _ ≤ k*(root N k+1)^(k-1) := by gcongr
    _ = _ := by
      rw [ratio,order_pow a q,mul_assoc,←mul_pow,add_mul,one_mul,inv_mul_cancel₀ (root_pos a k).ne']

theorem ratio_limit (q : 0 < k) : Tendsto (fun N => ratio N k) atTop (𝓝 (k:ℝ)) := by
  have t : Tendsto (fun N => root N k) atTop atTop :=
    (tendsto_rpow_atTop (by positivity : 0 < (k:ℝ)⁻¹)).comp tendsto_natCast_atTop_atTop
  simpa [ratio] using
    ((t.inv_tendsto_atTop.const_add (1:ℝ)).pow (k-1)).const_mul (k:ℝ)

def Fixed (R : ρ → α → Prop) : Prop :=
  ∀ k : ℕ, 0 < k → ∀ δ : ℝ, 0 < δ → ∀ᶠ N : ℕ in atTop,
    order N k / 4194304 ≤ (N:ℝ) - H R N (k+1) ∧
    (N:ℝ) - H R N (k+1) ≤ (k+δ)*order N k

theorem fixed [Infinite α] (h : Lifted R 4) (w : Carries R) : Fixed R := by
  intro k q δ d
  filter_upwards [eventually_ge_atTop (k+1),eventually_ge_atTop 5,
    (ratio_limit q).eventually (gt_mem_nhds (lt_add_of_pos_right (k:ℝ) d))] with N u n e
  exact ⟨uniform h n q u,(w.omitted (by omega) q).trans (mul_le_mul_of_nonneg_right
    (le_of_lt e) (order_pos (by omega) k).le)⟩

/-- 第八章，四族共享与门槛无关的左常数，右侧首项为 k。 -/
theorem fixed_thresholds :
    Fixed (ContinuousBall3.contains (F:=ℝ)) ∧ Fixed commonUnits ∧
    Fixed (ContinuousAxisEllipse2.contains (F:=ℝ)) ∧ Fixed touches :=
  ⟨fixed balls ball_paths,fixed unit_lift unit_paths,
    fixed ellipses ellipse_paths,fixed touches_lift touch_paths⟩

theorem four (h : Carries R) : 729 ≤ H R 1000 4 := by
  have p := h.bound (m:=10) (k:=3) (by decide) (by decide : 0 < 1000) (by decide)
  norm_num at p
  omega

end
end EpsNets3D.Transversals.Omit
