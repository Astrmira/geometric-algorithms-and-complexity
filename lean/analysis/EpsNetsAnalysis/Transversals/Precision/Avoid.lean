module

public import EpsNetsAnalysis.Transversals.Precision.Copies

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


open Grid
variable {R : ρ → α → Prop} {z : Fin N → Addr q d} {f : Fin N → α}

theorem count_clones (e : Fin N ↪ Addr q d × Fin k)
    (S : Finset (Fin N)) :
    let U := S.image (fun i => (e i).1)
    (univ.filter (fun i => (e i).1 ∈ U)).card ≤ S.card*k := by
  intro U
  apply le_trans _ (Nat.mul_le_mul_right k (card_image_le (s:=S) (f:=fun i => (e i).1)))
  change _ ≤ U.card*k
  rw [show U.card*k=(U ×ˢ (univ : Finset (Fin k))).card by simp]
  rw [←card_image_of_injective _ e.injective]
  apply card_le_card
  intro x h
  obtain ⟨i,w,rfl⟩ := mem_image.mp h
  exact mem_product.mpr ⟨(mem_filter.mp w).2,mem_univ _⟩

theorem avoid_group (g : Realized R z f) (inj : Function.Injective f) (e : 2*k=2^d)
    {S : Finset α} (a : StrongNetAtLeast R (1/t) (univ.image f) S) (j : Fin q)
    (U : Finset (Addr q d)) (w : ∀ i,f i ∈ S → z i ∈ U) (kp : 0 < k) :
    ((univ.filter (fun i => (z i).1=j ∧ z i ∉ U)).card:ℝ) < k*(1/t*N) := by
  let B := (U.filter (fun x => x.1=j)).image (fun x => x.2.val)
  obtain ⟨Q,h,v,l⟩ := partition e.le B
  have bs (i : Fin N) (c : (z i).1=j) : (z i).2.val ∈ B ↔ z i ∈ U := by
    refine ⟨?_,fun s => mem_image.mpr ⟨_,mem_filter.mpr ⟨s,c⟩,rfl⟩⟩
    intro s
    obtain ⟨x,b,d⟩ := mem_image.mp s
    obtain ⟨b,r⟩ := mem_filter.mp b
    rwa [←show x = z i from Prod.ext (r.trans c.symm) (Subtype.ext d)]
  have p (i : Fin N) := l (z i).2.val (z i).2.property
    ((full_x (z i).2.property).trans_eq e.symm)
  let T := fun c => univ.filter fun i => (z i).1=j ∧ hit d c (z i).2.val
  have small (c : Cell) (u : c ∈ Q) : ((T c).card:ℝ) < 1/t*N := by
    obtain ⟨F,b⟩ := g j c (h u)
    have eq : (univ.image f).filter (R F) = (T c).image f := by
      rw [filter_image]
      exact congrArg (fun V => V.image f) (filter_congr fun i _ => b i)
    by_contra! large
    obtain ⟨x,m,r⟩ := a.2 F (by
      rw [eq,card_image_of_injective _ inj,card_image_of_injective _ inj,card_univ,Fintype.card_fin]
      exact large)
    obtain ⟨i,_,rfl⟩ := mem_image.mp (a.1 m)
    obtain ⟨v,y⟩ := (b i).mp r
    have f := p i
    rw [ite_eq_left ((bs i v).mpr (w i m))] at f
    exact (card_pos.mpr ⟨c,mem_filter.mpr ⟨u,y⟩⟩).ne' f
  have sub : univ.filter (fun i => (z i).1=j ∧ z i ∉ U) ⊆ Q.biUnion T := by
    intro i r
    obtain ⟨_,b,m⟩ := mem_filter.mp r
    have f := p i
    rw [ite_eq_right (fun s => m ((bs i b).mp s))] at f
    obtain ⟨c,y⟩ := card_pos.mp (Nat.zero_lt_one.trans_eq f.symm)
    exact mem_biUnion.mpr ⟨c,(mem_filter.mp y).1,mem_filter.mpr ⟨mem_univ _,b,(mem_filter.mp y).2⟩⟩
  apply lt_of_le_of_lt (Nat.cast_le.mpr ((card_le_card sub).trans card_biUnion_le))
  rw [Nat.cast_sum]
  simpa only [sum_const,v,nsmul_eq_mul] using
    (sum_lt_sum_of_nonempty (card_pos.mp (kp.trans_eq v.symm)) small)

end
end EpsNets3D.Transversals.Precision
