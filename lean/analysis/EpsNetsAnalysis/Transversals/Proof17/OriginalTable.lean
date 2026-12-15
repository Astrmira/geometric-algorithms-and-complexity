module

public import EpsNetsAnalysis.Transversals.Proof17.OriginalCenters

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}

theorem two_points (g : Admitted f) (p : Arc → Center) : Collinear f p := by
  intro i
  by_cases h : (group f i).card = 2
  · obtain ⟨a,b,_,t⟩ := card_eq_two.mp h
    refine ⟨p a,p b-p a,fun e u => ?_⟩
    have k : e ∈ group f i := mem_filter.mpr ⟨mem_univ _,u⟩
    rw [t,mem_insert,mem_singleton] at k
    obtain rfl|rfl := k
    · exact ⟨0,by simp [along]⟩
    exact ⟨1,by simp [along]⟩
  have v := g i
  have l : (group f i).card ≤ 1 := by omega
  by_cases m : (group f i).Nonempty
  · obtain ⟨a,q⟩ := m
    refine ⟨p a,0,fun e t => ⟨0,?_⟩⟩
    rw [card_le_one.mp l e (mem_filter.mpr ⟨mem_univ _,t⟩) a q]
    simp [along]
  exact ⟨0,0,fun e t => (m ⟨e,mem_filter.mpr ⟨mem_univ _,t⟩⟩).elim⟩

theorem two_original : Admitted original := by
  unfold Admitted
  decide +kernel

def originalKind {m : ℕ} : Node m → Kind :=
  Sum.elim (fun p => .inl p.1) (fun d => .inr (!sign d))

theorem original_targets {m : ℕ} [NeZero m] {R : Node m → Node m → Prop}
    (h : Spec R) : Witnesses R originalKind original := by
  intro e
  let D : Disk m := .inl (e,0)
  refine ⟨.inr D,!side (key e),⟨e,false,baseCenter e,rfl,base_realized e,sign_center e⟩,?_⟩
  rintro (p|d) t
  · change ¬has (bucket e false) p.1
    exact fun k => (h.test p D).mp t (.inl (base_label.mp k))
  exact congrArg Bool.not (h.opposite d D t)

end
end EpsNets3D.Transversals.Records.Assign
