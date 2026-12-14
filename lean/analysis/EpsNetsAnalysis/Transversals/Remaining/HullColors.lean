module

public import EpsNetsAnalysis.Transversals.Remaining.HullKeep

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

def Mixed (R : I → J → Prop) (V : Finset I) (c : I → Fin 4) :=
  ∀ j, (∃ i ∈ V, R i j ∧ ∃ k ∈ V, k ≠ i ∧ R k j) →
    ∃ i ∈ V, R i j ∧ ∃ k ∈ V, R k j ∧ c k ≠ c i

theorem large_color (L : Finset I) (c : I → Fin 4) :
    ∃ z, L.card ≤ 4*(L.filter fun i => c i = z).card := by
  let w := fun z => (L.filter fun i => c i = z).card
  obtain ⟨z,_,r⟩ := exists_max_image univ w univ_nonempty
  have q := sum_le_sum (s:=univ) (f:=w) (g:=fun _ => w z) r
  have t : (∑ j, w j) = L.card := by
    simpa only [w,Nat.cast_id,sum_const,nsmul_eq_mul,mul_one] using L.sum_fiberwise c (fun _ => (1:ℕ))
  rw [t,sum_const,nsmul_eq_mul,card_univ,Fintype.card_fin] at q
  exact ⟨z,q⟩

theorem Mixed.prune {V : Finset I} {c : I → Fin 4} (h : Mixed R V c) : Prune R V := by
  intro L d a
  obtain ⟨z,g⟩ := large_color L c
  let A := L.filter fun i => c i = z
  refine ⟨A,filter_subset ..,g,?_⟩
  rintro j ⟨i,m,v⟩
  by_cases b : i ∈ A
  · obtain ⟨k,hk,p,t,ht,e,ne⟩ := h j ⟨i,m,v,a i (mem_filter.mp b).1 j v⟩
    by_cases u : k ∈ A
    · exact ⟨t,mem_sdiff.mpr ⟨ht,fun w =>
        ne ((mem_filter.mp w).2.trans (mem_filter.mp u).2.symm)⟩,e⟩
    exact ⟨k,mem_sdiff.mpr ⟨hk,u⟩,p⟩
  exact ⟨i,mem_sdiff.mpr ⟨m,b⟩,v⟩

end
end EpsNets3D.Transversals.Records
