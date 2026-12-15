module

public import EpsNetsAnalysis.Transversals.Proof17.Peak

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

theorem top_triple (g : General v univ) (m : 4 ≤ Fintype.card A) (T : Parts A 3) :
    three v 1 T = test (peak v T.val) := by
  funext x
  have u := size_part T
  have h : T.val.Nonempty := card_pos.mp (by omega)
  by_cases n : x = 0
  · subst x
    simp [three,ray,off,test,flag,no_peak_zero v h (by omega)]
  obtain ⟨p,r⟩ := rank_pos x v (k:=1) le_rfl (by omega)
  have c : (topAt v p x).card = 0 := by have := r.1;omega
  have eq : T.val ⊆ level v x p ↔ T.val = level v x p :=
    ⟨fun t => eq_of_subset_of_card_le t ((flat_size g n _).trans_eq u.symm),fun t => t.le⟩
  rw [three_cost T n r,test,peak_level r h,eq,pay3,c]
  simp [flag]

omit [DecidableEq A] in
theorem top_sum (D : Parts A 2) (v : A → Space 3) (h : AtRank v a 1 p) :
    (∑ T : Parts A 3, flag (D.val ⊆ T.val) * test (peak v T.val) a) =
    flag (D.val ⊆ level v a p) * flag ((level v a p).card = 3) := by
  have e (T : Parts A 3) : test (peak v T.val) a = flag (T.val = level v a p) :=
    congrArg flag (propext (peak_level h (card_pos.mp (by rw [size_part];decide))))
  simp_rw [e]
  by_cases u : (level v a p).card = 3
  · let T : Parts A 3 := ⟨_,mem_powersetCard.mpr ⟨subset_univ _,u⟩⟩
    rw [sum_eq_single T]
    · change flag (D.val ⊆ level v a p) * flag (level v a p = level v a p) = _
      simp [flag,u]
    · exact fun i _ n => by rw [show flag (i.val = level v a p) = 0 from
        ite_eq_right (fun l => n (Subtype.ext l)),mul_zero]
    exact fun l => (l (mem_univ _)).elim
  rw [show flag ((level v a p).card = 3) = 0 from ite_eq_right u,mul_zero]
  refine sum_eq_zero fun i _ => ?_
  have n : i.val ≠ level v a p := fun t => u (t ▸ size_part i)
  simp [flag,n]

theorem top_pair (g : General v univ) (m : 4 ≤ Fintype.card A) (D : Parts A 2) :
    (2:ℝ) • twin v 1 D = (2:ℝ) • test (peak v D.val) +
      ∑ T : Parts A 3, flag (D.val ⊆ T.val) • test (peak v T.val) := by
  funext x
  simp only [Pi.add_apply,Pi.smul_apply,smul_eq_mul,Finset.sum_apply]
  have d := size_part D
  have e : D.val.Nonempty := card_pos.mp (by omega)
  by_cases n : x = 0
  · subst x
    have z (T : Parts A 3) : test (peak v T.val) (0:Score) = 0 :=
      ite_eq_right (no_peak_zero v (card_pos.mp (by rw [size_part];decide)) (by rw [size_part];omega))
    simp_rw [z]
    simp [twin,off,test,flag,no_peak_zero v e (by omega)]
  obtain ⟨p,r⟩ := rank_pos x v (k:=1) le_rfl (by omega)
  have c : (topAt v p x).card = 0 := by have := r.1;omega
  have u : (upper v x p).card = (level v x p).card := by rw [upper_card,c];simp
  have eq : D.val = level v x p ↔ D.val ⊆ level v x p ∧ (level v x p).card = 2 :=
    ⟨fun t => ⟨t.le,t ▸ d⟩,fun ⟨t,w⟩ => eq_of_subset_of_card_le t (by omega)⟩
  rw [top_sum D v r,twin_cost D n r,test,peak_level r e,eq,pay2,c,u]
  by_cases y : D.val ⊆ level v x p
  · have lo := card_le_card y
    have hi : (level v x p).card ≤ 3 := flat_size g n _
    rw [d] at lo
    interval_cases t : (level v x p).card <;> norm_num [flag,y]
  simp [flag,y]

end
end EpsNets3D.Transversals.Records.Fan
