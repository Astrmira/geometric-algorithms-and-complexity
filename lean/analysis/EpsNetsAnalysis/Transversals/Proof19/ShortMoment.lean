module

public import EpsNetsAnalysis.Transversals.Proof19.FiniteLabelling

@[expose] public section
namespace EpsNets3D.Transversals.Hard.SparseCode
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Packing
variable {n k m t τ d : ℕ} {F I J : Type} [Field F] [Fintype F] [Fintype I]
  {H : J → Option F ↪ I} {f : Act I} {G : List (List ℕ)}

def Checked (F : Type) [Field F] [Fintype F] (n k m τ t : ℕ) (G : List (List ℕ)) :=
  G.length=m ∧ (∀ j, (req (family n G) j).card=k) ∧
  (∃ H : Labelling F n G, table H = family n G) ∧
  ∀ H : Labelling F n G, table H = family n G →
    Relax (family n G) t true (moment H τ) ∧
    (∀ i, moment H τ (bit i) = 1/Fintype.card F) ∧
    moment H τ cost = n/Fintype.card F

theorem certify (l : G.length=m) (v : legal n k G = true) (s : sorted G = true)
    (z : k = Fintype.card F+1) (b : visit k τ t G 0 [] = true) :
    Checked F n k m τ t G := by
  refine ⟨l,legal_card v,realize v z,?_⟩
  intro H e
  have h := verified v s z b e
  have u := valid h
  rw [e] at u
  have y := expansion h τ
  exact ⟨u,marginal y,by rw [total y,Fintype.card_fin]⟩

end
end EpsNets3D.Transversals.Hard.SparseCode
