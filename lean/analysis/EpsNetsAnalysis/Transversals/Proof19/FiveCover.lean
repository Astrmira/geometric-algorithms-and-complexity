module

public import EpsNetsAnalysis.Transversals.Proof19.CoinLocal

@[expose] public section
namespace EpsNets3D.Transversals.Hard.ProductLaw
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] {S T : Finset I}
  {R : I → J → Prop} {k : ℕ} {p : ℝ} {f g : Act I}

open EpsNets3D.Transversals.Uniform Grid

theorem exact_arity (j : Subsets I k) :
    (req (Complete I k) j).card = k := by
  have h : req (Complete I k) j = j.val := by ext;simp [Complete]
  rw [h,j.property]

theorem cost_bound (I : Type) [Fintype I] (a : 5 ≤ k) (b : k ≤ Fintype.card I) :
    opt (Complete I k) = Fintype.card I - k + 1 ∧
    ∃ E, Relax (Complete I k) 2 true E ∧ E cost = Fintype.card I * (2/k:ℝ) := by
  obtain ⟨h,e⟩ := fourth (R:=Complete I k) a exact_arity
  exact ⟨opt_complete (by omega) b,_,h,e⟩

theorem ten :
    opt (Complete (Fin 10) 5) = 6 ∧
    ∃ E, Relax (Complete (Fin 10) 5) 2 true E ∧ E cost = 4 ∧
      (opt (Complete (Fin 10) 5):ℝ) / E cost = 3/2 := by
  obtain ⟨a,E,h,t⟩ := cost_bound (Fin 10) (k:=5) (by decide) (by decide)
  norm_num at t a
  refine ⟨a,E,h,t,?_⟩
  rw [a,t]
  norm_num

theorem geometric (a : 5 ≤ k) (b : k ≤ Fintype.card I) :
    let N := Fintype.card I + Fintype.card (Subsets I k) + 1
    ∃ d ≤ 2*k+7001*Build.bits N, ∃ x : Core I (Subsets I k) → Space d,
      Whole x (Build.cap N (12*k+7)) ∧ Nav.Valid x ∧
      opt (Eucl x) = Fintype.card I-k+1 ∧
      ∃ E, Relax (Eucl x) 2 true E ∧ E cost = Fintype.card I * (2/k:ℝ) := by
  obtain ⟨S,_,t⟩ := exists_subset_card_eq (s:=(univ:Finset I)) (n:=k) (by rw [card_univ];exact b)
  let : Nonempty (Subsets I k) := ⟨⟨S,t⟩⟩
  have q : Fintype.card I + Fintype.card (Subsets I k) + 1 =
      Fintype.card (Tower.Node I (Subsets I k) Empty) := by
    simp [Tower.Node,Tower.Block,Core]
  obtain ⟨d,p,x,c,s,r⟩ := (Build.frequency q (R:=Complete I k) (k:=k)
    (fun j => (exact_arity j).le) (by omega)).1
  refine ⟨d,p,x,c,s,?_⟩
  obtain ⟨o,E,h,u⟩ := cost_bound I a b
  obtain ⟨G,g,z⟩ := core_moment h
  rw [r,core_cost (possible I (by omega))]
  exact ⟨o,G,g,z.trans u⟩

end
end EpsNets3D.Transversals.Hard.ProductLaw
