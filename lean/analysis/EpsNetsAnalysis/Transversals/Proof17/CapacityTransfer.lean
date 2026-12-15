module

public import EpsNetsAnalysis.Transversals.Proof17.CapacityBits

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}

def loadAt (L : List Arc) (f : Choice) (i : Label) :=
  L.countP fun e => decide (tip e (f e) = i)

def Fits (L : List Arc) (s : ℕ) (f : Choice) := ∀ i, charge s i + loadAt L f i ≤ 2

def group (f : Choice) (i : Label) := univ.filter fun e => tip e (f e) = i

def Admitted (f : Choice) := ∀ i, (group f i).card ≤ 2

theorem load_cons : loadAt (e::L) f i = loadAt L f i + if tip e (f e) = i then 1 else 0 := by
  simp [loadAt,List.countP_cons]

theorem lost (h : ¬ ∃ a ∈ L, tip a (f a) = i) : loadAt L f i = 0 := by
  simp only [loadAt,List.countP_eq_zero,decide_eq_true_eq]
  exact fun a t k => h ⟨a,t,k⟩

theorem capped :
    Fits (e::L) s f ↔ charge s (tip e (f e)) < 2 ∧ Fits L (next L s (tip e (f e))) f := by
  constructor
  · intro h
    have p := h (tip e (f e))
    simp only [load_cons,↓reduceIte] at p
    have z : charge s (tip e (f e)) < 2 := by omega
    refine ⟨z, fun j => ?_⟩
    by_cases ex : ∃ a ∈ L, tip a (f a) = j
    · obtain ⟨a,t,rfl⟩ := ex
      rw [next_keeps t,bump_one z]
      have u := h (tip a (f a))
      rw [load_cons] at u
      omega
    rw [lost ex,add_zero];apply at_most
  rintro ⟨z,h⟩ j
  rw [load_cons]
  by_cases ex : ∃ a ∈ L, tip a (f a) = j
  · obtain ⟨a,t,rfl⟩ := ex
    specialize h (tip a (f a))
    rw [next_keeps t,bump_one z] at h
    omega
  rw [lost ex]
  split
  · subst j;omega
  have := at_most s j;omega

theorem load_group (f : Choice) (i : Label) : loadAt order f i = (group f i).card := by
  rw [loadAt,List.countP_eq_length_filter,←List.toFinset_card_of_nodup (unique.filter _),
    List.toFinset_filter]
  have h : order.toFinset = univ := by ext; simp [enumerated]
  simp [group,h]

theorem accepted : Fits order 0 f ↔ Admitted f := by
  simp [Fits,charge,load_group,Admitted]

end
end EpsNets3D.Transversals.Records.Assign
