module

public import EpsNetsAnalysis.Transversals.Remaining.SinkChoose

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {C : Finset I} {A : I → Graph I}
  {d : Stars.Task I} {S : Graph I} {B : ℕ} {P : I → Graph I → Graph I}

theorem sum_mask (f : I → ℕ) (C : Finset I) :
    (∑ v, if v ∈ C then f v else 0) = ∑ v ∈ C, f v := by
  rw [← sum_filter,filter_mem_eq_inter,univ_inter]

def together (d : Stars.Task I) (P : I → Graph I → Graph I) (C : Finset I) (A : I → Graph I) :=
  univ.biUnion (finalRows d P C A)

theorem together_bill (p : Pins d P) (h : Valid d C A) :
    d.serve (together d P C A) ∧
    (together d P C A).card + hits d C A + (∑ v ∈ C, d.r v) ≤
      (∑ v, d.r v) + fee C A := by
  have g := merge_size (booked_simple d C A) (A:=finalRows d P C A)
    (fun v => (final_spec p h v).2.1)
  rw [booked_size] at g
  refine ⟨Stars.Task.merge (fun v => (final_spec p h v).1),?_⟩
  apply (Nat.add_le_add_right g _).trans
  unfold fee
  rw [← sum_mask d.r C,← sum_mask (fun v => (A v).card) C,
    ← sum_add_distrib,← sum_add_distrib]
  apply sum_le_sum
  intro v _
  rw [(final_spec p h v).2.2]
  split <;> omega

def charged (d : Stars.Task I) (S : Graph I) (C : Finset I) := ∑ v ∈ C, d.surplus S v

omit [Fintype I] in
theorem incident_total (h : d.serve S) (C : Finset I) :
    fee C (incident S) = (∑ v ∈ C, d.r v) + charged d S C := by
  unfold fee charged
  rw [← sum_add_distrib]
  exact sum_congr rfl fun v _ => Stars.Task.balance h v

def Gain (d : Stars.Task I) (S : Graph I) (B : ℕ) (C : Finset I) :=
  5*B + 5*d.slack S + 3*hits d C (incident S) ≤ 10*S.card + 5*charged d S C

theorem NoGain.gain (q : NoGain d C A) (p : Pins d P) (h : Valid d C A) (s : d.serve S)
    (b : B ≤ (together d P C A).card) : Gain d S B C := by
  have a := q.compare (B:=incident S) (fun v _ => Stars.Task.on_row s v)
  rw [incident_total s] at a
  have y := (together_bill p h).2
  have l := Stars.Task.baseline s
  unfold Gain
  omega

def centers (d : Stars.Task I) (P : I → Graph I → Graph I) (C : Finset I) (F : Oracle I) :=
  together d P C (full d C F)

theorem Reply.centers {F : Oracle I} (h : Reply d C F) (p : Pins d P) :
    d.serve (Choice.centers d P C F) ∧
    ∀ S, d.serve S → ∀ B ≤ (Choice.centers d P C F).card, Gain d S B C := by
  obtain ⟨r,t⟩ := h.finish
  exact ⟨(together_bill p r).1,fun _ s _ b => t.gain p r s b⟩

end
end EpsNets3D.Transversals.Choice
