module

public import EpsNetsAnalysis.Transversals.Saving.Walls

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


variable {s d i j : ℕ} {F G : ℕ → ℕ → ℝ} {k : ℝ}
open CurveOrder

/-- 统一常数只能依赖固定次数和静态参数。保留整数分块误差所需的幂次。 -/
def Bound (s i : ℕ) (F : ℕ → ℕ → ℝ) :=
  ∃ C : ℝ,0 < C ∧ ∀ z L : ℕ,Size z L → (s:ℝ)+2 ≤ z →
    F z L ≤ C*((L:ℝ)^2*(z:ℝ)^i)

theorem Bound.add (f : Bound s i F) (g : Bound s i G) :
    Bound s i (fun z L => F z L+G z L) := by
  obtain ⟨u,a,y⟩ := f
  obtain ⟨v,b,t⟩ := g
  exact ⟨u+v,by positivity,fun z L e h => by
    rw [add_mul];exact add_le_add (y z L e h) (t z L e h)⟩

theorem Bound.scale (f : Bound s i F) (p : 0 < k) :
    Bound s i (fun z L => k*F z L) := by
  obtain ⟨u,a,y⟩ := f
  exact ⟨k*u,mul_pos p a,fun z L e h => by
    rw [mul_assoc];exact mul_le_mul_of_nonneg_left (y z L e h) p.le⟩

theorem Bound.raise (f : Bound s i F) (p : i ≤ j) : Bound s j F := by
  obtain ⟨u,a,y⟩ := f
  exact ⟨u,a,fun z L e h => (y z L e h).trans (mul_le_mul_of_nonneg_left
    (mul_le_mul_of_nonneg_left (e.cmp p) (by positivity)) a.le)⟩

theorem Bound.times (f : Bound s i F) {H : ℕ → ℝ} (p : 0 < k)
    (q : ∀ z L : ℕ,Size z L → 0 ≤ H z ∧ H z ≤ k*(z:ℝ)^j) :
    Bound s (i+j) (fun z L => F z L*H z) := by
  obtain ⟨u,a,y⟩ := f
  refine ⟨u*k,by positivity,fun z L e h => ?_⟩
  rw [pow_add]
  exact (mul_le_mul (y z L e h) (q z L e).2 (q z L e).1 (by positivity)).trans_eq
    (by ring)

theorem Bound.twice (f : Bound s 0 F) : Bound s 2 (fun z L => F z L*(↑(z^2:ℕ):ℝ)) :=
  f.times (j:=2) (by norm_num : (0:ℝ) < 1) (fun z _ _ => ⟨by positivity,by simp⟩)

theorem Bound.extra (f : Bound s 2 F) : Bound s 3 (fun z L => F z L*((z:ℝ)+1)) :=
  f.times (j:=1) (by norm_num : (0:ℝ) < 2)
    (fun z _ e => ⟨by positivity,by rw [pow_one];linarith only [e.base]⟩)

theorem Size.absorb (e : Size z L) (p : i ≤ 1000) : (L:ℝ)*z^i ≤ (L:ℝ)^2 := by
  rw [sq]
  exact mul_le_mul_of_nonneg_left (e.pad p) e.pos.le

end
end EpsNets3D.Transversals.Saving
