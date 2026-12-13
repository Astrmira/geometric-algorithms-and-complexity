module

public import EpsNetsAnalysis.Transversals.Clones.Witness

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

theorem integral (r : 2 ≤ Fintype.card I) : opt (Table I) = 2 := by
  obtain ⟨i,j,e⟩ := Fintype.one_lt_card_iff.mp r
  have c : Cover (Table I) {(false,i),(false,j)} := by
    rintro ⟨b,k⟩
    by_cases h : i=k
    · exact ⟨(false,j),by simp,by cases b <;> simp [Table,←h,e.symm]⟩
    exact ⟨(false,i),by simp,by cases b <;> simp [Table,h]⟩
  refine le_antisymm (c.opt_le.trans (by simp [e])) ?_
  obtain ⟨T,h,l⟩ := (solvable I).attains
  obtain ⟨⟨b,k⟩,v,w⟩ := h (false,i)
  have a : b=false := by simpa [Table] using w
  subst b
  obtain ⟨y,s,t⟩ := h (true,k)
  have q : y ≠ (false,k) := by rintro rfl;simp [Table] at t
  rw [←l]
  exact (show ({y,(false,k)}:Finset (V I)).card=2 by simp [q]).ge.trans
    (card_le_card (insert_subset s (singleton_subset_iff.mpr v)))

theorem fractional (e : m = Fintype.card I) (r : 2 ≤ m) : lp (Table I) = (m+1)/m := by
  have f : 0 < m := by linarith
  have a : 1 ≤ m := by linarith
  have b : 1 ≤ m*m := by nlinarith
  have k : Feasible (Table I) (wt (1/m) (1/(m*m))) := by
    apply feasible
    · rintro ⟨u,i⟩;cases u <;> simp [wt] <;> positivity
    · rintro ⟨u,i⟩;cases u <;> simp [wt] <;> field_simp <;> linarith
    · rw [wt_x,←e];field_simp;exact le_rfl
    intro i
    rw [wt_x,wt_z,←e]
    change 1 ≤ m*(1/m)+m*(1/(m*m))-1/m
    field_simp
    linarith
  apply le_antisymm
  · apply k.lp_le.trans_eq
    rw [total,wt_x,wt_z,←e]
    field_simp
  obtain ⟨w,c,t⟩ := (solvable I).optimal
  have i : Nonempty I := Fintype.card_pos_iff.mp (Nat.cast_pos (α:=ℝ) |>.mp (e ▸ f))
  have u := c.hit (false,i.some)
  rw [base] at u
  have v := sum_le_sum (s:=univ) (fun j => fun _ => c.hit (true,j))
  simp only [top,sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul,←e] at v
  rw [←t,total,div_le_iff₀ f]
  unfold X at *
  linarith

end
end EpsNets3D.Transversals.Clone
