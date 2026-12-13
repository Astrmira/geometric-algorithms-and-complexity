module

public import EpsNetsAnalysis.Transversals.Congruent.Chords

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

def head (d i t : ℕ) := t / 2^(d-i)
def digit (d i t : ℕ) := head d i t % 2
def twist (K d i t : ℕ) := if digit d i t = 0 then (1:ℂ) else rot (den K i)
def direction (K d t : ℕ) : ℕ → ℂ
  | 0 => 1
  | i+1 => direction K d t i * twist K d (i+1) t

theorem prev (m : i+1 ≤ d) (t : ℕ) : head d (i+1) t / 2 = head d i t := by
  rw [head,head, Nat.div_div_eq_div_mul,←pow_succ,show d-(i+1)+1 = d-i by omega]

theorem twist_unit (K d i t : ℕ) : ‖twist K d i t‖ = 1 := by
  unfold twist
  split <;> simp [rot_unit]

theorem dir_unit (K d t i : ℕ) : ‖direction K d t i‖ = 1 := by
  induction i with
  | zero => simp [direction]
  | succ i ih => rw [direction,norm_mul,twist_unit,ih,mul_one]

theorem twist_change (k : 1 ≤ K) (i s t d : ℕ) :
    ‖twist K d (i+1) s - twist K d (i+1) t‖ ≤ 2*gap K (i+1) ∧
    (digit d (i+1) s ≠ digit d (i+1) t →
      15/8*gap K (i+1) ≤ ‖twist K d (i+1) s - twist K d (i+1) t‖) := by
  have v : 8 ≤ (den K (i+1):ℝ) := by
    exact_mod_cast (show 8 ≤ den K (i+1) by rw [den_inc];have := den_lo k i;omega)
  have c := chords v
  change 15/8*gap K (i+1) ≤ _ ∧ _ < 2*gap K (i+1) at c
  have p := gap_lo k (i+1)
  have ds : digit d (i+1) s < 2 := Nat.mod_lt _ (by decide)
  have dt : digit d (i+1) t < 2 := Nat.mod_lt _ (by decide)
  unfold twist
  split <;> split
  · simp only [sub_self,norm_zero];exact ⟨by linarith,by omega⟩
  · rw [norm_sub_rev];exact ⟨c.2.le,fun _ => c.1⟩
  · exact ⟨c.2.le,fun _ => c.1⟩
  simp only [sub_self,norm_zero];exact ⟨by linarith,by omega⟩

theorem move_le {x y a b : ℂ} (v : ‖y‖ = 1) (u : ‖a‖ = 1) :
    ‖x*a-y*b‖ ≤ ‖x-y‖+‖a-b‖ := by
  have h := norm_add_le ((x-y)*a) (y*(a-b))
  rwa [show (x-y)*a+y*(a-b) = x*a-y*b by ring,norm_mul,norm_mul,u,v,mul_one,one_mul] at h

theorem move_ge {x y a b : ℂ} (v : ‖y‖ = 1) (u : ‖a‖ = 1) :
    ‖x-y‖ ≤ ‖x*a-y*b‖+‖a-b‖ := by
  have h := norm_add_le (x*a-y*b) (y*(b-a))
  rwa [show x*a-y*b+y*(b-a) = (x-y)*a by ring,norm_mul,norm_mul,u,v,mul_one,one_mul,
    norm_sub_rev b a] at h

end
end EpsNets3D.Transversals.UnitBall
