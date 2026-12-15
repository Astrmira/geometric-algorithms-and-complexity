module

public import EpsNetsAnalysis.Transversals.DHJ.Cut

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable {F : Pool (Option A)} {a : A} {γ : ℝ}
  {S : (I → Option A) → Prop} {f : (I → Option A) → ℝ}


variable [Fintype A] [Nonempty A]

theorem Little.gate (t : Little F) (m : Lines A) (q : Closed F) (c : Capped F) (a : A) :
    Little (Cut a 0 F) := by
  intro r l
  have p : 0 < r/2 := by positivity
  obtain ⟨I,i,u⟩ := masked m q c p (t _ (by positivity)) a _ p
  refine ⟨I,i,?_⟩
  rintro _ ⟨f,S,d,h,rfl⟩
  have y := u _ ⟨f,S,d,h,rfl⟩
  apply le_trans _ (show av (DHJ.gate S (fun x => f x-r/2))+r/2 ≤ r by linarith)
  have w := av_le (f:=DHJ.gate S (fun x => f x-0))
    (g:=fun x => DHJ.gate S (fun y => f y-r/2) x + r/2)
    (fun x => by unfold DHJ.gate;split <;> linarith)
  simpa only [av,Law.avg_add,Law.avg_const] using w

def Escape (s : Finset A) (F : Pool (Option A)) : Pool (Option A) :=
  fun I g => ∃ f : (I → Option A) → ℝ,∃ B : A → (I → Option A) → Prop,
    F I f ∧ (∀ a,Merged a (B a)) ∧ g=gate (fun x => ¬∀ a ∈ s,B a x) f

omit [Fintype A] [Nonempty A] in
theorem Closed.escape (q : Closed F) (s : Finset A) : Closed (Escape s F) := by
  rintro I J _ ⟨f,B,p,h,rfl⟩ E
  exact ⟨f ∘ E.read,fun a => B a ∘ E.read,q p E,fun a => (h a).sub E,rfl⟩

omit [Fintype A] [Nonempty A] in
theorem Capped.escape (c : Capped F) (s : Finset A) : Capped (Escape s F) := by
  rintro I _ ⟨f,B,p,h,rfl⟩ x
  exact (gate_bound (c p) x).trans (flag_le _)

theorem Ceiling.left [Fintype X] [Fintype Y] (t : Ceiling F X δ)
    (q : Closed F) : Ceiling F (X ⊕ Y) δ := by
  intro f p
  have u : av f ≤ δ := by
    rw [split_av,swap]
    apply av_upper
    intro y
    simpa only [Function.comp_def,Chart.read,Chart.left_run,id] using
      t _ (q p (Chart.left y))
  exact (av_unique f).trans_le u

theorem Ceiling.right [Fintype X] [Fintype Y] (t : Ceiling F Y δ)
    (q : Closed F) : Ceiling F (X ⊕ Y) δ := by
  intro f p
  have u : av f ≤ δ := by
    rw [split_av]
    apply av_upper
    intro x
    simpa only [Function.comp_def,Chart.read,Chart.right_run,id] using
      t _ (q p (Chart.right x))
  exact (av_unique f).trans_le u

end
end EpsNets3D.Transversals.DHJ
