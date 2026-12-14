module

public import EpsNetsAnalysis.Transversals.DHJ.Block

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}


/-- 对有限坐标类型归纳，允许在每一步重新编号。 -/
theorem assemble (F : Type → Prop) (same : ∀ I J : Type,I ≃ J → F I → F J)
    (zero : F Empty) (step : ∀ (I : Type) [Fintype I],F I → F (Unit ⊕ I))
    (I : Type) [Fintype I] : F I := by
  refine Fintype.induction_empty_option (P:=fun J => F J)
    (fun _ _ _ e h => same _ _ e h) ?_ (fun J _ h => ?_) I
  · exact same _ _ (Equiv.equivOfIsEmpty ..) zero
  · exact same _ _ ⟨Sum.elim (fun _ => none) some,
      fun x => x.elim (.inl ()) Sum.inr,by rintro (_|a) <;> rfl,by rintro (_|a) <;> rfl⟩
      (step J h)

def Chart.relabel (A : Type) (e : I ≃ J) : Chart A J I :=
  ⟨(Sum.inr ∘ e),fun j => ⟨e.symm j,by simp⟩⟩

def word (l : I → Option A) (v : Option A) (i : I) :=
  match l i with
  | none => v
  | some a => some a

def strand (l : I → Option A) (a : Active l) : Chart A Unit I where
  atPos i := (l i).elim (Sum.inr ()) Sum.inl
  covers _ := by
    obtain ⟨i,h⟩ := a
    exact ⟨i,by simp [h]⟩

theorem strand_lift {l : I → Option A} (a : Active l) (x : Unit → Option A) :
    (strand l a).lift x=word l (x ()) := by
  funext i
  simp only [Chart.lift,Chart.run,strand,word]
  cases l i <;> rfl

theorem word_none (l : I → Option A) : word l none=l := by
  funext i;unfold word;cases l i <;> rfl

theorem word_some (l : I → Option A) (a : A) : word l (some a)=some ∘ fill a l := by
  funext i;simp only [word,Function.comp_apply,fill];cases l i <;> rfl

theorem strand_read {l : I → Option A} (a : Active l) (x : Unit → A) :
    (strand l a).read x=fill (x ()) l := by
  funext i
  simp only [Chart.read,Chart.run,strand,fill]
  cases l i <;> rfl

def Frequent (M : Type) (c : (I → Option A) → Bool) :=
  ∀ E : Chart A M I,∃ x,Active x ∧ c (E.lift x)=true

theorem Frequent.restrict {c : (I → Option A) → Bool} (h : Frequent M c)
    (E : Chart A J I) : Frequent M (c ∘ E.lift) := by
  intro D
  obtain ⟨x,a,t⟩ := h (E.comp D)
  rw [Chart.lift_comp] at t
  exact ⟨x,a,t⟩

def Ramsey (A M I : Type) :=
  ∃ (H : Type) (_ : Fintype H),∀ c : (H → Option A) → Bool,
    Frequent M c → ∃ E : Chart A I H,∀ x,Active x → c (E.lift x)=true

theorem Ramsey.same (e : I ≃ J) (h : Ramsey A M I) : Ramsey A M J := by
  obtain ⟨H,k,t⟩ := h
  refine ⟨H,k,fun c m => ?_⟩
  obtain ⟨E,u⟩ := t c m
  exact ⟨E.comp (Chart.relabel A e),fun x a => by
    rw [Chart.lift_comp];exact u _ (Chart.active _ a)⟩

end
end EpsNets3D.Transversals.DHJ
