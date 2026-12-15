module

public import EpsNetsAnalysis.Transversals.Proof19.ApproxEuclid

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Reduce
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J L K U V : Type} {R : I → J → Prop} {k n d : ℕ} {C B : ℝ}
variable [Fintype I] [Fintype J] [Nonempty I] [Nonempty J]

open Guard
omit [Nonempty J] in
theorem hyperbolic {x : Sites I J → ℝ × Space d}
    (v : Solvable R) (h : Image R x) : Transfer R (tests x) 1 := by
  constructor
  · rw [Guard.exact_cost v h];omega
  intro A a
  choose y g using v
  let φ : Sites I J → I := Sum.elim (Sum.elim id (fun _ => Classical.arbitrary I)) y
  refine ⟨A.image φ,?_,by rw [one_mul];exact card_image_le⟩
  intro j
  obtain ⟨u,p,q⟩ := a (.inr j)
  refine ⟨_,mem_image_of_mem _ p,?_⟩
  rcases u with (i|i)|i
  · exact (h.target _ _).mp q
  · exact ((h.target _ _).mp q).elim
  have l : Sum.inr i = (Sum.inr j : Sites I J) := (h.isolated _ _).mp q
  exact Sum.inr.inj l ▸ g i

theorem hyper_transfer (h : Solvable R) (a : ∀ j, (req R j).card ≤ k)
    (b : Function.Injective (req R)) (g : 0 ≤ C) (f : C < B) :
    let L := Fin (pads C B k)
    ∃ x : Sites (L×I) (L×J) → ℝ × Space (2*k+1),
      Image (many L R) x ∧ Factor R (tests x) C B := by
  obtain ⟨p,_,l⟩ := padding f k
  let : NeZero (pads C B k) := ⟨p.ne'⟩
  obtain ⟨x,u⟩ := Curve.hyperbolic (arity (L:=Fin (pads C B k)) a) (unique_rows h b)
  exact ⟨x,u,approximation (by decide : 0 < 1) h (hyperbolic (solvable _ h) u) g f (by simpa)⟩

end
end EpsNets3D.Transversals.Hard.Reduce
