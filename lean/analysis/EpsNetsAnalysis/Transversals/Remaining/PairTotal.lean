module

public import EpsNetsAnalysis.Transversals.Remaining.PairRoots

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {S : Graph I} {d : Stars.Task I} {D : I → I → ℝ}
  {G : NetGraph.Graph I} {v z : I}

theorem endpoints (s : d.serve S) :
    (vertices S).card ≤ d.slack S + (low d S).card + (high d S).card := by
  let W := univ.filter fun v => 0 < d.surplus S v
  have w : W.card ≤ d.slack S := by
    have t : W.card = ∑ v, if 0 < d.surplus S v then (1:ℕ) else 0 := by simp [W]
    rw [t]
    refine sum_le_sum fun v _ => ?_
    split <;> omega
  have u : vertices S ⊆ W ∪ low d S ∪ high d S := by
    intro v m
    obtain ⟨e,l,q⟩ := verts.mp m
    have p := card_pos.mpr (show (incident S v).Nonempty from ⟨e,inc.mpr ⟨l,q⟩⟩)
    rw [Stars.Task.balance s] at p
    simp only [mem_union,low,high,W,mem_filter,mem_univ,true_and]
    omega
  exact (card_le_card u).trans ((card_union_le _ _).trans
    (Nat.add_le_add_right ((card_union_le _ _).trans (Nat.add_le_add_right w _)) _))

theorem bridge (s : d.serve S) (D : I → I → ℝ) (m : z ∈ vertices S) (n : z ∉ low d S) :
    Fintype.card I + (paired d S).card ≤
    (blocked D S z).card + d.slack S + (low d S).card + (high d S).card := by
  have e : blocked D S z ∪ vertices S = univ := by
    apply eq_univ_of_forall
    intro v
    by_cases t : v ∈ vertices S
    · exact mem_union_right _ t
    exact mem_union_left _ (mem_filter.mpr ⟨mem_univ _,fun r => t (r.symm ▸ m),
      fun u b => (t (into b (by simp))).elim⟩)
  have a := card_union_add_card_inter (blocked D S z) (vertices S)
  rw [e,card_univ] at a
  have k := pair_frozen s D n
  have c := endpoints s
  omega

theorem all_paired (s : d.serve S) (h : vertices S ⊆ low d S) : 2*S.card ≤ (low d S).card := by
  have a := (d.simple.mono s.1).degree _ h
  rw [sum_congr rfl (g:=fun _ => 1) (fun _ m => low_row s m),sum_const,smul_eq_mul,mul_one] at a
  exact a.ge

-- 非配对的活动端点可作公共目标。剩余情形的整个残余图就是匹配。
theorem active_sites (g : NetGraph.good D G) (e : S = edges (NetGraph.rest D G))
    (s : d.serve S) :
    Fintype.card I + (paired d S).card ≤ NetGraph.cost (NetGraph.forced D) +
      d.slack S + (low d S).card + (high d S).card ∨ 2*S.card ≤ (low d S).card := by
  by_cases k : vertices S ⊆ low d S
  · exact .inr (all_paired s k)
  obtain ⟨z,m,l⟩ := not_subset.mp k
  have a := bridge s D m l
  have t : (blocked D S z).card ≤ NetGraph.cost (NetGraph.forced D) := by
    rw [e];exact forced_count g z
  exact .inl (by omega)

end
end EpsNets3D.Transversals.Choice
