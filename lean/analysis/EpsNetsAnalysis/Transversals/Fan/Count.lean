module

public import EpsNetsAnalysis.Transversals.Fan.Cut

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}


variable {c : Key}

theorem side_sub : side U V B H c ⊆ U := filter_subset ..
theorem earlier_sub : earlier U V B H c ⊆ U := filter_subset ..

theorem side_quantity (Z : Finset Key) (U : Finset I) (V : I → ℝ) (B H : ℕ) :
    ∑ z ∈ Z,((side U V B H z).card:ℝ) ≤ (H+1:ℝ)*U.card := by
  apply Occurrences.count (U:=side U V B H) (fun _ _ => side_sub)
  intro p _
  let T := Occurrences.through Z (side U V B H) p
  have h (k) (t : k ∈ T) : k.1 ≤ H ∧ level U V B k.1 p=k.2 :=
    (mem_filter.mp (Occurrences.incident.mp t).2).2
  have z : Set.InjOn Prod.fst (T : Set Key) := by
    intro a r b v e
    refine Prod.ext e ?_
    exact (h a r).2.symm.trans ((congrArg (fun i => level U V B i p) e).trans (h b v).2)
  have u : T.image Prod.fst ⊆ range (H+1) := by
    intro _ t
    obtain ⟨a,b,rfl⟩ := mem_image.mp t
    exact mem_range.mpr (Nat.lt_succ_of_le (h _ b).1)
  have r := card_le_card u
  rw [card_range,card_image_of_injOn z] at r
  exact_mod_cast r

theorem earlier_quantity (Z : Finset Key) (U : Finset I) (V : I → ℝ) (B H : ℕ) :
    ∑ z ∈ Z,((earlier U V B H z).card:ℝ) ≤ (H+1:ℝ)*B*U.card := by
  apply Occurrences.count (U:=earlier U V B H) (fun _ _ => earlier_sub)
  intro p _
  let T := Occurrences.through Z (earlier U V B H) p
  have a : ∀ k ∈ T,k.1 ∈ range (H+1) :=
    fun _ h => mem_range.mpr (Nat.lt_succ_of_le
      (mem_filter.mp (Occurrences.incident.mp h).2).2.1)
  have r (i) (_ : i ∈ range (H+1)) : (T.filter fun k => k.1=i).card ≤ B := by
    let R := T.filter fun k => k.1=i
    have x : Set.InjOn Prod.snd (R : Set Key) := fun _ p _ q e =>
      Prod.ext ((mem_filter.mp p).2.trans (mem_filter.mp q).2.symm) e
    have y : R.image Prod.snd ⊆ Ico (level U V B i p) (level U V B i p+B) := by
      intro _ t
      obtain ⟨z,r,rfl⟩ := mem_image.mp t
      obtain ⟨s,f⟩ := mem_filter.mp r
      obtain ⟨_,_,d,v⟩ := mem_filter.mp (Occurrences.incident.mp s).2
      rw [←f]
      exact mem_Ico.mpr ⟨v.elim (fun e => e.le) (fun e => e.2.le),d⟩
    exact (card_image_of_injOn x).symm.trans_le ((card_le_card y).trans_eq (by simp))
  simpa using Occurrences.charge (g:=Prod.fst) (n:=fun _ => B) (w:=B) (u:=fun _ => 1)
    a r (fun _ _ => by norm_num) (fun _ _ => by simp)

end
end EpsNets3D.Transversals.Fan
