module

public import EpsNetsAnalysis.Transversals.Pockets.Reach

@[expose] public section

namespace EpsNets3D.Transversals.Pockets
noncomputable section
open scoped Classical
open Finset

variable {I J : Type} {X : Finset I} {T : Finset J}
  {B V W : J → Finset I} {q : J → ℕ} {m : ℕ → ℕ}
  {R Q : ℕ} {x : I} {j k : J}


variable [DecidableEq I] {z : ℕ × Finset I} {u : ℕ}

theorem disjoint (r : Minimal T V q W) (c : Chain T V) :
    (slice T B q W x u : Set (ℕ × Finset I)).PairwiseDisjoint Prod.snd := by
  intro a t b h e
  obtain ⟨j,d,y,f,_⟩ := hit t
  obtain ⟨k,l,z,g,_⟩ := hit h
  have s : W j≠W k := fun p => e (Prod.ext
    ((mem_filter.mp t).2.trans (mem_filter.mp h).2.symm) (f.symm.trans (p.trans g)))
  change Disjoint a.2 b.2
  rw [←f,←g]
  exact r.separate c d l (y.trans z.symm) s

theorem lower (r : Minimal T V q W) (c : Chain T V) (v : ∀ j ∈ T,m (q j) ≤ (V j).card) :
    (slice T B q W x u).card*m u ≤ ((slice T B q W x u).biUnion Prod.snd).card := by
  rw [card_biUnion (disjoint r c),←smul_eq_mul,←sum_const]
  apply sum_le_sum
  intro z a
  obtain ⟨j,h,t,b,_⟩ := hit a
  obtain ⟨k,f,d,e⟩ := r.certified j h
  rw [←b,←e,←t,←d]
  exact v _ f

/-- 穿过一个标号的同档基格同处一条链，所有被选中的备用格都放在最大的基格内。 -/
theorem cap (r : Minimal T V q W) (c : Chain T V) (a : Chain T B)
    (v : ∀ j ∈ T,m (q j) ≤ (V j).card) (b : ∀ j ∈ T,V j ⊆ B j)
    (s : ∀ j ∈ T,(B j).card < R*m (q j)) :
    (slice T B q W x u).card ≤ R := by
  rcases (slice T B q W x u).eq_empty_or_nonempty with z|⟨z,h⟩
  · simp [z]
  obtain ⟨j,d,e,_,t⟩ := hit h
  obtain ⟨l,p,y,f⟩ := top a u d e t
  have g : (slice T B q W x u).biUnion Prod.snd ⊆ B l := by
    intro i k
    obtain ⟨w,h',t'⟩ := mem_biUnion.mp k
    obtain ⟨j,a₁,a₂,a₃,a₄⟩ := hit h'
    rw [←a₃] at t'
    exact f j a₁ a₂ a₄ (b j a₁ (r.sub j a₁ t'))
  have w := s l p
  rw [y] at w
  exact (lt_of_mul_lt_mul_right
    ((lower r c v).trans_lt ((card_le_card g).trans_lt w)) (Nat.zero_le _)).le

theorem total (r : Minimal T V q W) (c : Chain T V) (a : Chain T B)
    (v : ∀ j ∈ T,m (q j) ≤ (V j).card) (b : ∀ j ∈ T,V j ⊆ B j)
    (s : ∀ j ∈ T,(B j).card < R*m (q j)) (g : ∀ j ∈ T,q j < Q)
    (d : ∀ j ∈ T,B j ⊆ X) :
    ∑ z ∈ T.image (tag q W),((base T B q W z).card:ℝ) ≤ (Q:ℝ)*R*X.card := by
  apply Occurrences.count (fun _ _ => sub d)
  intro x _
  have t : ∀ z ∈ Occurrences.through (T.image (tag q W)) (base T B q W) x,
      z.1 ∈ range Q := by
    intro z h
    obtain ⟨j,l,rfl⟩ := mem_image.mp (Occurrences.incident.mp h).1
    exact mem_range.mpr (g j l)
  simpa using Occurrences.charge (n:=fun _ => R) (u:=fun _ => 1) (w:=(R:ℝ)) t
    (fun _ _ => cap r c a v b s) (fun _ _ => by norm_num) (fun _ _ => by simp)

end
end EpsNets3D.Transversals.Pockets
