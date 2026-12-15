module

public import EpsNetsAnalysis.Transversals.Proof19.SiteAssembly

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Build
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower
variable {I J K D : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype D]
  {R : I → J → Prop} {N b k f s e m t : ℕ}

theorem cards (z : N = Fintype.card (Node I J K)) :
    0 < N ∧ Fintype.card I ≤ N ∧ Fintype.card J ≤ N ∧ Fintype.card K ≤ N := by
  simp [Node,Block,Core] at z
  omega

theorem moment (z : N = Fintype.card (Node I J K))
    (u : ∀ j, (req R j).card ≤ f) (v : ∀ i, (req (fun j i => R i j) i).card ≤ s)
    (w : k = min f s) (b : k ≤ N) :
    Models R K (2*k+7001*bits N) (12*k+7) N := by
  obtain ⟨p,a,y,q⟩ := cards z
  obtain ⟨g⟩ := smaller u v w (moment_cap a p k) (moment_cap y p k)
  obtain ⟨⟨d,m,x,c⟩,d',m',x',c'⟩ := assemble p y q (first_room a p b) g
  have h := bits_pos N
  rw [show 12*k+7 = 6*(2*k+1)+1 by omega]
  simp only [Fintype.card_sum,Fintype.card_unit,Fintype.card_fin] at m m'
  exact ⟨⟨d,by omega,x,c⟩,d',by omega,x',c'⟩

theorem frequency (z : N = Fintype.card (Node I J K))
    (u : ∀ j, (req R j).card ≤ k) (b : k ≤ N) :
    Models R K (2*k+7001*bits N) (12*k+7) N := by
  apply moment (f:=k) (s:=N) z u _ (min_eq_left b).symm b
  intro i
  exact (card_le_univ _).trans (cards z).2.2.1

theorem projection (z : N = Fintype.card (Node I J K))
    (u : ∀ j, (req R j).card ≤ k) (w : 0 < k) (b : k ≤ N) :
    Models R K (800*k*bits N+7001*bits N) 13 N := by
  obtain ⟨p,a,y,q⟩ := cards z
  obtain ⟨f,l⟩ := second_room a p b
  have r := f.dim
  simp only [Fintype.card_sum,Fintype.card_unit,Fintype.card_fin,Nat.cast_add,Nat.cast_one] at r
  obtain ⟨g⟩ := sketch w u (le_refl (length k N)) (pair a y) (by omega) l
  obtain ⟨⟨d,m,x,c⟩,d',m',x',c'⟩ := assemble (D:=Unit ⊕ Fin (length k N)) p y q f g
  have h := bits_pos N
  simp only [Fintype.card_sum,Fintype.card_unit,Fintype.card_fin] at m m'
  unfold length at m m'
  exact ⟨⟨d,by nlinarith,x,c⟩,d',by nlinarith,x',c'⟩

end
end EpsNets3D.Transversals.Hard.Build
