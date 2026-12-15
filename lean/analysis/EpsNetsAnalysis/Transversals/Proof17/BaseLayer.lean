module

public import EpsNetsAnalysis.Transversals.Proof17.Restriction

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}
variable [Fintype A] {v : A → Space 3} {p : A}

omit [DecidableEq A] in
theorem vertices_three (g : General v univ) (n : Fintype.card A = 3) :
    points v univ = univ := by
  refine eq_univ_of_forall fun i => mem_filter.mpr ⟨mem_univ _,?_⟩
  obtain ⟨a,u⟩ := g univ Subset.rfl (by rw [card_univ,n];decide)
    (fun j => if j=i then 1 else 0)
  refine ⟨(innerSL ℝ a.1).toLinearMap,fun j _ l => ?_⟩
  have e := u i (mem_univ _)
  have b := u j (mem_univ _)
  rw [FreeSites.eval,ite_eq_left rfl] at e
  rw [FreeSites.eval,ite_eq_right l] at b
  change inner ℝ a.1 (v j) < inner ℝ a.1 (v i)
  linarith

theorem top_count (g : General v univ) (b : Selector v) (n : 3 ≤ Fintype.card A) :
    (∑ D : Parts A 3, onLayer b D 0) = 2*((points v univ).card : ℝ)-4 := by
  by_cases t : Fintype.card A = 3
  · have u (D : Parts A 3) : onLayer b D 0 = 2 := by
      have s := layer_size g b D
      have h : (high b D).card = 0 := by omega
      have l : (low b D).card = 0 := by omega
      norm_num [onLayer,flag,h,l]
    simp_rw [u]
    rw [sum_const,card_univ,pieces,vertices_three g t,card_univ,t,Nat.choose_self]
    norm_num
  have e := Fan.euler v g (by omega) b 1 le_rfl (by omega)
  rw [ways_one,cardTriangle,ite_eq_left rfl,Nat.sub_self,facets] at e
  simp_rw [layer_count g] at e
  linarith

theorem boundary_count (g : General v univ) (b : Selector v) (n : 3 ≤ S.card) :
    boundary b S = 2*((points v S).card : ℝ)-4 := by
  have h := general_tuple g (x:=(Subtype.val : S → A)) Subtype.val_injective
  have z := points_num (w:=v) (x:=(Subtype.val : S → A)) Subtype.val_injective
  rw [proj_support] at z
  rw [← aligned_sum,top_count h _ (by rw [Fintype.card_coe];exact n),z]

def missed (v : A → Space 3) (S V : Finset A) :=
  ∑ i ∈ S, flag (i ∈ V ∧ i ∉ points v V)

theorem true_count (g : General v univ) (b : Selector v) (q : T ⊆ S) (n : 3 ≤ T.card) :
    boundary b T + 2*missed v S T = 2*(T.card:ℝ)-4 := by
  have h : missed v S T = ((T \ points v T).card : ℝ) := by
    rw [missed,flag_sum]
    congr 2
    ext i
    simp only [mem_filter]
    exact ⟨fun t => Finset.mem_sdiff.mpr t.2,fun t => ⟨q (Finset.mem_sdiff.mp t).1,Finset.mem_sdiff.mp t⟩⟩
  rw [boundary_count g b n,h,card_sdiff_of_subset (points_sub ..),
    Nat.cast_sub (card_le_card (points_sub ..))]
  ring

end
end EpsNets3D.Transversals.Records.Prefix
