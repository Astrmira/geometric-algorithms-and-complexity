module

public import EpsNetsAnalysis.Transversals.Embedding16.Budget

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


variable [Fintype A] [Fintype B]

theorem dot_add_left (x y z : A → ℝ) :
    dot (x+y) z = dot x z + dot y z := by simp [dot,add_mul,sum_add_distrib]

theorem dot_add_right (x y z : A → ℝ) :
    dot x (y+z) = dot x y + dot x z := by simp [dot,mul_add,sum_add_distrib]

theorem dot_sub_left (x y z : A → ℝ) :
    dot (x-y) z = dot x z - dot y z := by simp [dot,sub_mul,sum_sub_distrib]

theorem dot_sub_right (x y z : A → ℝ) :
    dot x (y-z) = dot x y - dot x z := by simp [dot,mul_sub,sum_sub_distrib]

theorem dot_scale_left (t : ℝ) (x y : A → ℝ) : dot (t • x) y = t * dot x y := by
  simp [dot,mul_sum,mul_assoc]

theorem dot_scale_right (t : ℝ) (x y : A → ℝ) : dot x (t • y) = t * dot x y := by
  simp [dot,mul_sum,mul_left_comm]

theorem dot_self_nonneg (x : A → ℝ) : 0 ≤ dot x x := sum_nonneg fun _ _ => mul_self_nonneg _

theorem dot_comm (x y : A → ℝ) : dot x y = dot y x :=
  sum_congr rfl fun _ _ => mul_comm ..

def pair (x : A → ℝ) (y : B → ℝ) : A ⊕ B → ℝ := Sum.elim x y

theorem dot_pair (x y : A → ℝ) (u v : B → ℝ) :
    dot (pair x u) (pair y v) = dot x y + dot u v := by
  rw [dot,Fintype.sum_sum_type]
  rfl

theorem dot_pair_one (x y : A → ℝ) (u v : ℝ) :
    dot (pair x (fun _ : Unit => u)) (pair y (fun _ : Unit => v)) = dot x y + u*v := by
  rw [dot_pair]
  simp [dot]

theorem margin_pair (x y : A → ℝ) (u v : B → ℝ) :
    margin (pair x u) (pair y v) = margin x y + margin u v := by
  rw [margin,dot_pair,dot_pair,margin,margin]
  ring

theorem zero_right (x : A → ℝ) : dot x 0 = 0 := by simp [dot]
theorem zero_left (x : A → ℝ) : dot 0 x = 0 := by simp [dot]

omit [Fintype A] [Fintype B] in
theorem small.pair {x : A → ℝ} {y : B → ℝ} (a : small H m x) (b : small H m y) :
    small H m (Embedding16.pair x y) := by
  rintro (i|i)
  · exact a _
  exact b _

omit [Fintype A] in
theorem small.mono {x : A → ℝ} (a : small H m x) (p : 1 ≤ H) (b : m ≤ n) :
    small H n x := fun i => (a i).mono p b

omit [Fintype A] in
theorem small.scale {x : A → ℝ} (a : small H m x) (p : budget H n t) :
    small H (n+m) (t • x) := fun i => p.mul (a i)

omit [Fintype A] in
theorem small.plus {x y : A → ℝ} (a : small H m x) (b : small H n y) (p : 2 ≤ H) :
    small H (max m n+1) (x+y) := fun i => (a i).add (b i) p

omit [Fintype A] in
theorem small.minus {x y : A → ℝ} (a : small H m x) (b : small H n y) (p : 2 ≤ H) :
    small H (max m n+1) (x-y) := fun i => (a i).sub (b i) p

end
end EpsNets3D.Transversals.Embedding16
