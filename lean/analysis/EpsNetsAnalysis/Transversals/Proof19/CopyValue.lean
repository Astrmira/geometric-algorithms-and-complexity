module

public import EpsNetsAnalysis.Transversals.Proof19.CopySet

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Reduce
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J L K U V : Type} {R : I → J → Prop} {k n d : ℕ} {C B : ℝ}
variable [Fintype I] [Fintype L]

theorem sum_parts (A : Finset (L × I)) : (∑ l, (part A l).card) = A.card := by
  have e : (univ.filter fun x : L × I => x ∈ A) = A := by ext;simp
  have r := card_filter (fun x => x ∈ A) univ
  rw [e,Fintype.sum_prod_type] at r
  simp only [part,card_filter]
  exact r.symm

theorem extract [Nonempty L] {A : Finset (L × I)} (h : Cover (many L R) A) :
    ∃ l, Cover R (part A l) ∧ Fintype.card L * (part A l).card ≤ A.card := by
  obtain ⟨l,_,e⟩ := exists_min_image univ (fun l => (part A l).card) univ_nonempty
  refine ⟨l,single h l,?_⟩
  have a := sum_le_sum (s:=univ) (fun i r => e i r)
  rwa [sum_const,card_univ,smul_eq_mul,sum_parts] at a

theorem exact_cost (h : Solvable R) : opt (many L R) = Fintype.card L * opt R := by
  obtain ⟨A,g,q⟩ := h.attains
  have u : Cover (many L R) (univ ×ˢ A) := fun j => by
    obtain ⟨i,b,r⟩ := g j.2
    exact ⟨(j.1,i),mem_product.mpr ⟨mem_univ _,b⟩,rfl,r⟩
  obtain ⟨S,p,e⟩ := (solvable L h).attains
  refine le_antisymm (u.opt_le.trans (by rw [card_product,card_univ,q])) ?_
  have y := sum_le_sum (s:=univ) fun i _ => (single p i).opt_le
  rwa [sum_const,card_univ,smul_eq_mul,sum_parts,e] at y

end
end EpsNets3D.Transversals.Hard.Reduce
