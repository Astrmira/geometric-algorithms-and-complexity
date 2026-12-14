module

public import EpsNetsAnalysis.Transversals.Remaining.CubicBase

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {V E : Type} [Fintype V] [Fintype E] {G : Cubic V E} {k : ℕ}

theorem prune_score (G : Cubic V E) (x : V → Bool) :
    ∃ y, Safe G y ∧ omitSize x ≤ omitSize y + inside G x := by
  let F := univ.filter fun e => x (G.left e) = false ∧ x (G.right e) = false
  let D := F.image G.left
  let y := fun v => if v ∈ D then true else x v
  have c : F.card = inside G x := by
    unfold F inside
    rw [card_filter]
    refine sum_congr rfl fun e _ => ?_
    cases x (G.left e) <;> cases x (G.right e) <;> decide
  have d : D.card ≤ inside G x := card_image_le.trans_eq c
  have v (u : V) : (!x u).toNat ≤ (!y u).toNat + (if u ∈ D then 1 else 0) := by
    unfold y
    split <;> cases x u <;> decide
  refine ⟨y,?_,?_⟩
  · intro e
    by_cases t : e ∈ F
    · exact .inl (by simp [y,show G.left e ∈ D from mem_image_of_mem _ t])
    have n : ¬ (x (G.left e) = false ∧ x (G.right e) = false) :=
      fun b => t (mem_filter.mpr ⟨mem_univ _,b⟩)
    unfold y
    split_ifs
    · exact .inl rfl
    · exact .inl rfl
    · exact .inr rfl
    by_cases w : x (G.left e)=false
    · exact .inr (Bool.eq_true_of_not_eq_false (fun t => n ⟨w,t⟩))
    exact .inl (Bool.eq_true_of_not_eq_false w)
  have s := sum_le_sum (s:=univ) fun i _ => v i
  rw [sum_add_distrib,sum_boole,Nat.cast_id] at s
  have eq : univ.filter (fun i => i ∈ D) = D := by ext; simp
  rw [eq] at s
  exact s.trans (Nat.add_le_add_left d _)

theorem cut_bound (h : Bounded G k) (x : V → Bool) :
    size x + crossing G x ≤ Fintype.card V + 2*k := by
  obtain ⟨y,w,u⟩ := prune_score G x
  have a := h y w
  have b := crossing_id G x
  have c := omit_comp x
  omega

end
end EpsNets3D.Transversals.LongGap
