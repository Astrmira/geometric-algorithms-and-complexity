module

public import EpsNetsAnalysis.Transversals.Remaining.SiteForm

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites

variable {I : Type} [Fintype I] {v : I → Space 3} {o : Space 3} {w u : I → ℝ} {i j : I}


/-- 同时消去相对于第六点的三个坐标和任意指定的一行。 -/
theorem vanish_five (v : I → Space 3) (o : Space 3) (n : Fintype.card I = 5) (f : I → ℝ) :
    ∃ w : I → ℝ, ∑ i, w i • (v i - o) = 0 ∧ ∑ i, w i * f i = 0 ∧ ∃ i, w i ≠ 0 := by
  have z : ¬LinearIndependent ℝ (fun i => (v i-o,f i)) := by
    intro a
    have r := a.fintype_card_le_finrank
    rw [Module.finrank_prod,finrank_euclideanSpace,Fintype.card_fin,Module.finrank_self,n] at r
    omega
  obtain ⟨w,t,p⟩ := Fintype.not_linearIndependent_iff.mp z
  refine ⟨w,?_,?_,p⟩
  · simpa only [map_sum,map_smul,map_zero,LinearMap.coe_fst,smul_eq_mul] using congrArg (LinearMap.fst ℝ (Space 3) ℝ) t
  · simpa only [map_sum,map_smul,map_zero,LinearMap.coe_snd,smul_eq_mul] using congrArg (LinearMap.snd ℝ (Space 3) ℝ) t

theorem pos_of_balance (a : 0 ≤ ∑ i, w i) (b : ∃ i, w i ≠ 0) : ∃ i, 0 < w i := by
  by_contra! c
  obtain ⟨i,j⟩ := b
  exact a.not_gt (sum_neg' (fun x _ => c x) ⟨i,mem_univ _,lt_of_le_of_ne (c i) j⟩)

def pos (w : I → ℝ) := univ.filter (fun i => 0 < w i)

theorem minority (w : I → ℝ) (n : Fintype.card I = 5) :
    (pos w).card ≤ 2 ∨ (pos (-w)).card ≤ 2 := by
  have d : Disjoint (pos w) (pos (-w)) := by
    rw [disjoint_left]
    intro i h k
    have p := (mem_filter.mp h).2
    have a := (mem_filter.mp k).2
    simp only [Pi.neg_apply] at a
    exact (not_lt_of_ge p.le) (neg_pos.mp a)
  have p := card_le_univ (pos w ∪ pos (-w))
  rw [card_union_of_disjoint d,n] at p
  omega

theorem first_rel (v : I → Space 3) (o : Space 3) (n : Fintype.card I = 5) :
    ∃ w : I → ℝ, ∑ i, w i • (v i - o) = 0 ∧ ∑ i, w i = 0 ∧
      (pos w).card ≤ 2 ∧ ∃ i, 0 < w i := by
  obtain ⟨w,t,g,r⟩ := vanish_five v o n (fun _ => 1)
  simp only [mul_one] at g
  rcases minority w n with h|h
  · exact ⟨w,t,g,h,pos_of_balance g.ge r⟩
  have m : ∑ i, (-w) i = 0 := by simp [g]
  refine ⟨-w,by simp [neg_smul,sum_neg_distrib,t],m,h,pos_of_balance m.ge ?_⟩
  simpa using r

theorem second_rel (v : I → Space 3) (o : Space 3) (n : Fintype.card I = 5) (i : I) :
    ∃ u : I → ℝ, ∑ j, u j • (v j - o) = 0 ∧ 0 ≤ ∑ j, u j ∧
      u i = 0 ∧ ∃ j, 0 < u j := by
  obtain ⟨u,t,g,r⟩ := vanish_five v o n (fun j => if j=i then 1 else 0)
  simp only [mul_ite,mul_one,mul_zero,sum_ite_eq',mem_univ,ite_true] at g
  rcases le_total 0 (∑ j, u j) with h|h
  · exact ⟨u,t,h,g,pos_of_balance h r⟩
  have m : 0 ≤ ∑ j, (-u) j := by simpa using h
  refine ⟨-u,by simp [neg_smul,sum_neg_distrib,t],m,by simp [g],pos_of_balance m ?_⟩
  simpa using r

end
end EpsNets3D.Transversals.Depth
