module

public import EpsNetsAnalysis.Transversals.Proof19.DirectedMoment

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Send
variable {I U J : Type} {t : ℕ} {E : Exp I} {R : I → J → Prop} {a : U → I}

def DropOK (R : I → J → Prop) (a : U → I) :=
  Function.Injective a ∧ ∀ i j, R i j → ∃ u, a u = i

def trimmed (R : I → J → Prop) (a : U → I) (u : U) := R (a u)

variable [Fintype U]
def trim (a : U → I) (S : Finset I) := univ.filter fun u => a u ∈ S

theorem DropOK.leaner (h : DropOK R a) (S : Finset I) : (trim a S).card ≤ S.card := by
  rw [←card_image_of_injective _ h.1]
  apply card_le_card
  intro i w
  obtain ⟨u,b,rfl⟩ := mem_image.mp w
  exact (mem_filter.mp b).2

theorem DropOK.shrink (h : DropOK R a) {S : Finset I} (p : Cover R S) :
    Cover (trimmed R a) (trim a S) := by
  intro j
  obtain ⟨i,u,b⟩ := p j
  obtain ⟨w,rfl⟩ := h.2 _ _ b
  exact ⟨w,mem_filter.mpr ⟨mem_univ _,u⟩,b⟩

theorem DropOK.exact [Fintype I] (h : DropOK R a) (b : Solvable R) :
    opt (trimmed R a) = opt R := by
  obtain ⟨S,p,q⟩ := b.attains
  have w := h.shrink p
  refine le_antisymm (w.opt_le.trans ((h.leaner S).trans q.le)) ?_
  obtain ⟨T,e,c⟩ := w.solvable.attains
  have y : Cover R (T.image a) := fun j => by
    obtain ⟨u,d,r⟩ := e j
    exact ⟨_,mem_image_of_mem _ d,r⟩
  exact y.opt_le.trans (card_image_le.trans c.le)

theorem DropOK.eq [Fintype I] (h : DropOK R a) (j : J) :
    req R j = (req (trimmed R a) j).image a := by
  ext i
  simp only [mem_req,mem_image,trimmed]
  constructor
  · intro b
    obtain ⟨u,rfl⟩ := h.2 _ _ b
    exact ⟨u,b,rfl⟩
  rintro ⟨u,b,rfl⟩
  exact b

theorem trim_bit (a : U → I) (u : U) :
    pull (trim a) (bit u) = bit (a u) := by
  ext;simp [pull_bit,trim]

theorem trim_simple (a : U → I) : Simple (trim a) :=
  fun u => .inr (.inr ⟨a u,trim_bit _ u⟩)

end
end EpsNets3D.Transversals.Hard.Tower
