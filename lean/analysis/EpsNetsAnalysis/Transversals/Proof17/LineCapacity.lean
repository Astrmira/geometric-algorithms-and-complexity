module

public import EpsNetsAnalysis.Transversals.Proof17.LineRegions

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {p : Arc → Center}

/-- 不同端点可使用不同直线，且直线不必通过相切点。 -/
def Collinear (f : Choice) (p : Arc → Center) :=
  ∀ i, ∃ o v : Center, ∀ e, tip e (f e) = i → ∃ t, p e = along o v t

def Realized (f : Choice) (p : Arc → Center) :=
  ∀ e, Region (tip e (f e)) (bucket e (f e)) (p e)

theorem two_slots (h : Realized f p) (t : Collinear f p) : Admitted f := by
  intro i
  obtain ⟨o,v,g⟩ := t i
  have m : ∀ e ∈ group f i, ∃ s, Region i (bucket e (f e)) (along o v s) := by
    intro e k
    have a := (mem_filter.mp k).2
    obtain ⟨s,r⟩ := g e a
    exact ⟨s,a ▸ r ▸ h e⟩
  by_contra! k
  obtain ⟨a,b,c,u,w,z,x,y,r⟩ := two_lt_card_iff.mp k
  obtain ⟨A,l⟩ := m a u
  obtain ⟨B,n⟩ := m b w
  obtain ⟨C,q⟩ := m c z
  rcases middle_exists A B C with d|d|d
  · exact no_middle d l n q (fails_middle u w z x y r)
  · exact no_middle d n q l (fails_middle w z u r x.symm y.symm)
  exact no_middle d q l n (fails_middle z u w y.symm r.symm x)

end
end EpsNets3D.Transversals.Records.Assign
