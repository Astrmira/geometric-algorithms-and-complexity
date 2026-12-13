module

public import EpsNetsAnalysis.Transversals.Clones.Witness

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

theorem Spec.lift (h : Spec m p q a b) (l : 2 ≤ m) (e : m = Fintype.card I) :
    SA (Table I) (wt p q) (pair p q a b) := by
  obtain ⟨p0,p1⟩ := h.bound_p
  obtain ⟨q0,q1⟩ := h.bound_q
  obtain ⟨a0,ap,aq,pa,qa⟩ := h.bound_a
  obtain ⟨b0,bp,bq,pq⟩ := h.bound_b
  have w : (m-2)*a ≥ 0 := mul_nonneg (by linarith) a0
  have v : (m-1)*b ≥ 0 := mul_nonneg (by linarith) b0
  refine ⟨feasible _ ?_ ?_ ?_ ?_,?_,?_,?_,?_,?_,?_,?_⟩
  · rintro ⟨r,i⟩;cases r <;> simp [wt,p0,q0]
  · rintro ⟨r,i⟩;cases r <;> simp [wt,p1,q1]
  · rw [wt_x,←e];exact h.base
  · intro i;rw [wt_x,wt_z,←e];exact h.top
  · rintro ⟨r,i⟩;simp [pair]
  · rintro ⟨r,i⟩ ⟨s,j⟩
    cases r <;> cases s <;> simp [pair,wt,eq_comm]
  · rintro ⟨r,i⟩ ⟨s,j⟩
    cases r <;> cases s <;> by_cases u : i=j <;> simp [pair,wt,u] <;> linarith
  · rintro ⟨r,i⟩ ⟨s,j⟩
    cases r <;> cases s <;> by_cases u : i=j <;> simp [pair,wt,u] <;> linarith
  · rintro ⟨r,i⟩ ⟨s,j⟩
    cases r <;> cases s <;> by_cases u : i=j <;> simp [pair,wt,u] <;> linarith
  · rintro ⟨r,i⟩ ⟨s,j⟩
    cases s
    · rw [Clone.base]
      cases r
      · rw [ff,←e];exact le_add_of_nonneg_right h.arms
      rw [tf,←e];exact h.raised
    rw [Clone.top]
    cases r
    · rw [ff,ft,←e]
      by_cases u : i=j <;> simp [wt,pair,u] <;> linarith [h.miss]
    rw [tf,tt,←e]
    simp [wt,pair]
    linarith [h.arms]
  · rintro ⟨r,i⟩ ⟨s,j⟩
    cases s
    · rw [Clone.base,comp_x,wt_x]
      cases r
      · rw [ff,←e];exact h.base_u
      rw [tf,←e];exact h.base_t
    rw [Clone.top,comp_x,comp_z,wt_x,wt_z]
    cases r
    · rw [ff,ft,←e]
      by_cases u : i=j <;> simp [wt,pair,u] <;> linarith [h.adj]
    rw [tf,tt,←e]
    simp [wt,pair]
    linarith [h.clone]

end
end EpsNets3D.Transversals.Clone
