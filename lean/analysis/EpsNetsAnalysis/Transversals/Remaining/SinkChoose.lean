module

public import EpsNetsAnalysis.Transversals.Remaining.SinkMoves

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {C : Finset I} {A : I → Graph I} {d : Stars.Task I}
  {u v w : I}

def owner (d : Stars.Task I) (C : Finset I) (A : I → Graph I) (v : I) :=
  if m : v ∈ claimed d C A then Classical.choose (claimed_iff.mp m).2 else v

theorem owner_spec (m : v ∈ claimed d C A) :
    owner d C A v ∈ C ∧ {owner d C A v,v} ∈ A (owner d C A v) ∧ asks d v (owner d C A v) := by
  rw [owner,dite_eq_left m]
  exact Classical.choose_spec (claimed_iff.mp m).2

def booked (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :=
  (claimed d C A).image fun v => ({owner d C A v,v} : Finset I)

theorem booked_size (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :
    (booked d C A).card = hits d C A := by
  rw [hits_card]
  apply card_image_of_injOn
  intro v mv w mw e
  dsimp only at e
  have t : v ∈ ({owner d C A w,w} : Finset I) := by rw [← e]; simp
  rcases mem_insert.mp t with a|a
  · exact ((claimed_iff.mp mv).1 (a.symm ▸ (owner_spec mw).1)).elim
  exact mem_singleton.mp a

theorem booked_simple (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :
    Simple (booked d C A) := by
  intro e m
  obtain ⟨v,b,rfl⟩ := mem_image.mp m
  have n : owner d C A v ≠ v := fun t => (claimed_iff.mp b).1 (t ▸ (owner_spec b).1)
  simp [n]

theorem booked_center (d : Stars.Task I) (A : I → Graph I) (m : u ∈ C) :
    incident (booked d C A) u ⊆ A u := by
  intro e b
  obtain ⟨v,r,rfl⟩ := mem_image.mp (inc.mp b).1
  have q := (mem_insert.mp (inc.mp b).2).resolve_right
    (fun t => (claimed_iff.mp r).1 ((mem_singleton.mp t) ▸ m))
  rw [q]
  exact (owner_spec r).2.1

theorem booked_sink (d : Stars.Task I) (A : I → Graph I) (m : v ∉ C) :
    d.extend v (incident (booked d C A) v) (d.r v) := by
  have q : ∀ e ∈ incident (booked d C A) v, v ∈ claimed d C A ∧ e = {owner d C A v,v} := by
    intro e b
    obtain ⟨w,r,rfl⟩ := mem_image.mp (inc.mp b).1
    have z := mem_singleton.mp ((mem_insert.mp (inc.mp b).2).resolve_left
      (fun l => m (l.symm ▸ (owner_spec r).1)))
    rw [z]
    exact ⟨r,rfl⟩
  by_cases c : v ∈ claimed d C A
  · exact Stars.Task.smaller (owner_spec c).2.2 (fun e b => mem_singleton.mpr (q e b).2)
  exact Stars.Task.smaller (d.empty_row v) (fun e b => (c (q e b).1).elim)

def Pins (d : Stars.Task I) (P : I → Graph I → Graph I) :=
  ∀ v K, d.extend v K (d.r v) → d.row v (P v K) ∧ K ⊆ P v K ∧ (P v K).card = d.r v

def finalRows (d : Stars.Task I) (P : I → Graph I → Graph I) (C : Finset I) (A : I → Graph I) (v : I) :=
  if v ∈ C then A v else P v (incident (booked d C A) v)

theorem final_spec {P : I → Graph I → Graph I} (p : Pins d P) (h : Valid d C A) (v : I) :
    d.row v (finalRows d P C A v) ∧ incident (booked d C A) v ⊆ finalRows d P C A v ∧
    (finalRows d P C A v).card = if v ∈ C then (A v).card else d.r v := by
  unfold finalRows
  split
  next m => exact ⟨h v m,booked_center d A m,rfl⟩
  next m => exact p _ _ (booked_sink d A m)

end
end EpsNets3D.Transversals.Choice
