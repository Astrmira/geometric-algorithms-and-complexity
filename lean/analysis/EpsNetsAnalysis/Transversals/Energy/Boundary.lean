module

public import EpsNetsAnalysis.Transversals.Energy.Maximum

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [FiniteDimensional ℝ H]

def hits (A P : Finset H) := ∀ j ∈ P, ∃ i ∈ A,edge j i

omit [FiniteDimensional ℝ H] in
theorem average_hit {w : H → ℝ} (k : ∑ i ∈ A,w i ≤ 1) (b : ∀ i ∈ A, 0 ≤ w i)
    (a : ∀ j ∈ P,edge j (∑ i ∈ A,w i • i)) : hits A P := by
  intro j e
  by_contra! n
  have l := a j e
  rw [edge,inner_sum,mul_sum] at l
  apply l.not_ge
  calc
    _ ≤ ∑ i ∈ A,w i * ‖j‖^2 := by
      refine sum_le_sum fun i h => ?_
      rw [real_inner_smul_right,mul_left_comm]
      exact mul_le_mul_of_nonneg_left (le_of_not_gt (n i h)) (b _ h)
    _ ≤ _ := by rw [←sum_mul];exact mul_le_of_le_one_left (sq_nonneg _) k

theorem boundary (p : x ∈ convexHull ℝ (P:Set H)) (h : ∀ j ∈ P,edge j x) :
    ∃ A ⊆ P,A.card ≤ finrank ℝ H ∧ hits A P := by
  obtain ⟨A,s,l,_,a⟩ := simplex p
  obtain ⟨w,b,k,e⟩ := Finset.mem_convexHull'.mp a
  by_cases u : A.card ≤ finrank ℝ H
  · exact ⟨A,s,u,average_hit k.le b (by rw [e];exact h)⟩
  have t : ¬LinearIndepOn ℝ (fun i => i-(0:H)) (A:Set H) := by
    intro g
    have y : LinearIndependent ℝ (fun i : A => i.val-0) := g
    exact u (by simpa using y.fintype_card_le_finrank)
  obtain ⟨g,d,v,r⟩ := Flat.orient t
  rw [smul_zero] at d
  obtain ⟨i,c,f,q,o,b'⟩ := Flat.trim w g b r
  let m := fun i => w i - c*g i
  have z : m i=0 := o
  have t' : ∑ j ∈ A.erase i,m j ≤ 1 := by
    rw [sum_erase_eq_sub f,z,sub_zero]
    simp only [m,sum_sub_distrib,←mul_sum,k]
    exact sub_le_self _ (mul_nonneg q v)
  have e' : ∑ j ∈ A.erase i,m j • j = x := by
    rw [sum_erase_eq_sub f,z,zero_smul,sub_zero]
    simp only [m,sub_smul,mul_smul,sum_sub_distrib,←Finset.smul_sum,e,d,smul_zero,sub_zero]
  exact ⟨A.erase i,(erase_subset ..).trans s,by have := card_erase_lt_of_mem f;omega,
    average_hit t' (fun j v => b' _ (mem_of_mem_erase v)) (by rw [e'];exact h)⟩

end
end EpsNets3D.Transversals.Energy
