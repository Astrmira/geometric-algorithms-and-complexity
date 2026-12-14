module

public import EpsNetsAnalysis.Transversals.Remaining.RowLower

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open NetGraph

variable {R n k h : ℕ} {J T : Type} [Fintype J] [Fintype T] (L : Layout R n k h J T)

theorem Layout.all_lower (r : 0 < R) (neg : ¬ L.input.clique)
    {G : Sites R n k T → Finset (Sites R n k T)} (a : Directed (metricZ L.place) G) :
    R*(k+1)+2*(R-1) ≤ mass G := by
  have b (i : Fin R) : (adj i).card+(k+1) ≤ (G (.inl i)).card := by
    have ne := mt (L.root_lower (a (.inl i))) neg
    omega
  have c := sum_le_sum (s:=univ) fun i _ => b i
  rw [sum_add_distrib,adj_total r,sum_const,card_univ,Fintype.card_fin,smul_eq_mul,add_comm] at c
  rw [mass,Fintype.sum_sum_type]
  exact c.trans (Nat.le_add_right _ _)

def gap (k B Y : ℕ) := (2*(k+3)+1)*B < 2*(k+3)*Y

theorem Layout.equivalence (q : 0 < k) (a : 2*(Fintype.card (Core n k T))^2 < R) :
    let b := budget R k (Fintype.card (Core n k T))
    (L.input.clique ↔ DirectedYes (metricZ L.place) b) ∧
    (¬L.input.clique → ∀ G, Directed (metricZ L.place) G →
      2*b+R < 2*mass G ∧ gap k b (mass G)) := by
  intro b
  have r : 0 < R := by omega
  have c (ne : ¬ L.input.clique) (G) (t : Directed (metricZ L.place) G) :=
    DistinctDistances.amplified (k:=k) (K:=b) (yes:=b) a rfl le_rfl (L.all_lower r ne t)
  refine ⟨⟨fun p => L.all_upper q p r,?_⟩,c⟩
  rintro ⟨G,t,m⟩
  by_contra ne
  have := (c ne G t).1
  omega

end
end EpsNets3D.Transversals.Parametric
