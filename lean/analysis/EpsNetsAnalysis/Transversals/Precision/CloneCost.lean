module

public import EpsNetsAnalysis.Transversals.Precision.Avoid

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


variable {R : ρ → α → Prop} {f : Fin N → α}

theorem clone_cost (e : Fin N ↪ Addr q d × Fin k)
    (g : Realized R (fun i => (e i).1) f) (inj : Function.Injective f)
    (D : 2*n=2^d) (v : 0 < q) (u : 0 < n) {S : Finset α}
    (a : StrongNetAtLeast R (1/t) (univ.image f) S) :
    (N:ℝ) < (S.card:ℝ)*k + q*(n*(1/t*N)) := by
  let I := univ.filter fun i => f i ∈ S
  let U := I.image fun i => (e i).1
  let B := univ.filter (fun i => (e i).1 ∈ U)
  let T := fun j => univ.filter fun i => (e i).1.1=j ∧ (e i).1 ∉ U
  have s : I.card ≤ S.card := by
    rw [←card_image_of_injective _ inj]
    exact card_le_card (image_subset_iff.mpr (fun _ l => (mem_filter.mp l).2))
  have r : B.card ≤ S.card*k := (count_clones e I).trans (Nat.mul_le_mul_right _ s)
  have y : (univ : Finset (Fin N)) ⊆ B ∪ univ.biUnion T := by
    intro i h
    by_cases b : (e i).1 ∈ U
    · exact mem_union_left _ (mem_filter.mpr ⟨h,b⟩)
    exact mem_union_right _ (mem_biUnion.mpr ⟨_,mem_univ _,mem_filter.mpr ⟨h,rfl,b⟩⟩)
  have z (j) : ((T j).card:ℝ) < n*(1/t*N) :=
    avoid_group g inj D a j U (fun i b => mem_image_of_mem _ (mem_filter.mpr ⟨mem_univ _,b⟩)) u
  have c := sum_lt_sum_of_nonempty (s:=univ) (card_pos.mp
    (by simpa using v : 0 < (univ : Finset (Fin q)).card))
    (fun i _ => z i)
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul] at c
  have l := (card_le_card y).trans ((card_union_le _ _).trans (Nat.add_le_add r card_biUnion_le))
  rw [card_univ,Fintype.card_fin] at l
  have h := Nat.cast_le (α:=ℝ) |>.mpr l
  rw [Nat.cast_add,Nat.cast_mul,Nat.cast_sum] at h
  exact h.trans_lt (add_lt_add_right c _)

theorem encode_cost {D : ℕ → α → Prop} {Q : ℕ → ρ → Prop}
    (G : Table R D Q d m) (a : N ≤ 2^L) (r : q ≤ 2^L) (v : 0 < q)
    (w : 1 ≤ d) (h : budgetOK b m L) (t : ℝ) :
    ∃ P : Finset α,P.card=N ∧ (∀ p ∈ P,D b p) ∧
      ∀ S,StrongNetAtLeast (Fit R (Q b)) (1/t) P S →
        (N:ℝ) < S.card*((N/(q*(labels d).card)+1:ℕ):ℝ) +
          q*((2:ℝ)^(d-1)*(1/t*N)) := by
  let M := q*(labels d).card
  let k := N/M+1
  have Dp : 0 < M := mul_pos v (card_pos.mpr ⟨(0,0,0),by simp⟩)
  have s : N ≤ M*k := by
    unfold k
    rw [Nat.mul_add,Nat.mul_one]
    have := Nat.mod_lt N Dp
    have := Nat.mod_add_div N M
    omega
  obtain ⟨e⟩ := Function.Embedding.nonempty_of_card_le
    (show Fintype.card (Fin N) ≤ Fintype.card (Addr q d × Fin k) by
      simpa [Addr,M] using s)
  obtain ⟨x,i,j,z⟩ := G.encode a r h (fun l => (e l).1)
  refine ⟨univ.image x,by rw [card_image_of_injective _ i,card_univ,Fintype.card_fin],
    fun p h => ?_,fun S net => ?_⟩
  · obtain ⟨u,_,rfl⟩ := mem_image.mp h
    exact j u
  have t' : 2*2^(d-1) = 2^d := by conv_rhs => rw [show d=d-1+1 by omega,pow_succ']
  have o := clone_cost e z i t' v (by positivity) net
  rw [Nat.cast_pow,Nat.cast_ofNat] at o
  exact o

end
end EpsNets3D.Transversals.Precision
