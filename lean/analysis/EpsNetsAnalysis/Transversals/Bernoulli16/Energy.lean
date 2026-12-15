module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Blocks

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

variable (w : Finset I → ℝ) (A : Finset (Finset I))

def energy (i : I) := ∑ S ∈ A, if i∈S then part C w S else 0

theorem split (i : I) :
    ∃ g h : Act I, basis C w A = g+h ∧
      expectation C (basis C w A ^2)=expectation C (g^2)+expectation C (h^2) ∧
      expectation C (bit i*g^2)=C.p i*expectation C (g^2) ∧
      expectation C (bit i*h^2)=(1-C.p i)*expectation C (h^2) ∧
      expectation C (h^2)=energy C w A i := by
  let L := A.filter (fun S => i ∉ S)
  let U := A.filter (fun S => i ∈ S)
  refine ⟨basis C w L,basis C w U,?_,?_,?_,?_,?_⟩
  · unfold basis L U
    rw [add_comm,sum_filter_add_sum_filter_not]
  · rw [norm,norm,norm,add_comm]
    exact (sum_filter_add_sum_filter_not ..).symm
  · exact block C w L i _ (fun _ h => ite_eq_right (mem_filter.mp h).2)
      (fun _ s _ t => iff_of_false (mem_filter.mp s).2 (mem_filter.mp t).2)
  · exact block C w U i _ (fun _ h => ite_eq_left (mem_filter.mp h).2)
      (fun _ s _ t => iff_of_true (mem_filter.mp s).2 (mem_filter.mp t).2)
  rw [norm,energy,←sum_filter]

theorem affine (i : I) (g h : Act I) :
    expectation C (bit i*g^2) ≤ 2*expectation C (bit i*(g+h)^2) +
      2*expectation C (bit i*h^2) := by
  let r := (2:ℝ) • (bit i*(g+h)^2)+(2:ℝ) • (bit i*h^2)-bit i*g^2
  have a : 0 ≤ expectation C r := by
    apply (law C).pos
    intro S
    have t : 0 ≤ bit i S := by simp only [bit_apply];split <;> norm_num
    simp only [r,Pi.smul_apply,Pi.mul_apply,Pi.add_apply,Pi.sub_apply,Pi.pow_apply,smul_eq_mul]
    linarith only [mul_nonneg t (sq_nonneg (g S+2*h S))]
  simp only [r,map_sub,map_add,map_smul,smul_eq_mul] at a
  exact sub_nonneg.mp a

theorem variable_bound (i : I) :
    C.p i * expectation C (basis C w A ^2) ≤
      2 * expectation C (bit i*basis C w A ^2)+2*energy C w A i := by
  obtain ⟨g,h,z,q,a,b,d⟩ := split C w A i
  have l := affine C i g h
  rw [←z,a,b] at l
  rw [q,←d]
  have p := mul_nonneg (C.lo i) (show 0 ≤ expectation C (h^2) from
    (law C).pos (fun _ => sq_nonneg _))
  linarith only [p,l]

theorem bounded_total (S : Finset I) (d : ℕ) :
    (∑ i ∈ S,energy C w (levels I d) i) ≤ d*expectation C (basis C w (levels I d) ^2) := by
  unfold energy
  rw [sum_comm,norm,mul_sum]
  refine sum_le_sum fun T t => ?_
  rw [←sum_filter,sum_const,nsmul_eq_mul]
  have b : (S.filter fun i => i∈T).card ≤ d :=
    le_trans (card_le_card (fun _ a => (mem_filter.mp a).2)) (mem_filter.mp t).2
  exact mul_le_mul_of_nonneg_right (Nat.cast_le.mpr b) (part_pos C w T)

end
end EpsNets3D.Transversals.Bernoulli16
