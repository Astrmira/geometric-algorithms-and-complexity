module

public import EpsNetsAnalysis.Transversals.Proof17.PairTotal

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

theorem hidden_value (g : General v univ) (b : Selector v) (o : Ordered v a)
    (h : p ∉ visible v r) : tally b r p (topAt v p a) = 0 := by
  have k : r < (topAt v p a).card :=
    lt_of_not_ge fun e => h (visible_iff.mpr ⟨a,o,e⟩)
  have z : Ordered v (-a) := fun _ _ e => o (neg_injective e)
  have u : r < (topAt v p (-a)).card :=
    lt_of_not_ge fun e => h (visible_iff.mpr ⟨-a,z,e⟩)
  obtain ⟨e,d⟩ := opp_union (o.clear p)
  have eq := card_union_of_disjoint d
  rw [e,top_plus,top_plus,others,card_erase_of_mem (mem_univ p),card_univ] at eq
  rw [tally,bend,zig,zig,show r+1-(topAt v p a).card=0 by omega,
    show r+1-(Fintype.card A-1-(topAt v p a).card)=0 by omega]
  rw [Nat.cast_zero,zero_add,zero_add]
  refine sum_eq_zero fun T _ => ?_
  split
  · next e =>
    have n := mt (fun y => high_visible g b T r y e) h
    simp only [not_or,not_le] at n
    simp [onLayer,flag,ne_of_gt n.1,ne_of_gt n.2]
  exact rfl

theorem edge_total (b : Selector v) (r : ℕ) (p : A) (S : Finset A) :
    (∑ q ∈ S, joint b r p q) =
      ∑ T : Parts A 3, if p ∈ T.val then onLayer b T r/2 * (T.val ∩ S).card else 0 := by
  unfold joint
  rw [sum_comm]
  refine sum_congr rfl fun T _ => ?_
  by_cases m : p ∈ T.val
  · simp only [m,true_and,ite_true]
    rw [← sum_filter,show S.filter (fun q => q ∈ T.val) = T.val ∩ S by ext;simp [and_comm],
      sum_const,nsmul_eq_mul,mul_comm]
  simp [m]

theorem local_bill (b : Selector v) (p : A) (h : 2*r+4 ≤ Fintype.card A)
    (e : S.card ≤ r) (n : p ∉ S) :
    tally b r p S ≤ (r:ℝ)+1 + ∑ q ∈ S, rent b r p q := by
  have w : (∑ q ∈ S, joint b r p q) - S.card ≤ ∑ q ∈ S, rent b r p q := by
    have t : (S.card:ℝ) = ∑ _ ∈ S, (1:ℝ) := by simp
    rw [t,← sum_sub_distrib]
    refine sum_le_sum fun q m => ?_
    rw [rent,ite_eq_right (show p ≠ q from fun e => n (e ▸ m))]
    unfold flag
    split <;> linarith
  refine le_trans ?_ (add_le_add_right w _)
  rw [edge_total,tally,bend,zig,zig,Nat.cast_sub (by omega : S.card ≤ r+1),
    show r+1-(Fintype.card A-1-S.card) = 0 by omega,Nat.cast_zero,add_zero,Nat.cast_succ]
  rw [show ∀ u : ℝ, (r:ℝ)+1+(u-(S.card:ℝ)) = r+1-S.card+u from fun _ => by ring]
  apply add_le_add_right
  refine sum_le_sum fun T _ => ?_
  split
  · let k := (T.val ∩ S).card
    have t : energy k ≤ (k:ℝ)/2 := by
      cases k with
      | zero => norm_num [energy]
      | succ k =>
        unfold energy
        push_cast
        nlinarith [Nat.cast_nonneg (α:=ℝ) k]
    refine (mul_le_mul_of_nonneg_left t (layer_nn T b r)).trans_eq ?_
    unfold k;ring
  exact le_rfl

end
end EpsNets3D.Transversals.Records.PairDepth
