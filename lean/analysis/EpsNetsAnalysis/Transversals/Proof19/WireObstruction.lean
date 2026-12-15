module

public import EpsNetsAnalysis.Transversals.Proof19.WireCut

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Cut
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Lattice NetGraph
variable {P : List Pt} {s t x y u : Pt}

def minimal (P : List Pt) (s t : Pt) := ∀ x ∈ P, ∀ y ∈ P, x ≠ y →
  included P x y s t → x=s ∧ y=t

def possible (P : List Pt) (s u : Pt) :=
  ∃ (x y : Site P) (G : Graph (Site P)),
    x.val = s ∧ y.val = u ∧ good (rangeDist P) G ∧ y ∉ G.adj x

theorem live_min (b : live P s t) : minimal P s t := fun _ a _ c n => unique b a c n

theorem omit_edge (b : live P s t) (a : u ∈ P) (p : improves s u t) : possible P s u := by
  let x : Site P := ⟨s,List.mem_toFinset.mpr b.1⟩
  let y : Site P := ⟨u,List.mem_toFinset.mpr a⟩
  let z : Site P := ⟨t,List.mem_toFinset.mpr b.2.1⟩
  obtain ⟨G,f,r⟩ := not_forced (x:=x) (y:=y) (z:=z) b p
  exact ⟨x,y,G,rfl,rfl,f,r⟩

/-- 三行在整张无向表上都严格极小。两个跨切口的变量均可缺席，故都不是必选边。 -/
theorem obstruction :
    left.1 < 325 ∧ 325 < tooth.1 ∧ 325 < far.1 ∧ tooth ≠ far ∧
    possible corridor left tooth ∧ possible corridor left far ∧
    improves left tooth tooth ∧ improves left far tooth ∧
    improves tooth left left ∧ improves far left left ∧
    minimal corridor left tooth ∧ minimal corridor tooth left ∧ minimal corridor far left := by
  have h : improves left far tooth := by unfold improves;decide +kernel
  have g := reflex forward.2.2.1
  exact ⟨by decide,by decide,by decide,by decide,omit_edge forward forward.2.1 g,
    omit_edge forward long_back.1 h,g,h,reflex backward.2.2.1,reflex long_back.2.2.1,
    live_min forward,live_min backward,live_min long_back⟩

end
end EpsNets3D.Transversals.Hard.Cut
